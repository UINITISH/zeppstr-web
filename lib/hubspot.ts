import * as Sentry from "@sentry/nextjs";

/**
 * HubSpot CRM helper shared by every lead form.
 *
 * The portal (account) that receives leads is decided by HUBSPOT_TOKEN:
 * a Private App token only works against the portal it was created in.
 * Zeppstr's portal is 245927604 — run `npm run hubspot:check` to confirm
 * the configured token points there.
 *
 * Private App scopes needed:
 *   crm.objects.contacts.read
 *   crm.objects.contacts.write
 *   crm.objects.notes.write   (notes are written as "engagements" objects)
 *   crm.associations.write
 */

export const EXPECTED_PORTAL_ID = 245927604;

const API = "https://api.hubapi.com";

export interface LeadContact {
  email: string;
  firstname?: string;
  lastname?: string;
  company?: string;
  website?: string;
  lifecyclestage?: "subscriber" | "lead";
}

export interface SyncResult {
  ok: boolean;
  skipped?: boolean;
  contactId?: string;
  error?: string;
}

function headers(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

/** Split "Jane van Doe" into firstname "Jane", lastname "van Doe". */
export function splitName(fullName: string): { firstname: string; lastname?: string } {
  const [firstname, ...rest] = fullName.trim().split(/\s+/);
  return { firstname, lastname: rest.join(" ") || undefined };
}

export function cleanWebsite(url?: string): string | undefined {
  if (!url) return undefined;
  return url.trim().replace(/^https?:\/\//i, "").replace(/\/$/, "") || undefined;
}

function compact(props: LeadContact): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(props)) {
    if (typeof v === "string" && v.trim() !== "") out[k] = v.trim();
  }
  return out;
}

async function upsertContact(contact: LeadContact, token: string): Promise<string> {
  const properties = compact(contact);

  const createRes = await fetch(`${API}/crm/v3/objects/contacts`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify({ properties }),
  });

  if (createRes.ok) {
    const created = await createRes.json();
    return String(created.id);
  }

  if (createRes.status !== 409) {
    throw new Error(
      `HubSpot contact create failed (${createRes.status}): ${await createRes.text()}`
    );
  }

  // Contact already exists. Never downgrade lifecycle stage on update
  // (HubSpot rejects moving it backwards, e.g. lead → subscriber).
  const { lifecyclestage: _ignored, ...updateProps } = properties;
  const patchRes = await fetch(
    `${API}/crm/v3/objects/contacts/${encodeURIComponent(contact.email)}?idProperty=email`,
    {
      method: "PATCH",
      headers: headers(token),
      body: JSON.stringify({ properties: updateProps }),
    }
  );
  if (!patchRes.ok) {
    throw new Error(
      `HubSpot contact update failed (${patchRes.status}): ${await patchRes.text()}`
    );
  }
  const updated = await patchRes.json();
  return String(updated.id);
}

async function addNote(contactId: string, html: string, token: string): Promise<void> {
  const res = await fetch(`${API}/crm/v3/objects/notes`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify({
      properties: { hs_timestamp: new Date().toISOString(), hs_note_body: html },
      associations: [
        {
          to: { id: contactId },
          // 202 = note → contact (HubSpot defined)
          types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }],
        },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`HubSpot note create failed (${res.status}): ${await res.text()}`);
  }
}

/**
 * Create/update the contact and (optionally) attach a note.
 * Never throws: failures are logged and reported to Sentry so a lead is
 * never silently dropped, and the caller decides what the visitor sees.
 */
export async function syncLead(
  source: string,
  contact: LeadContact,
  noteHtml?: string
): Promise<SyncResult> {
  const token = process.env.HUBSPOT_TOKEN;
  if (!token) {
    const msg = `[hubspot] HUBSPOT_TOKEN not set — ${source} lead not synced`;
    console.warn(msg);
    if (process.env.VERCEL_ENV === "production") Sentry.captureMessage(msg, "error");
    return { ok: false, skipped: true, error: "HUBSPOT_TOKEN not set" };
  }

  try {
    const contactId = await upsertContact(contact, token);
    if (noteHtml) await addNote(contactId, noteHtml, token);
    console.log(`[hubspot] ${source} lead synced: contact ${contactId}`);
    return { ok: true, contactId };
  } catch (err) {
    console.error(`[hubspot] ${source} lead sync failed for ${contact.email}:`, err);
    Sentry.captureException(err, { tags: { hubspot_source: source } });
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

/** Returns the portal ID the token belongs to. */
export async function getPortalId(token: string): Promise<number> {
  const res = await fetch(`${API}/account-info/v3/details`, { headers: headers(token) });
  if (!res.ok) {
    throw new Error(`HubSpot account-info failed (${res.status}): ${await res.text()}`);
  }
  const body = await res.json();
  return Number(body.portalId);
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

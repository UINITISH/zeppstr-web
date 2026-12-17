/**
 * HubSpot lead-sync check.
 *
 *   HUBSPOT_TOKEN=... npm run hubspot:check
 *     → confirms the token belongs to portal 245927604 and has the scopes we need.
 *
 *   HUBSPOT_TOKEN=... npm run hubspot:check -- https://<preview-url>
 *     (preview URLs are behind Vercel login: also set
 *      VERCEL_AUTOMATION_BYPASS_SECRET from Vercel → Settings → Deployment Protection)
 *     → also submits a test lead through every form endpoint on that deployment
 *       and confirms each one landed in HubSpot as a contact.
 *
 * The token value is never printed. Test contacts use
 * hubspot-test+<form>-<timestamp>@zeppstr.com so they are easy to find and delete.
 */

const EXPECTED_PORTAL_ID = 245927604;
const API = "https://api.hubapi.com";

const token = process.env.HUBSPOT_TOKEN;
if (!token) {
  console.error("HUBSPOT_TOKEN is not set in this shell.");
  process.exit(1);
}
const auth = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

async function checkPortal(): Promise<boolean> {
  const res = await fetch(`${API}/account-info/v3/details`, { headers: auth });
  if (!res.ok) {
    console.error(`✗ Token rejected by HubSpot (${res.status}). Is it a valid HubSpot Service Key?`);
    return false;
  }
  const { portalId } = (await res.json()) as { portalId: number };
  if (Number(portalId) !== EXPECTED_PORTAL_ID) {
    console.error(`✗ Token belongs to portal ${portalId}, expected ${EXPECTED_PORTAL_ID}.`);
    return false;
  }
  console.log(`✓ Token belongs to portal ${portalId}`);

  // Contact read access is needed for this script's verification step and
  // proves the CRM scopes are wired up.
  const read = await fetch(`${API}/crm/v3/objects/contacts?limit=1`, { headers: auth });
  console.log(
    read.ok ? "✓ Can read contacts" : `✗ Cannot read contacts (${read.status}) — add crm.objects.contacts.read`
  );
  return read.ok;
}

const stamp = Date.now();
const testEmail = (form: string) => `hubspot-test+${form}-${stamp}@zeppstr.com`;
const longText =
  "This is an automated HubSpot lead-sync test submitted by scripts/hubspot-check.ts. " +
  "It verifies that the form endpoint creates a contact and note in HubSpot. " +
  "Safe to delete. Padding text so the minimum length validation passes on every form.";

const forms: Array<{ name: string; path: string; body: Record<string, unknown> }> = [
  {
    name: "diagnostic-intake",
    path: "/api/diagnostic-intake",
    body: {
      fullName: "HubSpot Test",
      email: testEmail("diagnostic"),
      company: "Zeppstr QA",
      website: "https://zeppstr.com",
      annualRevenue: "$1M–$5M",
      marketingBudget: "$50K",
      constraints: ["unknown"],
      industry: "SaaS / Tech",
      channels: ["Paid search"],
      desiredOutcome: longText,
      startTimeline: "exploring",
    },
  },
  {
    name: "contact",
    path: "/api/contact",
    body: {
      name: "HubSpot Test",
      businessEmail: testEmail("contact"),
      topic: "General question",
      message: longText,
    },
  },
  {
    name: "chat-lead",
    path: "/api/chat-lead",
    body: { name: "HubSpot Test", email: testEmail("chat"), company: "Zeppstr QA", intent: "hubspot-check", page: "/" },
  },
  {
    name: "newsletter",
    path: "/api/newsletter",
    body: { email: testEmail("newsletter"), source: "hubspot-check" },
  },
  {
    name: "apply",
    path: "/api/apply",
    body: {
      fullName: "HubSpot Test",
      businessEmail: testEmail("apply"),
      companyName: "Zeppstr QA",
      role: "Founder",
      companyWebsite: "https://zeppstr.com",
      industry: "SaaS / Tech",
      annualRevenue: "$1M–$5M",
      monthlySpend: "₹3L–₹10L / $3K–$10K",
      solutionsOfInterest: ["Not sure — diagnose for me"],
      desiredOutcome: longText + " " + longText,
      heardFrom: "Google search",
    },
  },
];

async function findContact(email: string): Promise<string | null> {
  const res = await fetch(
    `${API}/crm/v3/objects/contacts/${encodeURIComponent(email)}?idProperty=email`,
    { headers: auth }
  );
  if (!res.ok) return null;
  return String(((await res.json()) as { id: string }).id);
}

async function testForms(baseUrl: string) {
  const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  let failures = 0;
  for (const f of forms) {
    const res = await fetch(new URL(f.path, baseUrl), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(bypass ? { "x-vercel-protection-bypass": bypass } : {}),
      },
      body: JSON.stringify(f.body),
    });
    const email = (f.body.email ?? f.body.businessEmail) as string;
    // HubSpot search indexing lags a few seconds; direct lookup by email does not.
    let id: string | null = null;
    for (let i = 0; i < 5 && !id; i++) {
      await new Promise((r) => setTimeout(r, 2000));
      id = await findContact(email);
    }
    const pass = res.ok && id;
    if (!pass) failures++;
    console.log(
      `${pass ? "✓" : "✗"} ${f.name.padEnd(18)} HTTP ${res.status}  HubSpot contact: ${id ?? "NOT FOUND"}  (${email})`
    );
  }
  return failures === 0;
}

(async () => {
  const portalOk = await checkPortal();
  if (!portalOk) process.exit(1);
  const baseUrl = process.argv[2];
  if (baseUrl) {
    const formsOk = await testForms(baseUrl);
    process.exit(formsOk ? 0 : 1);
  }
})();

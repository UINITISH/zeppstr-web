import { NextResponse } from "next/server";
import { syncLead, splitName, cleanWebsite, escapeHtml } from "@/lib/hubspot";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/diagnostic-intake
 *
 * Receives a prospect's structured intake form data and:
 *   1. Creates (or upserts) a contact in HubSpot via the CRM API
 *   2. Attaches a Note to the contact containing the full intake transcript
 *      so the team can read it inside HubSpot when reviewing the lead
 *   3. Always logs to console as a fallback so leads aren't lost in dev
 *      or if HubSpot is misconfigured
 *
 * Required env vars (falls back to log-only if missing):
 *   HUBSPOT_TOKEN — Private App token for portal 245927604 (see lib/hubspot.ts)
 */

interface IntakePayload {
  fullName: string;
  email: string;
  company: string;
  website?: string;
  annualRevenue: string;
  marketingBudget: string;
  constraints: string[];
  industry: string;
  channels: string[];
  desiredOutcome: string;
  startTimeline: string;
}

const CONSTRAINT_LABELS: Record<string, string> = {
  brand: "Brand & positioning",
  demand: "Demand generation / paid + organic",
  conversion: "Conversion / website performance",
  lifecycle: "Lifecycle / retention / owned channels",
  measurement: "Measurement / attribution",
  unknown: "Doesn't know — that's why they're here",
};

const TIMELINE_LABELS: Record<string, string> = {
  now: "Ready now",
  "1-3": "Within 1–3 months",
  "3-6": "3–6 months out",
  exploring: "Just exploring",
};

function formatNoteBody(raw: IntakePayload): string {
  const e = escapeHtml;
  const d = {
    ...raw,
    annualRevenue: e(raw.annualRevenue),
    marketingBudget: e(raw.marketingBudget ?? ""),
    industry: e(raw.industry ?? ""),
    channels: (raw.channels ?? []).map(e),
    constraints: raw.constraints.map(e),
    desiredOutcome: e(raw.desiredOutcome ?? ""),
    startTimeline: e(raw.startTimeline ?? ""),
  };
  return [
    "<strong>Diagnostic Intake — Preliminary Submission</strong>",
    "",
    `<strong>Annual revenue:</strong> ${d.annualRevenue}`,
    `<strong>Marketing investment:</strong> ${d.marketingBudget}/year`,
    `<strong>Industry:</strong> ${d.industry}`,
    "",
    `<strong>Channels currently running:</strong><br>${d.channels.join(", ") || "—"}`,
    "",
    `<strong>Where it leaks:</strong><br>${d.constraints.map((c) => CONSTRAINT_LABELS[c] ?? c).join(", ")}`,
    "",
    `<strong>Desired 12-month outcome:</strong><br>${d.desiredOutcome.replace(/\n/g, "<br>")}`,
    "",
    `<strong>Engagement timing:</strong> ${TIMELINE_LABELS[d.startTimeline] ?? d.startTimeline}`,
    "",
    `<em>Submitted ${new Date().toISOString()} via /book-consultation</em>`,
  ].join("<br>");
}

export async function POST(req: Request) {
  try {
    const data = (await req.json()) as IntakePayload;

    // Basic validation
    if (
      !data.fullName ||
      !data.email ||
      !data.company ||
      !data.annualRevenue ||
      !data.constraints ||
      data.constraints.length === 0
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Always log so the lead is captured even if HubSpot fails / isn't configured
    console.log("[diagnostic-intake] new submission:", {
      name: data.fullName,
      email: data.email,
      company: data.company,
      website: data.website,
      revenue: data.annualRevenue,
      budget: data.marketingBudget,
      industry: data.industry,
      channels: data.channels,
      constraints: data.constraints,
      outcome: data.desiredOutcome,
      timeline: data.startTimeline,
    });

    await syncLead(
      "diagnostic-intake",
      {
        email: data.email,
        ...splitName(data.fullName),
        company: data.company,
        website: cleanWebsite(data.website),
        lifecyclestage: "lead",
      },
      formatNoteBody(data)
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[diagnostic-intake] error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

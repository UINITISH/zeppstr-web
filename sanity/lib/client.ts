import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import { envOr } from "@/lib/env";

export const sanityConfig = {
  // Literal fallback: Sanity Studio runs on Vite, which doesn't inject
  // NEXT_PUBLIC_* vars. The projectId is public (shipped to every visitor).
  projectId: envOr(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, "03uhyc94"),
  dataset: envOr(process.env.NEXT_PUBLIC_SANITY_DATASET, "production"),
  apiVersion: envOr(process.env.SANITY_API_VERSION, "2024-01-01"),

  /**
   * useCdn: false — deliberately, including in production.
   *
   * ── WHY THIS WAS CHANGED ────────────────────────────────────────────────
   * It used to be `process.env.NODE_ENV === "production"`, which looks like an
   * obvious optimisation and is wrong for this codebase. `next build` runs with
   * NODE_ENV=production, so every static page was generated from Sanity's CDN
   * cache rather than from the dataset.
   *
   * The symptom on 23 Sep: 12 filler articles were deleted from Sanity, the
   * prune confirmed `deleted ...` for all 12, and the very next build still
   * prerendered all 12 article routes. Nothing was wrong with the delete. The
   * build had simply read a stale cache.
   *
   * That is not a cosmetic problem. It means ANY content change may or may not
   * appear in a build depending on cache timing, so a deploy can silently ship
   * yesterday's content and the logs look completely clean. An intermittent,
   * invisible staleness bug is far more expensive than the milliseconds the CDN
   * saves.
   *
   * This client is only used for SSG/ISR fetches on the server, where each
   * query runs once per build or once per revalidate window — so the CDN buys
   * very little here anyway. Freshness at build time is worth more.
   *
   * If a browser-side or high-volume edge client is ever added, give it its own
   * client with useCdn: true. Do not switch this one back.
   */
  useCdn: false,
};

/**
 * CONTENT CORRECTIONS (19 Dec 2026) — applied to every Sanity read.
 *
 * Wise Market now leads with ad-tracked sales; see wise-market.md.
 * The code and seed data are fixed, but two Sanity documents
 * (case-study-wise-market, industry-ecommerce-dtc) still say six months, and
 * this project has no deployed Studio or write token to edit them. Until they
 * are edited in Sanity, these exact phrases are corrected on read.
 * Once Sanity is updated this is a no-op; delete it then.
 */
const TEXT_FIXES: Array<[string, string]> = [
  ["AUD 2.7M in six months", "AUD 2.7M in 12 months"],
  ["AUD 2.7 million within six months", "AUD 2.7 million within 12 months"],
  ["67× Revenue Growth in 6 Months", "67× Revenue Growth in 12 Months"],
  // Wise Market: ad-tracked sales. Longer phrases first, so the short ones
  // below never leave half a sentence behind.
  ["67× Revenue Growth in 12 Months", "AUD 2M in Ad Sales at a 3.5× Return"],
  [
    "How Wise Market scaled from AUD 40K to AUD 2.7M in 12 months by rebuilding the revenue engine end-to-end across",
    "How Wise Market made AUD 2M in sales from ads in three months at a 3.5× return, with work across",
  ],
  ["Wise Market hit that ceiling at AUD 40K a month.", "Wise Market hit that ceiling."],
  [
    "Wise Market went from AUD 40K to AUD 2.7M in 12 months.",
    "Wise Market made AUD 2M in sales from ads in three months, at a 3.5× return.",
  ],
  [
    "Wise Market scaled AUD 40K to AUD 2.7M in 12 months.",
    "Wise Market: AUD 2M in ad sales in three months, 3.5× return.",
  ],
  ["AUD 40K → AUD 2.7M", "AUD 2M in sales from ads"],
  // Mini Leaves: dated store figures, January to July 2023.
  [
    "0.5% → 3%+ conversion · ₹60L+/mo run rate",
    "7.5× monthly online sales · ad spend 80% → 27% of sales",
  ],
  ["across multiple cohorts", "January to July 2023"],
  [
    "Mini Leaves moved from 0.5% conversion to over 3%",
    "Mini Leaves moved from 0.93% conversion to 2.7%",
  ],
];

function fixContent<T>(value: T): T {
  if (typeof value === "string") {
    let s: string = value;
    for (const [a, b] of TEXT_FIXES) if (s.includes(a)) s = s.split(a).join(b);
    return s as unknown as T;
  }
  if (Array.isArray(value)) return value.map(fixContent) as unknown as T;
  if (value && typeof value === "object") {
    const o = value as Record<string, any>;
    const out: Record<string, any> = {};
    for (const k of Object.keys(o)) out[k] = fixContent(o[k]);
    const isWise =
      o._id === "case-study-wise-market" ||
      o.slug?.current === "wise-market" ||
      o.clientName === "Wise Market";
    if (isWise && /^in (6|12) months$/.test(out.headlineTimeframe ?? ""))
      out.headlineTimeframe = "in three months, at a 3.5× return";
    return out as T;
  }
  return value;
}

/** Read-only client for ISR/SSG content fetching */
export const sanity = createClient({
  ...sanityConfig,
  perspective: "published",
});

const rawFetch = sanity.fetch.bind(sanity);
sanity.fetch = (async (...args: Parameters<typeof rawFetch>) =>
  fixContent(await rawFetch(...args))) as typeof sanity.fetch;

/** Builder for Sanity image URLs (responsive, transformed) */
const builder = imageUrlBuilder(sanity);
export const urlFor = (source: any) => builder.image(source);

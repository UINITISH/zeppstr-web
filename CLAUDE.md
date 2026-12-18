# CLAUDE.md — Zeppstr website handover

Read this first. It records the decisions behind the current work so a new
session does not undo them. Owner: Nitish Kumar (Founder), nitish@zeppstr.com.

## Where things are
- **LIVE since 19 Dec 2026:** zeppstr.com serves `main` from Vercel.
  `main` = production: every push to it goes live. Work on a branch
  (`update-green-logo` or a new one), check its preview, then merge to `main`.
- **Stack:** Next.js 14 App Router, Tailwind, Sanity CMS, Node 24 (`engines`
  pinned to `24.x` — Node 26 broke `next/font` on Vercel; don't unpin).
- **Hosting:** Vercel, team `uinitishs-projects`, project `zeppstr-web`.
  Every push to a branch builds a preview:
  `https://zeppstr-web-git-<branch>-uinitishs-projects.vercel.app`
  (Vercel login required). zeppstr.com (main) and www.zeppstr.com (308 → main)
  are attached to this project.
- **DNS:** Cloudflare, in the account chandreshkumar1207@gmail.com (not
  Nitish's own nk7823454 account). Domain registered at GoDaddy. `@` and `www`
  are CNAMEs to 1d9eccd9ce2d229c.vercel-dns-017.com (DNS only). The old
  WordPress server is 118.139.182.217 (cpanel/whm/webdisk/admin still point
  there). Undo = `@` back to A 118.139.182.217 proxied, `www` back to CNAME
  zeppstr.com proxied. Don't touch MX/SPF/DKIM (Google Workspace email).
- **Run locally:** `npm install`, then `npm run dev` (port 3100).
- **Fonts are self-hosted** in `app/fonts` via `next/font/local` (17 Dec):
  `next/font/google` broke every Vercel build when Google changed its font
  URLs. Don't switch back to `next/font/google`.
- **Other branches:** PR #2 `fix/hubspot-lead-sync` (off old `main`) was
  ported onto this branch, not merged; don't merge it, it conflicts. PR #1
  (Vikas, `add-brand-guidelines`) is already inside this branch.

## Brand rules
- Brand green `#0F3D2E` (`ink.headline` / `brand.blue` / `brand.green` in
  tailwind — the key names are legacy; all three are green). Yellow highlight
  `#FFD031` (`brand-yellow`).
- Headings: green on white/light backgrounds; white on any coloured background
  or image (handled in `styles/globals.css`). Hover states green, never blue.
- Logo: `public/brand/zeppstr-logo-horizontal.svg` (green) and `-white.svg`.
  Icon: white Z-arrow on a green rounded square. Tagline "You Grow, We Grow".

## Content rules (non-negotiable)
- **No invented numbers.** Every figure must come from
  `deliverables/content/case-studies/*.md`, `scripts/seed/data/case-studies.ts`
  or `lib/case-study-metrics.ts`. If a number isn't there, ask Nitish.
- **Claim boundary on TRU Aquapolis:** Zeppstr generated and qualified leads;
  TRU's sales team closed. Say "sold from leads we generated", never "we sold".
- **Client logos are clients, not design work.** Only these are confirmed as
  Zeppstr-designed identities: Mini Leaves, Wise Market, Tru Aquapolis,
  Aishwarya Interiors, My Keto Co, Tristar Online, Prohance, Lucky White Goods.
- Partner wording ("Google Partner", "certified") only with proof.
- Byline on every case study: Nitish Kumar, Founder.

## What's been built (on `update-green-logo`)
- New green logo and icons site-wide; header enlarged.
- Client logo wall (`components/blocks/ClientLogosWall.tsx`): 40 logos,
  deliberately MIXED order (developers interleaved) — keep it mixed.
- Selected Work leads with Invest in Sharjah.
- Case studies rebuilt on a benchmark layout: `components/work/cases/`
  (Tru Aquapolis = the reference, Wise Market). Register new ones in
  `BESPOKE_CASES` in `app/(marketing)/work/[slug]/page.tsx`. Each gets Article
  + Breadcrumb JSON-LD and a share image at `/case-og/[slug]`.
- SEO/AI-search benchmark for case pages: Claude Doc "Zeppstr case study
  benchmark — SEO & AI search".
- Home page: tools wall (`ToolsWall.tsx`) and AI stack explorer
  (`AIStack.tsx`, data in `lib/ai-stack.ts`, logos in `public/ai-tool-logos/`).
  12 tools still lack logo files (listed in `lib/ai-stack.ts`).
- Real estate page: `components/industries/RealEstateMarketing.tsx`, served at
  `/industries/real-estate` (online, offline, OOH, foundation).
- Every form (contact, apply, newsletter, diagnostic step form, chat) goes
  through `lib/lead.ts` → HubSpot (`lib/hubspot.ts`) with email as backup. A
  submission only shows success if HubSpot or a real email accepted it.

## Open items (in priority order)
1. **HubSpot not receiving leads yet.** Last test (25 Nov) logged
   `HUBSPOT_TOKEN not set`. The key (a HubSpot *Service Key* with
   `crm.objects.contacts.read/write`, portal 245927604) must exist in Vercel
   env vars for Preview AND Production. Verify, redeploy, test once.
   `HUBSPOT_TOKEN=... npm run hubspot:check` confirms the key's portal;
   add a deployment URL to test every form. Failures report to Sentry.
2. **Lead emails not switched on yet.** Every form emails the lead to
   `ZEPPSTR_INBOX` (default nitish@zeppstr.com). Simplest setup (18 Dec):
   `SMTP_USER` = nitish@zeppstr.com + `SMTP_PASS` = a Google App Password
   (sends through that mailbox, no extra service). Resend is the fallback.
3. **Brand-led home page** is at `/preview/home-brand` (not live). Hero still
   undecided — options A–F at `/preview/hero`. Nitish wants the home page to be
   brand only; tools, AI stack and methodology move to `/how-we-work`
   (preview at `/preview/how-we-work`).
4. **After go-live (19 Dec):** submit https://zeppstr.com/sitemap.xml in
   Search Console; add NEXT_PUBLIC_GA4_ID / NEXT_PUBLIC_CLARITY_ID; cancel the
   GoDaddy WordPress hosting after 2–4 weeks; move zeppstr.com DNS into
   Nitish's own Cloudflare account.
5. **City SEO pages** planned: `/industries/real-estate/bangalore` and
   `/delhi-ncr` (plan in the Claude project doc and chat; needs Delhi keyword
   data and confirmed NCR proof first).
6. Missing inputs from Nitish: TRU and Wise Market client quotes, project
   photos, Wise Market monthly revenue, logo files for 12 AI tools.

## Environment variables (set in Vercel, never in code)
HUBSPOT_TOKEN · SMTP_USER · SMTP_PASS · ZEPPSTR_INBOX · RESEND_API_KEY ·
ZEPPSTR_FROM_EMAIL ·
SANITY_API_TOKEN · SANITY_API_VERSION · SANITY_REVALIDATE_SECRET ·
NEXT_PUBLIC_SANITY_PROJECT_ID · NEXT_PUBLIC_SANITY_DATASET ·
NEXT_PUBLIC_SITE_URL · NEXT_PUBLIC_GA4_ID · NEXT_PUBLIC_CLARITY_ID ·
NEXT_PUBLIC_PLAUSIBLE_DOMAIN · NEXT_PUBLIC_CRISP_WEBSITE_ID ·
NEXT_PUBLIC_TAWK_PROPERTY_ID · NEXT_PUBLIC_TAWK_WIDGET_ID ·
SENTRY_DSN · NEXT_PUBLIC_SENTRY_DSN

## Working style Nitish expects
Direct, no fluff. Show the preview link after every change and say whether you
actually looked at it. Ask before anything irreversible (merging to main,
changing DNS, deleting content).

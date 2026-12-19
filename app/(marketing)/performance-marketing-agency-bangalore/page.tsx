import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceLd, faqLd, breadcrumbLd } from "@/lib/seo/jsonld";
import { GlobalNav } from "@/components/nav/GlobalNav";
import { Footer } from "@/components/nav/Footer";
import { CTABanner } from "@/components/blocks/CTABanner";
import { Eyebrow, Breadcrumb, StatGrid, FaqList } from "@/components/seo-pages/parts";

/**
 * PERFORMANCE MARKETING AGENCY IN BANGALORE — keyword page (19 Dec 2026).
 * Primary keyword: "performance marketing agency in bangalore" (320/mo India).
 * Supporting: "performance marketing agency bangalore", "performance marketing
 * company in bangalore", "best performance marketing agency in bangalore".
 * Tracked in the Zeppstr keyword ranking tracker (Page map row 1).
 *
 * CLAIM RULE: every number is from deliverables/content/case-studies/*.md or
 * scripts/seed/data/case-studies.ts. TRU's sales team closed the units; we
 * generated and qualified the leads.
 */

const PATH = "/performance-marketing-agency-bangalore";
const DESCRIPTION =
  "Performance marketing agency in Bangalore (HSR Layout). Google Ads, Meta, landing pages and lead qualification, tracked to sales, not clicks.";

export const metadata: Metadata = buildMetadata({
  title: "Performance Marketing Agency in Bangalore",
  description: DESCRIPTION,
  path: PATH,
});

const SERVICES = [
  ["Google Ads", "Search, Performance Max and YouTube, structured by buyer intent", "/solutions/performance-media/paid-search"],
  ["Meta & Instagram ads", "Lead ads, click-to-WhatsApp and creative testing at volume", "/solutions/performance-media/paid-social"],
  ["Creative strategy", "Many concepts tested, the losers retired fast", "/solutions/performance-media/creative-strategy"],
  ["Retargeting", "Warm audiences worked properly instead of re-bought", "/solutions/performance-media/retargeting-lifecycle"],
  ["Landing pages & CRO", "Pages built to turn paid clicks into enquiries", "/solutions/experience-engineering/conversion-optimization"],
  ["Tracking & attribution", "Conversions verified against your CRM before any budget goes up", "/solutions/performance-media/attribution-measurement"],
] as const;

const METHOD = [
  {
    n: "01",
    title: "Fix tracking first",
    body: "Most accounts we take over are optimising against missing data. On TRU Aquapolis the ad platforms recorded zero conversions in a month the CRM logged 147. We fix that before spending more.",
  },
  {
    n: "02",
    title: "Buy intent, not keywords",
    body: "A few tight campaigns built around what buyers actually search, not forty overlapping ones. Budget follows the campaigns producing qualified leads.",
  },
  {
    n: "03",
    title: "Test creative, kill fast",
    body: "On TRU Aquapolis we tested 33 Meta creatives and kept two. A campaign type that doesn't pay its way is switched off on data, not kept for the report.",
  },
  {
    n: "04",
    title: "Qualify before handover",
    body: "Every lead is screened before it reaches your sales team, so they call buyers, not form-fillers. Roughly 70% cleared on TRU Aquapolis; the rest were never passed on.",
  },
];

const SECTORS = [
  ["Real estate developers & channel partners", "/industries/real-estate"],
  ["D2C & e-commerce brands", "/industries/ecommerce-dtc"],
  ["B2B SaaS & tech", "/industries/saas-tech"],
  ["EdTech & education", "/industries/edtech-education"],
  ["Healthcare & wellness", "/industries/healthcare-wellness"],
] as const;

const PROOF = [
  {
    client: "TRU Aquapolis",
    where: "Real estate · East Bengaluru",
    result: "75 apartments sold from leads we generated, on ₹1.4 Cr of media",
    href: "/work/tru-aquapolis",
  },
  {
    client: "Wise Market",
    where: "E-commerce · Australia",
    result: "Monthly revenue from AUD 40K to AUD 2.7M in 12 months",
    href: "/work/wise-market",
  },
  {
    client: "Mini Leaves",
    where: "D2C · India",
    result: "Conversion from 0.5% to 3%+, ₹60L+ monthly run rate",
    href: "/work/mini-leaves",
  },
];

const FAQS = [
  {
    question: "What does a performance marketing agency do?",
    answer:
      "It runs paid media (Google, Meta, YouTube, LinkedIn) against a business result: leads, sales or bookings, not impressions. You judge a performance marketing agency on cost per qualified lead and revenue, not on clicks.",
  },
  {
    question: "Where is Zeppstr based in Bangalore?",
    answer:
      "Our office is on 27th Main Road, 1st Sector, HSR Layout, Bengaluru 560102. Bangalore clients can meet the team in person; we also work with clients across India and abroad.",
  },
  {
    question: "Which platforms do you run?",
    answer:
      "Google Ads (Search, Performance Max, YouTube), Meta and Instagram, and LinkedIn for B2B, plus the landing pages, tracking and CRM set-up that make the spend measurable.",
  },
  {
    question: "How do you measure results?",
    answer:
      "Against your CRM, not the ad platform's own numbers. We report cost per lead, cost per qualified lead and, where the sales data is shared with us, cost per sale by channel.",
  },
  {
    question: "How soon do results show?",
    answer:
      "The first weeks go on tracking and account structure. On TRU Aquapolis, reactivating Search cut cost per lead by 44% in the first month, and the breakout came in May: 948 enquiries in 31 days.",
  },
  {
    question: "What do you charge?",
    answer:
      "Fees are fixed per engagement and scoped after a short diagnostic of your accounts, tracking and sales process. Media spend is paid by you directly to Google and Meta.",
  },
];

export default function PerformanceMarketingBangalorePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: "Performance marketing agency in Bangalore", description: DESCRIPTION, url: PATH }),
          faqLd(FAQS),
          breadcrumbLd([
            { name: "Home", url: "/" },
            { name: "Performance Media", url: "/solutions/performance-media" },
            { name: "Performance marketing agency in Bangalore", url: PATH },
          ]),
        ]}
      />
      <GlobalNav />
      <main>
        {/* ── HERO ── */}
        <section className="bg-ink-headline text-white">
          <div className="container-layout pt-10 pb-20 md:pb-28">
            <Breadcrumb
              items={[
                { name: "Home", href: "/" },
                { name: "Performance Media", href: "/solutions/performance-media" },
                { name: "Bangalore" },
              ]}
            />
            <div className="grid md:grid-cols-12 gap-12 items-end">
              <div className="md:col-span-7">
                <Eyebrow light>Performance marketing · HSR Layout, Bangalore</Eyebrow>
                <h1 className="font-bold tracking-[-0.03em] text-display-xl leading-[1.02] text-balance">
                  Performance marketing agency in Bangalore, measured on{" "}
                  <span className="highlight-mark text-ink-headline whitespace-nowrap">sales, not clicks.</span>
                </h1>
                <p className="mt-8 font-body text-body-lg text-white/75 max-w-[58ch] leading-relaxed">
                  Zeppstr runs Google Ads, Meta, landing pages and lead qualification as one system for
                  Bangalore businesses, and reports what reached your sales team: qualified leads, site
                  visits and closed deals.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/book-consultation" className="inline-flex items-center gap-2 rounded-md bg-brand-yellow px-7 py-4 font-body font-semibold text-body text-ink-headline hover:bg-white transition-colors">
                    Get a diagnostic <span aria-hidden="true">→</span>
                  </Link>
                  <Link href="/work" className="inline-flex items-center rounded-md border border-white/30 px-7 py-4 font-body text-body text-white hover:border-white transition-colors">
                    See client results
                  </Link>
                </div>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <StatGrid
                  stats={[
                    ["75", "apartments sold from leads we generated, TRU Aquapolis"],
                    ["₹2,333", "blended cost per lead, TRU Aquapolis"],
                    ["67×", "revenue growth in 12 months, Wise Market"],
                    ["3%+", "conversion, up from 0.5%, Mini Leaves"],
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="container-layout py-24 md:py-32" aria-labelledby="services-heading">
          <div className="grid md:grid-cols-12 gap-8 mb-14">
            <div className="md:col-span-8">
              <Eyebrow>What we run</Eyebrow>
              <h2 id="services-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] text-balance">
                Every paid channel, plus the <span className="highlight-mark">plumbing</span> that makes it measurable.
              </h2>
            </div>
            <p className="md:col-span-4 self-end font-body text-body-lg text-ink-body leading-relaxed">
              Ads are the visible part. Tracking, landing pages and lead qualification decide whether the
              spend turns into revenue.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map(([name, desc, href]) => (
              <li key={name}>
                <Link href={href} className="group block h-full rounded-xl border border-ink-headline/15 bg-white p-7 hover:border-ink-headline transition-colors">
                  <p className="font-display font-bold text-[22px] tracking-[-0.01em] text-ink-headline">{name}</p>
                  <p className="mt-2 font-body text-body-sm text-ink-body leading-relaxed">{desc}</p>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-headline/60 group-hover:text-ink-headline">
                    More →
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ── METHOD ── */}
        <section className="bg-bg-secondary border-y border-ink-headline/10" aria-labelledby="method-heading">
          <div className="container-layout py-24 md:py-28">
            <Eyebrow>How we work</Eyebrow>
            <h2 id="method-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] max-w-[22ch] text-balance mb-14">
              Four rules we run every account by.
            </h2>
            <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {METHOD.map((m, i) => (
                <li key={m.n} className={`rounded-lg p-7 ${i === 0 ? "bg-brand-yellow" : "bg-white border border-ink-headline/10"}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-headline/60">{m.n}</p>
                  <p className="mt-3 font-display font-bold text-[22px] tracking-[-0.02em] text-ink-headline">{m.title}</p>
                  <p className="mt-3 font-body text-body-sm text-ink-headline/80 leading-relaxed">{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── PROOF ── */}
        <section className="container-layout py-24 md:py-32" aria-labelledby="proof-heading">
          <Eyebrow>Results</Eyebrow>
          <h2 id="proof-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] max-w-[24ch] text-balance mb-14">
            Published case studies, with the numbers behind them.
          </h2>
          <ul className="grid md:grid-cols-3 gap-4">
            {PROOF.map((p) => (
              <li key={p.client}>
                <Link href={p.href} className="group block h-full rounded-xl bg-ink-headline p-8 text-white hover:bg-[#0b2f23] transition-colors">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">{p.where}</p>
                  <p className="mt-4 font-display font-bold text-[26px] tracking-[-0.02em]">{p.client}</p>
                  <p className="mt-3 font-body text-body text-white/80 leading-relaxed">{p.result}</p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-yellow">Read the case study →</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-body text-body-sm text-ink-muted max-w-[70ch]">
            TRU Aquapolis: Zeppstr generated and qualified the leads; TRU&apos;s own sales team closed every unit.
          </p>
        </section>

        {/* ── SECTORS ── */}
        <section className="bg-ink-headline text-white" aria-labelledby="sectors-heading">
          <div className="container-layout py-20 md:py-24 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <Eyebrow light>Who we work with</Eyebrow>
              <h2 id="sectors-heading" className="font-bold tracking-[-0.025em] text-display-md leading-[1.1] text-balance">
                Bangalore businesses where one customer is worth a lot.
              </h2>
              <p className="mt-6 font-body text-body text-white/70 leading-relaxed">
                Performance marketing pays best when a lead has real value: a flat, a contract, a
                subscription, an admission. That is where we focus.
              </p>
            </div>
            <ul className="md:col-span-6 md:col-start-7 border-t border-white/15">
              {SECTORS.map(([name, href]) => (
                <li key={name} className="border-b border-white/15">
                  <Link href={href} className="flex items-center justify-between py-5 font-body text-body-lg text-white hover:text-brand-yellow transition-colors">
                    {name} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqList eyebrow="Questions Bangalore clients ask" heading="Before you brief us" faqs={FAQS} />

        <CTABanner
          eyebrow="Spending on Google or Meta already?"
          heading="Find out what your ads are really producing."
          subhead="Share your accounts and sales numbers. We'll show you where the spend leaks and what we'd change first."
          primary={{ label: "Get a diagnostic", href: "/book-consultation" }}
          secondary={{ label: "See the work", href: "/work" }}
        />
      </main>
      <Footer />
    </>
  );
}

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
 * REAL ESTATE LEAD GENERATION — keyword page (19 Dec 2026).
 * Primary keyword: "real estate lead generation agency" (170/mo India).
 * Supporting: "real estate lead generation bangalore".
 * Tracked in the Zeppstr keyword ranking tracker (Page map row 3).
 *
 * CLAIM RULE: all figures are TRU Aquapolis numbers from
 * deliverables/content/case-studies/tru-aquapolis.md. Zeppstr generated and
 * qualified the leads; TRU's sales team closed. Never "we sold".
 */

const PATH = "/industries/real-estate/lead-generation";
const DESCRIPTION =
  "Real estate lead generation agency in Bangalore. Google, Meta, portals and channel partners, every lead screened before it reaches your sales team.";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate Lead Generation Agency, Bangalore",
  description: DESCRIPTION,
  path: PATH,
});

const SOURCES = [
  ["Google Search", "Project, configuration and locality searches, the highest-intent buyers in the market"],
  ["Meta & Instagram lead ads", "Volume at a low cost per lead, with instant forms and click-to-WhatsApp"],
  ["Property portals", "99acres, MagicBricks and Housing.com listings managed and measured"],
  ["Channel partners", "CP onboarding and tracked CP codes, so every referral is counted"],
  ["Retargeting", "Visitors and past enquiries brought back with walkthroughs and offers"],
  ["Landing pages", "Fast project pages with price sheets and brochures sent instantly"],
];

const CHECKS = [
  ["Budget band", "Can the buyer afford this ticket size?"],
  ["Configuration fit", "Are they looking for what the project offers?"],
  ["Contactability", "Real number, answers the call, speaks to us."],
  ["Purchase intent", "Buying for real, in a timeframe that matters to sales."],
];

const FUNNEL = [
  ["Media investment", "₹1.4 Cr (Meta + Google)"],
  ["Leads generated", "6,000+"],
  ["Blended cost per lead", "₹2,333"],
  ["Qualified after screening", "70%+ (~4,200)"],
  ["Close rate on qualified leads", "1.8%"],
  ["Units sold from our leads", "75"],
  ["Site visits per month", "10–15 in January → ~100"],
];

const FAQS = [
  {
    question: "What is a good cost per lead for real estate in Bangalore?",
    answer:
      "It depends on the ticket size and the location. On TRU Aquapolis, a ₹2.5 Cr average-ticket project in East Bengaluru, blended cost per lead was ₹2,333 over eight months and the best campaign ran at ₹2,169. Judge cost per qualified lead and per site visit, not the raw lead price.",
  },
  {
    question: "Do you sell leads or share them with other builders?",
    answer:
      "No. We run campaigns for your project, and the enquiries go to your sales team and CRM. We don't sell lead lists.",
  },
  {
    question: "Do you close the sales?",
    answer:
      "No. We generate and qualify the leads; your sales team or channel partners close. On TRU Aquapolis, TRU's own sales team closed all 75 units from the leads we handed over.",
  },
  {
    question: "How are leads qualified?",
    answer:
      "Every lead is screened for budget band, configuration fit, contactability and genuine purchase intent before handover. On TRU Aquapolis roughly 70% cleared; the other 30% were never passed to sales.",
  },
  {
    question: "Do you work with channel partners as well as developers?",
    answer:
      "Yes. Developers launching or selling a project, and channel-partner firms selling several inventories. Each partner gets tracked codes so referrals and site visits are counted.",
  },
  {
    question: "How quickly do leads start coming in?",
    answer:
      "Campaigns go live in the first weeks, once tracking is verified. On TRU Aquapolis, reactivating Search cut cost per lead by 44% in the first month, and May brought 948 enquiries in 31 days.",
  },
];

export default function RealEstateLeadGenerationPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: "Real estate lead generation", description: DESCRIPTION, url: PATH }),
          faqLd(FAQS),
          breadcrumbLd([
            { name: "Home", url: "/" },
            { name: "Industries", url: "/industries" },
            { name: "Real estate", url: "/industries/real-estate" },
            { name: "Lead generation", url: PATH },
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
                { name: "Industries", href: "/industries" },
                { name: "Real estate", href: "/industries/real-estate" },
                { name: "Lead generation" },
              ]}
            />
            <div className="grid md:grid-cols-12 gap-12 items-end">
              <div className="md:col-span-7">
                <Eyebrow light>Real estate lead generation · Bangalore</Eyebrow>
                <h1 className="font-bold tracking-[-0.03em] text-display-xl leading-[1.02] text-balance">
                  Real estate leads your sales team{" "}
                  <span className="highlight-mark text-ink-headline whitespace-nowrap">can actually call.</span>
                </h1>
                <p className="mt-8 font-body text-body-lg text-white/75 max-w-[58ch] leading-relaxed">
                  Zeppstr is a real estate lead generation agency in Bangalore. We run Google, Meta, portals
                  and channel partners for your project, and screen every lead before it reaches your sales
                  desk.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/book-consultation" className="inline-flex items-center gap-2 rounded-md bg-brand-yellow px-7 py-4 font-body font-semibold text-body text-ink-headline hover:bg-white transition-colors">
                    Get leads for my project <span aria-hidden="true">→</span>
                  </Link>
                  <Link href="/work/tru-aquapolis" className="inline-flex items-center rounded-md border border-white/30 px-7 py-4 font-body text-body text-white hover:border-white transition-colors">
                    See the TRU Aquapolis results
                  </Link>
                </div>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <StatGrid
                  stats={[
                    ["6,000+", "leads in eight months"],
                    ["₹2,333", "blended cost per lead"],
                    ["70%+", "qualified before handover"],
                    ["75", "apartments sold from our leads"],
                  ]}
                />
                <p className="mt-6 font-body text-body-sm text-white/50">TRU Aquapolis, East Bengaluru, Jan–Aug 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── SOURCES ── */}
        <section className="container-layout py-24 md:py-32" aria-labelledby="sources-heading">
          <div className="grid md:grid-cols-12 gap-8 mb-14">
            <div className="md:col-span-8">
              <Eyebrow>Where the leads come from</Eyebrow>
              <h2 id="sources-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] text-balance">
                Every source buyers use, <span className="highlight-mark">counted</span> in one CRM.
              </h2>
            </div>
            <p className="md:col-span-4 self-end font-body text-body-lg text-ink-body leading-relaxed">
              Meta brings volume; Google brings depth. Neither is asked to do both, so the cost per lead
              holds as spend grows.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {SOURCES.map(([name, desc]) => (
              <li key={name} className="border-t border-ink-headline/15 pt-4">
                <p className="font-body font-semibold text-body text-ink-headline">{name}</p>
                <p className="mt-1 font-body text-body-sm text-ink-body leading-relaxed">{desc}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── QUALIFICATION ── */}
        <section className="bg-bg-secondary border-y border-ink-headline/10" aria-labelledby="qual-heading">
          <div className="container-layout py-24 md:py-28">
            <Eyebrow>Qualification</Eyebrow>
            <h2 id="qual-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] max-w-[24ch] text-balance mb-6">
              Four checks before a lead reaches your sales desk.
            </h2>
            <p className="font-body text-body-lg text-ink-body leading-relaxed max-w-[60ch] mb-14">
              On TRU Aquapolis roughly 70% of leads cleared. The other 30% were never passed on, so the
              sales team spent its time on buyers, not on volume.
            </p>
            <ol className="grid md:grid-cols-4 gap-4">
              {CHECKS.map(([name, desc], i) => (
                <li key={name} className={`rounded-lg p-7 ${i === 0 ? "bg-brand-yellow" : "bg-white border border-ink-headline/10"}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-headline/60">0{i + 1}</p>
                  <p className="mt-3 font-display font-bold text-[22px] tracking-[-0.02em] text-ink-headline">{name}</p>
                  <p className="mt-3 font-body text-body-sm text-ink-headline/80 leading-relaxed">{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FUNNEL ── */}
        <section className="container-layout py-24 md:py-32 grid lg:grid-cols-12 gap-12" aria-labelledby="funnel-heading">
          <div className="lg:col-span-5">
            <Eyebrow>The whole funnel, published</Eyebrow>
            <h2 id="funnel-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] text-balance">
              From media spend to units sold.
            </h2>
            <p className="mt-6 font-body text-body-lg text-ink-body leading-relaxed">
              TRU Aquapolis, a premium 3 and 4 BHK tower in East Bengaluru. Zeppstr generated and
              qualified the leads; TRU&apos;s sales team closed every unit.
            </p>
            <Link href="/work/tru-aquapolis" className="mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-headline border-b-2 border-brand-yellow pb-1">
              Read the full case study →
            </Link>
          </div>
          <dl className="lg:col-span-6 lg:col-start-7 border-t-2 border-ink-headline">
            {FUNNEL.map(([k, v]) => (
              <div key={k} className="grid grid-cols-5 gap-2 py-5 border-b border-ink-headline/15">
                <dt className="col-span-3 font-body text-body text-ink-body">{k}</dt>
                <dd className="col-span-2 text-right font-body font-semibold text-body text-ink-headline">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <FaqList eyebrow="Questions developers ask" heading="Real estate lead generation, answered" faqs={FAQS} />

        <section className="container-layout pb-20">
          <p className="font-body text-body text-ink-body max-w-[70ch]">
            Planning a full launch with offline, OOH and events as well? See our{" "}
            <Link href="/industries/real-estate" className="text-ink-headline underline underline-offset-4">
              real estate marketing services in Bangalore
            </Link>{" "}
            or our{" "}
            <Link href="/performance-marketing-agency-bangalore" className="text-ink-headline underline underline-offset-4">
              performance marketing work in Bangalore
            </Link>
            .
          </p>
        </section>

        <CTABanner
          eyebrow="Launching or selling a project?"
          heading="Get qualified buyers, not form-fills."
          subhead="Share the project, pricing and inventory. We'll come back with the channel mix, expected cost per lead and how every lead will be screened."
          primary={{ label: "Book a call", href: "/book-consultation" }}
          secondary={{ label: "See the work", href: "/work" }}
        />
      </main>
      <Footer />
    </>
  );
}

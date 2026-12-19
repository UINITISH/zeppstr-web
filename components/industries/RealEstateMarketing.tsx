import Link from "next/link";
import { GlobalNav } from "@/components/nav/GlobalNav";
import { Footer } from "@/components/nav/Footer";
import { CTABanner } from "@/components/blocks/CTABanner";

/**
 * REAL ESTATE MARKETING — every channel on one page (built 1 Dec 2026).
 * Replaces the generic /industries/real-estate template. This is also the hub
 * for the planned city pages (Bengaluru, Delhi NCR) in the SEO plan.
 *
 * Brief from Nitish: one page that covers every parameter of real estate
 * marketing — online, offline, OOH and everything else.
 *
 * CLAIM RULE: the only numbers on this page are TRU Aquapolis figures already
 * published on /work/tru-aquapolis. Channels are described as services, never
 * with invented results. Offline and OOH are planned and managed by Zeppstr and
 * executed with media and production partners — keep that wording honest.
 */

const CHANNELS = [
  {
    key: "online",
    label: "Online",
    line: "Where buyers search, compare and enquire.",
    items: [
      ["Google Search & Performance Max", "Project, configuration and locality searches, bid on qualified-lead signals"],
      ["Meta & Instagram lead ads", "Reach buyers before they search, with instant forms and WhatsApp click-to-chat"],
      ["YouTube & video", "Walkthroughs and project films for awareness and retargeting"],
      ["Property portals", "99acres, MagicBricks and Housing.com listings managed and measured"],
      ["SEO & content", "Project, locality and buyer-guide pages that rank and keep working"],
      ["Landing pages & website", "Fast, project-specific pages built to convert enquiries"],
      ["WhatsApp & email nurture", "Brochures, price sheets and follow-ups sent the moment someone enquires"],
      ["Social media & creators", "Organic content, local creators and NRI-focused campaigns"],
    ],
  },
  {
    key: "offline",
    label: "Offline & BTL",
    line: "Where trust is built in person.",
    items: [
      ["Channel partner programme", "CP onboarding, meets, EDMs and tracked CP codes for every referral"],
      ["Launch events", "Pre-launch EOI drives, launch day and site-visit weekends"],
      ["BTL activations", "Corporate parks, malls, gated communities and resident associations"],
      ["Print", "Newspaper ads, inserts and property supplements for launch bursts"],
      ["Sales gallery & collateral", "Brochures, floor-plan kits, price sheets and gallery branding"],
      ["Radio", "City FM spots for launches and offer windows"],
    ],
  },
  {
    key: "ooh",
    label: "OOH",
    line: "Where the project becomes a landmark.",
    items: [
      ["Hoardings & billboards", "Placement near the project and on buyers' commute routes"],
      ["Metro, airport & transit", "Station branding, bus shelters and airport media for premium projects"],
      ["Digital OOH", "Screens in malls, tech parks and on high-traffic roads"],
      ["Site branding", "Barricades, façade wraps and directional signage to the site"],
    ],
  },
  {
    key: "foundation",
    label: "Brand & sales foundation",
    line: "What every channel depends on.",
    items: [
      ["Positioning & pricing strategy", "Who the project is for, and why it wins against nearby launches"],
      ["Project naming & identity", "Name, logo and visual system for the project"],
      ["3D renders, films & walkthroughs", "Visuals that sell before the building exists"],
      ["CRM & lead qualification", "Every enquiry screened before it reaches the sales desk"],
      ["Call tracking & attribution", "One view from enquiry to site visit to booking, across every channel"],
      ["Reputation & reviews", "Google reviews, portal ratings and responses managed"],
    ],
  },
];

const PHASES = [
  { phase: "Pre-launch", when: "8–12 weeks before", what: "Positioning, naming, teaser OOH, CP onboarding, EOI campaign, landing page live" },
  { phase: "Launch", when: "Launch month", what: "Launch event, print burst, hoardings, Google + Meta at full spend, CP meets" },
  { phase: "Sustenance", when: "Months 2–18", what: "Performance media, retargeting, portals, site-visit weekends, WhatsApp nurture" },
  { phase: "Closure", when: "Final inventory", what: "Offer windows, referral programme, resident testimonials, handover content" },
];

const TRACKING = [
  ["Hoardings & print", "QR codes and a dedicated phone number per placement"],
  ["Channel partners", "Unique CP codes on every referral and site visit"],
  ["Events & activations", "Registration at the stall, matched to bookings in the CRM"],
  ["Digital", "Conversion tracking verified against the CRM, offline conversions sent back to Google and Meta"],
];

export const FAQS = [
  {
    q: "Are you a real estate marketing company in Bangalore?",
    a: "Yes. Zeppstr is based in HSR Layout, Bengaluru, and works with developers and channel partners across the city. Our published real estate work includes TRU Aquapolis in East Bengaluru.",
  },
  {
    q: "Do you handle offline and OOH, or only digital?",
    a: "All of it. We plan the full media mix and manage offline, OOH and print through our production and media partners, so one team owns the plan, the budget and the reporting.",
  },
  {
    q: "How do you measure hoardings and print?",
    a: "Every offline placement gets its own QR code or tracking number, and every channel partner gets a code. Enquiries land in the same CRM as digital leads, so you see cost per site visit by channel, not just impressions.",
  },
  {
    q: "Do you work with developers or channel partners?",
    a: "Both. Developers launching or selling a project, and large channel-partner firms running several inventories. The channel mix differs; the measurement is the same.",
  },
  {
    q: "What results have you delivered?",
    a: "On TRU Aquapolis in East Bengaluru, ₹1.4 Cr of media produced leads from which TRU's sales team closed 75 apartments worth ₹187.5 Cr between January and August 2026. The full case study shows the numbers behind it.",
  },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.2em] mb-6 ${light ? "text-white/60" : "text-ink-muted"}`}>
      {children}
    </p>
  );
}

export function RealEstateMarketing() {
  const total = CHANNELS.reduce((n, c) => n + c.items.length, 0);
  return (
    <>
      <GlobalNav />
      <main>
        {/* ── HERO ── */}
        <section className="bg-ink-headline text-white">
          <div className="container-layout pt-10 pb-20 md:pb-28">
            <nav aria-label="Breadcrumb" className="mb-14">
              <ol className="flex items-center gap-2 font-body text-body-sm text-white/60">
                <li>
                  <Link href="/industries" className="hover:text-white transition-colors">Industries</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white">Real estate</li>
              </ol>
            </nav>
            <div className="grid md:grid-cols-12 gap-12 items-end">
              <div className="md:col-span-8">
                <Eyebrow light>Real estate marketing company · Bangalore (Bengaluru)</Eyebrow>
                <h1 className="font-bold tracking-[-0.03em] text-display-xl leading-[1.02] text-balance">
                  Every channel that sells property, run as{" "}
                  <span className="highlight-mark text-ink-headline whitespace-nowrap">one system.</span>
                </h1>
                <p className="mt-8 font-body text-body-lg text-white/75 max-w-[58ch] leading-relaxed">
                  A real estate marketing company in Bangalore that runs online, offline, OOH and channel
                  partners together, bought together and measured in one place, from first enquiry to site
                  visit to booking.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/book-consultation" className="inline-flex items-center gap-2 rounded-md bg-brand-yellow px-7 py-4 font-body font-semibold text-body text-ink-headline hover:bg-white transition-colors">
                    Plan my project&apos;s marketing <span aria-hidden="true">→</span>
                  </Link>
                  <Link href="/work/tru-aquapolis" className="inline-flex items-center rounded-md border border-white/30 px-7 py-4 font-body text-body text-white hover:border-white transition-colors">
                    See the TRU Aquapolis results
                  </Link>
                </div>
              </div>
              <dl className="md:col-span-4 grid grid-cols-2 gap-6 md:text-right">
                {[
                  ["4", "channel groups"],
                  [String(total), "services"],
                  ["₹187.5 Cr", "closed from our leads"],
                  ["75", "units, TRU Aquapolis"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display font-bold text-[32px] md:text-[40px] leading-none tracking-[-0.03em] text-brand-yellow">{v}</dd>
                    <dd className="mt-2 font-body text-body-sm text-white/60">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── CHANNEL MAP ── */}
        <section className="container-layout py-24 md:py-32" aria-labelledby="channels-heading">
          <div className="grid md:grid-cols-12 gap-8 mb-14">
            <div className="md:col-span-8">
              <Eyebrow>The full channel map</Eyebrow>
              <h2 id="channels-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] text-balance">
                Online, offline, OOH and the <span className="highlight-mark">foundation</span> under them.
              </h2>
            </div>
            <p className="md:col-span-4 self-end font-body text-body-lg text-ink-body leading-relaxed">
              Buyers see a hoarding, search the project name, visit on a Sunday and book through a channel
              partner. One channel never gets the whole credit, so we run them together.
            </p>
          </div>

          <nav aria-label="Channel groups" className="flex flex-wrap gap-2 mb-10">
            {CHANNELS.map((c) => (
              <a key={c.key} href={`#${c.key}`} className="rounded-full border border-ink-headline/20 px-4 py-2 font-body text-body-sm text-ink-headline hover:border-ink-headline hover:bg-bg-secondary transition-colors">
                {c.label} <span className="text-ink-muted">· {c.items.length}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-6">
            {CHANNELS.map((c, ci) => (
              <article
                key={c.key}
                id={c.key}
                className={`scroll-mt-[calc(var(--nav-h)+24px)] rounded-xl border p-8 md:p-10 grid lg:grid-cols-12 gap-8 ${
                  ci === 0 ? "bg-ink-headline text-white border-ink-headline" : "bg-white border-ink-headline/15"
                }`}
              >
                <header className="lg:col-span-3">
                  <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${ci === 0 ? "text-brand-yellow" : "text-ink-muted"}`}>
                    0{ci + 1}
                  </p>
                  <h3 className={`mt-3 font-display font-bold text-[30px] tracking-[-0.02em] leading-tight ${ci === 0 ? "text-white" : "text-ink-headline"}`}>
                    {c.label}
                  </h3>
                  <p className={`mt-3 font-body text-body ${ci === 0 ? "text-white/70" : "text-ink-body"}`}>{c.line}</p>
                </header>
                <ul className="lg:col-span-9 grid sm:grid-cols-2 gap-x-8 gap-y-6">
                  {c.items.map(([name, desc]) => (
                    <li key={name} className={`border-t pt-4 ${ci === 0 ? "border-white/15" : "border-ink-headline/10"}`}>
                      <p className={`font-body font-semibold text-body ${ci === 0 ? "text-white" : "text-ink-headline"}`}>{name}</p>
                      <p className={`mt-1 font-body text-body-sm leading-relaxed ${ci === 0 ? "text-white/65" : "text-ink-body"}`}>{desc}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ── BY PROJECT PHASE ── */}
        <section className="bg-bg-secondary border-y border-ink-headline/10" aria-labelledby="phases-heading">
          <div className="container-layout py-24 md:py-28">
            <Eyebrow>By project phase</Eyebrow>
            <h2 id="phases-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] max-w-[24ch] text-balance mb-14">
              The mix changes as the project moves from launch to last unit.
            </h2>
            <ol className="grid md:grid-cols-4 gap-4">
              {PHASES.map((p, i) => (
                <li key={p.phase} className={`rounded-lg p-7 ${i === 1 ? "bg-brand-yellow" : "bg-white border border-ink-headline/10"}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-headline/60">{p.when}</p>
                  <p className="mt-3 font-display font-bold text-[24px] tracking-[-0.02em] text-ink-headline">{p.phase}</p>
                  <p className="mt-3 font-body text-body-sm text-ink-headline/80 leading-relaxed">{p.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── MEASUREMENT ── */}
        <section className="container-layout py-24 md:py-32 grid lg:grid-cols-12 gap-12" aria-labelledby="tracking-heading">
          <div className="lg:col-span-5">
            <Eyebrow>Measurement</Eyebrow>
            <h2 id="tracking-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] text-balance">
              Offline gets tracked like online.
            </h2>
            <p className="mt-6 font-body text-body-lg text-ink-body leading-relaxed">
              Every channel feeds one CRM, so you see cost per site visit and cost per booking by channel,
              not just impressions and footfall.
            </p>
          </div>
          <dl className="lg:col-span-6 lg:col-start-7 border-t-2 border-ink-headline">
            {TRACKING.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-5 gap-2 py-5 border-b border-ink-headline/15">
                <dt className="sm:col-span-2 font-body font-semibold text-body text-ink-headline">{k}</dt>
                <dd className="sm:col-span-3 font-body text-body text-ink-body">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── PROOF ── */}
        <section className="bg-ink-headline text-white">
          <div className="container-layout py-20 md:py-24 grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-6">
              <Eyebrow light>Proof · TRU Aquapolis, East Bengaluru</Eyebrow>
              <h2 className="font-bold tracking-[-0.025em] text-display-md leading-[1.1] text-balance">
                ₹1.4 Cr of media. 75 apartments closed from our leads. ₹187.5 Cr in sales.
              </h2>
              <Link href="/work/tru-aquapolis" className="mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-brand-yellow border-b-2 border-brand-yellow pb-1">
                Read the case study →
              </Link>
              <p className="mt-8 font-body text-body text-white/70 leading-relaxed max-w-[52ch]">
                Need enquiries more than a full launch plan? See how we run{" "}
                <Link href="/industries/real-estate/lead-generation" className="text-white underline underline-offset-4 hover:text-brand-yellow">
                  real estate lead generation
                </Link>
                . For channel partner Invest in Sharjah we took the site to{" "}
                <Link href="/work/invest-in-sharjah" className="text-white underline underline-offset-4 hover:text-brand-yellow">
                  #1 on Google for &ldquo;invest in sharjah&rdquo;
                </Link>
                .
              </p>
            </div>
            <dl className="md:col-span-5 md:col-start-8 grid grid-cols-2 gap-8">
              {[
                ["6,000+", "leads generated"],
                ["70%+", "qualified before handover"],
                ["~100", "site visits a month, up from 10–15"],
                ["134×", "media to closed sales"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display font-extralight text-[44px] leading-none tracking-[-0.03em] text-brand-yellow">{v}</dd>
                  <dd className="mt-2 font-body text-body-sm text-white/65">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="container-layout py-24 md:py-28" aria-labelledby="faq-heading">
          <Eyebrow>Questions developers ask</Eyebrow>
          <h2 id="faq-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] mb-12">
            Before you brief us
          </h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 max-w-[1100px]">
            {FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="font-display font-bold text-[20px] tracking-[-0.01em] text-ink-headline">{f.q}</h3>
                <p className="mt-3 font-body text-body text-ink-body leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <CTABanner
          eyebrow="Launching or selling a project?"
          heading="Get one plan for every channel."
          subhead="Share the project, pricing and timeline. We'll come back with the channel mix, budget split and how every rupee will be tracked."
          primary={{ label: "Book a call", href: "/book-consultation" }}
          secondary={{ label: "See the work", href: "/work" }}
        />
      </main>
      <Footer />
    </>
  );
}

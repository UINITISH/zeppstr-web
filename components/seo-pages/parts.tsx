import Link from "next/link";

/**
 * Shared building blocks for the Bangalore keyword pages (19 Dec 2026):
 * /performance-marketing-agency-bangalore, /industries/real-estate/lead-generation.
 * Same visual language as components/industries/RealEstateMarketing.tsx.
 */

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.2em] mb-6 ${light ? "text-white/60" : "text-ink-muted"}`}>
      {children}
    </p>
  );
}

export function Breadcrumb({ items }: { items: Array<{ name: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-14">
      <ol className="flex flex-wrap items-center gap-2 font-body text-body-sm text-white/60">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.href ? (
              <Link href={it.href} className="hover:text-white transition-colors">
                {it.name}
              </Link>
            ) : (
              <span className="text-white">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function StatGrid({ stats }: { stats: Array<[string, string]> }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
      {stats.map(([v, l]) => (
        <div key={l}>
          <dt className="sr-only">{l}</dt>
          <dd className="font-display font-bold text-[30px] md:text-[38px] leading-none tracking-[-0.03em] text-brand-yellow">{v}</dd>
          <dd className="mt-2 font-body text-body-sm text-white/65 leading-snug">{l}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqList({ eyebrow, heading, faqs }: { eyebrow: string; heading: string; faqs: Array<{ question: string; answer: string }> }) {
  return (
    <section className="container-layout py-24 md:py-28" aria-labelledby="faq-heading">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id="faq-heading" className="font-bold tracking-[-0.025em] text-display-lg text-ink-headline leading-[1.05] mb-12">
        {heading}
      </h2>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 max-w-[1100px]">
        {faqs.map((f) => (
          <div key={f.question}>
            <h3 className="font-display font-bold text-[20px] tracking-[-0.01em] text-ink-headline">{f.question}</h3>
            <p className="mt-3 font-body text-body text-ink-body leading-relaxed">{f.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

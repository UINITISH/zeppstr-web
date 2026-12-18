import type { Metadata } from "next";
import Link from "next/link";
import { GlobalNav } from "@/components/nav/GlobalNav";
import { Footer } from "@/components/nav/Footer";

/**
 * Branded 404. Before 19 Dec 2026 the site fell back to Next.js's default
 * unbranded "404: This page could not be found." screen.
 */

export const metadata: Metadata = {
  title: "Page not found · Zeppstr",
  robots: { index: false, follow: true },
};

const ROUTES = [
  { href: "/work", label: "Selected work", note: "Case studies with the numbers behind them" },
  { href: "/solutions", label: "Solutions", note: "Five practices, run as one system" },
  { href: "/insights", label: "Insights", note: "Guides on SEO, paid media and email" },
  { href: "/contact", label: "Contact", note: "Talk to the team in Bengaluru" },
];

export default function NotFound() {
  return (
    <>
      <GlobalNav />
      <main>
        <section className="container-layout pt-20 md:pt-28 pb-24 md:pb-32">
          <p className="eyebrow mb-6">404</p>
          <h1 className="font-extralight tracking-tight text-display-xl text-ink-headline mb-6 max-w-[18ch]">
            This page has moved, or never existed.
          </h1>
          <p className="font-body text-body text-ink-body leading-relaxed max-w-[52ch] mb-12">
            We rebuilt zeppstr.com in December 2026, so an old link may point
            somewhere that no longer exists. These will get you back on track.
          </p>

          <ul className="grid gap-px bg-rule border border-rule sm:grid-cols-2 max-w-3xl mb-12">
            {ROUTES.map((r) => (
              <li key={r.href} className="bg-white">
                <Link
                  href={r.href}
                  className="group block p-6 h-full hover:bg-brand-green/5 transition-colors"
                >
                  <span className="block font-display text-display-sm text-ink-headline group-hover:text-brand-green mb-1">
                    {r.label} →
                  </span>
                  <span className="block font-body text-body-sm text-ink-muted">{r.note}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/"
              className="inline-flex items-center rounded-md bg-brand-yellow px-5 py-3 font-body font-medium text-ink-headline hover:opacity-90 transition-opacity"
            >
              Go to the home page
            </Link>
            <Link
              href="/book-consultation"
              className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink-headline underline underline-offset-4 hover:text-brand-green"
            >
              Book a call
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

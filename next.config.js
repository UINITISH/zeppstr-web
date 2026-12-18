/** @type {import('next').NextConfig} */

// Legacy URL → new elevated URL redirect map.
//
// ⚠️ 19 Aug 2026: 12 of these 301s pointed at slugs that do not exist, so the
// old ranking URLs (/seo-services, /ppc-services, /lead-generation …) redirected
// straight into 404s — discarding their link equity permanently. Destinations
// were corrected against the real sub-service slugs in
// scripts/seed/data/sub-services.ts.
//
// If you rename a sub-service slug, update this map in the same commit and
// re-run the destination check.
const LEGACY_REDIRECTS = [
  { source: "/seo-services", destination: "/solutions/organic-growth/organic-search-strategy", permanent: true },
  { source: "/on-page-seo-services", destination: "/solutions/organic-growth/content-architecture", permanent: true },
  { source: "/off-page-seo-services", destination: "/solutions/organic-growth/authority-building", permanent: true },
  { source: "/local-seo-services", destination: "/solutions/organic-growth/local-search", permanent: true },
  { source: "/technical-seo-services", destination: "/solutions/organic-growth/technical-seo", permanent: true },
  { source: "/page-speed-optimization-services", destination: "/solutions/experience-engineering/web-development", permanent: true },
  { source: "/e-commerce-seo-services", destination: "/solutions/organic-growth/organic-search-strategy", permanent: true },
  { source: "/d2c-seo-services", destination: "/solutions/organic-growth/organic-search-strategy", permanent: true },
  { source: "/ppc-services", destination: "/solutions/performance-media/paid-search", permanent: true },
  { source: "/lead-generation", destination: "/solutions/performance-media/demand-generation", permanent: true },
  { source: "/social-media-marketing-services", destination: "/solutions/brand-engagement-lifecycle/organic-social", permanent: true },
  { source: "/email-marketing-services", destination: "/solutions/brand-engagement-lifecycle/lifecycle-email", permanent: true },
  { source: "/ui-ux-design-services", destination: "/solutions/experience-engineering/experience-design", permanent: true },
  { source: "/web-development-services", destination: "/solutions/experience-engineering/web-development", permanent: true },
  { source: "/digital-marketing-services", destination: "/solutions/growth-strategy-advisory/growth-strategy-operating-model", permanent: true },
  { source: "/app-store-optimization", destination: "/solutions/experience-engineering/web-development", permanent: true },
  // Legacy About / Contact paths
  { source: "/about-us", destination: "/about", permanent: true },
  // Old WordPress URLs with no redirect yet (crawled from zeppstr.com's
  // sitemaps on 18 Dec 2026). Bangalore pages go to the matching service until
  // the city pages (/industries/real-estate/bangalore etc.) exist.
  { source: "/blog", destination: "/insights", permanent: true },
  { source: "/privacy-policy", destination: "/privacy", permanent: true },
  { source: "/terms-and-conditions-2", destination: "/terms", permanent: true },
  { source: "/faqs-01", destination: "/faq", permanent: true },
  { source: "/404-2", destination: "/", permanent: true },
  { source: "/digital-marketing-agency-in-bangalore", destination: "/", permanent: true },
  { source: "/digital-marketing-agency-in-hsr-layout", destination: "/", permanent: true },
  { source: "/digital-marketing-services-in-bangalore", destination: "/solutions", permanent: true },
  { source: "/local-digital-marketing-agency", destination: "/solutions/organic-growth/local-search", permanent: true },
  { source: "/seo-agency-in-bangalore", destination: "/solutions/organic-growth/organic-search-strategy", permanent: true },
  { source: "/seo-company-in-bangalore", destination: "/solutions/organic-growth/organic-search-strategy", permanent: true },
  { source: "/ppc-services-2", destination: "/solutions/performance-media/paid-search", permanent: true },
  { source: "/ppc-services-in-bangalore", destination: "/solutions/performance-media/paid-search", permanent: true },
  { source: "/lead-generation-services-in-bangalore", destination: "/solutions/performance-media/demand-generation", permanent: true },
  { source: "/email-marketing-services-in-bangalore", destination: "/solutions/brand-engagement-lifecycle/lifecycle-email", permanent: true },
  { source: "/social-media-marketing-services-in-bangalore", destination: "/solutions/brand-engagement-lifecycle/organic-social", permanent: true },
  { source: "/ui-ux-design-services-in-bangalore", destination: "/solutions/experience-engineering/experience-design", permanent: true },
  { source: "/web-development-services-in-bangalore", destination: "/solutions/experience-engineering/web-development", permanent: true },
  { source: "/the-ultimate-guide-to-finding-the-best-digital-marketing-agency-in-bangalore", destination: "/insights", permanent: true },
  // WordPress theme demo content (portfolio items, team members with stock names)
  { source: "/portfolio/:path*", destination: "/work", permanent: true },
  { source: "/portfolio-category/:path*", destination: "/work", permanent: true },
  { source: "/team/:path*", destination: "/about", permanent: true },
  // Industry slugs that never existed but were linked from sub-service pages
  { source: "/industries/b2b-saas", destination: "/industries/saas-tech", permanent: true },
  { source: "/industries/direct-to-consumer", destination: "/industries/ecommerce-dtc", permanent: true },
  { source: "/industries/premium-retail", destination: "/industries/ecommerce-dtc", permanent: true },
  { source: "/industries/multi-brand-operators", destination: "/industries", permanent: true },
  // REMOVED 19 Aug 2026: { source: "/contact", destination: "/book-consultation" }
  //
  // This redirect made app/(marketing)/contact/page.tsx unreachable. That page
  // routes press enquiries, partnership enquiries, general questions and the
  // office address — none of which belong in a diagnostic application form.
  // Every "Contact" link in GlobalNav, MobileDrawer and Footer was landing on
  // a multi-step qualification form, so journalists and prospective partners
  // had nowhere to go. /contact is also listed in sitemap.ts, so the redirect
  // meant advertising a URL that immediately bounced.
  //
  // The contact page links to /book-consultation prominently for people who do
  // want an engagement, which is the correct order.
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      // Royalty-free placeholder case-study images (replaceable with real photos)
      { protocol: "https", hostname: "images.unsplash.com" },
      // Article category photography (Magnific / Freepik). This is a bridge:
      // see the note in lib/insights/category-image.ts. Once the files are
      // downloaded into /public/insights-cover/ this entry can go.
      { protocol: "https", hostname: "img.magnific.com" },
    ],
  },
  async redirects() {
    return LEGACY_REDIRECTS;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

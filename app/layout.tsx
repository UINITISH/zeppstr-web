import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@/lib/analytics/Analytics";
import { WhatsAppButton } from "@/components/utility/WhatsAppButton";
import { LiveChat } from "@/components/utility/LiveChat";
import { organizationLd, websiteLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import "@/styles/globals.css";
import { envOr } from "@/lib/env";

/**
 * Plus Jakarta Sans for display.
 * Weight 200 (extra-light) is the brand-defining hero weight.
 * Inter for body. JetBrains Mono for data callouts.
 *
 * Self-hosted (app/fonts, Latin subset, from Fontsource, OFL licence) rather
 * than next/font/google: on 17 Dec 2026 Google Fonts started returning font
 * URLs Next 14's loader can't parse, which broke every Vercel build. Local
 * files also remove the build's dependency on reaching Google at all.
 * Jakarta and Inter are variable fonts, so every weight is in one file.
 */
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-display",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(envOr(process.env.NEXT_PUBLIC_SITE_URL, "https://zeppstr.com")),
  title: {
    default: "Zeppstr — Your Growth Partner in Digital Marketing & SEO",
    template: "%s · Zeppstr",
  },
  description:
    "Growth partner for Real Estate, Healthcare, SaaS, EdTech and E-commerce: SEO, performance media and brand, built as one revenue system. Bengaluru.",
  keywords: [
    "digital marketing agency",
    "SEO services",
    "growth partner",
    "performance marketing",
    "brand consulting",
    "demand generation",
  ],
  authors: [{ name: "Zeppstr Growth Media" }],
  creator: "Zeppstr Growth Media",
  publisher: "Zeppstr Growth Media",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://zeppstr.com",
    siteName: "Zeppstr",
    title: "Zeppstr — Your Growth Partner in Digital Marketing & SEO",
    description:
      "Organic Growth, Performance Media & Brand Consulting. Your growth partner, embedded.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Zeppstr — Your Growth Partner in Digital Marketing & SEO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeppstr — Your Growth Partner",
    description:
      "Organic Growth, Performance Media & Brand Consulting. Your growth partner, embedded.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${mono.variable}`}
    >
      <head>
        <JsonLd data={[organizationLd(), websiteLd()]} />
      </head>
      <body>
        {children}
        <Analytics />
        {/* Contact floats, site-wide.
            WhatsApp sits bottom-LEFT and the chat widget bottom-RIGHT — not a
            style choice: Tawk.to and Crisp both pin their own launcher to the
            bottom-right and neither reliably allows moving it on a free tier,
            so anything else would overlap. LiveChat renders nothing until an
            env var is set, so the right corner stays empty until then. */}
        <WhatsAppButton />
        <LiveChat />
        {/* Findmigo (CRM): copies each accepted form submission to the CRM.
            The key is public by design and only works on zeppstr.com, so
            previews and localhost load the script but save no leads. */}
        <Script
          src="https://www.findmigo.com/capture.js"
          data-site="site_07oiAR_R1-_HZY6Y_Cej8KRe"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

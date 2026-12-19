import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceLd, faqLd, breadcrumbLd } from "@/lib/seo/jsonld";
import { RealEstateMarketing, FAQS } from "@/components/industries/RealEstateMarketing";

/**
 * /industries/real-estate — static route (19 Dec 2026), so the nested
 * /industries/real-estate/lead-generation page can live beside it.
 * Primary keyword: "real estate marketing companies bangalore" (260/mo India).
 * People search "Bangalore" far more than "Bengaluru": keep both on the page.
 */

const PATH = "/industries/real-estate";
const DESCRIPTION =
  "Real estate marketing company in Bangalore: Google, Meta, portals, channel partners, events and hoardings, tracked to bookings. TRU Aquapolis: 75 units sold from our leads.";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate Marketing Company in Bangalore",
  description: DESCRIPTION,
  path: PATH,
});

export default function RealEstatePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: "Real estate marketing in Bangalore", description: DESCRIPTION, url: PATH }),
          faqLd(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
          breadcrumbLd([
            { name: "Home", url: "/" },
            { name: "Industries", url: "/industries" },
            { name: "Real estate", url: PATH },
          ]),
        ]}
      />
      <RealEstateMarketing />
    </>
  );
}

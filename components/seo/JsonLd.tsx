/**
 * Structured data rendered as plain <script type="application/ld+json"> in the
 * server HTML. Do NOT use next/script for this: it injects after hydration, so
 * crawlers that don't run JavaScript (most AI crawlers, many SEO tools) never
 * see it. `<` is escaped so content can't close the script tag.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}

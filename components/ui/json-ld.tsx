import { jsonLdString } from "@/lib/seo/structured-data";

/** Structured data script. Content is escaped by jsonLdString (no </script> breakout). */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
  );
}

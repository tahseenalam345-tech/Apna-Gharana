import type { MetadataRoute } from "next"; import { SITE } from "@/lib/site"; import { getProperties } from "@/lib/supabase";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const props = await getProperties();
  return [
    { url: SITE.url, changeFrequency: "daily", priority: 1 },
    { url: `${SITE.url}/properties`, changeFrequency: "daily", priority: 0.9 },
    ...["services","about","contact"].map((p) => ({ url: `${SITE.url}/${p}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...props.map((p) => ({ url: `${SITE.url}/property/${p.slug}`, lastModified: p.created_at, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}

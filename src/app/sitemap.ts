import type { MetadataRoute } from "next"; import { SITE } from "@/lib/site"; import { getProperties } from "@/lib/supabase"; import { AREAS } from "@/lib/areas";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const props = await getProperties();
  return [
    { url: SITE.url, changeFrequency: "daily", priority: 1 },
    { url: `${SITE.url}/properties`, changeFrequency: "daily", priority: 0.9 },
    ...["services","about","contact","privacy","terms"].map((p) => ({ url: `${SITE.url}/${p}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...AREAS.map((a) => ({ url: `${SITE.url}/areas/${a.slug}`, changeFrequency: "weekly" as const, priority: 0.85 })),
    ...props.map((p) => ({ url: `${SITE.url}/property/${p.slug}`, lastModified: p.created_at, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}

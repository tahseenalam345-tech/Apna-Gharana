import type { Metadata } from "next"; import { notFound } from "next/navigation";
import Image from "next/image"; import Link from "next/link";
import { Check, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb"; import PropertyCard from "@/components/PropertyCard";
import { AREAS, getArea } from "@/lib/areas"; import { getProperties } from "@/lib/supabase"; import { SITE, wa } from "@/lib/site";
export const revalidate = 300;
export function generateStaticParams() { return AREAS.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArea((await params).slug); if (!a) return { title: "Area Not Found" };
  const title = `Properties in ${a.name}, ${a.tagline} — Houses, Plots & Commercial`;
  const description = `${a.about} Browse verified houses, plots and commercial property in ${a.name} with Apna Gharana Real Estate & Builders. Call ${SITE.phone}.`;
  return { title, description, alternates: { canonical: `/areas/${a.slug}` },
    openGraph: { title, description, url: `/areas/${a.slug}`, images: [{ url: a.image, alt: a.name }] },
    twitter: { card: "summary_large_image", title, images: [a.image] } };
}
export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArea((await params).slug); if (!a) notFound();
  const props = (await getProperties()).filter(a.match);
  return <div style={{ background: "linear-gradient(180deg,#f4f1e8 0%,#eef2ea 60%,#faf6ee 100%)" }}>
    <div className="mx-auto max-w-6xl px-4 pt-5 pb-8">
      <Breadcrumb backHref="/" items={[{ label: "Home", href: "/" }, { label: "Popular Areas", href: "/#areas" }, { label: a.name }]} />
      <div className="relative rounded-3xl overflow-hidden aspect-[16/8] sm:aspect-[16/6]">
        <Image src={a.image} alt={`${a.name}, ${a.tagline}`} fill priority sizes="(max-width:640px) 100vw, 1152px" className="object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,59,52,.72), transparent 60%)" }} aria-hidden="true" />
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h1 className="font-extrabold text-xl sm:text-3xl leading-tight" style={{ fontFamily: "var(--font-manrope),sans-serif" }}>{a.name}</h1>
          <p className="text-xs sm:text-sm text-white/85 flex items-center gap-1 mt-0.5"><MapPin size={12} />{a.tagline} · {props.length} {props.length === 1 ? "property" : "properties"} available</p>
        </div>
      </div>
      <div className="glass rounded-3xl p-4 sm:p-5 mt-4">
        <p className="text-sm sm:text-[15px] leading-relaxed text-teal-dark/85">{a.about}</p>
        <ul className="flex flex-wrap gap-1.5 mt-3">
          {a.highlights.map((h) => <li key={h} className="inline-flex items-center gap-1 text-xs font-semibold pill-glass rounded-full px-2.5 py-1 text-teal-dark"><Check size={12} className="text-bronze" />{h}</li>)}
        </ul>
      </div>
      <h2 className="mt-6 font-extrabold text-teal-dark text-lg sm:text-2xl" style={{ fontFamily: "var(--font-manrope),sans-serif" }}>
        Properties in {a.name}
      </h2>
      {props.length ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-3">
          {props.map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>
      ) : (
        <div className="glass rounded-3xl p-6 text-center mt-3">
          <p className="text-sm text-teal-dark">No listings in {a.name} right now. Tell us what you are looking for and we will find it.</p>
          <a href={wa(`Hello, I am looking for a property in ${a.name}.`)} target="_blank" rel="noopener"
            className="inline-block mt-3 btn-pill-dark"><span className="whitespace-nowrap">Ask on WhatsApp</span></a>
        </div>
      )}
      <div className="text-center mt-6">
        <Link href="/properties" className="btn-pill-white"><span className="whitespace-nowrap">View All Properties</span><span className="btn-arrow" aria-hidden="true">→</span></Link>
      </div>
    </div>
  </div>;
}

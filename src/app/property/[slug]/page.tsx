import type { Metadata } from "next"; import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb"; import Gallery from "@/components/Gallery"; import PropertyCard from "@/components/PropertyCard";
import { getProperties, getProperty } from "@/lib/supabase"; import { SITE, fmtPKR, sizeLabel, wa } from "@/lib/site";
export const revalidate = 300;
export async function generateStaticParams(){ return (await getProperties()).map(p=>({slug:p.slug})); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> {
  const p = await getProperty((await params).slug); if(!p) return { title: "Property nahi mili" };
  const title = `${p.title} — ${fmtPKR(p.price)} in ${p.area}, ${p.city}`;
  return { title, description: p.description.slice(0,160), alternates:{canonical:`/property/${p.slug}`},
    openGraph:{ title, description:p.description.slice(0,160), url:`/property/${p.slug}`, images:[{url:p.images[0],alt:p.title}] },
    twitter:{ card:"summary_large_image", title, images:[p.images[0]] } };
}
export default async function PropertyPage({ params }: { params: Promise<{slug:string}> }) {
  const p = await getProperty((await params).slug); if(!p) notFound();
  const similar = (await getProperties()).filter(x=>x.slug!==p.slug&&(x.area===p.area||x.type===p.type)).slice(0,3);
  const specs: [string,string][] = [["Type",p.type],["Purpose",p.purpose==="rent"?"For Rent":"For Sale"],["Size",sizeLabel(p.area_marla)],
    ["Bedrooms",String(p.beds||"—")],["Bathrooms",String(p.baths||"—")],["Kitchens",String(p.kitchens||"—")],
    ["Floors",String(p.floors||"—")],["Parking",String(p.parking||"—")],["Furnished",p.furnished?"Yes":"No"],["Address",p.address]];
  const jsonLd = { "@context":"https://schema.org","@type":"RealEstateListing", name:p.title, description:p.description,
    url:`${SITE.url}/property/${p.slug}`, image:p.images, datePosted:p.created_at,
    offers:{ "@type":"Offer", price:p.price, priceCurrency:"PKR", availability:"https://schema.org/InStock" },
    address:{ "@type":"PostalAddress", streetAddress:p.address, addressLocality:p.city, addressRegion:"Punjab", addressCountry:"PK" } };
  return <div className="bg-page-property"><article className="mx-auto max-w-6xl px-4 pt-5">
    <Breadcrumb backHref="/properties" items={[{label:"Home",href:"/"},{label:"Properties",href:"/properties"},{label:p.title}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
    <Gallery images={p.images} title={p.title} video={p.video_url}/>
    <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 mt-5">
      <div className="bg-cream rounded-3xl clay border border-[#eee2c8] p-5">
        <p className="font-serif text-2xl text-bronze">{fmtPKR(p.price)}{p.purpose==="rent"&&<span className="text-sm text-sage"> /month</span>}</p>
        <h1 className="font-serif text-2xl text-teal-dark mt-1">{p.title}</h1>
        <p className="text-sm text-sage">{p.address}, {p.city}{p.verified?" · ✓ Verified":""}</p>
        <p className="flex flex-wrap gap-2 mt-3 text-xs">{[sizeLabel(p.area_marla),p.beds&&`${p.beds} Bed`,p.baths&&`${p.baths} Bath`,p.type].filter(Boolean).map((s,i)=>
          <span key={i} className="bg-ivory border border-[#e7dcc4] rounded-full px-3 py-1.5 text-teal-dark">{s}</span>)}</p>
        <h2 className="font-serif text-xl text-teal-dark mt-5">Description</h2><p className="text-sm text-teal-dark/85 mt-1">{p.description}</p>
        <h2 className="font-serif text-xl text-teal-dark mt-5">Features</h2>
        <ul className="flex flex-wrap gap-1.5 mt-2">{p.features.map(f=><li key={f} className="text-xs bg-teal/10 text-teal-dark rounded-full px-3 py-1.5">✓ {f}</li>)}</ul>
        <h2 className="font-serif text-xl text-teal-dark mt-5">Details</h2>
        <table className="w-full text-sm mt-2"><tbody>{specs.map(([k,v])=>
          <tr key={k} className="border-b border-[#f0e6cf]"><th className="text-left py-2 text-sage font-medium">{k}</th><td className="py-2 text-teal-dark">{v}</td></tr>)}</tbody></table>
        <h2 className="font-serif text-xl text-teal-dark mt-5">Nearby</h2>
        <ul className="text-sm text-teal-dark/85 mt-1 space-y-1">{p.nearby.map(n=><li key={n}>📍 {n}</li>)}</ul>
        <iframe title={`Map of ${p.area}, ${p.city}`} loading="lazy" className="w-full h-56 rounded-2xl mt-4 border-0"
          src={`https://www.google.com/maps?q=${encodeURIComponent(p.address+", "+p.city)}&output=embed`}/>
      </div>
      <aside className="bg-teal text-ivory rounded-3xl clay p-5 h-fit md:sticky md:top-20">
        <h2 className="font-serif text-xl">Visit Book Karen</h2>
        <p className="text-sm text-ivory/85 mt-1">{SITE.name}<br/>{SITE.address}</p>
        <a href={wa(`Assalam-o-Alaikum, mujhe "${p.title}" (${fmtPKR(p.price)}, ${p.area}) ki visit book karni hai.`)} target="_blank" rel="noopener"
           className="block text-center mt-4 bg-[#25d366] text-white py-2.5 rounded-full text-sm font-semibold">WhatsApp par Visit</a>
        <a href={`tel:+${SITE.whatsapp}`} className="block text-center mt-2 bg-cream text-teal-dark py-2.5 rounded-full text-sm font-semibold">Call <span dir="ltr" className="ltr-num">{SITE.phone}</span></a>
        {p.purpose==="sale" && <p className="text-xs text-ivory/75 mt-4">Installment estimate: 20% down ({fmtPKR(p.price*0.2)}), baqi bank/home-loan par — exact plan call par confirm karen.</p>}
      </aside>
    </div>
    {similar.length>0 && <section className="mt-8" aria-labelledby="similar"><h2 id="similar" className="font-serif text-2xl text-teal-dark">Similar Properties</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">{similar.map(s=><PropertyCard key={s.id} p={s}/>)}</div></section>}
  </article></div>;
}

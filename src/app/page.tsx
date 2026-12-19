import Link from "next/link"; import Image from "next/image";
import PropertyCard from "@/components/PropertyCard"; import { getProperties } from "@/lib/supabase"; import { SITE, wa } from "@/lib/site";
export const revalidate = 300;
const PILLS = [["5 Marla","/properties?size=5"],["10 Marla","/properties?size=10"],["1 Kanal","/properties?size=20"],["Houses","/properties?type=House"],["Plots","/properties?type=Plot"],["For Rent","/properties?purpose=rent"]];
export default async function Home(){
  const all = await getProperties();
  const featured = all.filter(p=>p.featured).slice(0,6);
  const latest = all.slice(0,6);
  return <div>
    <section className="bg-hero"><div className="mx-auto max-w-6xl px-4 pt-6 pb-8">
      <div className="glass rounded-[2rem] p-5 sm:p-8 max-w-full grid sm:grid-cols-2 gap-5 items-center">
        <div className="min-w-0 max-w-full">
          <p className="inline-block text-[11px] tracking-[0.2em] uppercase text-bronze badge-glass rounded-full px-3 py-1">{SITE.tagline}</p>
          <h1 className="font-serif text-[26px] sm:text-4xl leading-snug break-words text-teal-dark mt-3">Your dream home in <span className="gold-text">Kharian &amp; Sarai Alamgir</span></h1>
          <p className="text-sm text-teal-dark/75 mt-2">Verified houses, plots &amp; commercial property in New Metro City and Grand City.</p>
          <p className="text-bronze mt-1 break-words" lang="ur" dir="rtl">{SITE.urduLine}</p>
          <form action="/properties" className="mt-4 flex max-w-full input-glass rounded-full p-1">
            <input name="q" placeholder="Search area, e.g. New Metro City" aria-label="Search properties" className="flex-1 min-w-0 bg-transparent px-3 text-sm outline-none"/>
            <button className="shrink-0 btn-liquid text-sm px-5 py-2 rounded-full font-semibold">Search</button>
          </form>
          <div className="flex gap-1.5 mt-3 overflow-x-auto no-scrollbar max-w-full">
            {PILLS.map(([l,h])=><Link key={l} href={h} className="shrink-0 text-xs px-3 py-1.5 rounded-full pill-glass">{l}</Link>)}
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-t-[6rem] rounded-b-3xl overflow-hidden glass">
          <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=75" alt="Modern house for sale in New Metro City, Kharian" fill priority sizes="(max-width:640px) 100vw, 50vw" className="object-cover"/>
        </div>
      </div></div>
    </section>
    <section className="bg-band-ivory" aria-labelledby="featured"><div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-end justify-between"><h2 id="featured" className="font-serif text-2xl text-teal-dark">Featured Properties</h2>
      <Link href="/properties" className="pill-glass text-xs font-semibold px-3.5 py-1.5 rounded-full">View all →</Link></div>
      {featured.length ? <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">{featured.map(p=><PropertyCard key={p.id} p={p}/>)}</div>
      : <p className="text-sage mt-4">No listings are available yet — new properties are coming soon. Ask us on WhatsApp.</p>}
    </div></section>
    <section className="bg-band-teal" aria-labelledby="areas"><div className="mx-auto max-w-6xl px-4 py-8">
      <h2 id="areas" className="font-serif text-2xl text-teal-dark">Popular Areas</h2>
      <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar max-w-full">
        {["New Metro City","Grand City","Kharian Cantt","Sarai Alamgir","Main GT Road"].map(a=>
          <Link key={a} href={`/properties?q=${encodeURIComponent(a)}`} className="shrink-0 card-liquid rounded-2xl px-4 py-3 text-sm text-teal-dark">{a}</Link>)}
      </div>
    </div></section>
    <section className="bg-band-sand" aria-labelledby="latest"><div className="mx-auto max-w-6xl px-4 py-8">
      <h2 id="latest" className="font-serif text-2xl text-teal-dark">Latest Listings</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">{latest.map(p=><PropertyCard key={p.id} p={p}/>)}</div>
    </div></section>
    <section className="bg-band-ivory"><div className="mx-auto max-w-6xl px-4 py-8">
      <div className="glass-dark rounded-[2rem] text-ivory p-6 text-center">
        <h2 className="font-serif text-2xl">Buying or selling a property?</h2>
        <p className="text-sm text-ivory/85 mt-1">Buy · Sell · Invest · Construction — honest guidance on one call.</p>
        <a href={wa("Hello, I would like information about a property.")} target="_blank" rel="noopener" className="inline-block mt-4 btn-liquid btn-bronze px-6 py-2.5 rounded-full text-sm font-semibold">WhatsApp <span dir="ltr" className="ltr-num">{SITE.phone}</span></a>
      </div></div>
    </section>
  </div>;
}

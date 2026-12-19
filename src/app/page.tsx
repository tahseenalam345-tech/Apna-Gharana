import Link from "next/link"; import Image from "next/image";
import PropertyCard from "@/components/PropertyCard"; import { getProperties } from "@/lib/supabase"; import { SITE, wa } from "@/lib/site";
export const revalidate = 300;
const PILLS = [["5 Marla","/properties?size=5"],["10 Marla","/properties?size=10"],["1 Kanal","/properties?size=20"],["Houses","/properties?type=House"],["Plots","/properties?type=Plot"],["For Rent","/properties?purpose=rent"]];
export default async function Home(){
  const all = await getProperties();
  const featured = all.filter(p=>p.featured).slice(0,6);
  const latest = all.slice(0,6);
  return <div>
    <section className="relative overflow-hidden overflow-x-clip" aria-label="Apna Gharana — Find your dream home">
      {/* Ambient glow — KoDriftDev bottom-right radiance, teal/bronze */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div style={{position:"absolute",bottom:"-100px",right:"-70px",width:"820px",height:"640px",borderRadius:"50%",
          background:"radial-gradient(ellipse at 65% 65%, rgba(47,163,138,.55) 0%, rgba(20,82,74,.42) 32%, rgba(13,59,52,.26) 58%, rgba(176,125,60,.14) 78%, transparent 100%)",filter:"blur(95px)"}}/>
        <div style={{position:"absolute",bottom:"-60px",left:"22%",width:"560px",height:"360px",borderRadius:"50%",
          background:"radial-gradient(circle, rgba(201,154,75,.30) 0%, rgba(176,125,60,.20) 45%, rgba(138,95,36,.10) 78%, transparent 100%)",filter:"blur(110px)"}}/>
      </div>
      <div className="relative mx-auto w-full px-2.5 sm:px-5" style={{maxWidth:"1360px"}}>
        <div className="relative mx-0 sm:mx-4 md:mx-6 lg:mx-8 rounded-2xl sm:rounded-2xl overflow-hidden"
          style={{border:"none",background:"linear-gradient(150deg, rgba(255,253,248,.68) 0%, rgba(250,246,238,.42) 50%, rgba(233,239,230,.28) 100%)",
            boxShadow:"0 24px 60px -12px rgba(13,59,52,.12), inset 0 1px 1px rgba(255,255,255,.95)",
            backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",
            paddingTop:"clamp(36px,4vw,46px)",paddingBottom:"clamp(12px,1.6vw,20px)",
            paddingLeft:"clamp(1.1rem,4vw,2.5rem)",paddingRight:"clamp(1.1rem,4vw,2.5rem)"}}>
          <div className="pointer-events-none absolute inset-0" aria-hidden="true"
            style={{backgroundImage:"radial-gradient(rgba(127,140,128,.38) 1.1px, transparent 1.1px)",backgroundSize:"22px 22px"}}/>
          <div className="pointer-events-none absolute -bottom-28 -right-20 rounded-full" aria-hidden="true"
            style={{width:"720px",height:"560px",background:"radial-gradient(circle at center, rgba(47,163,138,.48) 0%, rgba(20,82,74,.34) 32%, rgba(13,59,52,.20) 60%, rgba(176,125,60,.12) 80%, transparent 100%)",filter:"blur(75px)"}}/>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-56" aria-hidden="true"
            style={{background:"linear-gradient(to top, rgba(18,131,107,.55) 0%, rgba(47,163,138,.38) 38%, rgba(201,154,75,.14) 68%, transparent 100%)"}}/>
          {/* Welcome line — KoDriftDev particle typography slot */}
          <div className="absolute top-2 sm:top-3 left-1/2 -translate-x-1/2 z-30 w-[94%] max-w-[680px] text-center">
            <span className="inline-block px-4 py-1 rounded-full text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] uppercase"
              style={{fontFamily:"var(--font-manrope),sans-serif",
                background:"radial-gradient(ellipse 80% 100% at center, rgba(253,249,239,.97) 0%, rgba(253,249,239,.9) 55%, transparent 100%)"}}>
              <span className="gold-text">Hi, welcome to Apna Gharana</span>
            </span>
          </div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[54%_46%] gap-4 lg:gap-6 items-center">
            <div className="relative z-20 flex flex-col justify-center lg:max-w-[540px] gap-2.5 sm:gap-3 min-w-0">
              <h1 className="hero-headline flex flex-col items-start cursor-default">
                <span className="block select-none hero-rise"><span className="headline-shine-word headline-shine-dark headline-word-1">Find your</span></span>
                <span className="block select-none ml-[0.32em] sm:ml-[0.45em] hero-rise" style={{animationDelay:".08s",fontSize:"1.22em",lineHeight:1.02,letterSpacing:"0.01em"}}><span className="headline-shine-word headline-shine-accent headline-word-2">DREAM</span></span>
                <span className="block select-none ml-[0.95em] sm:ml-[1.35em] hero-rise" style={{animationDelay:".16s"}}><span className="headline-shine-word headline-shine-dark headline-word-3">home.</span></span>
              </h1>
              <div className="inline-flex items-center gap-2 sm:gap-3 self-start flex-wrap hero-rise" style={{transform:"rotate(-1.5deg)",animationDelay:".12s"}}>
                <div className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-xl sm:rounded-2xl"
                  style={{background:"rgba(255,253,248,.85)",backdropFilter:"blur(20px) saturate(130%)",WebkitBackdropFilter:"blur(20px) saturate(130%)",
                    border:"1.5px solid rgba(20,82,74,.42)",boxShadow:"inset 0 1px 1px rgba(255,255,255,.95), 0 8px 30px rgba(20,82,74,.16)"}}>
                  <span className="font-extrabold text-[12px] sm:text-sm md:text-base"
                    style={{fontFamily:"var(--font-manrope),sans-serif",letterSpacing:"-0.038em",lineHeight:1.05,
                      background:"linear-gradient(135deg,#0d3b34 0%,#14524a 45%,#b07d3c 100%)",
                      WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
                    Houses. Plots. Commercial.
                  </span>
                </div>
                <div className="hidden sm:inline-flex items-center"
                  style={{padding:"6px 14px",borderRadius:"9999px",
                    background:"linear-gradient(135deg,#0d3b34 0%,#14524a 55%,#b07d3c 130%)",
                    boxShadow:"0 4px 16px rgba(20,82,74,.32)",border:"1px solid rgba(255,255,255,.45)",
                    transform:"rotate(2deg) translateY(3px)"}}>
                  <span className="text-[12px] font-bold text-white tracking-wide">Real Estate &amp; Builders</span>
                </div>
              </div>
              <p className="hero-rise" style={{fontSize:"clamp(13px,1.2vw,15px)",lineHeight:1.45,color:"rgba(18,33,29,.68)",maxWidth:"430px",animationDelay:".18s"}}>
                Verified houses, plots &amp; commercial property in New Metro City, Grand City, Kharian and Sarai Alamgir.
              </p>
              <p className="text-bronze -mt-1 text-sm break-words" lang="ur" dir="rtl" style={{maxWidth:"430px"}}>{SITE.urduLine}</p>
              <div className="flex flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 pt-0.5 w-full hero-rise" style={{animationDelay:".24s"}}>
                <a href={wa("Hello, I would like to book a property visit.")} target="_blank" rel="noopener"
                  className="btn-pill-dark flex-1 sm:flex-initial text-xs sm:text-sm shrink-0">
                  <span className="truncate">Book a Visit</span><span className="btn-arrow" aria-hidden="true">→</span>
                </a>
                <Link href="/properties" className="btn-pill-white flex-1 sm:flex-initial text-xs sm:text-sm shrink-0">
                  <span className="truncate">View Properties</span><span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
              <form action="/properties" className="flex max-w-full input-glass rounded-full p-0.5 hero-rise" style={{animationDelay:".3s"}}>
                <input name="q" placeholder="Search area, e.g. New Metro City" aria-label="Search properties" className="flex-1 min-w-0 bg-transparent px-3 text-sm outline-none"/>
                <button className="shrink-0 btn-liquid text-sm px-4 py-1.5 rounded-full font-semibold">Search</button>
              </form>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar max-w-full hero-rise" style={{animationDelay:".36s"}}>
                {PILLS.map(([l,h])=><Link key={l} href={h} className="shrink-0 text-xs px-3 py-1.5 rounded-full pill-glass">{l}</Link>)}
              </div>
            </div>
            {/* Right visual — tilted glass stack */}
            <div className="relative flex items-center justify-center lg:justify-end w-full min-w-0 z-20 px-2 sm:px-6 lg:px-0">
              <div className="relative w-full max-w-[340px] sm:max-w-[420px]">
                <div className="absolute inset-0 rounded-[1.8rem] glass" aria-hidden="true" style={{transform:"rotate(4deg) translate(10px,8px)"}}/>
                <div className="relative rounded-[1.8rem] p-2 glass" style={{transform:"rotate(-2deg)"}}>
                  <div className="relative aspect-[16/9] lg:aspect-[4/3] rounded-[1.4rem] overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=75" alt="Modern house for sale in New Metro City, Kharian" fill priority sizes="(max-width:640px) 92vw, 520px" className="object-cover"/>
                  </div>
                  <div className="absolute left-4 bottom-4 badge-liquid text-[11px] font-bold px-3 py-1.5 rounded-full">✓ Verified Listings</div>
                  <div className="absolute right-4 top-4 badge-glass text-[11px] font-bold px-3 py-1.5 rounded-full">New Metro City</div>
                </div>
              </div>
            </div>
          </div>
          {/* Giant outline watermark */}
          <div className="pointer-events-none relative z-0 -mt-2 sm:-mt-6 -mb-[0.30em] select-none text-center sm:text-right overflow-hidden" aria-hidden="true">
            <span className="hero-watermark block whitespace-nowrap" style={{fontSize:"clamp(2.9rem,10.5vw,10rem)"}}>Apna Gharana</span>
          </div>
        </div>
      </div>
    </section>
    <section className="bg-band-ivory" aria-labelledby="featured"><div className="mx-auto max-w-6xl px-4 pt-5 pb-8">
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

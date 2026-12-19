import Link from "next/link"; import Image from "next/image"; import { SITE, wa } from "@/lib/site";
export default function Footer(){
  return <>
  <footer className="mt-10 bg-teal-dark text-ivory">
    <div className="mx-auto max-w-6xl px-4 py-8 grid grid-cols-1 gap-6 sm:grid-cols-3 text-sm">
      <div><Image src={SITE.logo} alt="Apna Gharana Real Estate & Builders logo" width={96} height={96} className="rounded-full object-cover mb-3"/><p className="font-serif text-xl">Apna Gharana</p><p className="text-sage"><span lang="ur" dir="rtl" style={{unicodeBidi:"isolate"}}>{SITE.urdu}</span> · {SITE.tagline}</p><p className="mt-2 text-ivory/80" lang="ur" dir="rtl">{SITE.urduLine}</p></div>
      <nav aria-label="Footer" className="flex flex-col gap-1.5">
        {[["Properties","/properties"],["Services","/services"],["About","/about"],["Contact","/contact"],["Admin","/admin"]].map(([l,h])=><Link key={h} href={h} className="hover:text-bronze">{l}</Link>)}
      </nav>
      <address className="not-italic text-ivory/85 space-y-1.5">
        <p>{SITE.address}</p><p><a href={`tel:+${SITE.whatsapp}`} className="hover:text-bronze"><span dir="ltr" className="ltr-num">{SITE.phone}</span></a></p><p><a href={`tel:+${SITE.whatsapp2}`} className="hover:text-bronze"><span dir="ltr" className="ltr-num">{SITE.phone2}</span></a></p>
        <p><a href={`mailto:${SITE.email}`} className="hover:text-bronze break-all"><span dir="ltr" className="ltr-num">{SITE.email}</span></a></p>
      </address>
    </div>
    <p className="text-center text-xs text-ivory/60 pb-5">© {new Date().getFullYear()} Apna Gharana Real Estate &amp; Builders, Kharian</p>
  </footer>
  <a href={wa("Assalam-o-Alaikum, mujhe property ki maloomat chahiye.")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
     className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25d366] text-white grid place-items-center clay text-2xl">✆</a>
  </>;
}

import type { Metadata } from "next"; import Image from "next/image"; import Breadcrumb from "@/components/Breadcrumb"; import { SITE } from "@/lib/site";
export const metadata: Metadata = { title:"About Apna Gharana Real Estate & Builders, Kharian",
  description:"Apna Gharana Real Estate & Builders — Main Boulevard, New Metro City, Kharian. Trust, Quality, Deal. Houses, plots and construction in Kharian & Sarai Alamgir.",
  alternates:{canonical:"/about"}, openGraph:{title:"About | Apna Gharana Kharian",url:"/about"} };
export default function About(){ return <div className="bg-page-about"><section className="mx-auto max-w-3xl px-4 pt-5">
  <Breadcrumb items={[{label:"Home",href:"/"},{label:"About"}]} />
  <Image src={SITE.logo} alt="Apna Gharana Real Estate & Builders logo" width={140} height={140} className="rounded-full object-cover glass mb-4" priority/><h1 className="font-serif text-3xl text-teal-dark">About <span className="gold-text">Apna Gharana</span></h1>
  <p className="text-bronze mt-1" lang="ur" dir="rtl">{SITE.urdu} — {SITE.urduLine}</p>
  <div className="glass rounded-3xl p-5 mt-4 text-sm leading-relaxed text-teal-dark/90 space-y-3">
    <p>Apna Gharana Real Estate &amp; Builders buys, sells and builds houses, plots and commercial property in Kharian and Sarai Alamgir — especially in New Metro City and Grand City.</p>
    <p>Our principle is simple: <strong>{SITE.tagline}</strong>. Verified listings, clear pricing and honest guidance on every deal — whether you are buying your first home or investing.</p>
    <p>Office: {SITE.address}<br/>Phone/WhatsApp: <span dir="ltr" className="ltr-num">{SITE.phone}</span> · <span dir="ltr" className="ltr-num">{SITE.phone2}</span><br/>Email: <span dir="ltr" className="ltr-num">{SITE.email}</span></p>
  </div>
</section></div>; }

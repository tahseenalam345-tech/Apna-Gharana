import type { Metadata } from "next"; import Image from "next/image"; import Breadcrumb from "@/components/Breadcrumb"; import { SITE } from "@/lib/site";
export const metadata: Metadata = { title:"About Apna Gharana Real Estate & Builders, Kharian",
  description:"Apna Gharana Real Estate & Builders — Main Boulevard, New Metro City, Kharian. Trust, Quality, Deal. Houses, plots and construction in Kharian & Sarai Alamgir.",
  alternates:{canonical:"/about"}, openGraph:{title:"About | Apna Gharana Kharian",url:"/about"} };
export default function About(){ return <div className="bg-page-about"><section className="mx-auto max-w-3xl px-4 pt-5">
  <Breadcrumb items={[{label:"Home",href:"/"},{label:"About"}]} />
  <Image src={SITE.logo} alt="Apna Gharana Real Estate & Builders logo" width={140} height={140} className="rounded-full object-cover clay mb-4" priority/><h1 className="font-serif text-3xl text-teal-dark">About <span className="gold-text">Apna Gharana</span></h1>
  <p className="text-bronze mt-1" lang="ur" dir="rtl">{SITE.urdu} — {SITE.urduLine}</p>
  <div className="bg-cream rounded-3xl clay border border-[#eee2c8] p-5 mt-4 text-sm leading-relaxed text-teal-dark/90 space-y-3">
    <p>Apna Gharana Real Estate &amp; Builders Kharian aur Sarai Alamgir mein houses, plots aur commercial property ki khareed-o-farokht aur construction ka kaam karta hai — khaas tor par New Metro City aur Grand City mein.</p>
    <p>Hamara usool simple hai: <strong>{SITE.tagline}</strong>. Verified listings, saaf qeemat, aur har deal mein honest guidance — chahe aap pehla ghar le rahe hon ya investment kar rahe hon.</p>
    <p>Office: {SITE.address}<br/>Phone/WhatsApp: <span dir="ltr" className="ltr-num">{SITE.phone}</span> · <span dir="ltr" className="ltr-num">{SITE.phone2}</span><br/>Email: <span dir="ltr" className="ltr-num">{SITE.email}</span></p>
  </div>
</section></div>; }

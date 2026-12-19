import type { Metadata } from "next"; import Breadcrumb from "@/components/Breadcrumb"; import { SITE, wa } from "@/lib/site";
export const metadata: Metadata = { title:"Real Estate Services in Kharian — Buy, Sell, Invest, Construction",
  description:"Apna Gharana services: property buying, selling, investment guidance and construction in New Metro City, Grand City, Kharian and Sarai Alamgir.",
  alternates:{canonical:"/services"}, openGraph:{title:"Services | Apna Gharana Kharian",url:"/services"} };
const S=[["Buy","Verified houses aur plots, clear title check ke saath — New Metro City, Grand City, Kharian, Sarai Alamgir."],
["Sell","Apni property sahi qeemat par, serious buyers tak — listing, photos aur visit hum sambhalte hain."],
["Invest","Installment plots aur growth areas par honest guidance, overseas Pakistanis ke liye remote process."],
["Construction","Plot se ghar tak — naqsha, grey structure aur finishing, quality material ke saath."]];
export default function Services(){ return <div className="bg-page-services"><section className="mx-auto max-w-6xl px-4 pt-5">
  <Breadcrumb items={[{label:"Home",href:"/"},{label:"Services"}]} />
  <h1 className="font-serif text-3xl text-teal-dark">Our <span className="gold-text">Services</span></h1>
  <p className="text-sm text-sage mt-1">{SITE.tagline} — {SITE.address}</p>
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-5">{S.map(([t,d])=>
    <article key={t} className="bg-cream rounded-3xl clay border border-[#eee2c8] p-5">
      <h2 className="font-serif text-xl text-teal-dark">{t}</h2><p className="text-sm text-teal-dark/80 mt-1">{d}</p></article>)}</div>
  <a href={wa("Assalam-o-Alaikum, mujhe aapki services ki maloomat chahiye.")} target="_blank" rel="noopener"
     className="inline-block mt-6 bg-teal text-white px-6 py-2.5 rounded-full text-sm">WhatsApp <span dir="ltr" className="ltr-num">{SITE.phone}</span></a>
</section></div>; }

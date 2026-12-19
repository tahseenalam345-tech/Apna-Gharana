"use client";
import { useState } from "react"; import Breadcrumb from "@/components/Breadcrumb"; import { SITE, wa } from "@/lib/site";
export default function Contact(){
  const [name,setName]=useState(""); const [msg,setMsg]=useState("");
  return <div className="bg-page-contact"><section className="mx-auto max-w-3xl px-4 pt-5">
    <Breadcrumb items={[{label:"Home",href:"/"},{label:"Contact"}]} />
    <h1 className="font-serif text-3xl text-teal-dark">Contact <span className="gold-text">Us</span></h1>
    <p className="text-sm text-sage mt-1">{SITE.address} · <span dir="ltr" className="ltr-num">{SITE.phone}</span> · <span dir="ltr" className="ltr-num">{SITE.phone2}</span></p>
    <form className="bg-cream rounded-3xl clay border border-[#eee2c8] p-5 mt-4 grid grid-cols-1 gap-3"
      onSubmit={e=>{e.preventDefault();window.open(wa(`Assalam-o-Alaikum, main ${name}. ${msg}`),"_blank");}}>
      <label className="text-sm text-teal-dark">Naam<input required value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full bg-ivory border border-[#e7dcc4] rounded-xl px-3 py-2.5 outline-none"/></label>
      <label className="text-sm text-teal-dark">Message<textarea required value={msg} onChange={e=>setMsg(e.target.value)} rows={4} placeholder="Mujhe 5 Marla house chahiye New Metro City mein…" className="mt-1 w-full bg-ivory border border-[#e7dcc4] rounded-xl px-3 py-2.5 outline-none"/></label>
      <button className="bg-teal text-white py-2.5 rounded-full text-sm font-semibold">WhatsApp par Bhejen</button>
    </form>
    <iframe title="Apna Gharana office map — Main Boulevard, New Metro City, Kharian" loading="lazy" className="w-full h-64 rounded-3xl mt-4 border-0 clay"
      src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`}/>
  </section></div>;
}

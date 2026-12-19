"use client";
import Link from "next/link"; import Image from "next/image"; import { useState } from "react";
import { Menu, X } from "lucide-react"; import { SITE } from "@/lib/site";
const NAV = [["Home","/"],["Properties","/properties"],["Services","/services"],["About","/about"],["Contact","/contact"]];
export default function Header(){
  const [open,setOpen]=useState(false);
  return <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-[#e7dcc4]">
    <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between gap-3">
      <Link href="/" className="flex items-center gap-2 min-w-0" aria-label="Apna Gharana home">
        <Image src={SITE.logo} alt="Apna Gharana logo" width={40} height={40} className="rounded-full object-cover shrink-0" priority/>
        <span className="leading-tight"><span className="block font-serif text-lg text-teal-dark truncate">Apna Gharana</span>
        <span className="block text-[10px] tracking-[0.18em] text-bronze uppercase">Real Estate &amp; Builders</span></span>
      </Link>
      <nav className="hidden md:flex gap-1" aria-label="Main">
        {NAV.map(([l,h])=><Link key={h} href={h} className="px-3 py-1.5 rounded-full text-sm text-teal-dark hover:bg-teal hover:text-white transition">{l}</Link>)}
      </nav>
      <button onClick={()=>setOpen(!open)} className="md:hidden p-2 text-teal-dark" aria-label="Menu">{open?<X size={22}/>:<Menu size={22}/>}</button>
    </div>
    {open && <nav className="md:hidden px-4 pb-3 flex flex-wrap gap-1.5" aria-label="Mobile">
      {NAV.map(([l,h])=><Link key={h} href={h} onClick={()=>setOpen(false)} className="px-3 py-1.5 rounded-full text-sm bg-ivory border border-[#e7dcc4] text-teal-dark">{l}</Link>)}
      <span className="w-full text-xs text-bronze pt-1">{SITE.urdu} · {SITE.phone} · {SITE.phone2}</span>
    </nav>}
  </header>;
}

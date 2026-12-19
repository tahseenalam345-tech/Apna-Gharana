"use client";
import Link from "next/link"; import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react"; import { SITE, wa } from "@/lib/site";
const NAV = [["Home","/"],["Properties","/properties"],["Services","/services"],["About","/about"],["Contact","/contact"]];
export default function Header(){
  const [open,setOpen]=useState(false);
  const pathname = usePathname();
  useEffect(()=>{
    document.body.style.overflow = open ? "hidden" : "";
    return ()=>{ document.body.style.overflow = ""; };
  },[open]);
  const isActive = (h:string)=> h==="/" ? pathname==="/" : pathname.startsWith(h);
  return <>
  {/* Announcement strip — KoDriftDev style thin top line */}
  <a href={`tel:+${SITE.whatsapp}`} dir="ltr"
    className="block bg-gradient-to-r from-teal-dark via-teal to-bronze text-white text-center text-[11px] sm:text-xs font-medium leading-none py-2 px-2 whitespace-nowrap overflow-hidden text-ellipsis">
    <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/90 align-middle mr-1.5 animate-pulse"/>
    <span className="sm:hidden">🏠 New Metro City plots &amp; houses — <span dir="ltr" className="ltr-num font-semibold">{SITE.phone}</span></span>
    <span className="hidden sm:inline">🏠 New Metro City Kharian mein plots &amp; houses available — Call <span dir="ltr" className="ltr-num font-semibold">{SITE.phone}</span></span>
  </a>
  <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-[#e7dcc4]">
    <div className="mx-auto max-w-6xl px-3 sm:px-4 h-14 md:h-16 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
      <Link href="/" className="flex items-center gap-2 min-w-0 justify-self-start" aria-label="Apna Gharana home">
        <Image src={SITE.logo} alt="Apna Gharana logo" width={40} height={40} className="rounded-full object-cover shrink-0 w-9 h-9 md:w-10 md:h-10" priority/>
        <span className="leading-tight min-w-0"><span className="block font-serif text-base sm:text-lg text-teal-dark truncate">Apna Gharana</span>
        <span className="hidden min-[420px]:block text-[10px] tracking-[0.18em] text-bronze uppercase truncate">Real Estate &amp; Builders</span></span>
      </Link>
      {/* Center pill nav — desktop */}
      <nav className="hidden md:flex items-center gap-0.5 justify-self-center bg-white/85 border border-[#e7dcc4] rounded-full p-1 shadow-[0_6px_20px_-10px_rgba(20,82,74,.35)]" aria-label="Main">
        {NAV.map(([l,h])=><Link key={h} href={h} aria-current={isActive(h)?"page":undefined}
          className={`px-3.5 lg:px-4 py-1.5 rounded-full text-sm transition ${isActive(h)?"bg-[#e9efe6] text-teal-dark font-semibold":"text-teal-dark/80 hover:bg-ivory hover:text-teal-dark"}`}>{l}</Link>)}
      </nav>
      <div className="flex items-center gap-1.5 sm:gap-2 justify-self-end">
        <a href={wa("Assalam o Alaikum, mujhe property visit book karni hai.")}
          target="_blank" rel="noopener noreferrer"
          className="shrink-0 bg-teal-dark text-white rounded-full px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm md:px-5 md:py-2.5 font-semibold shadow-[0_8px_20px_-8px_rgba(13,59,52,.7)] hover:bg-teal active:scale-95 transition">
          <span className="sm:hidden">Visit Book</span><span className="hidden sm:inline">Visit Book Karain</span>
        </a>
        <button onClick={()=>setOpen(true)} className="md:hidden p-1.5 text-teal-dark shrink-0" aria-label="Open menu" aria-expanded={open}><Menu size={22}/></button>
      </div>
    </div>
  </header>
  <AnimatePresence>
    {open && (
      <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
        <motion.button aria-label="Close menu" onClick={()=>setOpen(false)}
          initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.2}}
          className="absolute inset-0 w-full h-full bg-teal-dark/35 backdrop-blur-sm cursor-default"/>
        <motion.aside
          initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}}
          transition={{type:"tween",duration:0.28,ease:[0.32,0.72,0,1]}}
          className="absolute right-0 top-0 h-full w-1/2 min-w-[190px] bg-cream/75 backdrop-blur-xl border-l border-white/50 shadow-2xl flex flex-col px-4 py-4">
          <div className="flex items-start justify-between gap-2">
            <span className="flex flex-col items-start gap-1.5 min-w-0">
              <Image src={SITE.logo} alt="Apna Gharana logo" width={44} height={44} className="rounded-full object-cover"/>
              <span className="font-serif text-base leading-tight text-teal-dark">Apna Gharana</span>
              <span lang="ur" dir="rtl" className="text-sm text-bronze">{SITE.urdu}</span>
            </span>
            <button onClick={()=>setOpen(false)} aria-label="Close menu"
              className="shrink-0 w-8 h-8 grid place-items-center rounded-full bg-ivory/80 border border-[#e7dcc4] text-teal-dark active:scale-95 transition">
              <X size={17}/>
            </button>
          </div>
          <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile">
            {NAV.map(([l,h])=>{
              const active = isActive(h);
              return <Link key={h} href={h} onClick={()=>setOpen(false)} aria-current={active?"page":undefined}
                className={`px-3.5 py-2.5 rounded-2xl text-sm transition ${active?"bg-teal text-white font-semibold shadow":"text-teal-dark hover:bg-ivory/80"}`}>{l}</Link>;
            })}
          </nav>
          <a href={wa("Assalam o Alaikum, mujhe property visit book karni hai.")}
            target="_blank" rel="noopener noreferrer"
            className="mt-4 text-center bg-teal-dark text-white rounded-full px-4 py-2.5 text-sm font-semibold active:scale-95 transition">
            Visit Book Karain
          </a>
          <div className="mt-auto pt-4 border-t border-teal-dark/10 text-xs text-teal-dark space-y-1.5">
            <p className="text-bronze tracking-wide uppercase text-[10px]">{SITE.tagline}</p>
            <a href={`tel:+${SITE.whatsapp}`} className="flex items-center gap-1.5 hover:text-bronze"><Phone size={12}/><span dir="ltr" className="ltr-num">{SITE.phone}</span></a>
            <a href={`tel:+${SITE.whatsapp2}`} className="flex items-center gap-1.5 hover:text-bronze"><Phone size={12}/><span dir="ltr" className="ltr-num">{SITE.phone2}</span></a>
          </div>
        </motion.aside>
      </div>
    )}
  </AnimatePresence>
  </>;
}

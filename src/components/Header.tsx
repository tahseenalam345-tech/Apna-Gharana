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
    <span className="hidden sm:inline">🏠 Plots &amp; houses available in New Metro City, Kharian — Call <span dir="ltr" className="ltr-num font-semibold">{SITE.phone}</span></span>
  </a>
  <header className="sticky top-0 z-40 glass-header">
    <div className="mx-auto max-w-6xl px-3 sm:px-4 h-14 md:h-16 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
      <Link href="/" className="flex items-center gap-2 min-w-0 justify-self-start" aria-label="Apna Gharana home">
        <Image src={SITE.logo} alt="Apna Gharana logo" width={40} height={40} className="rounded-full object-cover shrink-0 w-9 h-9 md:w-10 md:h-10" priority/>
        <span className="leading-tight min-w-0"><span className="block font-serif text-base sm:text-lg text-teal-dark truncate">Apna Gharana</span>
        <span className="hidden min-[420px]:block text-[10px] tracking-[0.18em] text-bronze uppercase truncate">Real Estate &amp; Builders</span></span>
      </Link>
      {/* Center pill nav — desktop */}
      <nav className="hidden md:flex items-center gap-0.5 justify-self-center glass-nav rounded-full p-1" aria-label="Main">
        {NAV.map(([l,h])=><Link key={h} href={h} aria-current={isActive(h)?"page":undefined}
          className={`px-3.5 lg:px-4 py-1.5 rounded-full text-sm transition ${isActive(h)?"pill-active font-semibold":"text-teal-dark/80 hover:bg-white/60 hover:text-teal-dark"}`}>{l}</Link>)}
      </nav>
      <div className="flex items-center gap-1.5 sm:gap-2 justify-self-end">
        <a href={wa("Hello, I would like to book a property visit.")}
          target="_blank" rel="noopener noreferrer"
          className="shrink-0 btn-liquid rounded-full px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-sm md:px-5 md:py-2.5 font-semibold whitespace-nowrap">
          Book a Visit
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
          className="absolute right-0 top-0 h-full w-1/2 min-w-[190px] glass border-l flex flex-col px-4 py-4">
          <div className="flex items-start justify-between gap-2">
            <span className="flex flex-col items-start gap-1.5 min-w-0">
              <Image src={SITE.logo} alt="Apna Gharana logo" width={44} height={44} className="rounded-full object-cover"/>
              <span className="font-serif text-base leading-tight text-teal-dark">Apna Gharana</span>
              <span lang="ur" dir="rtl" className="text-sm text-bronze">{SITE.urdu}</span>
            </span>
            <button onClick={()=>setOpen(false)} aria-label="Close menu"
              className="shrink-0 w-8 h-8 grid place-items-center rounded-full btn-glass text-teal-dark">
              <X size={17}/>
            </button>
          </div>
          <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile">
            {NAV.map(([l,h])=>{
              const active = isActive(h);
              return <Link key={h} href={h} onClick={()=>setOpen(false)} aria-current={active?"page":undefined}
                className={`px-3.5 py-2.5 rounded-2xl text-sm transition ${active?"pill-active font-semibold":"text-teal-dark hover:bg-white/60"}`}>{l}</Link>;
            })}
          </nav>
          <a href={wa("Hello, I would like to book a property visit.")}
            target="_blank" rel="noopener noreferrer"
            className="mt-4 btn-liquid text-center rounded-full px-4 py-2.5 text-sm font-semibold">
            Book a Visit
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

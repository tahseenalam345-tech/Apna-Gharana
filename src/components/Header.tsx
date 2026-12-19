"use client";
import Link from "next/link"; import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X, Phone } from "lucide-react"; import { SITE, wa } from "@/lib/site";
const NAV = [["Home","/"],["Properties","/properties"],["Services","/services"],["About","/about"],["Contact","/contact"]];
export default function Header(){
  const [open,setOpen]=useState(false);
  const [isScrolled,setIsScrolled]=useState(false);
  const pathname = usePathname();
  useEffect(()=>{
    document.body.style.overflow = open ? "hidden" : "";
    return ()=>{ document.body.style.overflow = ""; };
  },[open]);
  useEffect(()=>{
    let ticking=false; const onScroll=()=>{ if(ticking) return; ticking=true; requestAnimationFrame(()=>{ setIsScrolled(prev=>{ const v=window.scrollY>24; return prev===v?prev:v; }); ticking=false; }); };
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    return ()=>window.removeEventListener("scroll",onScroll);
  },[]);
  const isActive = (h:string)=> h==="/" ? pathname==="/" : pathname.startsWith(h);
  return <>
  {/* ── Top Announcement Bar — smooth marquee, KoDriftDev treatment, teal colors ── */}
  <div className="announcement-marquee relative z-50 w-full overflow-hidden"
    style={{
      background:"linear-gradient(91deg, #0B5A4A 0%, #12836B 55%, #2FA38A 100%)",
      boxShadow:"0 0 14px 0 rgba(255,255,255,0.60) inset, 0 12px 40px 0 rgba(11,90,74,0.32)",
    }} aria-label="Announcement">
    <a href={`tel:+${SITE.whatsapp}`} dir="ltr" className="announcement-marquee-track"
      aria-label={`Plots and houses available in New Metro City, Kharian. Call ${SITE.phone}`}>
      {[0,1].map((group)=>(
        <span key={group} className="announcement-marquee-group" aria-hidden={group===1 || undefined}>
          {[0,1].map((item)=>(
            <span key={item} className="announcement-marquee-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0" aria-hidden="true">
                <circle cx="5" cy="5" r="3" fill="white"/>
                <circle cx="5" cy="5" r="4" stroke="white" strokeOpacity="0.3" strokeWidth="2"/>
              </svg>
              <span>Plots &amp; houses available in New Metro City, Kharian — Call <span dir="ltr" className="ltr-num">{SITE.phone}</span></span>
            </span>
          ))}
        </span>
      ))}
    </a>
  </div>

  {/* ── Main Header — transparent floating, no border (KoDriftDev exact) ── */}
  <header className="sticky top-0 z-40 w-full overflow-hidden max-w-full" style={{background:"transparent",border:"none"}}>
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full"
        style={{width:"620px",height:"120px",
          background:"radial-gradient(ellipse at center, rgba(47,163,138,0.28) 0%, rgba(18,131,107,0.15) 50%, transparent 80%)",
          filter:"blur(45px)"}}/>
    </div>
    <div className="relative mx-auto w-full px-2.5 sm:px-4 md:px-5" style={{maxWidth:"1360px",border:"none"}}>
      <div className={`relative mx-0 sm:mx-4 md:mx-6 lg:mx-8 transition-all duration-[220ms] ${isScrolled?"backdrop-blur-md shadow-xs":""}`}
        style={{height:"74px",
          background:isScrolled?"rgba(250,246,238,0.90)":"transparent",
          border:"none",borderLeft:"none",borderRight:"none",borderTop:"none",
          borderBottom:isScrolled?"1px solid rgba(13,59,52,0.08)":"none",
          paddingInline:"clamp(0.35rem, 2vw, 2rem)"}}>
        <div className="flex items-center justify-between h-full w-full">
          <div className="flex items-center justify-start shrink-0 min-w-0">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 rounded-md group min-w-0" aria-label="Apna Gharana — Homepage">
              <span className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full overflow-hidden shrink-0 transition-transform duration-200 group-hover:scale-105"
                style={{boxShadow:"0 2px 8px rgba(13,59,52,0.25), 0 0 14px rgba(47,163,138,0.22)"}}>
                <Image src={SITE.logo} alt="Apna Gharana logo" width={34} height={34} className="object-cover w-full h-full" priority/>
              </span>
              <span className="font-bold tracking-tight text-[1.05rem] sm:text-[1.15rem] truncate" style={{color:"#0d3b34",letterSpacing:"-0.02em"}}>
                Apna <span style={{color:"#b07d3c"}}>Gharana</span>
              </span>
            </Link>
          </div>

          {/* Center: floating pure-white nav pill — KoDriftDev exact */}
          <nav className="hidden md:flex items-center gap-0.5 rounded-full mx-auto"
            style={{padding:"5px 8px",borderRadius:"9999px",background:"#FFFFFF",
              border:"1px solid rgba(255,255,255,0.95)",
              boxShadow:"0 4px 20px -2px rgba(16,40,39,0.08), 0 2px 6px -1px rgba(16,40,39,0.04)"}}
            aria-label="Main navigation">
            {NAV.map(([l,h])=>{ const active=isActive(h); return (
              <Link key={h} href={h} aria-current={active?"page":undefined}
                className={`text-[13.5px] font-semibold rounded-full transition-all duration-[170ms] ${active?"font-bold":"text-[#35403E] hover:bg-black/[0.035]"}`}
                style={{padding:"8px 16px",letterSpacing:"-0.01em",color:active?"#0d3b34":undefined,
                  ...(active?{background:"rgba(16,40,39,0.055)"}:{})}}>{l}</Link>);})}
          </nav>

          <div className="flex items-center justify-end gap-2 sm:gap-3 ml-auto shrink-0">
            <div className="hidden md:flex items-center shrink-0">
              <a href={wa("Hello, I would like to book a property visit.")} target="_blank" rel="noopener noreferrer"
                className="btn-pill-dark inline-flex items-center shrink-0" aria-label="Book a Visit">Book a Visit</a>
            </div>
            <a href={wa("Hello, I would like to book a property visit.")} target="_blank" rel="noopener noreferrer"
              className="md:hidden inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[11.5px] font-bold text-white active:scale-95 transition-all shrink-0 whitespace-nowrap"
              style={{background:"linear-gradient(to right,#0B5A4A,#12836B)",boxShadow:"0 2px 10px rgba(18,131,107,0.35)"}}
              aria-label="Book a Visit">Book a Visit</a>
            <button type="button" onClick={()=>setOpen(true)} aria-label="Open navigation menu" aria-expanded={open}
              className="md:hidden group relative inline-flex items-center justify-center w-10 h-10 rounded-full cursor-pointer shrink-0 transition-all duration-200 hover:scale-105 active:scale-95"
              style={{background:"#FFFFFF",boxShadow:"0 2px 10px rgba(18,131,107,0.12)",color:"#0d3b34"}}>
              <span className="flex flex-col items-end justify-center gap-1 w-[18px] h-[16px]">
                <span className="w-full h-[2px] rounded-full bg-[#0d3b34] transition-all duration-200 group-hover:w-[13px]"/>
                <span className="w-[13px] h-[2px] rounded-full bg-[#12836B] transition-all duration-200 group-hover:w-full"/>
                <span className="w-[16px] h-[2px] rounded-full bg-[#0d3b34] transition-all duration-200 group-hover:w-[10px]"/>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>

  <div className={`fixed inset-0 z-50 md:hidden ${open?"":"pointer-events-none"}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
        <button aria-label="Close menu" onClick={()=>setOpen(false)} tabIndex={open?0:-1}
          className="absolute inset-0 w-full h-full bg-teal-dark/35 cursor-default transition-opacity duration-200"
          style={{opacity:open?1:0}}/>
        <aside className="absolute right-0 top-0 h-full w-1/2 min-w-[190px] glass flex flex-col px-4 py-4"
          style={{border:"none",transform:open?"translateX(0)":"translateX(105%)",transition:"transform .28s cubic-bezier(.32,.72,0,1)",visibility:open?"visible":"hidden"}}>
          <div className="flex items-start justify-between gap-2">
            <span className="flex flex-col items-start gap-1.5 min-w-0">
              <Image src={SITE.logo} alt="Apna Gharana logo" width={44} height={44} className="rounded-full object-cover"/>
              <span className="font-serif text-base leading-tight text-teal-dark">Apna Gharana</span>
              <span lang="ur" dir="rtl" className="text-sm text-bronze">{SITE.urdu}</span>
            </span>
            <button onClick={()=>setOpen(false)} aria-label="Close menu"
              className="shrink-0 w-8 h-8 grid place-items-center rounded-full bg-white text-teal-dark"
              style={{boxShadow:"0 2px 10px rgba(18,131,107,0.12)"}}>
              <X size={17}/>
            </button>
          </div>
          <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile">
            {NAV.map(([l,h])=>{
              const active = isActive(h);
              return <Link key={h} href={h} onClick={()=>setOpen(false)} aria-current={active?"page":undefined}
                className="px-3.5 py-2.5 rounded-2xl text-sm transition text-teal-dark hover:bg-white/60"
                style={active?{background:"rgba(16,40,39,0.055)",fontWeight:700}:{}}>{l}</Link>;
            })}
          </nav>
          <a href={wa("Hello, I would like to book a property visit.")}
            target="_blank" rel="noopener noreferrer"
            className="btn-pill-dark mt-4 justify-center">Book a Visit</a>
          <div className="mt-auto pt-4 text-xs text-teal-dark space-y-1.5">
            <p className="text-bronze tracking-wide uppercase text-[10px]">{SITE.tagline}</p>
            <a href={`tel:+${SITE.whatsapp}`} className="flex items-center gap-1.5 hover:text-bronze"><Phone size={12}/><span dir="ltr" className="ltr-num">{SITE.phone}</span></a>
            <a href={`tel:+${SITE.whatsapp2}`} className="flex items-center gap-1.5 hover:text-bronze"><Phone size={12}/><span dir="ltr" className="ltr-num">{SITE.phone2}</span></a>
          </div>
        </aside>
      </div>
  </>;
}

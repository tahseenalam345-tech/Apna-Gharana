"use client";
import Link from "next/link"; import Image from "next/image"; import { motion } from "framer-motion";
import { BedDouble, Bath, Ruler, MapPin, BadgeCheck } from "lucide-react";
import type { Property } from "@/lib/data"; import { fmtPKR, sizeLabel } from "@/lib/site";
export default function PropertyCard({ p, variant = "grid" }: { p: Property; variant?: "grid" | "2x2" | "list" }) {
  const list = variant === "list"; const compact = variant === "grid"; const large = variant === "2x2";
  return <motion.article initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.35}}
    className={`card-liquid rounded-2xl overflow-hidden ${list ? "flex" : ""}`}>
    <Link href={`/property/${p.slug}`} className={list ? "relative shrink-0 w-[34%] sm:w-[300px] min-h-[112px]" : `block relative ${large ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
      <Image src={p.images[0]} alt={`${p.title} in ${p.area}, ${p.city}`} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover"/>
      <span className={`absolute top-2 left-2 font-semibold badge-liquid rounded-full whitespace-nowrap ${compact || list ? "text-[9px] px-1.5 py-0.5" : "text-[11px] px-2.5 py-1"}`}>{p.purpose==="rent"?"For Rent":"For Sale"}</span>
      {p.verified && !list && <span aria-label="Verified" className={`absolute top-2 right-2 inline-flex items-center gap-1 font-semibold badge-glass rounded-full whitespace-nowrap ${compact ? "text-[9px] px-1.5 py-0.5" : "text-[11px] px-2.5 py-1"}`}><BadgeCheck size={compact ? 11 : 13}/>{compact ? "" : "Verified"}</span>}
    </Link>
    <div className={`${compact ? "p-2.5 sm:p-3.5" : large ? "p-4" : "p-3 sm:p-3.5"} min-w-0 flex-1`}>
      <p className={`font-serif text-bronze flex items-center gap-2 flex-wrap ${compact ? "text-[15px] sm:text-lg" : large ? "text-xl" : "text-base sm:text-lg"}`}><span>{fmtPKR(p.price)}{p.purpose==="rent" && <span className="text-xs text-sage"> /month</span>}</span>{list && p.verified && <span className="inline-flex items-center gap-1 text-[10px] font-sans font-semibold badge-glass px-2 py-0.5 rounded-full whitespace-nowrap"><BadgeCheck size={11}/>Verified</span>}</p>
      <h3 className={`font-semibold text-teal-dark leading-snug ${compact ? "text-[13px] sm:text-base line-clamp-2" : large ? "text-lg" : "text-sm sm:text-base line-clamp-2"}`}><Link href={`/property/${p.slug}`}>{p.title}</Link></h3>
      <p className="text-xs text-sage flex items-center gap-1 mt-0.5 truncate"><MapPin size={12} className="shrink-0"/><span className="truncate">{p.area}, {p.city}</span></p>
      <p className="flex flex-nowrap gap-3 text-xs text-teal-dark/80 mt-2 whitespace-nowrap">
        <span className="inline-flex items-center gap-1" title="Size"><Ruler size={13}/>{sizeLabel(p.area_marla)}</span>
        {p.beds>0 && <span className="inline-flex items-center gap-1" title="Bedrooms"><BedDouble size={13}/>{p.beds}</span>}
        {p.baths>0 && <span className="inline-flex items-center gap-1" title="Bathrooms"><Bath size={13}/>{p.baths}</span>}
      </p>
    </div>
  </motion.article>;
}

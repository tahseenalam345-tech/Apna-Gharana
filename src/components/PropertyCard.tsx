"use client";
import Link from "next/link"; import Image from "next/image"; import { motion } from "framer-motion";
import { BedDouble, Bath, Ruler, MapPin, BadgeCheck } from "lucide-react";
import type { Property } from "@/lib/data"; import { fmtPKR, sizeLabel } from "@/lib/site";
export default function PropertyCard({ p, variant = "grid" }: { p: Property; variant?: "grid" | "2x2" | "list" }) {
  const list = variant === "list"; const compact = variant === "grid";
  return <motion.article initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.35}}
    className={`card-liquid rounded-2xl overflow-hidden ${list ? "flex" : ""}`}>
    <Link href={`/property/${p.slug}`} className={list ? "relative shrink-0 w-[38%] sm:w-[300px] min-h-[118px]" : "block relative aspect-[16/10]"}>
      <Image src={p.images[0]} alt={`${p.title} in ${p.area}, ${p.city}`} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover"/>
      <span className="absolute top-2 left-2 text-[11px] font-semibold badge-liquid px-2.5 py-1 rounded-full">{p.purpose==="rent"?"For Rent":"For Sale"}</span>
      {p.verified && <span className="absolute top-2 right-2 inline-flex items-center gap-1 text-[11px] font-semibold badge-glass px-2.5 py-1 rounded-full"><BadgeCheck size={13}/>Verified</span>}
    </Link>
    <div className={`${compact ? "p-2.5 sm:p-3.5" : "p-3.5"} min-w-0 flex-1`}>
      <p className={`font-serif text-bronze ${compact ? "text-[15px] sm:text-lg" : "text-lg"}`}>{fmtPKR(p.price)}{p.purpose==="rent" && <span className="text-xs text-sage"> /month</span>}</p>
      <h3 className={`font-semibold text-teal-dark leading-snug ${compact ? "text-[13px] sm:text-base line-clamp-2" : ""}`}><Link href={`/property/${p.slug}`}>{p.title}</Link></h3>
      <p className="text-xs text-sage flex items-center gap-1 mt-0.5"><MapPin size={12}/>{p.area}, {p.city}</p>
      <p className="flex gap-3 text-xs text-teal-dark/80 mt-2">
        <span className="inline-flex items-center gap-1"><Ruler size={13}/>{sizeLabel(p.area_marla)}</span>
        {p.beds>0 && <span className="inline-flex items-center gap-1"><BedDouble size={13}/>{p.beds} Bed</span>}
        {p.baths>0 && <span className="inline-flex items-center gap-1"><Bath size={13}/>{p.baths} Bath</span>}
      </p>
    </div>
  </motion.article>;
}

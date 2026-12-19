import Link from "next/link"; import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { AREAS } from "@/lib/areas"; import type { Property } from "@/lib/data";
const TINTS = [
  "linear-gradient(150deg,rgba(255,253,248,.88),rgba(220,233,224,.55))",
  "linear-gradient(150deg,rgba(255,253,248,.88),rgba(247,239,221,.6))",
  "linear-gradient(150deg,rgba(255,253,248,.88),rgba(233,239,230,.6))",
  "linear-gradient(150deg,rgba(255,253,248,.88),rgba(241,228,201,.55))",
  "linear-gradient(150deg,rgba(255,253,248,.88),rgba(220,233,224,.5))",
];
export default function PopularAreas({ all }: { all: Property[] }) {
  return <section aria-labelledby="areas" className="px-2.5 sm:px-5 pt-3 sm:pt-4">
    <div className="panel panel-areas mx-auto" style={{maxWidth:"1360px"}}>
    <div className="pointer-events-none absolute inset-0" aria-hidden="true"
      style={{ backgroundImage: "radial-gradient(rgba(127,140,128,.16) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
    <div className="relative mx-auto max-w-6xl px-4 pt-5 pb-7 sm:pt-7">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-[0.14em] uppercase pill-glass text-teal-dark">
            <span className="w-1.5 h-1.5 rounded-full bg-bronze" aria-hidden="true" /> Popular Areas
          </span>
          <h2 id="areas" className="mt-2 font-extrabold text-teal-dark leading-tight text-[22px] sm:text-3xl" style={{ fontFamily: "var(--font-manrope),sans-serif", letterSpacing: "-0.02em" }}>
            Explore by area. <span className="gold-text">Find your place.</span>
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-4">
        {AREAS.map((a, i) => {
          const count = all.filter(a.match).length;
          return <Link key={a.slug} href={`/areas/${a.slug}`}
            className={`card-liquid rounded-3xl overflow-hidden block ${i === AREAS.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
            style={{ background: TINTS[i % TINTS.length] }}>
            <div className="relative aspect-[16/8] sm:aspect-[16/9]">
              <Image src={a.image} alt={`${a.name} — properties in ${a.tagline}`} fill sizes="(max-width:640px) 50vw, 33vw" className="object-cover" />
              <span className="absolute top-2 right-2.5 font-extrabold text-white text-sm sm:text-base drop-shadow-[0_1px_6px_rgba(0,0,0,.55)]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="absolute bottom-2 left-2 badge-glass text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">{count} {count === 1 ? "property" : "properties"}</span>
            </div>
            <div className="p-3 sm:p-4">
              <h3 className="font-bold text-teal-dark text-sm sm:text-lg leading-snug">{a.name}</h3>
              <p className="text-[11px] sm:text-xs text-sage flex items-center gap-1 mt-0.5"><MapPin size={11} className="shrink-0" />{a.tagline}</p>
              <span className="inline-flex items-center gap-1 mt-2 text-xs sm:text-sm font-semibold text-bronze">Explore area <ArrowRight size={13} /></span>
            </div>
          </Link>;
        })}
      </div>
    </div>
    </div>
  </section>;
}

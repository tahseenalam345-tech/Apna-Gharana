"use client";
import { useState } from "react";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/lib/data";

type View = "grid" | "2x2" | "list";

const Icon = ({ d }: { d: React.ReactNode }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{d}</svg>
);
const VIEWS: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: "grid", label: "Grid view", icon: <Icon d={<><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>} /> },
  { id: "2x2", label: "2 by 2 view", icon: <Icon d={<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/></>} /> },
  { id: "list", label: "List view, one in a row", icon: <Icon d={<><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/></>} /> },
];

export default function FeaturedSection({ featured }: { featured: Property[] }) {
  const [view, setView] = useState<View>("grid");
  const gridCls =
    view === "list" ? "grid grid-cols-1 gap-2.5 mt-3"
    : view === "2x2" ? "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-3"
    : "grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 mt-3";
  const shown = view === "2x2" ? featured.slice(0, 4) : featured;
  return (
    <section aria-labelledby="featured" className="relative overflow-hidden overflow-x-clip"
      style={{ background: "linear-gradient(180deg,#fbfaf6 0%,#f3f6f1 45%,#e9f1ec 100%)" }}>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true"
        style={{ backgroundImage: "radial-gradient(rgba(127,140,128,.10) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      <div className="pointer-events-none absolute -top-24 right-0 rounded-full" aria-hidden="true"
        style={{ width: "560px", height: "380px", background: "radial-gradient(circle, rgba(47,163,138,.20) 0%, rgba(201,154,75,.10) 55%, transparent 100%)", filter: "blur(70px)" }} />
      <div className="relative mx-auto max-w-6xl px-4 pt-5 pb-7 sm:pt-7 sm:pb-9">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] uppercase pill-glass text-teal-dark">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#12836B" }} /> Featured Listings
            </span>
            <h2 id="featured" className="font-extrabold text-teal-dark leading-[1.05] mt-2"
              style={{ fontFamily: "var(--font-manrope),sans-serif", fontSize: "clamp(1.45rem,5vw,2.4rem)", letterSpacing: "-0.03em" }}>
              <span style={{ background: "linear-gradient(120deg,#0f4d40,#12836B 45%,#b07d3c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Handpicked for you.
              </span>
            </h2>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <Link href="/properties" className="btn-pill-dark" style={{ height: "36px", padding: "0 16px", fontSize: "13px" }}>
              <span className="whitespace-nowrap">View All</span><span aria-hidden="true">→</span>
            </Link>
            <div className="flex items-center gap-0.5 p-1 rounded-full pill-glass" role="group" aria-label="Change property view">
              {VIEWS.map(v => (
                <button key={v.id} type="button" aria-label={v.label} aria-pressed={view === v.id} title={v.label}
                  onClick={() => setView(v.id)}
                  className="w-8 h-8 grid place-items-center rounded-full transition-all"
                  style={view === v.id
                    ? { background: "linear-gradient(180deg,#1E3A34,#0A2420)", color: "#fff", boxShadow: "inset 0 1px 1px rgba(255,255,255,.35),0 4px 12px rgba(7,24,23,.28)" }
                    : { color: "#14524a" }}>
                  {v.icon}
                </button>
              ))}
            </div>
          </div>
        </div>
        {featured.length
          ? <div className={gridCls}>{shown.map(p => <PropertyCard key={p.id} p={p} variant={view} />)}</div>
          : <p className="text-sage mt-4">No listings are available yet — new properties are coming soon. Ask us on WhatsApp.</p>}
        {featured.length > 0 && (
          <div className="flex justify-center mt-6">
            <Link href="/properties" className="btn-pill-dark" style={{ height: "42px", padding: "0 26px", fontSize: "14px" }}>
              <span className="whitespace-nowrap">View All Properties</span><span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

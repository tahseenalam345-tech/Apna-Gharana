"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Property } from "@/lib/data";
import PropertyCard from "./PropertyCard";

type View = "grid" | "2x2" | "list";
type Category = "all" | "houses" | "plots" | "commercial" | "rent";

const Icon = ({ d }: { d: React.ReactNode }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{d}</svg>
);
const VIEWS: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: "grid", label: "Grid view", icon: <Icon d={<><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>} /> },
  { id: "2x2", label: "2 by 2 view", icon: <Icon d={<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/></>} /> },
  { id: "list", label: "List view, one in a row", icon: <Icon d={<><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/></>} /> },
];
const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "houses", label: "Houses" },
  { id: "plots", label: "Plots" },
  { id: "commercial", label: "Commercial" },
  { id: "rent", label: "Rent" },
];
const PAGE = 18;

function initialCategory(sp: URLSearchParams): Category {
  if (sp.get("purpose") === "rent") return "rent";
  const t = sp.get("type");
  if (t === "House") return "houses";
  if (t === "Plot") return "plots";
  if (t === "Commercial") return "commercial";
  return "all";
}

export default function PropertiesClient({ items }: { items: Property[] }) {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") || "");
  const [category, setCategory] = useState<Category>(() => initialCategory(sp));
  const [area, setArea] = useState("all");
  const [size, setSize] = useState(sp.get("size") || "all");
  const [sort, setSort] = useState("new");
  const [view, setView] = useState<View>("grid");
  const [visible, setVisible] = useState(PAGE);

  const areas = useMemo(() => Array.from(new Set(items.map(p => p.area))), [items]);

  const filtered = useMemo(() => {
    const r = items.filter(p => {
      const catOk =
        category === "all" ? true
        : category === "rent" ? p.purpose === "rent"
        : category === "houses" ? p.type === "House"
        : category === "plots" ? p.type === "Plot"
        : p.type === "Commercial";
      return catOk
        && (area === "all" || p.area === area)
        && (size === "all" || p.area_marla === Number(size))
        && (!q || `${p.title} ${p.area} ${p.city} ${p.type}`.toLowerCase().includes(q.toLowerCase()));
    });
    if (sort === "low") return [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [items, q, category, area, size, sort]);

  const shown = filtered.slice(0, visible);
  const gridCls =
    view === "list" ? "grid grid-cols-1 gap-2.5 mt-3"
    : view === "2x2" ? "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-3"
    : "grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 mt-3";

  const pill = (active: boolean) =>
    `shrink-0 text-xs px-3.5 py-2 rounded-full pill-glass whitespace-nowrap transition-all ${active ? "pill-active font-semibold" : "text-teal-dark"}`;
  const reset = () => setVisible(PAGE);

  return (
    <div>
      {/* Slim search + sort */}
      <div className="flex items-center input-glass rounded-full p-1 max-w-full">
        <svg className="ml-2.5 shrink-0 text-sage" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input value={q} onChange={e => { setQ(e.target.value); reset(); }} placeholder="Search area, city, type…" aria-label="Search properties"
          className="flex-1 min-w-0 bg-transparent px-2.5 py-1.5 text-sm outline-none" />
        {q && <button type="button" aria-label="Clear search" onClick={() => { setQ(""); reset(); }} className="shrink-0 w-7 h-7 grid place-items-center rounded-full text-sage">✕</button>}
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort properties"
          className="shrink-0 text-xs field-glass rounded-full px-2.5 py-2 outline-none max-w-[118px]">
          <option value="new">Newest</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {/* Category pills */}
      <div className="flex gap-1.5 mt-3 overflow-x-auto no-scrollbar max-w-full pb-0.5" role="group" aria-label="Property category">
        {CATEGORIES.map(c => (
          <button key={c.id} type="button" aria-pressed={category === c.id}
            onClick={() => { setCategory(c.id); reset(); }} className={pill(category === c.id)}>{c.label}</button>
        ))}
      </div>

      {/* Area pills */}
      <div className="flex gap-1.5 mt-2 overflow-x-auto no-scrollbar max-w-full pb-0.5" role="group" aria-label="Filter by area">
        <button type="button" aria-pressed={area === "all"} onClick={() => { setArea("all"); reset(); }} className={pill(area === "all")}>All Areas</button>
        {areas.map(a => (
          <button key={a} type="button" aria-pressed={area === a}
            onClick={() => { setArea(a); reset(); }} className={pill(area === a)}>{a}</button>
        ))}
      </div>

      {/* Count + view icons */}
      <div className="flex items-center justify-between gap-3 mt-3.5">
        <p className="text-xs sm:text-sm text-sage min-w-0">
          <span className="font-bold text-teal-dark">{filtered.length}</span> {filtered.length === 1 ? "property" : "properties"}
          {size !== "all" && (
            <button type="button" onClick={() => { setSize("all"); reset(); }}
              className="ml-2 inline-flex items-center gap-1 pill-glass pill-active rounded-full px-2.5 py-1 text-[11px] font-semibold">
              {Number(size) === 20 ? "1 Kanal" : `${size} Marla`} ✕
            </button>
          )}
        </p>
        <div className="flex items-center gap-0.5 p-1 rounded-full pill-glass shrink-0" role="group" aria-label="Change property view">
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

      {filtered.length ? (
        <>
          <div className={gridCls}>{shown.map(p => <PropertyCard key={p.id} p={p} variant={view} />)}</div>
          {visible < filtered.length && (
            <div className="flex justify-center mt-6">
              <button type="button" onClick={() => setVisible(v => v + PAGE)} className="btn-pill-dark"
                style={{ height: "42px", padding: "0 26px", fontSize: "14px" }}>
                <span className="whitespace-nowrap">Show More Properties</span><span aria-hidden="true">↓</span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-10">
          <p className="text-sage text-sm">No properties match this filter.</p>
          <button type="button" className="btn-pill-dark mt-4" style={{ height: "40px", padding: "0 22px", fontSize: "13px" }}
            onClick={() => { setQ(""); setCategory("all"); setArea("all"); setSize("all"); reset(); }}>
            <span className="whitespace-nowrap">Clear All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}

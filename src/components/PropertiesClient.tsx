"use client";
import { useMemo, useState } from "react"; import { useSearchParams } from "next/navigation";
import type { Property } from "@/lib/data"; import PropertyCard from "./PropertyCard";
export default function PropertiesClient({ items }: { items: Property[] }) {
  const sp = useSearchParams();
  const [q,setQ]=useState(sp.get("q")||""); const [purpose,setPurpose]=useState(sp.get("purpose")||"all");
  const [type,setType]=useState(sp.get("type")||"all"); const [size,setSize]=useState(sp.get("size")||"all");
  const [sort,setSort]=useState("new"); const [view,setView]=useState<"grid"|"list">("grid");
  const types = ["all",...Array.from(new Set(items.map(p=>p.type)))];
  const filtered = useMemo(()=>{ let r=items.filter(p=>
    (purpose==="all"||p.purpose===purpose)&&(type==="all"||p.type===type)&&
    (size==="all"||p.area_marla===Number(size))&&
    (!q||`${p.title} ${p.area} ${p.city} ${p.type}`.toLowerCase().includes(q.toLowerCase())));
    if(sort==="low")r=[...r].sort((a,b)=>a.price-b.price); if(sort==="high")r=[...r].sort((a,b)=>b.price-a.price);
    return r; },[items,q,purpose,type,size,sort]);
  const pill=(active:boolean)=>`shrink-0 text-xs px-3 py-1.5 rounded-full border ${active?"bg-teal text-white border-teal":"bg-cream text-teal-dark border-[#e7dcc4]"}`;
  return <div>
    <div className="flex bg-cream border border-[#e7dcc4] rounded-full p-1 clay">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search area, city, type…" aria-label="Search properties" className="flex-1 min-w-0 bg-transparent px-3 text-sm outline-none"/>
      <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort" className="text-xs bg-ivory rounded-full px-2 py-2 outline-none">
        <option value="new">Newest</option><option value="low">Price ↑</option><option value="high">Price ↓</option></select>
    </div>
    <div className="flex gap-1.5 mt-3 overflow-x-auto no-scrollbar max-w-full" role="group" aria-label="Filters">
      {[["all","All"],["sale","Buy"],["rent","Rent"]].map(([v,l])=><button key={v} onClick={()=>setPurpose(v)} className={pill(purpose===v)}>{l}</button>)}
      {types.map(t=><button key={t} onClick={()=>setType(t)} className={pill(type===t)}>{t==="all"?"All Types":t}</button>)}
      {[["all","Any Size"],["5","5 Marla"],["10","10 Marla"],["20","1 Kanal"]].map(([v,l])=><button key={v} onClick={()=>setSize(v)} className={pill(size===v)}>{l}</button>)}
      <button onClick={()=>setView(view==="grid"?"list":"grid")} className={pill(false)}>{view==="grid"?"☰ List":"▦ Grid"}</button>
    </div>
    <p className="text-xs text-sage mt-3">{filtered.length} properties</p>
    {filtered.length
      ? <div className={view==="grid"?"grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-3":"grid grid-cols-1 gap-4 max-w-xl mt-3"}>{filtered.map(p=><PropertyCard key={p.id} p={p}/>)}</div>
      : <p className="text-sage mt-6">Is filter par koi property nahi mili. Filter change karke dekhen ya WhatsApp par poochhen.</p>}
  </div>;
}

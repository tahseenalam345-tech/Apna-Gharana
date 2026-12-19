"use client";
import { useEffect, useState } from "react";
import type { Property } from "@/lib/data"; import { supabase, cloudinary, getProperties } from "@/lib/supabase"; import Breadcrumb from "@/components/Breadcrumb"; import { fmtPKR } from "@/lib/site";
const blank = { title:"", purpose:"sale", type:"House", city:"Kharian", area:"New Metro City", price:0, area_marla:5, beds:0, baths:0, status:"available", description:"", images:[] as string[] };
export default function Admin(){
  const [items,setItems]=useState<Property[]>([]); const [form,setForm]=useState(blank);
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [user,setUser]=useState<string|null>(null);
  const [note,setNote]=useState("");
  const load=()=>getProperties(true).then(setItems);
  useEffect(()=>{ load(); supabase?.auth.getUser().then(({data})=>setUser(data.user?.email??null)); },[]);
  async function login(e:React.FormEvent){ e.preventDefault(); if(!supabase)return;
    const {data,error}=await supabase.auth.signInWithPassword({email,password});
    setNote(error?error.message:"Login ho gaya."); setUser(data.user?.email??null); }
  async function upload(files:FileList|null){ if(!files)return;
    if(!cloudinary.cloudName||!cloudinary.uploadPreset){ setNote("Cloudinary keys abhi nahi lagi — Vercel env mein cloud name + unsigned preset dalen."); return; }
    for(const f of Array.from(files)){ const fd=new FormData(); fd.append("file",f); fd.append("upload_preset",cloudinary.uploadPreset);
      const r=await fetch(`https://api.cloudinary.com/v1_1/${cloudinary.cloudName}/auto/upload`,{method:"POST",body:fd});
      const j=await r.json(); if(j.secure_url) setForm(s=>({...s,images:[...s.images,j.secure_url]})); } }
  async function save(e:React.FormEvent){ e.preventDefault();
    const slug=form.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"-"+Date.now().toString(36);
    if(supabase && user){ const {error}=await supabase.from("properties").insert({...form,slug,address:`${form.area}, ${form.city}`,
      kitchens:0,floors:0,parking:0,furnished:false,verified:false,featured:false,video_url:"",features:[],nearby:[]});
      setNote(error?error.message:"Property save ho gayi."); }
    else setNote("Demo mode: Supabase keys + login ke baghair save nahi hoga. Keys Vercel env mein dalen.");
    setForm(blank); load(); }
  async function setStatus(p:Property,status:string){
    if(supabase&&user){ await supabase.from("properties").update({status}).eq("id",p.id); load(); }
    else setNote("Demo mode: status change ke liye Supabase login chahiye."); }
  const inp="w-full bg-ivory border border-[#e7dcc4] rounded-xl px-3 py-2 text-sm outline-none";
  return <div className="bg-page-admin"><section className="mx-auto max-w-4xl px-4 pt-5">
    <Breadcrumb items={[{label:"Home",href:"/"},{label:"Admin"}]} />
    <h1 className="font-serif text-3xl text-teal-dark">Admin</h1>
    <p className="text-xs text-sage mt-1">{supabase?(user?`Logged in: ${user}`:"Supabase connected — login karen"):"Demo mode — Supabase keys Vercel env mein dalne par live hoga"}</p>
    {supabase&&!user&&<form onSubmit={login} className="bg-cream rounded-3xl clay border border-[#eee2c8] p-4 mt-4 grid gap-2 sm:grid-cols-3">
      <input type="email" required placeholder="Admin email" value={email} onChange={e=>setEmail(e.target.value)} className={inp}/>
      <input type="password" required placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className={inp}/>
      <button className="bg-teal text-white rounded-full text-sm">Login</button></form>}
    {note&&<p className="text-sm text-bronze mt-3" role="status">{note}</p>}
    <form onSubmit={save} className="bg-cream rounded-3xl clay border border-[#eee2c8] p-4 mt-4 grid gap-2 sm:grid-cols-3">
      <input required placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className={inp}/>
      <select value={form.purpose} onChange={e=>setForm({...form,purpose:e.target.value})} className={inp}><option value="sale">For Sale</option><option value="rent">For Rent</option></select>
      <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className={inp}>{["House","Plot","Commercial","Flat","Portion","Farmhouse"].map(t=><option key={t}>{t}</option>)}</select>
      <input placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} className={inp}/>
      <input placeholder="Area" value={form.area} onChange={e=>setForm({...form,area:e.target.value})} className={inp}/>
      <input type="number" placeholder="Price (PKR)" value={form.price||""} onChange={e=>setForm({...form,price:Number(e.target.value)})} className={inp}/>
      <input type="number" placeholder="Marla" value={form.area_marla} onChange={e=>setForm({...form,area_marla:Number(e.target.value)})} className={inp}/>
      <input type="number" placeholder="Beds" value={form.beds} onChange={e=>setForm({...form,beds:Number(e.target.value)})} className={inp}/>
      <input type="number" placeholder="Baths" value={form.baths} onChange={e=>setForm({...form,baths:Number(e.target.value)})} className={inp}/>
      <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className={inp}>{["available","sold","draft"].map(s=><option key={s}>{s}</option>)}</select>
      <label className="text-sm text-teal-dark">Photos/Videos<input type="file" multiple accept="image/*,video/*" onChange={e=>upload(e.target.files)} className={inp}/></label>
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className={`${inp} sm:col-span-3`}/>
      <button className="bg-teal text-white rounded-full py-2.5 text-sm font-semibold sm:col-span-3">Property Save Karen</button>
    </form>
    <h2 className="font-serif text-xl text-teal-dark mt-6">Saari Properties ({items.length})</h2>
    <ul className="grid grid-cols-1 gap-2 mt-3">{items.map(p=><li key={p.id} className="bg-cream rounded-2xl clay border border-[#eee2c8] px-4 py-3 flex flex-wrap items-center gap-2 text-sm">
      <span className="font-semibold text-teal-dark">{p.title}</span><span className="text-bronze">{fmtPKR(p.price)}</span>
      <span className="text-xs bg-ivory border border-[#e7dcc4] rounded-full px-2 py-0.5">{p.status}</span>
      <span className="ml-auto flex gap-1">{["available","sold","draft"].map(s=>
        <button key={s} onClick={()=>setStatus(p,s)} className="text-xs px-2.5 py-1 rounded-full border border-teal/30 text-teal-dark">{s}</button>)}</span>
    </li>)}</ul>
  </section></div>;
}

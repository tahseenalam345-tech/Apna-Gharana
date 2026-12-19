"use client";
import Image from "next/image"; import { useState } from "react";
export default function Gallery({ images, title, video }: { images: string[]; title: string; video: string }) {
  const [i,setI]=useState(0);
  return <div>
    <div className="relative aspect-[16/10] rounded-3xl overflow-hidden glass">
      <Image src={images[i]} alt={`${title} — photo ${i+1}`} fill priority sizes="(max-width:768px) 100vw, 66vw" className="object-cover"/>
    </div>
    <div className="flex gap-2 mt-2 overflow-x-auto no-scrollbar max-w-full">
      {images.map((src,n)=><button key={n} onClick={()=>setI(n)} aria-label={`Photo ${n+1}`}
        className={`relative w-20 aspect-[16/10] shrink-0 rounded-xl overflow-hidden border-2 ${n===i?"border-bronze":"border-transparent"}`}>
        <Image src={src} alt={`${title} thumbnail ${n+1}`} fill sizes="80px" className="object-cover"/></button>)}
    </div>
    {video && <video src={video} controls className="w-full rounded-3xl mt-3" aria-label={`${title} video tour`}/>}
  </div>;
}

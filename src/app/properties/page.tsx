import type { Metadata } from "next";
import { Suspense } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import PropertiesClient from "@/components/PropertiesClient";
import { getProperties } from "@/lib/supabase";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Properties for Sale & Rent in Kharian, New Metro City, Sarai Alamgir",
  description: "Browse verified houses, plots, commercial property and rentals in New Metro City, Grand City, Kharian and Sarai Alamgir — 5 Marla, 10 Marla, 1 Kanal options with prices.",
  alternates: { canonical: "/properties" },
  openGraph: { title: "Properties in Kharian & Sarai Alamgir | Apna Gharana", description: "Verified houses, plots & rentals in New Metro City, Grand City, Kharian and Sarai Alamgir.", url: "/properties" },
};

export default async function Properties() {
  const items = await getProperties();
  return (
    <section className="px-2.5 sm:px-5 pt-3 sm:pt-4 pb-4">
      <div className="panel panel-properties mx-auto" style={{ maxWidth: "1360px" }}>
        <div className="pointer-events-none absolute inset-0" aria-hidden="true"
          style={{ backgroundImage: "radial-gradient(rgba(127,140,128,.08) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="pointer-events-none absolute -top-24 right-0 rounded-full" aria-hidden="true"
          style={{ width: "520px", height: "340px", background: "radial-gradient(circle, rgba(201,154,75,.18) 0%, rgba(47,163,138,.12) 55%, transparent 100%)", filter: "blur(70px)" }} />
        <div className="relative mx-auto max-w-6xl px-4 pt-5 pb-7 sm:pt-7 sm:pb-9 min-w-0">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Properties" }]} />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] uppercase pill-glass text-teal-dark mt-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#b07d3c" }} /> All Properties
          </span>
          <h1 className="font-extrabold text-teal-dark leading-[1.05] mt-2"
            style={{ fontFamily: "var(--font-manrope),sans-serif", fontSize: "clamp(1.55rem,5.5vw,2.6rem)", letterSpacing: "-0.03em" }}>
            Properties for sale &amp;{" "}
            <span style={{ background: "linear-gradient(120deg,#0f4d40,#12836B 45%,#b07d3c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              rent.
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-sage mt-1.5">Kharian · Sarai Alamgir · New Metro City · Grand City</p>
          <div className="mt-4">
            <Suspense><PropertiesClient items={items} /></Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

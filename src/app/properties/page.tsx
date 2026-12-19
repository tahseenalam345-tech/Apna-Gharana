import type { Metadata } from "next"; import { Suspense } from "react";
import Breadcrumb from "@/components/Breadcrumb"; import PropertiesClient from "@/components/PropertiesClient"; import { getProperties } from "@/lib/supabase";
export const revalidate = 300;
export const metadata: Metadata = {
  title: "Properties for Sale & Rent in Kharian, New Metro City, Sarai Alamgir",
  description: "Browse verified houses, plots, commercial property and rentals in New Metro City, Grand City, Kharian and Sarai Alamgir — 5 Marla, 10 Marla, 1 Kanal options with prices.",
  alternates: { canonical: "/properties" },
  openGraph: { title: "Properties in Kharian & Sarai Alamgir | Apna Gharana", description: "Verified houses, plots & rentals in New Metro City, Grand City, Kharian and Sarai Alamgir.", url: "/properties" },
};
export default async function Properties(){
  const items = await getProperties();
  return <div className="bg-page-properties"><section className="mx-auto max-w-6xl px-4 pt-5">
    <Breadcrumb items={[{label:"Home",href:"/"},{label:"Properties"}]} />
    <h1 className="font-serif text-3xl text-teal-dark">Properties <span className="gold-text">for Sale &amp; Rent</span></h1>
    <p className="text-sm text-sage mt-1">Kharian · Sarai Alamgir · New Metro City · Grand City</p>
    <div className="mt-4"><Suspense><PropertiesClient items={items}/></Suspense></div>
  </section></div>;
}

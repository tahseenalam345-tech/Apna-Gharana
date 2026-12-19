import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms | Apna Gharana Real Estate & Builders, Kharian",
  description: "Terms of use for the Apna Gharana Real Estate & Builders website, Kharian.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-5">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
      <h1 className="text-3xl font-extrabold text-teal-dark">Terms of <span className="gold-text">Use</span></h1>
      <div className="glass mt-4 space-y-3 rounded-3xl p-5 text-sm leading-relaxed text-teal-dark/90">
        <p>This website presents properties and services offered by Apna Gharana Real Estate &amp; Builders, Kharian. Listings, prices and availability are updated regularly but may change without notice — please confirm details with our office before making a payment or agreement.</p>
        <p>All deals are completed through proper documentation and transfer at the relevant authority. We recommend verifying documents with us in person at our office before any transaction.</p>
        <p>For confirmed rates and visits, call or WhatsApp <span dir="ltr" className="ltr-num">{SITE.phone}</span> or <span dir="ltr" className="ltr-num">{SITE.phone2}</span>. Office: {SITE.address}.</p>
      </div>
    </section>
  );
}

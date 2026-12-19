import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Apna Gharana Real Estate & Builders, Kharian",
  description: "Privacy policy of Apna Gharana Real Estate & Builders, Kharian — how we use the details you share with us.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-5">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
      <h1 className="text-3xl font-extrabold text-teal-dark">Privacy <span className="gold-text">Policy</span></h1>
      <div className="glass mt-4 space-y-3 rounded-3xl p-5 text-sm leading-relaxed text-teal-dark/90">
        <p>When you contact Apna Gharana Real Estate &amp; Builders through this website, WhatsApp, phone or email, we only use the details you share — such as your name, phone number and property requirements — to respond to your enquiry and help you buy, sell, invest or build.</p>
        <p>We do not sell your personal details to anyone. Your information is shared only where needed to complete a deal you have asked us to handle, for example with the other party in a transaction.</p>
        <p>Property prices and availability shown on this website can change. Please call us to confirm the latest rate before making a decision.</p>
        <p>Questions about your details? Call or WhatsApp <span dir="ltr" className="ltr-num">{SITE.phone}</span> or email <span dir="ltr" className="ltr-num">{SITE.email}</span>. Office: {SITE.address}.</p>
      </div>
    </section>
  );
}

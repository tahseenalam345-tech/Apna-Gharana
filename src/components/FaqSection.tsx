"use client";
import { useState } from "react";
import { SITE, wa } from "@/lib/site";

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "How do I book a property visit?",
    a: (
      <>
        Tap <strong>Book a Visit</strong> or WhatsApp us at{" "}
        <a href={wa("Hello, I would like to book a property visit.")} target="_blank" rel="noopener" className="font-bold text-teal-dark underline decoration-bronze decoration-2 underline-offset-2">
          <span dir="ltr">{SITE.phone}</span>
        </a>{" "}
        — tell us the property and your preferred time, and we will arrange the visit.
      </>
    ),
  },
  {
    q: "Are the rates on the website confirmed?",
    a: (
      <>
        Rates can change with the market, so please call{" "}
        <a href={`tel:+92${SITE.phone.slice(1).replace(/-/g, "")}`} className="font-bold text-teal-dark underline decoration-bronze decoration-2 underline-offset-2">
          <span dir="ltr">{SITE.phone}</span>
        </a>{" "}
        for today&apos;s confirmed rate before you decide.
      </>
    ),
  },
  {
    q: "What documents are needed for transfer?",
    a: "Usually your CNIC, the property file or registry, and the transfer fee. We verify the file first and guide you through every step of the transfer.",
  },
  {
    q: "Can I buy on installments?",
    a: "Yes, selected plots and projects are available on easy installments. Call us and we will share the plan that fits your budget.",
  },
  {
    q: "How can I sell my property through you?",
    a: (
      <>
        Call or WhatsApp{" "}
        <a href={wa("Hello, I would like to sell my property.")} target="_blank" rel="noopener" className="font-bold text-teal-dark underline decoration-bronze decoration-2 underline-offset-2">
          <span dir="ltr">{SITE.phone}</span>
        </a>{" "}
        with your property details — we will verify it, price it fairly, and list it for buyers.
      </>
    ),
  },
  {
    q: "Do you also handle construction?",
    a: (
      <>
        Yes — from grey structure to finishing, with transparent rates. Call{" "}
        <a href={`tel:+92${SITE.phone2.slice(1).replace(/-/g, "")}`} className="font-bold text-teal-dark underline decoration-bronze decoration-2 underline-offset-2">
          <span dir="ltr">{SITE.phone2}</span>
        </a>{" "}
        to discuss your plot and budget.
      </>
    ),
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-2.5 sm:px-5 pt-3 sm:pt-4" aria-labelledby="faq-heading">
      <div className="panel panel-faq mx-auto" style={{ maxWidth: "1360px" }}>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] uppercase text-teal-dark">
            <span className="w-1.5 h-1.5 rounded-full bg-bronze" aria-hidden="true" /> FAQs
          </span>
          <h2 id="faq-heading" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-dark">
            Questions? <span className="gold-text">Answered.</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3 items-start">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="min-w-0 rounded-2xl bg-white/75 shadow-sm overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-3 px-3.5 py-3 sm:px-4 text-left"
                  >
                    <span className="text-[13px] sm:text-[15px] font-extrabold tracking-tight text-teal-dark leading-snug">{f.q}</span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-base font-bold leading-none transition-transform duration-300"
                      style={{
                        background: "linear-gradient(140deg,#14524a 0%,#12836b 60%,#b07d3c 135%)",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-3.5 pb-3.5 sm:px-4 text-[12px] sm:text-[13px] leading-relaxed text-teal-dark/70">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-3.5 text-[12px] sm:text-sm text-teal-dark/70">
            Still have a question? Call{" "}
            <a href={`tel:+92${SITE.phone.slice(1).replace(/-/g, "")}`} className="font-bold text-teal-dark whitespace-nowrap"><span dir="ltr">{SITE.phone}</span></a>{" "}
            or{" "}
            <a href={`tel:+92${SITE.phone2.slice(1).replace(/-/g, "")}`} className="font-bold text-teal-dark whitespace-nowrap"><span dir="ltr">{SITE.phone2}</span></a>.
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { SITE, wa } from "@/lib/site";

const inputCls =
  "w-full rounded-xl bg-white/85 px-3.5 py-2.5 text-sm text-teal-dark placeholder:text-teal-dark/45 outline-none ring-1 ring-teal-dark/10 focus:ring-2 focus:ring-teal-dark/40";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      "Hello, I have an inquiry.",
      name.trim() && `Name: ${name.trim()}`,
      phone.trim() && `Phone: ${phone.trim()}`,
      message.trim() && `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(wa(text), "_blank", "noopener");
  };

  return (
    <section className="px-2.5 sm:px-5 pt-3 sm:pt-4 pb-4" aria-labelledby="contact-heading">
      <div className="panel panel-contact mx-auto" style={{ maxWidth: "1360px" }}>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] uppercase text-teal-dark">
            <span className="w-1.5 h-1.5 rounded-full bg-bronze" aria-hidden="true" /> Contact
          </span>
          <h2 id="contact-heading" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-dark">
            Visit us. <span className="gold-text">Talk to us.</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-start">
            <div className="min-w-0 space-y-3">
              <address className="not-italic rounded-2xl bg-white/75 shadow-sm px-4 py-3.5 text-[13px] sm:text-sm text-teal-dark/80 space-y-2">
                <p className="font-extrabold text-teal-dark">Apna Gharana Real Estate &amp; Builders</p>
                <p>📍 {SITE.address}</p>
                <p>
                  📞{" "}
                  <a href={`tel:+${SITE.whatsapp}`} className="font-bold text-teal-dark whitespace-nowrap"><span dir="ltr">{SITE.phone}</span></a>
                  {"  ·  "}
                  <a href={`tel:+${SITE.whatsapp2}`} className="font-bold text-teal-dark whitespace-nowrap"><span dir="ltr">{SITE.phone2}</span></a>
                </p>
                <p>
                  ✉️{" "}
                  <a href={`mailto:${SITE.email}`} className="font-bold text-teal-dark break-all"><span dir="ltr">{SITE.email}</span></a>
                </p>
              </address>

              <div className="rounded-2xl overflow-hidden shadow-sm ring-1 ring-teal-dark/10 bg-white/60">
                <iframe
                  title="Apna Gharana location — Main Boulevard, New Metro City, Kharian"
                  src="https://www.google.com/maps?q=Main%20Boulevard%2C%20New%20Metro%20City%2C%20Kharian&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full h-[220px] sm:h-[260px] border-0"
                />
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Main+Boulevard%2C+New+Metro+City%2C+Kharian"
                target="_blank"
                rel="noopener"
                className="inline-block text-[12px] sm:text-[13px] font-bold text-teal-dark underline decoration-bronze decoration-2 underline-offset-2"
              >
                Open in Google Maps →
              </a>
            </div>

            <form onSubmit={submit} className="min-w-0 rounded-2xl bg-white/75 shadow-sm px-4 py-4 space-y-2.5" aria-label="Send an inquiry on WhatsApp">
              <p className="text-sm font-extrabold text-teal-dark">Send an inquiry</p>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" autoComplete="name" className={inputCls} />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone number" aria-label="Your phone number" autoComplete="tel" inputMode="tel" dir="ltr" className={inputCls} />
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Which property are you looking for?" aria-label="Your message" rows={3} className={`${inputCls} resize-none`} />
              <button type="submit" className="btn-liquid btn-whatsapp w-full rounded-full py-2.5 text-sm font-bold">
                Send on WhatsApp →
              </button>
              <p className="text-[11px] text-teal-dark/55 text-center">Opens WhatsApp with your message ready to send.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

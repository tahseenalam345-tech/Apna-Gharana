import Link from "next/link";
import Image from "next/image";
import { SITE, wa } from "@/lib/site";

const LINKS: [string, string][] = [
  ["Home", "/"],
  ["Properties", "/properties"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

const SOCIAL_BTN =
  "flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-white/80 border border-white/10 transition-colors";

export default function Footer() {
  return (
    <>
      {/* ── Dark CTA panel (KoDrift style) ── */}
      <section className="relative mt-3 overflow-hidden text-center text-white" style={{ background: "linear-gradient(180deg,#0a3d33 0%,#062a23 55%,#041d18 100%)" }}>
        <div
          className="pointer-events-none absolute -top-20 left-1/2 h-[220px] w-[640px] max-w-none -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(47,163,138,0.35) 0%, transparent 72%)", filter: "blur(50px)" }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)", backgroundSize: "26px 26px" }} aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 py-7 sm:py-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] text-sage">
            <span className="h-2 w-2 rounded-full bg-bronze shadow-[0_0_10px_rgba(201,154,75,0.9)]" aria-hidden="true" />
            START A CONVERSATION
          </p>
          <h2 className="mt-3.5 text-[26px] font-extrabold leading-[1.12] tracking-tight sm:text-4xl">
            Buying or selling?{" "}
            <span className="bg-gradient-to-r from-[#c99a4b] via-[#e3c07f] to-[#2fa38a] bg-clip-text text-transparent">
              Let&rsquo;s make it happen.
            </span>
          </h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="btn-liquid inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold shadow-[0_14px_34px_-10px_rgba(176,125,60,0.75)]"
              style={{ background: "linear-gradient(135deg,#c99a4b 0%,#b07d3c 55%,#8a5f24 100%)" }}
            >
              Contact Form <span aria-hidden="true">→</span>
            </Link>
            <a
              href={wa("Hello, I would like information about a property.")}
              target="_blank"
              rel="noopener"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 text-sm font-bold text-white transition-colors hover:bg-white/[0.12]"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#3ee07a]" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Dark footer (KoDrift style, centered) ── */}
      <footer className="relative overflow-hidden border-t border-[rgba(47,163,138,0.22)] text-[#dfe9e4]" style={{ background: "#03120e", boxShadow: "0 100vh 0 100vh #03120e" }}>
        <div
          className="pointer-events-none absolute -top-16 left-1/2 h-[100px] w-[600px] max-w-none -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(47,163,138,0.20) 0%, transparent 75%)", filter: "blur(60px)" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-6 sm:py-8">
          <div className="flex flex-col items-center gap-3 pb-4">
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-white select-none" aria-label="Apna Gharana homepage">
              <span className="relative block h-[34px] w-[34px] shrink-0 overflow-hidden rounded-full border border-[rgba(201,154,75,0.45)]">
                <Image src={SITE.logo} alt="Apna Gharana Real Estate & Builders logo" width={34} height={34} className="h-full w-full object-cover" />
              </span>
              <span>
                Apna <span className="bg-gradient-to-r from-[#c99a4b] to-[#e3c07f] bg-clip-text text-transparent">Gharana</span>
              </span>
            </Link>
            <p className="text-center text-[12px] text-white/55">
              <span lang="ur" dir="rtl" style={{ unicodeBidi: "isolate" }}>{SITE.urdu}</span> · {SITE.tagline} · {SITE.address}
            </p>

            <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[13px] font-semibold text-white/85">
              {LINKS.map(([l, h]) => (
                <Link key={h} href={h} className="transition-colors hover:text-white">{l}</Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a href="#" aria-label="Facebook" className={`${SOCIAL_BTN} hover:bg-[#1877F2]/20 hover:text-[#5ea2f7]`}>
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
              <a href="#" aria-label="Instagram" className={`${SOCIAL_BTN} hover:bg-[#E1306C]/20 hover:text-[#f06a9a]`}>
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
              <a href={wa("Hello, I would like information about a property.")} target="_blank" rel="noopener" aria-label="WhatsApp" className={`${SOCIAL_BTN} hover:bg-[#25d366]/20 hover:text-[#3ee07a]`}>
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-1.5 border-t border-white/[0.08] pt-3 text-[11.5px] text-white/50 sm:flex-row">
            <p className="text-center sm:text-left">
              © {new Date().getFullYear()} <span className="font-bold text-white/80">Apna Gharana</span> Real Estate &amp; Builders · Kharian, Punjab
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <a href={`tel:+${SITE.whatsapp}`} className="font-semibold text-[#c99a4b] hover:underline"><span dir="ltr" className="ltr-num">{SITE.phone}</span></a>
              <span className="text-white/20" aria-hidden="true">•</span>
              <a href={`tel:+${SITE.whatsapp2}`} className="font-semibold text-[#c99a4b] hover:underline"><span dir="ltr" className="ltr-num">{SITE.phone2}</span></a>
              <span className="text-white/20" aria-hidden="true">•</span>
              <Link href="/privacy" className="transition-colors hover:text-white/85">Privacy</Link>
              <span className="text-white/20" aria-hidden="true">•</span>
              <Link href="/terms" className="transition-colors hover:text-white/85">Terms</Link>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={wa("Hello, I would like information about a property.")}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full btn-float-wa"
      >
        <WhatsAppIcon className="h-7 w-7 text-white" />
        <span className="float-wa-dot" aria-hidden="true" />
      </a>
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import { SITE, wa } from "@/lib/site";
import { AREAS } from "@/lib/areas";

const LINKS: [string, string][] = [
  ["Home", "/"],
  ["Properties", "/properties"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <>
      <footer className="mt-3 glass-dark text-ivory">
        <div className="mx-auto max-w-6xl px-4 py-8 grid grid-cols-2 gap-x-4 gap-y-6 text-sm sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Image src={SITE.logo} alt="Apna Gharana Real Estate & Builders logo" width={72} height={72} className="rounded-full object-cover mb-2.5" />
            <p className="font-serif text-lg leading-tight">Apna Gharana</p>
            <p className="text-sage text-[13px]">
              <span lang="ur" dir="rtl" style={{ unicodeBidi: "isolate" }}>{SITE.urdu}</span> · {SITE.tagline}
            </p>
            <p className="mt-1.5 text-ivory/80 text-[13px]" lang="ur" dir="rtl">{SITE.urduLine}</p>
            <p className="mt-1.5 text-ivory/70 text-[13px]">Buy · Sell · Invest · Construction</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-1.5">
            <p className="font-extrabold text-[11px] tracking-[0.14em] uppercase text-bronze mb-0.5">Explore</p>
            {LINKS.map(([l, h]) => (
              <Link key={h} href={h} className="hover:text-bronze">{l}</Link>
            ))}
          </nav>

          <nav aria-label="Popular areas" className="flex flex-col gap-1.5">
            <p className="font-extrabold text-[11px] tracking-[0.14em] uppercase text-bronze mb-0.5">Areas</p>
            {AREAS.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className="hover:text-bronze">{a.name}</Link>
            ))}
          </nav>

          <address className="not-italic text-ivory/85 space-y-1.5 col-span-2 sm:col-span-1">
            <p className="font-extrabold text-[11px] tracking-[0.14em] uppercase text-bronze mb-0.5">Contact</p>
            <p>📍 {SITE.address}</p>
            <p>
              <a href={`tel:+${SITE.whatsapp}`} className="hover:text-bronze whitespace-nowrap"><span dir="ltr" className="ltr-num">{SITE.phone}</span></a>
              {"  ·  "}
              <a href={`tel:+${SITE.whatsapp2}`} className="hover:text-bronze whitespace-nowrap"><span dir="ltr" className="ltr-num">{SITE.phone2}</span></a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="hover:text-bronze break-all"><span dir="ltr" className="ltr-num">{SITE.email}</span></a>
            </p>
            <p>
              <a href={wa("Hello, I would like information about a property.")} target="_blank" rel="noopener" className="font-bold text-sage hover:text-bronze">
                Chat on WhatsApp →
              </a>
            </p>
          </address>
        </div>
        <div className="border-t border-ivory/15">
          <p className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-ivory/60">
            © {new Date().getFullYear()} Apna Gharana Real Estate &amp; Builders, Kharian · {SITE.tagline}
          </p>
        </div>
      </footer>
      <a
        href={wa("Hello, I would like information about a property.")}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full btn-liquid btn-whatsapp grid place-items-center text-2xl"
      >
        ✆
      </a>
    </>
  );
}

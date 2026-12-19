import Link from "next/link";
import { Home, KeyRound, TrendingUp, Hammer, MessageCircle } from "lucide-react";

const S = [
  { n: "01", icon: Home, tag: "Buying", title: "Buy a Property", text: "Verified houses & plots matched to your budget.", get: "Verified Options" },
  { n: "02", icon: KeyRound, tag: "Selling", title: "Sell Your Property", text: "Right pricing, serious buyers, start to final deal.", get: "Best Market Price" },
  { n: "03", icon: TrendingUp, tag: "Investment", title: "Invest Smartly", text: "Growth areas in New Metro City & Grand City, explained clearly.", get: "Growth Guidance", dark: true },
  { n: "04", icon: Hammer, tag: "Construction", title: "Build With Us", text: "Grey structure to finishing, transparent estimates.", get: "Quality Build" },
  { n: "05", icon: MessageCircle, tag: "Consultation", title: "Property Consultation", text: "Honest advice on rates, files and transfers.", get: "Honest Advice" },
];

export default function ServicesSection() {
  return (
    <section aria-labelledby="services" className="px-3 sm:px-4 pb-3">
      <div className="mx-auto max-w-6xl rounded-[1.8rem] px-4 py-6 sm:px-7 sm:py-8" style={{ background: "linear-gradient(160deg,#faf6ee,#f1f3ea 55%,#e9efe6)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.8)" }}>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-teal shadow-sm"><span className="h-1.5 w-1.5 rounded-full bg-teal" />OUR SERVICES</span>
          <Link href="/services" className="shrink-0 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-teal shadow-sm">All services →</Link>
        </div>
        <h2 id="services" className="mt-3 text-[1.65rem] leading-[1.08] font-extrabold tracking-tight text-[#102827] sm:text-4xl">Clear steps. <span className="text-teal">Trusted dealing.</span></h2>

        <div className="relative mt-5">
          <div aria-hidden className="absolute left-12 right-12 top-7 hidden h-[2px] lg:block" style={{ background: "linear-gradient(90deg,rgba(20,82,74,.25),rgba(176,125,60,.35) 50%,rgba(20,82,74,.25))" }} />
          <div className="relative grid grid-cols-2 gap-2 sm:gap-3.5 lg:grid-cols-5">
            {S.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.n}
                  className={`relative flex flex-col justify-between rounded-[16px] p-3 transition-transform duration-200 hover:-translate-y-1 sm:rounded-[22px] sm:p-4 ${s.dark ? "col-span-2 text-white lg:col-span-1" : "text-[#102827]"}`}
                  style={s.dark
                    ? { background: "linear-gradient(155deg,#0d3b34,#082420 60%,#0a2e28)", border: "1.5px solid rgba(176,125,60,.45)", boxShadow: "0 8px 24px -6px rgba(8,36,32,.4)" }
                    : { background: "linear-gradient(150deg,rgba(255,255,255,.98),rgba(250,246,238,.92))", border: "1px solid rgba(20,82,74,.14)", boxShadow: "0 4px 16px -6px rgba(20,82,74,.08)" }}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between sm:mb-2.5">
                      <span className={`grid h-8 w-8 place-items-center rounded-[10px] sm:h-9 sm:w-9 sm:rounded-xl ${s.dark ? "border border-bronze/40 bg-white/10 text-[#e8c88a]" : "border border-black/[0.06] bg-white text-teal shadow-sm"}`}>
                        <Icon className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                      <span className="flex items-center gap-1.5">
                        {s.dark && <span className="rounded-full border border-bronze/40 bg-bronze/20 px-1.5 py-px text-[7.5px] font-bold uppercase tracking-wider text-[#e8c88a] sm:text-[8.5px]">Core</span>}
                        <span className={`text-base font-extrabold tracking-tight sm:text-xl ${s.dark ? "text-[#e8c88a]" : "text-teal"}`}>{s.n}</span>
                      </span>
                    </div>
                    <span className={`mb-1 inline-block rounded-full px-1.5 py-px text-[7.5px] font-extrabold uppercase tracking-wider sm:text-[8.5px] ${s.dark ? "border border-white/15 bg-white/10 text-white/80" : "border border-teal/20 bg-teal/[0.08] text-teal"}`}>{s.tag}</span>
                    <h3 className="text-[13px] font-extrabold leading-snug tracking-tight sm:text-base">{s.title}</h3>
                    <p className={`mt-1 line-clamp-2 text-[10.5px] leading-snug sm:text-xs ${s.dark ? "text-white/75" : "text-[#102827]/60"}`}>{s.text}</p>
                  </div>
                  <div className={`mt-2.5 flex items-center justify-between gap-2 border-t pt-2 text-[9px] font-semibold sm:mt-3 sm:text-[10px] ${s.dark ? "border-white/10 text-white/60" : "border-black/[0.06] text-[#102827]/45"}`}>
                    <span>You get:</span>
                    <span className={`truncate text-right font-bold ${s.dark ? "text-[#e8c88a]" : "text-bronze"}`}>{s.get}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

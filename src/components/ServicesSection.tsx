import Link from "next/link";

const S = [
  { n: "01", icon: "⌂", label: "BUYING", title: "Buy a Property", text: "Verified houses, plots and commercial options matched to your budget and preferred area.", foot: "You get:", value: "Verified Options" },
  { n: "02", icon: "⇄", label: "SELLING", title: "Sell Your Property", text: "Right pricing, serious buyers and complete support from listing to final deal.", foot: "You get:", value: "Best Market Price" },
  { n: "03", icon: "↗", label: "INVESTMENT", title: "Invest Smartly", text: "Growth areas and upcoming blocks in New Metro City and Grand City, explained clearly.", foot: "You get:", value: "Growth Guidance", dark: true },
  { n: "04", icon: "⚒", label: "CONSTRUCTION", title: "Build With Us", text: "From grey structure to finishing — quality construction with transparent estimates.", foot: "You get:", value: "Quality Build" },
  { n: "05", icon: "✦", label: "CONSULTATION", title: "Property Consultation", text: "Honest advice on rates, files, transfers and the right time to buy or sell.", foot: "You get:", value: "Honest Advice" },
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
        <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[#102827]/65">Buy, sell, invest or build — we keep it simple, verified and transparent at every step.</p>
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {S.map((s) => (
            <article key={s.n} className={`flex flex-col rounded-3xl p-3 sm:p-4 ${s.dark ? "col-span-2 mx-auto w-[76%] sm:col-span-1 sm:w-auto" : ""} ${s.dark ? "text-white" : "bg-white/85 text-[#102827]"}`} style={s.dark ? { background: "linear-gradient(165deg,#0d3b34,#082420)", boxShadow: "0 18px 36px -16px rgba(8,36,32,.55)" } : { boxShadow: "0 10px 26px -16px rgba(16,40,39,.25), inset 0 1px 0 #fff" }}>
              <div className="flex items-start justify-between">
                <span className={`grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-xl text-base ${s.dark ? "bg-white/10 text-emerald-200" : "bg-teal/10 text-teal"}`}>{s.icon}</span>
                <span className={`text-lg font-extrabold ${s.dark ? "text-emerald-200" : "text-teal"}`}>{s.n}</span>
              </div>
              <span className={`mt-2.5 sm:mt-3 w-fit rounded-full px-2 py-0.5 text-[9px] font-bold tracking-[0.12em] ${s.dark ? "bg-white/10 text-emerald-200" : "bg-teal/10 text-teal"}`}>{s.label}</span>
              <h3 className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15px] font-bold leading-snug">{s.title}</h3>
              <p className={`mt-1 sm:mt-1.5 flex-1 text-[11px] sm:text-[12px] leading-relaxed ${s.dark ? "text-white/75" : "text-[#102827]/60"}`}>{s.text}</p>
              <div className={`mt-3 sm:mt-4 flex items-center justify-between gap-1 border-t pt-2 sm:pt-2.5 text-[10px] sm:text-[11px] ${s.dark ? "border-white/15" : "border-[#102827]/10"}`}>
                <span className={s.dark ? "text-white/55" : "text-[#102827]/45"}>{s.foot}</span>
                <span className={`font-semibold ${s.dark ? "text-emerald-200" : "text-teal"}`}>{s.value}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

const S = [
  { n: "01", icon: "⌂", word: "Buy", line: "Verified options" },
  { n: "02", icon: "⇄", word: "Sell", line: "Best market price" },
  { n: "03", icon: "↗", word: "Invest", line: "Growth guidance", dark: true },
  { n: "04", icon: "⚒", word: "Build", line: "Quality construction" },
  { n: "05", icon: "✦", word: "Consult", line: "Honest advice" },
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

        <div className="relative mt-6">
          {/* connector wire — desktop horizontal */}
          <div aria-hidden className="absolute left-[10%] right-[10%] top-1/2 hidden h-0.5 -translate-y-1/2 rounded bg-teal/25 lg:block" />
          {/* connector wire — mobile vertical through center */}
          <div aria-hidden className="absolute bottom-6 left-1/2 top-6 w-0.5 -translate-x-1/2 rounded bg-teal/25 lg:hidden" />
          {/* connector wire — mobile horizontal rows */}
          <div aria-hidden className="absolute left-[25%] right-[25%] top-[17%] h-0.5 rounded bg-teal/25 lg:hidden" />
          <div aria-hidden className="absolute bottom-[17%] left-[25%] right-[25%] h-0.5 rounded bg-teal/25 lg:hidden" />

          <div className="relative grid grid-cols-2 gap-x-8 gap-y-5 sm:gap-x-10 lg:grid-cols-5 lg:gap-4">
            {S.map((s, i) => (
              <article
                key={s.n}
                className={`relative mx-auto flex aspect-square w-full max-w-[150px] flex-col items-center justify-center rounded-[1.6rem] p-3 text-center sm:max-w-[170px] lg:max-w-none ${s.dark ? "col-span-2 text-white lg:col-span-1" : "bg-white text-[#102827]"}`}
                style={s.dark
                  ? { background: "linear-gradient(165deg,#0d3b34,#082420)", boxShadow: "0 18px 36px -16px rgba(8,36,32,.55)" }
                  : { boxShadow: "0 10px 26px -16px rgba(16,40,39,.28), inset 0 1px 0 #fff" }}
              >
                {/* node dot on wire */}
                <span aria-hidden className={`absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white ${s.dark ? "bg-emerald-300" : "bg-teal"}`} />
                <span className={`absolute right-3 top-2.5 text-[11px] font-extrabold ${s.dark ? "text-emerald-200/80" : "text-teal/60"}`}>{s.n}</span>
                <span className={`grid h-11 w-11 place-items-center rounded-2xl text-xl sm:h-12 sm:w-12 sm:text-2xl ${s.dark ? "bg-white/10 text-emerald-200" : "bg-teal/10 text-teal"}`}>{s.icon}</span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">{s.word}</h3>
                <p className={`mt-0.5 text-[11px] font-medium ${s.dark ? "text-white/70" : "text-[#102827]/55"}`}>{s.line}</p>
                {i < S.length - 1 && (
                  <span aria-hidden className="absolute -right-5 top-1/2 hidden -translate-y-1/2 text-sm font-bold text-teal/60 lg:block">›</span>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

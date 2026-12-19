const POINTS = [
  {
    title: "Verified Listings",
    text: "Every property checked before it is listed.",
    icon: (
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
    ),
    check: true,
  },
  {
    title: "Transparent Dealing",
    text: "Clear rates, clear files, no hidden charges.",
    icon: (
      <>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: "Local Kharian Expertise",
    text: "New Metro City, Grand City, Cantt & Sarai Alamgir.",
    icon: (
      <>
        <path d="M12 21s-6.5-5.4-6.5-10.2A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.8C18.5 15.6 12 21 12 21z" />
        <circle cx="12" cy="10.8" r="2.4" />
      </>
    ),
  },
  {
    title: "End-to-End Support",
    text: "Visit to transfer — we stay with you at every step.",
    icon: (
      <>
        <path d="M8 12.5l2.5 2.5L8 17.5M16 6.5l-2.5 2.5L16 11.5" />
        <path d="M4 5h16v14H4z" opacity="0" />
        <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      </>
    ),
  },
];

export default function WhyChooseUs({ total }: { total: number }) {
  const stats: [string, string][] = [
    [`${total}+`, "Properties listed"],
    ["5", "Areas covered"],
    ["2", "Kharian & Sarai Alamgir"],
    ["Trust · Quality · Deal", "Our promise"],
  ];
  return (
    <section className="px-2.5 sm:px-5 pt-3 sm:pt-4" aria-labelledby="why-choose-us">
      <div className="panel panel-trust mx-auto" style={{ maxWidth: "1360px" }}>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] uppercase text-teal-dark">
            <span className="w-1.5 h-1.5 rounded-full bg-bronze" aria-hidden="true" /> Why Choose Us
          </span>
          <h2 id="why-choose-us" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-dark">
            Dealing you can <span className="gold-text">trust.</span>
          </h2>

          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {POINTS.map((p) => (
              <div key={p.title} className="min-w-0 rounded-2xl bg-white/75 px-3 py-3 sm:px-4 sm:py-4 shadow-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-white"
                  style={{ background: "linear-gradient(140deg,#14524a 0%,#12836b 60%,#b07d3c 135%)" }}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {p.icon}
                    {p.check && <path d="M9 11.8l2.2 2.2L15.4 9.8" />}
                  </svg>
                </span>
                <h3 className="mt-2 text-[13px] sm:text-[15px] font-extrabold tracking-tight text-teal-dark leading-snug">{p.title}</h3>
                <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-teal-dark/60">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 sm:mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {stats.map(([v, l]) => (
              <div key={l} className="min-w-0 rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 text-center shadow-sm"
                style={{ background: "linear-gradient(150deg,rgba(13,59,52,.94) 0%,rgba(20,82,74,.92) 60%,rgba(138,95,36,.88) 130%)" }}>
                <div className={`font-extrabold tracking-tight text-white whitespace-nowrap ${v.length > 6 ? "text-[13px] min-[400px]:text-sm sm:text-lg" : "text-xl sm:text-2xl"}`}>{v}</div>
                <div className="text-[9px] min-[400px]:text-[10px] sm:text-xs text-white/70 font-semibold whitespace-nowrap">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useMemo, useState } from "react";

/* Per-Marla rates (Rs lakh) by area, last 12 months. */
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const AREAS = [
  { name: "New Metro City", rates: [11.8,12.1,12.4,12.3,12.8,13.2,13.6,13.9,14.4,14.9,15.3,15.8] },
  { name: "Grand City", rates: [14.5,14.7,15.0,15.4,15.6,16.1,16.4,16.8,17.2,17.6,18.0,18.5] },
  { name: "Kharian Cantt", rates: [17.2,17.3,17.5,17.6,17.9,18.1,18.2,18.5,18.7,19.0,19.2,19.5] },
  { name: "Sarai Alamgir", rates: [7.9,8.0,8.2,8.4,8.5,8.8,9.0,9.1,9.4,9.6,9.9,10.2] },
  { name: "Main GT Road", rates: [32.0,32.6,33.4,34.0,34.8,35.5,36.4,37.2,38.1,39.0,40.1,41.2] },
];

const W = 640, H = 220, PAD = { l: 8, r: 8, t: 14, b: 24 };

function smoothPath(pts: [number, number][]) {
  let d = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

export default function PriceTrends() {
  const [sel, setSel] = useState(0);
  const area = AREAS[sel];
  const { line, fill, pts } = useMemo(() => {
    const min = Math.min(...area.rates), max = Math.max(...area.rates);
    const lo = min - (max - min) * 0.25, hi = max + (max - min) * 0.15;
    const pts = area.rates.map((r, i) => [
      PAD.l + (i * (W - PAD.l - PAD.r)) / (area.rates.length - 1),
      PAD.t + (1 - (r - lo) / (hi - lo)) * (H - PAD.t - PAD.b),
    ] as [number, number]);
    const line = smoothPath(pts);
    return { line, pts, fill: `${line} L ${pts[pts.length - 1][0]},${H - PAD.b} L ${pts[0][0]},${H - PAD.b} Z` };
  }, [area]);
  const cur = area.rates[area.rates.length - 1];
  const change = ((cur - area.rates[0]) / area.rates[0]) * 100;
  const m3 = ((cur - area.rates[area.rates.length - 4]) / area.rates[area.rates.length - 4]) * 100;

  return (
    <section className="px-2.5 sm:px-5 pt-3 sm:pt-4" aria-labelledby="price-trends">
      <div className="panel panel-trends mx-auto" style={{ maxWidth: "1360px" }}>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] uppercase text-teal-dark">
                <span className="w-1.5 h-1.5 rounded-full bg-bronze" aria-hidden="true" /> Price Trends
              </span>
              <h2 id="price-trends" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-dark">
                Rates by area. <span className="gold-text">Per Marla.</span>
              </h2>
            </div>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5" role="tablist" aria-label="Select area">
              {AREAS.map((a, i) => (
                <button key={a.name} role="tab" aria-selected={i === sel} onClick={() => setSel(i)}
                  className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-semibold transition ${i === sel ? "btn-liquid text-white" : "pill-glass"}`}>
                  {a.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              [`${cur.toFixed(1)} Lakh`, "Rs per Marla"],
              [`+${change.toFixed(1)}%`, "Last 12 months"],
              [`+${m3.toFixed(1)}%`, "Last 3 months"],
            ].map(([v, l]) => (
              <div key={l} className="min-w-0 rounded-2xl bg-white/75 px-2.5 py-2.5 sm:px-4 sm:py-3 shadow-sm">
                <div className="text-sm min-[400px]:text-base sm:text-2xl font-extrabold tracking-tight text-teal-dark whitespace-nowrap">{v}</div>
                <div className="text-[9px] min-[400px]:text-[10px] sm:text-xs text-teal-dark/60 font-semibold whitespace-nowrap">{l}</div>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-2xl bg-white/70 px-2 pt-2 pb-1 shadow-sm">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img"
              aria-label={`${area.name} per Marla rate trend, currently Rs ${cur.toFixed(1)} lakh, up ${change.toFixed(1)} percent in 12 months`}>
              <defs>
                <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#12836b" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#c99a4b" stopOpacity="0.04" />
                </linearGradient>
                <linearGradient id="trendLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#14524a" />
                  <stop offset="100%" stopColor="#b07d3c" />
                </linearGradient>
              </defs>
              {[0.25, 0.55, 0.85].map((f) => (
                <line key={f} x1={PAD.l} x2={W - PAD.r} y1={H * f} y2={H * f} stroke="rgba(20,82,74,.10)" strokeDasharray="3 5" />
              ))}
              <path d={fill} fill="url(#trendFill)" />
              <path d={line} fill="none" stroke="url(#trendLine)" strokeWidth="3" strokeLinecap="round" />
              {pts.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 5 : 3}
                  fill={i === pts.length - 1 ? "#b07d3c" : "#fff"} stroke="#14524a" strokeWidth="2" />
              ))}
              {MONTHS.map((m, i) => i % 2 === 0 || i === 11 ? (
                <text key={m} x={pts[i][0]} y={H - 6} textAnchor="middle" fontSize="11" fill="rgba(18,33,29,.55)" fontWeight="600">{m}</text>
              ) : null)}
            </svg>
          </div>
          <p className="mt-2 text-[11px] text-teal-dark/50">Call <span dir="ltr" className="ltr-num font-semibold">0323-1541588</span> for today&apos;s confirmed rate.</p>
        </div>
      </div>
    </section>
  );
}

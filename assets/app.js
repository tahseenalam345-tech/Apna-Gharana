// Apna Gharana — shared app logic (data layer, cards, favourites)
const CFG = window.AG_CONFIG || {};
const WA = CFG.whatsapp || "923231541588";

function fmtPrice(p) {
  if (p >= 10000000) return "Rs " + trimNum(p / 10000000) + " Crore";
  if (p >= 100000) return "Rs " + trimNum(p / 100000) + " Lakh";
  return "Rs " + Number(p).toLocaleString("en-PK");
}
function trimNum(n) { return (Math.round(n * 100) / 100).toString().replace(/\.0+$/, ""); }
function fmtArea(m) {
  if (!m) return "—";
  if (m >= 20 && m % 20 === 0) return (m / 20) + " Kanal";
  if (m > 20) return Math.floor(m / 20) + " Kanal " + (m % 20) + " Marla";
  return m + " Marla";
}
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function waLink(text) { return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`; }

// --- data layer
// Public: only "available". Admin (opts.all): every status incl. sold/draft.
// Live mode (Supabase keys set): NEVER fall back to sample listings — an
// empty database shows an honest empty state, not fake "Verified" samples.
async function loadProperties(opts = {}) {
  const live = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  if (live) {
    try {
      const q = opts.all
        ? "properties?select=*&order=created_at.desc"
        : "properties?select=*&status=eq.available&order=created_at.desc";
      const r = await fetch(`${CFG.supabaseUrl}/rest/v1/${q}`, {
        headers: { apikey: CFG.supabaseAnonKey,
          Authorization: `Bearer ${opts.token || CFG.supabaseAnonKey}` } });
      if (r.ok) return await r.json();   // may be [] — that is the truth
    } catch (e) { /* network error: still no sample fallback in live mode */ }
    return [];
  }
  let list = [...(window.AG_SAMPLE || [])];
  try {
    const local = JSON.parse(localStorage.getItem("ag_local_properties") || "null");
    if (Array.isArray(local) && local.length) list = local;
  } catch (e) {}
  return opts.all ? list : list.filter(p => (p.status || "available") === "available");
}

// --- favourites
function getFavs() { try { return JSON.parse(localStorage.getItem("ag_favs") || "[]"); } catch (e) { return []; } }
function toggleFav(id, btn) {
  let favs = getFavs();
  const on = favs.includes(id);
  favs = on ? favs.filter(f => f !== id) : [...favs, id];
  localStorage.setItem("ag_favs", JSON.stringify(favs));
  if (btn) { btn.classList.toggle("on", !on); btn.textContent = !on ? "♥" : "♡"; }
  toast(!on ? "Saved to favourites ♥" : "Removed from favourites");
}

function cardHTML(p) {
  const img = (p.images && p.images[0]) || "";
  const fav = getFavs().includes(p.id);
  const specs = [];
  if (p.beds) specs.push(`🛏 ${p.beds} Beds`);
  if (p.baths) specs.push(`🛁 ${p.baths} Baths`);
  specs.push(`📐 ${fmtArea(p.area_marla)}`);
  if (p.parking) specs.push(`🚗 ${p.parking}`);
  return `<article class="card">
    <div class="thumb">
      <a href="property.html?id=${encodeURIComponent(p.id)}"><img loading="lazy" src="${esc(img)}" alt="${esc(p.title)}"></a>
      <span class="badge ${p.purpose === "rent" ? "rent" : ""}">${p.purpose === "rent" ? "FOR RENT" : "FOR SALE"}</span>
      ${p.verified ? `<span class="badge verified">✓ Verified</span>` : ""}
      <button class="fav ${fav ? "on" : ""}" aria-label="Save" onclick="toggleFav('${esc(p.id)}',this)">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="body">
      <div class="price">${fmtPrice(p.price)}${p.purpose === "rent" ? " <small>/ month</small>" : ""}</div>
      <h3><a href="property.html?id=${encodeURIComponent(p.id)}">${esc(p.title)}</a></h3>
      <div class="loc">📍 ${esc(p.area)}, ${esc(p.city)} · ${esc(p.type)}</div>
      <div class="specs">${specs.map(s => `<span>${s}</span>`).join("")}</div>
      <div class="actions">
        <a class="btn small" href="property.html?id=${encodeURIComponent(p.id)}">View Details</a>
        <a class="btn small bronze" target="_blank" rel="noopener" href="${waLink(`Assalam o Alaikum, mujhe is property ki details chahiye: ${p.title} (${fmtPrice(p.price)}), ${p.area}, ${p.city}`)}">WhatsApp</a>
      </div>
    </div>
  </article>`;
}

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}

// shared header/footer — ONE slim row + hamburger drawer (mobile-first)
function chrome(active) {
  const links = [["index.html","Home"],["properties.html","Properties"],["services.html","Services"],["about.html","About"],["contact.html","Contact"]];
  const header = document.getElementById("site-header");
  if (header) header.innerHTML = `
  <header class="site"><div class="wrap bar">
    <a class="logo" href="index.html" aria-label="Apna Gharana — Home">
      <span class="logo-mark"><svg width="21" height="21" viewBox="0 0 24 24" fill="none"><path d="M3 11.5 12 4l9 7.5" stroke="#c9a86a" stroke-width="2.4" stroke-linecap="round"/><path d="M6 10v9h12v-9" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 19v-5h4v5" stroke="#c9a86a" stroke-width="2" stroke-linejoin="round"/></svg></span>
      <span class="name">Apna Gharana<small>Real Estate &amp; Builders</small></span>
      <span class="urdu" lang="ur" dir="rtl">اپنا گھرانہ</span>
    </a>
    <nav class="main">${links.map(([h, t]) => `<a href="${h}" class="${h === active ? "active" : ""}">${t}</a>`).join("")}</nav>
    <a class="btn small head-call" href="tel:+923231541588">📞 0323-1541588</a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
    </button>
  </div>
  <div class="drawer" id="drawer">
    ${links.map(([h, t]) => `<a class="link ${h === active ? "active" : ""}" href="${h}">${t}<span>›</span></a>`).join("")}
    <div class="row">
      <a class="btn" href="tel:+923231541588">📞 Call</a>
      <a class="btn bronze" target="_blank" rel="noopener" href="${waLink("Assalam o Alaikum, mujhe property ki maloomat chahiye.")}">WhatsApp</a>
    </div>
  </div></header>`;
  const burger = document.getElementById("burger"), drawer = document.getElementById("drawer");
  if (burger && drawer) burger.onclick = () => {
    const open = drawer.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.innerHTML = open
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>';
  };
  const footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = `
  <footer class="site"><div class="wrap cols">
    <div><h4>Apna Gharana <span lang="ur" dir="rtl" style="font-weight:600;font-size:13px;color:#c9a86a">اپنا گھرانہ</span></h4>
      <p>Buy · Sell · Invest · Construction<br><span lang="ur" dir="rtl">آپ کے خوابوں کا گھر، ہمارا وعدہ</span></p></div>
    <div><h4>Links</h4>${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="admin.html">Admin</a></div>
    <div><h4>Areas</h4><a href="properties.html?area=New+Metro+City">New Metro City</a><a href="properties.html?area=Grand+City">Grand City</a><a href="properties.html?city=Kharian">Kharian</a><a href="properties.html?city=Sarai+Alamgir">Sarai Alamgir</a></div>
    <div><h4>Contact</h4><a href="tel:+923231541588">📞 0323-1541588</a>
      <a target="_blank" rel="noopener" href="${waLink("Assalam o Alaikum, mujhe property ki maloomat chahiye.")}">💬 WhatsApp</a>
      <a href="mailto:${CFG.email || ""}">✉️ ${esc(CFG.email || "")}</a>
      <p style="margin-top:5px">Main Boulevard, New Metro City, Kharian &amp; Sarai Alamgir</p></div>
  </div><div class="wrap fine">© ${new Date().getFullYear()} Apna Gharana · Trust | Quality | Deal</div></footer>
  <a class="wa-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" href="${waLink("Assalam o Alaikum, mujhe property ki maloomat chahiye.")}"><svg viewBox="0 0 32 32"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg></a>`;
}

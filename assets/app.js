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

// --- data layer: Supabase REST when configured, else sample + local admin edits
async function loadProperties() {
  let list = null;
  if (CFG.supabaseUrl && CFG.supabaseAnonKey) {
    try {
      const r = await fetch(`${CFG.supabaseUrl}/rest/v1/properties?select=*&status=eq.available&order=created_at.desc`,
        { headers: { apikey: CFG.supabaseAnonKey, Authorization: `Bearer ${CFG.supabaseAnonKey}` } });
      if (r.ok) list = await r.json();
    } catch (e) { /* fall through to sample */ }
  }
  if (!list || !list.length) {
    list = [...(window.AG_SAMPLE || [])];
    try {
      const local = JSON.parse(localStorage.getItem("ag_local_properties") || "null");
      if (Array.isArray(local) && local.length) list = local;
    } catch (e) {}
  }
  return list;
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

// shared header/footer injection keeps every page consistent
function chrome(active) {
  const links = [["index.html","Home"],["properties.html","Properties"],["services.html","Services"],["about.html","About"],["contact.html","Contact"]];
  const header = document.getElementById("site-header");
  if (header) header.innerHTML = `
  <div class="topbar"><div class="wrap">
    <span>📍 Main Boulevard, New Metro City, Kharian &amp; Sarai Alamgir</span>
    <span>📞 <a href="tel:+923231541588">0323-1541588</a> · Trust | Quality | Deal</span>
  </div></div>
  <header class="site"><div class="wrap">
    <a class="logo" href="index.html">
      <span class="logo-mark"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 11.5 12 4l9 7.5" stroke="#c9a86a" stroke-width="2.4" stroke-linecap="round"/><path d="M6 10v9h12v-9" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 19v-5h4v5" stroke="#c9a86a" stroke-width="2" stroke-linejoin="round"/></svg></span>
      <span><b>Apna Gharana</b><small>Real Estate &amp; Builders</small></span>
      <span class="urdu" lang="ur" dir="rtl">اپنا گھرانہ</span>
    </a>
    <nav class="main">${links.map(([h, t]) => `<a href="${h}" class="${h === active ? "active" : ""}">${t}</a>`).join("")}</nav>
  </div></header>`;
  const footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = `
  <footer class="site"><div class="wrap">
    <div><h4>Apna Gharana</h4><p style="font-size:14.5px">Real Estate &amp; Builders — Buy, Sell, Invest, Construction.<br><span lang="ur" dir="rtl">آپ کے خوابوں کا گھر، ہمارا وعدہ</span></p></div>
    <div><h4>Quick Links</h4>${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="admin.html">Admin Login</a></div>
    <div><h4>Our Areas</h4><a href="properties.html?area=New+Metro+City">New Metro City</a><a href="properties.html?area=Grand+City">Grand City Kharian</a><a href="properties.html?city=Sarai+Alamgir">Sarai Alamgir</a><a href="properties.html?city=Kharian">Kharian</a></div>
    <div><h4>Contact</h4><a href="tel:+923231541588">📞 0323-1541588</a><a target="_blank" rel="noopener" href="${waLink("Assalam o Alaikum, mujhe property ki maloomat chahiye.")}">💬 WhatsApp</a><a href="mailto:${CFG.email || ""}">✉️ ${esc(CFG.email || "")}</a><p style="font-size:14.5px;margin-top:6px">Main Boulevard, New Metro City,<br>Kharian &amp; Sarai Alamgir</p></div>
  </div><div class="wrap fine">© ${new Date().getFullYear()} Apna Gharana Real Estate &amp; Builders · Trust | Quality | Deal</div></footer>
  <a class="wa-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" href="${waLink("Assalam o Alaikum, mujhe property ki maloomat chahiye.")}"><svg viewBox="0 0 32 32"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg></a>`;
}

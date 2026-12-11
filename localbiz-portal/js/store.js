// Data layer for the prototype. Everything is kept in the browser's localStorage,
// so it works with no server. Later you can swap these functions for Supabase calls.
const LBP = (() => {
  const K = {biz: "lbp_businesses_v1", ev: "lbp_events_v1"};
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rupees = n => "₹" + Number(n).toLocaleString("en-IN");

  function all() {
    const map = new Map(SAMPLE_BUSINESSES.map(b => [b.id, b]));
    read(K.biz, []).forEach(b => map.set(b.id, b));
    return [...map.values()];
  }
  const get = id => all().find(b => b.id === id);
  function save(b) {
    const saved = read(K.biz, []);
    const i = saved.findIndex(x => x.id === b.id);
    if (i >= 0) saved[i] = b; else saved.push(b);
    write(K.biz, saved);
  }

  // Analytics: every view, product click, enquiry and search is recorded as an event.
  function track(type, bizId, extra = {}) {
    const ev = read(K.ev, []);
    ev.push({type, bizId, ...extra, t: Date.now()});
    write(K.ev, ev.slice(-5000));
  }

  // Sample history so the dashboard isn't empty on day one (only for sample shops).
  function rng(seed) { let a = 0; for (const c of seed) a = (a * 31 + c.charCodeAt(0)) | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function sampleEvents(b) {
    if (!SAMPLE_BUSINESSES.some(s => s.id === b.id)) return [];
    const r = rng(b.id), out = [], now = new Date();
    for (let d = 13; d >= 0; d--) {
      const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - d);
      const views = 8 + Math.floor(r() * 25);
      for (let i = 0; i < views; i++) {
        const hour = [8,9,10,11,12,13,17,18,19,20,21][Math.floor(r() * 11)];
        const t = new Date(day); t.setHours(hour, Math.floor(r() * 60));
        out.push({type: "view", bizId: b.id, t: +t});
        if (r() < .45) out.push({type: "click", bizId: b.id, product: b.products[Math.floor(r() * b.products.length)].name, t: +t});
        if (r() < .12) out.push({type: "enquiry", bizId: b.id, t: +t});
      }
    }
    return out;
  }
  const events = bizId => { const b = get(bizId); return b ? sampleEvents(b).concat(read(K.ev, []).filter(e => e.bizId === bizId)) : []; };

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg; t.setAttribute("role", "status");
    document.body.append(t); setTimeout(() => t.remove(), 3200);
  }

  const badge = s => `<span class="badge ${esc(s)}">${s === "verified" ? "✓ Verified" : s === "pending" ? "Verification pending" : "Not verified"}</span>`;
  const tile = b => `<div class="tile" style="background:${CAT_COLOURS[b.category] || "#c2185b"}" aria-hidden="true">${esc(b.name.trim()[0] || "?")}</div>`;

  // Leaflet map helper (uses coloured dots, no image markers)
  function map(el, list, opts = {}) {
    if (!window.L) { el.innerHTML = '<p class="muted" style="padding:16px">Map could not load (needs internet).</p>'; return null; }
    const m = L.map(el, {scrollWheelZoom: false}).setView(opts.center || [12.957, 77.575], opts.zoom || 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom: 19, attribution: "© OpenStreetMap"}).addTo(m);
    const pts = [];
    list.forEach(b => {
      if (b.lat == null || b.lng == null) return;
      const icon = L.divIcon({className: "", html: `<div class="pin" style="background:${CAT_COLOURS[b.category] || "#c2185b"}"></div>`, iconSize: [18, 18]});
      L.marker([b.lat, b.lng], {icon}).addTo(m).bindPopup(`<b>${esc(b.name)}</b><br>${esc(b.category)} · ${esc(b.locality)}<br><a href="business.html#${esc(b.id)}">View profile</a>`);
      pts.push([b.lat, b.lng]);
    });
    if (pts.length > 1 && !opts.center) m.fitBounds(pts, {padding: [30, 30]});
    return m;
  }

  return {all, get, save, track, events, esc, rupees, toast, badge, tile, map};
})();

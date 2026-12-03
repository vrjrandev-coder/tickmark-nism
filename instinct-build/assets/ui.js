/* Tickmark (Instinct build) — shared UI helpers. */
"use strict";
const UI = (() => {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const barCol = p => p >= .75 ? "var(--ok)" : p >= .5 ? "var(--amber)" : "var(--red)";
  const fmtDate = t => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  /* Claude logo: tick in a filled circle */
  const logo = () => `<a class="logo" href="index.html"><span class="mk" style="border-radius:50%"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Tickmark</a>`;

  function header(active) {
    const u = typeof Auth !== "undefined" ? Auth.user() : null;
    const links = [["index.html", "Home", "home"], ["select.html", "Select exams", "select"], ["portal.html", "My exams", "myexams"]];
    const right = u
      ? `<a class="avatar" href="portal.html" title="${esc(u.name)}" style="width:40px;height:40px;border-radius:50%;background:var(--brand-bg);color:var(--brand);display:grid;place-items:center;font-weight:800;text-decoration:none">${esc(u.name.trim()[0].toUpperCase())}</a><button class="btn ghost sm" id="hdLogout">Log out</button>`
      : `<a class="btn ghost sm" href="login.html">Log in</a><a class="btn pri sm" href="login.html">Sign up</a>`;
    return `<header class="hd"><div class="wrap">
      ${logo()}
      <nav class="nav">${links.map(([h, l, k]) => `<a href="${h}" class="${k === active ? "on" : ""}">${l}</a>`).join("")}</nav>
      <span style="display:flex;gap:8px;align-items:center">${right}</span>
    </div></header>`;
  }

  function ring(pct, col, label, sub, size) {
    size = size || 118; const r = 52, c = 2 * Math.PI * r;
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${esc(label)}"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--tint)" stroke-width="12"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c * Math.max(0, Math.min(1, pct))} ${c}" transform="rotate(-90 60 60)"/><text x="60" y="62" text-anchor="middle" font-size="25" font-weight="800" fill="var(--ink)">${esc(label)}</text><text x="60" y="82" text-anchor="middle" font-size="12" fill="var(--ink-2)">${esc(sub)}</text></svg>`;
  }

  function bellSVG(youPct, medianPct) {
    /* normal-ish curve, median and 'you' markers */
    const W = 560, H = 180, pad = 24;
    const norm = x => Math.exp(-x * x / 2);
    let path = "";
    for (let i = 0; i <= 100; i++) { const x = i / 100, gx = (x - .5) * 6; const y = norm(gx) / norm(0); path += (i ? "L" : "M") + (pad + x * (W - 2 * pad)).toFixed(1) + "," + (H - 14 - y * (H - 44)).toFixed(1); }
    const mx = pad + (medianPct / 100) * (W - 2 * pad), yx = pad + (youPct / 100) * (W - 2 * pad);
    return `<svg class="bell" viewBox="0 0 ${W} ${H}" role="img" aria-label="Score distribution. Median ${medianPct}, you ${youPct}.">
      <path d="${path} L${W - pad},${H - 14} L${pad},${H - 14} Z" fill="var(--brand-bg)"/>
      <path d="${path}" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
      <line x1="${mx}" y1="18" x2="${mx}" y2="${H - 14}" stroke="var(--ink-3)" stroke-dasharray="5 4" stroke-width="1.5"/>
      <line x1="${yx}" y1="18" x2="${yx}" y2="${H - 14}" stroke="var(--ink)" stroke-width="2.5"/>
      <text x="${mx}" y="12" text-anchor="middle" font-size="12" fill="var(--ink-2)">Median ${medianPct}</text>
      <text x="${yx}" y="12" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">You ${youPct}</text>
      <text x="${pad}" y="${H - 2}" font-size="11" fill="var(--ink-3)">Lower scores</text>
      <text x="${W - pad}" y="${H - 2}" text-anchor="end" font-size="11" fill="var(--ink-3)">Higher scores</text>
    </svg>`;
  }

  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2400);
  }

  function modal(html) {
    let m = $("#modal");
    if (!m) { m = document.createElement("div"); m.id = "modal"; m.className = "modal"; m.innerHTML = `<div class="card" id="mbody" role="dialog" aria-modal="true"></div>`; document.body.appendChild(m); m.addEventListener("click", e => { if (e.target === m) closeModal(); }); }
    $("#mbody").innerHTML = html; m.classList.add("on");
    const f = $("#mbody .btn.pri, #mbody button"); if (f) setTimeout(() => f.focus(), 30);
    return $("#mbody");
  }
  const closeModal = () => { const m = $("#modal"); if (m) m.classList.remove("on"); };
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  document.addEventListener("click", e => {
    if (e.target && e.target.id === "hdLogout" && typeof Auth !== "undefined") { Auth.signOut(); location.href = "index.html"; }
  });

  /* shared checkout (prototype: no payments) */
  function checkout(plan, period) {
    period = period || "month"; let sel = plan, per = period;
    const draw = () => {
      const mb = modal(`<h3 style="font-size:22px">Get full access</h3><p class="muted small" style="margin-top:6px">One-time payment. No auto-renewal. Past results stay visible after your plan ends.</p>
      <div class="chiprow" style="flex-direction:column;align-items:stretch;gap:8px;margin:14px 0" role="radiogroup" aria-label="Plan">
        ${["mfd", "pms", "both"].map(k => `<button class="pick" role="radio" aria-checked="${k === sel}" data-plan="${k}" style="display:flex;justify-content:space-between;border-radius:14px;padding:12px 14px;${k === sel ? "background:var(--brand);border-color:var(--brand);color:var(--brand-ink)" : ""}"><span>${PLAN_NAME[k]}${k === "both" ? ' <span class="tag t-warn" style="background:var(--amber);color:#fff">Best value</span>' : ""}</span><b>₹${PRICES[k][per]}</b></button>`).join("")}
      </div>
      <div class="toggle" role="group" aria-label="Access period"><button data-per="week" class="${per === "week" ? "on" : ""}">1 week</button><button data-per="month" class="${per === "month" ? "on" : ""}">1 month</button></div>
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:20px;border-top:1px solid var(--line);padding-top:12px;margin-top:14px"><span>Total</span><span>₹${PRICES[sel][per]}</span></div>
      <p class="muted small">${per === "week" ? "7" : "30"} days of access to ${PLAN_NAME[sel]}, starting now.</p>
      <div class="warn-strip">Payments are not connected in this prototype. The button below simulates a purchase for testing.</div>
      <div class="ctas" style="margin-top:14px"><button class="btn pri" id="payGo">Unlock for testing</button><button class="btn" id="mClose">Cancel</button></div>`);
      $$("[data-plan]", mb).forEach(b => b.onclick = () => { sel = b.dataset.plan; draw(); });
      $$("[data-per]", mb).forEach(b => b.onclick = () => { per = b.dataset.per; draw(); });
      $("#mClose", mb).onclick = closeModal;
      $("#payGo", mb).onclick = () => { Engine.grantAccess(sel, per); closeModal(); UI.toast("Unlocked " + PLAN_NAME[sel] + " for testing"); setTimeout(() => location.reload(), 600); };
    };
    draw();
  }

  function footer() {
    return `<footer><div class="wrap">
      <div style="display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span><b>Contact us</b> · <a href="tel:+919899740922">+91 98997 40922</a> · <a href="mailto:vrj.randev@gmail.com">vrj.randev@gmail.com</a></span>
        <span class="small"><a href="index.html#faq">FAQs</a> · <a href="legal.html?p=refund">Refund policy</a> · <a href="legal.html?p=terms">Terms</a> · <a href="legal.html?p=privacy">Privacy</a></span>
      </div>
      <div style="display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between;align-items:center">
        <span>Tickmark · Independent NISM practice tests · Not affiliated with or endorsed by NISM</span>
        <span class="small">Questions are original and written in the style of the real exam. Page references: V-A workbook (Mar 2026), XXI-A workbook (Sep 2026).</span>
      </div></div></footer>`;
  }

  return { $, $$, esc, barCol, fmtDate, fmtTime, header, ring, bellSVG, toast, modal, closeModal, checkout, footer };
})();

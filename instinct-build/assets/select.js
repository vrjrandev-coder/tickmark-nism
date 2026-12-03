/* Tickmark (Instinct build) — Select exams: the two exams, plan status, unlock. */
"use strict";
(() => {
  const { $, $$, esc } = UI;
  document.getElementById("hd").innerHTML = UI.header("select");
  document.getElementById("ft").innerHTML = UI.footer();
  document.title = "Select exams — Tickmark";

  let period = "month";
  const draw = () => {
    $("#app").innerHTML = `<div class="band"><div class="wrap">
      <div class="secthead"><div><h1 style="font-size:clamp(26px,3.4vw,36px);margin:0">Select your exam</h1>
        <p class="muted" style="margin:8px 0 0">Most wealth-management roles need one or both. Certificates are valid for 3 years.</p></div>
        <div class="toggle" role="group" aria-label="Access period"><button data-per="week" class="${period === "week" ? "on" : ""}">1 week</button><button data-per="month" class="${period === "month" ? "on" : ""}">1 month</button></div></div>
      <div class="g2">
        ${["mfd", "pms"].map(ex => { const e = EXAMS[ex], a = Engine.access(ex), n = Engine.bank(ex).length, at = Engine.attempts().filter(x => x.ex === ex); return `
        <div class="card">
          <span class="tag t-brand">${e.code}</span>
          <h3 style="font-size:22px;margin:8px 0 4px">${e.name}</h3>
          <p class="muted small" style="margin:0 0 12px">${e.blurb}</p>
          <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:14px">
            <div class="kpi"><b>100</b><span>questions</span></div><div class="kpi"><b>2 hrs</b><span>duration</span></div><div class="kpi"><b>${e.pass}%</b><span>to pass</span></div><div class="kpi"><b>${e.neg ? "−" + e.neg : "None"}</b><span>negative</span></div>
          </div>
          <p class="small" style="margin:0 0 12px"><b class="num">${n}</b> practice questions live today, growing to 450+ · 6 mocks · custom tests · numerical sets · PDF chapter notes</p>
          <div class="testrow" style="border:0;padding:0"><div class="ti">${a
            ? `<span class="tag t-ok">Unlocked until ${UI.fmtDate(a)}</span>${at.length ? `<div class="meta" style="margin-top:6px">${at.length} test(s) taken</div>` : ""}`
            : `<b>₹${PRICES[ex][period]}</b> <span class="muted small">for ${period === "week" ? "7" : "30"} days</span>`}</div>
          ${a
            ? `<a class="btn pri sm" href="exam.html?exam=${ex}">Open exam hub</a>`
            : `<span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri sm" data-buy="${ex}">Unlock ${e.short} · ₹${PRICES[ex][period]}</button><a class="btn ghost sm" href="exam.html?exam=${ex}">Preview</a></span>`}</div>
        </div>`; }).join("")}
      </div>
      <div class="card" style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap">
        <div><b>Both exams together</b> <span class="tag t-warn" style="background:var(--amber);color:#fff;margin-left:6px">Best value</span>
          <div class="muted small" style="margin-top:4px">₹${PRICES.both[period]} for ${period === "week" ? "7" : "30"} days — save ₹${period === "week" ? 2 * 199 - 249 : 2 * 299 - 499} vs buying separately.</div></div>
        <button class="btn pri" data-buy="both">Unlock both · ₹${PRICES.both[period]}</button>
      </div>
      <p class="tiny muted" style="margin-top:12px">Pay once, no auto-renewal. Past results stay visible after access ends. 50% refund within ${period === "week" ? "24 hours" : "48 hours"} — see the <a href="legal.html?p=refund">refund policy</a>.</p>
    </div></div>`;
    $$("[data-per]").forEach(b => b.onclick = () => { period = b.dataset.per; draw(); });
    $$("[data-buy]").forEach(b => b.onclick = () => UI.checkout(b.dataset.buy, period));
  };
  draw();
})();

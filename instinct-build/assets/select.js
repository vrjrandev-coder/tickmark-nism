/* Tickmark (Instinct build) — Select exams: Claude's "Choose your exam" layout, ported exactly (V6). */
"use strict";
(() => {
  const { $, $$, esc } = UI;
  document.getElementById("hd").innerHTML = UI.header("select");
  document.getElementById("ft").innerHTML = UI.footer();
  document.title = "Choose your exam — Tickmark";

  let period = "month";
  const draw = () => {
    $("#app").innerHTML = `<div class="band"><div class="wrap">
      <div class="secthead"><div><h1 style="font-size:36px;margin:0">Choose your exam</h1>
        <p class="muted" style="margin:8px 0 0">Most wealth-management roles need one or both. Certificates are valid for 3 years.</p></div>
        <div class="toggle" role="group" aria-label="Access period"><button data-per="week" class="${period === "week" ? "on" : ""}">1 week</button><button data-per="month" class="${period === "month" ? "on" : ""}">1 month</button></div></div>
      <div class="g2" style="gap:18px">
        ${["mfd", "pms"].map(ex => { const e = EXAMS[ex], a = Engine.access(ex); return `
        <div class="xcard">
          <span class="tag t-brand">${e.code}</span>
          <h3 style="margin:10px 0 4px;font-size:24px">${e.name}</h3>
          <div class="xstats">
            <div class="xstat"><b style="color:var(--brand)">100</b><span>questions</span></div>
            <div class="xstat"><b>2 hrs</b><span>duration</span></div>
            <div class="xstat"><b>${e.pass}%</b><span>to pass</span></div>
            <div class="xstat"><b>${e.neg ? "−" + e.neg.toFixed(2) : "None"}</b><span>negative marking</span></div>
          </div>
          <p class="muted" style="margin:0 0 16px">3 mini mocks · 3 full mocks · 4 difficulty sets · ${ex === "pms" ? "20" : "10"}-question numericals set · personal revision test · chapter summaries</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            ${a ? `<span class="tag t-ok">Unlocked until ${UI.fmtDate(a)}</span>` : `<b>₹${PRICES[ex][period]}</b> <span class="muted small">for ${period === "week" ? "7" : "30"} days</span>`}
            <a class="btn pri" href="dashboard.html?exam=${ex}">View tests</a>
          </div>
          <div class="xfree">
            <span style="font-size:15px"><b>Not ready to buy?</b> Try the free 20-question test. The Chapter 1 summary is coming soon, free.</span>
            <span style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="btn sm" href="index.html#free">Free test</a>
              <span class="btn sm" style="opacity:.55;pointer-events:none;cursor:default">Chapter 1 PDF · soon</span>
            </span>
          </div>
        </div>`; }).join("")}
      </div>
      <div class="xcard" style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap">
        <div><b>Both exams together</b> <span class="tag" style="background:var(--accent);color:#fff;margin-left:6px">Best value</span>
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

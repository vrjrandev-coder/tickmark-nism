/* Tickmark (Instinct build) — legal pages. Terms/Privacy are labelled blanks for the prototype; Refund carries the agreed policy. */
"use strict";
(() => {
  const { $, esc } = UI;
  document.getElementById("hd").innerHTML = UI.header("");
  document.getElementById("ft").innerHTML = UI.footer();
  const p = new URLSearchParams(location.search).get("p") || "terms";
  const PAGES = {
    terms: ["Terms of use", `<p>These terms are being drafted and will be published here before paid access launches.</p><p class="muted small">Placeholder page — prototype only.</p>`],
    privacy: ["Privacy policy", `<p>This policy is being drafted and will be published here before paid access launches.</p><p class="muted small">Placeholder page — prototype only. In this prototype everything you do is stored only in your own browser; nothing is sent to a server.</p>`],
    refund: ["Refund policy", `<p>Simple and human:</p>
      <ul style="padding-left:20px;line-height:1.9">
        <li><b>7-day plans:</b> 50% refund if you ask within <b>24 hours</b> of purchase.</li>
        <li><b>30-day plans:</b> 50% refund if you ask within <b>48 hours</b> of purchase.</li>
        <li>After those windows, no refund — but nothing auto-renews, ever.</li>
        <li>Your past results stay visible even after access ends.</li>
      </ul>
      <p class="muted small">To ask for a refund, contact us: <a href="tel:+919899740922">+91 98997 40922</a> · <a href="mailto:vrj.randev@gmail.com">vrj.randev@gmail.com</a>.</p>`]
  };
  const [t, body] = PAGES[p] || PAGES.terms;
  document.title = t + " — Tickmark";
  $("#app").innerHTML = `<div class="band"><div class="wrap" style="max-width:760px">
    <h1 style="font-size:clamp(26px,3.4vw,36px)">${t}</h1>
    <div class="card" style="margin-top:16px">${body}</div>
    <p class="small" style="margin-top:14px"><a href="index.html">← Back to home</a></p>
  </div></div>`;
})();

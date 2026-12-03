/* Tickmark (Instinct build) — home page. */
"use strict";
(() => {
  const { $, $$, esc, barCol } = UI;
  document.getElementById("hd").innerHTML = UI.header("home");
  document.getElementById("ft").innerHTML = UI.footer();

  /* ---------- features ---------- */
  const IC = {
    bars: '<path d="M4 20v-6M10 20V9M16 20v-9M22 20V4"/><path d="M2 20h20"/>',
    bookmark: '<path d="M7 3h10v18l-5-3.6L7 21z"/><path d="M7 3h10"/>',
    sliders: '<path d="M3 7h10M19 7h2M3 13h4M13 13h8M3 19h12M21 19h0"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="13" r="2.2"/><circle cx="17" cy="19" r="2.2"/>',
    cycle: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v4h-4"/><circle cx="12" cy="12" r="2.4"/>',
    steps: '<path d="M4 19h4v-4h4v-4h4V7h4"/><path d="M4 19h0"/>',
    doc: '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/><path d="M12 11v6M9.2 14.8 12 17.6l2.8-2.8"/>'
  };
  const ic = k => `<div style="color:var(--brand-icon);margin-bottom:10px"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg></div>`;
  const FEATS = [
    ["bars", "Chapter-by-chapter score", "Every result breaks your score down by chapter and concept, so weak areas are obvious at a glance."],
    ["bookmark", "Workbook pages to revise", "Wrong answers point to the exact pages of the current NISM workbook to read again."],
    ["sliders", "Custom tests", "Pick chapters, difficulty, question count and numerical or theory. The test builds around what you need."],
    ["cycle", "Corrective tests", "After each test, generate a new paper from the concepts you missed — same idea, different scenario and values."],
    ["steps", "Numericals with the method", "Calculation practice with step-by-step walkthroughs and the Excel formula, so you learn the method, not the answer."],
    ["doc", "PDF chapter notes", "Downloadable notes for every chapter: the concepts and rules that actually get tested."]
  ];
  $("#features").innerHTML = FEATS.map(([k, h, p]) => `<div class="feat card" style="border-radius:var(--r-lg)">${ic(k)}<h3>${h}</h3><p class="muted" style="margin:6px 0 0">${p}</p></div>`).join("");

  /* ---------- pricing ---------- */
  let period = "month";
  const bullets = {
    mfd: [`${Engine.bank("mfd").length} V-A questions live today, growing to 450+*`, "6 mocks (3 mini, 3 full)", "Custom tests by chapter & difficulty", "Numericals with step-by-step methods", "Corrective tests on weak concepts", "PDF notes for all 12 chapters", "Workbook pages for every wrong answer"],
    pms: [`${Engine.bank("pms").length} XXI-A questions live today, growing to 450+*`, "6 mocks (3 mini, 3 full)", "Custom tests by chapter & difficulty", "Numericals with step-by-step methods", "Corrective tests on weak concepts", "PDF notes for all 12 chapters", "Workbook pages for every wrong answer"],
    both: ["Everything in V-A and XXI-A", "12 mocks across both exams", "All custom and numerical sets", "Corrective tests for both exams", "One payment, both certificates"]
  };
  function drawPricing() {
    const save = period === "week" ? 2 * 199 - 249 : 2 * 299 - 499;
    $("#priceCards").innerHTML = ["mfd", "pms", "both"].map(k => `
      <div class="card price ${k === "both" ? "best" : ""}">${k === "both" ? '<span class="ribbon">Best value</span>' : ""}
        <h3>${PLAN_NAME[k]}</h3><div class="muted small">${k === "both" ? "V-A and XXI-A together" : EXAMS[k].name}</div>
        <div class="amt">₹${PRICES[k][period]}</div><div class="per">for ${period === "week" ? "7 days" : "30 days"} · about ₹${Math.round(PRICES[k][period] / (period === "week" ? 7 : 30))} a day</div>
        <div class="small" style="min-height:20px;color:var(--amber);font-weight:700">${k === "both" ? "You save ₹" + save + " vs buying separately" : ""}</div>
        <ul>${bullets[k].map(b => `<li>${b}</li>`).join("")}</ul>
        <button class="btn ${k === "both" ? "pri" : ""}" data-buy="${k}">Get ${k === "both" ? "both exams" : EXAMS[k].short} · ₹${PRICES[k][period]}</button>
      </div>`).join("") +
      `<p class="tiny muted" style="grid-column:1/-1;margin:6px 0 0">* The full 450+ question bank per exam is live, and every exam page shows the exact live count — we never advertise questions that don't exist yet. The bank keeps growing with new practice and revision questions.</p>
      <p class="tiny muted" style="grid-column:1/-1;margin:2px 0 0"><b>Refund:</b> 50% back within 24 hours on a 7-day plan or 48 hours on a 30-day plan. After access ends, your past results stay saved and visible.</p>`;
    $$("#priceCards [data-buy]").forEach(b => b.onclick = () => UI.checkout(b.dataset.buy, period));
  }
  $$("[data-period]").forEach(b => b.onclick = () => { period = b.dataset.period; $$("[data-period]").forEach(x => x.classList.toggle("on", x === b)); drawPricing(); });
  drawPricing();

  /* ---------- FAQ ---------- */
  $("#faq").innerHTML = [
    ["Is this the official NISM exam?", "No. Tickmark is an independent practice platform and is not affiliated with NISM. Questions are original and written in the style of the real exam."],
    ["How long does access last, and what happens when it ends?", "Plans run 7 or 30 days from the moment you pay. When access ends you keep your account, your past results and your progress — only starting new premium tests pauses until you renew. Nothing auto-renews."],
    ["Can I use my account on my phone and my laptop?", "Yes — log in with your email and your tests, results and plan follow you. (In this prototype the login is a demo; real cross-device sync ships with the backend.)"],
    ["How many questions do I get?", `450+ original questions per exam are live right now — ${Engine.bank("mfd").length} V-A and ${Engine.bank("pms").length} XXI-A — including numerical sets with step-by-step methods and pools for custom and corrective tests. Every exam page shows the exact live count. We never advertise questions that don't exist.`],
    ["Is GST included? What is the refund policy?", "50% refund within 24 hours on a 7-day plan or 48 hours on a 30-day plan — see the <a href=\"legal.html?p=refund\">refund policy</a>. Tax details will be shown at checkout at launch."],
    ["Do I get downloadable notes?", "Yes. Each exam hub has PDF notes for all 12 chapters — the key concepts and rules that get tested, with the workbook pages behind them. Results also link the exact PDF for every weak chapter."],
    ["Will I see the right answer after each question?", "Not during a mock — just like the real exam. After you submit you get your score, chapter breakdown, workbook pages to revise, and a full explanation for every question. Practice modes do give instant feedback."],
    ["Does my access renew automatically?", "No. You pay once for 7 or 30 days. Nothing renews unless you buy again, and your past results stay visible after access ends."],
    ["Which workbook versions do the page references use?", `${EXAMS.mfd.wb}, and ${EXAMS.pms.wb}. If NISM publishes a new edition we re-verify every reference before updating.`],
    ["How does the corrective test work?", "We tag every question with the concept it tests. After a test we find the concepts you got wrong or skipped, then build a new paper from different questions on those same concepts — new scenarios and values, so memorising the old answer does not help."],
    ["When will I see my percentile?", "Once at least 30 students have taken the same test. We never show made-up comparisons — before that you see a clearly labelled preview so you know what is coming."]
  ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

  /* ---------- hero: the full free 20-question test, taken inline ---------- */
  const SW = $("#swidget");
  const sw = { step: "pick", ex: null, qs: [], qi: 0, ans: [], end: 0, timer: null, saved: false };
  const stopTimer = () => { if (sw.timer) { clearInterval(sw.timer); sw.timer = null; } };
  const lastFree = ex => { const a = Engine.attempts().filter(x => x.ex === ex && x.kind === "free"); return a.length ? a[a.length - 1] : null; };

  function swStart(ex) {
    sw.ex = ex;
    sw.qs = Engine.freePick(ex).map(Engine.shuffleOpts);
    sw.ans = Array(sw.qs.length).fill(null);
    sw.qi = 0; sw.end = Date.now() + 24 * 6e4; sw.step = "q"; sw.saved = false;
    stopTimer();
    sw.timer = setInterval(() => {
      const t = $("#swClock");
      if (t) t.textContent = UI.fmtTime(Math.max(0, Math.round((sw.end - Date.now()) / 1e3)));
      if (Date.now() >= sw.end) finish();
    }, 1000);
    drawSW();
  }

  function finish() {
    if (sw.step === "done") return;
    stopTimer(); sw.step = "done";
    if (!sw.saved) {
      sw.saved = true;
      const T = { v: 1, cfg: { ex: sw.ex, kind: "free" }, title: "Free practice test", ex: sw.ex, qs: sw.qs, ans: sw.ans, mark: [], seen: [], times: [], cur: 0, end: sw.end, minutes: 24, start: sw.end - 24 * 6e4, pausedAt: null };
      sw.R = Engine.saveAttempt(Engine.score(T));
    }
    drawSW();
  }

  const dots = () => `<div class="sw-steps">${sw.qs.map((q, i) => `<i class="${i === sw.qi ? "cur" : ""} ${sw.ans[i] !== null && sw.ans[i] !== undefined ? "done" : ""}" style="width:7px;height:7px"></i>`).join("")}</div>`;

  function drawSW() {
    if (sw.step === "pick") {
      SW.innerHTML = `<div class="sw-head"><b style="font-size:15px">The free 20-question test</b></div>
        <p class="muted" style="margin:0 0 14px">Every chapter, easy to very hard, 24 minutes, real exam scoring. Answer right here — full result and chapter breakdown at the end.</p>
        <div class="g2">${["mfd", "pms"].map(ex => { const h = lastFree(ex); return `<button class="btn" style="min-height:64px;flex-direction:column;align-items:flex-start;border-radius:var(--r-md)" data-sw="${ex}"><b>${EXAMS[ex].code}</b><span class="small muted">${EXAMS[ex].name}</span><span class="tiny muted">${EXAMS[ex].neg ? "−0.10 per wrong answer, as in the exam" : "No negative marking, as in the exam"}${h ? ` · Last: ${h.net}/${h.total}` : ""}</span></button>`; }).join("")}</div>
        <div class="sw-foot"><span class="tiny muted">No sign-up · nothing leaves your browser</span></div>`;
      $$("[data-sw]", SW).forEach(b => b.onclick = () => swStart(b.dataset.sw));
      return;
    }
    if (sw.step === "q") {
      const q = sw.qs[sw.qi], sel = sw.ans[sw.qi];
      SW.innerHTML = `<div class="sw-head"><span class="qmeta" style="margin:0">Question <b>${sw.qi + 1}</b> of ${sw.qs.length}</span><span class="qmeta" style="margin:0"><b id="swClock">${UI.fmtTime(Math.max(0, Math.round((sw.end - Date.now()) / 1e3)))}</b> left</span></div>
        ${dots()}
        <div class="qtext" style="font-size:16px;margin-top:10px">${q.q.split("\n").map(l => `<p>${esc(l)}</p>`).join("")}</div>
        ${q.o.map((o, k) => `<button class="sw-opt ${sel === k ? "sel" : ""}" data-k="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}
        <div class="sw-foot"><button class="btn ghost sm" id="swSkip">${sw.qi === sw.qs.length - 1 ? "" : "Skip"}</button>
        <button class="btn pri sm" id="swNext" ${sel === null || sel === undefined ? "disabled" : ""}>${sw.qi === sw.qs.length - 1 ? "Finish & see my result" : "Next"}</button></div>`;
      $$(".sw-opt", SW).forEach(b => b.onclick = () => { const k = +b.dataset.k; sw.ans[sw.qi] = sw.ans[sw.qi] === k ? null : k; drawSW(); });
      $("#swNext").onclick = () => { if (sw.qi < sw.qs.length - 1) { sw.qi++; drawSW(); } else finish(); };
      const sk = $("#swSkip"); if (sk && sk.textContent) sk.onclick = () => { sw.qi++; drawSW(); };
      return;
    }
    /* done */
    const R = sw.R, e = EXAMS[sw.ex], n = R.qs.length;
    const byCh = R.chs;
    const wrong = sw.qs.filter((q, i) => sw.ans[i] !== q.a);
    sw.view = sw.view || "ch";
    const views = [["ch", "Chapters"], ["rev", "Revise"], ["next", "Next steps"]];
    const chView = Object.keys(byCh).sort((a, b) => a - b).map(ch => { const x = byCh[ch], p = x.t ? x.c / x.t : 0; return `<div style="display:grid;grid-template-columns:10.5em minmax(0,1fr) 3em;gap:10px;align-items:center;font-size:13.5px;margin:6px 0"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(CHAPTERS[sw.ex][ch])}</span><div class="bar"><i style="width:${p * 100}%;background:${barCol(p)}"></i></div><b style="text-align:right">${x.c}/${x.t}</b></div>`; }).join("");
    const revView = wrong.length ? wrong.slice(0, 5).map(q => `<div style="border-left:3px solid var(--amber);padding:5px 12px;margin-bottom:8px"><b style="font-size:14px">${esc(CONCEPTS[q.c])}</b><div class="small muted">${esc(CHAPTERS[sw.ex][q.ch])} · workbook ${esc(q.pg)} · <a href="assets/notes/${sw.ex}-ch${q.ch}.pdf" download>PDF notes ↓</a></div></div>`).join("") : `<p class="small" style="margin:4px 0">Nothing missed — try the full mocks for a real challenge.</p>`;
    const nextView = `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn ghost sm" id="swRetake">Retake the test</button>
      ${Engine.access(sw.ex) ? `<a class="btn pri sm" href="exam.html?exam=${sw.ex}">Open the ${e.short} exam hub <span class="arr">→</span></a>` : `<button class="btn pri sm" id="swUnlock">Unlock ${e.short} from ₹199 <span class="arr">→</span></button>`}</div>
      <p class="muted small" style="margin:10px 0 0">${Engine.access(sw.ex) ? "Full mocks, custom tests and the numericals gym are in your exam hub." : "Full mocks, custom tests, numericals gym and chapter notes for every chapter."}</p>`;
    SW.innerHTML = `<div class="sw-head"><b style="font-size:15px">Your free-test result</b><span class="tag ${R.pass ? "t-ok" : "t-warn"}">${R.pass ? "At pass mark" : "Below pass mark"}</span></div>
      <div style="display:flex;gap:18px;align-items:center;margin:8px 0 4px">${UI.ring(Math.max(0, R.net) / n, R.pass ? "var(--ok)" : "var(--red)", R.net + " / " + n, R.pct + "%")}
        <div><h3 style="margin:0">${R.pass ? "You would pass today." : "Not yet — and now you know why."}</h3>
        <p class="muted small" style="margin:6px 0 0">${R.c} correct, ${R.w} wrong, ${R.sk} skipped${e.neg ? ` · ${R.c} − ${R.neg} negative marking = <b class="num">${R.net}</b>` : ""} · pass mark ${e.pass}%</p></div></div>
      <div id="swPanel" style="min-height:120px;margin-top:10px">${sw.view === "ch" ? chView : sw.view === "rev" ? revView : nextView}</div>
      <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:10px">${views.map(([k, lbl]) => `<button class="btn ${sw.view === k ? "pri" : "ghost"} sm" data-v="${k}" style="padding:5px 10px;font-size:12px">${lbl}</button>`).join("")}</div>`;
    $$("[data-v]", SW).forEach(b => b.onclick = () => { sw.view = b.dataset.v; drawSW(); });
    const rt = $("#swRetake"); if (rt) rt.onclick = () => { sw.step = "pick"; drawSW(); };
    const un = $("#swUnlock"); if (un) un.onclick = () => UI.checkout(sw.ex, "month");
  }
  drawSW();
})();

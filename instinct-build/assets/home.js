/* Tickmark (Instinct build) — home page. */
"use strict";
(() => {
  const { $, $$, esc, barCol } = UI;
  document.getElementById("hd").innerHTML = UI.header("home");
  document.getElementById("ft").innerHTML = UI.footer();

  /* ---------- features ---------- */
  const FEATS = [
    ["Chapter-by-chapter score", "Every result breaks your score down by chapter and concept, so weak areas are obvious at a glance."],
    ["Workbook pages to revise", "Wrong answers point to the exact pages of the current NISM workbook to read again."],
    ["Custom tests", "Pick chapters, difficulty, question count and numerical or theory. The test builds around what you need."],
    ["Corrective tests", "After each test, generate a new paper from the concepts you missed — same idea, different scenario and values."],
    ["Numericals with the method", "Calculation practice with step-by-step walkthroughs and the Excel formula, so you learn the method, not the answer."],
    ["Where you rank", "A percentile against everyone who has taken the same test — shown honestly, only once enough people have taken it."]
  ];
  $("#features").innerHTML = FEATS.map(([h, p]) => `<div class="feat card" style="border-radius:var(--r-lg)"><h3>${h}</h3><p class="muted" style="margin:6px 0 0">${p}</p></div>`).join("");

  /* ---------- exam cards ---------- */
  const lastScore = key => { const a = Engine.attempts().filter(x => (x.ex + ":" + x.kind) === key); return a.length ? a[a.length - 1] : null; };
  $("#examCards").innerHTML = ["mfd", "pms"].map(ex => { const e = EXAMS[ex], a = Engine.access(ex), r = Engine.readiness(ex); return `
    <div class="card">
      <span class="tag t-brand">${e.code}</span>
      <h3 style="font-size:22px;margin:8px 0 4px">${e.name}</h3>
      <p class="muted small" style="margin:0 0 12px">${e.blurb}</p>
      <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:14px">
        <div class="kpi"><b>100</b><span>questions</span></div><div class="kpi"><b>2 hrs</b><span>duration</span></div><div class="kpi"><b>${e.pass}%</b><span>to pass</span></div><div class="kpi"><b>${e.neg ? "−" + e.neg : "None"}</b><span>negative</span></div>
      </div>
      <div class="testrow" style="border:0;padding:0"><div class="ti">${a ? `<span class="tag t-ok">Unlocked until ${UI.fmtDate(a)}</span>` : `<b>From ₹199 a week</b>`}${r !== null ? `<div class="meta" style="margin-top:6px">Exam readiness: <b>${r}%</b> across ${Engine.attempts().filter(x => x.ex === ex).length} test(s)</div>` : ""}</div>
      <a class="btn pri sm" href="exam.html?exam=${ex}">Open exam hub</a></div>
    </div>`; }).join("");

  /* ---------- free test cards ---------- */
  $("#freeCards").innerHTML = ["mfd", "pms"].map(ex => { const e = EXAMS[ex], h = lastScore(ex + ":free"); return `
    <div class="card"><span class="tag t-brand">${e.code}</span><h3 style="margin:8px 0 4px">${e.name}</h3>
    <p class="muted">20 questions · 24 minutes · ${e.neg ? "−0.10 per wrong answer, as in the exam" : "no negative marking, as in the exam"}</p>
    ${h ? `<p class="small">Last attempt: <b>${h.net} / ${h.total} (${h.pct}%)</b></p>` : ""}
    <button class="btn pri" data-free="${ex}">Start the free ${e.short} test</button></div>`; }).join("");
  $$("#freeCards [data-free]").forEach(b => b.onclick = () => startFree(b.dataset.free));

  function startFree(ex) {
    const T = Engine.buildTest({ ex, kind: "free", title: "Free practice test", ids: FREE[ex], minutes: 24 });
    Engine.saveActive(T); location.href = "test.html";
  }

  /* ---------- pricing ---------- */
  let period = "month";
  const bullets = {
    mfd: [`${Engine.bank("mfd").length} V-A questions live today, growing to 450+*`, "6 mocks (3 mini, 3 full)", "Custom tests by chapter & difficulty", "Numericals with step-by-step methods", "Corrective tests on weak concepts", "Workbook pages for every wrong answer", "Where you rank vs other students"],
    pms: [`${Engine.bank("pms").length} XXI-A questions live today, growing to 450+*`, "6 mocks (3 mini, 3 full)", "Custom tests by chapter & difficulty", "Numericals with step-by-step methods", "Corrective tests on weak concepts", "Workbook pages for every wrong answer", "Where you rank vs other students"],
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
      `<p class="tiny muted" style="grid-column:1/-1;margin:6px 0 0">* Question production is ongoing: the full bank ships at 450+ questions per exam (600+ including custom-test and revision pools). The live count is always shown here and on each exam page — we never advertise questions that don't exist yet.</p>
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
    ["How many questions do I get?", `The full bank ships at 450+ questions per exam — over 600 including the custom-test and revision pools and the numerical sets. Question production is ongoing right now: ${Engine.bank("mfd").length} V-A and ${Engine.bank("pms").length} XXI-A questions are live today, and every exam page shows the exact number. We never advertise questions that don't exist.`],
    ["Is GST included? What is the refund policy?", "50% refund within 24 hours on a 7-day plan or 48 hours on a 30-day plan — see the <a href=\"legal.html?p=refund\">refund policy</a>. Tax details will be shown at checkout at launch."],
    ["Do I get downloadable notes?", "Every wrong answer points to the exact workbook pages to revise (V-A March 2026, XXI-A September 2026 editions). Standalone PDF chapter summaries are planned; for now the page references do that job."],
    ["Will I see the right answer after each question?", "Not during a mock — just like the real exam. After you submit you get your score, chapter breakdown, workbook pages to revise, and a full explanation for every question. Practice modes do give instant feedback."],
    ["Does my access renew automatically?", "No. You pay once for 7 or 30 days. Nothing renews unless you buy again, and your past results stay visible after access ends."],
    ["Which workbook versions do the page references use?", `${EXAMS.mfd.wb}, and ${EXAMS.pms.wb}. If NISM publishes a new edition we re-verify every reference before updating.`],
    ["How does the corrective test work?", "We tag every question with the concept it tests. After a test we find the concepts you got wrong or skipped, then build a new paper from different questions on those same concepts — new scenarios and values, so memorising the old answer does not help."],
    ["When will I see my percentile?", "Once at least 30 students have taken the same test. We never show made-up comparisons — before that you see a clearly labelled preview so you know what is coming."]
  ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

  /* ---------- sample widget: 3-question taste with the full loop ---------- */
  const SW = $("#swidget");
  const sw = { step: "pick", ex: null, qs: [], qi: 0, ans: [] };
  const swStart = ex => {
    sw.ex = ex;
    const pool = Engine.rnd(FREE[ex].map(Engine.byId)).slice(0, 3);
    sw.qs = pool.map(Engine.shuffleOpts); sw.qi = 0; sw.ans = []; sw.step = "q"; drawSW();
  };
  function drawSW() {
    const steps = ["Questions", "Score", "Chapters", "Revise"];
    const stepIdx = sw.step === "pick" || sw.step === "q" ? 0 : sw.step === "r1" ? 1 : sw.step === "r2" ? 2 : 3;
    const head = `<div class="sw-head"><b style="font-size:15px">Try it now</b><div class="sw-steps">${steps.map((s, i) => `<i class="${i <= stepIdx ? "done" : ""}" title="${s}"></i>`).join("")}</div></div>`;
    if (sw.step === "pick") {
      SW.innerHTML = head + `<p class="muted" style="margin:0 0 14px">Three real questions from the bank, right here. See exactly what a result looks like.</p>
        <div class="g2">${["mfd", "pms"].map(ex => `<button class="btn" style="min-height:64px;flex-direction:column;align-items:flex-start;border-radius:var(--r-md)" data-sw="${ex}"><b>${EXAMS[ex].code}</b><span class="small muted">${EXAMS[ex].name}</span></button>`).join("")}</div>
        <div class="sw-foot"><span class="tiny muted">No sign-up · instant feedback</span></div>`;
      $$("[data-sw]", SW).forEach(b => b.onclick = () => swStart(b.dataset.sw));
      return;
    }
    if (sw.step === "q") {
      const q = sw.qs[sw.qi], sel = sw.ans[sw.qi];
      SW.innerHTML = head + `
        <div class="qmeta"><span>Question <b>${sw.qi + 1}</b> of ${sw.qs.length}</span><span class="tag t-neutral">${esc(CHAPTERS[sw.ex][q.ch])}</span></div>
        <div class="qtext" style="font-size:16.5px">${q.q.split("\n").map(l => `<p>${esc(l)}</p>`).join("")}</div>
        ${q.o.map((o, k) => `<button class="sw-opt ${sel === k ? "sel" : ""}" data-k="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}
        <div class="sw-foot"><span class="tiny muted">${sel !== undefined && sel !== null ? "Tap again to clear" : "Pick an answer"}</span>
        <button class="btn pri sm" id="swNext" ${sel === undefined || sel === null ? "disabled" : ""}>${sw.qi === sw.qs.length - 1 ? "See my result" : "Next"}</button></div>`;
      $$(".sw-opt", SW).forEach(b => b.onclick = () => { const k = +b.dataset.k; sw.ans[sw.qi] = sw.ans[sw.qi] === k ? null : k; drawSW(); });
      $("#swNext").onclick = () => { if (sw.qi < sw.qs.length - 1) { sw.qi++; drawSW(); } else { sw.step = "r1"; drawSW(); } };
      return;
    }
    const n = sw.qs.length, c = sw.qs.filter((q, i) => sw.ans[i] === q.a).length;
    const pct = Math.round(c / n * 100);
    if (sw.step === "r1") {
      SW.innerHTML = head + `<div style="display:flex;gap:18px;align-items:center">${UI.ring(c / n, c / n >= .6 ? "var(--ok)" : "var(--red)", c + " / " + n, pct + "%")}<div><h3>${c === n ? "Full marks." : c / n >= .6 ? "Solid start." : "Good — now you know."}</h3><p class="muted" style="margin:6px 0 0">On a real mock you would see this only after submitting all 100 questions, with negative marking applied.</p></div></div>
        <div class="sw-foot"><span class="tiny muted">1 of 3 · Score</span><button class="btn pri sm" id="swN">Chapter breakdown <span class="arr">→</span></button></div>`;
      $("#swN").onclick = () => { sw.step = "r2"; drawSW(); };
      return;
    }
    if (sw.step === "r2") {
      const byCh = {};
      sw.qs.forEach((q, i) => { (byCh[q.ch] = byCh[q.ch] || { t: 0, c: 0 }).t++; if (sw.ans[i] === q.a) byCh[q.ch].c++; });
      SW.innerHTML = head + `<h3 style="margin-bottom:12px">Chapter by chapter</h3>
        ${Object.keys(byCh).map(ch => { const x = byCh[ch], p = x.c / x.t; return `<div style="display:grid;grid-template-columns:11em minmax(0,1fr) 3em;gap:10px;align-items:center;font-size:14px;margin:7px 0"><span>${esc(CHAPTERS[sw.ex][ch])}</span><div class="bar"><i style="width:${p * 100}%;background:${barCol(p)}"></i></div><b style="text-align:right">${x.c}/${x.t}</b></div>`; }).join("")}
        <p class="tiny muted" style="margin-top:8px">Full mocks track 12 chapters and remember them across every test you take.</p>
        <div class="sw-foot"><span class="tiny muted">2 of 3 · Chapters</span><button class="btn pri sm" id="swN">What to revise <span class="arr">→</span></button></div>`;
      $("#swN").onclick = () => { sw.step = "r3"; drawSW(); };
      return;
    }
    const wrong = sw.qs.filter((q, i) => sw.ans[i] !== q.a);
    SW.innerHTML = head + `<h3 style="margin-bottom:12px">What to revise</h3>
      ${wrong.length ? wrong.map(q => `<div style="border-left:3px solid var(--amber);padding:6px 12px;margin-bottom:10px"><b style="font-size:14.5px">${esc(CONCEPTS[q.c])}</b><div class="small muted">${esc(CHAPTERS[sw.ex][q.ch])} · workbook ${esc(q.pg)}</div></div>`).join("") : `<p class="muted">Nothing wrong — try the full free test for a real challenge.</p>`}
      <div class="sw-foot"><span class="tiny muted">3 of 3 · Revise</span><button class="btn pri sm" id="swFree">Full free 20-question test <span class="arr">→</span></button></div>`;
    $("#swFree").onclick = () => startFree(sw.ex);
  }
  drawSW();
})();

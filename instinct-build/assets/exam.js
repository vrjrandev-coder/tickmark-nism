/* Tickmark (Instinct build) — exam hub: mocks, custom builder, numericals, corrective, readiness. */
"use strict";
(() => {
  const { $, $$, esc, barCol } = UI;
  const params = new URLSearchParams(location.search);
  const ex = params.get("exam") === "pms" ? "pms" : "mfd";
  const e = EXAMS[ex];
  document.getElementById("hd").innerHTML = UI.header("select");
  document.getElementById("ft").innerHTML = UI.footer();
  document.title = `${e.code} ${e.name} — Tickmark`;

  const A = Engine.access(ex);
  const attempts = Engine.attempts().filter(a => a.ex === ex);
  const lastFor = kind => { const l = attempts.filter(a => a.kind === kind); return l.length ? l[l.length - 1] : null; };
  const active = Engine.loadActive();
  const resume = active && active.ex === ex && !(active.cfg && active.cfg.kind === "free") ? active : null;
  const bankN = Engine.bank(ex).length;
  const chm = Engine.chapterMastery(ex);
  const ready = Engine.readiness(ex);

  function start(cfg) {
    if (!A && cfg.kind !== "free") { UI.checkout(ex, "month"); return; }
    const T = Engine.buildTest(cfg);
    if (!T.qs.length) { UI.toast("No questions match that combination yet — widen the filters."); return; }
    Engine.saveActive(T); location.href = "test.html";
  }

  /* ---------- custom builder state ---------- */
  const preCh = +(params.get("ch") || 0);
  const cb = { chapters: preCh >= 1 && preCh <= 12 ? [preCh] : [], diffs: [], types: "all", count: 25, minutes: 0 };
  const poolSize = () => {
    let p = Engine.bank(ex);
    if (cb.chapters.length) p = p.filter(q => cb.chapters.includes(q.ch));
    if (cb.diffs.length) p = p.filter(q => cb.diffs.includes(q.d));
    if (cb.types === "num") p = p.filter(q => q.n);
    if (cb.types === "theory") p = p.filter(q => !q.n);
    return p.length;
  };

  function customHTML() {
    const n = poolSize();
    return `<div class="card">
      <h3 style="margin-bottom:4px">Build a custom test</h3>
      <p class="muted small" style="margin:0 0 16px">Choose exactly what you need. Nothing is mandatory — blank means everything.</p>
      <div class="field"><label>Chapters</label><div class="chiprow" id="cbCh">
        ${Object.keys(CHAPTERS[ex]).map(ch => `<button class="pick" aria-pressed="${cb.chapters.includes(+ch)}" data-ch="${ch}">${ch}. ${esc(CHAPTERS[ex][ch])}</button>`).join("")}</div></div>
      <div class="field"><label>Difficulty</label><div class="chiprow" id="cbD">
        ${[1, 2, 3, 4].map(d => `<button class="pick" aria-pressed="${cb.diffs.includes(d)}" data-d="${d}">${DIFF[d]}</button>`).join("")}</div></div>
      <div class="field"><label>Question type</label><div class="chiprow" id="cbT">
        ${[["all", "Mixed"], ["theory", "Theory only"], ["num", "Numericals only"]].map(([k, l]) => `<button class="pick" aria-pressed="${cb.types === k}" data-t="${k}">${l}</button>`).join("")}</div></div>
      <div class="field"><label>Questions: <output id="cbCountO">${Math.min(cb.count, n)}</output> <span class="muted small" id="cbAvail">(${n} available with these filters)</span></label>
        <input type="range" id="cbCount" min="5" max="${Math.max(5, n)}" step="5" value="${Math.min(cb.count, Math.max(5, n))}"></div>
      <div class="field"><label>Time per question</label><div class="chiprow" id="cbPace">
        ${[["60", "Fast · 60s"], ["72", "Exam pace · 72s"], ["90", "Relaxed · 90s"]].map(([v, l]) => `<button class="pick" aria-pressed="${v === "72"}" data-pace="${v}">${l}</button>`).join("")}</div></div>
      <div class="testrow" style="border:0;padding-top:8px"><div class="ti"><b id="cbSummary"></b><div class="meta" id="cbSummary2"></div></div>
      <button class="btn pri" id="cbGo" ${A ? "" : "disabled"}>${A ? "Start custom test" : "Unlock to build custom tests"}</button></div>
      ${A ? "" : `<p class="small muted" style="margin:10px 0 0"><a href="#unlock" data-unlock>Unlock ${e.short}</a> from ₹199 a week, or try the <a href="index.html#free">free 20-question test</a>.</p>`}
    </div>`;
  }
  function bindCustom() {
    let pace = 72;
    const sum = () => {
      const n = poolSize(), cnt = Math.min(+$("#cbCount").value, n);
      $("#cbCountO").textContent = cnt;
      $("#cbAvail").textContent = `(${n} available with these filters)`;
      $("#cbSummary").textContent = `${cnt} questions · ${Math.max(5, Math.ceil(cnt * pace / 60))} minutes`;
      $("#cbSummary2").textContent = [
        cb.chapters.length ? cb.chapters.length + " chapter(s)" : "all 12 chapters",
        cb.diffs.length ? cb.diffs.map(d => DIFF[d].toLowerCase()).join(", ") : "all difficulties",
        cb.types === "all" ? "mixed theory + numericals" : cb.types === "num" ? "numericals only" : "theory only"
      ].join(" · ");
      if (n < 5) $("#cbSummary2").textContent = "Only " + n + " questions match — widen the filters.";
    };
    $$("#cbCh .pick").forEach(b => b.onclick = () => { const c = +b.dataset.ch; cb.chapters = cb.chapters.includes(c) ? cb.chapters.filter(x => x !== c) : [...cb.chapters, c]; b.setAttribute("aria-pressed", cb.chapters.includes(c)); sum(); });
    $$("#cbD .pick").forEach(b => b.onclick = () => { const d = +b.dataset.d; cb.diffs = cb.diffs.includes(d) ? cb.diffs.filter(x => x !== d) : [...cb.diffs, d]; b.setAttribute("aria-pressed", cb.diffs.includes(d)); sum(); });
    $$("#cbT .pick").forEach(b => b.onclick = () => { cb.types = b.dataset.t; $$("#cbT .pick").forEach(x => x.setAttribute("aria-pressed", x === b)); sum(); });
    $$("#cbPace .pick").forEach(b => b.onclick = () => { pace = +b.dataset.pace; $$("#cbPace .pick").forEach(x => x.setAttribute("aria-pressed", x === b)); sum(); });
    $("#cbCount").oninput = sum;
    const u = $("[data-unlock]"); if (u) u.onclick = ev => { ev.preventDefault(); UI.checkout(ex, "month"); };
    if (A) $("#cbGo").onclick = () => {
      const n = poolSize(); if (n < 5) { UI.toast("Too few questions match — widen the filters."); return; }
      const cnt = Math.min(+$("#cbCount").value, n);
      start({ ex, kind: "custom", title: "Custom test", chapters: cb.chapters, diffs: cb.diffs, types: cb.types, count: cnt, minutes: Math.max(5, Math.ceil(cnt * pace / 60)) });
    };
    sum();
  }

  /* ---------- corrective ---------- */
  function correctiveHTML() {
    const last = attempts.length ? attempts[attempts.length - 1] : null;
    if (!last) return `<div class="card"><h3>Your corrective test</h3><p class="muted">Take any test first. We will then build a new paper from the concepts you missed — different questions, same ideas.</p></div>`;
    const weak = Object.keys(last.cs || {}).filter(c => last.cs[c].c < last.cs[c].t);
    const pool = weak.length ? Engine.bank(ex).filter(q => weak.includes(q.c) && !(last.qids || []).some((id, i) => id === q.id && last.ans[i] === (last.correct || [])[i])).length : 0;
    return `<div class="card">
      <div class="testrow" style="border:0;padding:0"><div class="ti">
        <h3>Your corrective test</h3>
        <p class="muted small" style="margin:4px 0 0">${weak.length ? `From your last test (${esc(last.title)}): <b>${weak.length} concept(s)</b> you missed — ${weak.slice(0, 4).map(c => esc(CONCEPTS[c] || c)).join(", ")}${weak.length > 4 ? "…" : ""}` : "Your last test had no wrong or skipped concepts. Take another mock to find new gaps."}</p>
        ${weak.length ? `<div class="meta" style="margin-top:4px">${pool} fresh question(s) available on these concepts — variations, not repeats. In the full bank this is where the corrective engine shines.</div>` : ""}
      </div>
      <button class="btn pri" id="corrGo" ${weak.length && pool ? "" : "disabled"}>Build my corrective test</button></div>
    </div>`;
  }

  /* ---------- page ---------- */
  $("#app").innerHTML = `
    <a class="backlink" href="index.html">← Home</a>
    <div style="display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;align-items:start;margin:14px 0 26px">
      <div>
        <span class="tag t-brand">${e.code}</span>
        <h1 style="font-size:clamp(28px,3.6vw,42px);margin:10px 0 8px">${e.name}</h1>
        <p class="muted" style="margin:0">100 questions · 2 hours · pass mark ${e.pass}% · ${e.neg ? "negative marking of 0.10 per wrong answer" : "no negative marking"}</p>
      </div>
      ${ready !== null ? `<div class="card" style="display:flex;gap:16px;align-items:center;padding:14px 18px">${UI.ring(ready / 100, ready >= e.pass ? "var(--ok)" : "var(--amber)", ready + "%", "readiness", 92)}<div><b>Exam readiness</b><div class="small muted">Recency-weighted mastery across<br>your ${attempts.length} attempt(s)</div></div></div>` : ""}
    </div>
    ${resume ? `<div class="note-strip" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:20px"><span>You're mid-way through <b>${esc(resume.title)}</b> — question ${resume.cur + 1} of ${resume.qs.length}, answers saved.</span><button class="btn pri sm" id="resumeGo">Resume</button></div>` : ""}
    ${A ? `<div class="warn-strip" style="margin-bottom:20px">Prototype notice: every test below draws from the live bank of ${bankN} original questions for this exam.</div>` : `<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:20px"><div><b>Unlock every mock, custom test and numerical set</b><div class="muted small">₹199 for a week or ₹299 for a month · both exams from ₹249</div></div><button class="btn pri" id="unlockGo">Unlock ${e.short}</button></div>`}
    <div class="tabs" role="tablist">
      <button data-tab="mocks" class="on">Mock exams</button>
      <button data-tab="custom">Custom test</button>
      <button data-tab="num">Numericals</button>
      <button data-tab="corrective">Corrective test</button>
      <button data-tab="chapters">Chapter mastery</button>
    </div>
    <div id="tab-mocks"></div>
    <div id="tab-custom" class="hide">${customHTML()}</div>
    <div id="tab-num" class="hide"></div>
    <div id="tab-corrective" class="hide">${correctiveHTML()}</div>
    <div id="tab-chapters" class="hide"></div>`;

  /* mocks tab */
  const mSize = (want, kind) => Engine.paperSize(ex, want, Engine.numCapFor(kind, ex));
  const mocks = [1, 2, 3].map(i => ["mini" + i, "Mini mock " + i, mSize(50, "mini" + i), 60]).concat([1, 2, 3].map(i => ["full" + i, "Full mock " + i, mSize(100, "full" + i), 120]));
  const mocksDone = new Set(attempts.map(a => a.kind).filter(k => /^(mini|full)\d$/.test(k))).size;
  $("#tab-mocks").innerHTML = `<div class="card">${A ? `<p class="small muted" style="margin:0 0 8px">Mocks completed: <b class="num">${mocksDone} of 6</b>${mocksDone >= 6 ? " · full set done — mix in custom tests to keep questions fresh" : ""}</p>` : `<div class="note-strip" style="margin:0 0 12px">You're viewing a preview. Everything below unlocks the moment you pick a plan.</div>`}${mocks.map(([id, t, q, m]) => { const h = lastFor(id); return `
    <div class="testrow"><div class="ti"><b>${t}</b><div class="meta">${q} questions · ${m} minutes · mixed difficulty${h ? ` · Last: <b>${h.net}/${h.total} (${h.pct}%)</b>` : ""}</div></div>
    ${A ? `<button class="btn pri sm" data-mock="${id}" data-q="${q}" data-m="${m}">Start</button>` : `<span class="tag t-warn">Locked</span>`}</div>`; }).join("")}
    <div class="testrow" style="border-bottom:0"><div class="ti"><b>Free practice test</b><div class="meta">20 questions · 24 minutes · no unlock needed${lastFor("free") ? ` · Last: <b>${lastFor("free").net}/${lastFor("free").total}</b>` : ""}</div></div>
    <button class="btn sm" data-mock="free" data-q="20" data-m="24">Start free</button></div></div>
    <p class="tiny muted" style="margin-top:10px">Every mock is a fresh balanced paper from the live bank: mixed difficulty (very hard kept light — the toughest material lives in custom tests), chapters spread, and only a handful of numericals (${ex === "pms" ? "up to 4 in a mini, 7 in a full" : "up to 3 in a mini, 5 in a full"}), like the real exam.</p>`;
  $$("#tab-mocks [data-mock]").forEach(b => b.onclick = () => {
    const id = b.dataset.mock;
    if (id === "free") start({ ex, kind: "free", title: "Free practice test", ids: Engine.freePick(ex).map(q => q.id), minutes: 24, ordered: true });
    else start({ ex, kind: id, title: (id.startsWith("mini") ? "Mini mock " : "Full mock ") + id.slice(-1), ids: Engine.pickPaper(ex, +b.dataset.q, Engine.numCapFor(id, ex)).map(q => q.id), minutes: +b.dataset.m });
  });

  /* numericals tab */
  const numQs = Engine.bank(ex).filter(q => q.n);
  const numByCh = {}; numQs.forEach(q => (numByCh[q.ch] = numByCh[q.ch] || []).push(q));
  $("#tab-num").innerHTML = `<div class="card">
    <h3>Numerical practice, with the method</h3>
    <p class="muted small" style="margin:4px 0 16px">Practice mode: instant feedback and a step-by-step walkthrough for every calculation. Pick a topic or climb the difficulty ladder.</p>
    ${Object.keys(numByCh).map(ch => `<div class="testrow"><div class="ti"><b>Ch ${ch} · ${esc(CHAPTERS[ex][ch])}</b><div class="meta">${numByCh[ch].length} numerical(s) in the prototype bank</div></div><button class="btn sm" data-nch="${ch}">Practise</button></div>`).join("")}
    <div class="testrow" style="border-bottom:0"><div class="ti"><b>Difficulty ladder</b><div class="meta">Easy → very hard, all topics mixed</div></div><a class="btn pri sm" href="numericals.html?exam=${ex}">Open numericals gym</a></div>
  </div>`;
  $$("#tab-num [data-nch]").forEach(b => b.onclick = () => location.href = `numericals.html?exam=${ex}&ch=${b.dataset.nch}`);

  /* chapters tab */
  $("#tab-chapters").innerHTML = `<div class="card"><h3 style="margin-bottom:6px">Chapter mastery</h3>
    <p class="muted small" style="margin:0 0 16px">Recency-weighted across your last attempts. Untested chapters show as gaps — that is where your exam risk hides.</p>
    ${Object.keys(CHAPTERS[ex]).map(ch => { const m = chm[ch]; return `<div style="display:grid;grid-template-columns:minmax(0,16em) minmax(0,1fr) 5.5em;gap:10px;align-items:center;font-size:14px;margin:8px 0"><span>${ch}. ${esc(CHAPTERS[ex][ch])}</span><div class="bar"><i style="width:${m === null ? 0 : m * 100}%;background:${m === null ? "var(--line-2)" : barCol(m)}"></i></div><b style="text-align:right">${m === null ? '<span class="tag t-neutral">Not tested</span>' : Math.round(m * 100) + "%"}</b></div>`; }).join("")}
  </div>
  <div class="card" style="margin-top:16px"><h3 style="margin-bottom:6px">Chapter notes (PDF downloads)</h3>
    <p class="muted small" style="margin:0 0 12px">Key concepts and rules per chapter, distilled from the current bank. Page references: ${esc(e.wb)}.</p>
    <div class="g2" style="gap:8px">
    ${Object.keys(CHAPTERS[ex]).map(ch => `<a class="btn ghost sm" style="justify-content:flex-start" href="assets/notes/${ex}-ch${ch}.pdf" download>↓ Ch ${ch} · ${esc(CHAPTERS[ex][ch])}</a>`).join("")}
    </div>
  </div>`;

  /* tabs */
  const pickTab = name => {
    $$(".tabs button").forEach(x => x.classList.toggle("on", x.dataset.tab === name));
    ["mocks", "custom", "num", "corrective", "chapters"].forEach(t => $("#tab-" + t).classList.toggle("hide", t !== name));
  };
  $$(".tabs button").forEach(b => b.onclick = () => pickTab(b.dataset.tab));
  if (preCh) pickTab("custom");
  bindCustom();
  const u2 = $("#unlockGo"); if (u2) u2.onclick = () => UI.checkout(ex, "month");
  const rg = $("#resumeGo"); if (rg) rg.onclick = () => location.href = "test.html";
  const cg = $("#corrGo"); if (cg) cg.onclick = () => {
    const last = attempts[attempts.length - 1];
    const T = Engine.buildCorrective(last);
    if (!T) { UI.toast("Not enough fresh questions on your weak concepts yet — take another mock."); return; }
    Engine.saveActive(T); location.href = "test.html";
  };
})();

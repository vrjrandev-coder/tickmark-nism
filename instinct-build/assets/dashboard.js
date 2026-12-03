/* Tickmark (Instinct build) — exam dashboard with Claude's sidebar layout, wired to the real engine (V6). */
"use strict";
(() => {
  const { $, $$, esc, barCol } = UI;
  const params = new URLSearchParams(location.search);
  const ex = params.get("exam") === "pms" ? "pms" : "mfd";
  const e = EXAMS[ex];
  document.title = `${e.code} ${e.name} · Dashboard — Tickmark`;

  const A = Engine.access(ex);
  const attempts = Engine.attempts().filter(a => a.ex === ex);
  const lastFor = kind => { const l = attempts.filter(a => a.kind === kind); return l.length ? l[l.length - 1] : null; };

  const ORDER = ["mini1", "mini2", "mini3", "full1", "full2", "full3"];
  const KIND_LABEL = k => (/^mini/.test(k) ? "Mini mock " : "Full mock ") + k.slice(-1);
  const mocks = ORDER.map(k => {
    const isMini = k.startsWith("mini");
    const q = Engine.paperSize(ex, isMini ? 50 : 100, Engine.numCapFor(k, ex));
    return { kind: k, title: KIND_LABEL(k), q, m: isMini ? 60 : 120 };
  });
  const doneCount = re => ORDER.filter(k => re.test(k) && lastFor(k)).length;
  const miniDone = doneCount(/^mini/), fullDone = doneCount(/^full/);
  const mocksDone = miniDone + fullDone;
  const revUnlocked = mocksDone >= 6;
  const revAttempt = lastFor("revision");

  const CUSTOMS = [
    ["custom-easy", "Easy", "25 questions · 30 min"],
    ["custom-medium", "Medium", "25 questions · 30 min"],
    ["custom-hard", "Hard", "25 questions · 30 min"],
    ["custom-veryhard", "Very hard", "25 questions · 30 min"],
    ["numericals", "Numericals", (ex === "pms" ? 20 : 10) + " questions · 30 min"]
  ];

  const u = typeof Auth !== "undefined" ? Auth.user() : null;
  const state = { v: params.get("v") || "dash" };

  /* ---------- start helpers ---------- */
  function startMock(kind, q, m) {
    if (!A) { UI.checkout(ex, "month"); return; }
    const ids = Engine.pickPaper(ex, q, Engine.numCapFor(kind, ex)).map(x => x.id);
    const T = Engine.buildTest({ ex, kind, title: KIND_LABEL(kind), ids, minutes: m, ordered: false });
    Engine.saveActive(T); location.href = "test.html";
  }
  function startCustom(kind) {
    if (!A) { UI.checkout(ex, "month"); return; }
    let cfg;
    if (kind === "numericals") cfg = { ex, kind, title: "Numericals", types: "num", count: ex === "pms" ? 20 : 10, minutes: 30 };
    else {
      const d = { "custom-easy": 1, "custom-medium": 2, "custom-hard": 3, "custom-veryhard": 4 }[kind];
      cfg = { ex, kind, title: DIFF[d] + " custom test", diffs: [d], count: 25, minutes: 30 };
    }
    const T = Engine.buildTest(cfg);
    if (!T.qs.length) { UI.toast("Not enough questions in this set yet — try another."); return; }
    Engine.saveActive(T); location.href = "test.html";
  }
  function startRevision() {
    const T = Engine.buildRevision(ex);
    if (!T) { UI.toast("No fresh questions on your weak concepts — mix in a custom set first."); return; }
    Engine.saveActive(T); location.href = "test.html";
  }

  /* ---------- sidebar ---------- */
  function sidebar() {
    const items = [
      ["dash", "Dashboard", ""],
      ["mini", "Mini mocks", miniDone + "/3"],
      ["full", "Full mocks", fullDone + "/3"],
      ["custom", "Custom tests", ""],
      ["rev", "Revision test", revUnlocked ? "" : "Locked"]
    ];
    return `<nav class="side" id="side" aria-label="Exam menu">
      <div class="id"><span class="c">${e.code}</span><br><b>${e.name}</b></div>
      ${items.map(([k, l, r]) => `<button class="mi ${state.v === k ? "on" : ""} ${k === "rev" && !revUnlocked ? "lock" : ""}" data-v="${k}"><span>${l}</span><span class="r">${r}</span></button>`).join("")}
      <a class="mi" href="results.html?exam=${ex}"><span>My results</span><span class="r">→</span></a>
      <button class="mi ${state.v === "notes" ? "on" : ""}" data-v="notes"><span>Chapter notes</span><span></span></button>
      <div class="access">${A ? `Access until <b>${UI.fmtDate(A)}</b><br><span>${Math.max(1, Math.ceil((A - Date.now()) / 864e5))} days left</span>` : `<b>No active plan</b><br><span>Past results stay saved and visible</span>`}</div>
      <p class="hint">On phones this menu slides out from a menu button.</p>
    </nav>`;
  }

  /* ---------- views ---------- */
  function dashView() {
    /* progress bars: up to 3 latest attempted mocks + the next one as a dashed slot */
    const attemptedKinds = ORDER.filter(k => lastFor(k)).slice(-3);
    const nextUp = ORDER.find(k => !lastFor(k));
    const slots = [...attemptedKinds, ...(nextUp ? [nextUp] : [])];
    const bars = slots.map(k => {
      const h = lastFor(k);
      if (!h) return `<div class="b"><span style="font-size:13px;color:var(--ink-2)">next</span><i class="dash" style="height:20px"></i></div>`;
      const op = [.55, .78, 1][attemptedKinds.indexOf(k)] || 1;
      const col = h.pct >= e.pass ? "var(--ok)" : "var(--amber)";
      return `<div class="b"><b style="font-size:14px;color:${col}">${Math.round(h.pct)}%</b><i style="height:${Math.max(14, h.pct * 1.5)}px;opacity:${op}"></i></div>`;
    }).join("");
    const barsBlock = slots.length ? bars : "";
    const labels = slots.map(k => `<span>${k.startsWith("mini") ? "Mini " : "Full "}${k.slice(-1)}</span>`).join("");

    const nextCard = nextUp ? (() => {
      const m = mocks.find(x => x.kind === nextUp);
      return `<span class="lbl">Next up</span>
        <h3>${m.title}</h3>
        <p>${m.q} questions · ${m.m} minutes. Keep Excel open, just like the real exam.</p>
        <button class="btn" data-start="${m.kind}" data-q="${m.q}" data-m="${m.m}">Start ${m.title.toLowerCase()}</button>`;
    })() : `<span class="lbl">Next up</span>
        <h3>${revUnlocked ? "Personal revision test" : "All mocks done"}</h3>
        <p>${revUnlocked ? "50 questions built from the concepts you keep missing across all six mocks." : "Retake any mock to keep questions fresh."}</p>
        ${revUnlocked ? `<button class="btn" id="revStart2">Start the revision test</button>` : ""}`;

    /* weakest chapters across every attempt of this exam */
    const agg = {};
    attempts.forEach(a => { for (const ch in (a.chs || {})) { const o = agg[ch] = agg[ch] || { c: 0, t: 0 }; o.c += a.chs[ch].c; o.t += a.chs[ch].t; } });
    const weak = Object.keys(agg).map(ch => ({ ch: +ch, ...agg[ch], p: agg[ch].t ? agg[ch].c / agg[ch].t : 0 }))
      .sort((a, b) => a.p - b.p || b.t - a.t).slice(0, 3);

    return `<h1 style="margin:0 0 6px;font-size:38px;font-weight:800;letter-spacing:-.02em">Dashboard</h1>
    <p style="margin:0 0 24px;color:var(--ink-2)">100 questions · 2 hours · pass mark ${e.pass}% · ${e.neg ? "−0.10 per wrong answer" : "no negative marking"}</p>
    ${A ? "" : `<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:16px"><div><b>This is your dashboard preview</b><div class="muted small">Unlock ${e.short} to start the mocks — ₹199 a week, ₹299 a month. The free test on the home page needs no plan.</div></div><button class="btn pri" id="unlockGo">Unlock ${e.short}</button></div>`}
    <div style="display:flex;flex-wrap:wrap;gap:16px;margin-bottom:16px">
      <div style="flex:2 1 420px;min-width:0" class="card"><b style="font-size:18px">Your progress</b>
        ${attemptedKinds.length ? `<div class="bars">${bars}</div><div class="barslbl">${labels}</div>` : `<p class="muted" style="margin:14px 0 4px">Your scores build up here, mock by mock. Start with Mini mock 1.</p><div class="bars">${ORDER.slice(0, 4).map(() => `<div class="b"><span style="font-size:13px;color:var(--ink-2)">next</span><i class="dash" style="height:20px"></i></div>`).join("")}</div><div class="barslbl">${ORDER.slice(0, 4).map(k => `<span>${k.startsWith("mini") ? "Mini " : "Full "}${k.slice(-1)}</span>`).join("")}</div>`}
      </div>
      <div style="flex:1 1 260px;min-width:0" class="nextup">${nextCard}</div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:16px">
      <div style="flex:1 1 360px;min-width:0" class="card"><b style="font-size:18px">Weakest chapters so far</b>
        <p style="margin:4px 0 12px;font-size:14px;color:var(--ink-2)">Questions right, across your ${attempts.length} test${attempts.length === 1 ? "" : "s"}. Updates after every test.</p>
        ${weak.length ? weak.map(w => { const col = w.p < .5 ? "var(--red)" : "var(--amber)"; return `
          <div style="padding:10px 0;border-top:1px solid var(--tint)">
            <div style="display:flex;justify-content:space-between;gap:10px;font-size:15.5px"><span><b>Ch ${w.ch} · ${esc(CHAPTERS[ex][w.ch])}</b></span><b style="color:${col}">${w.c}/${w.t} correct</b></div>
            <div class="bar" style="margin:6px 0"><i style="width:${Math.round(w.p * 100)}%;background:${col}"></i></div>
            <button class="linklike" data-notes-ch="${w.ch}" style="background:none;border:0;padding:0;color:var(--accent);font-weight:700;font-size:14px;text-decoration:underline">Open Ch ${w.ch} notes</button>
          </div>`; }).join("") : `<p class="muted" style="margin:6px 0">Take a mock and your weakest chapters appear here, with the notes to fix them.</p>`}
      </div>
      <div style="flex:1 1 300px;min-width:0" class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><b style="font-size:18px">Personal revision test</b><span class="mtag ${revUnlocked ? "done" : "lock"}">${revUnlocked ? "Unlocked" : "Locked"}</span></div>
        <p style="margin:10px 0 14px;color:var(--ink-2);font-size:15px">50 questions built from the concepts you keep missing. Unlocks when you finish all six mocks.</p>
        <div class="segs">${ORDER.map(k => `<i class="${lastFor(k) ? "done" : ""}"></i>`).join("")}</div>
        <p style="margin:8px 0 0;font-size:14px;font-weight:700">${mocksDone} of 6 mocks done${revAttempt ? ` · Last: ${revAttempt.net}/${revAttempt.total}` : ""}</p>
        ${revUnlocked ? `<button class="btn pri" id="revStart" style="margin-top:14px">Start revision test</button>` : ""}
      </div>
    </div>`;
  }

  function mocksView(isMini) {
    const list = mocks.filter(m => m.kind.startsWith(isMini ? "mini" : "full"));
    return `<h1 style="margin:0 0 6px;font-size:38px;font-weight:800;letter-spacing:-.02em">${isMini ? "Mini" : "Full"} mocks</h1>
    <p style="margin:0 0 22px;color:var(--ink-2)">Three ${isMini ? "50" : "100"}-question mocks, ${isMini ? 60 : 120} minutes each. Past attempts stay here with their full results.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px">
      ${list.map(m => { const h = lastFor(m.kind); return `
      <div class="card" style="display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px">${m.title}</b><span class="mtag ${h ? "done" : "new"}">${h ? "Done" : "New"}</span></div>
        <span style="font-size:14px;color:var(--ink-2)">${m.q} questions · ${m.m} min</span>
        <span style="font-size:15px">${h ? `Score ${h.net} / ${h.total} · ${h.pct}%` : "Not attempted yet"}</span>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          ${h ? `<a class="btn pri sm" href="results.html?exam=${ex}&kind=${m.kind}">View results</a><button class="btn sm" data-start="${m.kind}" data-q="${m.q}" data-m="${m.m}">Retake</button>`
              : `<button class="btn sm" style="background:var(--accent);border-color:var(--accent);color:#fff" data-start="${m.kind}" data-q="${m.q}" data-m="${m.m}">Start</button>`}
        </div>
      </div>`; }).join("")}
    </div>`;
  }

  function customView() {
    return `<h1 style="margin:0 0 6px;font-size:38px;font-weight:800;letter-spacing:-.02em">Custom tests</h1>
    <p style="margin:0 0 22px;color:var(--ink-2)">One test per difficulty, 25 questions each — simple and straightforward. Or practise numericals only.</p>
    <div class="custom-grid">
      ${CUSTOMS.map(([k, t, m]) => { const h = lastFor(k); return `
      <button class="ccard" data-custom="${k}"><b>${t}</b><span class="m">${k === "numericals" ? m : m}</span><span class="s">${h ? `Last: ${h.net}/${h.total}` : "Start"}</span></button>`; }).join("")}
    </div>
    <p class="tiny muted" style="margin-top:14px">Want instant-feedback calculation practice with step-by-step methods? <a href="numericals.html?exam=${ex}">Open the numericals gym</a>.</p>`;
  }

  function revView() {
    return `<h1 style="margin:0 0 6px;font-size:38px;font-weight:800;letter-spacing:-.02em">Personal revision test</h1>
    <div class="card" style="max-width:620px;margin-top:18px">
      <b style="font-size:20px">${revUnlocked ? "Ready when you are" : "Unlocks after all six mocks"}</b>
      <p style="color:var(--ink-2)">We look at the concepts you got wrong across your mocks and build a 50-question test of fresh questions on exactly those topics.</p>
      <div class="segs" style="margin:14px 0 8px">${ORDER.map(k => `<i class="${lastFor(k) ? "done" : ""}" style="height:12px;border-radius:6px"></i>`).join("")}</div>
      <b>${mocksDone} of 6 mocks done</b>
      ${revUnlocked ? `<div style="margin-top:16px"><button class="btn pri" id="revStart3">Start revision test</button>${revAttempt ? `<a class="btn" style="margin-left:8px" href="results.html?exam=${ex}&kind=revision">Last result: ${revAttempt.net}/${revAttempt.total}</a>` : ""}</div>` : ""}
    </div>`;
  }

  function notesView() {
    return `<h1 style="margin:0 0 6px;font-size:38px;font-weight:800;letter-spacing:-.02em">Chapter notes</h1>
    <p style="margin:0 0 22px;color:var(--ink-2)">Downloadable summaries for every chapter, matched to the ${esc(e.wb)}.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px">
      ${Object.keys(CHAPTERS[ex]).map(ch => `<div class="notecard" style="opacity:.62;cursor:default"><span><b>Ch ${ch} · ${esc(CHAPTERS[ex][ch])}</b><br><span style="font-size:13px;color:var(--ink-2)">${ch === "1" ? "Free when they land" : "With any plan"}</span></span><span class="pdf" style="background:var(--tint);color:var(--ink-2)">Soon</span></div>`).join("")}
    </div>
    <p style="margin:14px 0 0;font-size:13.5px;color:var(--ink-2)">Chapter notes are being written and will appear here. Chapter 1 will be free for everyone, the rest come with any plan.</p>`;
  }

  /* ---------- render ---------- */
  function render() {
    const u2 = typeof Auth !== "undefined" ? Auth.user() : null;
    document.getElementById("app").innerHTML = `
    <header class="hd"><div class="wrap">
      <a href="portal.html" aria-label="Back" style="width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);display:grid;place-items:center;text-decoration:none;color:var(--ink);font-size:18px;flex:none">←</a>
      <button class="btn ghost sm hamBtn" id="ham" aria-label="Menu">☰</button>
      <a class="logo" href="index.html"><span class="mk" style="border-radius:50%"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Tickmark</a>
      <span style="display:flex;gap:8px;align-items:center">
        <a class="btn ghost sm" href="portal.html">My tests</a>
        ${u2 ? `<span class="avatar" style="width:40px;height:40px;border-radius:50%;background:var(--brand-bg);color:var(--brand);display:grid;place-items:center;font-weight:800">${esc(u2.name.trim()[0].toUpperCase())}</span>` : `<a class="btn pri sm" href="login.html">Log in</a>`}
      </span>
    </div></header>
    <div class="dash">
      ${sidebar()}
      <main class="dmain" id="dmain"></main>
    </div>`;
    drawMain();
    $$("#side .mi[data-v]").forEach(b => b.onclick = () => { state.v = b.dataset.v; $$("#side .mi").forEach(x => x.classList.toggle("on", x === b)); drawMain(); $("#side").classList.remove("open"); const s = $("#scrim"); if (s) s.remove(); });
    const ham = $("#ham");
    if (ham) ham.onclick = () => { $("#side").classList.add("open"); const s = document.createElement("div"); s.className = "scrim"; s.id = "scrim"; s.onclick = () => { $("#side").classList.remove("open"); s.remove(); }; document.body.appendChild(s); };
  }

  function drawMain() {
    const m = $("#dmain");
    m.innerHTML = state.v === "dash" ? dashView() : state.v === "mini" ? mocksView(true) : state.v === "full" ? mocksView(false) : state.v === "custom" ? customView() : state.v === "rev" ? revView() : notesView();
    $$("#dmain [data-start]").forEach(b => b.onclick = () => startMock(b.dataset.start, +b.dataset.q, +b.dataset.m));
    $$("#dmain [data-custom]").forEach(b => b.onclick = () => startCustom(b.dataset.custom));
    $$("#dmain [data-notes-ch]").forEach(b => b.onclick = () => { state.v = "notes"; $$("#side .mi").forEach(x => x.classList.toggle("on", x.textContent.includes("Chapter notes"))); drawMain(); window.scrollTo({ top: 0 }); });
    ["revStart", "revStart2", "revStart3"].forEach(id => { const b = $("#" + id); if (b) b.onclick = startRevision; });
    const ug = $("#unlockGo"); if (ug) ug.onclick = () => UI.checkout(ex, "month");
  }

  render();
})();

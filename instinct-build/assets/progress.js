/* Tickmark (Instinct build) — progress dashboard: readiness, history, trends, streak. */
"use strict";
(() => {
  const { $, $$, esc, barCol } = UI;
  document.getElementById("hd").innerHTML = UI.header("progress");
  document.getElementById("ft").innerHTML = UI.footer();
  const attempts = Engine.attempts();
  const active = Engine.loadActive();

  if (!attempts.length) {
    $("#app").innerHTML = `<a class="backlink" href="index.html">← Home</a>
      <div class="card" style="max-width:640px;margin:20px auto 0;text-align:center">
        <h1 style="font-size:30px">No tests yet</h1>
        <p class="muted">Your readiness, trends and weakest chapters appear here after your first test.</p>
        <div class="ctas" style="justify-content:center"><a class="btn pri" href="index.html#free">Take the free 20-question test</a></div>
      </div>`;
    return;
  }

  /* streak: consecutive days with at least one attempt */
  const days = [...new Set(attempts.map(a => new Date(a.at).toDateString()))].map(d => new Date(d).getTime()).sort((a, b) => b - a);
  let streak = 0; for (let i = 0; i < days.length; i++) { const expect = Date.now() - i * 864e5; if (Math.abs(days[i] - new Date(new Date(expect).toDateString()).getTime()) < 864e5 / 2) streak++; else break; }

  const examSection = ex => {
    const e = EXAMS[ex], list = attempts.filter(a => a.ex === ex);
    if (!list.length) return "";
    const ready = Engine.readiness(ex);
    const chm = Engine.chapterMastery(ex);
    const cm = Engine.conceptMastery(ex);
    const weakest = Object.entries(cm).sort((a, b) => a[1].p - b[1].p).slice(0, 3);
    const trend = list.slice(-6);
    return `<div class="card" style="margin-top:16px">
      <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center">
        <div><span class="tag t-brand">${e.code}</span><h2 style="font-size:24px;margin-top:8px">${e.name}</h2></div>
        ${ready !== null ? `<div style="display:flex;gap:14px;align-items:center">${UI.ring(ready / 100, ready >= e.pass ? "var(--ok)" : "var(--amber)", ready + "%", "readiness", 90)}<div class="small muted">Recency-weighted mastery<br>across ${list.length} attempt(s).<br>Pass mark: ${e.pass}%</div></div>` : ""}
      </div>
      <div class="g2" style="margin-top:16px">
        <div><h3 style="font-size:17px;margin-bottom:10px">Score trend</h3>
          ${trend.map(a => `<div style="display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr) 4em;gap:10px;align-items:center;font-size:14px;margin:7px 0"><span class="muted">${esc(a.title)}</span><div class="bar"><i style="width:${Math.max(0, a.pct)}%;background:${barCol(a.pct / 100)}"></i></div><b style="text-align:right">${a.pct}%</b></div>`).join("")}
        </div>
        <div><h3 style="font-size:17px;margin-bottom:10px">Weakest concepts</h3>
          ${weakest.length ? weakest.map(([c, m]) => `<div class="testrow" style="padding:9px 0"><div class="ti"><b style="font-size:15px">${esc(CONCEPTS[c] || c)}</b><div class="meta">${Math.round(m.p * 100)}% across ${m.n} question(s)</div></div></div>`).join("") : '<p class="muted small">Take a test to find your weak concepts.</p>'}
          <a class="btn sm" href="exam.html?exam=${ex}" style="margin-top:8px">Open ${e.short} hub</a>
        </div>
      </div>
      <h3 style="font-size:17px;margin:16px 0 10px">Chapter map</h3>
      ${Object.keys(CHAPTERS[ex]).map(ch => { const m = chm[ch]; return `<div style="display:grid;grid-template-columns:minmax(0,15em) minmax(0,1fr) 5em;gap:10px;align-items:center;font-size:13.5px;margin:6px 0"><span>${ch}. ${esc(CHAPTERS[ex][ch])}</span><div class="bar"><i style="width:${m === null ? 0 : m * 100}%;background:${m === null ? "var(--line-2)" : barCol(m)}"></i></div><b style="text-align:right">${m === null ? '<span class="muted tiny">not tested</span>' : Math.round(m * 100) + "%"}</b></div>`; }).join("")}
    </div>`;
  };

  $("#app").innerHTML = `
    <a class="backlink" href="index.html">← Home</a>
    <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:end;margin:14px 0 8px">
      <h1 style="font-size:clamp(26px,3.4vw,40px)">My progress</h1>
      <div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr));min-width:min(420px,100%)">
        <div class="kpi"><b>${attempts.length}</b><span>tests taken</span></div>
        <div class="kpi"><b>${streak}</b><span>day streak</span></div>
        <div class="kpi"><b>${attempts.filter(a => a.pass).length}</b><span>passes</span></div>
      </div>
    </div>
    ${active && !(active.cfg && active.cfg.kind === "free") ? `<div class="note-strip" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0 4px"><span>Unfinished: <b>${esc(active.title)}</b> (${esc(EXAMS[active.ex].code)}), question ${active.cur + 1} of ${active.qs.length}.</span><a class="btn pri sm" href="test.html">Resume</a></div>` : ""}
    ${examSection("pms")}${examSection("mfd")}
    <div class="card" style="margin-top:16px"><h2 style="font-size:24px">History</h2>
      <table><thead><tr><th>Test</th><th>Exam</th><th class="n">Score</th><th class="n">%</th><th>Result</th><th>When</th><th></th></tr></thead><tbody>
      ${attempts.slice().reverse().map(a => `<tr><td>${esc(a.title)}</td><td>${EXAMS[a.ex].code}</td><td class="n">${a.net} / ${a.total}</td><td class="n">${a.pct}%</td><td>${a.pass ? '<span class="tag t-ok">Pass</span>' : '<span class="tag t-bad">Below</span>'}</td><td class="muted small">${UI.fmtDate(a.at)}</td><td><a class="btn sm ghost" href="results.html?id=${a.id}">View</a></td></tr>`).join("")}
      </tbody></table></div>
    <p class="tiny muted" style="margin-top:14px">Prototype: everything is stored in this browser only. Accounts and sync are production work.</p>`;
})();

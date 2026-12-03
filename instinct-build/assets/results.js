/* Tickmark (Instinct build) — results: score, chapter analysis, revision plan, rank, review. */
"use strict";
(() => {
  const { $, $$, esc, barCol } = UI;
  document.getElementById("hd").innerHTML = UI.header("");
  document.getElementById("ft").innerHTML = UI.footer();
  const id = new URLSearchParams(location.search).get("id");
  const R = Engine.getAttempt(id) || Engine.attempts().slice(-1)[0];
  if (!R) { location.href = "index.html"; return; }
  const e = EXAMS[R.ex];
  document.title = `${R.title} results — Tickmark`;
  const n = R.total;
  const mm = Math.floor(R.taken / 60), ss = R.taken % 60;

  /* chapter rows + trend vs previous attempt of same kind */
  const prevSame = Engine.attempts().filter(a => a.ex === R.ex && a.kind === R.kind && a.at < R.at).slice(-1)[0];
  const rows = Object.keys(R.chs).map(Number).sort((a, b) => a - b).map(ch => {
    const x = R.chs[ch], p = x.c / x.t;
    const prev = prevSame && prevSame.chs && prevSame.chs[ch] ? prevSame.chs[ch] : null;
    const dp = prev ? (x.c / x.t) - (prev.c / prev.t) : null;
    return { ch, ...x, p, dp };
  });
  const weak = rows.filter(r => r.w + r.s > 0).sort((a, b) => a.p - b.p || b.t - a.t).slice(0, 3);
  const tag = p => p >= .75 ? '<span class="tag t-ok">Strong</span>' : p >= .5 ? '<span class="tag t-warn">Review</span>' : '<span class="tag t-bad">Revise</span>';
  const trend = dp => dp === null ? '<span class="muted tiny">first attempt</span>' : dp > 0.001 ? `<span class="tag t-ok">↑ ${Math.round(dp * 100)} pts</span>` : dp < -0.001 ? `<span class="tag t-bad">↓ ${Math.round(-dp * 100)} pts</span>` : '<span class="muted tiny">unchanged</span>';

  /* time insights */
  const times = R.times || [];
  const answeredIdx = R.ans.map((a, i) => a !== null ? i : null).filter(x => x !== null);
  const avgT = answeredIdx.length ? Math.round(answeredIdx.reduce((s, i) => s + (times[i] || 0), 0) / answeredIdx.length) : 0;
  const rushedWrong = R.qs.map((q, i) => ({ q, i })).filter(({ q, i }) => R.ans[i] !== null && R.ans[i] !== R.correct[i] && (times[i] || 0) > 0 && (times[i] || 0) < 15);
  const slowCorrect = R.qs.map((q, i) => ({ q, i })).filter(({ q, i }) => R.ans[i] === R.correct[i] && (times[i] || 0) > 120);

  /* chapter aggregates across every test of this exam (his format: "Ch 10 · 12/26 correct across 3 mocks") */
  const examAtts = Engine.attempts().filter(a => a.ex === R.ex);
  const chAgg = {};
  examAtts.forEach(a => { for (const ch in (a.chs || {})) { const o = chAgg[ch] = chAgg[ch] || { c: 0, t: 0, n: 0 }; o.c += a.chs[ch].c; o.t += a.chs[ch].t; o.n++; } });

  /* rank */
  const rank = Engine.rankInfo(R.ex + ":" + R.kind);
  const weakConcepts = Object.keys(R.cs || {}).filter(c => R.cs[c].c < R.cs[c].t);
  const corrPool = weakConcepts.length ? Engine.bank(R.ex).filter(q => weakConcepts.includes(q.c) && !(R.qids || []).some((qid, i) => qid === q.id && R.ans[i] === R.correct[i])).length : 0;

  $("#app").innerHTML = `
    <a class="backlink" href="exam.html?exam=${R.ex}" style="margin-top:8px;display:inline-block">← ${e.short} hub</a>
    <nav class="rtabs" aria-label="Result sections">
      <a href="#secScore">Score</a><a href="#secChapters">Chapters</a><a href="#secRevise">Revise</a><a href="#secAnswers">Answers</a>
    </nav>
    ${R.auto ? `<div class="warn-strip" style="margin:14px 0 0">Time expired — your test was submitted automatically with the answers you had marked.</div>` : ""}
    <div class="card rhero shadow" style="margin-top:12px" id="secScore">
      ${UI.ring(Math.max(0, R.pct) / 100, R.pass ? "var(--ok)" : "var(--red)", String(R.net), "out of " + n)}
      <div>
        <span class="tag ${R.pass ? "t-ok" : "t-bad"}">${R.pass ? "Pass" : "Below the pass mark"} · ${R.pct}% (pass mark ${e.pass}%)</span>
        <h1 style="font-size:clamp(24px,3.2vw,36px);margin:10px 0 4px">${e.code} · ${esc(R.title)}</h1>
        <p class="muted" style="margin:0">${e.neg ? `${R.c} correct − ${R.neg} negative marking (${R.w} wrong × 0.10) = <b>${R.net}</b>` : `${R.c} correct out of ${n} · no negative marking`}</p>
        <div class="kpis" style="margin-top:14px">
          <div class="kpi"><b>${R.c}</b><span>correct</span></div>
          <div class="kpi"><b>${R.w}</b><span>wrong</span></div>
          <div class="kpi"><b>${R.sk}</b><span>skipped</span></div>
          <div class="kpi"><b>${mm}:${String(ss).padStart(2, "0")}</b><span>of ${R.minutes}:00</span></div>
        </div>
      </div>
    </div>

    ${weakConcepts.length ? `<div class="card" id="secRevise" style="margin-top:16px;display:flex;justify-content:space-between;gap:16px;align-items:center;flex-wrap:wrap">
      <div><h3>Your corrective test</h3>
      <p class="muted small" style="margin:4px 0 0">You missed <b>${weakConcepts.length} concept(s)</b>: ${weakConcepts.slice(0, 4).map(c => esc(CONCEPTS[c] || c)).join(", ")}${weakConcepts.length > 4 ? "…" : ""}</p>
      <p class="muted small" style="margin:4px 0 0">${corrPool ? `${corrPool} fresh question(s) on these concepts — same ideas, different scenarios and values. Memorising today's answers won't help.` : "The prototype bank has no more fresh questions on these concepts — with the full 450+ bank there always would be."}</p></div>
      <button class="btn pri" id="corrGo" ${corrPool ? "" : "disabled"}>Build my corrective test</button>
    </div>` : `<div class="note-strip" style="margin-top:16px">Clean sweep — no wrong or skipped concepts. Take a harder set or the next mock.</div>`}

    <div class="g2" style="margin-top:16px" id="secChapters">
      <div class="card"><h2 style="font-size:24px">Chapter by chapter</h2>
        ${prevSame ? `<p class="tiny muted">Trend vs your previous ${esc(prevSame.title)}.</p>` : ""}
        <table><thead><tr><th>Chapter</th><th class="n">Score</th><th>Trend</th><th>Status</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td>${r.ch}. ${esc(CHAPTERS[R.ex][r.ch])}</td><td class="n">${r.c} / ${r.t}</td><td>${trend(r.dp)}</td><td>${tag(r.p)}</td></tr>`).join("")}
        </tbody></table></div>
      <div>
        <div class="card"><h2 style="font-size:24px">What to revise next</h2>
          ${weak.length ? `<ol class="focus" style="padding-left:20px;margin:0">${weak.map(r => {
            const pages = [...new Set(R.qs.filter((q, i) => q.ch === r.ch && R.ans[i] !== R.correct[i]).map(q => q.pg))];
            const ag = chAgg[r.ch];
            return `<li><b>Ch ${r.ch} · ${esc(CHAPTERS[R.ex][r.ch])}</b>${ag ? ` <span class="tag t-warn">${ag.c}/${ag.t} correct across ${ag.n} test${ag.n > 1 ? "s" : ""}</span>` : ""}<span class="muted small">Read ${pages.join(", ")} first, then the whole chapter (${CH_PAGES[R.ex][r.ch]}). <a href="assets/notes/${R.ex}-ch${r.ch}.pdf" download>Download chapter notes (PDF) ↓</a> · <a href="exam.html?exam=${R.ex}&ch=${r.ch}">Practise this chapter →</a></span></li>`; }).join("")}</ol>` : "<p class='muted'>Nothing to revise from this test. Take a harder set.</p>"}
          <p class="tiny muted" style="margin:8px 0 0">Page numbers refer to the ${e.wb}.</p></div>
        <div class="card" style="margin-top:16px"><h2 style="font-size:24px">Pace</h2>
          <p style="margin:0 0 8px">You averaged <b>${UI.fmtTime(avgT)}</b> per answered question.</p>
          ${rushedWrong.length ? `<p class="small" style="margin:0 0 8px"><span class="tag t-warn">${rushedWrong.length} rushed</span> <span class="muted">Wrong answers given in under 15 seconds — slow down on: ${rushedWrong.slice(0, 3).map(({ q }) => esc(CONCEPTS[q.c] || q.c)).join(", ")}.</span></p>` : ""}
          ${slowCorrect.length ? `<p class="small" style="margin:0"><span class="tag t-blue">${slowCorrect.length} slow but right</span> <span class="muted">Correct answers that took over 2 minutes — in the real exam that time comes from other questions.</span></p>` : ""}
          ${!rushedWrong.length && !slowCorrect.length ? `<p class="small muted" style="margin:0">No pace red flags in this test.</p>` : ""}
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:16px"><h2 style="font-size:24px">Where you rank</h2>
      ${rank.ready ? `<p class="muted small">Real percentile from ${rank.n} attempts of this test.</p>` : `
      <p class="muted small">Your percentile appears once <b>${Engine.RANK_MIN_ATTEMPTS} students</b> have taken this exact test — we never show invented comparisons. So far this browser has ${rank.n}. This is what it will look like:</p>
      <div style="max-width:620px;margin:10px auto 0">${UI.bellSVG(Math.max(2, Math.min(98, R.pct)), 61)}</div>
      <p class="tiny muted" style="text-align:center">Preview with sample data, for illustration only.</p>`}
    </div>

    <div class="card" style="margin-top:16px" id="secAnswers"><h2 style="font-size:24px;margin-bottom:6px">Review your answers</h2>
      <div class="filters" id="flt">${[["all", "All " + n], ["w", "Wrong " + R.w], ["s", "Skipped " + R.sk], ["c", "Correct " + R.c]].map(([k, l], i) => `<button class="btn sm ${i === 0 ? "pri" : ""}" data-f="${k}">${l}</button>`).join("")}</div>
      <div id="rvl"></div>
    </div>

    ${(() => {
      const rec = weak.length
        ? `<b>Your next step:</b> revise ${esc(CHAPTERS[R.ex][weak[0].ch])} (${CH_PAGES[R.ex][weak[0].ch]}), then take your corrective test. Re-test until that chapter turns green.`
        : `<b>Your next step:</b> take the next mock, or a harder custom set — this one had no gaps.`;
      return `<div class="note-strip" style="margin-top:16px">${rec}</div>`;
    })()}
    <div class="ctas" style="margin-top:18px">
      <a class="btn pri" href="exam.html?exam=${R.ex}">Back to the ${e.short} hub</a>
      <a class="btn" href="progress.html">See my progress</a>
    </div>`;

  function drawReview(f) {
    $("#rvl").innerHTML = R.qs.map((q, i) => {
      const r = R.ans[i] === null ? "s" : R.ans[i] === R.correct[i] ? "c" : "w";
      if (f !== "all" && f !== r) return "";
      return `<div class="card rv" style="padding:16px 18px">
        <div class="qmeta"><span>Q${i + 1} · Ch ${q.ch} ${esc(CHAPTERS[R.ex][q.ch])} · ${DIFF[q.d]}${q.n ? " · Numerical" : ""} · ${UI.fmtTime((R.times || [])[i] || 0)}</span><span class="tag ${r === "c" ? "t-ok" : r === "w" ? "t-bad" : "t-warn"}">${r === "c" ? "Correct" : r === "w" ? "Wrong" : "Skipped"}</span></div>
        ${q.q.split("\n").map(l => `<p style="margin:0 0 6px">${esc(l)}</p>`).join("")}
        ${q.o.map((o, k) => `<div class="o ${k === R.correct[i] ? "ok" : k === R.ans[i] ? "bad" : ""}">${"ABCD"[k]}. ${esc(o)}${k === R.correct[i] ? " · correct answer" : k === R.ans[i] ? " · your answer" : ""}</div>`).join("")}
        <div class="ex">${q.m ? `<b class="small">The method</b><ol class="steps">${q.m.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : esc(q.e)}
        <div class="muted tiny" style="margin-top:8px">Concept: ${esc(CONCEPTS[q.c] || q.c)} · Workbook: ${esc(q.pg)} · <a href="#" data-report="${i}">Report a question</a></div></div>
      </div>`;
    }).join("") || '<p class="muted">No questions in this group.</p>';
    $$("#rvl [data-report]").forEach(a => a.onclick = ev => {
      ev.preventDefault();
      const i = +a.dataset.report, q = R.qs[i];
      const mb = UI.modal(`<h3 style="font-size:20px;margin-bottom:6px">Report question ${i + 1}</h3>
        <p class="muted small" style="margin:0 0 12px">Tell us what's wrong — a wrong answer key, a typo, an unclear question, anything.</p>
        <textarea id="repTxt" class="inp" rows="4" placeholder="What looks wrong?" style="width:100%;resize:vertical"></textarea>
        <div class="ctas" style="margin-top:12px"><button class="btn pri" id="repSend">Send report</button><button class="btn" id="repCancel">Cancel</button></div>`);
      $("#repCancel", mb).onclick = () => UI.closeModal();
      $("#repSend", mb).onclick = () => {
        const text = $("#repTxt", mb).value.trim();
        if (!text) { UI.toast("Write a line about the issue first"); return; }
        Engine.saveReport({ qid: q.id, ex: R.ex, kind: R.kind, qno: i + 1, text, source: "results" });
        UI.closeModal(); UI.toast("Report sent — thank you. We review every one.");
      };
      setTimeout(() => $("#repTxt", mb).focus(), 60);
    });
  }
  drawReview("all");
  $$("#flt button").forEach(b => b.onclick = () => { $$("#flt button").forEach(x => x.classList.toggle("pri", x === b)); drawReview(b.dataset.f); });

  const cg = $("#corrGo");
  if (cg) cg.onclick = () => {
    const T = Engine.buildCorrective(R);
    if (!T) { UI.toast("No fresh questions on those concepts in the prototype bank."); return; }
    Engine.saveActive(T); location.href = "test.html";
  };
})();

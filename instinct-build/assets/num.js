/* Tickmark (Instinct build) — numericals gym: topic practice with step-by-step methods. */
"use strict";
(() => {
  const { $, $$, esc } = UI;
  const params = new URLSearchParams(location.search);
  const ex = params.get("exam") === "pms" ? "pms" : "mfd";
  const chFilter = params.get("ch") ? +params.get("ch") : null;
  const e = EXAMS[ex];
  document.getElementById("hd").innerHTML = UI.header(ex);
  document.getElementById("ft").innerHTML = UI.footer();
  document.title = `Numericals gym · ${e.code} — Tickmark`;

  let pool = Engine.bank(ex).filter(q => q.n);
  if (chFilter) pool = pool.filter(q => q.ch === chFilter);
  const state = { list: [], i: 0, sel: null, revealed: 0, done: 0, right: 0 };

  function ladder() {
    const byD = {};
    pool.forEach(q => (byD[q.d] = byD[q.d] || []).push(q));
    $("#app").innerHTML = `
      <a class="backlink" href="exam.html?exam=${ex}">← ${e.short} hub</a>
      <div style="margin:14px 0 22px"><span class="tag t-brand">${e.code}</span>
      <h1 style="font-size:clamp(26px,3.4vw,40px);margin:10px 0 8px">Numericals gym${chFilter ? ` · Ch ${chFilter} ${esc(CHAPTERS[ex][chFilter])}` : ""}</h1>
      <p class="muted" style="margin:0;max-width:46em">Practice mode, not exam mode: answer, get instant feedback, then open the step-by-step method. The goal is to own the method, not memorise the answer. Keep Excel open — the formula is in every walkthrough.</p></div>
      <div class="card"><h3 style="margin-bottom:10px">Pick a level</h3>
      ${[1, 2, 3, 4].map(d => `<div class="testrow"><div class="ti"><b>${DIFF[d]}</b><div class="meta">${(byD[d] || []).length} question(s) in the prototype bank</div></div><button class="btn ${d === 2 ? "pri" : ""} sm" data-lvl="${d}" ${(byD[d] || []).length ? "" : "disabled"}>Start</button></div>`).join("")}
      <div class="testrow" style="border-bottom:0"><div class="ti"><b>Mixed ladder</b><div class="meta">Everything, easy first</div></div><button class="btn sm" data-lvl="all" ${pool.length ? "" : "disabled"}>Start</button></div></div>`;
    $$("[data-lvl]").forEach(b => b.onclick = () => {
      const d = b.dataset.lvl;
      state.list = (d === "all" ? pool.slice().sort((a, b) => a.d - b.d) : Engine.rnd(pool.filter(q => q.d === +d))).map(Engine.shuffleOpts);
      state.i = 0; state.done = 0; state.right = 0; practice();
    });
  }

  function practice() {
    const q = state.list[state.i];
    state.sel = null; state.revealed = 0;
    $("#app").innerHTML = `
      <a class="backlink" href="#" id="backLadder">← Levels</a>
      <div class="card" style="max-width:760px;margin:14px auto 0">
        <div class="qmeta"><span>Question <b>${state.i + 1}</b> of ${state.list.length}</span><span class="tag t-neutral">Ch ${q.ch} · ${esc(CHAPTERS[ex][q.ch])}</span><span class="tag ${q.d >= 3 ? "t-warn" : "t-neutral"}">${DIFF[q.d]}</span></div>
        <div class="qtext">${q.q.split("\n").map(l => `<p>${esc(l)}</p>`).join("")}</div>
        <div id="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>
        <div id="fb" class="hide"></div>
        <div class="cnav"><span class="small muted" id="scoreLine">Solved ${state.done} · ${state.right} right</span><span class="grow"></span><button class="btn pri sm" id="nextQ" disabled>${state.i === state.list.length - 1 ? "Finish" : "Next question"}</button></div>
      </div>`;
    $("#backLadder").onclick = ev => { ev.preventDefault(); ladder(); };
    $$("#opts .opt").forEach(b => b.onclick = () => {
      if (state.sel !== null) return;
      state.sel = +b.dataset.k;
      const ok = state.sel === q.a;
      state.done++; if (ok) state.right++;
      $$("#opts .opt").forEach((x, k) => { x.disabled = true; if (k === q.a) { x.classList.add("sel"); } else if (k === state.sel) { x.style.borderColor = "var(--red)"; x.style.background = "var(--red-bg)"; } });
      const fb = $("#fb");
      fb.classList.remove("hide");
      fb.innerHTML = `<div class="${ok ? "note-strip" : "warn-strip"}" style="margin-top:12px">${ok ? "Correct." : "Not quite — the answer is " + "ABCD"[q.a] + "."} ${ok ? "Now check the method matches yours." : "Work through the method below."}</div>
        ${q.m ? `<div class="card" style="margin-top:12px;background:var(--tint)"><b class="small">The method</b><ol class="steps">${q.m.map((s, si) => `<li class="mstep hide" data-si="${si}">${esc(s)}</li>`).join("")}</ol><button class="btn sm" id="reveal">Show first step</button></div>` : `<div class="rv" style="margin-top:12px"><div class="ex">${esc(q.e)}</div></div>`}
        <p class="tiny muted" style="margin:10px 0 0">Concept: ${esc(CONCEPTS[q.c] || q.c)} · Workbook ${esc(q.pg)} (${e.wb})</p>`;
      const rv = $("#reveal");
      if (rv) rv.onclick = () => {
        const steps = $$(".mstep", fb);
        if (state.revealed < steps.length) { steps[state.revealed].classList.remove("hide"); state.revealed++; rv.textContent = state.revealed < steps.length ? "Next step" : "All steps shown"; if (state.revealed >= steps.length) rv.disabled = true; }
      };
      $("#scoreLine").textContent = `Solved ${state.done} · ${state.right} right`;
      $("#nextQ").disabled = false;
    });
    $("#nextQ").onclick = () => { if (state.i < state.list.length - 1) { state.i++; practice(); } else summary(); };
  }

  function summary() {
    $("#app").innerHTML = `
      <a class="backlink" href="exam.html?exam=${ex}">← ${e.short} hub</a>
      <div class="card" style="max-width:640px;margin:14px auto 0;text-align:center">
        <h1 style="font-size:30px">Set complete</h1>
        <p class="muted">${state.right} of ${state.done} right.</p>
        <div class="ctas" style="justify-content:center"><button class="btn pri" id="again">Another set</button><a class="btn" href="exam.html?exam=${ex}">Back to the hub</a></div>
        ${state.right < state.done ? `<p class="small muted" style="margin-top:14px">Tip: retry the ones you missed after re-reading the workbook pages shown under each method.</p>` : `<p class="small" style="margin-top:14px;color:var(--ok);font-weight:700">Clean sweep. Move up a difficulty.</p>`}
      </div>`;
    $("#again").onclick = ladder;
  }
  pool.length ? ladder() : ($("#app").innerHTML = `<div class="card"><p>No numericals in the bank for this exam yet.</p></div>`);
})();

/* Tickmark (Instinct build) — test console: interstitial, timer, palette, keyboard, resume. */
"use strict";
(() => {
  const { $, $$, esc } = UI;
  let T = Engine.loadActive();
  if (!T || !T.qs || !T.qs.length) { location.href = "index.html"; return; }
  const e = EXAMS[T.ex];
  document.title = `${T.title} · ${e.code} — Tickmark`;
  let tick = null, qStart = Date.now(), started = !!T.started, modalPause = 0;

  const persist = () => Engine.saveActive(T);
  function accrueTime() { const now = Date.now(); T.times[T.cur] = (T.times[T.cur] || 0) + Math.round((now - qStart) / 1e3); qStart = now; }

  /* ---------- interstitial ---------- */
  function intro() {
    document.getElementById("app").innerHTML = `
    <header class="hd"><div class="wrap"><a class="backlink" href="exam.html?exam=${T.ex}">← ${e.short} hub</a></div></header>
    <div class="band"><div class="wrap"><div class="card intro shadow">
      <span class="tag t-brand">${e.code}</span>
      <h1 style="font-size:clamp(26px,3.4vw,38px);margin:10px 0 4px">${esc(T.title)}</h1>
      <p class="muted">Read this before you start — it works exactly like the real exam.</p>
      <div class="facts">
        <div class="fact"><b>${T.qs.length}</b><span>questions</span></div>
        <div class="fact"><b>${T.minutes} min</b><span>time allowed</span></div>
        <div class="fact"><b>${e.neg ? "−" + e.neg : "None"}</b><span>per wrong answer</span></div>
        <div class="fact"><b>${e.pass}%</b><span>to pass the real exam</span></div>
      </div>
      <ul class="muted" style="padding-left:20px;margin:0 0 18px">
        <li>No right or wrong answers are shown while you answer. Your score comes at the end.</li>
        <li>Answers save as you go. Close the tab and you can resume where you stopped.</li>
        <li>Use <span class="kbd">1</span>–<span class="kbd">4</span> to answer, <span class="kbd">←</span> <span class="kbd">→</span> to move, <span class="kbd">M</span> to mark for review, <span class="kbd">S</span> to skip.</li>
        ${e.neg ? `<li>Negative marking applies. Skipping costs nothing; a wrong answer costs ${e.neg}.</li>` : ""}
      </ul>
      <div class="ctas"><button class="btn pri" id="go" style="min-width:200px;min-height:54px;font-size:17px">Press Go to start</button><a class="btn" href="exam.html?exam=${T.ex}">Not now</a></div>
    </div></div></div>`;
    $("#go").onclick = () => {
      T.started = true; T.start = Date.now(); T.end = Date.now() + T.minutes * 6e4; T.seen[0] = true; persist();
      render();
    };
  }

  /* ---------- console ---------- */
  function render() {
    document.getElementById("app").innerHTML = `
    <div class="ctop"><div class="wrap">
      <a class="backlink" href="#" id="backLink">← Pause & exit</a>
      <h1>${e.code} · ${esc(T.title)}<small>${T.qs.length} questions · ${e.neg ? "−0.10 per wrong answer" : "no negative marking"} · answers after submit</small></h1>
      <div class="timer" id="timer" role="timer" aria-live="off">--:--</div>
      <button class="btn sm tool" id="calcBtn" title="On-screen calculator, like the real exam">⌗ Calc</button>
      <button class="btn sm tool" id="repBtn" title="Report an issue with this question">⚑ Report</button>
      <button class="btn sm palbtn" id="palToggle">All questions</button>
      <button class="btn pri sm" id="submitBtn">Submit</button>
    </div></div>
    <div class="wrap console">
      <div class="card" id="sheet"></div>
      <aside class="card pal" id="pal" aria-label="Question palette">
        <h3>Questions</h3><div class="cnts" id="cnts"></div><div class="cells" id="cells"></div>
        <div class="legend">
          <span><i style="background:var(--brand)"></i>Answered</span>
          <span><i style="background:var(--amber-bg);border:1.5px solid var(--amber)"></i>Seen, skipped</span>
          <span><i style="background:var(--card);border:1.5px solid var(--line-2)"></i>Not seen</span>
          <span><i style="background:var(--blue)"></i>Marked</span>
        </div>
        <button class="btn sm palbtn" style="margin-top:12px;width:100%" id="palClose">Close</button>
      </aside>
    </div>`;
    $("#backLink").onclick = ev => { ev.preventDefault(); pauseExit(); };
    $("#submitBtn").onclick = () => confirmSubmit(false);
    $("#palToggle").onclick = () => $("#pal").classList.add("open");
    $("#palClose").onclick = () => $("#pal").classList.remove("open");
    $("#calcBtn").onclick = openCalc;
    $("#repBtn").onclick = openReport;
    qStart = Date.now();
    drawQ(); drawPal();
    timerTick(); tick = setInterval(timerTick, 1000);
  }

  function drawQ() {
    const q = T.qs[T.cur], i = T.cur;
    const parts = q.q.split("\n").map(l => /^Statement [A-D]:/.test(l) ? `<p class="stmt">${esc(l)}</p>` : `<p>${esc(l)}</p>`).join("");
    $("#sheet").innerHTML = `
      <div class="qmeta"><span>Question <b>${i + 1}</b> of ${T.qs.length}</span><span class="tag t-neutral">Ch ${q.ch} · ${esc(CHAPTERS[T.ex][q.ch])}</span><span class="tag ${q.d >= 3 ? "t-warn" : "t-neutral"}">${DIFF[q.d]}${q.n ? " · Numerical" : ""}</span></div>
      <div class="qtext">${parts}</div>
      ${q.o.map((o, k) => `<button class="opt ${T.ans[i] === k ? "sel" : ""}" data-k="${k}" aria-pressed="${T.ans[i] === k}"><span class="k">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}
      <div class="small muted" style="min-height:22px;margin:2px 0 10px">${T.ans[i] !== null ? `Your answer: <b style="color:var(--brand)">${"ABCD"[T.ans[i]]}</b> · tap it again to clear` : "Not answered yet"}</div>
      <div class="cnav">
        <button class="btn sm" id="prevB" ${i === 0 ? "disabled" : ""}>← Previous</button>
        <button class="btn sm" id="markB" aria-pressed="${T.mark[i]}">${T.mark[i] ? "★ Marked" : "☆ Mark for review"}</button>
        <span class="grow"></span>
        <button class="btn sm ghost" id="skipB">Skip <span class="kbd">S</span></button>
        <button class="btn pri sm" id="nextB">${i === T.qs.length - 1 ? "Review & submit" : "Next →"}</button>
      </div>`;
    $$("#sheet .opt").forEach(b => b.onclick = () => { const k = +b.dataset.k; T.ans[i] = T.ans[i] === k ? null : k; persist(); drawQ(); drawPal(); });
    $("#prevB").onclick = () => go(i - 1);
    $("#markB").onclick = () => { T.mark[i] = !T.mark[i]; persist(); drawQ(); drawPal(); };
    $("#skipB").onclick = () => go(Math.min(T.qs.length - 1, i + 1));
    $("#nextB").onclick = () => i === T.qs.length - 1 ? confirmSubmit(false) : go(i + 1);
  }

  function go(i) {
    accrueTime();
    T.cur = Math.max(0, Math.min(T.qs.length - 1, i));
    T.seen[T.cur] = true; persist();
    drawQ(); drawPal();
    $("#pal").classList.remove("open");
    window.scrollTo({ top: 0 });
  }

  function drawPal() {
    const a = T.ans.filter(x => x !== null).length;
    const s = T.seen.filter((x, i) => x && T.ans[i] === null).length;
    const m = T.mark.filter(Boolean).length;
    $("#cnts").innerHTML = `<div class="cnt">Answered<b>${a}</b></div><div class="cnt">Skipped<b>${s}</b></div><div class="cnt">Marked<b>${m}</b></div><div class="cnt">Not seen<b>${T.qs.length - T.seen.filter(Boolean).length}</b></div>`;
    $("#cells").innerHTML = T.qs.map((q, i) => `<button class="cell ${T.ans[i] !== null ? "ans" : T.seen[i] ? "skp" : ""} ${T.mark[i] ? "mrk" : ""} ${i === T.cur ? "cur" : ""}" data-i="${i}" aria-label="Question ${i + 1}${T.ans[i] !== null ? ", answered" : T.seen[i] ? ", skipped" : ", not seen"}${T.mark[i] ? ", marked" : ""}">${i + 1}</button>`).join("");
    $$("#cells .cell").forEach(c => c.onclick = () => go(+c.dataset.i));
  }

  function timerTick() {
    if (!$("#timer")) return;
    const left = Math.max(0, T.end - Date.now() - modalPause), s = Math.round(left / 1e3);
    const t = $("#timer");
    t.textContent = fmtH(s);
    t.classList.toggle("low", s < 300 && modalPause === 0);
    t.classList.toggle("paused", modalPause > 0);
    if (left <= 0) finish(true);
  }
  const fmtH = s => s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  /* pause timer while a modal is up (matches Claude's P2 behaviour) or tab hidden */
  let pauseStart = null;
  function pauseOn() { if (pauseStart === null && T.end) pauseStart = Date.now(); }
  function pauseOff() { if (pauseStart !== null) { if (T.end) T.end += Date.now() - pauseStart; pauseStart = null; persist(); } }
  document.addEventListener("visibilitychange", () => { document.hidden ? pauseOn() : pauseOff(); });
  /* any modal closed by backdrop/Escape still unpauses the clock */
  setInterval(() => { if (pauseStart !== null && !document.querySelector("#modal.on")) pauseOff(); }, 700);

  /* ---------- on-screen calculator (the real NISM exam provides one) ---------- */
  function openCalc() {
    const mb = UI.modal(`<h3 style="font-size:20px;margin-bottom:10px">Calculator</h3>
      <div id="calcd" style="font-family:var(--mono);font-size:26px;text-align:right;background:var(--paper);border:1.5px solid var(--line);border-radius:10px;padding:10px 14px;min-height:52px;word-break:break-all">0</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px" id="calck">
        ${["C","Del","(",")","7","8","9","÷","4","5","6","×","1","2","3","−","0",".","=","+"].map(k => `<button class="btn ${k === "=" ? "pri" : ""}" data-k="${k}" style="min-height:48px;font-size:17px">${k}</button>`).join("")}
      </div>
      <p class="tiny muted" style="margin:10px 0 0">Same as the exam centre's on-screen calculator. The clock keeps running.</p>`);
    let expr = "";
    const d = $("#calcd", mb);
    const show = () => { d.textContent = expr || "0"; };
    $$("#calck button", mb).forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      if (k === "C") expr = "";
      else if (k === "Del") expr = expr.slice(0, -1);
      else if (k === "=") {
        const js = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
        if (/^[0-9+\-*/.() ]+$/.test(js)) { try { const v = Function("" + "'use strict';return (" + js + ")")(); expr = (v === undefined || !isFinite(v)) ? "Error" : String(Math.round(v * 1e6) / 1e6); } catch (e) { expr = "Error"; } } else expr = "Error";
        if (expr === "Error") { show(); expr = ""; return; }
      } else { if (expr === "Error") expr = ""; expr += k; }
      show();
    });
  }

  /* ---------- report a question (pauses the clock) ---------- */
  function openReport() {
    accrueTime(); pauseOn();
    const q = T.qs[T.cur];
    const mb = UI.modal(`<h3 style="font-size:20px;margin-bottom:6px">Report question ${T.cur + 1}</h3>
      <p class="muted small" style="margin:0 0 12px">The clock is paused while you write. Tell us what's wrong — a wrong answer key, a typo, an unclear question, anything.</p>
      <textarea id="repTxt" class="inp" rows="4" placeholder="What looks wrong?" style="width:100%;resize:vertical"></textarea>
      <div class="ctas" style="margin-top:12px"><button class="btn pri" id="repSend">Send report</button><button class="btn" id="repCancel">Cancel</button></div>`);
    $("#repCancel", mb).onclick = () => { UI.closeModal(); };
    $("#repSend", mb).onclick = () => {
      const text = $("#repTxt", mb).value.trim();
      if (!text) { UI.toast("Write a line about the issue first"); return; }
      Engine.saveReport({ qid: q.id, ex: T.ex, kind: T.cfg.kind, qno: T.cur + 1, text, source: "test" });
      UI.closeModal(); UI.toast("Report sent — thank you. We review every one.");
    };
    setTimeout(() => $("#repTxt", mb).focus(), 60);
  }

  function pauseExit() {
    accrueTime(); pauseOn();
    const mb = UI.modal(`<h3 style="font-size:22px">Pause and exit?</h3>
      <p class="muted" style="margin:10px 0 16px">Your answers are saved and the timer is paused. You can resume any time from the exam hub.</p>
      <div class="ctas"><a class="btn pri" href="exam.html?exam=${T.ex}" id="exitYes">Save & exit</a><button class="btn" id="exitNo">Keep answering</button></div>`);
    $("#exitNo", mb).onclick = () => { UI.closeModal(); pauseOff(); qStart = Date.now(); };
    $("#exitYes", mb).onclick = () => { persist(); };
  }

  function confirmSubmit(auto) {
    if (auto) { finish(true); return; }
    accrueTime(); pauseOn();
    const un = T.ans.filter(x => x === null).length, m = T.mark.filter(Boolean).length;
    const mb = UI.modal(`<h3 style="font-size:22px">Submit your test?</h3>
      <p class="muted" style="margin:10px 0 16px">${un ? `<b>${un}</b> question${un > 1 ? "s are" : " is"} unanswered. ` : "All questions answered. "}${m ? `<b>${m}</b> marked for review. ` : ""}You can't change answers after submitting.</p>
      <div class="ctas"><button class="btn pri" id="yesSub">Submit test</button><button class="btn" id="noSub">Keep going</button></div>`);
    $("#noSub", mb).onclick = () => { UI.closeModal(); pauseOff(); qStart = Date.now(); };
    $("#yesSub", mb).onclick = () => { UI.closeModal(); finish(false); };
  }

  function finish(auto) {
    clearInterval(tick); accrueTime();
    const R = Engine.score(T);
    R.autoSubmitted = auto;
    const saved = Engine.saveAttempt(R);
    Engine.clearActive();
    location.href = "results.html?id=" + saved.id;
  }

  document.addEventListener("keydown", ev => {
    if (!T || !T.started || $("#modal.on")) return;
    const k = ev.key.toLowerCase();
    if (["1", "2", "3", "4"].includes(k)) { const idx = +k - 1; if (idx < T.qs[T.cur].o.length) { T.ans[T.cur] = T.ans[T.cur] === idx ? null : idx; persist(); drawQ(); drawPal(); } }
    else if (k === "arrowright") go(Math.min(T.qs.length - 1, T.cur + 1));
    else if (k === "arrowleft") go(Math.max(0, T.cur - 1));
    else if (k === "m") { T.mark[T.cur] = !T.mark[T.cur]; persist(); drawQ(); drawPal(); }
    else if (k === "s") go(Math.min(T.qs.length - 1, T.cur + 1));
  });

  /* leaving the page pauses the clock: store remaining time, not an absolute end */
  window.addEventListener("pagehide", () => {
    if (T && T.started && T.end) {
      accrueTime();
      const now = pauseStart !== null ? pauseStart : Date.now();
      T.left = Math.max(0, Math.round((T.end - now) / 1e3));
      T.end = null;
      persist();
    }
  });
  window.addEventListener("beforeunload", () => { if (T && T.started) persist(); });

  /* ---------- resume: every return to a started test lands here, clock stopped ---------- */
  function resumeIntro() {
    const left = T.left != null ? T.left : Math.max(0, Math.round(((T.end || Date.now()) - Date.now()) / 1e3));
    const answered = T.ans.filter(x => x !== null).length;
    document.getElementById("app").innerHTML = `
    <header class="hd"><div class="wrap"><a class="backlink" href="exam.html?exam=${T.ex}">← ${e.short} hub</a></div></header>
    <div class="band"><div class="wrap"><div class="card intro shadow">
      <span class="tag t-brand">${e.code}</span>
      <h1 style="font-size:clamp(26px,3.4vw,38px);margin:10px 0 4px">Welcome back</h1>
      <p class="muted">Your answers were saved and the timer paused when you left.</p>
      <div class="facts">
        <div class="fact"><b>${answered}</b><span>of ${T.qs.length} answered</span></div>
        <div class="fact"><b>${fmtH(left)}</b><span>time left</span></div>
        <div class="fact"><b>${T.cur + 1}</b><span>question you were on</span></div>
      </div>
      ${left <= 0 ? `<div class="warn-strip">Time ran out while you were away — resuming will submit with the answers you had marked.</div>` : ""}
      <div class="ctas"><button class="btn pri" id="resumeGo" style="min-width:200px;min-height:54px;font-size:17px">Resume the test</button><a class="btn" href="exam.html?exam=${T.ex}">Back to the hub</a></div>
    </div></div></div>`;
    $("#resumeGo").onclick = () => {
      T.end = Date.now() + left * 1e3; T.left = null; qStart = Date.now(); persist();
      if (left <= 0) { finish(true); return; }
      render();
    };
  }

  started ? resumeIntro() : intro();
})();

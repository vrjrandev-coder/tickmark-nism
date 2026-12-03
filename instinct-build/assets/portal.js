/* Tickmark (Instinct build) — My tests portal (post-login home). */
"use strict";
(() => {
  const { $, $$, esc, barCol } = UI;
  const u = Auth.user();
  if (!u) { location.href = "login.html"; return; }
  document.getElementById("hd").innerHTML = UI.header("myexams");
  document.getElementById("ft").innerHTML = UI.footer();
  document.title = "My exams — Tickmark";

  const attempts = Engine.attempts();
  const active = Engine.loadActive();
  const anyAccess = Engine.access("mfd") || Engine.access("pms");
  const first = esc(u.name.split(" ")[0]);

  /* next best action */
  let next;
  if (active && active.qs && active.qs.length && !(active.cfg && active.cfg.kind === "free")) {
    next = { h: "Resume your test", p: `<b>${esc(active.title)}</b> — question ${active.cur + 1} of ${active.qs.length}, answers saved, timer paused.`, b: "Resume", href: "test.html" };
  } else if (attempts.length) {
    const last = attempts[attempts.length - 1];
    const weak = Object.keys(last.cs || {}).filter(c => last.cs[c].c < last.cs[c].t);
    next = weak.length
      ? { h: "Fix what you missed", p: `Your last ${esc(last.title)} left <b>${weak.length} concept(s)</b> uncovered. A corrective test rebuilds them with fresh questions.`, b: "Open " + EXAMS[last.ex].short + " hub", href: "dashboard.html?exam=" + last.ex }
      : { h: "Keep the streak going", p: `Last test: <b>${esc(last.title)}</b>, ${last.net}/${last.total}. No gaps found — take the next mock or a harder custom set.`, b: "Open " + EXAMS[last.ex].short + " hub", href: "dashboard.html?exam=" + last.ex };
  } else {
    next = { h: "Take your first test", p: "The free 20-question test is the full product experience: exam conditions, chapter scores, workbook pages to revise.", b: "Start free test", href: "index.html#free" };
  }

  const examCard = ex => {
    const e = EXAMS[ex], a = Engine.access(ex), at = attempts.filter(x => x.ex === ex), r = Engine.readiness(ex);
    const last = at.length ? at[at.length - 1] : null;
    return `<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:start;gap:10px">
        <div><span class="tag t-brand">${e.code}</span><h3 style="font-size:20px;margin:8px 0 2px">${e.name}</h3></div>
        ${r !== null ? UI.ring(r / 100, r >= e.pass ? "var(--ok)" : "var(--amber)", r + "%", "ready", 74) : ""}
      </div>
      <div class="small muted" style="margin:6px 0 12px">${at.length ? `${at.length} test(s) taken${last ? ` · last: <b class="num">${last.net}/${last.total} (${last.pct}%)</b>` : ""}` : "No tests yet"}</div>
      <div class="testrow" style="border:0;padding:0"><div class="ti">${a ? `<span class="tag t-ok">Active until ${UI.fmtDate(a)}</span>` : `<span class="tag t-warn">No active plan</span>`}</div>
      <a class="btn ${a ? "" : "pri"} sm" href="dashboard.html?exam=${ex}">${a ? "View tests" : "Preview & unlock"}</a></div>
    </div>`;
  };

  const recent = attempts.slice(-6).reverse();

  $("#app").innerHTML = `<div class="band"><div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:start;gap:12px;flex-wrap:wrap">
      <div><h1 style="font-size:clamp(26px,3.4vw,36px);margin:0">Hi, ${first}</h1>
      <p class="muted" style="margin:6px 0 0">${anyAccess ? "Pick up where you left off." : "You haven't picked a plan yet — everything starts with the free test."}</p></div>
      <button class="btn sm ghost" id="so">Log out</button>
    </div>

    <div class="card shadow" style="margin-top:20px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;border-left:5px solid var(--brand)">
      <div><h3 style="margin:0 0 4px">${next.h}</h3><p class="muted small" style="margin:0">${next.p}</p></div>
      <a class="btn pri" href="${next.href}">${next.b} <span class="arr">→</span></a>
    </div>

    <div class="g2" style="margin-top:20px">${examCard("mfd")}${examCard("pms")}</div>

    ${!anyAccess ? `<div class="card" style="margin-top:20px"><h3 style="margin:0 0 4px">Welcome to Tickmark</h3>
      <p class="muted small" style="margin:0 0 14px">Choose a plan when you're ready — or start with the free test. One-time payment, no auto-renewal, results stay saved after access ends.</p>
      <div class="g3">${["mfd", "pms", "both"].map(k => `<div class="card" style="background:var(--paper)"><b>${PLAN_NAME[k]}</b><div class="amt" style="font-size:26px;margin:6px 0 2px">₹${PRICES[k].week}</div><div class="per">7 days · about ₹${Math.round(PRICES[k].week / 7)} a day</div><button class="btn sm ${k === "both" ? "pri" : ""}" data-buy="${k}" style="margin-top:10px">Choose</button></div>`).join("")}</div>
      <p class="tiny muted" style="margin:12px 0 0">30-day plans and full pricing on the <a href="index.html#pricing">pricing section</a>. 50% refund within 24 hours (7-day) or 48 hours (30-day) if it's not for you.</p></div>` : ""}

    <div class="card" style="margin-top:20px">
      <h3 style="margin:0 0 10px">Recent results</h3>
      ${recent.length ? recent.map(a => `<div class="testrow"><div class="ti"><b>${esc(a.title)}</b><div class="meta">${EXAMS[a.ex].code} · ${UI.fmtDate(a.at)} · ${a.c} correct, ${a.w} wrong, ${a.sk} skipped</div></div>
        <div style="display:flex;align-items:center;gap:10px"><b class="num" style="font-size:17px">${a.net}/${a.total}</b><span class="tag ${a.pass ? "t-ok" : "t-bad"}">${a.pass ? "Pass" : a.pct + "%"}</span><a class="btn sm" href="results.html?id=${a.id}">Review</a></div></div>`).join("")
      : `<div style="text-align:center;padding:22px 10px"><p class="muted" style="margin:0 0 12px">Nothing here yet — your scores land here after your first test.</p><a class="btn pri" href="index.html#free">Take your first mock</a></div>`}
    </div>
  </div></div>`;

  $("#so").onclick = () => { Auth.signOut(); location.href = "index.html"; };
  $$("[data-buy]").forEach(b => b.onclick = () => UI.checkout(b.dataset.buy, "week"));
})();

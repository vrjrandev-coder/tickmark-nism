/* Tickmark (Instinct build) — test engine: building, scoring, persistence, analytics. */
"use strict";
const Engine = (() => {
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tmk2_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("tmk2_" + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem("tmk2_" + k); } catch (e) {} }
  };
  const rnd = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bank = ex => BANK.filter(q => q.ex === ex);
  const byId = id => BANK.find(q => q.id === id);
  const shuffleOpts = q => {
    const isSt = q.o[0] === ST[0];
    const ord = isSt ? [0, 1, 2, 3] : rnd([0, 1, 2, 3]);
    return { ...q, o: ord.map(i => q.o[i]), a: ord.indexOf(q.a) };
  };

  /* cfg: {ex, kind, title, chapters?, diffs?, types? ('all'|'num'|'theory'), count?, minutes?, ids?} */
  function buildTest(cfg) {
    let pool = cfg.ids ? cfg.ids.map(byId).filter(Boolean) : bank(cfg.ex);
    if (cfg.chapters && cfg.chapters.length) pool = pool.filter(q => cfg.chapters.includes(q.ch));
    if (cfg.diffs && cfg.diffs.length) pool = pool.filter(q => cfg.diffs.includes(q.d));
    if (cfg.types === "num") pool = pool.filter(q => q.n);
    if (cfg.types === "theory") pool = pool.filter(q => !q.n);
    let qs = rnd(pool.map(shuffleOpts));
    if (cfg.count && qs.length > cfg.count) qs = qs.slice(0, cfg.count);
    const minutes = cfg.minutes || Math.max(5, Math.ceil(qs.length * 1.2));
    return {
      v: 1, cfg, title: cfg.title, ex: cfg.ex, qs,
      ans: Array(qs.length).fill(null), mark: Array(qs.length).fill(false),
      seen: Array(qs.length).fill(false), times: Array(qs.length).fill(0),
      cur: 0, end: Date.now() + minutes * 6e4, minutes, start: Date.now(), pausedAt: null
    };
  }

  /* Corrective test: concepts the user got wrong or skipped in the given attempt,
     sourced from same-concept questions NOT answered correctly (variations preferred). */
  /* Accepts either a live scored test (qs = shuffled question objects) or a saved
     attempt record (qs = ids, correct = shuffled correct indices). */
  function buildCorrective(attempt) {
    const weakConcepts = new Set(); const correctIds = new Set();
    attempt.qs.forEach((entry, i) => {
      const q = typeof entry === "string" ? byId(entry) : entry;
      if (!q) return;
      const correct = typeof entry === "string" ? attempt.correct[i] : q.a;
      if (attempt.ans[i] === correct) correctIds.add(q.id); else weakConcepts.add(q.c);
    });
    if (!weakConcepts.size) return null;
    const pool = bank(attempt.ex).filter(q => weakConcepts.has(q.c) && !correctIds.has(q.id));
    const unseen = pool.filter(q => !attempt.qs.some(aq => aq.id === q.id));
    const chosen = (unseen.length ? rnd(unseen) : rnd(pool)).slice(0, Math.min(20, pool.length || 0));
    if (!chosen.length) return null;
    return buildTest({
      ex: attempt.ex, kind: "corrective",
      title: "Your corrective test",
      ids: chosen.map(q => q.id),
      minutes: Math.max(5, Math.ceil(chosen.length * 1.5))
    });
  }

  function score(T) {
    const e = EXAMS[T.ex]; let c = 0, w = 0, sk = 0;
    const chs = {}, ds = {}, cs = {};
    T.qs.forEach((q, i) => {
      const r = T.ans[i] === null ? "s" : T.ans[i] === q.a ? "c" : "w";
      r === "c" ? c++ : r === "w" ? w++ : sk++;
      (chs[q.ch] = chs[q.ch] || { t: 0, c: 0, w: 0, s: 0 })[r === "c" ? "c" : r === "w" ? "w" : "s"]++; chs[q.ch].t++;
      (ds[q.d] = ds[q.d] || { t: 0, c: 0 }).t++; if (r === "c") ds[q.d].c++;
      (cs[q.c] = cs[q.c] || { t: 0, c: 0 }).t++; if (r === "c") cs[q.c].c++;
    });
    const n = T.qs.length, neg = +(w * e.neg).toFixed(2), net = +(c - neg).toFixed(2);
    const pct = Math.round(net / n * 1000) / 10;
    return {
      ...T, c, w, sk, neg, net, pct, chs, ds, cs,
      taken: Math.round((Date.now() - T.start) / 1e3),
      pass: pct >= e.pass, finishedAt: Date.now()
    };
  }

  /* attempts history */
  const attempts = () => store.get("attempts", []);
  function saveAttempt(R) {
    const a = attempts();
    a.push({ id: "a" + Date.now(), ex: R.ex, kind: R.cfg.kind, title: R.title, net: R.net, neg: R.neg, total: R.qs.length, pct: R.pct, pass: R.pass, c: R.c, w: R.w, sk: R.sk, taken: R.taken, minutes: R.minutes, at: R.finishedAt, chs: R.chs, cs: R.cs, qs: R.qs, qids: R.qs.map(q => q.id), ans: R.ans, times: R.times, correct: R.qs.map(q => q.a), auto: !!R.autoSubmitted });
    store.set("attempts", a);
    return a[a.length - 1];
  }
  const getAttempt = id => attempts().find(a => a.id === id);

  /* Concept mastery across attempts, recency-weighted (last 3 attempts: .5/.3/.2 within each concept). */
  function conceptMastery(ex) {
    const list = attempts().filter(a => a.ex === ex).slice().reverse();
    const out = {};
    const perAttempt = list.map(a => a.cs || {});
    for (const cs of perAttempt) for (const c in cs) out[c] = out[c] || [];
    list.forEach(a => { for (const c in out) out[c].push(a.cs && a.cs[c] ? a.cs[c] : null); });
    const res = {};
    for (const c in out) {
      const seen = out[c].filter(Boolean).slice(0, 3);
      if (!seen.length) continue;
      const wts = [0.5, 0.3, 0.2].slice(0, seen.length);
      const W = wts.reduce((x, y) => x + y, 0);
      let p = 0, t = 0;
      seen.forEach((s, i) => { p += wts[i] * (s.c / s.t); t += s.t; });
      res[c] = { p: p / W, n: t };
    }
    return res;
  }
  function chapterMastery(ex) {
    const cm = conceptMastery(ex), out = {};
    for (let ch = 1; ch <= 12; ch++) {
      const cs = bank(ex).filter(q => q.ch === ch).map(q => q.c);
      const uniq = [...new Set(cs)];
      const have = uniq.filter(c => cm[c]);
      if (!have.length) { out[ch] = null; continue; }
      out[ch] = have.reduce((x, c) => x + cm[c].p, 0) / have.length;
    }
    return out;
  }
  /* Exam readiness 0–100: average chapter mastery (untested chapters count as 0), scaled to pass mark context. */
  function readiness(ex) {
    const chm = chapterMastery(ex);
    const vals = Object.values(chm).map(v => v === null ? 0 : v);
    const testedFrac = Object.values(chm).filter(v => v !== null).length / 12;
    if (!testedFrac) return null;
    const avg = vals.reduce((a, b) => a + b, 0) / 12;
    return Math.round(avg * 100 * (0.6 + 0.4 * testedFrac));
  }

  /* access (prototype: unlock-for-testing) */
  const access = ex => { const a = store.get("access", {}); const t = Math.max(a[ex] || 0, a.both || 0); return t > Date.now() ? t : 0; };
  const grantAccess = (plan, per) => { const a = store.get("access", {}); a[plan] = Date.now() + (per === "week" ? 7 : 30) * 864e5; store.set("access", a); };

  /* question reports (prototype: stored locally, reviewed on export) */
  const reports = () => store.get("reports", []);
  function saveReport(r) { const a = reports(); a.push({ ...r, at: Date.now() }); store.set("reports", a); return a.length; }

  /* in-progress test */
  const saveActive = T => store.set("active", T);
  const loadActive = () => store.get("active", null);
  const clearActive = () => store.del("active");

  /* rank: honest gating. Real percentile needs a backend; we only ever show labelled previews. */
  const RANK_MIN_ATTEMPTS = 30;
  function rankInfo(testKey) {
    const sameTest = attempts().filter(a => (a.ex + ":" + a.kind) === testKey);
    return { n: sameTest.length, ready: sameTest.length >= RANK_MIN_ATTEMPTS, needed: RANK_MIN_ATTEMPTS };
  }

  return { store, rnd, bank, byId, shuffleOpts, buildTest, buildCorrective, score, attempts, saveAttempt, getAttempt, conceptMastery, chapterMastery, readiness, access, grantAccess, saveActive, loadActive, clearActive, rankInfo, RANK_MIN_ATTEMPTS, reports, saveReport };
})();

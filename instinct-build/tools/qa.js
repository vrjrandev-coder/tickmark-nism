/* QA harness: structural checks + paper-draw invariants. Run: node tools/qa.js */
"use strict";
const fs = require("fs");
const bankSrc = fs.readFileSync("assets/bank.js", "utf8");
const dataSrc = fs.readFileSync("assets/data.js", "utf8");
const engineSrc = fs.readFileSync("assets/engine.js", "utf8");
const sandbox = { localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }, console };
new Function("sandbox", `with(sandbox){ ${bankSrc}; ${dataSrc}; ${engineSrc}; return {BANK, CONCEPTS, CH_PAGES, CHAPTERS, Engine, ST}; }`)(sandbox);
const { BANK, CONCEPTS, CH_PAGES, CHAPTERS, Engine, ST } = new Function(`${bankSrc}; ${dataSrc}; ${engineSrc}; return {BANK, CONCEPTS, CH_PAGES, CHAPTERS, Engine, ST};`)();

const errs = [];
const ids = new Set();
for (const q of BANK) {
  const at = `${q.id} (${q.ex} ch${q.ch})`;
  if (ids.has(q.id)) errs.push(`${at}: duplicate id`);
  ids.add(q.id);
  if (!["pms", "mfd"].includes(q.ex)) errs.push(`${at}: bad ex`);
  if (!(q.ch >= 1 && q.ch <= 12)) errs.push(`${at}: bad chapter`);
  if (!(q.d >= 1 && q.d <= 4)) errs.push(`${at}: bad difficulty`);
  if (!CONCEPTS[q.c]) errs.push(`${at}: unknown concept ${q.c}`);
  const isBase = /^[PMV]\d+$/.test(q.id);
  if (!isBase && q.pg !== CH_PAGES[q.ex][q.ch]) errs.push(`${at}: pg "${q.pg}" != chapter range "${CH_PAGES[q.ex][q.ch]}"`);
  if (isBase) { const cr = CH_PAGES[q.ex][q.ch].match(/(\d+)\D+(\d+)/); const ns = q.pg.match(/\d+/g).map(Number); if (Math.min(...ns) < +cr[1] || Math.max(...ns) > +cr[2]) errs.push(`${at}: pg ${q.pg} outside ${CH_PAGES[q.ex][q.ch]}`); }
  if (!Array.isArray(q.o) || q.o.length !== 4) errs.push(`${at}: options != 4`);
  else {
    const stq = q.o[0] === ST[0];
    if (new Set(q.o).size !== 4 && !stq) errs.push(`${at}: duplicate options`);
  }
  if (!(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3)) errs.push(`${at}: bad answer index`);
  if (!q.q || !q.e) errs.push(`${at}: missing question/explanation`);
  if (q.n) { if (!Array.isArray(q.m) || q.m.length < 2) errs.push(`${at}: numerical missing method steps`); }
  else if (q.m) errs.push(`${at}: method steps on non-numerical`);
}
console.log("STRUCTURE:", errs.length ? errs.slice(0, 30).join("\n") : "clean (" + BANK.length + " questions)");

/* Paper-draw invariants */
function draws(ex, kind, count, cap, n) {
  const bad = [];
  const mixSum = { 1: 0, 2: 0, 3: 0, 4: 0 };
  for (let i = 0; i < n; i++) {
    const p = Engine.pickPaper(ex, count, cap);
    const at = `${ex}/${kind} draw ${i}`;
    if (p.length !== Engine.paperSize(ex, count, cap)) bad.push(`${at}: size ${p.length}`);
    if (p.filter(q => q.n).length > cap) bad.push(`${at}: numericals ${p.filter(q => q.n).length} > cap ${cap}`);
    if (new Set(p.map(q => q.id)).size !== p.length) bad.push(`${at}: duplicate questions`);
    const want = [2, 4, 1, 3].filter(d => p.some(q => q.d === d));
    for (let k = 0; k < want.length; k++) if (p[k].d !== want[k]) { bad.push(`${at}: opening order broken at pos ${k} (d${p[k].d}, wanted d${want[k]})`); break; }
    for (const d of [1, 2, 3, 4]) mixSum[d] += p.filter(q => q.d === d).length / p.length;
    const chCount = {}; p.forEach(q => chCount[q.ch] = (chCount[q.ch] || 0) + 1);
    const top = Math.max(...Object.values(chCount)) / p.length;
    if (top > 0.30) bad.push(`${at}: chapter clump ${(top * 100).toFixed(0)}%`);
  }
  const mix = [1, 2, 3, 4].map(d => (100 * mixSum[d] / n).toFixed(1) + "%").join("/");
  console.log(`DRAW ${ex}/${kind} x${n}: mix d1-d4 avg ${mix} | ${bad.length ? bad.slice(0, 8).join(" ; ") : "all invariants held"}`);
  return bad.length;
}
let drawBad = 0;
for (const ex of ["pms", "mfd"]) {
  drawBad += draws(ex, "free20", 20, 2, 300);
  drawBad += draws(ex, "mini50", 50, ex === "mfd" ? 3 : 4, 200);
  drawBad += draws(ex, "full100", 100, ex === "mfd" ? 5 : 7, 200);
}
console.log("DRAW TOTAL FAILURES:", drawBad);

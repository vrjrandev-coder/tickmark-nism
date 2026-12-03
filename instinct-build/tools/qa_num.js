/* Numerical audit: does the correct option's value appear in the method/explanation? */
"use strict";
const fs = require("fs");
const { BANK } = new Function(fs.readFileSync("assets/bank.js","utf8")+"; return {BANK};")();
function norm(s) {
  const out = [];
  const re = /(-?\d[\d,]*(?:\.\d+)?)\s*(lakh|crore|%|units?|times|x)?/gi;
  let m;
  while ((m = re.exec(s))) {
    let v = parseFloat(m[1].replace(/,/g, ""));
    const u = (m[2] || "").toLowerCase();
    if (u === "lakh") v *= 1e5;
    if (u === "crore") v *= 1e7;
    out.push(v);
  }
  return out;
}
const flagged = [];
let checked = 0, conceptual = 0;
for (const q of BANK.filter(q => q.n)) {
  const ans = norm(q.o[q.a]);
  if (!ans.length) { flagged.push(`${q.id}: unparseable option "${q.o[q.a]}"`); continue; }
  const a = ans[0];
  const hay = norm((q.m || []).join(" ") + " " + q.e);
  const hit = hay.some(v => Math.abs(v - a) <= Math.max(Math.abs(a) * 0.02, 0.06));
  if (hit) checked++;
  else {
    // options expressed as ranges/approx may still be fine; flag for manual review
    flagged.push(`${q.id} (${q.c}): answer "${q.o[q.a]}" not found in method/explanation`);
  }
}
console.log(`numericals: ${BANK.filter(q=>q.n).length} | auto-verified: ${checked} | flagged: ${flagged.length}`);
console.log(flagged.join("\n"));
/* duplicate-option-value check across all numericals (an answer choice duplicated = broken question) */
for (const q of BANK.filter(q => q.n)) {
  const vals = q.o.map(o => norm(o)[0]);
  if (new Set(vals).size !== vals.length) console.log(`DUP OPTION VALUE: ${q.id} -> ${q.o.join(" | ")}`);
}

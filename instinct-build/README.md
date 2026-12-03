# Tickmark — Instinct build (Prototype V6)

A NISM exam-prep web app for **NISM V-A (Mutual Fund Distributors)** and **NISM XXI-A (PMS Distributors)**, built from scratch as a separate product. No code was taken from, or changed in, the earlier Claude prototypes (`tickmark-nism`, `instinct-claude-game`).

## Run it

No build step, no dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder: `python3 -m http.server 8000` then open http://localhost:8000

All state (attempts, progress, plan unlock) lives in the browser's localStorage. Use the "unlock for testing" path on any locked screen to preview paid features without payment.

## What's inside

| Page | Purpose |
|---|---|
| `index.html` | Landing: inline 20-question free test in the hero, features, pricing, FAQs |
| `select.html` | Select your exam: exam cards, 7/30-day pricing toggle, bundle deal |
| `dashboard.html` | Per-exam dashboard: dark sidebar, mini/full mocks, custom tests by difficulty, revision test, results, chapter notes |
| `test.html` | Exam console: timer, palette, mark-for-review, keyboard shortcuts, pause/resume, auto-submit |
| `results.html` | Score with negative-marking math, chapter/concept/difficulty breakdowns, per-question review with workbook page refs, corrective-test builder, rank estimate (clearly labelled sample data) |
| `numericals.html` | Step-by-step methods for every numerical type, with instant-feedback practice |
| `portal.html` | My exams: plan status, next action, recent results (demo login) |
| `assets/notes/` | 24 chapter-notes PDFs from an earlier round - currently unlinked; notes section ships empty until the owner supplies his own notes |

## Question bank

453 original questions per exam live (906 total), meeting the 450+ target: the user's own 61 restructured, plus new original questions, variations and numerical sets. No Pass4Sure or third-party question text is used.

## Limitations

- **V-A exam parameters not independently verified.** V-A config (100 Q, 2 hrs, 50% pass, no negative marking) was carried over from the earlier project's config. XXI-A parameters (100 Q, 2 hrs, 60% pass, −0.10/wrong... ) were verified against public sources (Taxmann blog). Verify V-A against nism.ac.in before launch.
- **Bank target met.** 453 questions per exam are live (target 450+). Production continues only if he wants deeper custom/revision pools beyond this.
- **No backend.** Accounts, sync across devices, real payments, and server-side analytics are out of scope for this prototype; the checkout is a labelled simulation.
- **Rank estimate** uses illustrative sample distributions, clearly labelled on screen; it is not live cohort data.
- **Workbook page references** reuse the mappings from the user's own bank (XXI-A Sept 2026 workbook, V-A March 2026 workbook) and should be re-checked when NISM issues new workbook versions.

## Docs

- `docs/AUDIT.md` — Phase 1 audit of both Claude prototypes
- `docs/DESIGN.md` — Phase 2 design rationale
- `docs/REVIEW.md` — Phase 4 independent consultancy review of V1 and the V2 fixes
- `docs/SCORECARD.md` — Phase 6 three-way weighted scorecard
- `CHANGELOG.md` — V1 → V2 changes

## QA pass (Dec 3)
- Structure: 906/906 clean (unique ids, 4 options, valid keys, concept labels, page refs inside chapter ranges). 6 inherited questions had chapter tags inconsistent with their original workbook page refs; re-chaptered to match the page refs. 330 new questions re-chaptered to the official chapter titles after a mapping audit (concept -> chapter taken from the original 61-question base bank).
- Answer keys: all 210 numericals machine-checked (correct option value must appear in the method/explanation: 207/210 auto-verified, 3 worded answers hand-checked); 16-numerical random sample re-derived independently, 0 errors.
- Test composition: 1,400 simulated paper draws (free 20, mini 50, full 100, both exams): numerical caps, opening order (medium/very hard/easy/hard), 25/40/25/10 difficulty mix and chapter spread held in 100% of draws.
- Regulatory facts spot-verified against SEBI and Income-tax sources: PMS min Rs 50 lakh (+ accredited/co-investment exemptions), opex cap 0.50% p.a. avg daily AUM excl. brokerage, no upfront fee, exit load 3/2/1/nil, equity STCG 20%, LTCG 12.5% above Rs 1.25 lakh, grandfathering to 31 Jan 2018, post-Apr-2023 debt funds at slab rate.
- Known watch items: (1) SEBI (Portfolio Managers) Regulations 2026 were notified Oct 2026 and take effect 1 Apr 2027 (PRIM/MF-only PMS at Rs 25 lakh min) - bank follows the current framework, matching the Sept 2026 workbook; revisit before that exam cycle. (2) The Income-tax Act 2025 renumbered capital-gains sections from Apr 2026 (111A -> 196, 112A -> 198); rates unchanged. Questions cite the old section numbers, which the workbooks may or may not have updated - verify against the next workbook editions.
- The "~16/20 free-test experience" is a design target from the owner, not a measured outcome. The composition engine is built to produce it; it stays a target until real user plays confirm the difficulty calibration.

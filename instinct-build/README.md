# Tickmark — Instinct build (Prototype V2)

A NISM exam-prep web app for **NISM V-A (Mutual Fund Distributors)** and **NISM XXI-A (PMS Distributors)**, built from scratch as a separate product. No code was taken from, or changed in, the earlier Claude prototypes (`tickmark-nism`, `instinct-claude-game`).

## Run it

No build step, no dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder: `python3 -m http.server 8000` then open http://localhost:8000

All state (attempts, progress, plan unlock) lives in the browser's localStorage. Use the "unlock for testing" path on any locked screen to preview paid features without payment.

## What's inside

| Page | Purpose |
|---|---|
| `index.html` | Landing: 3-question interactive sample, exam cards, pricing |
| `exam.html` | Per-exam hub: mocks, custom test builder, numericals ladder, corrective test, chapter mastery |
| `test.html` | Exam console: timer, palette, mark-for-review, keyboard shortcuts, pause/resume, auto-submit |
| `results.html` | Score with negative-marking math, chapter/concept/difficulty breakdowns, per-question review with workbook page refs, corrective-test builder, rank estimate (clearly labelled sample data) |
| `numericals.html` | Step-by-step methods for every numerical type, with instant-feedback practice |
| `progress.html` | Readiness score, score trend, weakest concepts, chapter map, streaks |

## Question bank

81 original questions: the user's own 61 (restructured with concept tags, difficulty, workbook page refs) plus 20 new variation questions (V1–V20) written for the corrective engine. No Pass4Sure or third-party question text is used.

## Limitations

- **V-A exam parameters not independently verified.** V-A config (100 Q, 2 hrs, 50% pass, no negative marking) was carried over from the earlier project's config. XXI-A parameters (100 Q, 2 hrs, 60% pass, −0.10/wrong... ) were verified against public sources (Taxmann blog). Verify V-A against nism.ac.in before launch.
- **Prototype bank size.** 81 questions per the current bank vs the 450/exam target; every screen that draws from the bank says so.
- **No backend.** Accounts, sync across devices, real payments, and server-side analytics are out of scope for this prototype; the checkout is a labelled simulation.
- **Rank estimate** uses illustrative sample distributions, clearly labelled on screen; it is not live cohort data.
- **Workbook page references** reuse the mappings from the user's own bank (XXI-A Sept 2026 workbook, V-A March 2026 workbook) and should be re-checked when NISM issues new workbook versions.

## Docs

- `docs/AUDIT.md` — Phase 1 audit of both Claude prototypes
- `docs/DESIGN.md` — Phase 2 design rationale
- `docs/REVIEW.md` — Phase 4 independent consultancy review of V1 and the V2 fixes
- `docs/SCORECARD.md` — Phase 6 three-way weighted scorecard
- `CHANGELOG.md` — V1 → V2 changes

# Phase 4 — Independent consultancy review of Prototype V1

Method: scripted end-to-end walkthrough of the full product in a real browser (headless Chrome, 1280×900 and 390×844), exercising every user journey, plus screen-by-screen visual inspection. Journeys tested: landing → 3-question sample → free 20-question test → interstitial → exam console (answer, mark, skip, palette) → submit → results → corrective build → pause & exit → resume banner → unlock-for-testing checkout → custom builder → numericals gym → progress dashboard → mobile viewports.

## What held up
- The full loop works end to end with no dead ends; every locked state explains itself and offers the test unlock.
- The corrective engine builds from variations (the novation corrective item served was V12, not the parent question) — the designed behaviour.
- Console, palette, timer, resume, and mobile drawer all behave correctly.
- Copy is consistently honest: sample-data labels, bank-size disclosure, simulated checkout.

## Findings and disposition

| # | Severity | Finding | Disposition |
|---|---|---|---|
| 1 | **High** | Saved attempts dropped the negative-marking field; results for XXI-A could render "undefined" in the score math. | **Fixed in V2** (`engine.js` `saveAttempt` now persists `neg`; re-verified in browser). |
| 2 | Medium | Custom builder's "N available with these filters" count never updated when chapter/difficulty/type filters changed — it showed the unfiltered pool. | **Fixed in V2** (live count bound to filter state; verified: chapters 7+8 → "10 available"). |
| 3 | Medium | Results page ended after the breakdowns with no single clear next action, weakening the test→repair loop. | **Fixed in V2** ("Your next step" strip: names the weakest chapter, its workbook pages, and the corrective test; or the next mock when there are no gaps). |
| 4 | Low | Favicon 404 console noise on every page. | **Fixed in V2** (inline SVG icon). |
| 5 | Low | Untested chapters on the progress page render "0%" bars, which can read as "failed" rather than "not yet tested". | Noted; accepted — the readiness model intentionally counts untested syllabus as risk, and tooltips/tag copy say so. Revisit with real users. |
| 6 | Info | Rank section appears only on results; some users may look for it on the dashboard. | Noted for V3. |

## V2 verification
All fixes re-tested in-browser after the changes: results negative-marking line renders, builder count updates, next-step strip renders, console shows no JS errors.

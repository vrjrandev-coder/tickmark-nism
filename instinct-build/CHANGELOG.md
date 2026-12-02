# Changelog

## V2 (this build, post-consultancy review)
- Fix: persist negative-marking value with every saved attempt; results score math no longer risks "undefined".
- Fix: custom test builder availability count now updates live with every filter change.
- New: results page "Your next step" strip — weakest chapter, workbook pages, corrective test; or next mock when clean.
- Fix: inline favicon (removes 404 console noise).
- Re-ran the full browser test suite after all changes; clean.

## V1 (initial Instinct build)
- New multi-page static app: landing, exam hub, exam console, results, numericals gym, progress dashboard.
- Exam engine: countdown timer, palette, mark-for-review, keyboard shortcuts, pause/resume, auto-submit, negative marking (XXI-A −0.10).
- Custom test builder: chapters × difficulty × type × count × time-per-question.
- Corrective engine: concept-tagged misses regenerate as variation questions (20 new variation items written), never repeats.
- Numericals: step-by-step methods + instant-feedback practice for every numerical type in the bank.
- Analytics: readiness score, score trend, weakest concepts, chapter map, streaks; rank estimate labelled as sample data.
- Bank: user's 61 original questions restructured with concept tags and difficulty, + 20 original variations. No third-party question text.
- Labelled test unlock for paid features; simulated checkout, no real payment.

## V3 (owner feedback round, in progress)
- Accounts: demo login/register (email-code flow, simulated, clearly labelled) + post-login "My tests" portal with next-action hero, per-exam plan status, welcome state with plan cards, recent results, logout.
- Autosave hardened: leaving or reloading mid-test pauses the timer; returning lands on a "Welcome back" card with answers and time left intact. Timer also pauses for modals, hidden tabs, and the report popup.
- In-test tools: on-screen calculator (like the real exam centre) and a report-a-question popup (free text, pauses the clock); reporting also available on the results review.
- Results: sticky section tabs (Score · Chapters · Revise · Answers), weakest-chapter tracker in his format ("Ch 8 · 0/3 correct across 1 test") with "Open chapter notes" links that pre-load a chapter custom test, distinct green for correct answers vs answered cells (which now carry a tick).
- Mobile console: one question + options per screen, Next/Skip/Mark pinned to the bottom, palette as slide-out.
- Exam hub: mocks progress ("N of 6"), non-buyer preview framed with an unlock strip; chapter preselect via ?ch=.
- Copy: 7/30-day plans with per-day price, results-kept-after-expiry, 50% refund within 24h (7-day) / 48h (30-day) + refund policy page, blank labelled Terms/Privacy, FAQs (access, devices, question counts with live numbers, refund/tax, notes), Contact section with founder phone/email, footer legal links. GST omitted per his instruction.
- Visual trials pending his approval: calm teal accent token, darker ink, key numbers/prices in brand colour.
- Bank: 111 questions live (62 XXI-A, 49 V-A): his 61 + 20 variations + 30 new numerical-set questions (20 PMS, 10 MFD) with step methods. Full 450+/exam production started as a batched workstream.

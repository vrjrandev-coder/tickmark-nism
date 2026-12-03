# Changelog

## V6 (the redo: Claude's design ported onto the Instinct build, owner-approved Dec 3)
- Typography sitewide: Karla (Claude's exact family, sizes, weights), his palette (paper #F6F5F1, ink #13172B, brand #3B3FD8, teal #0F8F9B).
- Homepage: same content and structure, restyled - hero box with teal strip and inline free test, 8-feature band with teal icon circles (added Real exam conditions + Where you rank).
- Select exams: Claude's "Choose your exam" cards exactly - only the "100" stat in indigo, all other writing dark ink on light chips.
- NEW dashboard.html: Claude's dashboard replicated - dark left sidebar (Dashboard / Mini mocks / Full mocks / Custom tests / Revision test locked / My results / Chapter notes / access-until box, slides out on phones), click-flip between mini/full/custom, progress bars, Next up card, weakest chapters, personal revision test (unlocks at 6/6 mocks).
- Custom tests REPLACED: no more chapter-picker builder - one 25-question test per difficulty (easy, medium, hard, very hard) + the numericals set.
- Results: "Showing results for" dropdown switches between all mocks/sets with scores or locked state.
- Chapter notes: section built in Claude's grid layout but EMPTY on owner's instruction (he will supply his own notes later); Ch 1 marked free-when-live, the rest with any plan. All PDF download links removed sitewide; the 24 earlier PDFs remain in assets/notes/ but unlinked.
- Nav reduced to Home / Select exams / My exams + login state; My progress tab removed (progress.html, progress.js, exam.js deleted; exam.html is now a redirect stub to the dashboard).
- Pricing copy fix: bullets now state the exact live count ("453 original questions, all live today").
- Everything else kept from the Instinct build: 906-question bank, engine, negative-marking math, workbook page refs, corrective tests, numericals gym, login, pricing/FAQ/refund/footer.

## V4 (owner feedback round 2)
- Navigation simplified to exactly four tabs: Home, Select exams, My exams, My progress. The confusing "Viraj"/"My tests" duplicates are gone; logout moved into the header menu.
- Homepage: the free 20-question test now runs fully inline in the hero box — pick an exam, answer 20 real questions with the 24-minute countdown, get the result with chapter-by-chapter bars, negative-marking math and a "what to revise" list, all without leaving the page. The old redirect-to-test-page teaser and the separate exam-cards/free sections are removed.
- Removed the unfinished-free-practice-test reminder everywhere.
- New: downloadable chapter-by-chapter PDF revision notes (24 PDFs, one per chapter per exam) distilled from the live bank's concept explanations, linked from the exam hub chapters tab, the results revise list, and the free-test result.
- Select exams page: clean exam picker with the 1-week/1-month pricing toggle, bundle card with savings, and refund/terms line.
- My exams (portal) retitled; the free-test no longer appears as a resumable "next action".
- Bank: 166 questions live (87 XXI-A, 79 V-A), validation clean.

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

## V4.1 (owner ground rules: test composition)
- New balanced paper picker drives every test: difficulty mix ~25/40/25/10 (easy/medium/hard/very hard), very hard kept light on mocks, chapters round-robin spread, opening order medium → very hard → easy → hard then randomised.
- Numerical caps: free 20-question test max 2; mini mock (50) max 4 (MFD 3); full mock (100) max 7 (MFD 5). Paper size shrinks honestly rather than breaking the cap while the bank grows (full mocks currently ~75 questions; they reach 100 automatically as the bank fills).
- Free test now draws a fresh balanced 20 from the live bank instead of a fixed ID list — retakes see new questions.
- Production pipeline updated: new questions ~10% numericals (down from 15%), difficulty labels on every question feed the picker.
## V5 (question bank complete at 450+ per exam)
- Bank now carries 453 XXI-A (PMS) and 453 V-A (MFD) questions, 906 total, all original: his 61 restructured + variations + 11 overnight production batches (PT/PN, MT/MN series), every one tagged with chapter, difficulty (1-4), concept and workbook page range.
- Numericals: 109 PMS + 101 MFD, each with a step-by-step method for the numerical walkthrough.
- Site copy updated to match the live bank: homepage pricing footnote and FAQ now state 450+ live per exam with dynamic counts; exam-hub prototype strip reads from the live bank size instead of promising a future 450.

## V5.1 (quality pass on the bank)
- Chapter-tag audit: 330 new questions re-chaptered to the official workbook chapter titles (concept->chapter mapping anchored on the original 61-question base bank); 6 inherited questions re-chaptered to match their original page refs (P30, V10, M8, M9, M16, V17).
- All 24 chapter-note PDFs regenerated from the live bank (tools/gen_notes.py) so concepts, page refs and counts always match the questions; opex-cap content moved from the Ch 7 note to Ch 8; rupee glyph font fixed.
- QA harness added (tools/qa.js, tools/qa_num.js): structural checks, 1,400 paper-draw invariants (caps, opening order, mix, chapter spread - 100% pass), numerical answer-key verification (207/210 auto, 3 hand-checked, 16-sample independent re-derivation clean).
- Docs: QA section in README with verified-fact sources and watch items (PMS Regulations 2026 from Apr 2027; Income-tax Act 2025 section renumbering); 16/20 free-test experience labelled a design target pending real plays.

## V5.2 (owner feedback, Dec 3)
- Difficulty labels (easy/medium/hard/very hard) no longer shown on questions while taking a test or in the numericals gym. Difficulty stays in the bank data and drives paper composition and the custom-test picker; it is just not visible mid-test.
- Small accent-color line icons above each homepage selling point (original glyphs, teal --accent).
- Free-test result card on the homepage restructured: marks block on top (donut + verdict), and one view at a time below - Chapters / Revise / Next steps - switched by toggle buttons at the bottom-right of the card, instead of all sections stacked.

## V5.3 (owner feedback, Dec 3)
- Palette shift toward the Claude prototype's scheme, color tokens only: primary brand spruce green -> warm indigo #4A42DA (hover #3831B2, light fill #ECE9FE), ink green-black -> navy family, pass/correct green now its own #177E4E; warm paper background, amber/red and teal accent kept. Dark-mode tokens shifted to match.
- Homepage feature icons recolored from teal to a lighter shade of the brand indigo (--brand-icon #6F69E6) so they sit in the brand family.

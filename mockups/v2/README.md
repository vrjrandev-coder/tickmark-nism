# Prototype #2: visual mock-ups (demo, 2 Dec 2026)

**View it as a website:** https://vrjrandev-coder.github.io/tickmark-nism/mockups/v2/ (lists every screen; buttons work and link to each other). `support.js` is a small helper that lets these design files open as normal web pages.

These are design mock-ups for review only, not the working prototype. Viraj is still giving feedback on them.

The interactive version lives on a private Claude design canvas, which only Viraj can open. The files here are the source of each screen. They use the canvas's template format, so they don't open as normal web pages. Read them for layout, wording and flow.

The agreed decisions behind these screens are in `../../DECISIONS.md`.

## Screens
1. **Homepage** (`Main.dc.html`)
   - Header with Log in and Sign up.
   - Hero with a **free 20-question test box**:
     1. Pick PMS or MFD.
     2. Answer the questions (Previous / Skip / Next).
     3. Submit, then arrow through the results: score, chapters, what to revise, answers, and "try the other test".
   - Then: feature cards with icons, exam cards (with free test and Chapter 1 PDF), pricing (week/month toggle, per-day price), 8 FAQs, Contact us, and a footer with Terms, Privacy and Refunds.
2. **Log in and My tests** (`MyTests.dc.html`)
   - Sign in with an email code or Google.
   - The portal shows one card per exam: active, or expired with results still visible.
3. **Exam page before buying** (`ExamLocked.dc.html`): a locked preview of everything included, an Unlock button, and the free test plus Chapter 1 PDF.
4. **My tests for a new user** (`MyTestsNew.dc.html`): a welcome message, the plan cards and a free-test prompt.
5. **Exam dashboard** (`Dashboard.dc.html`)
   - Dark sidebar: Dashboard, Mini mocks, Full mocks, Custom tests, Revision test (locked until all 6 mocks are done), My results, Chapter notes.
   - Dashboard view: progress chart, a "Next up" card, and the 3 weakest chapters ("12/26 correct" across mocks), each with a notes link.
   - Mock lists show finished mocks with View results or Retake, and new ones with Start.
6. **Test screen, desktop** (`TestDesktop.dc.html`)
   - Opens with a "Go" pop-up: question count, time allowed, an autosave note and the Excel tip.
   - Question grid: answered = green box with a tick; skipped = yellow; marked = red ring; with a colour key.
   - Dedicated Skip button.
   - "Report a question" pop-up; the timer pauses while it's open.
7. **Test screen, phone** (`TestPhone.dc.html`): one question per screen, with Mark, Skip and Next pinned to the bottom, and an "All questions" panel that slides up.
8. **Results** (`Results.dc.html`)
   - A "Showing results for" dropdown covering all mocks and custom tests; untaken ones show "not attempted yet".
   - Sticky tabs: Score, Chapters, Revise, Where you rank, Answers.
   - The ranking curve shows the median and your position, labelled "sample data" for now.
   - The answer review includes explanations, the Excel formula, the workbook page and a Report link.

## Colours being trialled (not yet approved)
- **Brand:** indigo #3b3fd8 on warm paper #f6f5f1, navy ink #13172b, font Karla.
- **Trial:** a calm teal accent #0f8f9b (free-test strip, "Best value", progress bars), a light indigo band behind the features, darker secondary text #454b66, and prices in indigo.

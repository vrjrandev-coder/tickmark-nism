# Prototype #2: agreed decisions (2 Dec 2026)

Viraj is the owner. Claude is the only builder; other AIs review only.

## Question bank (per exam)
- **Total:** about 650 original questions per exam. Each is written to STYLE-GUIDE.md, has a workbook page reference, is tagged with a hidden concept label, and has its arithmetic checked in code.
- **Mocks:** 3 mini (50 Q, 60 min) and 3 full (100 Q, 120 min) = 450 fixed questions, with minimal overlap between mocks.
- **Custom tests:** Easy, Medium, Hard and Very hard (25 Q each, 30 min each) = 100.
- **Numericals:** PMS 20 Q (30 min); MFD 10 Q (15 min).
- **Fixed papers:** all of the above are the same for every user.
- **Wrong-question revision test:** 50 Q, personal to each user. It unlocks after all 6 mocks are done and is built from the concepts the user missed, drawing on a reserve pool of about 80 questions that never appear elsewhere. If there aren't enough missed concepts, it tops up with the user's next-weakest topics. Users never see the concept labels.
- **Free test:** 20 Q in 24 min, mixed 4 easy / 6 medium / 6 hard / 4 very hard, aimed at a score of no more than about 14 out of 20.
- **Answer letters:** shuffled with no pattern (no long runs, letters spread evenly across a test). Statement-pair options keep a fixed order.
- **MFD:** written from the workbook now, tuned later against the Pass4Sure MFD mocks.
- **Calibration rules:** see STYLE-GUIDE.md section 0.

## Homepage
- **Headline:** keep the main headline for now (options are under discussion). The "Workbook pages to revise" feature card becomes **"Stop revising everything"**: practice tests reveal your weaker chapters and point you to the exact workbook pages to spend time on.
- **Hero right side:** replace the illustration with a **free-test box**.
  - The user picks PMS or MFD and takes 20 questions inside the box.
  - After submitting, arrow slides walk through: score, chapter breakdown, workbook pages to revise, full answers and explanations, then "Now try the other exam's free test".
- **Removed copy:** the "required for WM roles / renewal" line, "very hard means very hard", "once enough people have", and "Prices in Indian rupees".
- **"Real exam conditions" card:** live timed tests, skip anytime, final score when you submit.
- **New feature card:** chapter summaries, downloadable notes for every chapter.
- **Free test page:** removed. The "Not ready to buy? Try a free practice test" card stays on each exam page, with a free Chapter 1 summary download.

## FAQs (8)
1. Will the practice exams simulate the real NISM exam? Yes: score only after you submit, plus extras NISM doesn't give (chapter breakdown, workbook pages to revise).
2. Why Tickmark? A low-cost practice test with chapter breakdowns, custom difficulty, workbook-page guidance and peer comparison.
3. How long does access last? 7 or 30 days. After expiry you can't take new tests, but past results stay visible.
4. How many questions? 600+: 450 in the mocks, 100 in the custom tests, the numericals sets, and a personal 50-question revision test.
5. Can I use my account on another device? Yes, just log in.
6. Refund policy? A 50% refund within 24 hours of buying the 7-day plan, or 48 hours for the 30-day plan.
7. Which workbook version? The latest.
8. Is this the official NISM exam? No, Tickmark is independent.

## Accounts
- The homepage stays public. "Log in" and "Sign up" sit in the top right.
- Sign-in is required to buy, and offered to save a free-test result.
- Logged-in users get **My tests**: one card per exam showing status (active until / expired / not purchased), progress, and a Continue button.
- Prototype #2 uses a demo login (stored in the browser). A real login (email code, any device) is needed before launch.

## Exam area
- **Back arrow:** top left on every page.
- **Sidebar (desktop):** Dashboard, Mini mocks, Full mocks, Custom tests, Wrong-question revision (locked, showing "x of 6 done"), My results, and a Chapter notes slot. On phones it becomes a slide-out menu.
- **Dashboard:** access days left, a progress widget, and a "Next up" card.

## Test screen
- **"Press Go to start" pop-up:** shows question count, time allowed and the tip "keep Excel open, just like the real exam". No built-in calculator.
- **Controls:** a dedicated Skip button, plus Mark for review.
- **Question grid:** answered = green box with a tick; skipped = yellow; a colour key sits under the grid.
- **Autosave:** every answer is saved. On reload or a dropped connection, the test resumes and the timer pauses.
- **Report a question:** a pop-up with one text box, available both during and after the test. The timer pauses while it's open.
- **Phones:** one question and its answers fit on one screen, with buttons pinned to the bottom.

## Results
- **Sections:** score (with negative marking for PMS), chapter-by-chapter table, what to revise (workbook pages), by difficulty, and full answers with explanations.
- **Sticky tabs:** Score, Chapters, Revise, Answers.
- **Ranking curve:** shows the median and the user's position, with no numbered rank and no timing comparison. It is labelled "sample" until real data exists, and needs a backend.

## Pricing and legal
- **Pricing:** ₹199/₹299 per exam (week/month); bundle ₹249/₹499. After the period ends, access stops but past results stay visible.
- **Legal pages:** Terms, Privacy and Refunds. GST left blank for now.
- **Contact section:** +91 9899740922, vrj.randev@gmail.com (temporary; to be replaced before launch).
- **Writing style:** sentence case everywhere. Exam codes stay as written; NOT, FALSE and INCORRECT stay in capitals inside questions.

## Later (not in #2)
- Chapter summary PDFs for all chapters (Chapter 1 of each exam ships in #2 as the free sample)
- Real login and payments (Razorpay)
- Real ranking data
- Exam guide page
- Testimonials
- Hindi version

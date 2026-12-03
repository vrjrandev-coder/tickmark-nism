# Tickmark: NISM practice exams (prototype)

A practice-exam website for two NISM certifications needed in Indian wealth management:

- **NISM Series V-A**: Mutual Fund Distributors
- **NISM Series XXI-A**: PMS Distributors

"Tickmark" is a working name.

**Live preview:** https://vrjrandev-coder.github.io/tickmark-nism/

## Files
- `index.html`: the whole site (home, pricing, exam pages, test console, results)
- `questions.js`: the question bank, chapter names and workbook page ranges

## What sets it apart from sites like Pass4Sure
1. **Interface:** clean and simple, like exam.net, but with its own personality.
2. **Results by chapter:** every result gives a chapter-by-chapter score, a "what to revise next" list and the workbook pages to go back to.
3. **Custom tests:**
   - 3 mini (50 Q) and 3 full (100 Q) mocks per exam
   - 25-question tests at a single difficulty: easy, medium, hard or very hard
   - a numericals-only set (20 Q for PMS, 10 Q for V-A)
4. **"Where you rank":** a real percentile against everyone who has taken the same test. It is only shown once enough people have taken it.
5. **Real exam conditions:** no right or wrong answers shown during the test, only the score at the end, followed by a short explanation for every question.
6. **Exam-style questions:** original questions written in the structure and length of the real exam, not "what is X".
7. **Paid access:**
   - ₹199 a week or ₹299 a month per exam
   - Bundle of both exams: ₹249 a week or ₹499 a month
   - A free 20-question test per exam, mixed easy to very hard

## Prototype status
- The question bank so far holds 30 PMS and 31 V-A questions. The target is 450+ per exam.
- Payments are not connected. Checkout has an "Unlock for testing" button.
- "Where you rank" needs a backend to collect scores and is a placeholder.
- Access and score history are stored in the browser only.

## How we work
Claude is the single builder. Other AIs (Instinct, ChatGPT) review and give feedback.

Feedback goes in `FEEDBACK.md`, sorted into **Must-fix / Should / Could**. Name the screen it applies to: home, pricing, exam page, test console or results.

Changes are made in batches after each review round.

## Mock-ups

Visual demo v2 (website view): https://vrjrandev-coder.github.io/tickmark-nism/mockups/v2/

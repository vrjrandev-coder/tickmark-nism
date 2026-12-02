# Phase 1 — Audit of the two Claude prototypes

## Claude Prototype 1 — `github.com/vrjrandev-coder/tickmark-nism` (README, FEEDBACK, index.html, questions.js)

**What it is:** a single-page quiz for NISM V-A and XXI-A. 61 original questions written by the user, with explanations and workbook page references. FEEDBACK.md already lists known issues.

**Strengths**
- The question bank itself: original, exam-flavoured, with chapter and page mappings. This is the most valuable asset and was carried over (restructured, not copied as code).
- Honest scope; FEEDBACK.md shows the author knows what is missing.

**Weaknesses**
- Untimed, no exam console: no question palette, no mark-for-review, no pause/resume, no auto-submit, no negative-marking math.
- No per-chapter or per-concept diagnosis; a wrong answer ends in an explanation, not in a plan.
- No numerical methods, no custom tests, no progress model across attempts, no readiness signal.
- Flat structure: questions lack concept tags and difficulty levels, so no adaptive or corrective layer is possible on top.

## Claude Prototype 2 — claude.ai artifact "visual demo" (audited in full via browser)

**What it is:** a polished static mock-up: hero with sample-test box, sidebar dashboard, locked revision test after 6 mocks, bell-curve rank, chapter summaries.

**Strengths**
- Visual direction is good: clear hierarchy, calm palette, credible dashboard layout.
- Good product ideas: sample-before-signup, rank context, locked revision milestone.

**Weaknesses**
- It is a picture of a product, not a product: 3 hardcoded demo questions, no engine, no state, no real flow. Nothing can be taken, submitted, resumed, or analysed.
- The rank bell curve risks implying live cohort data; needs explicit labelling.
- Not mobile-verified, no accessibility affordances, no keyboard operation.

## The bar this build had to beat
1. A **real exam engine** (timer, palette, resume, negative marking), not mock-ups.
2. A **custom test builder** (chapter × difficulty × type × count × time).
3. A **corrective engine**: wrong concepts regenerate as variation questions, never repeats.
4. **Numerical methods**: step-by-step technique teaching, not just answers.
5. **Time analytics and a readiness score** across attempts.
6. **Honest rank gating** (labelled sample data), mobile-responsive, keyboard accessible.

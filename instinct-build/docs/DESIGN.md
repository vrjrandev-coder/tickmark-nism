# Phase 2 — Design rationale

## Product thesis
NISM candidates do not fail because they never saw the material; they fail because they keep missing the same concepts and never find out. Every design decision serves one loop: **test → diagnose → repair → retest**.

## Key decisions

**1. Diagnosis over decoration.** Results pages lead with chapter/concept breakdowns and the exact workbook pages to re-read (mappings reused from the user's own bank — XXI-A Sept 2026, V-A March 2026 workbook versions), not with confetti.

**2. The corrective engine is the moat.** Every question carries a concept tag. Concepts the user gets wrong feed a corrective test built from *variation* questions (V1–V20, written for this build), so re-testing measures repair, not memorisation of the same item. The engine refuses to serve the parent question back.

**3. Exam realism builds trust.** The console mirrors real NISM conditions: countdown timer, question palette (answered/skipped/marked/not-seen), mark-for-review, negative marking shown up front for XXI-A, auto-submit at zero, pause-and-resume.

**4. Numericals get a gym, not a quiz.** Each numerical type has a step-by-step method reveal and instant-feedback practice, because method anxiety is a distinct failure mode from concept gaps.

**5. Honesty as a feature.** The rank estimate is visibly labelled as illustrative sample data. Locked features show their price and a clearly-marked test unlock. The prototype bank size is disclosed on every hub. Nothing pretends to be live.

**6. Sample before sign-up.** The landing page carries a working 3-question sample with the full diagnose loop, because the corrective loop is the pitch.

**7. Zero-dependency static architecture.** Multi-file vanilla HTML/CSS/JS, no build step: the user can open it, host it anywhere, and hand it to any developer. State is localStorage; a backend (accounts, payments, sync) is a documented next step, not a hidden gap.

## Design language
Calm exam-tool aesthetic: off-white canvas, deep green primary (the "tick"), serif-free display type, generous spacing, large tap targets, visible focus states, full keyboard operation (1–4 answer, arrows navigate, M mark, S skip), responsive down to 390px with the palette becoming a drawer.

## Test-composition calibration (owner ground rules, Dec 2)
The free 20-question test is designed for a ~16/20 experience for a prepared candidate (max 2 numericals, opening medium/very hard/easy/hard, then randomised; mocks capped at 4/7 numericals for 50/100-question sizes, fewer for MFD). The 16/20 figure is a design target, not a measured result: it stands until real user plays confirm or adjust the difficulty calibration.

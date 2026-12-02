# Phase 6 — Three-way weighted scorecard

Contenders: **Claude V1** (tickmark-nism repo), **Claude V2** (claude.ai artifact, static visual demo), **Instinct build V2** (this product).

Scores are 0–10 per criterion, weighted per the agreed rubric. Totals are weighted averages out of 10.

| Criterion (weight) | Claude V1 | Claude V2 | Instinct V2 | Notes |
|---|---|---|---|---|
| Exam engine fidelity (15%) | 3 | 2 | 9 | V1: untimed quiz, no palette/resume. V2: no engine at all (mock-up). Instinct: timer, palette, mark, pause/resume, auto-submit, negative marking. |
| Learning science: diagnosis, corrective loop, methods, analytics (20%) | 2 | 3 | 8.5 | V1: explanations only. V2: ideas shown, nothing functional. Instinct: concept tags, corrective variations, numerical methods, readiness score, time analytics. |
| Feature breadth vs the brief (20%) | 3 | 4 | 8 | Instinct delivers the brief's full surface working; V2 shows more surface but none of it works. |
| Visual & UX craft (15%) | 5 | 8 | 8 | Claude V2's visual direction was the one thing worth matching; this build matches it with real function behind every pixel. |
| Honesty & trust (10%) | 6 | 4 | 9 | V2's bell curve implies live cohort data. Instinct labels sample data, bank size, and the simulated checkout everywhere. |
| Mobile & accessibility (10%) | 4 | 5 | 8 | Instinct: responsive to 390px, drawer palette, full keyboard operation, focus states. |
| Technical soundness (10%) | 4 | 3 | 8 | Instinct: zero-dependency, no build step, verified end-to-end in a real browser with zero JS errors. |
| **Weighted total** | **3.55** | **4.10** | **8.30** | |

## Verdict
Claude V2 raised the visual bar but is a facade: nothing in it can be taken, scored, or learned from. Claude V1 has real questions but no exam. The Instinct build is the only contender that is a working product, and it wins every weighted criterion except raw visual polish, where it matches rather than beats the mock-up. The gap that matters — engine, corrective loop, analytics — is not close.

## Where the Instinct build can still lose (honest risks)
- **Content depth**: 81 questions vs the 450/exam promise. A real candidate exhausts the bank; the variation engine mitigates but does not remove this.
- **V-A exam parameters unverified** against nism.ac.in.
- **No backend**: no accounts, sync, or real payments yet. Fine for a prototype, required for revenue.

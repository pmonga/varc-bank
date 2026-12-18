# 0136 — "Too weak": a seventh fault of a wrong choice

## Where this stands

`K-choice-faults` (`study/knowledge.md`) names six faults of a wrong choice. `scripts/bank/check-notes.ts` holds them as `FAULTS`; `check-made.ts` reads the same list for the faults of a made trap (its rule 4). Two learning notes (`S-read-tone`, `S-word-in-context`) said in their `shape` line that the six have no name for a reading that is too weak: a firm stance called balanced, a strong claim read as a mild one.

**The planning chat, for the owner, 18 Dec 2026 (entry 8 of its answers): yes, add "too weak" as a seventh fault, from the next note on. A tutor needs the name.** Nothing already filed changes: no note, record, made unit or blind file is edited by this note.

**If 0135 is not on `main` (no 0135 line in `BANK_STATUS.md`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The name is `"too weak"`,** exactly so, added last to `FAULTS` (after "true but not what is asked"). Its line of meaning, in `K-choice-faults`: right in direction, but less than the text says (a firm view called balanced or mild; "must" read as "may"). It is the twin of "too strong".
3. **The habit keeps its six.** Rule 12 of `check-notes.ts` asks the habit `S-eliminate` to name every fault on some wrong choice. `S-eliminate` is validated and is not touched. So rule 12 asks for the first six only: keep that list apart in the code (a name such as `HABIT_FAULTS`), say why in a comment (note 0136: the seventh came after the habit's note was validated), and change no other rule. A later note may add an example of "too weak" to the habit's note.
4. **Messages that say "the six"** in `check-notes.ts` and `check-made.ts` say "the seven" (or name none), except rule 12's, which says "the six".
5. **Tests first, each failing before the change and passing after:**
   a. a wrong choice of a learning note with fault `"too weak"` passes `check-notes`;
   b. a mistake with fault `"too weak"` passes;
   c. a made trap with fault `"too weak"` passes `check-made` rule 4;
   d. the habit naming the six and not "too weak" still passes (this one passes before too: say so; it guards rule 3).
   The test of a fault name that is none of the faults (`"careless"`) still fails. No test is removed or loosened; the count goes up.
6. **Pages, one line each:** `study/knowledge.md`, the `K-choice-faults` line, "too weak" added after "too strong"'s place in the run of faults; `made/RULES.md` line 52, "one of the six" becomes "one of the seven (the seventh, too weak, from note 0136)". If `study/lists-proposal.md` or `study/modules.md` count the faults as six, leave them: they are records of their day; say which lines say six.
7. **Change nothing else.** Only `scripts/bank/check-notes.ts`, `scripts/bank/check-made.ts` (only if it holds a "six" message), their tests, `study/knowledge.md`, `made/RULES.md` and `BANK_STATUS.md`. No learning note, made unit, brief, record, list count, key, `checks/` file, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run.

## The work

Branch `work/0136-too-weak`, cut from `main`. The tests in their own commit first (failing); then the code and the two page lines; then `BANK_STATUS.md` (one line).

**The gate.** `npm run types`; `npm test` (say the count, before and after); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0 (all nine notes, `S-eliminate` with them); `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits, the tests' commit first.
2. The tests added, by name, and which failed before the change.
3. The lines changed in the two pages; the lines elsewhere that still say six, left.
4. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

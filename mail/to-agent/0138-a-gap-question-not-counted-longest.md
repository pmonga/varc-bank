# 0138 — A question whose choices all tie is not counted "right choice longest"

## Where this stands

`check-made.ts` rule 6 (`MOST_RIGHT_LONGEST`, `longestIsRight`) counts a question whose right choice is the longest by words, a tie counted, and fails a set, or the standing-alone questions, where more than one does.

A gap question (kind `place-sentence`, such as `made-2025-s1-q11-4`) has choices that are labels of the same length. Every choice ties, so its right choice is always "the longest", and it always uses up the one the rule allows. That says nothing about the choices: nothing in them gives the answer away.

**Decided by the supervisor (round 103), the owner's to overrule:** a question whose choices all have the same number of words is not counted by rule 6. A question where the right choice ties with some, not all, still counts, as now.

**If 0137 is not on `main` (no 0137 line in `BANK_STATUS.md`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The mend:** in `check-made.ts`, a question with choices counts toward rule 6 only if its right choice is the longest (a tie counted) **and** not every choice has the same word count. Use the same `wordCount` the rule uses now. Say why in a comment (note 0138). The rule's header line and `made/RULES.md` line 55 add: "a question whose choices all have the same number of words, such as a gap question, is not counted (note 0138)".
3. **Tests first, each failing before the change and passing after, where it can:**
   a. two standing-alone questions whose choices all tie (each right choice so "the longest") pass rule 6 (fails before);
   b. two questions of a set whose choices all tie pass (fails before);
   c. one question whose choices all tie and one whose right choice is the longest alone, standing alone: passes (fails before);
   d. two standing-alone questions whose right choice ties with one other choice for longest, the other two shorter, still fail (passes before too: say so; it guards that a part tie still counts).
   The existing tests of rule 6 keep passing unchanged. No test is removed or loosened; the count goes up.
4. **`check-notes.ts` is not changed.** Its rule 9 is a learning note's; no note has a gap item. Say if you find one that does.
5. **Change nothing else.** Only `scripts/bank/check-made.ts`, its tests, `made/RULES.md` (the one line) and `BANK_STATUS.md`. No made unit, note, brief, record, list, key, `checks/` file, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
6. **Never pipe `npm test` into another command** in a gate run.

## The work

Branch `work/0138-tie-not-longest`, cut from `main`. The tests in their own commit first (failing); then the code and the RULES line; then `BANK_STATUS.md` (one line).

**The gate.** `npm run types`; `npm test` (say the count, before and after); `npx tsx scripts/bank/check-made.ts` ends with 0, on all nine made units; `npx tsx scripts/bank/made-blind.ts` runs and changes no tracked file; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 5's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits, the tests' commit first.
2. The tests added, by name, and which failed before the change.
3. How many made questions (by id) the rule no longer counts, and the count of "right longest" for the standing-alone questions before and after.
4. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

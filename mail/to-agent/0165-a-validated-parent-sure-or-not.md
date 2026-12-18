# 0165 — A validated past question may be a parent, sure or not sure

## Where this stands

Today a past question that stands alone may be the parent of a made unit only if our solve of it was `"sure"` (`made/RULES.md`, the first rule; `scripts/bank/check-made.ts`, rule 2, the line that fails with `stands alone and was not solved "sure"`). The planning chat, on the owner's behalf (18 Dec 2026, 4:01 pm), loosens it:

1. Any past unit that is `"validated"` may be a parent, sure or not sure.
2. A past unit on `checks/for-a-person.json` may not, until a person settles it. That stays as it is.
3. Where the parent was "not sure", **its brief says what made it close**, and the made unit must not be close in the same way: its two blind readings must both be sure, as for every unit (rule 8, unchanged).

This note changes the check, its test and `made/RULES.md`, and nothing else of the made work. The briefs and units for the past questions it lets in come in later notes, a paper at a time.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The unit check (rule 2 of `check-made.ts`).** Take out the failure for a standing-alone parent not solved `"sure"`. Keep every other part of rule 2 as it is: the parent is `"validated"`, not on the person list, not re-solved after its key was read, and a standing-alone unit's parent stands alone.
3. **The brief check (rule 12).** A brief of a standing-alone question whose parent was solved `"not sure"` must hold a field `parent_close`, not empty: in our own general words, what made the parent close (the two choices a careful reader could part on, by their role, and why). It is held to the brief's rules already in the check: no five words in a row of the parent, no name the parent writes, no eight words of the bank. A brief whose parent was `"sure"` needs no such field. Set questions' briefs are not changed by this note.
4. **The two briefs already there** whose parent was "not sure" (`2025-s1-q10` and `2025-s1-q17`, by my count; check it) then fail. Give each its `parent_close`, written from the parent's records (question, solution, its `doubt`), in our own words. Change nothing else in them. Never copy a line of the parent, of its solution's doubt, or of any site.
5. **The tests.** The test today named "a standing-alone parent not sure" (it expects a failure) is **changed, not taken out**: a not-sure parent now passes when its brief has `parent_close`. Add, each failing before your change: (a) a validated standing-alone parent solved "not sure", with a brief that has `parent_close`: the unit and the brief pass; (b) the same brief without `parent_close`, or with it empty: the brief fails; (c) a not-sure parent on the person list: still fails; (d) a sure parent's brief without `parent_close`: passes. The count of tests does not fall. No `.skip`, `.only` or `.todo`.
6. **`made/RULES.md`.** Its first rule now says: a parent is a past unit that is "validated", not on the person list, and not re-solved after its key was read, sure or not sure (the planning chat, 18 Dec 2026, 4:01 pm); a brief of a standing-alone parent solved "not sure" says what made it close (`parent_close`), and its unit's two blind readings must both be sure. The check's header comment for rules 2 and 12 says the same.
7. **Count, by code, and put it in the report only:** the standing-alone past questions of CAT 2025 slots 1 to 3 that may now be a parent and have no made unit yet, by paper, with their ids; and how many of those are on the person list (left out still). No text.
8. **Change nothing else.** Only `scripts/bank/check-made.ts`, `tests/check-made.test.ts` (and the made-up bank of its tests, if a fixture is needed), `made/RULES.md`, the two briefs of rule 4, and `BANK_STATUS.md`. No made unit, record, list, note, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0165/`, never in `/tmp`. Run `tsx` from the repo root.
9. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.

## The work

Branch `work/0165-parent-sure-or-not`, cut from `main`. The tests first (they fail on the old check), then the check, then the briefs and `made/RULES.md`, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count, before and after); `npx tsx scripts/bank/check-made.ts` ends with 0 and still lists all 23 briefs and the same made units; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 8's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The change to the check, in a few lines; the tests changed and added, by name, and that each new one failed before the change.
3. The briefs given `parent_close`, by id.
4. The count of rule 7, by paper, with ids.
5. Each check and its result. The tests, before and after. Any failing run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

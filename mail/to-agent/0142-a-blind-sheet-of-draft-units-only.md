# 0142 — A blind sheet of the draft units only

## Where this stands

`made-blind.ts` prints a sheet of **every** made unit, and its `--compare` and `--readers` tie each label to the whole sheet. Nine blind sessions have each read the whole sheet; 24 of its items are already "validated". **The planning chat for the owner, 18 Dec, 1:01 pm:** "Two fresh readings of each new unit, as the rule says, is enough; spend the rest of the hours on new sets and notes." As made units grow, a reading of the whole sheet grows with them. **This note adds a sheet of the draft units only,** so the next blind sessions read only what is new. It is code and tests only; no made file changes.

**The supervisor's ruling (decided, the owner's to overrule):** from now, blind readings of made units are of the draft sheet. A validated unit is not read again unless a note asks.

**If 0141 is not on `main` (no 0141 line in `BANK_STATUS.md`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **A new flag, `--draft`, on all three modes of `made-blind.ts`:**
   - With no mode: the sheet holds only the units whose status is `"draft"` (a set counts by its passage's status; a standing-alone question by its metadata's). Its labels run from 1 as now (set 1, set 2, then alone 1, ...), in the same order rule as now, over the draft units only.
   - With `--compare --blind <n> --note <NNNN> --draft`: labels are tied to ids by the draft sheet's walk. `compare-<n>.json` gains `"sheet": "draft"`. Without `--draft`, it gains `"sheet": "all"`; earlier compare files are not changed and are read as `"all"` where the field is missing.
   - With `--readers --blinds <n>,<m> --note <NNNN> --draft`: each compare must be of the draft sheet (`"sheet": "draft"`) and its items must equal the draft sheet now. A compare of the other sheet fails, by id and number only.
   - Without `--draft`, everything works as today. **No earlier `checks/made/` file changes,** and no test of today's behaviour is changed.
3. **`check-made.ts` rule 8 (validation) still finds each question's blind readings by id,** whichever sheet they came from. Show by a test that a unit read in two draft-sheet blinds, agree and sure, passes rule 8 when set "validated", exactly as one read in two whole-sheet blinds does. If rule 8 reads the compares in a way that would miss a draft-sheet compare, mend it so it reads both; say so.
4. **Tests first,** in `tests/made-compare.test.ts` (or a new file beside it), on the made-up bank of `tests/made_made_up.ts` with one unit "validated" and one "draft": (a) the draft sheet holds the draft unit only, labels from 1; (b) a draft compare ties its labels to the draft unit's ids and writes `"sheet": "draft"`; (c) readers with `--draft` over two draft compares passes; (d) readers with `--draft` over a whole-sheet compare fails; (e) rule 8 as rule 3 says. Each fails before the change (say which did not). **A sheet prints no id, answer or status:** a test shows the draft sheet's text holds no made id and none of the words `draft`, `validated`.
5. **The header comment of `made-blind.ts`** says the new flag, with this note's number.
6. **Run it once on the bank, read only:** `npx tsx scripts/bank/made-blind.ts --draft` and count its items by code (labels only; do not save the sheet in the repo; do not read it as a reader). After 0140 it should hold 7 items: the set `made-2025-s2-p4-1` (4) and three standing alone.
7. **Change nothing else.** Only `made-blind.ts`, rule 8's reading in `check-made.ts` if rule 3 needs it, their tests, the test bank if a test needs it, and `BANK_STATUS.md`. No made unit, brief, `checks/` file, past record, list, note, key, `made/RULES.md`, package or config change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run.

## The work

Branch `work/0142-draft-sheet`, cut from `main`. One commit for the tests (failing); one for the code; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count; it rises); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs as before; `npx tsx scripts/bank/made-blind.ts --draft` runs (rule 6); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Each test added, and whether it failed before the change.
3. Whether rule 8 needed mending, and how, in a line.
4. The count of items on the draft sheet now, by label kind (set items, alone items), and the ids by count only.
5. That no `checks/made/` file and no made unit changed.
6. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

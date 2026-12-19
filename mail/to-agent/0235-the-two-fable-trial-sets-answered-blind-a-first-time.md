# 0235 — The two Fable trial sets answered blind: trial blind 91

## Where this stands

Note 0233 made two trial sets on the other model, kept apart in `trial/fable/made/`: `made-2025-s1-p3-91` (questions `made-2025-s1-q12-91` to `q15-91`) and `made-2025-s3-p2-91` (questions `made-2025-s3-q10-91` to `q13-91`). Note 0234 gave each its fact list. Both are `"draft"`. The planning chat's entry 15 of 19 Dec: each trial set gets two blind readings, as our own sets do, and no more.

**You are trial blind 91.** You answer a draft sheet of **8 items**: the two trial sets and their four questions each, and nothing else. A second fresh session (trial blind 92) answers it in the next note and sets the two side by side. Nothing is validated: the sets stay a trial.

The sheet is made on a scratch root, never on the repo: `made-blind.ts` takes `--root`. The live bank has no draft unit (46 active, 0 validated, 0 draft), so a scratch root built from `main` with only the two trial sets copied in gives a draft sheet of those 8 items.

**If 0234 is not on `main` (a 0234 line in `BANK_STATUS.md`, by `grep -c` only; read no line of it), stop and say so.** **If `git ls-tree -r --name-only main trial/fable/` already lists anything under `trial/fable/checks/`, stop and say so.** Do not open any file there. **If a trial set's text has changed since `545ef2be` by any note but 0234** (`git log --format=%s 545ef2be..main -- trial/fable/made`, subject lines only: each must name 0234, or be a merge of it), stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so.
2. **The scratch root, by code, without reading.** `scratch-0235/root/`, filled by `git archive main | tar -x -C scratch-0235/root`; then copy, by `cp -r` and without opening them, the two trial sets' passage folders into its `made/passages/` and their eight question folders into its `made/questions/`. Then count, by code only, that `npx tsx scripts/bank/made-blind.ts --draft --root scratch-0235/root` shows exactly 2 sets and 8 questions (count the `--- set` lines; print none). If not, stop and say so.
3. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts --draft --root scratch-0235/root` (the draft sheet). **You do not open**, by any tool, before your answers are committed: any file under `trial/` (in the repo or the scratch root: sets, pairs, `key.json`, `makers.json`, `prompts/`); any file of `made/` (briefs and `RULES.md` too); anything in `checks/made/` (a listing of names by `git ls-tree` is allowed); any line of `BANK_STATUS.md`; the made-up bank or the tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0234 on `made/`, `checks/made/` or `trial/` (the subject lines above excepted); any `work/` branch of those notes and any `scratch-0*` folder but your own; any past passage or question or its records; the live sets `made-2025-s1-p3-3` and `made-2025-s3-p2-2` and their questions, git history included; reports of 0233 and 0234; anything on the `mailbox` branch. You do not run the compare until your answers are committed. **If the sheet shows anything beyond the passages, the questions' text, their choices and the words "typed answer", or does not hold exactly the 8 items, stop at once and say so.** If you open something by mistake, say so in the report.
4. **Blind to every site.** No web.
5. **The answers.** Into `trial/fable/checks/blind-91.json`, in the shape of the earlier blind files (you may read the code of `made-blind.ts` for the shape, not any blind file): one entry for each item, `{item, answer, why, sure, doubt}`, the items labelled as the sheet labels them. In the `why`, for choices: rule out each wrong choice by its fault; for a word's sense, name the words of the passage it rests on.
6. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
7. **Commit the blind answers alone, first.** Then copy `trial/fable/checks/blind-91.json` into `scratch-0235/root/checks/made/`, and run `npx tsx scripts/bank/made-blind.ts --compare --draft --blind 91 --note 0235 --root scratch-0235/root`. It writes `scratch-0235/root/checks/made/compare-91.json` with `"sheet": "draft"`; copy that one file to `trial/fable/checks/compare-91.json` and commit it. The compare must end with 0.
8. **After the compare, and only then,** you may open a trial question you differ on or were "not sure" of, and say in a line of your own where you part. Change no answer. Open no pair, key, prompt or `makers.json` even then.
9. **Nothing changes in any set.** No trial set or made unit changes; no status; no file of `checks/made/` in the repo.
10. **Our words only.** No eight words in a row of a trial or made passage, a brief, or a passage or question of the bank, in `trial/fable/checks/`.
11. **Change nothing else.** Only `trial/fable/checks/blind-91.json`, `trial/fable/checks/compare-91.json` and `BANK_STATUS.md`. No code, test, made unit, trial set, pair, key, prompt, `makers.json`, brief, record, list, note, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0235/`, never in `/tmp`. Run `tsx` from the repo root. **Delete `scratch-0235/root/` before you run the final `npm test`** (a full copy under the repo makes the address test fail, as 0233 found).
12. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.
13. **No answer of a trial or made question in `BANK_STATUS.md`, a commit message or the report:** the next blind session reads none of them, but keep them clean.

## The work

Branch `work/0235-trial-blind-91`, cut from `main`. The blind answers' commit first and alone; then the compare's commit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; `git diff main --stat` shows only rule 11's files; `npx tsx scripts/bank/check-made.ts` ends with 0 on the same 46 units; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file (46 active, 0 validated, 0 draft); merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 3 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Items on the sheet (by count of sets and questions); agree; differ; "not sure". For each that differs or is "not sure", by its trial id, a line of your own on where you part. No text of a passage or question, no answer.
4. Each check and its result. The tests, before and after. Any failing run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

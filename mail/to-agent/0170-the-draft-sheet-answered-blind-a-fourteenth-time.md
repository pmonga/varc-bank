# 0170 — The draft sheet answered blind: blind session 14

## Where this stands

Note 0167 took out `made-2025-s3-p2-1` and made `made-2025-s3-p2-2` (questions `made-2025-s3-q10-2` to `q13-2`). Note 0168 wrote its fact list (22 claims, all true). Note 0169 makes eight other units "validated" and "active". **After 0169, the draft sheet holds one set only: `made-2025-s3-p2-2`, four questions.** Before it is "validated" it needs two fresh blind readings, both sure and both agreeing with its answer (`made/RULES.md`, `check-made.ts` rule 8).

**You are blind session 14.** You answer the draft sheet only. A second fresh session (15) answers it in the next note, and sets the two side by side. Validation is a later note, after the supervisor's read.

**If 0169 is not on `main` (no 0169 line in `BANK_STATUS.md`, by `grep -c` only; read no line of it), stop and say so.** **If `git ls-tree main checks/made/` already lists `blind-14.json`, `compare-14.json`, `blind-15.json` or `readers-14-15.json`, stop and say so.** Do not open any file there. **If the draft units' text has changed since `a146263` by any note but 0169** (`git log --format=%s a146263..main -- made/passages made/questions`, subject lines only: each must name 0169, or be its merge), stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so.
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts --draft` (the draft sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/` (briefs and `RULES.md` too); anything in `checks/made/` (a listing of names by `git ls-tree` is allowed); any line of `BANK_STATUS.md`; the made-up bank or the tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0169 on `made/` or `checks/made/` (the subject lines above excepted); any `work/` branch of those notes and any `scratch-0*` folder; any past passage or question or its records; anything on the `mailbox` branch. You do not run the compare until your answers are committed. **If the sheet shows anything beyond passage, question and choices, or does not hold exactly 4 questions, stop at once and say so.** If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-14.json`, in the shape of the earlier blind files (you may read the code of `made-blind.ts` for the shape, not any blind file): one entry for each question of the draft sheet, in its order, `{item, answer, why, sure, doubt}`. Read the passage whole before its questions. For each question, rule out each wrong choice by its fault, in the `why`. For a summary, test each choice against every paragraph, the last one too.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then `npx tsx scripts/bank/made-blind.ts --compare --draft --blind 14 --note 0170`; it writes `checks/made/compare-14.json` with `"sheet": "draft"`.
7. **Nothing becomes "validated" or "active".** Every made unit stays as it is. You change no made file and no earlier file of `checks/made/`.
8. **After the compare, and only then,** you may open a made question where you differ from its answer or were "not sure", and say in a line of your own where you part. Change no answer.
9. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`.
10. **Change nothing else.** Only `checks/made/blind-14.json`, `compare-14.json` and `BANK_STATUS.md`. No code, test, made unit, brief, record, list, note, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0170/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.
12. **No answer of a made question in `BANK_STATUS.md` or a commit message.**

## The work

Branch `work/0170-draft-blind-14`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; `git diff main -- checks/made/` shows only the two new files; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 10's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Items on the draft sheet; agree; differ; "not sure". Each that differs or is "not sure", by its made id (from the compare), with a line of your own on where you part. No text of a passage or question, no answer.
4. Each check and its result. The tests, before and after. Any failing run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

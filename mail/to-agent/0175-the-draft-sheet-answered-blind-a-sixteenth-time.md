# 0175 — The draft sheet answered blind: blind session 16

## Where this stands

Note 0172 made two standing-alone units of CAT 2025 slot 1 from their briefs: `made-2025-s1-q10-1` (a summary, with choices) and `made-2025-s1-q17-1` (odd one out, typed answer). Note 0173 writes their fact lists. Note 0174 makes the set `made-2025-s3-p2-2` "validated" and "active". **After 0174, the draft sheet holds those two questions only.** Before they are "validated" each needs two fresh blind readings, both sure and both agreeing with its answer (`made/RULES.md`, `check-made.ts` rule 8).

**You are blind session 16.** You answer the draft sheet only. A second fresh session (17) answers it in the next note, and sets the two side by side. Validation is a later note, after the supervisor's read.

**If 0173 or 0174 is not on `main` (a 0173 line and a 0174 line in `BANK_STATUS.md`, by `grep -c` only; read no line of it), stop and say so.** **If `git ls-tree main checks/made/` already lists `blind-16.json`, `compare-16.json`, `blind-17.json` or `readers-16-17.json`, stop and say so.** Do not open any file there. **If the draft units' text has changed since `63e0842` by any note but 0173 or 0174** (`git log --format=%s 63e0842..main -- made/passages made/questions`, subject lines only: each must name 0173 or 0174, or be a merge of one), stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so.
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts --draft` (the draft sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/` (briefs and `RULES.md` too); anything in `checks/made/` (a listing of names by `git ls-tree` is allowed); any line of `BANK_STATUS.md`; the made-up bank or the tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0174 on `made/` or `checks/made/` (the subject lines above excepted); any `work/` branch of those notes and any `scratch-0*` folder; any past passage or question or its records; anything on the `mailbox` branch. You do not run the compare until your answers are committed. **If the sheet shows anything beyond each question's text, its choices and the words "(typed answer)", or does not hold exactly 2 questions, `made-2025-s1-q10-1` and `made-2025-s1-q17-1`, stop at once and say so.** If you open something by mistake, say so in the report, for which items.
3. **Blind to every site.** No web.
4. **The answer.** Into `checks/made/blind-16.json`, in the shape of the earlier blind files (you may read the code of `made-blind.ts` for the shape, not any blind file): one entry for each question of the draft sheet, in its order, `{item, answer, why, sure, doubt}`. For a question with choices, rule out each wrong choice by its fault, in the `why`. For a summary, test each choice against every sentence of the paragraph, the last one too. For an odd one out, give the order of the four that belong, and say why the odd sentence fits no place among them. A typed answer is the number you would key in, as the sheet asks.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then `npx tsx scripts/bank/made-blind.ts --compare --draft --blind 16 --note 0175`; it writes `checks/made/compare-16.json` with `"sheet": "draft"`.
7. **Nothing becomes "validated" or "active".** Every made unit stays as it is. You change no made file and no earlier file of `checks/made/`.
8. **After the compare, and only then,** you may open a made question where you differ from its answer or were "not sure", and say in a line of your own where you part. Change no answer.
9. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`.
10. **Change nothing else.** Only `checks/made/blind-16.json`, `compare-16.json` and `BANK_STATUS.md`. No code, test, made unit, brief, record, list, note, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0175/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.
12. **No answer of a made question in `BANK_STATUS.md` or a commit message.**

## The work

Branch `work/0175-draft-blind-16`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; `git diff main -- checks/made/` shows only the two new files; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 10's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Items on the draft sheet; agree; differ; "not sure". Each that differs or is "not sure", by its made id (from the compare), with a line of your own on where you part. No text of a passage or question, no answer.
4. Each check and its result. The tests, before and after. Any failing run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

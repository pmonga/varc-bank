# 0210 — The draft sheet answered blind: blind session 22

## Where this stands

Notes 0199 to 0209 made, made again and gave fact lists to the draft units of CAT 2024 slot 1 and the three order questions of CAT 2025 made again. All are `"draft"`. Before one is "validated" it needs two fresh blind readings, both sure and both agreeing with its answer (`made/RULES.md`, `check-made.ts` rule 8).

The draft sheet should hold **22 items**: three reading sets of four (`made-2024-s1-p1-2` with q05-2 to q08-2; `made-2024-s1-p3-2` with q15-2 to q18-2; `made-2024-s1-p4-2` with q20-2 to q23-2) and ten that stand alone (`made-2024-s1-q01-1`, `q02-1`, `q04-1`, `q09-1`, `q10-1`, `q19-2`, `q24-1`; `made-2025-s1-q19-5`, `made-2025-s2-q24-2`, `made-2025-s3-q06-2`).

**You are blind session 22.** You answer the draft sheet only. A second fresh session (23) answers it in the next note and sets the two side by side. Validation is a later note, after the supervisor's read.

The question at the end of report 0208 is answered: what was done stands, and the brief stays as it is. Nothing to do for it here.

**If 0209 is not on `main` (a 0209 line in `BANK_STATUS.md`, by `grep -c` only; read no line of it), stop and say so.** **If `git ls-tree main checks/made/` already lists `blind-22.json`, `compare-22.json`, `blind-23.json` or `readers-22-23.json`, stop and say so.** Do not open any file there. **If a made question's or passage's text has changed since `94d2687` by any note but 0209** (`git log --format=%s 94d2687..main -- made/passages made/questions`, subject lines only: each must name 0209, or be a merge of it), stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so. **If it prints a unit as holding a claim to be made again, or as having no facts, stop and say so.**
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts --draft` (the draft sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/` (briefs and `RULES.md` too); anything in `checks/made/` (a listing of names by `git ls-tree` is allowed); any line of `BANK_STATUS.md`; the made-up bank or the tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0209 on `made/` or `checks/made/` (the subject lines above excepted); any `work/` branch of those notes and any `scratch-0*` folder; any past passage or question or its records; anything on the `mailbox` branch. You do not run the compare until your answers are committed. **If the sheet shows anything beyond the passages, the questions' text, their choices and the words "typed answer", or does not hold exactly the 22 items named above, stop at once and say so.** If you open something by mistake, say so in the report.
3. **Blind to every site.** No web.
4. **The answers.** Into `checks/made/blind-22.json`, in the shape of the earlier blind files (you may read the code of `made-blind.ts` for the shape, not any blind file): one entry for each item, `{item, answer, why, sure, doubt}`. A typed answer is given as the code reads it (for an order, the sentence numbers in order, no spaces; for an odd one out, the one number). In the `why`: for choices, rule out each wrong choice by its fault; for a summary, test each choice against every sentence of the paragraph, the last one too; for an order, name the link that joins each pair; for an odd one out, say the line the others make and why the one breaks it; for a place, say what the sentence picks up before it and what picks it up after; for a tone, name the words of the passage it rests on.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then `npx tsx scripts/bank/made-blind.ts --compare --draft --blind 22 --note 0210`; it writes `checks/made/compare-22.json` with `"sheet": "draft"`.
7. **Nothing becomes "validated" or "active".** Every made unit stays as it is. You change no made file and no earlier file of `checks/made/`.
8. **After the compare, and only then,** you may open a made question you differ on or were "not sure" of, and say in a line of your own where you part. Change no answer.
9. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`.
10. **Change nothing else.** Only `checks/made/blind-22.json`, `compare-22.json` and `BANK_STATUS.md`. No code, test, made unit, brief, record, list, note, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0210/`, never in `/tmp`. Run `tsx` from the repo root. Count lines of the sheet or of `BANK_STATUS.md` by code only; print none.
11. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.
12. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0210-draft-blind-22`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; `git diff main -- checks/made/` shows only the two new files; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 10's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Items on the draft sheet; agree; differ; "not sure". For each that differs or is "not sure", by its made id, a line of your own on where you part. No text of a passage or question, no answer.
4. Each check and its result. The tests, before and after. Any failing run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

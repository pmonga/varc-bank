# 0247 — The draft sheet answered blind: blind session 31, and readings 30 and 31 side by side

## Where this stands

Note 0244 made the reading set of CAT 2025 slot 2 passage 4 again, from the brief loosened by note 0243: `made-2025-s2-p4-2` with `made-2025-s2-q18-2`, `q19-2`, `q20-2`, `q21-2`. Note 0245 gave it its fact list. It is `"draft"`. Before it is "validated" it needs two fresh blind readings, both sure and both agreeing with its answers (`made/RULES.md`, `check-made.ts` rule 8). The owner's word (19 Dec): two blind readings of a new unit, no more. This is the second and last.

The draft sheet should hold **4 items**: the one set `made-2025-s2-p4-2` and its four questions, and nothing else.

Note 0246 had a fresh session answer the draft sheet blind (`checks/made/blind-30.json`, `compare-30.json`, `"sheet": "draft"`). **You are blind session 31.** Then readings 30 and 31 are set side by side by code (`--readers --draft`), which writes `checks/made/readers-30-31.json`. Validation, or a remake, is a later note, after the supervisor's read.

**If 0246 is not on `main` (`git ls-tree main checks/made/` lists `blind-30.json` and `compare-30.json`; and a 0246 line is in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Do not open those files to check. **If `git ls-tree main checks/made/` already lists `blind-31.json`, `compare-31.json` or `readers-30-31.json`, stop and say so.** **If a made question's or passage's text has changed since `f85993e9` by any note but 0245** (`git log --format=%s f85993e9..main -- made/passages made/questions`, subject lines only: each must name 0245, or be a merge of it), stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes. `check-made.ts` prints only unit ids; if it prints a choice or an answer, stop reading its output and say so. **If it prints a unit as holding a claim to be made again, or as having no facts, stop and say so.**
2. **Blind to the made records and to every earlier reading.** For your answers you see **only** the output of `npx tsx scripts/bank/made-blind.ts --draft` (the draft sheet). **You do not open**, by any tool, before your answers are committed: any file of `made/` (briefs and `RULES.md` too); anything in `checks/made/` (a listing of names by `git ls-tree` is allowed); any line of `BANK_STATUS.md`; the made-up bank or the tests of `check-made` or of the compare; the diff or log of any commit of notes 0095 to 0246 on `made/` or `checks/made/` (the subject lines above excepted); any `work/` branch of those notes and any `scratch-0*` folder; any past passage or question or its records; the live set `made-2025-s2-p4-1` and its questions (`made-2025-s2-q18-1` to `q21-1`), git history included; anything on the `mailbox` branch. You do not run the compare until your answers are committed. **If the sheet shows anything beyond the passages, the questions' text, their choices and the words "typed answer", or does not hold exactly the 4 items named above, stop at once and say so.** If you open something by mistake, say so in the report.
3. **Blind to every site.** No web.
4. **The answers.** Into `checks/made/blind-31.json`, in the shape of the earlier blind files (you may read the code of `made-blind.ts` for the shape, not any blind file): one entry for each item, `{item, answer, why, sure, doubt}`. In the `why`, for choices: rule out each wrong choice by its fault; for a word's sense, name the words of the passage it rests on.
5. **Say a doubt where it is.** If two careful readers could pick differently, `"not sure"`, and name the other answer.
6. **Commit the blind answers alone, first.** Then `npx tsx scripts/bank/made-blind.ts --compare --draft --blind 31 --note 0247`; it writes `checks/made/compare-31.json` with `"sheet": "draft"`.
7. **The side by side of 30 and 31.** `npx tsx scripts/bank/made-blind.ts --readers --draft --blinds 30,31 --note 0247`; it writes `checks/made/readers-30-31.json` and leaves every earlier `readers*.json` as it is. If the code cannot do that as it is, stop and say so; do not mend it in this note.
8. **Nothing becomes "validated" or "active".** Every made unit stays as it is. You change no made file and no earlier file of `checks/made/`.
9. **After the side by side, and only then,** you may open a made question where the readings part or a reader was "not sure", and say in a line of your own where they part. Change no answer.
10. **Our words only.** No eight words in a row of a made passage, a brief, or a passage or question of the bank, in `checks/made/`.
11. **Change nothing else.** Only `checks/made/blind-31.json`, `compare-31.json`, `readers-30-31.json` and `BANK_STATUS.md`. No code, test, made unit, brief, record, list, note, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0247/`, never in `/tmp`. Run `tsx` from the repo root. Count lines of the sheet or of `BANK_STATUS.md` by code only; print none.
12. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.
13. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0247-draft-blind-31`, cut from `main`. The blind answers' commit first and alone; then the compare's run; then the side by side; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); the compare ends with 0; the side by side ends with 0; `git diff main -- checks/made/` shows only the three new files; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 11's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits (the blind answers' apart).
2. That nothing of rule 2 was opened before the blind answers were committed, and how you kept to it. Anything opened by mistake.
3. Items on the draft sheet; agree; differ; "not sure".
4. The readings of 30 and 31, item by item: whether all three (record, 30, 31) agree with both blinds sure; where they part or a reader is "not sure", by its made id, a line of your own on where they part. No text of a passage or question, no answer.
5. Each check and its result. The tests, before and after. Any failing run, by name. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

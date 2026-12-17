# 0003 — The solve of CAT 2025 slot 1, blind, in the whole form (the sample paper)

## Where this stands

Note 0002 builds the empty records of CAT 2025 slot 1 (`questions/2025-slot1/`, `passages/2025-slot1/`), with `scripts/bank/check-records.ts` and `scripts/bank/key.ts`. This note fills them: every VARC question of that one paper solved, blind, by our own reading. **It is the sample: the planning chat reads it before any other paper is solved.** Do this paper only.

**If note 0002 is not merged on `main` (the records of 2025 slot 1 built, and `check-records.ts --paper 2025-1` ends with 0), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, both checks: all pass before you change anything.
2. **Blind.** You solve from `question.json` and `passage.json` only. **You do not open the read files' `key`, the kept page, or anything of the site's solution, explanation, video or hints.** You do not look for an answer anywhere: no web, no other file. Our answer comes from our own reading.
3. **Order.** Solve every question, fill every record, and **commit the solves first.** Only then run `scripts/bank/key.ts --paper 2025-1`, in a commit of its own. Never change an answer after the key is in. Where ours and the page's differ, both stand as they are and the question is listed in the report.
4. **Read each passage whole first,** and fill its `reading.json`: subject, kind of writing, the run of the argument part by part, the tone. Our own words.
5. **Each question, the whole form** (the shape is in note 0002): the answer; every sound way a student could really use, the shortest first, each with its steps, skills and knowledge; **for every wrong choice, why it is wrong**, one line; the check of the answer; `css.json` with where the answer rests (in our words), the entry point, the trap of every wrong choice, and the measures. No level, no time.
6. **In VARC an answer can be argued. Say so where it is.** If two careful readers could pick differently, mark `sure: "not sure"` and say in `doubt` which other choice and why. Never hide a doubt to look sure.
7. **Skills and knowledge apart,** into `study/skills.md` and `study/knowledge.md`. A skill is what she can do; knowledge is what she must know. **A skill is general:** one a lesson can be built on, used across many questions, not one question's trick; and not so broad that it is a whole module's name (not "reading comprehension"). Reuse an entry before you add one. Each skill names the knowledge it rests on. Aim for a list a teacher would recognise, not one entry for each question.
8. **Our words only.** No eight words in a row of a passage or a question in any record of ours or in `study/`. Where a line matters, name its paragraph and say what it does; do not quote it.
9. **The kinds.** Use 0002's first list. Add a kind only when none fits, and name it in the report.
10. No request to any site.
11. Set each solved question's `metadata.status` to `"solved"`, with one entry in `review` (`{by: "agent", note: "0003", what: "first blind solve"}`) and the date.

## The work

Branch `work/0003-solve-2025-1`, cut from `main`. No new code is needed; if you mend a check, it is with a test, and never loosened.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0; `BANK_STATUS.md` (one line under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits (the solve's and the key's apart).
2. The count: questions solved; sure and not sure; ways (how many questions have more than one).
3. The key the page marks: how many have one; agree; differ (each by year, slot and number); none.
4. Each question marked not sure: its number and, in a line of your own, what the doubt is. No text of the question.
5. The kinds: a table, kind by count. Any kind added.
6. The lists: how many skills, how many knowledge entries; the skill ids, each with how many questions use it.
7. A sample by rule: questions 2, 7, 12, 17 and 22 (or the nearest that exist): for each its kind, its skill ids, its best wrong choice and closeness. Ids only.
8. Each check and its result. What was not run. Anything in the shape that did not fit a question.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

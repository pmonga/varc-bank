# 0010 — The solve of CAT 2025 slot 3, blind, in the whole form

## Where this stands

The sample (CAT 2025 slot 1) is read and its shape stands. CAT 2025 slot 2 is solved (note 0008, reviewed sound) and its second blind solve is note 0009. From here every paper is solved, newest first, one paper to a note. This note: **CAT 2025 slot 3 only,** done as 0008 did slot 2. Its records are not built yet; you build them first, with the build of 0002, then solve. A second blind solve of this paper follows in a note of its own (0011): it is the last paper solved twice, so the planning chat can see how often two solves agree on three papers.

**If note 0008 is not merged on `main` (every `solution.json` of 2025 slot 2 filled, and `npx tsx scripts/bank/check-records.ts --paper 2025-2 --solved` ends with 0), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` and `--paper 2025-2 --solved`: all pass before you change anything.
2. **Build.** `npx tsx scripts/bank/build.ts --paper 2025-3`, then `check-records.ts --paper 2025-3` (without `--solved`) ends with 0. Commit the empty records alone. If the build or the check does not fit this paper, mend the code with a test, never loosened, and say so.
3. **Blind.** You solve from `question.json` and `passage.json` only. **You do not open the read files' `key`, the kept page, or anything of the site's solution, explanation, video or hints.** No web, no other file. You may read `study/skills.md` and `study/knowledge.md`, to reuse their entries. You do not open the records of any other paper to solve: each paper stands on its own reading. To see how a filled record is laid out, you may open one filled record of 2025 slot 1 (the four files of one question), and nothing more of any other paper; say which in the report.
4. **Order.** Solve every question, fill every record, and **commit the solves first.** Only then run `npx tsx scripts/bank/key.ts --paper 2025-3`, in a commit of its own. Never change an answer after the key is in. Where ours and the page's differ, both stand and the question is listed in the report.
5. **Read each passage whole first,** and fill its `reading.json`: subject, kind of writing, the run of the argument part by part, the tone. Our own words. Paragraphs by the passage's own numbers.
6. **Each question, the whole form,** as in 0003: the answer; every sound way a student could really use, the shortest first, each with its steps, skills and knowledge; **for every wrong choice, why it is wrong**, one line; the check of the answer; `css.json` with where the answer rests (paragraphs by number, and in our words), the entry point, the trap of every wrong choice, and the measures. No level, no time.
7. **Say a doubt where it is.** If two careful readers could pick differently, `sure: "not sure"`, and **`doubt` names the rival choice (or for a typed order the rival order) and the case for it**, as 2025 slot 1 q02 does. Never hide a doubt to look sure; never mark a doubt you do not have.
8. **Skills and knowledge apart,** in `study/skills.md` and `study/knowledge.md`, drafts. A skill is general: one a lesson can be built on, used across many questions; not one question's trick, and not a whole module's name. **Reuse an entry before you add one.** Each skill names the knowledge it rests on. Name every entry added in the report.
9. **The kinds.** The list in `records.ts`, now with `"assumption"`. Add a kind only when none fits, and name it in the report.
10. **Status.** Each solved question `"solved"`, with one `review` entry `{by: "agent", note: "0010", what: "first blind solve", on}`. Never `"validated"`.
11. **Our words only.** No eight words in a row of a passage or a question in any record of ours, in `study/`, a test, the report, `BANK_STATUS.md` or a commit message. Name a paragraph and say what it does; do not quote it.
12. **`BANK_STATUS.md`: counts only.** Your line gives how many are sure and not sure, and **no question numbers** of the not-sure ones. The second solver reads that file first.
13. **Stop and say so** in the report (after the gate, do not hold the merge for it) if more than a quarter of the paper is "not sure", or if a passage was read out wrongly (a question tied to the wrong passage, a paragraph split or joined wrongly). Do not mend a read file by hand.
14. No request to any site.

## The work

Branch `work/0010-solve-2025-3`, cut from `main`. No new code is needed unless rule 2 calls for a mend.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-3 --solved` ends with 0; `check-records.ts --paper 2025-1 --solved` and `--paper 2025-2 --solved` still end with 0; `BANK_STATUS.md` (one line under "Notes", counts only); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits (the build's, the solve's and the key's apart).
2. The paper: questions, passages, tied, alone, typed.
3. The count: solved; sure and not sure; ways (how many questions have more than one).
4. The key the page marks: how many have one; agree; differ (each by number); none.
5. Each question marked not sure: its number, the rival choice, and in a line of your own what the doubt is. No text of the question. (The report is not read by the second solver; `BANK_STATUS.md` is.)
6. The kinds: a table, kind by count. Any kind added.
7. The lists: skills and knowledge, how many before and after; each entry added, by id; each skill id with how many questions of this paper use it.
8. The answers by choice: how many of the choice questions have answer 1, 2, 3, 4.
9. A sample by rule: questions 3, 8, 13, 18 and 23 (or the nearest that exist): for each its kind, its skill ids, its best wrong choice and closeness. Ids only.
10. Each check and its result. What was not run. Anything in the shape that did not fit a question. Anything under rule 13.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

# 0030 — The solve of CAT 2021 slot 2, blind, in the whole form

## Where this stands

The three papers of 2025 are solved, the last two solved twice; CAT 2024 slots 1, 2 and 3 and CAT 2023 slots 1, 2 and 3 are solved; CAT 2022 slots 1, 2 and 3 are solved (0024, 0025, 0027); note 0029 solves CAT 2021 slot 1; notes 0026 and 0028 fetch and read the key pages of papers solved before, and are not this note's business. From here **one solve a paper**, newest first, one paper to a note, and no second blind solve. This note: **CAT 2021 slot 2 only,** done as 0010 did 2025 slot 3, with one addition: each typed order is checked by code against the pairs its own steps fix (note 0016) before the solve is committed. Its records are not built yet; you build them first, then solve.

**If note 0016 is not merged on `main` (`check-records.ts` reads `checks/<paper>/order-pairs.json` under `--solved`), stop and say so.** This note does not wait for 0028 or 0029: it needs neither. If one is not merged, go on and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for `2025-1`, `2025-2`, `2025-3`, `2024-1`, `2024-2`, `2024-3`, `2023-1`, `2023-2`, `2023-3`, `2022-1`, `2022-2`, `2022-3`, and `2021-1` where it is on `main`: all pass before you change anything.
2. **Build.** `npx tsx scripts/bank/build.ts --paper 2021-2`, then `check-records.ts --paper 2021-2` (without `--solved`) ends with 0. Commit the empty records alone. If the build or the check does not fit this paper, mend the code with a test, never loosened, and say so. **Know before you build:** I ran the build of this paper in a scratch copy of my own and its check passed unchanged: 24 questions, 4 passages (16 tied, 8 alone); five questions are typed (q06, q12, q18 with four numbered sentences; q01, q24 with five). Some may be an order and some the sentence that does not belong; the solve decides the kind. Each typed question's numbered sentences must read 1 to n in a row (the check of note 0020).
3. **Blind.** You solve from `question.json` and `passage.json` only. **You do not open the read files' `key`, the kept page, or anything of the site's solution, explanation, video or hints.** No web, no other file. You may read `study/skills.md` and `study/knowledge.md`, to reuse their entries. **You do not open anything in `past_papers/raw-keys/` or `past_papers/keys/`, of any paper, even if notes 0026 and 0028 have put files there** (the owner, 17 Dec: a solve stays blind). You do not open the records of any other paper to solve. To see how a filled record is laid out, you may open the four files of one question of 2025 (any slot) or of 2024 (any slot on `main`); not of 2023, 2022 or 2021, and nothing more of any other paper: not a second question, not a `reading.json`, not a pairs file (notes 0022 to 0027 kept to this; keep to it). Say which in the report.
4. **Order.** Solve every question, fill every record, write the order pairs (rule 8), and **commit the solves first.** Only then run `npx tsx scripts/bank/key.ts --paper 2021-2`, in a commit of its own. Never change an answer after the key is in. Where ours and the page's differ, both stand and the question is listed in the report.
5. **Read each passage whole first,** and fill its `reading.json`: subject, kind of writing, the run of the argument part by part, the tone. Our own words. Paragraphs by the passage's own numbers.
6. **Each question, the whole form,** as in 0010: the answer; every sound way a student could really use, the shortest first, each with its steps, skills and knowledge; **for every wrong choice, why it is wrong**, one line; the check of the answer; `css.json` with where the answer rests (paragraphs by number, and in our words), the entry point, the trap of every wrong choice, and the measures. No level, no time.
7. **Say a doubt where it is.** If two careful readers could pick differently, `sure: "not sure"`, and **`doubt` names the rival choice (or for a typed order the rival order) and the case for it.** Never hide a doubt to look sure; never mark a doubt you do not have.
8. **Typed orders against their own steps.** Write `checks/2021-slot2/order-pairs.json` (the form of 0016): for each typed order, the pairs its first way fixes, from the steps, not from the answer. Only the orders are listed; a sentence that does not belong is not. `check-records.ts --paper 2021-2 --solved` must pass with it **before the solve is committed.** If a pair does not fit your answer, read the question again and mend whichever is wrong, the steps or the answer, before the commit; say in the report which questions this caught and what you mended. After the key is in, nothing is mended.
9. **Skills and knowledge apart,** in `study/skills.md` and `study/knowledge.md`, drafts. A skill is general: one a lesson can be built on, used across many questions; not one question's trick, and not a whole module's name. **Reuse an entry before you add one.** Each skill names the knowledge it rests on. Name every entry added in the report.
10. **The kinds.** The list in `records.ts`. Add a kind only when none fits, and name it in the report. Where a kind fits only loosely, say which question in the report.
11. **Status.** Each solved question `"solved"`, with one `review` entry `{by: "agent", note: "0030", what: "first blind solve", on}`. Never `"validated"`.
12. **Our words only.** No eight words in a row of a passage or a question in any record of ours, in `study/`, `checks/`, a test, the report, `BANK_STATUS.md` or a commit message. Name a paragraph and say what it does; do not quote it.
13. **`BANK_STATUS.md`: counts only,** as before; no question numbers of the not-sure ones.
14. **Stop and say so** in the report (after the gate, do not hold the merge for it) if more than a quarter of the paper is "not sure", or if a passage was read out wrongly (a question tied to the wrong passage, a paragraph split or joined wrongly). Do not mend a read file by hand.
15. No request to any site.

## The work

Branch `work/0030-solve-2021-2`, cut from `main`. No new code is needed unless rule 2 calls for a mend.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records.ts --paper 2021-2 --solved` ends with 0 (with the order pairs); `--solved` for `2025-1`, `2025-2`, `2025-3`, `2024-1`, `2024-2`, `2024-3`, `2023-1`, `2023-2`, `2023-3`, `2022-1`, `2022-2`, `2022-3`, and `2021-1` where it is on `main`, still end with 0; the copy check of note 0028, if it is on `main`, ends with 0; `BANK_STATUS.md` (one line under "Notes", counts only); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits (the build's, the solve's and the key's apart).
2. The paper: questions, passages, tied, alone, typed.
3. The count: solved; sure and not sure; how many questions have more than one way.
4. The key the page marks: how many have one; agree; differ (each by number); none.
5. Each question marked not sure: its number, the rival, and in a line of your own what the doubt is. No text of the question.
6. The kinds: a table, kind by count. Any kind added; any loose fit, by number.
7. The lists: skills and knowledge, how many before and after; each entry added, by id; each skill id with how many questions of this paper use it.
8. The answers by choice: how many of the choice questions have answer 1, 2, 3, 4.
9. The order pairs: how many typed orders, how many pairs each; what rule 8 caught and what was mended, by number.
10. A sample by rule: questions 4, 9, 14, 19 and 24 (or the nearest that exist): for each its kind, its skill ids, its best wrong choice and closeness. Ids only.
11. Each check and its result. What was not run. Anything in the shape that did not fit a question. Anything under rule 14.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

# 0066 — The solve of CAT 2018 slot 2, blind, in the whole form

## Where this stands

Twenty-one papers are solved: all slots of 2025 to 2020, 2019 slots 1 and 2, and 2018 slot 1 (0061). I have read 0061 as a teacher, my answer first (every "not sure", every typed order, and eight more). **One solve a paper,** newest first, no second blind solve. This note: **CAT 2018 slot 2 only,** done exactly as 0061 did CAT 2018 slot 1, rule 8 b included. **34 questions,** passages and questions that stand alone mixed in the paper's order. Its records are not built yet; you build them first, then solve.

**Rule 8 b stays,** for the reason 0042 gave: of the answers 0037 read again with the key known, 3 of 5 it was persuaded on were orders where a link had been missed.

**If note 0061 is not merged on `main`, stop and say so.** This note does not wait for 0063, 0064 or 0065; if one is not merged, go on and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for every paper solved on `main` (21: 2018-1 to 2025-3): all pass before you change anything.
2. **Build.** `npx tsx scripts/bank/build.ts --paper 2018-2`, then `check-records.ts --paper 2018-2` (without `--solved`) ends with 0. Commit the empty records alone. If the build or the check does not fit this paper, mend the code with a test, never loosened, and say so. **Know before you build:** in a scratch copy of my own the build of this paper gave **34 questions, 5 passages, 24 tied to a passage, 10 standing alone**; seven are typed (q01, q17, q24, q25, q26, q27, q28), by the read files that have no choices. Each must read 4 or 5 sentences (the check of 0060). By their direction lines four look like orders and three like the sentence that does not belong; the solve decides the kind. Each typed question's numbered sentences must read 1 to n in a row (the check of note 0020).
3. **Blind.** You solve from `question.json` and `passage.json` only. **You do not open the read files' `key`, the kept page, or anything of the site's solution, explanation, video or hints.** No web, no other file. You may read `study/skills.md` and `study/knowledge.md`, to reuse their entries. **You do not open anything in `past_papers/raw-keys/`, `past_papers/keys/` or a `key-compare.json` in `checks/`, of any paper, even where notes 0026 to 0065 have put files there** (the owner, 17 Dec: a solve stays blind). You do not open the records of any other paper to solve. To see how a filled record is laid out, you may open the four files of one question of 2024 (any slot), **but not one that 0054 read again with the key known** (2024-1 q03, q13; 2024-2 q08, q13, q14, q18; 2024-3 q03, q07, q14, q17); not of 2025, 2023, 2022, 2021, 2020, 2019 or 2018 slot 1, and nothing more of any other paper: not a second question, not a `reading.json`, **not a pairs file.** The pairs file's form is given in rule 8 below. **Not of 2025: some of its records were written again after the key was read (0037), and they would tell you how the key reads an order.** Say which in the report.
4. **Order.** Solve every question, fill every record, write the order pairs (rule 8), and **commit the solves first.** Only then run `npx tsx scripts/bank/key.ts --paper 2018-2 --note 0066`, in a commit of its own. Never change an answer after the key is in. Where ours and the page's differ, both stand and the question is listed in the report.
5. **Read each passage whole first,** and fill its `reading.json`: subject, kind of writing, the run of the argument part by part, the tone. Our own words. Paragraphs by the passage's own numbers.
6. **Each question, the whole form,** as in 0010: the answer; every sound way a student could really use, the shortest first, each with its steps, skills and knowledge; **for every wrong choice, why it is wrong**, one line; the check of the answer; `css.json` with where the answer rests (paragraphs by number, and in our words), the entry point, the trap of every wrong choice, and the measures. No level, no time.
7. **Say a doubt where it is.** If two careful readers could pick differently, `sure: "not sure"`, and **`doubt` names the rival choice (or for a typed order the rival order) and the case for it.** Never hide a doubt to look sure; never mark a doubt you do not have.
8. **Typed orders against their own steps.** Write `checks/2018-slot2/order-pairs.json` (the form of 0016: one entry per typed order, `"qNN": {"pairs": [["a","b"], ...], "first": "a", "way": "<the name of the first way>"}`, sentence numbers as strings): for each typed order, the pairs its first way fixes, read off the steps of the first way as written, not off the answer field. You may write the file after the answer; what matters is that each pair is one a step of that way fixes, and you say in the report that you did so (note 0029 wrote them after, from the steps: that is fine). Only the orders are listed; a sentence that does not belong is not. `check-records.ts --paper 2018-2 --solved` must pass with it **before the solve is committed.** If a pair does not fit your answer, read the question again and mend whichever is wrong, the steps or the answer, before the commit; say in the report which questions this caught and what you mended. After the key is in, nothing is mended.
   - **8 b. Each typed order against its near rivals,** before its answer is written. (1) For each pair of the first way, name in its step the link in the sentences that fixes it: a pointing word and what it points to; a summing-up or restating sentence after what it sums up or restates; a mark such as "in fact" or "in short" and the claim it needs before it; a question and its answer; a general claim and its case. A pair with no such link is not fixed: say so. (2) **Naming its subject in full is no sign that a sentence opens**: a paragraph cut from a longer text may open on a pronoun. Choose the opener by what the others need before them. (3) Then take every order that moves **one** sentence of yours to another place, and say in a line of the second way (or of `wrong`) why each fails, by the passage. (4) If one of those rivals fails on no link, mark the question `"not sure"` and name that order as the rival in `doubt`, with its case. Say in the report, for each order, how many near rivals were tried and whether any survived.
9. **Skills and knowledge apart,** in `study/skills.md` and `study/knowledge.md`, drafts. A skill is general: one a lesson can be built on, used across many questions; not one question's trick, and not a whole module's name. **Reuse an entry before you add one.** Each skill names the knowledge it rests on. Name every entry added in the report.
10. **The kinds.** The list in `records.ts`. Add a kind only when none fits, and name it in the report. Where a kind fits only loosely, say which question in the report.
11. **Status.** Each solved question `"solved"`, with one `review` entry `{by: "agent", note: "0066", what: "first blind solve", on}`. Never `"validated"`.
12. **Our words only.** No eight words in a row of a passage or a question in any record of ours, in `study/`, `checks/`, a test, the report, `BANK_STATUS.md` or a commit message. Name a paragraph and say what it does; do not quote it.
13. **`BANK_STATUS.md`: counts only,** as before; no question numbers of the not-sure ones.
14. **Stop and say so** in the report (after the gate, do not hold the merge for it) if more than a quarter of the paper is "not sure", or if a passage was read out wrongly (a question tied to the wrong passage, a paragraph split or joined wrongly). Do not mend a read file by hand.
15. No request to any site.
16. **Run only the repo's own tools.** Run `tsx` from the repo root (`npx tsx ...` there, or `node_modules/.bin/tsx`), never from a folder outside it: in note 0060 a run from the scratch folder made npm download a copy of its own. If `npx` would install anything, stop that command and run it from the repo. Your scratch files stay in a folder of your own named for this note, never in `/tmp`.

## The work

Branch `work/0066-solve-2018-2`, cut from `main`. No new code is needed unless rule 2 calls for a mend.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records.ts --paper 2018-2 --solved` ends with 0 (with the order pairs); `--solved` for every other paper solved on `main` still ends with 0; the copy check (`npx tsx scripts/pastpapers/check-copy.ts`) ends with 0; `BANK_STATUS.md` (one line under "Notes", counts only); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits (the build's, the solve's and the key's apart).
2. The paper: questions, passages, tied, alone, typed.
3. The count: solved; sure and not sure; how many questions have more than one way.
4. The key the page marks: how many have one; agree; differ (each by number); none.
5. Each question marked not sure: its number, the rival, and in a line of your own what the doubt is. No text of the question.
6. The kinds: a table, kind by count. Any kind added; any loose fit, by number.
7. The lists: skills and knowledge, how many before and after; each entry added, by id; each skill id with how many questions of this paper use it.
8. The answers by choice: how many of the choice questions have answer 1, 2, 3, 4.
9. The order pairs: how many typed orders, how many pairs each; what rule 8 caught and what was mended, by number. For rule 8 b: each order, its near rivals tried, any that survived, and whether that made it "not sure".
10. A sample by rule: questions 3, 8, 13, 18 and 23 (or the nearest that exist): for each its kind, its skill ids, its best wrong choice and closeness. Ids only.
11. Each check and its result. What was not run. Anything in the shape that did not fit a question. Anything under rule 14.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

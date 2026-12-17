# 0004 — A second blind solve of CAT 2025 slot 1, and the compare by code

## Where this stands

Note 0003 solved every VARC question of CAT 2025 slot 1, blind, in the whole form (`questions/2025-slot1/`, `passages/2025-slot1/`). In VARC an answer can be argued. Before any other paper is solved, we need to see **how often two careful, separate solves agree.** This note is the second solve, done without seeing the first, and a compare by code. It is part of the sample the planning chat reads.

**If note 0003 is not merged on `main` (every `solution.json` of 2025 slot 1 filled, and `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved`: all pass before you change anything.
2. **Blind to the first solve.** For the solve you open only each `question.json` and `passage.json` of 2025 slot 1. **You do not open**, by any tool, before your solve is committed: any `solution.json`, `css.json`, `reading.json` or `metadata.json` of the paper; `study/skills.md` or `study/knowledge.md`; the read files (`past_papers/read/`); the kept page; the report of 0003; or the diff or log of the 0003 commits (`git show`, `git log -p`, `git diff` on those paths). You do not run `check-records.ts` with `--solved` again until your solve is committed. If you open one by mistake, say so in the report, for which questions.
3. **Blind to the site.** Nothing of the site's solution, explanation, video or hints, and no key. No web. Our answer comes from our own reading.
4. **The solve.** Read each passage whole first. For each of the 24 questions, write into one file, `checks/2025-slot1/second-solve.json`, a list of: `{id, answer, why (two or three lines, our words), wrong: [{choice, why_wrong}] (every wrong choice; for a typed order the nearest other order and why it fails; for the odd one out, why each other sentence belongs), sure: "sure" | "not sure", doubt (which other choice and why, or null)}`. `id` as the records name it (`2025-s1-q01`). A typed order is written as the paper asks it (the digits, in order).
5. **Say a doubt where it is.** If two careful readers could pick differently, `sure: "not sure"`. Never hide a doubt.
6. **Commit the second solve alone, first.** Only then write and run the compare.
7. **The compare, by code:** `scripts/bank/compare.ts --paper 2025-1` reads `second-solve.json` and each `solution.json`'s `answer` and `sure`, and writes `checks/2025-slot1/compare.json`: for each question `{id, first, second, agree, first_sure, second_sure}`, and the totals. A typed order agrees only if the digits match exactly. It changes no record: **a disagreement is never settled by picking one.** It is listed for a person.
8. **Our words only.** No eight words in a row of a passage or a question in `second-solve.json`. `compare.ts` runs the same eight-words test `check-records.ts` uses over `checks/`, and fails if it finds any. Reuse that code; do not write a second copy.
9. **After the compare, and only then,** you may read the first solve's `solution.json` for each question where the two disagree, and say in the report, in a line of your own, where the two readings part. Do not change either answer.
10. No request to any site. A passage's text is never copied into a test, the report, `BANK_STATUS.md` or a commit message. Tests use made-up text.

## The work

Branch `work/0004-second-solve-2025-1`, cut from `main`.

**Proof.** Tests on a made-up paper: (a) `compare.ts` marks agree and disagree rightly, for a choice and for a typed order (one digit swapped disagrees); (b) it changes no record (each file's bytes the same after a run); (c) it ends with 1 when `second-solve.json` holds eight words in a row of the made-up passage, and when a question of the paper is missing from it. Each test fails before its code.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0; `npx tsx scripts/bank/compare.ts --paper 2025-1` ends with 0; `BANK_STATUS.md` (one line under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits (the second solve's and the compare's apart).
2. That the first solve was not opened before the second was committed, and how you kept to it. Anything opened by mistake.
3. The totals: questions; agree; disagree. Of the disagreements, how many RC and how many VA.
4. Each disagreement by year, slot and number: the two answers (choice letters or digits), each solve's `sure`, and in a line of your own where the two readings part. No text of the question or passage.
5. Sure and not sure in the second solve; how many questions either solve marked not sure.
6. The tests added, by name, and the count before and after.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

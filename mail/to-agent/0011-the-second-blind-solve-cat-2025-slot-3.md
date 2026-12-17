# 0011 — A second blind solve of CAT 2025 slot 3, and the compare

## Where this stands

Note 0010 solved CAT 2025 slot 3. The planning chat wants the rate at which two separate solves of ours agree, on three papers (2025 slots 1, 2 and 3). This is the second solve of slot 3, the last paper solved twice, done without seeing the first, and the compare by the code of 0004 (`scripts/bank/compare.ts`). No new code should be needed.

**If note 0010 is not merged on `main` (every `solution.json` of 2025 slot 3 filled, and `npx tsx scripts/bank/check-records.ts --paper 2025-3 --solved` ends with 0), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/bank/check-records.ts --paper 2025-3 --solved`: all pass before you change anything. That check prints counts only; do not read its problems' detail beyond pass or fail.
2. **Blind to the first solve.** For the solve you open only each `question.json` and `passage.json` of 2025 slot 3. **You do not open**, by any tool, before your solve is committed: any `solution.json`, `css.json`, `reading.json` or `metadata.json` of the paper; `study/skills.md` or `study/knowledge.md`; the read files (`past_papers/read/`); the kept page; the 0010 commits' diffs or logs (`git show`, `git log -p`, `git diff` on those paths); any mail. **`BANK_STATUS.md`:** read it as `CLAUDE.md` says, but its 0010 line gives counts only; if it names any question of 2025 slot 3 as not sure, say so in the report. If you open anything above by mistake, say so, for which questions.
3. **Blind to the site.** Nothing of the site's solution, explanation, video or hints, and no key. No web. Our answer comes from our own reading.
4. **The solve.** Read each passage whole first. For each question, into one file, `checks/2025-slot3/second-solve.json`, the same entries as 0004: `{id, answer, why (two or three lines, our words), wrong: [{choice, why_wrong}] (every wrong choice; for a typed order the nearest other order and why it fails; for the odd one out, why each other sentence belongs), sure: "sure" | "not sure", doubt}`. Where `not sure`, `doubt` names the rival choice or order and the case for it. Paragraphs by the passage's own numbers.
5. **Say a doubt where it is.** Never hide one; never mark one you do not have.
6. **Commit the second solve alone, first.** Only then run `npx tsx scripts/bank/compare.ts --paper 2025-3`, and commit `compare.json` apart.
7. **A disagreement is never settled by picking one.** No record changes in this note. It is listed for a person.
8. **After the compare, and only then,** you may read the first solve's `solution.json` for each question where the two disagree, and say in the report, in a line of your own, where the two readings part.
9. Our words only: no eight words in a row of a passage or a question in `second-solve.json`, the report, `BANK_STATUS.md` or a commit message. `compare.ts` and `check-records.ts` test `checks/` for it.
10. **`BANK_STATUS.md`: counts only,** as before.
11. No request to any site.

## The work

Branch `work/0011-second-solve-2025-3`, cut from `main`. If `compare.ts` does not fit this paper, mend it with a test that fails before the mend, never loosened, and say so.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-3 --solved` ends with 0; `npx tsx scripts/bank/compare.ts --paper 2025-3` ends with 0; `git diff main -- questions passages study` is empty; `BANK_STATUS.md` (one line under "Notes", counts only); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits (the second solve's and the compare's apart).
2. That the first solve was not opened before the second was committed, and how you kept to it. Anything opened by mistake. Whether `BANK_STATUS.md` named any not-sure question of this paper.
3. The totals: questions; agree; disagree; of the disagreements, how many RC and how many VA.
4. Each disagreement by year, slot and number: the two answers, each solve's `sure`, and in a line of your own where the two readings part. No text of the question or passage.
5. Sure and not sure in the second solve; how many questions either solve marked not sure; how many both did.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

# 0037 — The 2025 questions where our answer and the key differ: each read again, two cases where not persuaded

## Where this stands

Note 0032 compared our answers with the second site's key (`2iim`, not official), by code. In the three papers of 2025, 8 of 72 differ (`checks/2025-slot<s>/key-compare.json`, `result: "differ"`):

- 2025 slot 1: q01, q24
- 2025 slot 2: q07, q09, q12, q15
- 2025 slot 3: q01, q16

This note is **the sample** of this kind of work. After it I read every one, and the planning chat sees it, before the other 26 go on.

**If 0032 is not merged on `main`, stop and say so.** If 0036 is merged, rule 7 applies.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site.** No new page is fetched, for an explanation or anything else. The site's solution and video links are never followed (`CLAUDE.md`, past papers, rules 1 and 4).
3. **What you may read, for each of these 8 questions only:** its passage and question (`passage.json`, `question.json`), our records, `key-compare.json` (the key and the second solve), and `checks/2025-slot<s>/second-solve.json`. 0028 found **no explanation on the kept 2iim page** (it sits behind a solution link). So no explanation is read. If you find one is on the kept page after all, you may read the explanation of that one question only, by `CLAUDE.md` rule 5, and say so. Nothing of it is copied, put into other words line by line, or kept.
   - No page of the first site's solution, explanation or hints is opened (rule 4).
4. **For each question, read it again as a careful teacher, with the key known.** Work from the passage: where in it does the key's reading rest, and where does ours? Then one of two:
   - **(a) Persuaded by the key.** Our solution is written afresh, from the passage, in our own words: `answer` = the key; new ways; each wrong choice's line, including the one we had chosen and why it is wrong; `sure` as you honestly judge it; `doubt` names our old answer and its case if any case is left. The `css.json` is mended to match (where the answer rests, the trap, the closeness).
   - **(b) Not persuaded.** Our answer stays. `sure` = `"not sure"`. `doubt` holds both cases, in a few lines each: ours, and the key's, each tied to where it rests in the passage. The question is listed for a person.
   - Either way, add one `review` entry: `by: "agent"`, `note: "0037"`, `what: "re-solved after the key was read"` (exactly these words), `on` = the date. Raise `version` by one, set `updated`. Status stays `"solved"`. Nothing here is "validated".
5. **Never pick by count.** That the second solve sides with one side, or that the key is a site's, settles nothing. Only the passage does. Where the passage truly bears both readings, that is (b).
6. **A typed order** (2025-1 q01, 2025-2 q12, 2025-3 q01): show, by the pairs each order fixes, which link in the passage decides it. Mend `checks/2025-slot<s>/order-pairs.json` to the new first way's pairs where (a). The order check must pass.
7. **If 0036 is on `main`:** the record's `metadata.key.agrees_with_ours` follows the new answer. Run 0036's program for the three 2025 papers after the change. It must not mark any of these 8 "validated" (the review entry stops it).
8. **Our words only.** No eight words in a row of a passage, a question or a choice in `doubt`, `wrong`, the ways or the css, beyond what the records already allow. Run `check-copy.ts` and the `--solved` check.
9. **Then run `key-compare.ts --paper` for the three papers again**, and commit its new files.

## The work

Branch `work/0037-differs-2025`, cut from `main`. One commit for the 8 records (and pairs files), one for the compare files, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git diff main --stat -- questions` shows only the folders of these 8 questions; `passages/` unchanged; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. **One line for each of the 8:** paper, number; ours before → the key; (a) persuaded or (b) not; `sure` after; in a few words of your own, what in the passage decided it (paragraph and what it does, never its words).
3. The counts: persuaded, not persuaded. Of the persuaded, how many we had marked "sure".
4. Of the 8, what kind of slip ours was where (a): a line misread, a choice's scope missed, an order link missed, or other. One word each is enough.
5. Whether any explanation was read (expected: none), and of which question.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

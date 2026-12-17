# 0075 — The 2018 questions where our answer and the key differ: each read again, two cases where not persuaded

## Where this stands

The differs are read again a year to a note, by my gate (`from-owner.md`, 17 Dec, entry 5). 2025 (0037), 2024 (0054), 2023 (0059), 2022 (0065) and 2021 (0069) are done; 2020 is 0073 and 2019 is 0074. Do it the same way here.

**If 0074 is not on `main`, stop and say so.**

This is 2018. 8 differ (`checks/2018-slot<s>/key-compare.json`, `result: "differ"`):

- 2018 slot 1: q01, q04, q22, q28
- 2018 slot 2: q17, q25, q27, q28

Three were marked "sure" (2018-1 q22, q28; 2018-2 q25). All 8 are typed: one summary (2018-1 q01); four the sentence that does not belong (2018-1 q04, q22; 2018-2 q25, q27); three orders (2018-1 q28; 2018-2 q17, q28). Take the list from the files; if it is not these 8, say so and work from the files. 2018-1 q16 has no key: it is not part of this note.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **Run only the repo's own tools.** Run `tsx` from the repo root (`npx tsx ...` there, or `node_modules/.bin/tsx`), never from a folder outside it: in note 0060 a run from the scratch folder made npm download a copy of its own. If `npx` would install anything, stop that command and run it from the repo. Your scratch files stay in a folder of your own named for this note.
3. **No request to any site.** No page is fetched, for an explanation or anything else. The site's solution and video links are never followed (`CLAUDE.md`, past papers, rules 1 and 4). The second site's explanations are not fetched. **No kept key page is opened** (`past_papers/raw-keys/`): the key is in `key-compare.json`.
4. **What you may read, for each of these 8 questions only:** its passage if it has one and its question (`passage.json`, `question.json`), our records, and `key-compare.json`. No page of the first site's solution, explanation or hints is opened.
5. **For each question, read it again as a careful teacher, with the key known.** Work from the passage: where in it does the key's reading rest, and where does ours? Then one of two:
   - **(a) Persuaded by the key.** Only if you can **name the thing in the passage that our first solve missed** (a paragraph and what it does there; a link between two sentences; the scope a choice oversteps). **"The key says so" is never the reason.** If you cannot name one, it is (b). Then our solution is written afresh, from the passage, in our own words: `answer` = the key; new ways; each wrong choice's line, including the one we had chosen and why it is wrong; `sure` as you honestly judge it; `doubt` names our old answer and its case if any case is left. The `css.json` is mended to match.
   - **(b) Not persuaded.** Our answer stays. `sure` = `"not sure"`. `doubt` holds both cases, in a few lines each: ours, and the key's, each tied to where it rests in the passage. The question is listed for a person.
   - Either way, add one `review` entry: `by: "agent"`, `note: "0075"`, `what: "re-solved after the key was read"` (exactly these words), `on` = the date. Raise `version` by one, set `updated`. Status stays `"solved"`. Nothing here is "validated".
6. **Never pick by count.** That the key is a site's, or that we had marked ours "sure", settles nothing. Only the passage does. Where the passage truly bears both readings, that is (b). A question where a choice is "wrong" only because it says a little more or less than the passage is a case to weigh, not a slip to confess: say which.
7. **Typed questions.**
   - **The sentence that does not belong** (2018-1 q04, q22; 2018-2 q25, q27): for ours and for the key's, show by the links between the other sentences which one the paragraph does without, and whether those left read whole.
   - **The order** (2018-1 q28; 2018-2 q17, q28): show, by the links each answer makes or breaks, which link decides it. Where (a), mend that paper's `checks/2018-slot<s>/order-pairs.json` to the new first way's pairs; the order check must pass.
   - **The summary** (2018-1 q01): for each choice, say what of the paragraph's main line it keeps, drops or adds. The first site's page marks the same key as the second (`first_site` in the compare file); that is one more site's reading, not a reason.
8. **The key program after the change:** run `key.ts --paper <p> --note 0075` for 2018-1 and 2018-2. It must not mark any of these 8 "validated".
9. **Our words only.** No eight words in a row of a passage, a question or a choice in `doubt`, `wrong`, the ways or the css, beyond what the records already allow. Run `check-copy.ts` and the `--solved` check.
10. **Then run `key-compare.ts --paper` for 2018-1 and 2018-2 again**, and commit its new files.

## The work

Branch `work/0075-differs-2018`, cut from `main`. One commit for the 8 records (and a pairs file, for an order persuaded), one for the key run and the compare files, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git diff main --stat -- questions` shows only the folders of these 8 questions; `passages/` unchanged; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. **One line for each of the 8:** paper, number; ours before → the key; (a) persuaded or (b) not; `sure` before and after; **for (a), the thing in the passage our first solve missed**, for (b), where each case rests (paragraph and what it does, never its words).
3. The counts: persuaded, not persuaded. Of the persuaded, how many we had marked "sure".
4. Of the persuaded, what kind of slip ours was: a line misread, a choice's scope missed, a link missed, an order link missed, or other. One word each.
5. Whether any explanation or kept key page was opened (expected: none), and whether any tool was run from outside the repo (expected: none).
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

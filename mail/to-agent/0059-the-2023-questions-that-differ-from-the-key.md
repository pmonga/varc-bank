# 0059 — The 2023 questions where our answer and the key differ: each read again, two cases where not persuaded

## Where this stands

Note 0037 read again the 8 answers of 2025 that differed from the 2iim key (not official): 5 persuaded, 3 not, for a person. That was the sample. The planning chat has read it and says **yes: the others go on the same way, a year to a note, by my gate** (`from-owner.md`, 17 Dec, entry 5). This is 2023. 9 differ (`checks/2023-slot<s>/key-compare.json`, `result: "differ"`):

- 2023 slot 1: q05, q07, q21, q24
- 2023 slot 2: q12, q19, q21, q22
- 2023 slot 3: q12

Four of them were marked "sure" (2023-1 q07, q21; 2023-2 q21; 2023-3 q12). Take the list from the files; if it is not these 9, say so and work from the files.

2024 went before this (note 0054, merged `aacdf3f`): 7 persuaded, 3 not. I read all 10 myself; the way it was done stands. Do it the same way here.

**If 0055 (paragraphs cut at a page break joined) is not merged on `main`, stop and say so:** it renumbers the paragraphs of 2023 slot 3, and your lines must use the new numbers.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site.** No page is fetched, for an explanation or anything else. The site's solution and video links are never followed (`CLAUDE.md`, past papers, rules 1 and 4). **The second site's explanations are not fetched** (the planning chat, entry 5: each sits behind a solution address of its own, and that door stays shut). **No kept key page is opened** (`past_papers/raw-keys/`): the key is in `key-compare.json`.
3. **What you may read, for each of these 9 questions only:** its passage and question (`passage.json`, `question.json`), our records, and `key-compare.json`. No page of the first site's solution, explanation or hints is opened (rule 4).
4. **For each question, read it again as a careful teacher, with the key known.** Work from the passage: where in it does the key's reading rest, and where does ours? Then one of two:
   - **(a) Persuaded by the key.** Only if you can **name the thing in the passage that our first solve missed** (a paragraph and what it does there; a link between two sentences; the scope a choice oversteps). **"The key says so" is never the reason.** If you cannot name one, it is (b). Then our solution is written afresh, from the passage, in our own words: `answer` = the key; new ways; each wrong choice's line, including the one we had chosen and why it is wrong (it is a trap a good reader fell into); `sure` as you honestly judge it; `doubt` names our old answer and its case if any case is left. The `css.json` is mended to match (where the answer rests, the trap, the closeness).
   - **(b) Not persuaded.** Our answer stays. `sure` = `"not sure"`. `doubt` holds both cases, in a few lines each: ours, and the key's, each tied to where it rests in the passage. The question is listed for a person.
   - Either way, add one `review` entry: `by: "agent"`, `note: "0059"`, `what: "re-solved after the key was read"` (exactly these words), `on` = the date. Raise `version` by one, set `updated`. Status stays `"solved"`. Nothing here is "validated": a record rewritten after its key was seen is validated only by a person (the design copy v1.02, section 1).
5. **Never pick by count.** That the key is a site's, or that we had marked ours "sure", settles nothing. Only the passage does. Where the passage truly bears both readings, that is (b).
6. **A typed order, or a typed odd sentence** (typed here: 2023-1 q05, an odd sentence; 2023-1 q07, 2023-1 q24 and 2023-2 q19, orders): show, by the links each answer makes or breaks, which link in the passage decides it. Where (a) and the question is an order, mend `checks/2023-slot<s>/order-pairs.json` to the new first way's pairs. The order check must pass.
7. **The key program after the change:** run `key.ts --paper <p> --note 0059` for the three 2023 papers. It sets `agrees_with_ours` to follow the new answer (note 0043). It must not mark any of these 9 "validated" (the review entry stops it).
8. **Our words only.** No eight words in a row of a passage, a question or a choice in `doubt`, `wrong`, the ways or the css, beyond what the records already allow. Run `check-copy.ts` and the `--solved` check.
9. **Then run `key-compare.ts --paper` for the three papers again**, and commit its new files.

## The work

Branch `work/0059-differs-2023`, cut from `main`. One commit for the 9 records (and pairs files), one for the key run and the compare files, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git diff main --stat -- questions` shows only the folders of these 9 questions; `passages/` unchanged; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. **One line for each of the 9:** paper, number; ours before → the key; (a) persuaded or (b) not; `sure` before and after; **for (a), the thing in the passage our first solve missed**, for (b), where each case rests (paragraph and what it does, never its words).
3. The counts: persuaded, not persuaded. Of the persuaded, how many we had marked "sure".
4. Of the persuaded, what kind of slip ours was: a line misread, a choice's scope missed, an order link missed, or other. One word each is enough.
5. Whether any explanation or kept key page was opened (expected: none).
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

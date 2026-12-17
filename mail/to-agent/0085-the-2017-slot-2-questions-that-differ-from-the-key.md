# 0085 — The CAT 2017 slot 2 questions where our answer and the key differ: each read again, two cases where not persuaded

## Where this stands

**Sent again.** 0080 stopped at its start, because 0078 and 0079 had not run (`check-copy.ts` ended with 1 on the made-up test stems; mended in 0082). This is the same note under a new number. **If 0082 is not on `main`, stop and say so.**

The differs are read again a year to a note, by my gate (`from-owner.md`, 17 Dec, entry 5). 2025 to 2018 are done; 2017 slot 1 is 0084. 2017 slot 2 was solved blind in 0076 and is keyed in 0083. Its differs are read here, the same way as 0084. This is the last paper.

**If 0083 or 0084 is not on `main`, stop and say so.**

I do not know the list yet. **Take it from the files:** every question of `checks/2017-slot2/key-compare.json` with `result: "differ"`. Name them in the report. Questions with no key are not part of this note. **If none differ, make no record change:** say so, and merge only the `BANK_STATUS.md` line.

What I know of the paper (0076): 34 questions; typed: orders q01, q11, q19, q34; the sentence that does not belong q09, q10, q27; the rest are choice questions. Not sure: q01, q10, q11, q23, q25, q30, q32.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for every paper solved on `main` (all 24): all pass before you change anything.
2. **Run only the repo's own tools.** Run `tsx` from the repo root (`npx tsx ...` there, or `node_modules/.bin/tsx`), never from a folder outside it. If `npx` would install anything, stop that command and run it from the repo. Your scratch files stay in a folder of your own named for this note.
3. **No request to any site.** No page is fetched, for an explanation or anything else. The site's solution and video links are never followed (`CLAUDE.md`, past papers, rules 1 and 4). The second site's explanations are not fetched. **No kept key page is opened** (`past_papers/raw-keys/`): the key is in `key-compare.json`.
4. **What you may read, for each differing question only:** its passage if it has one and its question (`passage.json`, `question.json`), our records, and `key-compare.json`. No page of the first site's solution, explanation or hints is opened.
5. **For each question, read it again as a careful teacher, with the key known.** Work from the passage: where in it does the key's reading rest, and where does ours? Then one of two:
   - **(a) Persuaded by the key.** Only if you can **name the thing in the passage that our first solve missed** (a paragraph and what it does there; a link between two sentences; the scope a choice oversteps). **"The key says so" is never the reason.** If you cannot name one, it is (b). Then our solution is written afresh, from the passage, in our own words: `answer` = the key; new ways; each wrong choice's line, including the one we had chosen and why it is wrong; `sure` as you honestly judge it; `doubt` names our old answer and its case if any case is left. The `css.json` is mended to match.
   - **(b) Not persuaded.** Our answer stays. `sure` = `"not sure"`. `doubt` holds both cases, in a few lines each: ours, and the key's, each tied to where it rests in the passage. The question is listed for a person.
   - Either way, add one `review` entry: `by: "agent"`, `note: "0085"`, `what: "re-solved after the key was read"` (exactly these words), `on` = the date. Raise `version` by one, set `updated`. Status stays `"solved"`. Nothing here is "validated".
6. **Never pick by count.** That the key is a site's, or that we had marked ours "sure", settles nothing. Only the passage does. Where the passage truly bears both readings, that is (b). A choice "wrong" only because it says a little more or less than the passage is a case to weigh, not a slip to confess: say which.
7. **Typed questions.**
   - **The sentence that does not belong:** for ours and for the key's, show by the links between the other sentences which one the paragraph does without, and whether those left read whole.
   - **The order:** show, by the links each answer makes or breaks, which link decides it. Where (a), mend `checks/2017-slot2/order-pairs.json` to the new first way's pairs; the order check must pass.
   - **A summary or a main idea:** for ours and for the key's, say what of the main line each keeps, drops or adds, and which paragraphs it covers.
8. **The key program after the change:** run `npx tsx scripts/bank/key.ts --paper 2017-2 --note 0085`. It must not mark any of these questions "validated".
9. **Our words only.** No eight words in a row of a passage, a question or a choice in `doubt`, `wrong`, the ways or the css, beyond what the records already allow. Run `check-copy.ts` and the `--solved` check.
10. **Then run `npx tsx scripts/bank/key-compare.ts --paper 2017-2` again**, and commit its new files.

## The work

Branch `work/0085-differs-2017-2`, cut from `main`. One commit for the records (and the pairs file, for an order persuaded), one for the key run and the compare file, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each of the 24 papers; `git diff main --stat -- questions` shows only the folders of the differing questions; `passages/` unchanged; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The list taken from `key-compare.json`: how many agree, differ, have no key.
3. **One line for each differing question:** number; ours before → the key; (a) persuaded or (b) not; `sure` before and after; **for (a), the thing in the passage our first solve missed**, for (b), where each case rests (paragraph and what it does, never its words).
4. The counts: persuaded, not persuaded. Of the persuaded, how many we had marked "sure".
5. Of the persuaded, what kind of slip ours was: a line misread, a choice's scope missed, a link missed, an order link missed, or other. One word each.
6. Whether any explanation or kept key page was opened (expected: none), and whether any tool was run from outside the repo (expected: none).
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

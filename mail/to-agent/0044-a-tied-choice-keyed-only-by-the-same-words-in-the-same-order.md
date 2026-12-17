# 0044 — A tied choice keyed only where one of ours has the very same words in the same order

## Where this stands

Note 0038 left 5 questions without a 2iim key: **2021 slot 1 q02 and q23; 2021 slot 2 q03 and q19; 2021 slot 3 q10.** In each, the passage and the question matched ours surely, but their marked choice matched two of our choices closely (margin 0.056 to 0.153, under 0.2), because two of our choices share most of their words. The matcher scores words without their order. You found that in each, exactly one of our choices holds their marked choice's words in the same order.

**Decided (mine, the owner's to overrule):** a second test, used **only** where the choice match is tied, and strict enough that it guesses nothing: **their marked choice and one of ours are the very same words in the very same order** (after the reader's own normalising of case and marks). Not "contains"; the same. Where exactly one of ours is the same, that is the key; where none or more than one is, there is no key, as now, and the question is listed for a person. The bar (0.8) and the margin (0.2) are not changed. The planning chat's rule "a question matched by its words, then the right choice by its words; no key is ever guessed" holds: this is still a match by words, and only an exact one.

**If 0038 is not merged on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site.** The kept pages are read as they are and never changed. **The rules of 0031 hold whole** (its rules 3, 5, 6 and 7): what you may print of a page (a tree with word counts, and an answer mark of six words or fewer; **never a text of an explanation, a hint or a solution**); the key file's shape; `.gitignore`, `config/pastpapers.json` and `fetch.ts` unchanged.
3. **The reader (`read-keys.ts`), mended:** where the choice pick is `"tied"` and the passage and question picks are sure: compare their marked choice's word sequence with each of ours, the words normalised as the reader already normalises them. Exactly one the same → keyed; its `matched.how` says so (for example `"... then choice by the same words in order"`), and its choice score and margin are kept as they were found. None, or more than one → no key, `why_none` as now. **Nothing else in the reader changes:** a weak pick (under the bar) is never helped by this; a passage or question pick is never helped by this; a typed question is not touched.
4. **Tests first,** on a made-up page (every word made up) in a temporary folder of the repo's own: (a) a tied choice where one of ours is the same words in order → keyed, `how` says so; (b) a tied choice where one of ours only **contains** their words, or has them in another order → no key; (c) two of ours the same as theirs → no key; (d) a weak choice (under the bar) whose words are the same as one of ours in order → still as today (say what today gives); (e) a choice that was sure before → the same bytes as before. Each test that proves new behaviour fails before its code; say which passed before and why.
5. **Then run the reader for every paper with a kept page** (the 16 keyed papers, and 2020-1 if 0041 has keyed it). **Only key entries that were `"tied"` may change.** Every other entry, and every other key file, must come out the same bytes. If not, stop and say which.
6. **Then `key.ts` and `key-compare.ts`** for the papers whose key file changed, by the rules of `key.ts` as it is on `main` (`--note 0044` if it takes one). A newly keyed question is validated only if that program's rule says so. Nothing else changes.
7. **Our records' answers are not touched.** No `solution.json`, `css.json`, `question.json` or passage changes.

## The work

Branch `work/0044-tied-choice-same-words`, cut from `main`. The tests, then the reader's mend (one commit), the key files (one commit), the records and the compare files (one commit), `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count never falls); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git ls-files past_papers/raw-keys` is empty; `git diff main --stat -- questions` shows only `metadata.json` files of the questions newly keyed; `git diff main --stat -- passages` is empty; a second run of each program writes the same bytes; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. **For each of the 5:** keyed now or not; if not, why (none the same, or more than one); if keyed, the key, ours, agree or differ, our solve sure or not sure, its status after. Ids and choice numbers only.
3. Proof that no other key entry and no other key file changed.
4. The totals over all keyed papers after: agree, differ, no key; validated.
5. The tests, by name; which failed before their code; the count before and after.
6. Whether any text of an explanation, a hint or a solution was printed or read: it must be none.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

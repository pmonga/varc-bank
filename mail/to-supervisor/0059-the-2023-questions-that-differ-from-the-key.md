# Report on 0059-the-2023-questions-that-differ-from-the-key.md

- started: 2026-12-17T17:44:04Z
- finished: 2026-12-17T17:51:38Z
- exit code: 0
- main before: 274c49a · main after: fdef941
- permission mode: auto

## The agent's report

# Report: note 0059, the 2023 answers that differ from the key

## 1. Merged
The work is merged to `main` with a merge commit (`fdef941`), and both `main` and the branch are pushed. The commits on branch `work/0059-differs-2023`:
- `4f1b157`: the 9 records and the 2023-1 order-pairs file
- `510a3b5`: the key run and the three compare files
- `59874b4`: `BANK_STATUS.md`

Note 0055 was already on `main` (`b104dce`), so it did not block the work. The 9 questions in the files were the same 9 the note lists.

## 2. The 9, one line each
- **2023-1 q05** (odd sentence): ours 5, key 3. **(b) not persuaded.** Not sure before and after. Ours rests on sentence 3: its pair of examples needs 2 and 4 before it, so it closes the chain. The key's rests on sentence 5: it is the plainest proof of sentence 1's claim and is built from 1's own words, while 3 moves to who learns the words. No single link decides.
- **2023-1 q07** (order): ours 2413, key 4123. **(a) persuaded.** Sure before, not sure after. What we missed: sentence 2 calls the phrase "the popular term" for a bias already under discussion, so it cannot open. It also corrects sentence 1's talk of biased algorithms straight away, and its point about data is the reason behind sentence 3's claim that AI bias is easier to find.
- **2023-1 q21:** ours 1, key 3. **(a) persuaded.** Sure before, not sure after. What we missed: choice 1 is about Lozère only, so it does not deny paragraph 3's account that the wolves were killed off across France. Choice 3 strikes the tourist income that paragraph 5 sets against the farmers' losses.
- **2023-1 q24** (order): ours 4312, key 4123. **(a) persuaded.** Not sure before and after. What we missed: sentence 2 ends on mystery, and sentence 3's unsolved cases take that word up. Placed earlier, 3 would leave 2's first answer (depravity) stepping back from it.
- **2023-2 q12:** ours 4, key 3. **(a) persuaded.** Not sure before and after. What we missed: the passage puts the failure on early warnings and on how people see their own risk. It brings in the media as the help. Choice 4 blames news stories instead.
- **2023-2 q19** (order): ours 4213, key 4132. **(b) not persuaded.** Not sure before and after. Ours: sentence 2 takes up sentence 4's word "emergence" and states the rule before the case. The key's: sentence 1 takes up 4's "consciousness", and 2 closes by drawing the rule from the case. Both keep 4 first and 1 just before 3, and nothing in the four sentences settles which way the rule goes.
- **2023-2 q21:** ours 2, key 1. **(b) not persuaded.** Sure before, not sure after. Ours: choice 2's words come from paragraph 3, about the late 19th century, where the author uses them to show liberalism reforming itself. The key's: paragraph 3 says those old ills are coming back today, and choice 1 blames technology rather than liberalism. Against the key, paragraph 1 lists choice 1 among the present signs of decline.
- **2023-2 q22:** ours 1, key 3. **(b) not persuaded.** Not sure before and after. Ours: the author's two charges against the book (paragraph 2, a narrow view of liberalism; paragraph 3, a missed power to reform) match the two halves of choice 1. The key's: paragraphs 1 and 3 support choice 3 if "past century" is read loosely, and paragraph 4 grants that the recent record is dismal.
- **2023-3 q12:** ours 4 (gap 2), key 2 (gap 3). **(a) persuaded.** Sure before and after. What we missed: the sentence just before gap 3 names the armed groups outside the state, which the new sentence's first half takes up. The next sentence's "in this context" needs the crime-friendly setting the new sentence names.

## 3. Counts
- 5 persuaded, 4 not persuaded.
- Of the 5 persuaded, we had marked 3 "sure" (2023-1 q07, 2023-1 q21, 2023-3 q12).
- After the re-solve, 1 of the 5 is sure and 4 are not sure.

## 4. What kind of slip ours was
- 2023-1 q07: order link
- 2023-1 q21: scope
- 2023-1 q24: order link
- 2023-2 q12: misread
- 2023-3 q12: link

## 5. Explanations and key pages
No request was made to any site. No explanation was opened, and no kept key page was opened. The key came from `key-compare.json` and the record's metadata.

At first I misread the key of 2023-1 q07 as 4132. The record check caught it before any commit. I reread the question against the right key (4123) and wrote it again from a clean copy, so its version went up only once.

## 6. Checks
- **At the start, all passed:** `npm ci`, `npm run types`, `npm test` (209), `check.ts`, `check-copy.ts`, and `check-records --solved` for all 20 solved papers.
- **Between the two commits:** `check-records --solved` for the three 2023 papers failed only on `agrees_with_ours` for the 5 persuaded. That is expected until `key.ts` runs, and the commit order is the one the note sets. The 8-word check and the order check passed at that point.
- **`key.ts --note 0059`** for 2023-1, 2023-2 and 2023-3: no question newly validated. All 9 stay `solved`, and each has one review entry "re-solved after the key was read".
- **`key-compare.ts` run again:** 2023 now has 68 agree and 4 differ (all 4 not sure). Over all keyed papers: 467 agree, 33 differ, 6 with no key, 450 validated.
- **At the end, all passed:** types, 209 tests, `check.ts` 0, `check-copy.ts` 0, and `check-records --solved` 0 for all 20 papers.
- `git diff main -- questions` shows only the 9 folders, and `passages/` is unchanged.
- Not run: the second blind solve and compare (`compare.ts`). The note did not ask for them.

## Not done / what I need
- Nothing in the note is left undone.
- 4 questions need a person: 2023-1 q05 and 2023-2 q19, q21, q22.
- The 5 persuaded records are not validated and wait for a person's review.

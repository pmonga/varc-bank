# Report on 0085-the-2017-slot-2-questions-that-differ-from-the-key.md

- started: 2026-12-17T20:41:05Z
- finished: 2026-12-17T20:47:40Z
- exit code: 0
- main before: caf4585 · main after: e133150
- permission mode: auto

## The agent's report

# Report: note 0085, the 2017 slot 2 questions where our answer and the key differed

## 1. What happened
The work is merged to `main` with a merge commit (e133150), and both `main` and `work/0085-differs-2017-2` are pushed. 0082, 0083 and 0084 were already on `main`, so the note went ahead. The earlier run had left nothing behind: the tree was clean at the start.
- b867315: the records and the order pairs.
- 23b4216: the key run and the compare file.
- 25dd962: one line in `BANK_STATUS.md`.

## 2. The list, taken from `checks/2017-slot2/key-compare.json`
- **Before:** 29 agree, 5 differ, 0 no key.
- **The five that differed:** q01, q11, q13, q18, q28.
- **After:** 33 agree, 1 differs (q13, not sure), 0 no key.
- **Over all 24 papers:** 605 agree, 30 differ, 7 no key.

## 3. Each question
- **q01 (order):** ours 54213 → key 53421. (a) Persuaded. Sure: not sure → sure. What we missed: sentence 5 ends by naming lightning and 3 opens on it and says what lightning does, so 5-3 is the link. Our order put 4 straight after 5, with nothing joining them. Our 1-3 link also rested on 3 pointing back to 1, but 3's own clause defines what it names, so it needs nothing before it.
- **q11 (order):** ours 32514 → key 43512. (a) Persuaded. Sure: not sure → not sure. What we missed:
  - 4 brings in its champion with "a", as if new, so it must come before 3 names Johnson in full, not after.
  - 3's claim of common sense goes straight to its example in 5 (the stone). Our order put 2 between them.
- **q13 (choice, the one the author does not point out):** ours 3 → key 4. (b) Not persuaded. Sure: sure → not sure. Listed for a person.
  - Our case: paragraph 6 links the end of traffic jams to the driverless car future, so the author does not say jams stay. Its "full circle" turn on autonomy makes choice 4 a point the author does make.
  - The key's case: paragraph 4 calls the electric car only the newest dream of autonomy, and paragraph 3 makes jams the sure result of mass car ownership, so choice 3 is made. Choice 4 is then the one not made, since the passage speaks of a dream of autonomy, not the driver's real autonomy.
- **q18 (summary):** ours 1 → key 4. (a) Persuaded. Sure: sure → not sure. What we missed: the sentence that says what Bacon had in common with Socrates gives proving and disproving equal weight. Choice 1 keeps only disproving, and its "opponents" fits Socrates but not Bacon's shared, collaborative science. The doubt also notes that choice 4's "to prove them" is loose.
- **q28 (purpose of the passage):** ours 1 → key 3. (a) Persuaded. Sure: sure → not sure. What we missed: paragraph 3 ends by turning to climate change, and paragraph 4's facts on snow depth and density are set out so that paragraph 5 can show temperature acting on them. So paragraphs 3 to 6 make the climate case, and the opening hook is only the means.

## 4. Counts
- Persuaded: 4 (q01, q11, q18, q28). Of these, 2 had been marked sure (q18, q28).
- Not persuaded: 1 (q13), listed for a person.
- None of the five is validated. Each has the one review entry "re-solved after the key was read", and its status is still `solved`.

## 5. What kind of slip each persuaded answer was
- q01: order link missed.
- q11: order link missed.
- q18: line misread.
- q28: link missed (the role of paragraphs 3 and 4).

## 6. What was opened and run
- No explanation was read and no kept key page was opened. No site was contacted.
- No tool was run from outside the repo. I wrote no scratch files.

## 7. Checks
- **At the start, all passed:** `npm ci`, types, tests 227/227, `check.ts` 0, `check-copy.ts` 0, and `check-records --solved` 0 for all 24 papers.
- **Midway, expected:** after the record edits and before `key.ts`, `check-records` for 2017 slot 2 failed only on the agree-with-key flag of the four persuaded questions. That flag is set by `key.ts`, and the check passed once it ran, the same order of work as 0084.
- **At the end, all passed:** types 0, tests 227/227, `check.ts` 0, `check-copy.ts` 0, and `check-records --solved` 0 for all 24 papers. The order-pairs check passes with the new pairs for q01 and q11.
- **Diff:** `git diff main -- questions` touched only q01, q11, q13, q18, q28, and `passages/` is unchanged.
- **Key program:** `key.ts --paper 2017-2 --note 0085` validated none of the five. `key-compare.ts` was run again and its file committed.
- **Not run:** no separate check for runs of eight words from the passage beyond `check-copy.ts` and `--solved`. I kept the wording my own by hand.

## What is not done, and what I need
- **q13 of 2017 slot 2** needs a person to decide between our 3 and the key's 4.
- 2017 slot 2 was the last paper, so every paper's differs have now been read again.
- Nothing in the note went against `CLAUDE.md` or the design page, and there is no question for the owner.

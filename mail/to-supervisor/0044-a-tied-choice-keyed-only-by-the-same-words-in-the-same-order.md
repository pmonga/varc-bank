# Report on 0044-a-tied-choice-keyed-only-by-the-same-words-in-the-same-order.md

- started: 2026-12-17T15:50:29Z
- finished: 2026-12-17T16:02:38Z
- exit code: 0
- main before: 372c8b9 · main after: 1e84f9a
- permission mode: auto

## The agent's report

# Report on note 0044: a tied choice keyed only where one of ours has the same words in the same order

## 1. Merged
Note 0038 was already on `main`. Branch `work/0044-tied-choice-same-words` is merged to `main` with a merge commit (`1e84f9a`), and both are pushed.
- `d20d636`: the tests and the reader's mend.
- `b4f167b`: the key files.
- `6bcd581`: the records and the compare files.
- `7cfb853`: `BANK_STATUS.md`.

## 2. The 5 questions, and 2 more
All 5 are keyed now. In each, exactly one of our choices has the same words in the same order as their marked choice. All agree with our answer, all our solves are sure, and all are now `validated` by code.

| Question | Key | Ours | Result | Status after |
|---|---|---|---|---|
| 2021 slot 1 q02 | 1 | 1 | agree, sure | validated |
| 2021 slot 1 q23 | 1 | 1 | agree, sure | validated |
| 2021 slot 2 q03 | 4 | 4 | agree, sure | validated |
| 2021 slot 2 q19 | 4 | 4 | agree, sure | validated |
| 2021 slot 3 q10 | 1 | 1 | agree, sure | validated |

The note's list of 5 left out 2 more tied questions, both in 2020 slot 1 (left tied by note 0041). Rule 5 allows them to change, and they did:

| Question | Key | Ours | Result | Status after |
|---|---|---|---|---|
| 2020 slot 1 q23 | 4 | 4 | agree, sure | validated |
| 2020 slot 1 q24 | 2 | 2 | agree, sure | validated |

**For a person to look at: 2020 slot 1 q24.** Its choice margin is 0. Another of our choices has the very same words in a different order, and only the word order decides the key. By the rule as written that is keyed; you may want to confirm it.

## 3. Nothing else changed
- **Key files:** only 4 changed (2020 slot 1, and 2021 slots 1 to 3).
- **Entries in those files:** only the 7 that were `"tied"` changed. In each, the scores and margins are as they were found, and only `how` and the key are new. A check by code found 0 other changes.
- **The other 12 key files:** the same bytes.
- **Second runs:** `read-keys`, `key.ts --all` and `key-compare.ts --all` each wrote the same bytes again.

## 4. Totals over the 16 keyed papers
- 347 agree, 38 differ, 1 no key (before: 340, 38, 8).
- 302 validated (before: 295).
- The one question still without a key is the typed order in 2020 slot 1. Note 0041 left it, and this note does not touch typed questions.

## 5. Tests: 181 before, 190 after
**Failed before their code (6):**
- (a) a tied choice where one of ours is the same words in order is keyed.
- A paper in the latest run's inventory uses its row, as before.
- A paper found only in an earlier run's kept answers.
- A paper kept nowhere is refused, and a page kept but not as a final 200 is refused.
- The reader keys a paper found in an earlier run with the same bytes as through the inventory.

**Passed before, because they prove that behaviour does not change (4):**
- (b) one of ours only contains their words, or has them in another order: no key.
- (c) two of ours are the same words as theirs: no key.
- (d) a weak choice gets no key, and a tied question pick is not helped by its choice. Rule (d) as written cannot happen: a choice with the same words as one of ours scores 1, so it is never under the bar. The test checks a weak choice and a tied question instead.
- (e) a choice that was sure before gives the same key-file bytes as the reader on `main` wrote, checked by a fixed sha256.

## 6. Text read or printed
None. No text of an explanation, a hint or a solution was printed or read. Of our own records I read only each solve's answer and its sure / not sure mark.

## 7. Checks
All of these pass, at the start and at the gate:
- `npm ci`.
- `npm run types`.
- `npm test`: 190 passed.
- `check.ts` and `check-copy.ts`: both end with 0.
- `check-records --solved` for all 17 solved papers: each ends with 0.
- `git ls-files past_papers/raw-keys` is empty.
- `git diff main -- questions` shows only the 7 `metadata.json` files.
- `git diff main -- passages` is empty.

No request was made to any site.

Not done: the reader's fallback does not repeat the fetch program's sign-in check on a kept page. That check sits inside `runKeys` and could only be shared by changing more than the word `export`. Every page found was a final 200 from a run that already applied it.

## 8. The kept pages
There are **16** papers with a kept page, not 17: the 16 keyed papers already include 2020 slot 1. 2020 slot 2 has no kept page and is refused, as it should be.

| Papers | How found | Files each | Fetch run |
|---|---|---|---|
| 2020 slot 1 | the inventory | 1 | 0039 |
| 2021 slots 1 to 3; 2022 slot 3 | an earlier run's kept answers | 1 | 0034 |
| 2022 slots 1 and 2; 2023, 2024, 2025 all slots | an earlier run's kept answers | 1 | 0026 |

For each of the 16:
- The file found is that paper's page in the fetch program's own record, kept with status 200.
- The reader as it was on `main` before 0044, run on that file, gives the same bytes as the committed key file.

**`fetch.ts`:** the only change is the word `export` added to `final` (its rule for which kept answer counts as final). `config/pastpapers.json` and `.gitignore` are unchanged.

## What I need
Nothing is blocked. One item is for a person: 2020 slot 1 q24, keyed on word order alone (margin 0).

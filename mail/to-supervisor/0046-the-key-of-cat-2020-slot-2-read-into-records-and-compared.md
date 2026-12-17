# Report on 0046-the-key-of-cat-2020-slot-2-read-into-records-and-compared.md

- started: 2026-12-17T16:06:14Z
- finished: 2026-12-17T16:11:44Z
- exit code: 0
- main before: 1ace029 · main after: aec1c4b
- permission mode: auto

## The agent's report

# Report on note 0046: the 2iim key of CAT 2020 slot 2, read into the records and compared

## 1. Merged
Yes. `work/0046-key-2020-2` is merged into `main` with a merge commit (aec1c4b), and both are pushed.
- 4eeffe3: the key file.
- 0f91c39: the records.
- 4f2f844: the compare file.
- 3d376ce: `BANK_STATUS.md`.

Notes 0042, 0043, 0044 and 0045 were all merged on `main` when I began. The programs ran as they are on `main`. No code was changed and no reader mend was needed.

## 2. The row for 2020 slot 2
- **Questions:** 26.
- **Keyed:** 25. Lowest score 0.941. Smallest margin 0.043, which is q13: a tied choice keyed by the 0044 rule (the same words in the same order). Every other margin is 0.385 or more. Bar 0.8 and margin 0.2, unchanged.
- **Not keyed:** 1, which is q10, a typed question. The kept page gives its 4th sentence the label "B." a second time, where "D." is due. So the reader read 3 sentences against our 4. The line and word counts match ours one to one, so this is a misprint on the page, not a new shape. I left it without a key, with the reader's own reason, rather than guess. The page is unchanged.
- **Validated (sure):** 19.
- **Validated (not sure):** 0.
- **Solved (not sure, agrees):** 4.
- **Solved (differs):** 2.

## 3. Totals over all 17 keyed papers
- 370 agree, 40 differ, 2 with no key.
- Of the sure: 323 agree, 18 differ.
- Of the not sure: 47 agree, 22 differ.
- Validated: 321.

## 4. Each differ
- **2020-s2-q09** (typed): ours 5, the key's 4, not sure.
- **2020-s2-q15**: ours 1, the key's 4, sure.

## 5. Spread of choice positions
Over the 21 questions with four choices:

| Position | Ours | The key's |
|---|---|---|
| 1 | 11 | 10 |
| 2 | 3 | 3 |
| 3 | 3 | 3 |
| 4 | 4 | 5 |

## 6. The first site's mark
The first site marks no key on this paper, so nothing could be set against 2iim's: 0 clashes.

## 7. Explanations, hints and solutions
None was printed or read. From the page I printed only a tree with labels and word counts for the typed questions. I did not print any answer mark.

## 8. Checks
At the start, all of these passed: `npm ci`, `npm run types`, `npm test` (190), `check.ts` (0), `check-copy.ts` (0), and `check-records --solved` (0) for all 17 solved papers.

At the gate:
- **Same checks again:** types pass; 190 tests pass, the same count as before; `check.ts` 0; `check-copy.ts` 0; `check-records --solved` 0 for all 17 papers.
- **`git ls-files past_papers/raw-keys`:** empty.
- **`git diff main --stat -- questions`:** 25 files, all `metadata.json` of 2020 slot 2. q10's record is unchanged because it has no key.
- **`git diff main --stat -- passages`:** empty.
- **`.gitignore`, `config/` and `scripts/`:** unchanged.
- **Other papers:** the other 16 key files and 16 compare files are the same bytes, checked by hash.
- **Second runs:** the second runs of `read-keys.ts` and `key-compare.ts` wrote the same bytes.
  - `key.ts` refuses to run while the records are not committed, so I ran it a second time after the records commit. It changed nothing (0 newly validated, clean tree).

Not run: nothing the note named was skipped. My scratch folder (`scratch-0046`) was removed and never committed.

## Not done, and what I need
- **q10 has no key.** A person must decide whether it may be keyed by hand from the misprinted page, or whether the reader should be mended to read it.
- **The 2 differs** (q09 and q15) are listed and not settled, as the note asks.

# Report on 0041-the-key-of-cat-2020-slot-1-read-into-records-and-compared.md

- started: 2026-12-17T15:27:25Z
- finished: 2026-12-17T15:35:49Z
- exit code: 0
- main before: 0c0330b · main after: 24ee100
- permission mode: auto

## The agent's report

# Report: note 0041, the 2iim key of CAT 2020 slot 1

The key is read, put into the records and compared. Before that, the reader needed a mend. It is merged to `main` (merge commit `24ee100`) and pushed. The branch `work/0041-key-2020-1` is pushed too.

**1. Merged; commits; 0039 and 0040**
- Commits, in order: the tests `219e605`, the mend `9047aa5`, the key file `7f894bd`, the records `8b4692f`, the compare file `d44dedc`, `BANK_STATUS.md` `7750fb3`.
- The tests commit on its own fails `npm test`, because the tests come before the mend, as the note asked. From the mend on, all tests pass.
- 0039 was merged on `main` when I began, and its page of 2020-1 was kept.
- 0040 was not on `main`, locally or on origin. I went on with `key.ts` as it is on `main`.

**Why the reader needed a mend.** This page letters the sentences of a typed question (A., B., …) and gives its answer in letters. The reader knew only numbers, so it found no answer for all 5 typed questions.
- First, 4 tests on a made-up page (172 → 176 tests). Then the mend: A is read as 1, B as 2, and so on, only on a question with no choices.
- Where words sit beside a one-letter answer, they must match the sentence that letter names, or there is no key.
- The 15 key files already committed come out the same bytes with the mended reader.
- The kept inventory now lists only 0039's page, so `read-keys.ts` can no longer re-run the older papers. I proved the same bytes with a scratch script instead, then deleted it.

**2. The row for 2020 slot 1**

| Questions | Keyed (lowest score, smallest margin) | Not keyed | Validated (sure) | Validated (not sure) | Solved, not sure, agrees | Solved, differs |
|---|---|---|---|---|---|---|
| 26 | 23 (0.943, 0.35) | 3 | 18 | 0 | 3 | 2 |

The 3 not keyed:
- **q21:** a typed order whose sentences matched ours weakly. 0035 had already noted that one sentence in our read files stops part way.
- **q23 and q24:** the marked choice tied with another of ours (choice margins 0.116 and 0).

The bar (0.8) and margin (0.2) were not lowered.

**3. Totals over the 16 keyed papers**

| | Agree | Differ | No key |
|---|---|---|---|
| All | 340 | 38 | 8 |
| Sure | 297 | 17 | |
| Not sure | 43 | 21 | |

Validated: 295 across all papers.

**4. The differs**
- **2020-s1-q01:** ours 1, key 4, sure.
- **2020-s1-q12:** ours 3, key 4, not sure.

**5. Choice positions 1/2/3/4:** ours 8/3/4/6, the key's 7/2/3/7. Ours covers the 21 questions with choices; the key's covers the 19 of those it keys.

**6. q01:** the first site's mark is 4 and 2iim's is 4, the same. There is no clash, and `key.ts` printed no CLASH line.

**7. Explanations, hints, solutions:** none was printed or read. What I did print:
- the tree with word counts;
- button labels of three words or fewer;
- the five answer marks, each one word;
- the label of each stem line ("A.", "B.", …).

The labels go a little past what 0031 lists (a tree and a mark). The words beside the two one-letter marks (14 and 25 words) were never printed. The code compared them with the sentence their letter names, and they matched.

**8. Checks**
- At the start, all passed: `npm ci`, `npm run types`, `npm test` (172), `check.ts`, `check-copy.ts`, and `check-records --solved` for all 16 solved papers.
- At the end:
  - `npm run types` passes; `npm test` gives 176 passed.
  - `check.ts` and `check-copy.ts` both end with 0; `check-records --solved` ends with 0 for all 16 papers.
  - `git ls-files past_papers/raw-keys` is empty.
  - Under `questions`, only 23 `metadata.json` files of 2020-1 changed; `passages` unchanged.
  - `.gitignore`, `config/` and `fetch.ts` are unchanged.
- A second run writes the same bytes for `read-keys.ts`, `key.ts` (run after the records commit) and `key-compare.ts`.
- `key-compare --all` changed no other paper's file.
- No request was made to any site.
- Not run: a second check of the kept page against its stored sha256.

**Not done / what I need:** nothing is open. The 2 differs and the 3 questions without a key are listed above for a person; none was settled.

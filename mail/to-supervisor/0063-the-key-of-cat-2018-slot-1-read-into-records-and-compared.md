# Report on 0063-the-key-of-cat-2018-slot-1-read-into-records-and-compared.md

- started: 2026-12-17T18:11:44Z
- finished: 2026-12-17T18:16:32Z
- exit code: 0
- main before: e82a274 · main after: 7cfbeb8
- permission mode: auto

## The agent's report

# Report: note 0063, the 2iim key of CAT 2018 slot 1

## 1. What happened
The key was read, put into the records and compared. The work is merged to `main` (merge commit `7cfbeb8`) and pushed. Notes 0061 and 0062 were both on `main` when I began, and the page of 2018-1 was kept. The branch `work/0063-key-2018-1` has four commits:
- `202666d`: the key file.
- `53b61bd`: the records.
- `2bb25b2`: the compare file.
- `14a5d50`: one line in `BANK_STATUS.md`.

No request was made to any site, and no code was changed.

## 2. The row for 2018 slot 1
| Questions | Keyed | Not keyed | Validated (sure) | Validated (not sure) | Not sure that agree, left solved | Solved that differ |
|---|---|---|---|---|---|---|
| 34 | 30 (lowest score 0.81, smallest margin 0.128) | 4 | 23 | 4 | 0 | 3 |

- **The smallest margin (0.128)** is on 1 tied choice, q03. It was keyed by the "same words in order" rule of note 0044. Every other margin is 0.429 or more.
- **3 of the 4 not keyed** are q02, q04 and q21, all typed. Their scores were weak (0.731, 0.796, 0.771). The cause is the one 0058 found: their page sets the direction line of the typed questions apart, as a passage, while ours keeps it in the question's words. When I added their direction group back in, the scores came to 0.914, 1.0 and 0.927.
- **The 4th, q16**, was weak at the choice. Their marked choice scored 0.667 against our nearest choice.
- I left all 4 without a key, with their reasons. The reader was not mended, as in 0058.
- Of the 4 not keyed, 1 is sure (q02) and 3 are not sure.
- Every not-sure solve that agrees was validated, so none is left in "solved".

## 3. Totals over the 21 keyed papers
| | Agree | Differ | No key |
|---|---|---|---|
| All | 494 | 36 | 10 |
| Sure | 421 | 13 | 4 |
| Not sure | 73 | 23 | 6 |

477 are validated in all. The agree count includes the earlier re-solved records, which are not validated.

## 4. The differs
| Question | Ours | The key's | Our solve |
|---|---|---|---|
| 2018 slot 1 q01 | 1 | 3 | not sure |
| 2018 slot 1 q22 | 1 | 5 | sure |
| 2018 slot 1 q28 | 3241 | 1324 | sure |

None is settled.

## 5. Spread of choice positions (1/2/3/4)
- Ours: 6/12/4/5.
- The key's: 5/12/4/5.

## 6. The first site's mark
The first site marks one question on this paper, q01, with 3. The 2iim key is the same. There are no clashes.

## 7. Explanations, hints and solutions
None was printed or read. My scratch check printed only counts, scores and choice indices, no words of the page.

## 8. Checks
All passed, both at the start and at the gate:
- `npm ci` and `npm run types`.
- `npm test`: 224 tests, the same count as before.
- `check.ts` and `check-copy.ts`: both ended with 0.
- `check-records --solved`: ended with 0 for all 21 solved papers.
- `git ls-files past_papers/raw-keys` is empty.
- The diff against `main` under `questions` holds only 30 `metadata.json` files, all of 2018 slot 1. Under `passages` it is empty.
- No other key, record or compare file changed. `.gitignore`, `config` and `scripts` are unchanged.
- A second run of each of the three programs wrote the same bytes.

The second runs of `read-keys` and `key.ts` refused at first, because their outputs were not yet committed: `check-records` wants `key.from` "2iim", and `key.ts` wants the records committed. I ran them again after each commit, and both wrote the same bytes.

**Not run:** nothing that the note asks for was left out.

## Not done, and what I need
- The 3 differs and the 4 questions with no key are left for a later note or a person.
- If those 4 should be keyed, a note must decide whether to mend the reader for the shape where the direction line is set apart as a passage.

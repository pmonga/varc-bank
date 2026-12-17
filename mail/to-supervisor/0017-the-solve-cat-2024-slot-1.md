# Report on 0017-the-solve-cat-2024-slot-1.md

- started: 2026-12-17T12:26:33Z
- finished: 2026-12-17T12:34:28Z
- exit code: 0
- main before: 85c0433 · main after: 9541785
- permission mode: auto

## The agent's report

# Report: note 0017, CAT 2024 slot 1, solved blind

## 1. Merged
Yes. `work/0017-solve-2024-1` is merged into `main` with a merge commit (`9541785`), and both are pushed. The commits:
- **Build:** `9f9f06c`, the empty records only.
- **Solve:** `8f4e51e`, the records, `study/` and `checks/2024-slot1/order-pairs.json`. Committed before the key.
- **Key:** `c28d41c`, a commit of its own.
- **Status:** `6ac021d`, `BANK_STATUS.md`.

Note 0016 was already on `main` (`check-records.ts` reads `order-pairs.json`), so I went ahead.

## 2. The paper
- 24 questions and 4 passages.
- 16 questions are tied to a passage; 8 stand alone.
- 2 are typed. Both are "the sentence that does not belong" (q03, q04); none is a typed order.
- `build.ts` and `check-records.ts` fitted this paper without any change to the code.

## 3. The count
- All 24 are solved.
- 21 are sure and 3 are not sure, which is under a quarter.
- All 24 questions have more than one way (two each).

## 4. The key on the page
- 1 question has a key: q01. It agrees with ours.
- 0 differ.
- 23 have none.

## 5. Not sure
| Question | Rival | The doubt |
|---|---|---|
| q03 (odd one out) | sentence 1 | Sentence 1 nearly repeats another sentence, and the other four can still be made to run without it. We took the label-only sentence as the odd one instead. |
| q13 | choice 2 | The line sets past against present, which favours a reading about today. We kept the reading about the past's expectation. |
| q21 (NOT) | choice 4 | The passage puts the stripes on the rump, not the back. We chose the claim "smallest marsupial" instead, since the passage says only "smallest bandicoot". |

## 6. Kinds
| Kind | Count |
|---|---|
| fact-stated | 5 |
| place-sentence | 3 |
| summary | 3 |
| odd-one-out | 2 |
| inference | 2 |
| main-idea | 2 |
| purpose-of-part | 2 |
| meaning-in-context | 2 |
| author-agrees | 1 |
| strengthen-weaken | 1 |
| tone | 1 |

- No kind was added.
- One loose fit: q18 asks for the point of one paragraph. It is filed under purpose-of-part.

## 7. The lists
- **Skills:** 14 before, 15 after. Added `S-read-tone`.
- **Knowledge:** 12 before, 13 after. Added `K-tone-words`.
- Both new entries are drafts. They were added because no existing entry covers the tone question (q16).

Questions of this paper using each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 24 |
| S-locate-and-read | 13 |
| S-supported-or-not | 9 |
| S-main-point | 6 |
| S-sentence-links | 5 |
| S-judge-summary | 5 |
| S-place-sentence | 3 |
| S-untangle-stem | 3 |
| S-map-argument | 3 |
| S-odd-sentence | 2 |
| S-word-in-context | 2 |
| S-test-argument | 1 |
| S-read-tone | 1 |
| S-order-sentences | 0 |
| S-apply-idea | 0 |

## 8. Answers by choice
Of the 22 choice questions: answer 1 in 6, answer 2 in 8, answer 3 in 5, answer 4 in 3.

## 9. Order pairs
- The paper has no typed order, so `checks/2024-slot1/order-pairs.json` is `{}`.
- The check reads it and passes. Nothing was caught and nothing was mended.

## 10. Sample
| Question | Kind | Skills | Best wrong, closeness |
|---|---|---|---|
| q04 | odd-one-out | S-odd-sentence, S-sentence-links, S-eliminate | 1, far |
| q09 | summary | S-judge-summary, S-main-point, S-eliminate | 4, near |
| q14 | purpose-of-part | S-locate-and-read, S-map-argument, S-eliminate, S-supported-or-not | 1, near |
| q19 | summary | S-judge-summary, S-main-point, S-eliminate | 2, near |
| q24 | place-sentence | S-place-sentence, S-sentence-links, S-eliminate | 3, near |

## 11. Checks
- **At the start, before any change:** all passed.
  - `npm ci`, `npm run types`, `npm test` (116 tests), `check.ts`.
  - `check-records --solved` for 2025-1, 2025-2 and 2025-3.
- **After the build:** `check-records.ts --paper 2024-1` passed.
- **While solving:** `check-records --solved` once caught eight words in a row in a step of q17. I reworded the step before the commit; the answer did not change.
- **At the gate:** all passed.
  - `npm run types`, `npm test` (116 tests), `check.ts`.
  - `check-records --solved` for 2024-1, 2025-1, 2025-2 and 2025-3.
- **Not run:** the gate was not run again on `main` after the merge. `main` had no new commits, so the merged tree is the same as the branch's.
- **The layout I opened:** I looked at the four files of 2025 slot 3 q01 to see a filled record, and nothing else of any other paper.
- **Blind:** I solved from `question.json` and `passage.json` only. I did not open the read files' key, the kept page, or anything of the site's solution.
- **Shape:** nothing in the shape failed to fit a question.
- **Rule 14:** nothing to report. Fewer than a quarter are not sure, and every passage was read out correctly.

## Not done / needed
Nothing is left undone, and no decision is needed. My scratch folder (`.scratch-0017/`) was deleted and never committed.

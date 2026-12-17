# Report on 0024-the-solve-cat-2022-slot-1.md

- started: 2026-12-17T13:26:14Z
- finished: 2026-12-17T13:35:11Z
- exit code: 0
- main before: 32abd52 · main after: 84f7188
- permission mode: auto

## The agent's report

# Report on note 0024: CAT 2022 slot 1 solved blind, in the whole form

## 1. Merged
Merged to `main` with a merge commit (`84f7188`), and both the branch and `main` are pushed. Note 0016 is on `main`, and so are notes 0021, 0022 and 0023.
- The build, empty records: `e5bba5f`
- The solve, with the order pairs: `4983058`
- The key: `55b9e59`
- `BANK_STATUS.md`: `9f6ebce`

## 2. The paper
- 24 questions and 4 passages.
- 16 questions are tied to a passage and 8 stand alone.
- 3 are typed, and all 3 are orders (q07, q08, q11).
- The build and the check fitted this paper with no change. Each passage's two heading lines went into its `direction`, each on its own line, and not into its text.
- The numbered sentences of each typed question run 1 to 4 with no gap.
- The paragraphs read out correctly. No question is tied to the wrong passage.

## 3. The count
- 24 solved.
- 20 sure, 4 not sure. That is under a quarter, so rule 14 does not apply.
- All 24 questions have two ways.

## 4. The key on the page
- The page marks a key for 1 question, q01. It does not agree with ours.
  - **q01:** ours is gap 3; the page marks gap 2. Both answers stand, and the question is listed for a person.
- None agree. 23 questions have no key.
- I read no explanation and changed no answer.

## 5. Not sure
| Question | Ours | Rival | The doubt |
|---|---|---|---|
| q01 | 3 | 2 | Gap 2 also reads well, as one more reason in the list. Ours rests on the sentence leading into the stress expert. |
| q05 | 3 | 4 | The passage never says the cathedral will be wholly rebuilt. The shrine's rebuilding every 20 years could also be called constant renewal. |
| q11 | 1243 | 1432 | Sentence 2 can close the paragraph instead of explaining sentence 1's finding at once. Both orders put 1 first and 4 before 3. |
| q20 | 2 | 4 | Choice 4 states the paragraph's likeness with nothing added. Choice 2 adds "as effectively", which the paragraph does not say. |

## 6. The kinds
| Kind | Count |
|---|---|
| inference | 8 |
| fact-stated | 4 |
| summary | 3 |
| order-sentences | 3 |
| place-sentence | 2 |
| main-idea | 2 |
| meaning-in-context | 1 |
| author-agrees | 1 |

No kind added. Three fit only loosely:
- **q12** (meaning-in-context): it restates a whole line, not a word.
- **q20** (main-idea): it asks for the point of one paragraph, not the whole passage.
- **q22** (author-agrees): it asks what contradicts the passage.

## 7. The lists
Nothing was added. There are 15 skills and 14 knowledge entries, before and after.

Skills used, by number of questions:

| Skill | Questions |
|---|---|
| S-eliminate | 24 |
| S-locate-and-read | 12 |
| S-supported-or-not | 8 |
| S-untangle-stem | 7 |
| S-main-point | 5 |
| S-map-argument | 5 |
| S-sentence-links | 5 |
| S-judge-summary | 3 |
| S-order-sentences | 3 |
| S-place-sentence | 2 |
| S-apply-idea | 2 |
| S-word-in-context | 1 |

S-odd-sentence, S-test-argument and S-read-tone are not used in this paper.

## 8. Answers by choice
21 questions have choices: answer 1 in 2, answer 2 in 9, answer 3 in 8, answer 4 in 2.

## 9. The order pairs
- 3 typed orders: q07 has 3 pairs, q08 has 2, q11 has 2.
- All pairs fit on the first run, so rule 8 caught nothing and nothing was mended.

## 10. The sample
| Question | Kind | Skills | Best wrong choice |
|---|---|---|---|
| q04 | inference | S-apply-idea, S-locate-and-read, S-eliminate, S-untangle-stem | 4, far |
| q09 | summary | S-main-point, S-judge-summary, S-eliminate | 4, near |
| q14 | main-idea | S-main-point, S-map-argument, S-eliminate | 1, near |
| q19 | fact-stated | S-locate-and-read, S-supported-or-not, S-eliminate | 3, near |
| q24 | place-sentence | S-place-sentence, S-sentence-links, S-eliminate | 4, near |

## 11. The checks
**Before any change, all passed:**
- `npm ci`, `npm run types`, and `npm test` (130 tests).
- `check.ts` ended with 0.
- `check-records --solved` passed for 2025-1, 2025-2, 2025-3, 2024-1, 2024-2, 2024-3, 2023-1, 2023-2 and 2023-3.

**During the work:**
- `check-records --paper 2022-1` passed on the empty build.
- The first `--solved` run failed once: one step of q18 held eight words in a row from the paper. I reworded the step before committing, and the check then passed, with the order pairs.

**The gate, all passed:**
- `npm run types` and `npm test` (130 tests).
- `check.ts` ended with 0.
- `check-records --solved` passed for 2022-1 and for all nine earlier papers.

**How I kept the solve blind:** I solved from `question.json` and `passage.json` only. To see the layout of a filled record I opened the four files of 2025 slot 3 q01 and nothing else of any other paper. I also read the code (`records.ts`, `check-records.ts`, `build.ts`) and the two `study/` lists.
- I did not open any key, kept page, solution or explanation of the site.
- I did not open `raw-keys/` or `keys/`.
- No request was made to any site.

**Not run:** `compare.ts`, because this note has no second solve.

**Other:**
- Nothing in the record shape failed to fit a question.
- My scratch folder was inside the repo, was never committed, and is now removed.
- Nothing in the note went against `CLAUDE.md` or the design page.

## What is not done
- q01 needs a person to settle between ours (gap 3) and the page's key (gap 2).
- 23 questions still have no key.

## What I need
No decision is needed for this note.

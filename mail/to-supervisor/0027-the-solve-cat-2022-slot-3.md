# Report on 0027-the-solve-cat-2022-slot-3.md

- started: 2026-12-17T13:48:55Z
- finished: 2026-12-17T13:56:44Z
- exit code: 0
- main before: e6a36c9 · main after: bc406aa
- permission mode: auto

## The agent's report

# Report: note 0027, the solve of CAT 2022 slot 3

## 1. Merged
Yes. `main` was pushed, and the branch `work/0027-solve-2022-3` too.
- The build: `8e99f08`, the empty records alone.
- The solve: `9cebbfd`, the records and the order pairs, committed before the key.
- The key: no commit. `key.ts` found no key for this paper on the kept page and changed no file, so there was nothing to commit.
- `BANK_STATUS.md`: `a92d209`.
- The merge commit: `bc406aa`.

Note 0016 is on `main`. Notes 0025 and 0026 are on `main` too.

## 2. The paper
- 24 questions and 4 passages.
- 16 questions are tied to a passage and 8 stand alone.
- 3 are typed, all of them orders: q01, q21 and q22. Each has four sentences, numbered 1 to 4 in a row.
- Each passage has one direction line. The build and the check fitted the paper with no change to the code.

## 3. The count
- 24 solved: 21 sure, 3 not sure. That is under a quarter.
- All 24 questions have two ways.
- All 24 are `solved`, each with one review entry. None is validated.

## 4. The key
The kept page marks no key for this paper. So no question has one, and nothing agrees or differs.

## 5. The not-sure questions
- **q11** (where a sentence fits): ours is gap 3, the rival is gap 2. The sentence could come right after social learning is first named. We keep gap 3 because the next sentence talks of repeating "this process".
- **q17** (RC): ours is 1, the rival is 3. Choice 3 uses the passage's own word for the narrowing, but it says the templates "forced" it. The passage only says they probably helped bring it on.
- **q20** (RC): ours is 1, the rival is 2. The aimless clicking could be read as hoping the software would help. The passage puts it down to what the users failed to learn.

## 6. The kinds
| Kind | Count |
|---|---|
| inference | 8 |
| main-idea | 3 |
| summary | 3 |
| order-sentences | 3 |
| meaning-in-context | 2 |
| place-sentence | 2 |
| author-agrees | 1 |
| fact-stated | 1 |
| strengthen-weaken | 1 |

No kind was added. These fit only loosely:
- **q02 and q06** (pick the set of keywords) are filed under main-idea.
- **q05** (which fact does not go against a claim) is filed under strengthen-weaken.
- **q16** (which method of research is most alike) and **q18** (which example is not of a kind) are filed under inference. Both are really applying an idea to a new case.

## 7. The lists
Before and after: 15 skills and 14 knowledge entries. Nothing was added.

Skills used, by how many questions of this paper use each:

| Skill | Questions |
|---|---|
| S-eliminate | 24 |
| S-locate-and-read | 10 |
| S-supported-or-not | 10 |
| S-untangle-stem | 8 |
| S-main-point | 7 |
| S-sentence-links | 5 |
| S-apply-idea | 4 |
| S-judge-summary | 3 |
| S-map-argument | 3 |
| S-order-sentences | 3 |
| S-place-sentence | 2 |
| S-word-in-context | 2 |
| S-test-argument | 1 |

`S-odd-sentence` and `S-read-tone` were not used.

## 8. The answers by choice
Of the 21 choice questions: 4 have answer 1, 5 have answer 2, 7 have answer 3 and 5 have answer 4.

## 9. The order pairs
- 3 typed orders, with 3 pairs each, and `first` set for each.
- All the pairs fitted the answers on the first run. Rule 8 caught nothing, and nothing was mended.

## 10. The sample
| Question | Kind | Skills | Best wrong choice, closeness |
|---|---|---|---|
| q04 | inference | S-untangle-stem, S-supported-or-not, S-locate-and-read, S-eliminate | 3, far |
| q09 | inference | S-untangle-stem, S-supported-or-not, S-locate-and-read, S-eliminate | 1, near |
| q14 | author-agrees | S-supported-or-not, S-untangle-stem, S-locate-and-read, S-eliminate | 4, near |
| q19 | inference | S-main-point, S-untangle-stem, S-locate-and-read, S-eliminate | 2, far |
| q24 | place-sentence | S-place-sentence, S-sentence-links, S-eliminate | 1, near |

## 11. Checks
- **At the start, before any change:** `npm ci`, `npm run types`, `npm test` (130 pass), `check.ts` (ends with 0), and `check-records --solved` for all 11 papers. All passed.
- **The gate:**
  - `npm run types` ends with 0.
  - `npm test`: 130 pass.
  - `check.ts` ends with 0.
  - `check-records --paper 2022-3 --solved`, with the order pairs, ends with 0. It passed before the solve was committed, and again on `main`.
  - `--solved` still ends with 0 for 2025-1, 2025-2, 2025-3, 2024-1, 2024-2, 2024-3, 2023-1, 2023-2, 2023-3, 2022-1 and 2022-2.
- **What I opened:** I solved from `question.json` and `passage.json` only. To see how a filled record is laid out, I opened the four files of 2025 slot 3 q01, and nothing more of any other paper. I did not open the read files' key, the kept page, `raw-keys/` or `keys/`.
- **Requests:** none, to any site.
- **The records:** I wrote them with a script of my own in `.scratch/0027/`, which git ignores, and then ran `build.ts` to keep the metadata in step. It changed no file.
- **Not run:** no second solve and no compare, as the note asks.
- **Rule 14:** nothing to report. The passages are read out rightly: each tied question has the right passage, and no paragraph is split or joined wrongly.
- **Against the rules:** nothing in this note goes against `CLAUDE.md` or the design page.

## What I need
Nothing.

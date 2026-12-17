# Report on 0033-the-solve-cat-2021-slot-3.md

- started: 2026-12-17T14:38:19Z
- finished: 2026-12-17T14:45:44Z
- exit code: 0
- main before: d288eda · main after: 4063278
- permission mode: auto

## The agent's report

# Report on note 0033: CAT 2021 slot 3 solved blind

All 24 questions are solved, 21 sure and 3 not sure. The gate passed and the branch is merged to `main` and pushed. The kept page marks no key for this paper, so nothing was compared. No request was made to any site.

## 1. Merged, and the commits
- Merged to `main` with a merge commit (`4063278`) and pushed. The branch `work/0033-solve-2021-3` is pushed too.
- The build: `94b17fa`, the empty records alone.
- The solve: `d72e355`, the records, the 4 readings and the order pairs file.
- The key: no commit. `key.ts` ran after the solve was committed. The page marks no key, so no file changed and there was nothing to commit.
- The status line: `43a85a4`.
- Notes 0016, 0030, 0031 and 0032 were all merged on `main` before I started.

## 2. The paper
24 questions and 4 passages: 16 questions tied to a passage, 8 standing alone. 5 are typed: 3 orders (q01, q14, q24) and 2 the sentence that does not belong (q06, q08). The build and the check fitted the paper unchanged, so no code was mended.

## 3. The count
- 24 solved: 21 sure, 3 not sure, which is under a quarter.
- All 24 questions have two ways.
- All 24 have status `solved` and one review entry by the agent. None is validated.

## 4. The key the page marks
None of the 24 has a key on the page, so there is no agree and no differ.

## 5. Not sure
| Question | Ours | Rival | The doubt |
|---|---|---|---|
| q15 | 4 | 3 ("none of these") | Choice 4 leaves out the paragraph's central image, and the paragraph never says outright that the heroes fought the tiny robots. |
| q22 | 3 | 2 | The passage hedges its dating and speaks only of medical talk, so "first" may itself go beyond the passage. |
| q24 | 3412 | 1234 | Both pairs hold in that order too, and the sentence on automation as the threat reads well as a close. |

## 6. The kinds
| Kind | Count |
|---|---|
| main-idea | 5 |
| inference | 4 |
| fact-stated | 3 |
| summary | 3 |
| order-sentences | 3 |
| odd-one-out | 2 |
| purpose-of-part | 1 |
| author-agrees | 1 |
| strengthen-weaken | 1 |
| meaning-in-context | 1 |

No kind added. These fit only loosely:
- q05 and q21 are keyword sets, filed under main-idea.
- q15 asks for the sense of one paragraph, filed under main-idea.
- q16 is a choice that, if false, supports the passage, filed under strengthen-weaken.
- q17 is the most direct extension of the argument, filed under inference.
- q11 asks where two thinkers differ, filed under fact-stated.

## 7. The lists
15 skills and 14 knowledge entries before and after; nothing added. Questions of this paper using each skill:

| Skill | Questions |
|---|---|
| `S-eliminate` | 13 |
| `S-locate-and-read` | 9 |
| `S-main-point` | 8 |
| `S-supported-or-not` | 6 |
| `S-untangle-stem` | 6 |
| `S-map-argument` | 5 |
| `S-sentence-links` | 5 |
| `S-judge-summary` | 3 |
| `S-order-sentences` | 3 |
| `S-apply-idea` | 2 |
| `S-odd-sentence` | 2 |
| `S-word-in-context` | 1 |
| `S-place-sentence` | 0 |
| `S-test-argument` | 0 |
| `S-read-tone` | 0 |

## 8. Answers by choice
Of the 19 choice questions: answer 1 in 2, answer 2 in 1, answer 3 in 10, answer 4 in 6. The lean to 3 is uneven, but no answer was changed for it.

## 9. Order pairs
- 3 typed orders: q01 has 2 pairs, q14 has 2 and q24 has 3, each with its first sentence given.
- I wrote the file after the answers, reading each pair off the steps of that question's first way.
- `check-records --solved` passed on the first run, so it caught nothing and nothing was mended.

## 10. Sample by rule
| Question | Kind | Skills | Best wrong choice, closeness |
|---|---|---|---|
| q04 | purpose-of-part | `S-locate-and-read`, `S-map-argument`, `S-eliminate` | 4, near |
| q09 | author-agrees | `S-locate-and-read`, `S-main-point`, `S-eliminate` | 3, far |
| q14 | order-sentences | `S-order-sentences`, `S-sentence-links`, `S-map-argument` | 3241, far |
| q19 | main-idea | `S-main-point`, `S-map-argument`, `S-eliminate` | 1, near |
| q24 | order-sentences | `S-order-sentences`, `S-sentence-links`, `S-map-argument` | 1234, very near |

## 11. Checks
- The start checks all passed before any change: `npm ci`, `npm run types`, `npm test` (161), `check.ts`, and `check-records --solved` for the 14 solved papers.
- The gate:
  - `npm run types` passes.
  - `npm test`: 161 pass.
  - `check.ts` ends with 0.
  - `check-records --paper 2021-3 --solved` ends with 0, with the pairs file in place.
  - `--solved` still ends with 0 for all 14 other papers, 2021-2 included.
  - `check-copy.ts` ends with 0.
- What I opened, by rule 3:
  - For the layout: the four files of one question of 2025 slot 3 (q05), and no other paper's records.
  - For the field names: `records.ts` and `check-records.ts`.
  - For the solve: `question.json`, `passage.json`, `study/skills.md` and `study/knowledge.md`.
  - I did not open the read files' key, the kept page, `raw-keys/`, `keys/`, any `key-compare.json` or any pairs file.
- Not run: `compare.ts`, which this note does not ask for.
- Nothing in the record shape failed to fit, and nothing under rule 14: passages, paragraphs and ties read correctly.
- A scratch script, kept in an untracked folder named for the note, filled the records. It was removed after the merge and was never committed.

## What I need
Nothing. The 3 not-sure questions wait for a key or a person.

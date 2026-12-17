# Report on 0018-the-solve-cat-2024-slot-2.md

- started: 2026-12-17T12:34:31Z
- finished: 2026-12-17T12:41:43Z
- exit code: 0
- main before: 9541785 · main after: ad5e87c
- permission mode: auto

## The agent's report

# Report for note 0018: the blind solve of CAT 2024 slot 2

**It is merged to `main` and pushed.** No request was made to any site, and no code was changed.

## 1. Commits
- Build: `a0561d7` (the empty records alone).
- Solve: `f8d5033` (the records, the readings, and `checks/2024-slot2/order-pairs.json`).
- Key: `6838808`, in a commit of its own, run after the solve was committed.
- Status line: `801e49e`.
- Merge: `ad5e87c`, a merge commit on `main`.

## 2. The paper
24 questions and 4 passages: 16 tied to a passage, 8 standing alone, 2 typed. Both typed questions ask for the sentence that does not belong, so the paper has no typed order.

## 3. The count
- All 24 are `"solved"`, each with one review entry for note 0018. None is validated.
- 20 are sure and 4 are not sure. That is under a quarter.
- All 24 have two ways.

## 4. The key the page marks
1 question has a key on the kept page (q01), and it agrees with ours. None differ. The other 23 have no key.

## 5. Not sure
| Question | Our answer | Rival | The doubt |
|---|---|---|---|
| q02 | 4 | 2 | Choice 2 is spoken of in the passage, but as a reason for posting reviews, not for doing them. A strict reader may call it the reason not listed. |
| q14 | 2 | 4 | Sentences 1, 5, 2 and 3 can also read as one piece. Then sentence 4, on the last government's plan, is the step aside. |
| q17 | 2 (gap 3) | 3 (gap 2) | The sentence's "yet" reads well right after the hens peck at mica. |
| q18 | 4 | 1 | The passage plays down the spoiled-meat story, so cold storage may not be inferable as a cause. |

## 6. The kinds
| Kind | Count |
|---|---|
| fact-stated | 6 |
| inference | 6 |
| summary | 3 |
| place-sentence | 3 |
| author-agrees | 2 |
| odd-one-out | 2 |
| main-idea | 1 |
| purpose-of-part | 1 |

- No kind was added.
- Loose fits:
  - q08 ("if false, would be inconsistent") is filed as fact-stated.
  - q11 is filed as main-idea, but it asks for the main point of one paragraph, not of the whole passage.

## 7. The lists
- Skills: 15 before and 15 after. Knowledge: 13 before and 13 after. Nothing was added.
- Skills used, by how many of this paper's questions:

| Skill | Questions |
|---|---|
| S-eliminate | 22 |
| S-untangle-stem | 10 |
| S-locate-and-read | 9 |
| S-supported-or-not | 9 |
| S-main-point | 7 |
| S-sentence-links | 5 |
| S-apply-idea | 4 |
| S-judge-summary | 3 |
| S-place-sentence | 3 |
| S-odd-sentence | 2 |
| S-map-argument | 1 |

- Not used: S-word-in-context, S-test-argument, S-order-sentences, S-read-tone.

## 8. The answers by choice
Of the 22 choice questions:

| Answer | Questions |
|---|---|
| 1 | 2 |
| 2 | 8 |
| 3 | 1 |
| 4 | 11 |

## 9. The order pairs
- There are 0 typed orders, so the file is `{}`.
- Rule 8 caught nothing, and nothing was mended.

## 10. Sample
| Question | Kind | Skills | Best wrong choice | Closeness |
|---|---|---|---|---|
| q04 | fact-stated | S-untangle-stem, S-locate-and-read, S-supported-or-not, S-eliminate | 1 | far |
| q09 | inference | S-apply-idea, S-locate-and-read, S-eliminate | 3 | near |
| q14 | odd-one-out | S-odd-sentence, S-sentence-links, S-main-point | 4 | near |
| q19 | inference | S-untangle-stem, S-apply-idea, S-eliminate | 3 | far |
| q24 | odd-one-out | S-odd-sentence, S-sentence-links, S-main-point | 3 | far |

## 11. Checks
**Passed:**
- At the start, before any change: `npm ci`, `npm run types`, `npm test` (116 tests), `check.ts`, and `--solved` for 2025-1, 2025-2 and 2025-3.
- `check-records --paper 2024-2` without `--solved`, after the build.
- `check-records --paper 2024-2 --solved`, with the order pairs, before the solve was committed.
- At the gate, after the key: types, the 116 tests, `check.ts` (ends with 0), and `--solved` for 2024-2, 2025-1, 2025-2 and 2025-3. I also ran it for 2024-1, which passes.

**Not run:**
- The checks were not run again on `main` after the merge. Nothing was on `main` that the branch lacked, so the merge brought nothing new.
- No second solve and no compare, as the note says.

**How it was solved:**
- From `question.json` and `passage.json` only, plus `study/skills.md` and `study/knowledge.md`.
- To see the filled layout, I opened the files of one question of 2024 slot 1 (q01): its solution, css, metadata, and the start of its question file. I opened no other record of any other paper.
- The records were written by a script in my own scratch folder outside the repo (`/home/varc/scratch-0018`). It is not committed.

**Shape and rule 14:**
- Nothing in the shape failed to fit a question. Neither build nor check needed a mend.
- Rule 14: nothing to report. No passage was read out wrongly: the paragraph splits and the ties of questions to passages look right.

## What I need
Nothing. The 4 not-sure questions in section 5 are left for a person.

# Report on 0008-the-solve-cat-2025-slot-2.md

- started: 2026-12-17T11:42:29Z
- finished: 2026-12-17T11:52:06Z
- exit code: 0
- main before: bd9ba3d · main after: 2ef11f3
- permission mode: auto

## The agent's report

# Report on note 0008: CAT 2025 slot 2, first blind solve

CAT 2025 slot 2 is built and solved blind, and merged to `main` and pushed. All checks pass. Six questions are not sure, which is exactly a quarter of the paper, so rule 13 is not triggered. Nothing is needed from the owner.

## 1. Merge and commits
Before starting I confirmed that note 0007 is on `main`: `"assumption"` is in `KINDS.RC` and rule 9 is in `check-records.ts`. The branch is `work/0008-solve-2025-2`, merged with merge commit `2ef11f3`.
- **Build:** `165820e`, the empty records alone.
- **Solve:** `b37a0cb`, committed before the key was run.
- **Key:** `136628c`, a commit of its own.
- **Status line:** `0dcffa7`.

## 2. The paper
24 questions and 4 passages. 16 questions are tied to a passage, 8 stand alone, and 4 are typed. Each passage has 4 questions. The build and the check fitted this paper with no change to the code.

## 3. The count
- 24 of 24 solved, all with status `solved` and one review entry by the agent for note 0008. None is validated.
- 18 are sure and 6 are not sure.
- All 24 questions have two ways.

## 4. The key the page marks
Only q01 has a key on the kept page, and it agrees with ours. None differ. The other 23 have no key.

## 5. The not-sure questions
| Question | Our answer | Rival | The doubt |
|---|---|---|---|
| q05 | choice 2 (gap 1) | choice 1 (gap 4) | The sentence could close the paragraph after the list of famous wearers, or come just before the line that answers it. |
| q06 | choice 1 | choice 4 | Choice 4's facts are right but it adds a motive and a success the passage never gives. Choice 1's money detail can be read two ways. |
| q07 | sentence 2 | sentence 1 | Leaving out sentence 1 instead also leaves a paragraph that reads well. |
| q13 | choice 2 | choice 4 | 4 can look like a denial that science needs instruments. 2's clash with the passage rests on telling a science's "culture" apart from its "embodiment" in instruments. |
| q15 | choice 4 | choice 1 | A milestone neither receives anything nor acts on anything either, so it could fit the passage's account least. |
| q22 | sentence 3 | sentence 1 | Both are background lines. The pointing word in sentence 3 may bind it to sentence 1. |

## 6. The kinds
| Kind | Count |
|---|---|
| inference | 6 |
| purpose-of-part | 4 |
| author-agrees | 3 |
| fact-stated | 2 |
| summary | 2 |
| place-sentence | 2 |
| odd-one-out | 2 |
| order-sentences | 2 |
| strengthen-weaken | 1 |

No kind was added. q15 asks the student to apply the passage's account to new objects, and it is filed under inference as the nearest kind. There may be a case for an "apply" kind, for the planning chat to decide.

## 7. The lists
- **Skills:** 13 before, 14 after. Added `S-untangle-stem`.
- **Knowledge:** 10 before, 11 after. Added `K-negative-stems`. This paper has many reversed questions ("EXCEPT", "if false", "all may be rejected EXCEPT"), and no existing entry covered them.
- **Questions that use each skill:**

| Skill | Questions |
|---|---|
| `S-eliminate` | 18 |
| `S-locate-and-read` | 14 |
| `S-supported-or-not` | 11 |
| `S-untangle-stem` | 8 |
| `S-sentence-links` | 6 |
| `S-map-argument` | 5 |
| `S-main-point` | 3 |
| `S-order-sentences` | 3 |
| `S-judge-summary` | 2 |
| `S-odd-sentence` | 2 |
| `S-place-sentence` | 2 |
| `S-apply-idea` | 1 |
| `S-test-argument` | 1 |
| `S-word-in-context` | 0 |

## 8. Answers by choice
Of the 20 choice questions: answer 1 four times, 2 four times, 3 six times, 4 six times.

## 9. The sample
| Question | Kind | Skills | Best wrong choice, closeness |
|---|---|---|---|
| q03 | strengthen-weaken | S-test-argument, S-locate-and-read, S-eliminate | 2, near |
| q08 | purpose-of-part | S-map-argument, S-locate-and-read, S-eliminate | 3, near |
| q13 | author-agrees | S-untangle-stem, S-supported-or-not, S-locate-and-read, S-map-argument | 4, very near |
| q18 | inference | S-locate-and-read, S-supported-or-not, S-eliminate | 2, near |
| q23 | place-sentence | S-place-sentence, S-sentence-links, S-eliminate | 3, near |

## 10. Checks
- **At the start, all passed:** `npm ci`, `npm run types`, `npm test` (108 tests), `pastpapers/check.ts`, and `check-records --paper 2025-1 --solved`.
- **After the build:** `check-records --paper 2025-2` passed.
- **Gate, all passed:** `npm run types`, `npm test` (108), `pastpapers/check.ts`, `check-records --paper 2025-2 --solved` (also passed after the merge), and `check-records --paper 2025-1 --solved`.
- **Copying:** the eight-words check caught one run copied from the passage in q19, in a step of my own writing. I reworded that step before the commit. It does not appear in any commit.
- **Not run:** `compare.ts`, because there is no second solve yet (that is note 0009). No request was made to any site.
- **Blind:** I did not open any read file's key, the kept page, or anything of the site's solution. Before solving, I opened 2025 slot 1 records and solution of q02 once, to see how a filled record is laid out; I did not use them to solve.
- **Rule 13:** six not-sure is exactly a quarter, not more. No passage looked badly read out. Passage 3 has only 2 paragraphs, and its first is very long; that may be how it was published, but I cannot tell from the read file.
- **Scratch:** my scratch folder was inside the repo, kept out of git through `.git/info/exclude`, and deleted at the end.

## Not done
Nothing in the note was left undone.

## What I need
Nothing.

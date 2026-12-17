# Report on 0050-the-solve-cat-2019-slot-1.md

- started: 2026-12-17T16:30:08Z
- finished: 2026-12-17T16:44:53Z
- exit code: 0
- main before: 2aa5370 · main after: 7410074
- permission mode: auto

## The agent's report

# Report: note 0050, the blind solve of CAT 2019 slot 1

The paper is built, solved blind, checked and merged to `main`, and `main` is pushed. 34 questions are solved: 28 sure and 6 not sure, which is under a quarter. The page gives no key for this paper, so nothing could be compared. Some of its paragraphs were split wrongly when the pages were read out (point 11).

**1. Merged: yes.** Note 0047 was already on `main`, and so were 0048 and 0049.
- The build: `ff0532d`, the empty records on their own.
- The solve: `54d0e30`, the records, the readings and `checks/2019-slot1/order-pairs.json`.
- The key: `7b52a72`. `key.ts` found no key and changed no file. I made this an empty commit so the run is still recorded in a commit of its own.
- The status line: `b580af3`. The merge: `7410074`.
- While I worked, the planning chat put a commit on `main` that changes only `docs/What_the_design_says.md` (`344e3f9`, design copy v1.02). It is in the merge. I re-ran every check on the merged `main` and all pass.

**2. The paper.** 34 questions and 5 passages: 24 tied to a passage and 10 standing alone. 7 are typed: 4 orders (q14, q21, q27, q28) and 3 sentences that do not belong (q01, q09, q20). The build and the check fitted the paper without any change to the code.

**3. The count.** 34 solved: 28 sure, 6 not sure. Every question has two ways.

**4. The key.** No question has a key on the kept page, and there is no 2iim key file for this paper. So 0 agree, 0 differ, 34 have no key, and none is validated.

**5. Not sure:**

| Question | Our answer | Rival | The doubt |
|---|---|---|---|
| 2019 slot 1 q01 | 1 | 2 | Sentences 1 and 2 both argue the same side, so either one can be dropped. |
| 2019 slot 1 q08 | 1 | 4 | "Least depth" can mean the statement that denies the prediction (ours) or the one that has nothing to do with it (choice 4). |
| 2019 slot 1 q10 | 3 | 2 | No choice fits cleanly; 3 wins only because the others are ruled out. |
| 2019 slot 1 q20 | 5 | 2 | Every sentence can be fitted into a chain; dropping 2 also leaves a sound paragraph. |
| 2019 slot 1 q27 | 3241 | 1324 | Sentence 1 can open as the general claim or close as the widening; no link fixes its place. |
| 2019 slot 1 q33 | 4 | 3 | The passage never ranks touch and smell, so calling them most important may not contradict it. |

**6. The kinds.** None was added.

| Kind | Count |
|---|---|
| fact-stated | 6 |
| purpose-of-part | 4 |
| strengthen-weaken | 4 |
| author-agrees | 4 |
| order-sentences | 4 |
| odd-one-out | 3 |
| summary | 3 |
| inference | 3 |
| meaning-in-context | 3 |

Loose fits:
- q07 and q33 are filed as author-agrees, though one asks which plan the author would back and the other which statement does not contradict the passage.
- q08 is filed as strengthen-weaken; it asks which statement "adds least depth".
- q10 is filed as fact-stated, but it is answered by ruling out the other choices.
- q24 is filed as fact-stated; it asks which fact does not support a claim.
- q30 is filed as inference; it asks to apply an idea to a new case.

**7. The lists.** 15 skills and 14 knowledge entries before and after; nothing was added. How many of this paper's questions use each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 33 |
| S-locate-and-read | 15 |
| S-untangle-stem | 10 |
| S-sentence-links | 8 |
| S-supported-or-not | 8 |
| S-map-argument | 7 |
| S-test-argument | 6 |
| S-main-point | 5 |
| S-word-in-context | 5 |
| S-order-sentences | 4 |
| S-judge-summary | 3 |
| S-odd-sentence | 3 |
| S-apply-idea | 2 |

S-read-tone and S-place-sentence are not used.

**8. Answers by choice (27 choice questions):** 1 is the answer 11 times, 2 four times, 3 seven times, 4 five times.

**9. The order pairs.** 4 typed orders, 3 pairs each, all fit.
- I wrote the pairs after the answers, read off the steps of each first way. Each step names the link that fixes its pair.
- In q28 one pair (2-4) is fixed by which block can come first, not by a word link; its step says so. In q27 the pair 4-1 rests only on a shared word and a widening, and its step says that too.
- The pairs check caught nothing, so nothing was mended.

Rule 8 b, each order against the 9 orders that move one sentence:

| Question | Rivals tried | Survived | Result |
|---|---|---|---|
| q14 | 9 | 0 | sure |
| q21 | 9 | 0 | sure |
| q27 | 9 | 1 (order 1324) | not sure |
| q28 | 9 | 0 | sure |

**10. The sample** (kind, skill ids, best wrong choice and how close):

| Question | Kind | Skills | Best wrong, closeness |
|---|---|---|---|
| q04 | purpose-of-part | S-map-argument, S-locate-and-read, S-eliminate | 1, very near |
| q09 | odd-one-out | S-odd-sentence, S-sentence-links, S-main-point | 3, far |
| q14 | order-sentences | S-order-sentences, S-sentence-links, S-eliminate | 4132, near |
| q19 | fact-stated | S-untangle-stem, S-supported-or-not, S-eliminate | 1, near |
| q24 | fact-stated | S-test-argument, S-untangle-stem, S-map-argument, S-eliminate | 2, near |

**11. Checks, and what did not fit.**
- At the start and at the gate, all passed: `npm ci`, `npm run types`, `npm test` (190 tests), `check.ts`, `check-copy.ts`, and `check-records --solved` for all 18 papers solved on `main`. The same set passed again on the merged `main`, with 2019-1 added.
- `check-records --paper 2019-1` passed on the empty records, and passed with `--solved` and the order pairs before the solve was committed.
- **Under rule 14, paragraphs split wrongly:** in passage 2, paragraphs 1/2, 3/4 and 4/5; in passage 3, paragraphs 5/6; in passage 5, paragraphs 1/2 and 3/4. Each was cut mid-sentence, probably at the site's page breaks. They stay as read, not mended by hand. The records cite paragraphs by these numbers and the readings join the split parts. Every question is tied to the right passage.
- Because of that split, q13's stem says "paragraph 3", which is paragraph 6 here; its record says so.
- Passage 3's paragraph 2 holds only an ellipsis.
- What I opened to solve: `question.json` and `passage.json`, `study/`, the code, and the four files of one 2024 question (2024 slot 1 q01). I opened no read-file key, kept page, key file or key-compare, and no other paper's records. My scratch folder (`scratch-0050/`) was never tracked, and I deleted it at the end.

**What is not done:** nothing in this note is left.

**What I need:**
- A decision on the 6 not-sure questions once a key can be had. No key on the page covers this paper.
- Whether to mend the reader for the paragraphs split at page breaks; that needs a note of its own.

# Report on 0061-the-solve-cat-2018-slot-1.md

- started: 2026-12-17T17:56:36Z
- finished: 2026-12-17T18:08:27Z
- exit code: 0
- main before: 10c167c · main after: 8cc0198
- permission mode: auto

## The agent's report

# Report on note 0061: the blind solve of CAT 2018 slot 1

## 1. What happened
The work is merged to `main` with a merge commit (`8cc0198`), and both the branch and `main` are pushed. 0060, 0058 and 0059 were all already on `main`.

| Commit | What it holds |
|---|---|
| `04f2492` | The build: empty records, committed alone |
| `9291b63` | The solve, with the order-pairs file, committed before the key |
| `ebdf675` | The key, in its own commit |
| `25e2cd7` | The `BANK_STATUS.md` line |

## 2. The paper
- 34 questions and 5 passages: 24 questions tied to a passage, 10 standing alone.
- 7 are typed: 4 orders (q02, q20, q21, q28) and 3 where one sentence does not belong (q04, q22, q27).
- Each typed question reads 4 or 5 sentences, numbered 1 to n.
- The build and the check fitted this paper with no change to the code.

## 3. The count
- 34 solved: 26 sure, 8 not sure. That is under a quarter (a quarter would be 8.5).
- Every question has two ways.

## 4. The key the page marks
- Only 1 question has a key. It differs from ours: **q01**, where the page marks 3 and we answered 1. We had already marked q01 not sure, with 3 as the rival.
- 0 agree, and 33 have no key.
- None is validated, and no answer was changed after the key.

## 5. The not-sure questions
| Question | Rival | The doubt |
|---|---|---|
| q01 | 3 | Choice 1 says one thing led to the other, where the text only links them. Choice 3 picks up the artists. |
| q03 | 2 | Choice 2 is nearly the same as 1, but weaker: "close to" instead of "copies", and it drops the genetic sameness. |
| q04 | 2 | Neither 1 nor 2 is needed by the others. 2 has a pointing link to another sentence; 1 has none. |
| q16 | 4 | "Happiness as a personal project" is a later result, which the passage ties to more than the devices. |
| q20 | order 1423 | The order of sentences 3 and 2 rests on no pointing word. |
| q21 | order 4132 | Sentence 2 could close the paragraph as a conclusion. No link stops it. |
| q23 | 1 | "Extra-genetic" can be read as covering all the dogs in the image. |
| q26 | 1 | Choice 1 is the case itself, the fear passed on; choice 2 is the rule the case points to. |

## 6. The kinds
| Kind | Count |
|---|---|
| fact-stated | 7 |
| inference | 6 |
| meaning-in-context | 5 |
| order-sentences | 4 |
| summary | 3 |
| odd-one-out | 3 |
| main-idea | 2 |
| author-agrees | 2 |
| strengthen-weaken | 2 |

- No kind was added.
- Loose fits:
  - q09 (inference): a step the researcher would back.
  - q14 (inference): what the author regrets.
  - q31 (author-agrees): a step the author would back.
  - q23 (meaning-in-context): the parts of an image.

## 7. The skill and knowledge lists
Nothing was added: 15 skills and 14 knowledge entries, before and after.

How many of the 34 questions use each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 34 |
| S-supported-or-not | 17 |
| S-locate-and-read | 16 |
| S-sentence-links | 7 |
| S-main-point | 6 |
| S-word-in-context | 5 |
| S-order-sentences | 4 |
| S-judge-summary | 3 |
| S-odd-sentence | 3 |
| S-map-argument | 3 |
| S-untangle-stem | 3 |
| S-read-tone | 3 |
| S-apply-idea | 2 |
| S-test-argument | 2 |

## 8. The answers by choice
Of the 27 choice questions: answer 1 in 6, answer 2 in 12, answer 3 in 4, answer 4 in 5.

## 9. The order pairs
- 4 typed orders, with this many pairs each: q02 3, q20 2, q21 2, q28 3.
- I wrote the file after the answers, reading each pair off the steps of the first way.
- Every pair fitted on the first run, so rule 8 caught nothing and nothing was mended.
- Two pairs are not listed, because no link in the sentences fixes them:
  - q20: sentence 3 before 2.
  - q21: sentence 2 before 4. It rests only on "a general claim, then its case".
- Rule 8 b: each order was tried against its 9 one-move rivals.

| Order | Rivals tried | Survived | Marked |
|---|---|---|---|
| q02 | 9 | none | sure |
| q28 | 9 | none | sure |
| q20 | 9 | 1423 | not sure |
| q21 | 9 | 4132 | not sure |

## 10. Sample by rule
| Question | Kind | Skills | Best wrong, closeness |
|---|---|---|---|
| q04 | odd-one-out | S-odd-sentence, S-sentence-links, S-eliminate | 2, very near |
| q09 | inference | S-apply-idea, S-supported-or-not, S-eliminate | 3, near |
| q14 | inference | S-locate-and-read, S-read-tone, S-eliminate, S-supported-or-not | 1, near |
| q19 | fact-stated | S-locate-and-read, S-supported-or-not, S-eliminate | 3, near |
| q24 | main-idea | S-main-point, S-map-argument, S-eliminate | 3, near |

## 11. The checks
- **At the start, all passed:** `npm ci`, types, tests (224), `check.ts`, `check-copy.ts`, and `--solved` for the 20 solved papers.
- **The build check:** the check of 2018-1 without `--solved` ended with 0.
- **The gate, all passed:**
  - types
  - tests: 224 pass
  - `check.ts`: 0
  - copy check: 0
  - `check-records --solved` for 2018-1, with the pairs: 0
  - `--solved` for the other 20 papers: each 0
- **What I opened:** to see how a filled record is laid out, I opened the four files of 2024 slot 1 q05 only. That question is not on the list 0054 read again.
- **What I did not open:** no read file's key, no kept page, nothing in `raw-keys/` or `keys/`, no `key-compare.json`, and no record of any other paper. No request was made to any site.
- **Rule 14:** nothing to report. Every question sits with its right passage, and the paragraphs read correctly.
- **Shape:** nothing in the record shape failed to fit a question.
- **Scratch:** I kept my scratch scripts in `scratch-0061/` and deleted it before the merge. It was never committed.

## What is not done, and what I need
- This paper has no 2iim key yet. Comparing against it needs a note to fetch and read that key.
- q01 differs from the page's key and is listed for a person.
- Nothing is needed from the owner for this note.

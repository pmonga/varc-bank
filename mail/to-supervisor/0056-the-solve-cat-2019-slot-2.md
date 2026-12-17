# Report on 0056-the-solve-cat-2019-slot-2.md

- started: 2026-12-17T17:22:31Z
- finished: 2026-12-17T17:36:26Z
- exit code: 0
- main before: b104dce · main after: 57d4a71
- permission mode: auto

## The agent's report

# Report: note 0056, CAT 2019 slot 2 solved blind

## 1. What happened
The work is merged to `main` with a merge commit (`57d4a71`), and both the branch `work/0056-solve-2019-2` and `main` are pushed. Note 0055 was already merged when I started, and so were 0053 and 0054.
- **Build:** `6cac5ae`. The empty records, committed alone.
- **Solve:** `9c032bb`. Holds the 34 questions, the 5 readings and the order pairs. Committed before the key.
- **Key:** `36de48f`. A commit of its own.
- **`BANK_STATUS.md`:** `be036e9`, then `307f23c`. The second commit fixes my own count of orders whose near rivals survived.

No code changed. No request was sent to any site.

## 2. The paper
34 questions and 5 passages. 24 questions are tied to a passage and 10 stand alone. 7 are typed: 4 are orders (q17, q18, q19, q29) and 3 ask for the sentence that does not belong (q16, q33, q34). The build and the check fitted the paper unchanged.

## 3. The count
- All 34 are solved.
- 29 are sure and 5 are not sure, which is under a quarter.
- All 34 questions have two ways.

## 4. The key
- The kept page marks a key for 1 question (q01), and it agrees with ours.
- No answer differs.
- 33 questions have no key. There is no 2iim key for this paper yet.
- None is validated.

## 5. Not sure
- **q17**, rival 1432 (and 1423): no link fixes where the defining sentence goes. Only the habit of defining a term first puts it at the start.
- **q18**, rival 3142: the two fixed pairs could change places, and no link fixes which pair comes first.
- **q19**, rival 4123: the article's main claim could come before the finding that backs it, as a claim followed by its evidence.
- **q29**, rival 3142: the opener's summing-up word could point back to the balance named in sentence 3, instead of the designed whole in sentence 2.
- **q33**, rival 1: without the opener, the other four still run well, and sentence 2's pointing word can take sentence 3's research.

## 6. The kinds
| kind | count |
|---|---|
| inference | 10 |
| fact-stated | 4 |
| meaning-in-context | 4 |
| order-sentences | 4 |
| strengthen-weaken | 3 |
| odd-one-out | 3 |
| summary | 3 |
| purpose-of-part | 1 |
| author-agrees | 1 |
| main-idea | 1 |

No kind was added. Three fit only loosely:
- q09 is filed as inference, but it asks how to describe a named person's stance.
- q24 is filed as meaning-in-context, but it asks for a paraphrase of a whole sentence.
- q27 is filed as main-idea, but it asks for the flow of the argument.

## 7. The lists
Skills: 15 before and 15 after. Knowledge: 14 before and 14 after. Nothing was added.

How many questions of this paper use each skill:

| skill | questions |
|---|---|
| S-eliminate | 31 |
| S-locate-and-read | 21 |
| S-supported-or-not | 13 |
| S-untangle-stem | 8 |
| S-sentence-links | 7 |
| S-main-point | 7 |
| S-word-in-context | 5 |
| S-apply-idea | 5 |
| S-order-sentences | 4 |
| S-test-argument | 3 |
| S-odd-sentence | 3 |
| S-judge-summary | 3 |
| S-map-argument | 2 |
| S-read-tone | 0 |

## 8. Answers by choice
Of the 27 choice questions: 6 have answer 1, 9 have answer 2, 7 have answer 3, and 5 have answer 4.

## 9. The order pairs
- There are 4 typed orders: q17 has 2 pairs, q18 has 2, q19 has 3, and q29 has 3.
- I wrote the pairs after the answers, reading them off the steps of each first way.
- Every pair fits its answer, so rule 8 caught nothing and nothing was mended.
- q17 and q18 carry no `first`, because no link fixes their opening sentence; the steps say so. Each of them also has one join that no link fixes, and that is said in its steps too.

Rule 8 b, 9 near rivals tried for each order:

| order | near rivals that survived | marked |
|---|---|---|
| q17 | 2 (1432, 1423) | not sure |
| q18 | none | not sure (see below) |
| q19 | 1 (4123) | not sure |
| q29 | 1 (3142), which fails only on a looser fit, not on a link | not sure |

q18 is marked not sure under rule 7, not rule 8 b. Its rival 3142 swaps its two fixed pairs, which takes more than one move, so it is not among the 9 near rivals.

## 10. Sample (ids only)
| question | kind | skills | best wrong | closeness |
|---|---|---|---|---|
| q04 | strengthen-weaken | S-test-argument, S-locate-and-read, S-eliminate | 1 | near |
| q09 | inference | S-locate-and-read, S-supported-or-not, S-eliminate | 1 | near |
| q14 | inference | S-untangle-stem, S-supported-or-not, S-apply-idea, S-locate-and-read | 4 | near |
| q19 | order-sentences | S-order-sentences, S-sentence-links, S-eliminate | 4123 | very near |
| q24 | meaning-in-context | S-word-in-context, S-locate-and-read, S-eliminate | 3 | near |

## 11. Checks
All passed: at the start, before the solve was committed, after the key, and at the gate.
- `npm ci`
- `npm run types`
- `npm test`: 209 pass.
- `check.ts`: ends with 0.
- `check-copy.ts`: ends with 0.
- `check-records --paper 2019-2`: ends with 0 without `--solved` after the build, and with `--solved` and the order pairs before the solve commit and after the key.
- `check-records --solved` for the other 19 solved papers: all end with 0.

Blindness: I solved from `question.json` and `passage.json` only, plus `study/`. To see how a filled record is laid out, I opened the four files of 2024 slot 1 q01, which is not on the excluded list. I did not open a read file's key, the kept page, the site's solution, `raw-keys/`, `keys/`, any key-compare file, or any other paper's records.

What was not run, and what to know:
- I did not read the 2019 slot 2 key back against our answers myself. `key.ts` did the compare.
- No passage was read out wrongly as far as I saw, so there is nothing under rule 14.
- Nothing in the note went against `CLAUDE.md`. One small thing: the note says 2019 slot 1 was solved in "0056"; I took that to mean 0050.

## Not done, and what I need
Nothing is left undone. No question is open for the owner.

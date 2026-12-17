# Report on 0066-the-solve-cat-2018-slot-2.md

- started: 2026-12-17T18:33:02Z
- finished: 2026-12-17T18:45:19Z
- exit code: 0
- main before: 14256e4 · main after: fa93238
- permission mode: auto

## The agent's report

# Report: note 0066, CAT 2018 slot 2 solved blind

## 1. Merged
Yes. `work/0066-solve-2018-2` is merged to `main` with a merge commit (`fa93238`), and both are pushed. Notes 0061 and 0063 to 0065 were all on `main` before I started.

The commits:
- **Build:** `5f415a0`, empty records only.
- **Solve:** `1383507`, made before the key was run.
- **Key:** `0360c65`. It is an empty commit, because `key.ts` changed no file. I made it so the key run still has a commit of its own.
- **Status:** `a67c74c`.

## 2. The paper
34 questions, 5 passages, 24 tied to a passage, 10 standing alone, 7 typed. This matches the note's numbers. Each typed question reads 4 or 5 sentences, numbered 1 to n. The build and the check fitted the paper without any change to the code.

## 3. The count
- 34 solved: 27 sure, 7 not sure. That is under a quarter.
- All 34 questions have two ways.

## 4. The key
No question has a key. There is no 2iim key file for this paper yet, and the kept page marks none. So there are 0 agree and 0 differ. None is validated, and no answer was changed.

## 5. Not sure (7)

| Question | Rival | The doubt |
|---|---|---|
| q01 | sentence 2 | Sentence 2 is about how many songs a bird has, not how its song develops, so it may be the odd one. |
| q10 | choice 4 | The shared line of descent also rules out the trait arising twice by chance; ours matches the reason the passage gives. |
| q17 | order 3124 | It breaks no link; ours rests only on which sentence restates which. |
| q23 | choice 2 | It has the same mix of fields; the passage never says that people who scored "distinction" make a worse team. |
| q27 | sentence 3 | It is the one bare figure; the other four read whole without it. |
| q28 | order 2143 | The remedy can follow the failed basic income straight away; no link breaks. |
| q30 | choice 4 | The author is hard on technology; ours holds that the author still gives it a part, and never proposes removing government. |

## 6. Kinds

| Kind | Count |
|---|---|
| inference | 6 |
| fact-stated | 6 |
| main-idea | 4 |
| strengthen-weaken | 4 |
| order-sentences | 4 |
| purpose-of-part | 3 |
| summary | 3 |
| odd-one-out | 3 |
| meaning-in-context | 1 |

- No kind was added.
- Loose fits:
  - q15 (strengthen-weaken): it asks what would add least depth.
  - q22 and q23 (inference): each applies an idea from the passage to a new case.
  - q29 (summary): it asks for the essence of a paragraph.

## 7. The lists
- Skills: 15 before and 15 after. Knowledge: 14 before and 14 after. Nothing was added.
- Skill use in this paper, by number of questions:

| Skill | Questions |
|---|---|
| S-eliminate | 30 |
| S-map-argument | 13 |
| S-locate-and-read | 11 |
| S-main-point | 11 |
| S-sentence-links | 7 |
| S-untangle-stem | 6 |
| S-supported-or-not | 4 |
| S-test-argument | 4 |
| S-order-sentences | 4 |
| S-apply-idea | 3 |
| S-judge-summary | 3 |
| S-word-in-context | 3 |
| S-odd-sentence | 3 |
| S-read-tone | 0 |

## 8. Answers by choice
Of the 27 choice questions: answer 1 for 5, answer 2 for 9, answer 3 for 6, answer 4 for 7.

## 9. Order pairs
There are 4 typed orders.

| Question | Pairs | Near rivals tried | Survived | Result |
|---|---|---|---|---|
| q17 | 2 | 9 | 3124 | not sure |
| q24 | 3 | 9 | none | sure |
| q26 | 3 | 9 | none | sure |
| q28 | 3 | 9 | 2143 | not sure |

- I wrote the pairs after the answer, reading each one off the steps of the first way. Every step names the link that fixes its pair.
- In q17, the step from sentence 2 to sentence 1 has no link of its own. The step says so, and that pair is not listed.
- Rule 8 caught nothing: every pair fitted its answer the first time, and nothing was mended.

## 10. Sample

| Question | Kind | Skills | Best wrong choice | Closeness |
|---|---|---|---|---|
| q03 | inference | S-untangle-stem, S-supported-or-not, S-eliminate | 4 | near |
| q08 | main-idea | S-main-point, S-map-argument, S-eliminate | 3 | near |
| q13 | purpose-of-part | S-locate-and-read, S-map-argument, S-eliminate | 1 | near |
| q18 | summary | S-judge-summary, S-main-point, S-eliminate | 4 | near |
| q23 | inference | S-apply-idea, S-map-argument, S-eliminate | 2 | very near |

## 11. Checks
- **At the start, before any change:** all passed. That was `npm ci`, `npm run types`, `npm test` (227 passed), `check.ts`, `check-copy.ts`, and `--solved` for all 21 papers already solved.
- **After the build:** `check-records --paper 2018-2` passed.
- **Before the solve commit:** `check-records --paper 2018-2 --solved`, with the order pairs, first failed on 3 runs of eight words copied from the passage, in q20 and q32. I wrote those lines again in my own words and it then passed.
- **The final gate:** all passed. That was `npm run types`, `npm test` (227 passed), `check.ts`, `check-copy.ts`, and `--solved` for all 22 papers including 2018-2.
- **Blind:**
  - To solve I read only `question.json` and `passage.json` of this paper, `study/`, `records.ts`, `check-records.ts` and `build.ts`.
  - To see the layout of a filled record I opened 2024-1 q01, which is not on the excluded list.
  - I did not open any read file's key, the kept page, `raw-keys/`, `keys/`, a `key-compare.json` or a pairs file.
  - My scratch files are in `.scratch/0066`, which git ignores.
- **Not run:** `key-compare`, because the note did not ask for it and there is no key to compare. No request was made to any site.
- **Rule 14:** nothing to report. Each question is tied to the right passage, the paragraphs look rightly split, and less than a quarter of the paper is not sure.

## Not done, and what I need
Nothing in the note is left undone, and I need no decision. This paper's 2iim key has not been fetched; that needs its own note.

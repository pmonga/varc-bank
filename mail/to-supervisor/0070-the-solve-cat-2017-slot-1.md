# Report on 0070-the-solve-cat-2017-slot-1.md

- started: 2026-12-17T18:59:00Z
- finished: 2026-12-17T19:15:29Z
- exit code: 0
- main before: 4a6e327 · main after: 8d8c267
- permission mode: auto

## The agent's report

# Report on note 0070: CAT 2017 slot 1, solved blind in the whole form

## 1. Merged
Yes. The branch `work/0070-solve-2017-1` is pushed and merged to `main` with a merge commit (`8d8c267`), and `main` is pushed. Notes 0066 to 0069 were all already on `main` when I started.
- Build: `7b5a607` (the empty records only)
- Solve: `738f4db` (34 questions, 5 readings and the order pairs), committed before the key
- Key: `edd0eed` (`key.ts --paper 2017-1 --note 0070`)
- Status line: `708d52d`

## 2. The paper
34 questions and 5 passages: 24 tied to a passage and 10 standing alone. 7 are typed: 4 orders (q19, q26, q27, q30) and 3 "the sentence that does not belong" (q08, q15, q29). Each typed question has 5 sentences, numbered 1 to 5 in a row. The build matched your count. The build and the check fitted this paper without any change to the code.

## 3. The count
All 34 are `solved`, each with one review entry: agent, 0070, first blind solve. 26 are sure and 8 not sure. Every question has two ways.

## 4. The key
- **No 2iim key:** there is no 2iim key file for this paper.
- **The kept page:** it marks a key for 1 question (q01). It agrees with our answer.
- **Differ:** 0.
- **No key:** 33.
- **Validated:** none. `key.ts` validates only against a 2iim key.

## 5. Not sure (8, under a quarter)

| Question | Our answer | Rival | The doubt |
|---|---|---|---|
| q01 | 3 | 1 | Choice 1 covers both the job losses and the social loss. Against it: the passage puts its weight on the social role, and it gives the fading social habit as a cause of the closings, not an effect. |
| q07 | 2 | 4 | Choice 2 adds a limit the text never states. Choice 4 hedges the author's general claim and adds a sneer. Which flaw weighs more is a judgment call. |
| q08 | 5 | 1 | Sentence 5 reads like a lead that promises a second study no sentence reports. But sentence 1 only repeats the loss 5 already names, so it could be the one left out. |
| q16 | 3 | 4 | Choice 4 is the paper's first-named claim, in near words. Our answer rests on the paper's main claim, the one the passage's own example backs. |
| q17 | 2 | 1 | Gene mixing works against a split, so a reader may judge choice 1 the false one. |
| q19 | 23145 | 23154 | No pointing word breaks in the rival. Only the rule that a summing sentence comes last decides it. |
| q20 | 1 | 2 | Paragraph 2 does upset a common belief, so "corrects a misconception" can fit. |
| q26 | 15243 | 15423 (also 15432) | In the rival, the definite words of sentence 3 still reach back one sentence to their target; nothing breaks. |

## 6. The kinds

| Kind | Count |
|---|---|
| fact-stated | 13 |
| main-idea | 5 |
| order-sentences | 4 |
| purpose-of-part | 3 |
| summary | 3 |
| odd-one-out | 3 |
| inference | 2 |
| meaning-in-context | 1 |

No kind was added. Loose fits:
- q16, main-idea: it sums up one paper's argument, not the whole passage.
- q31, main-idea: it asks for the point of one paragraph.
- q25, inference: it asks in which case something shows "most clearly".
- q12, fact-stated: it asks what evidence the author uses.

## 7. The lists
Nothing was added. Skills stay at 15 and knowledge at 14, before and after.

Questions of this paper that use each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 32 |
| S-locate-and-read | 18 |
| S-main-point | 9 |
| S-map-argument | 9 |
| S-supported-or-not | 8 |
| S-sentence-links | 7 |
| S-judge-summary | 4 |
| S-untangle-stem | 4 |
| S-order-sentences | 4 |
| S-odd-sentence | 3 |
| S-apply-idea | 2 |
| S-read-tone | 2 |
| S-word-in-context | 2 |
| S-place-sentence | 0 |
| S-test-argument | 0 |

## 8. Answers by choice
Of the 27 choice questions: answer 1 six times, 2 six times, 3 ten times, 4 five times.

## 9. The order pairs
- **The file:** `checks/2017-slot1/order-pairs.json` has the 4 typed orders, with 4 pairs each. I wrote it after the answers, reading each pair off the steps of the first way. Each step names the link that fixes its pair.
- **What rule 8 caught:** nothing. Every pair fitted on the first run, so nothing was mended.
- **Weakest pair:** in q27, the pair 5-4 rests only on the contrast of the word "now" with an older view, not on a pointing word. The step says so.
- **Near rivals (rule 8 b):** each order was tried against all 16 of its one-move rivals.

| Order | Rivals tried | Survived | Result |
|---|---|---|---|
| q19 | 16 | 1 (23154) | not sure |
| q26 | 16 | 1 (15423; 15432 is weaker but also breaks no pointing word) | not sure |
| q27 | 16 | none | sure |
| q30 | 16 | none | sure |

## 10. Sample

| Question | Kind | Skill ids | Best wrong | Closeness |
|---|---|---|---|---|
| q03 | meaning-in-context | S-word-in-context, S-eliminate | 2 | near |
| q08 | odd-one-out | S-odd-sentence, S-sentence-links, S-eliminate | 1 | very near |
| q13 | fact-stated | S-locate-and-read, S-map-argument, S-eliminate, S-supported-or-not | 4 | near |
| q18 | purpose-of-part | S-map-argument, S-main-point, S-eliminate | 2 | far |
| q23 | inference | S-locate-and-read, S-apply-idea, S-eliminate | 1 | near |

## 11. Checks
- **At the start, all passed:** `npm ci`, `npm run types`, `npm test` (227 pass), `check.ts`, `check-copy.ts`, and `check-records --solved` for each of the 22 solved papers.
- **After the build:** `check-records --paper 2017-1` (without `--solved`) passed.
- **Before the solve was committed:** `check-records --paper 2017-1 --solved` passed, with the order pairs and the eight-words test.
- **After the merge, on `main`:** types, tests (227 pass), `check.ts`, `check-copy.ts` and `--solved` for 2017-1 all passed. `--solved` for the other 22 papers was last run after the solve, before the merge commit, and passed; I did not run it again on `main` after the merge.
- **What I opened:** only `question.json` and `passage.json` of this paper, `study/`, the code, and the four files of 2024-1 q01, which is not one of the questions note 0054 read again. I opened nothing in the read files' key, the kept page, `raw-keys/`, `keys/` or any `key-compare.json`.
- **Requests:** none. My scratch folder (`scratch-0070/`) was never committed and is deleted.
- **Rule 14:** nothing to report. 8 of 34 is under a quarter, and no passage was read out wrongly. Passage 2, paragraph 5 ends without a full stop as you said; I left it alone.

Nothing is left undone and I need no decision. Nothing in the note went against `CLAUDE.md` or the design page.

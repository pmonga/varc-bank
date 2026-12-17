# Report on 0042-the-solve-cat-2020-slot-2.md

- started: 2026-12-17T15:35:53Z
- finished: 2026-12-17T15:45:00Z
- exit code: 0
- main before: 24ee100 · main after: 3dd0da0
- permission mode: auto

## The agent's report

# Report on note 0042: CAT 2020 slot 2, solved blind

Merged to `main` with a merge commit, and both `main` and the branch are pushed. The paper has 26 questions: 21 are sure and 5 are not sure, which is under a quarter. The page marks no key for this paper, so nothing could be compared.

**1. Commits**
- Build: `a26bae8`, the empty records alone.
- Solve: `891294c`, all 26 questions, the 4 readings and the order pairs file, committed before the key.
- Key: no commit. `key.ts --paper 2020-2` ran after the solve and changed no file.
- `BANK_STATUS.md`: `a0b4e71`.
- Merge: `3dd0da0`.

Note 0016 is on `main`, so the pairs check was in force. Note 0040 has no merge on `main`. Notes 0039 and 0041 are merged. This note needed none of them.

**2. The paper**
- 26 questions and 4 passages.
- 18 questions are tied to a passage and 8 stand alone.
- 5 are typed: 3 orders (q01, q08, q10) and 2 asking for the sentence that does not belong (q07, q09).
- The build and its check fitted the paper as it is, with no change to the code.

**3. The count**
- 26 solved: 21 sure, 5 not sure.
- Every question has two ways.

**4. The key**
- No question has a key from the page, so there are 0 agree, 0 differ and 26 with none.
- All 26 are `solved` and none is validated.

**5. The not-sure questions**

| Question | Rival | The doubt |
|---|---|---|
| 2020-2 q08 | order 2134 | Putting the "result" sentence last breaks no pointing word. It only fits less well. |
| 2020-2 q09 | 1 | Sentence 1 repeats two other sentences. The sentence about the stories becoming a genre could then open the paragraph. |
| 2020-2 q16 | 4 | The author's critical view of concentrated finance can be read as backing small local systems. |
| 2020-2 q20 | 4 | The passage speaks of balances of power and of the past, not of "ties" or of today. So choice 4 may also be read as not given. |
| 2020-2 q23 | 3 | The passage ties the holding down of urges only to mental illness, in a hedged aside. So choice 3 may also be read as not implied. |

**6. The kinds**

| Kind | Count |
|---|---|
| inference | 5 |
| order-sentences | 3 |
| summary | 3 |
| meaning-in-context | 3 |
| fact-stated | 3 |
| odd-one-out | 2 |
| main-idea | 2 |
| strengthen-weaken | 2 |
| author-agrees | 1 |
| tone | 1 |
| purpose-of-part | 1 |

- No kind added.
- Loose fits: q15 (an EXCEPT question that asks which statement supports the passage; it is closer to a check of what the passage says) and q06 (a set of keywords, filed as main-idea).

**7. The lists**
- 15 skills and 14 knowledge entries, before and after. Nothing added.
- Questions of this paper using each skill: S-eliminate 21, S-locate-and-read 13, S-supported-or-not 11, S-untangle-stem 6, S-main-point 5, S-sentence-links 5, S-order-sentences 3, S-judge-summary 3, S-word-in-context 3, S-apply-idea 2, S-map-argument 2, S-odd-sentence 2, S-read-tone 1, S-test-argument 1.
- S-place-sentence is not used.

**8. Answers by choice** (21 choice questions): 1 → 11, 2 → 3, 3 → 3, 4 → 4.

**9. The order pairs** (`checks/2020-slot2/order-pairs.json`)
- 3 typed orders, with 3 pairs each.
- I wrote the file after the answers, reading each pair off the steps of the first way. Each step names its link: a pointing word, a "but" or a "however", a general claim and its case, or a summing-up sentence.
- All pairs fit the answers on the first run, so rule 8 caught nothing and nothing was mended.
- Rule 8 b, the near rivals (orders that move one sentence):
  - q01: 9 tried, none survived.
  - q08: 9 tried. Order 2134 survived on links, so q08 is marked not sure.
  - q10: 9 tried, none survived. 4132 was the closest; it fails because "this tendency" in sentence 2 needs sentence 4 just before it.

**10. The sample** (best wrong choice and how close it is)

| Question | Kind | Skills | Best wrong, closeness |
|---|---|---|---|
| q04 | meaning-in-context | S-word-in-context, S-eliminate | choice 3, near |
| q09 | odd-one-out | S-odd-sentence, S-sentence-links | sentence 1, near |
| q14 | strengthen-weaken | S-untangle-stem, S-test-argument, S-eliminate | choice 4, near |
| q19 | inference | S-apply-idea, S-locate-and-read, S-eliminate, S-supported-or-not | choice 3, near |
| q24 | fact-stated | S-locate-and-read, S-eliminate | choice 3, far |

**11. Checks**
- At the start, all passed: `npm ci`, `npm run types`, `npm test` (176 pass), `check.ts` (0), `check-copy.ts` (0), and `check-records --solved` for all 16 solved papers (0 each).
- After the build: `check-records --paper 2020-2` passed (0).
- The gate passed: types 0; tests 176 pass; `check.ts` 0; `check-copy.ts` 0; `check-records --paper 2020-2 --solved` 0 (with the pairs file); the 16 other papers `--solved` 0 each. After the merge, tests (176) and `check-records 2020-2 --solved` ran again on `main` and passed.
- Blind:
  - I solved from `question.json` and `passage.json` only, and read `study/skills.md` and `study/knowledge.md`.
  - To see the layout of a filled record, I opened the four files of one question of 2024: 2024 slot 1 q05.
  - I did not open:
    - any read file's key, the kept page, or anything of the site's;
    - anything in `raw-keys/` or `keys/`;
    - any `key-compare.json`;
    - any other paper's pairs file or records.
- Nothing fell under rule 14. The passages and their ties look right: 6, 4, 6 and 2 paragraphs, with each question on its own passage. Nothing in the shape failed to fit a question.
- No request was made to any site. No code was changed.
- I wrote the records with a small script in a scratch folder inside the repo. It was not committed and was deleted afterwards.

**What I need:** nothing to go on. The 5 not-sure questions (2020-2 q08, q09, q16, q20, q23) wait for a key or a person.

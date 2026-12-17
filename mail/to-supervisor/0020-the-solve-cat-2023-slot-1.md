# Report on 0020-the-solve-cat-2023-slot-1.md

- started: 2026-12-17T12:50:04Z
- finished: 2026-12-17T12:59:47Z
- exit code: 0
- main before: 41c85f4 · main after: 4658b6a
- permission mode: auto

## The agent's report

# Report on note 0020: CAT 2023 slot 1, solved blind in the whole form

**1. Merged.** The branch `work/0020-solve-2023-1` is merged to `main` with a merge commit (`4658b6a`), and both are pushed. The commits, each on its own:
- Build: `07f5d14`, the empty records only.
- Code mend: `d79fbdc` (see point 11).
- Solve: `6f81273`, committed before the key.
- Key: `6508977`.
- `BANK_STATUS.md`: `0c11e2b`.

While I worked, `main` gained one docs commit from the planning chat (`0b3d0ca`). It changes nothing this note did.

Note 0016 is on `main`, so the note could go ahead. Notes 0018 and 0019 are merged as well.

**2. The paper:** 24 questions and 4 passages. 16 questions are tied to a passage and 8 stand alone. 4 are typed: 2 orders and 2 "the sentence that does not belong".

**3. The count:** all 24 solved. 19 are sure and 5 not sure, which is under a quarter. Every question has two ways.

**4. The key the page marks:** 1 question has one, and it agrees with ours. None differ; 23 have no key.

**5. Not sure:**

| Question | Our answer | Rival | The doubt |
|---|---|---|---|
| q05 | sentence 5 | sentence 3 | One order keeps 5 and drops 3, so the paragraph stays on how the number words are formed. |
| q16 | choice 2 | choice 4 | The examples also show peoples going down different ways of life, which is what 4 says. |
| q17 | choice 3 | choice 1 | 1 also has both halves (old practice, today's technology). It differs only in what it stresses and in leaving out power as the aim. |
| q18 | sentence 2 | sentence 1 | Two sentences do the same job, so either can be the spare. |
| q24 | 4312 | 4123 | Sentence 3 can open the answer or close it. |

On q18: I had a faint memory of where its text comes from. I did not open any file for it, and I marked it not sure.

**6. The kinds:**

| Kind | Count |
|---|---|
| fact-stated | 7 |
| inference | 3 |
| purpose-of-part | 3 |
| strengthen-weaken | 2 |
| odd-one-out | 2 |
| summary | 2 |
| order-sentences | 2 |
| place-sentence | 2 |
| main-idea | 1 |

No kind was added. One loose fit: q02 asks for the "odd pair out" by how the two items in each pair relate. I filed it under fact-stated.

**7. The lists:** skills stay at 15 and knowledge at 14, before and after. Nothing was added.

Skills used, by how many questions of this paper use them:

| Skill | Questions |
|---|---|
| S-eliminate | 24 |
| S-locate-and-read | 11 |
| S-supported-or-not | 8 |
| S-untangle-stem | 8 |
| S-map-argument | 7 |
| S-sentence-links | 6 |
| S-main-point | 3 |
| S-test-argument | 2 |
| S-odd-sentence | 2 |
| S-judge-summary | 2 |
| S-order-sentences | 2 |
| S-place-sentence | 2 |

**8. The answers by choice** (20 choice questions): answer 1 three times, 2 four times, 3 eight times, 4 five times.

**9. The order pairs:** 2 typed orders, q07 and q24, with 2 pairs each and their first sentence. All fit on the first run, so rule 8 caught nothing and nothing was mended.

**10. Sample:**

| Question | Kind | Skills | Best wrong choice |
|---|---|---|---|
| q04 | inference | S-untangle-stem, S-supported-or-not, S-eliminate, S-locate-and-read | 4, far |
| q09 | main-idea | S-main-point, S-map-argument, S-eliminate | 1, near |
| q14 | fact-stated | S-untangle-stem, S-supported-or-not, S-eliminate, S-locate-and-read | 3, near |
| q19 | fact-stated | S-untangle-stem, S-locate-and-read, S-eliminate | 2, far |
| q24 | order-sentences | S-order-sentences, S-sentence-links, S-eliminate | 4123, very near |

**11. Checks and what else to know:**
- **Checks:** all pass.
  - At the start: `npm ci`, `npm run types`, `npm test` (116), `check.ts`, and `check-records --solved` for all 6 papers on `main`.
  - At the gate: `npm run types`; `npm test` (118); `check.ts` (0); `check-records --solved` (0) for 2023-1 with its order pairs, and for 2025-1, 2025-2, 2025-3, 2024-1, 2024-2 and 2024-3. The tests and the 2023-1 check were run again on `main` after the merge.
- **Code mend (rule 2):** in q24 the paper writes one sentence number with a space before its full stop. The reader missed that sentence, so the build read only 3 of the 4. The check without `--solved` did not see this.
  - I mended `sentencesOf` to read that form.
  - `check-records.ts` now fails a typed question whose numbered sentences leave a gap.
  - I added 2 tests and loosened none, then rebuilt q24's `question.json`.
- **Older papers this new check will stop:** across all 24 papers, 9 typed questions in 2017 and 2018 have sentences read with a gap, or read as none. The check will name the ones with a gap when those papers are built. I did nothing to them.
- **Rule 14:** the passage of q19–q22 has a paragraph 2 that holds no words, only a mark of omitted text. It looks like a wrong split by the reader. I did not open the kept page to confirm and did not mend the read file. Our records use its numbers as they are and say what that paragraph is. No question is tied to the wrong passage. Not sure stays under a quarter.
- **Layout:** to see how a filled record is laid out, I opened the four files of 2025 slot 3 q01 and nothing else of any other paper.
- **Not run:** no fetch and no request to any site.

**What I need:** a person to look at the empty paragraph in the passage of q19–q22 (2023 slot 1), and at the 9 typed questions of 2017 and 2018, before those papers are built.

# Report on 0021-the-solve-cat-2023-slot-2.md

- started: 2026-12-17T12:59:51Z
- finished: 2026-12-17T13:09:31Z
- exit code: 0
- main before: 4658b6a · main after: 9dc27ce
- permission mode: auto

## The agent's report

## Report: note 0021, the solve of CAT 2023 slot 2

**1. Merged.** The branch `work/0021-solve-2023-2` is merged to `main` with a merge commit (`9dc27ce`), and both are pushed. Note 0016 is on `main`, and so are 0019 and 0020. The commits:
- Build: `cef75d7`, the empty records alone.
- Solve: `3fda109`, the records and the order pairs, committed before the key.
- Key: `765f559`, a commit of its own.
- Status: `f158190`, the `BANK_STATUS.md` line.

No code was changed: the build and the check fitted this paper as they were.

**2. The paper.** 24 questions and 4 passages. 16 questions are tied to a passage and 8 stand alone. 4 are typed: 2 orders and 2 where you find the sentence that does not belong.

**3. The count.** All 24 are solved and marked `solved`; none is validated. 19 are sure and 5 are not sure, which is under a quarter. Every question has two ways.

**4. The key.** The kept page marks a key for 1 question, and it agrees with ours. None differ. 23 questions have no key.

**5. The not-sure questions:**
- **q08:** the rival is 2. If the passage's central idea is the harm of clothing waste, choice 2 would undermine it. We read the central idea as the doubt that thrifting really helps.
- **q12:** the rival is 3. It keeps the danger and the media's role but drops the failure of warnings, which we take as the passage's hinge.
- **q17:** the rival is 1. All five sentences share one topic. If sentence 3 sums up and closes the paragraph, sentence 1 is the one that can go.
- **q19:** the rival order is 4132. The ant picture could follow the opener, with the general rule moved to the close.
- **q22:** the rival is 3. The author does show liberalism reforming itself to survive. We hold that choice 3 misplaces the time.

**6. The kinds.**

| Kind | Count |
|---|---|
| fact-stated | 6 |
| strengthen-weaken | 3 |
| author-agrees | 3 |
| inference | 3 |
| summary | 2 |
| place-sentence | 2 |
| odd-one-out | 2 |
| order-sentences | 2 |
| purpose-of-part | 1 |

No kind was added. Loose fits:
- q03 is filed as author-agrees: it carries the author's reasoning to a new book.
- q15 is filed as inference: it carries the passage to made-up shows.
- q11 is filed as inference: it asks why something is ironic.

**7. The lists.** Skills stay at 15 and knowledge at 14, before and after; nothing was added. How many questions of this paper use each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 18 |
| S-locate-and-read | 11 |
| S-untangle-stem | 7 |
| S-main-point | 7 |
| S-supported-or-not | 6 |
| S-sentence-links | 6 |
| S-map-argument | 5 |
| S-test-argument | 3 |
| S-apply-idea | 3 |
| S-odd-sentence | 2 |
| S-judge-summary | 2 |
| S-place-sentence | 2 |
| S-order-sentences | 2 |
| S-read-tone | 2 |
| S-word-in-context | 0 |

**8. Answers by choice.** Of the 20 choice questions, 7 have answer 1, 4 have answer 2, 6 have answer 3 and 3 have answer 4.

**9. The order pairs.** There are 2 typed orders, q18 and q19, with 3 pairs each and both starting with 4. All pairs fit the answers. Rule 8 caught nothing, so nothing was mended.

**10. The sample:**

| Question | Kind | Skill ids | Best wrong choice | Closeness |
|---|---|---|---|---|
| q04 | fact-stated | S-untangle-stem, S-locate-and-read, S-map-argument | 2 | near |
| q09 | fact-stated | S-untangle-stem, S-locate-and-read, S-supported-or-not, S-eliminate | 3 | far |
| q14 | author-agrees | S-main-point, S-locate-and-read, S-map-argument, S-eliminate | 3 | near |
| q19 | order-sentences | S-order-sentences, S-sentence-links, S-eliminate | 4132 | very near |
| q24 | place-sentence | S-place-sentence, S-sentence-links, S-eliminate | 3 | near |

**11. The checks.**
- At the start, all passed: `npm ci`, `npm run types`, `npm test` (118 tests), `check.ts`, and `--solved` for all 7 papers already solved.
- After the build, `check-records --paper 2023-2` without `--solved` ended with 0.
- At the gate, all ended with 0: types, the 118 tests, `check.ts`, and `--solved` for 2023-2 (with the order pairs), 2025-1, 2025-2, 2025-3, 2024-1, 2024-2, 2024-3 and 2023-1.
- The first full check failed on two things, both mended before the solve was committed. The 8 standalone questions had an empty paragraph list in `css.json`; they now name paragraph 1, the question's own paragraph, as earlier papers do. One sentence in q10's `css.json` matched eight words in a row of the passage; it was reworded.
- To see a filled record, I opened the four files of 2025 slot 3 q05 and the solution and css of 2025 slot 3 q01, plus one reading of that paper and its `order-pairs.json`. Nothing of 2023 slot 1 was opened.
- Not run: no fetch and no request to any site. No second solve; the note asks for none.
- Shape: on q24 the choice labels differ from the gap numbers (choice 4 is gap 2). Each line in its `why_wrong` says which choice is which gap.
- Rule 14: nothing to report. Each question is tied to the right passage, and the paragraphs look correctly split.

**Not done:** nothing the note asked for.

**What I need:** nothing.

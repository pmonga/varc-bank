# Report on 0003-the-solve-cat-2025-slot-1.md

- started: 2026-12-17T09:41:52Z
- finished: 2026-12-17T09:53:09Z
- exit code: 0
- main before: 0a80ba9 · main after: 914c747
- permission mode: auto

## The agent's report

# Report: note 0003, the blind solve of CAT 2025 slot 1

## What happened
All 24 VARC questions of CAT 2025 slot 1 are solved and filled in the whole form, and so are the 4 passage readings. I solved from `question.json` and `passage.json` only. I did not open the read files, the kept page or anything of the site's solution, and I made no request to any site.

The branch `work/0003-solve-2025-1` is merged to `main` with a merge commit (`914c747`), and both are pushed.

## 1. Commits
- `ad18ba6`: a mend to the check, in its own commit (see "What I need" below).
- `c80e26e`: **the solve**, committed before the key was run.
- `e1b7b66`: **the key**. `key.ts --paper 2025-1` was run after the solve commit. The kept page marks no key for this paper, so it changed no file. The commit is empty and only records the run.
- `cdae084`: the `BANK_STATUS.md` line.

## 2. The count
- **Questions solved:** 24.
- **Sure:** 19. **Not sure:** 5.
- **Ways:** 48 in all. Every question has 2 ways, so all 24 have more than one.

## 3. The key the page marks
- **With a key:** 0 of 24.
- **Agree / differ:** 0 / 0.
- **None:** 24.

Nothing could be compared for this paper.

## 4. The questions marked not sure
- **2025 slot 1, q01** (sentence order): I answered 3142. An order that opens with sentence 1 can be argued if the paragraph is read as starting in mid-argument.
- **2025 slot 1, q02:** I answered 1, against 4. The passage says choice 1 is what divided these men. Choice 4 rests on an earlier paragraph about how alike they were. The word "connection" can be read either way.
- **2025 slot 1, q06:** I answered 4. It is true but covers only half the passage, so a reader may take 1, which adds a verdict the passage does not give.
- **2025 slot 1, q10:** I answered 1, against 4. Choice 1 keeps the passage's final, stressed point. Choice 4 covers more of the middle.
- **2025 slot 1, q17** (odd one out): I answered 4. Sentence 5 can be argued as the odd one, if 4 is allowed to open the paragraph.

## 5. The kinds

| Kind | Count |
|---|---|
| main-idea | 4 |
| inference | 3 |
| meaning-in-context | 3 |
| purpose-of-part | 3 |
| order-sentences | 2 |
| summary | 2 |
| place-sentence | 2 |
| odd-one-out | 2 |
| strengthen-weaken | 2 |
| fact-stated | 1 |

No kind was added. q23 asks for a necessary assumption. It is filed under strengthen-weaken, the nearest kind on the list, which is a stretch. An "assumption" kind may be worth adding.

## 6. The lists
**13 skills and 10 knowledge entries,** all drafts. Number of questions using each skill:

| Skill | Questions |
|---|---|
| S-eliminate | 20 |
| S-sentence-links | 6 |
| S-map-argument | 6 |
| S-locate-and-read | 5 |
| S-supported-or-not | 5 |
| S-main-point | 4 |
| S-judge-summary | 4 |
| S-word-in-context | 3 |
| S-apply-idea | 2 |
| S-test-argument | 2 |
| S-order-sentences | 2 |
| S-odd-sentence | 2 |
| S-place-sentence | 2 |

## 7. The sample

| Question | Kind | Skills | Best wrong choice, closeness |
|---|---|---|---|
| q02 | inference | S-locate-and-read, S-eliminate | 4, very near |
| q07 | meaning-in-context | S-apply-idea, S-word-in-context, S-eliminate | 4, near |
| q12 | main-idea | S-map-argument, S-main-point, S-eliminate | 1, near |
| q17 | odd-one-out | S-odd-sentence, S-sentence-links | 5, near |
| q22 | strengthen-weaken | S-test-argument, S-eliminate | 4, far |

## 8. Checks
- **At the start** (`npm ci`, then the rest): types pass, 71 tests pass, `pastpapers/check.ts` ends with 0, `check-records.ts --paper 2025-1` ends with 0.
- **At the end:** `npm run types` passes; `npm test` passes (75 tests); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0. The last includes the check for eight words in a row, over every record of ours and `study/`.
- **Not done:** no second blind solve, and no reading by a person. With no key on the page, none of the 24 answers has been checked against anything outside my own solve.

**What did not fit the shape:**
- Paragraph 1 of each passage record is the paper's directions line, not the passage. So where the paper says "paragraph n", the record's number is n+1 (q13 and q15 point to paragraphs this way). I used the record's numbers in `rests_on` and noted the shift in those two records.
- A question that stands alone has no paragraph count, so its `rests_on` is just `[1]`.

## What I need
- **The status "solved".** The note asks for it, but the check only knew draft, validated and active, so the solve would have failed it. I added "solved" in its own commit with 4 tests. The rule I added with it is stricter than before: any status past draft now needs a filled solution and css and an entry in review. This is a widening of the allowed values plus a stricter rule, not a loosening, but please confirm the mend stands.
- **A source for the VARC key.** This paper has no key on the page, so the comparison waits on a source the owner allows.
- **The planning chat's read** of the sample, the kinds (whether to add "assumption") and the draft lists, before any other paper is solved.

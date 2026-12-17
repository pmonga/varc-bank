# Report on 0028-the-key-read-and-matched-cat-2025-slot-1.md

- started: 2026-12-17T13:56:50Z
- finished: 2026-12-17T14:10:15Z
- exit code: 0
- main before: bc406aa · main after: 333ddb4
- permission mode: auto

## The agent's report

## Report: note 0028, the key of CAT 2025 slot 1 read and matched

**1. Merged.** Branch `work/0028-key-read-2025-1` is merged to `main` with a merge commit (`333ddb4`), and both are pushed. The commits:
- `5e269d6`: the tests first.
- `11e5433`: the reader and matcher, and the copy check.
- `9fd918b`: a mend of the copy check, with its test first.
- `0729b7a`: the key file.
- `e5f1389`: `BANK_STATUS.md`.

No request was made to any site. No record of ours was opened to compare, or changed. Nothing changed in `.gitignore`, `config/pastpapers.json` or `fetch.ts`; the bar and margin are written in the code.

**2. The page's shape.** All the questions sit in one `ol.ques`:
- **A passage** is a `p` that is a direct child of the list.
- **A question** is an `li` after it, holding an `h4` heading, a `p` with the question's words (one line per `br`; a typed question's numbered sentences are here too), and its choices in `ol.choice > li`.
- **The answer mark** is in a `.btn-group`. It is the `.tooltip` whose button reads "Correct Answer". Its `.tooltiptext` holds either `<b>Choice X</b>` and that choice's words, or the typed value alone.
- **The explanation is not on this page.** Each question has two links out (to the site's solution and a video) and a second tooltip. Nothing outside the list holds a question.
- **How the reader keeps clear:** it reads only the stem `p`, the choices and the one "Correct Answer" tooltip. It never takes the text of the heading, the links, the second tooltip or anything else.
- **What I printed:** the tree with every text as a word count, the button label "Correct Answer", and the two-word "Choice X" marks. **No text of an explanation, a hint or a solution was printed or read.** While checking the key file's shape, one key value of ours showed on screen (q01's). Nothing was compared with it.

**3. Bar 0.8, margin 0.2.** These hold for passages, questions, choices and sentences alike. The score is the share of words two texts have in common (Dice, counted with repeats). The same text on two sites scores near 1. Two questions on one passage, or two choices of one question, score well below 0.8. A margin of 0.2 asks that the best match be plainly the best.

**4. The run (once, 2025 slot 1 only).**
- **Their page:** 4 passages and 24 questions, 4 of them typed; every question has a mark. Their order differs from ours: both the passages and the choices are in another order.
- **Keys:** all 24 of our questions got one; none went without.
  - Matched by passage then question: 16.
  - Matched alone: 8.
- **Scores:** among those matched, the lowest score is 0.941 and the smallest margin 0.486.
- **Typed:** 4 (q01, q17, q18, q19). For all 4, their sentence numbering is the same as ours.
- A second run wrote the same bytes.

**5. The cross-check on q01 cannot be made.** Our `metadata.key` for q01 is empty: the first site's page marks no key for 2025 slot 1 (notes 0003 and 0005 record this). So there is nothing to set beside the new key. The note takes it that q01 is marked; it is not.

**6. Tests: 130 before, 148 after.** All 18 are in `tests/keys.test.ts`, with the made-up page in `tests/keys_made_up.ts`:
- line 43: the reader takes only the question, choices, passage and mark, never the other tooltip
- line 54: a passage and its questions matched when their order differs; a choice matched by words when the choice order differs
- line 77: a typed order, and a single sentence number, rewritten into our numbering
- line 86: a typed order with a sentence that matches none of ours gets no key
- line 95: a weak match gets no key, and its reason
- line 106: a tied match gets no key, and its reason
- line 116: two of theirs matched to one of ours get no key
- line 126: two of their passages matched to one of ours get no key
- line 132: passages matched by words when in another order
- line 152: the made-up explanation, any address and any text of theirs are nowhere in the key file or the output
- line 165: a second run writes the same bytes
- line 173: an unsolved paper and an uncommitted one are refused, and nothing is written
- line 185: a paper with no kept page is refused
- line 196: the copy check fails on a tracked file with eight words of the page, and names the file, never the words
- line 207: the copy check passes when those words are also in the read file
- line 214: the copy check passes when those words are in the read file's direction line
- line 221: the copy check ignores untracked files and `past_papers/read`
- line 227: the copy check says so and ends with 0 when there are no kept pages

All but the last test failed before their code existed (the module was missing), and the direction-line test failed before its mend. That last test, line 227, was not seen failing: a missing module only stops it from loading. I also broke the code on purpose: setting the bar to 0, the margin to 0, removing the two-to-one rule, using their choice's position as our id, or keeping their numbering each made at least one test fail.

**7. The copy check:** `scripts/pastpapers/check-copy.ts`, a script of its own. It takes every eight-word run of every kept key page and drops the runs that our read files also hold (text, direction line and choices). Then it looks for what is left in every tracked file outside `past_papers/raw/` and `past_papers/read/`.
- **Its first run failed:** 47 committed passage records and `config/pastpapers.json`. These were not copies. The pages print the papers' direction lines, which our read files keep in their `direction` field, and the shared helper I first used leaves that field out.
- **The mend:** the check now counts direction lines as the paper's own words, with a test written first. This follows the note's rule ("not also in the paper's own read files"); it is not a loosening, and `check-records.ts` is unchanged.
- **Result:** it ends with 0 (1,299 tracked files looked at, none holds a run).

**8. The checks, on the branch before the merge:**
- `npm ci`: 0 (at the start).
- `npm run types`: 0.
- `npm test`: 148 pass.
- `check.ts`: 0.
- The copy check: 0.
- `check-records --solved`: 0 for each of the 12 papers solved on `main` (2022 to 2025, all three slots).
- `git ls-files past_papers/raw-keys`: empty.

**What was not run:** the other ten papers, and no comparison with our answers; both wait for the next note. The gate was not run again on `main` after the merge, though the merge brought nothing new from `main`. My scratch folder has been deleted.

**What I need:** your read of this note before the other ten papers and the compare.

# Report on 0002-the-records-of-a-question-and-a-passage.md

- started: 2026-12-17T09:33:31Z
- finished: 2026-12-17T09:41:49Z
- exit code: 0
- main before: 81431d6 · main after: 0a80ba9
- permission mode: auto

## The agent's report

# Report: note 0002, the records of a question and a passage

## What happened
1. **Merged and pushed.** The work commit is `d25faf7` on `work/0002-records`. It is merged to `main` as `0a80ba9`, and `main` is pushed. Note 0001 was on `main` first and its check ended with 0, so the note's stop condition did not apply.
2. **CAT 2025 slot 1:**
   - 24 questions and 4 passages.
   - 16 questions are tied to a passage, 8 stand alone, and 4 are typed.
   - These are the same counts as 0001's check gives.
   - The build wrote 104 files. A second run wrote 0.
   - Each passage's list of questions is the 4 questions that point to it.
3. **Where the proposed shape did not fit, and what I did instead:**
   - **Folder numbers.** The note says to number question folders in two digits "as the read file numbers it", but the read files use three digits (`q001`). I used two digits (`q01`), as the id `2025-s1-q01` does. `from` still names the three-digit read file.
   - **A new field in `question.json`: `sentences`.** It holds `[{number, text}]` for typed questions, as the paper gave them and in its order, and is empty otherwise. I added it so the check can test a typed answer.
   - **Two of the typed questions are not orders.** Q17 and Q18 ask for the one sentence that does not belong (five sentences). For these the check takes one sentence number as the answer, not a full order. It knows such a question by the kind `odd-one-out` in `css.json`, or, before the kind is set, by the answer being a single number.
   - **The direction line counts as paragraph 1.** In all 4 passages the read file's text starts with the direction line. I kept the paragraphs exactly as the page kept them, so that line is counted in `paragraph_count` and `word_count`, and the passage's own paragraphs are numbered from 2. **The planning chat may want this changed before the solve numbers paragraphs.**
   - **`metadata.kind` is copied by the build** from a filled `css.json`. The check fails if the two differ.
   - **Other choices I made:**
     - The kinds are kept to their area: RC kinds only for questions tied to a passage, VA kinds only for questions that stand alone.
     - `reading_needed` also allows `"whole paragraph"`.
     - `measures.steps` must equal the number of steps on the first (shortest) way.
     - A typed question needs at least one trap.
     - No new kind was added.
   - **`key.ts` refuses to run unless the solve is whole.** It needs `check-records --solved` to pass and, when run from the command line, the paper's records to be committed. It was not run on the real paper. Note that no read file of 2025 slot 1 holds a key (0 of 24), so it will fill no key there.
   - **The eight-words check** compares against every read file of all 24 papers: question text, choices and passages.
   - `study/skills.md` and `study/knowledge.md` are written with a "draft, a proposal" header and empty lists.
4. **Tests:** one new file, `tests/bank.test.ts`, with 45 tests. The count went from 26 to 71. Before the code was written, the file failed to load.
   - (a) the build writes the shape and never copies the key;
   - (b) a second build leaves a filled solve as it was;
   - (c) the check ends with 0 on a sound made-up paper, unfilled and solved, and ends with 1 on each of 38 broken cases. Each case must name its own problem. The cases cover: a missing folder, file or field; a wrong type; text, choices, passage tie, word count or passage's questions not matching the read file; a key in `question.json`; a wrong or official key in metadata; `level` and `time` fields; an answer that is not a choice; a typed order that is short or repeats a number; an odd-one-out answer that is not a sentence; a missing `why_wrong`; a way with no steps; skill or knowledge ids not in the lists; `sure` not set; a missing trap; measures not set or wrong; an unknown kind; eight words copied from a past paper into a solution, a css, a reading or `study/`; and `--solved` with an empty record;
   - (d) `key.ts` fills the key with `agrees_with_ours` true and false rightly, and refuses before the solve.
5. **Checks run:**
   - Before any change: `npm ci`, `npm run types`, `npm test` (26 pass) and `scripts/pastpapers/check.ts` (ends with 0) all passed.
   - At the gate: `npm run types` passes and `npm test` passes all 71. `scripts/pastpapers/check.ts` ends with 0. `scripts/bank/check-records.ts --paper 2025-1` ends with 0. With `--solved` it ends with 1, as expected, since nothing is solved yet.
   - **Not run or not tested:**
     - `key.ts` was not run on the real paper, as the note said.
     - The check in `key.ts` that the solve is committed (it uses git) has no test.
     - Only 2025-1 was built.
   - No request was made to any site, and no solution, explanation or hint field was opened.
   - Slip: I briefly wrote the 0001 check's printed counts to a scratch file one folder above the repo, then deleted it.

## What is not done
- The solve, which is note 0003.

## What I need
- A ruling from the planning chat on the direction line in each passage: keep it as paragraph 1, as now, or leave it out of `paragraphs` and the counts. It is best settled before 0003 numbers paragraphs in `reading.json` and `css.json`.
- A yes or no on the `sentences` field and the way the check handles the odd-one-out question.

# Report on 0031-the-key-read-for-the-other-ten-solved-papers.md

- started: 2026-12-17T14:26:57Z
- finished: 2026-12-17T14:33:41Z
- exit code: 0
- main before: c9d7ba9 · main after: 5a26e13
- permission mode: auto

## The agent's report

# Report: note 0031, the key read and matched for the other ten solved papers

## 1. What happened
All ten papers are keyed: 240 of our 240 questions. It is merged to `main` with a merge commit and pushed (`5a26e13`). I made no request to any site, and no record of ours was opened to compare or changed.

The commits on `work/0031-keys-ten-papers`:
- `54b9d89`: the tests and the mend of the reader (148 → 152 tests).
- `d7c1ef6`: the ten key files.
- `778a5e0`: `BANK_STATUS.md`, one line.
- `5a26e13`: the merge.

## 2. By paper
Every page held 1 kept page, 4 passages and 24 questions. In every typed question, their sentence numbering is the same as ours. The lowest score and smallest margin are among the questions keyed, after the mend.

| Paper | Keyed | Not keyed | Typed | Lowest score | Smallest margin |
|---|---|---|---|---|---|
| 2022 slot 1 | 24 | 0 | 3 | 0.983 | 0.267 |
| 2022 slot 2 | 24 | 0 | 3 | 0.983 | 0.333 |
| 2023 slot 1 | 24 | 0 | 4 | 0.981 | 0.333 |
| 2023 slot 2 | 24 | 0 | 4 | 0.979 | 0.429 |
| 2023 slot 3 | 24 | 0 | 4 | 0.982 | 0.31 |
| 2024 slot 1 | 24 | 0 | 2 (1 set as choices on their page) | 0.951 | 0.417 |
| 2024 slot 2 | 24 | 0 | 2 | 0.981 | 0.385 |
| 2024 slot 3 | 24 | 0 | 2 | 0.979 | 0.333 |
| 2025 slot 2 | 24 | 0 | 4 | 0.957 | 0.244 |
| 2025 slot 3 | 24 | 0 | 4 | 0.981 | 0.36 |

## 3. Questions with no key
None, after the mend. Before it, 15 typed questions had no key:
- **2023 slot 1:** q05, q07, q18, q24
- **2023 slot 3:** q06, q14, q15, q20
- **2024 slot 1:** q03, q04
- **2024 slot 2:** q14, q24
- **2024 slot 3:** q06, q08
- **2025 slot 3:** q06

## 4. Pages not in 0028's shape (rule 5: I mended the reader)
- **Sentences over several lines (14 questions in 6 papers).** On these pages a numbered sentence runs over several lines. Sometimes the number stands alone on its line, and once there is no space after its full stop. The reader took only the first line of each sentence.
  - The mend: a sentence now begins on a line that starts with the next number in turn, and runs on until the next number. Lines before sentence 1 are left out.
- **A typed question set with choices (1 question: 2024 slot 1, q03).** Their page sets this "sentence that does not belong" question as one with choices. Its 5 choices are our 5 sentences, each matched at score 1.00.
  - The mend: such a question is keyed only when their choices match our sentences one to one, each sure under the same bar and margin. The key is the marked choice's sentence, in our numbering. Otherwise there is no key, and the reason is given.
- **Tests:** I wrote 4 tests first, on made-up pages, and saw 3 of them fail before the mend; the fourth checks the no-key case. The count went from 148 to 152. The bar (0.8) and the margin (0.2) are unchanged.
- After the mend, 2025 slot 1 was run again and its key file came out the same bytes.

## 5. Text of an explanation, a hint or a solution
None was printed or read. My checks of the page shapes printed only line counts, word counts, scores and the shape of the number marks (such as "N."). Answer marks were never printed. The reader reads only the stem, the choices, the passage and the one "Correct Answer" mark.

## 6. Checks
All pass:
- **At the start:** `npm ci`, `npm run types`, `npm test` (148), `check.ts`, `check-copy.ts`, and `check-records --solved` for all 14 solved papers. `333ddb4` is on `main`.
- **At the gate:**
  - `npm run types`.
  - `npm test`: 152.
  - `check.ts` ends with 0.
  - `check-copy.ts` ends with 0, both before and after the key files were tracked.
  - `check-records --solved` ends with 0 for 2021 slots 1–2, 2022 slots 1–3, 2023, 2024 and 2025 (all three slots each).
  - `git ls-files past_papers/raw-keys` is empty.
  - A second run of 2023 slot 1 wrote the same bytes.
  - `.gitignore`, `config/pastpapers.json`, `fetch.ts` and all records are unchanged.

Not run, as the note asks: 2022 slot 3 and 2021 or older, because no key page is kept for them. Agreements with our answers were not counted (0028's rule 10).

## 7. What I need
Nothing.

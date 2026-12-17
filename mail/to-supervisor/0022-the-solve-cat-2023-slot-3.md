# Report on 0022-the-solve-cat-2023-slot-3.md

- started: 2026-12-17T13:09:35Z
- finished: 2026-12-17T13:16:51Z
- exit code: 0
- main before: 9dc27ce · main after: c2c0027
- permission mode: auto

## The agent's report

# Note 0022: CAT 2023 slot 3, solved blind, report

## 1. Merged
Yes. `work/0022-solve-2023-3` is merged to `main` with a merge commit (`c2c0027`), and both the branch and `main` are pushed.
- Build: `c8722ff` (the empty records, alone)
- Solve: `8792119` (committed before the key)
- Key: `cfc1c7d` (a commit of its own)
- Status line: `fa321a1`

Note 0016 is on `main`, and so are 0020 and 0021.

## 2. The paper
24 questions and 4 passages: 16 questions tied to a passage, 8 alone, 4 typed (2 orders, 2 the sentence that does not belong). The build and the check fitted the paper as they were; no code was changed.

## 3. The count
- All 24 are solved.
- 20 are sure and 4 not sure, which is under a quarter.
- All 24 have two ways.

## 4. The key
The kept page marks a key for 1 question. It agrees with ours, and none differ. 23 questions have no key.

## 5. Not sure
- **2023 slot 3 q11:** we chose 1; the rival is choice 4. The author says the laws should be narrowed, not scrapped, and China scrapped its law. So he might not advise copying China in full.
- **q13:** we chose 2; the rival is choice 4. Removing pests and fencing plants could count as "environmental protection". The text, though, gives the cause as the pests being gone.
- **q14:** we chose sentence 2; the rival is sentence 5. Sentence 2 could open the paragraph as the general shift, which would leave sentence 5, a recruiter's quote on causes, as the odd one.
- **q19:** we chose 3; the rival is choice 2. Paragraph 5 plainly says Socrates anticipated the book. But the phrase "the Greek philosophers" appears in paragraph 6, where it shows a gap in the book.

## 6. The kinds
| Kind | Count |
|---|---|
| fact-stated | 6 |
| inference | 4 |
| purpose-of-part | 3 |
| summary | 2 |
| strengthen-weaken | 2 |
| order-sentences | 2 |
| place-sentence | 2 |
| odd-one-out | 2 |
| author-agrees | 1 |

No kind was added. Two fits are loose:
- **q22** is filed as strengthen-weaken. It asks what would make the reviewer's choice of a word inappropriate.
- **q16** is filed as fact-stated. It is an EXCEPT question about points the two sides share.

## 7. The lists
Before and after: 15 skills and 14 knowledge entries. Nothing was added.

Skill use in this paper, by number of questions:

| Skill | Questions |
|---|---|
| S-eliminate | 20 |
| S-locate-and-read | 12 |
| S-supported-or-not | 9 |
| S-main-point | 6 |
| S-sentence-links | 6 |
| S-untangle-stem | 5 |
| S-map-argument | 4 |
| S-judge-summary | 2 |
| S-order-sentences | 2 |
| S-odd-sentence | 2 |
| S-place-sentence | 2 |
| S-test-argument | 2 |
| S-apply-idea | 1 |
| S-word-in-context | 0 |
| S-read-tone | 0 |

## 8. Answers by choice
Of the 20 choice questions: answer 1 in 2, answer 2 in 4, answer 3 in 5, answer 4 in 9.

## 9. The order pairs
There are 2 typed orders, q06 and q20, with 3 pairs each, plus the first sentence. All fit at the first run. Rule 8 caught nothing, and nothing was mended.

## 10. The sample
| Question | Kind | Skills | Best wrong |
|---|---|---|---|
| q04 | fact-stated | S-untangle-stem, S-supported-or-not, S-eliminate, S-locate-and-read | 3, near |
| q09 | inference | S-locate-and-read, S-eliminate, S-supported-or-not | 3, near |
| q14 | odd-one-out | S-odd-sentence, S-sentence-links, S-main-point | 5, near |
| q19 | purpose-of-part | S-map-argument, S-locate-and-read, S-eliminate | 2, very near |
| q24 | purpose-of-part | S-map-argument, S-main-point, S-eliminate, S-supported-or-not | 2, near |

## 11. Checks
- **At the start:** `npm ci`, `npm run types`, `npm test` (118 pass), `check.ts`, and `--solved` for 2025-1/2/3, 2024-1/2/3 and 2023-1/2: all passed.
- **The gate:** types; 118 tests; `check.ts` ends with 0; `check-records --paper 2023-3 --solved` with the order pairs ends with 0, also re-run on `main` after the merge; `--solved` for the 8 other papers each ends with 0.
- **Blind:**
  - I solved from `question.json` and `passage.json` only.
  - I did not open any read file's key, the kept page, or `raw-keys/` or `keys/`. I made no request to any site.
  - For the layout I opened one question of 2024 slot 3, q01: its solution, css and metadata in full, and only the field names of its question file.
  - Besides that I read `study/`, the code and BANK_STATUS.md.
- **Rule 14:** passage 1 of this paper is split in the middle of a sentence, so its paragraphs 5 and 6 are one paragraph read as two. No question was tied to the wrong passage. I left the read file as it is, and our records number the paragraphs as they were read; the passage's reading takes 5 and 6 as one part. The gate passed and the merge went ahead, as the note allows.

## What I need
A person should look at the split paragraph in passage 1, and decide on the 4 not-sure questions.

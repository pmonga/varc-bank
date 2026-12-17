# Bank status

The VARC bank. One line for each note, newest last. The agent adds its line before it merges.

## Where it stands

- **17 Dec 2026, set up by the planning chat.** The fetch program, its settings and its proofs are the QA bank's, copied as they stood (15 tests pass). The 24 past papers (2017 to 2025) are in `past_papers/raw/`: the same pages the QA bank's program kept on 16 Dec, copied once, untouched (26 records: `robots.txt` read twice, and one page for each of 24 papers). Each page holds the whole paper, so nothing is fetched again. Nothing has been read out of them for VARC yet.

## What is next

1. The VARC section read out of the kept pages: each passage with its questions, and each question that stands alone (note 0001).
2. Every question solved blind, in the whole form.
3. The key, from a source the owner allows, compared.
4. The lists: kinds of question, skills, knowledge, modules.
5. Learning notes for each skill.
6. Our own passages and questions, made from the past ones.

## Notes

- **0001, 17 Dec 2026: the VARC section read out of the kept pages, no request made.** New `--kept-only` run (reads `raw/` only, sends nothing). 642 VARC questions in 24 papers, as expected: 102 passages with 438 questions, 204 questions standing alone, 111 typed, 15 with a key from the page (not official). Reader mended: paragraphs kept apart; "answer individually" blocks and directions are no longer taken as passages; no passage crosses a section's end. `scripts/pastpapers/check.ts` added, to be run by every later note: it passes.
- **0002, 17 Dec 2026: the records of a question and a passage, built empty for CAT 2025 slot 1; no solve, no request made.** `scripts/bank/build.ts` (24 question folders, 4 passage folders; a second run changes nothing and never wipes a solve), `scripts/bank/check-records.ts` (run by every later note: `--paper <year>-<slot>`, and `--solved` once a paper is solved; passes for 2025-1 without `--solved`), `scripts/bank/key.ts` (for 0003, after the solve is committed; not run). `study/skills.md` and `study/knowledge.md` started empty, as drafts. The shape is the supervisor's proposal, with a `sentences` field added for typed questions.
- **0003, 17 Dec 2026: CAT 2025 slot 1 solved blind, in the whole form (the sample); no request made.** 24 questions and 4 readings filled from `question.json` and `passage.json` only; 19 sure, 5 not sure (q01, q02, q06, q10, q17); every question has two ways. `study/`: 13 skills, 10 knowledge entries, drafts. Kinds from 0002's list, none added (the assumption question, q23, is filed under strengthen-weaken). The key was run after the solve was committed: the kept page marks no key for this paper, so nothing was compared. The check now knows the status "solved" (allowed only with a filled solve and a review entry; 4 tests). Note: paragraph 1 of each passage record is the paper's directions line, so the paper's "paragraph n" is the record's n+1.
- **0004, 17 Dec 2026: a second blind solve of CAT 2025 slot 1, and the compare by code; no request made.** The second solve (`checks/2025-slot1/second-solve.json`) was written from `question.json` and `passage.json` only and committed before the compare. `scripts/bank/compare.ts --paper <year>-<slot>` writes `checks/<paper>/compare.json`, changes no record, and runs the eight-words test of `check-records.ts` (now exported, one copy) over `checks/` (4 tests). 24 questions: 23 agree, 1 disagrees (q01, a typed order, VA; both not sure), listed for a person, not settled. Not sure: 5 in the first solve, 4 in the second, 5 in either.
- **0005, 17 Dec 2026: the direction line taken out of the passage, and our paragraph numbers mended; no request made, no answer changed.** The reader (`--kept-only`) now writes the paper's direction line into a passage read file's `direction` (string or null), known by a closed list of 5 forms (`passage_direction` in `config/pastpapers.json`), and leaves it out of `text`; leading lines on the list go together (5 passages have two). 97 of 102 passages have a direction; the 5 of 2019 slot 1 have none. `check.ts` knows the field and fails on a passage text that begins with a listed line; counts unchanged. `passage.json` and `question.json` gain `direction`; paragraphs and counts are the passage's own, so paragraph 1 is now the passage's first. For 2025 slot 1, `scripts/bank/renumber.ts` lowered 48 paragraph numbers; the 4 run parts that described the direction line were taken out; 22 mentions in our sentences mended by hand, 10 already in the passage's own numbering left. `checks/2025-slot1/` left as it is.

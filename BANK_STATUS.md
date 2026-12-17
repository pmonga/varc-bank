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

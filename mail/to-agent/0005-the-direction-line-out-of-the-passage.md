# 0005 — The direction line taken out of the passage, and paragraph numbers mended

## Where this stands

Note 0002's report: in every passage of CAT 2025 slot 1 the read file's text starts with the paper's direction line (the line that says a passage follows with its questions). So `passage.json` counts that line as paragraph 1, and in its word count, and the passage's own paragraphs are numbered from 2.

My own count over the read files: of 102 passages, 97 start with such a line (most begin "The passage below is…"; some "Read the passage carefully…", "Read the following passage…", "Comprehension:", or "A set of questions…"); 5 start with the passage itself. The questions' own `direction` field is empty for every question tied to a passage.

**Decided (the supervisor's, the owner's to overrule):** the direction line is not part of the passage. A passage's paragraphs and counts are its own; paragraph 1 is the passage's first paragraph. The direction line is kept, as found, in a field of its own. You asked for this ruling in 0002's report; this is it. Your other two asks: **yes** to the `sentences` field, and **yes** to the way the check knows the odd-one-out question.

**If note 0004 is not merged on `main` (`checks/2025-slot1/compare.json` there, and `compare.ts --paper 2025-1` ends with 0), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved`, `npx tsx scripts/bank/compare.ts --paper 2025-1`: all pass before you change anything.
2. **No request to any site.** The reader runs on the kept pages only (`--kept-only`).
3. **The reader splits it,** not the build, so every paper is right from the read files on. Where a passage block begins with the paper's direction line, the reader writes that line, as found, into the passage read file's `direction` field (a string, or `null`), and leaves it out of `text`. Know the line by the page's structure if the page marks it apart; if it does not, by a closed list of the direction's forms in `config/pastpapers.json`, as the reader already does for the directions of questions that stand alone. Never by judging what a sentence means. A passage whose first block is not on that list keeps its text whole and `direction: null`.
4. **`past_papers/read/` is written only by the program.** Run the reader; do not edit a read file by hand. `past_papers/raw/` is not touched. `scripts/pastpapers/check.ts` learns the new field and still ends with 0, with the same counts as before (642 questions, 102 passages, 438 tied, 204 alone, 111 typed, 15 with a page key), and fails if a passage's `text` begins with a line on the direction list.
5. **The records carry it.** `passage.json` gains `direction` (string or `null`); its `paragraphs`, `paragraph_count` and `word_count` are of the passage's own text. `question.json` gains `direction`: the read file's question `direction`, as found (string or `null`). The build makes both; the check compares both with the read files.
6. **The solve's paragraph numbers are mended, by code, and nothing else of the solve.** For 2025 slot 1, every paragraph number in our records (`reading.json` `run[].paragraphs`; `css.json` `rests_on.paragraphs`) is lowered by one where the passage lost its direction line. A number that pointed at the direction line itself is not dropped silently: list it, and mend it by reading the passage.
7. **Paragraph numbers in our sentences.** Find, by code, every mention of a paragraph by number in our fields of 2025 slot 1 (`solution.json`, `css.json`, `reading.json`), as "paragraph 3", "para 3", "P3" and the like. Mend each by hand to the new number. Count them. No answer, no `sure`, no `doubt`'s choice, no other word is changed. `checks/2025-slot1/` is not changed: say in the report how many paragraph mentions it holds, by the old numbering.
8. **No answer changes in this note.** `git diff` of every `solution.json` of the paper shows only paragraph numbers.
9. Do not open the site's solution, explanation or hints. A passage's text, or its direction line, is never copied into a test, the report, `BANK_STATUS.md` or a commit message. Tests use made-up text.

## The work

Branch `work/0005-direction-out`, cut from `main`.

**Proof.** Tests on made-up pages and papers, each failing before its code: (a) the reader puts a listed direction line into `direction` and leaves it out of `text`; a passage with no such line keeps its text whole and `direction: null`; (b) `check.ts` fails when a passage's `text` begins with a listed direction line; (c) the build writes `direction` in `passage.json` and `question.json`, and counts only the passage's own paragraphs and words; (d) `check-records.ts` fails when either `direction` is not the read file's; (e) the renumbering lowers `rests_on` and `run` paragraph numbers by one, and lists a number that pointed at the direction line.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0; `npx tsx scripts/bank/compare.ts --paper 2025-1` ends with 0; `BANK_STATUS.md` (one line under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commit.
2. How the reader knows the direction line: by the page's structure, or by the list (and how many forms it holds).
3. Of 102 passages: how many have a `direction` now, how many not. Paper by paper where it is not 97 and 5 as I counted, say why.
4. For 2025 slot 1: each passage's paragraph count and word count before and after.
5. Paragraph numbers lowered by code (count); numbers that pointed at the direction line (count, by question id); mentions in our sentences mended by hand (count); mentions in `checks/2025-slot1/` left as they were (count).
6. That no answer changed: the `git diff` count of changed `answer` lines (it must be 0).
7. The tests added, by name, and the count before and after.
8. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

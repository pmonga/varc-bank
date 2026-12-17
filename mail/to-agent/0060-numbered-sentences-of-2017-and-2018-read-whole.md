# 0060 — The numbered sentences of a typed question read whole, for 2017 and 2018

## Where this stands

Twenty papers are solved (2025 to 2019, all slots; 2019 had two). Four are left: 2018 slots 1 and 2, 2017 slots 1 and 2. Note 0020 warned that some of their typed questions would not read whole, and the owner's word (`from-owner.md`, 17 Dec entry 4) is: mend that first, before those papers are built.

I built all four in a scratch copy of my own. `build.ts` takes a typed question's numbered sentences from its text by `sentencesOf` in `scripts/bank/records.ts`, which knows one label only: a number, a full stop, a space. The four papers label sentences in other ways too. **9 typed questions come out wrong:**

- **5 with no sentence at all** (2018 slot 1 q04, q20, q21, q22, q27): every sentence is labelled with a number and a closing bracket.
- **4 with sentence 1 missed** (2018 slot 1 q02; 2017 slot 1 q15; 2017 slot 2 q19, q27): sentence 1 is labelled with a number and a full stop but no space; or with a number and a colon; or with a lower-case letter l and a full stop (the source's slip for 1).

`check-records.ts` catches the 4 (sentences not 1 to n in a row) but **not the 5**: a typed question with no sentence passes. Every typed question of the 20 solved papers has 4 or 5 sentences (83: 47 of 4, 36 of 5).

**The read files are not changed by this note.** The sentences are taken out at the build, not by the reader. `past_papers/` is untouched.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main` (20): all pass before you change anything.
2. **The rule for a label, closed:** a line of the question's text that begins (after any spaces) with a label, then the sentence. A label is a number of one or two digits, followed by `.`, `:` or `)`, with or without a space after it. **And one case more, by name:** a line labelled with the lower-case letter `l` followed by `.`, `:` or `)` is read as sentence 1, **only** where the question has no line labelled 1 and has a line labelled 2. Nothing else: no other letter, no guess by meaning. A line with nothing after its label is not a sentence.
3. **The check, stricter.** `check-records.ts` fails a typed question whose numbered sentences are fewer than 4, as well as one whose sentences are not 1 to n in a row. Never loosened.
4. **Tests first.** In `tests/`, made-up text only (every word made up, no line of a past paper): each label form of rule 2 read right; the `l` case read as 1 only where rule 2 allows, and not read where a line 1 exists; a typed question with fewer than 4 sentences fails the check; a gap still fails. Each new test fails before the change and passes after. Say how many.
5. **Nothing already solved moves.** For every typed question of the 20 solved papers, the sentences that the mended `sentencesOf` takes from its `question.json` text must be the same as its stored `sentences`, number for number and word for word. Prove it by a short script in your scratch folder (not committed) and give the count of questions compared and of differences: differences must be 0. **No record of a solved paper is rebuilt or changed.**
6. **The four papers, in a scratch copy only.** Build 2018-1, 2018-2, 2017-1 and 2017-2 into a scratch root of your own (`build.ts --root <scratch>`, with `past_papers/read` and `study/` copied in), then `check-records.ts --paper <p> --root <scratch>` (without `--solved`). Each must end with 0. Report, for each paper, its typed questions and the sentence count of each. **Nothing of these four papers is committed in this note**; each is built in its own solve note.
7. **The build fits otherwise.** If any other problem shows in rule 6, do not mend it here: report it by id and kind.
8. No request to any site. No answer, sure, status or key line changes anywhere. Scratch files in a folder of your own named for this note, never in `/tmp`.

## The work

Branch `work/0060-numbered-sentences`, cut from `main`. The tests, then the change in `records.ts` (and `check-records.ts` for rule 3). One line in `BANK_STATUS.md`, counts only.

**The gate.** `npm run types`; `npm test` (the count only rises); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each of the 20 solved papers; rule 5's count of differences is 0; rule 6's four checks end with 0; `git diff main --stat` shows no file under `questions/`, `passages/`, `checks/`, `past_papers/` or `study/`; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The rule as written in code, in a line of plain words.
3. The tests added: how many, each failing before.
4. Rule 5: typed questions compared, differences.
5. Rule 6: for each of the four papers, its questions, passages, tied, alone, typed; each typed question by id and its sentence count; the check's result.
6. Anything under rule 7.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

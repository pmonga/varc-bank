# 0086 — The lists, proposed: the kinds with their share by year, the skills, the knowledge, the modules

## Where this stands

**Sent again.** 0081 cannot run: 0080 had not run (`check-copy.ts` ended with 1 on the made-up test stems; mended in 0082). This is the same note under a new number. **If 0082 is not on `main`, stop and say so.**

All 24 papers are solved (642 questions) and keyed, and the differs are read again (0084, 0085). This is step 5 of the bank (the design copy, section 2): **the lists, as a proposal.** The planning chat decides them on the owner's behalf (`docs/What_the_design_says.md`, section 1, the last point); he goes through the final list. **Nothing here is locked by you** (`CLAUDE.md`).

`study/skills.md` (15 skills) and `study/knowledge.md` (14 entries) grew paper by paper. This note counts what the bank holds, by code, and writes the proposal from it. **No record changes in this note.** If the proposal renames, merges or splits a skill, a kind or a knowledge entry, it says so in the proposal; the records are mended in a later note, after the planning chat has decided.

**If 0085 is not on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **Run only the repo's own tools,** from the repo root. Scratch files in a folder of your own named for this note. No request to any site. No kept key page, no explanation, nothing of a site's solution is opened.
3. **Counted by code, not by hand.** Write `scripts/bank/lists.ts`. It reads `questions/*/*/metadata.json`, `solution.json`, `css.json` and `study/*.md`, and writes `study/counts.json`:
   - for each kind: its area; its count in each paper, each year and in all; its share of each year's VARC questions, and of all;
   - for each skill and each knowledge entry: how many questions use it in any way, and in the first way; by kind; by year;
   - for each kind: the skills its questions use, with counts;
   - any skill or knowledge id used in a record but missing from the lists, and any entry on a list that no record uses.
   It writes numbers and ids only: no text of a passage, a question or a choice. Running it twice gives the same bytes.
4. **Its proof, failing before its change:** a test in `tests/` on a small made-up bank of your own (as `tests/bank_made_up.ts` does): three or four questions in two papers, two kinds, a skill used twice. The test checks the counts, the shares and the "missing / unused" lists. No test is loosened or removed.
5. **Read before you propose,** by a rule, not by choice: for each skill, the three questions that use it whose ids come first, middle and last in sorted order; for each kind under 10 questions, all of its questions. Read the question, our records, and the passage where the question rests on one. Judge the grain: is the skill what a student does, general, and not a whole module's name? Count what you would change. Name the ids you read in the report.
6. **What the proposal weighs** (the owner's words, in the design copy, sections 1, 4 and 5):
   - **Skills:** general, "so we can make lessons and modules and a course around them"; not one question's trick; not so broad that a skill is a whole module's name. A skill used by nearly every question (for one, `S-eliminate`) or by very few: say whether it is a skill to teach, a habit, or a thing to fold into another.
   - **Knowledge** is what she must know, kept apart from skills. An entry that is the content of one passage's subject rather than of reading (for one, `K-ethics-terms`): say whether it belongs on the list, and why.
   - **Kinds:** the first list was a guess (the design copy, section 3). Small kinds (`tone` 4, `assumption` 3) and kinds with loose fits (0076 put an author's-conclusion question under `main-idea` and a word's meaning under `meaning-in-context`): keep, merge or rename, with the reason. The share by year shows what CAT asks now, and what it has stopped asking.
   - **Modules:** "a module is the complete teaching of one kind of work, or of two or three small close ones. Never a whole area." No fixed order; only what a module needs first. The course is course → sections → modules → lessons and assignments, with a check.
7. **Write the proposal in our own words,** in `study/`. Each file opens with: **"A proposal, until the planning chat decides it."**
   - `study/kinds.md`: each kind: its id, its area, a one-line description in our words, its share in all and in the last three years, and the proposal for it (keep, merge into, rename to), with the reason.
   - `study/modules.md`: each module: its id (`M-<kebab-id>`), its name, the kinds it teaches, the skills and knowledge it teaches, what it needs first (other modules, or none), and the share of the 642 questions it covers (from `counts.json`). The sections the modules sit in. **A check by code** (`lists.ts --check`, ends with 0, a test for it): every kind is taught by at least one module; every skill on the list is in at least one module; every module names at least one kind; every module and kind named exists.
   - `study/lists-proposal.md`: one page, the changes proposed to `skills.md` and `knowledge.md` (rename, merge, split, drop, add), each with its reason and the counts it rests on; and what you are unsure of. **Do not edit `skills.md` or `knowledge.md` themselves:** the records point at their ids.
8. **Our words only.** No eight words in a row of a passage, a question or a choice anywhere in `study/`. The `--solved` check runs the eight-words test over `study/`; it must pass for all 24 papers. Name a question by its id, never by its words.

## The work

Branch `work/0086-lists-proposal`, cut from `main`. One commit for `lists.ts` and its tests, one for `study/counts.json` and the three proposal files, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count only rises); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat -- questions passages checks past_papers` is empty; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The kinds: one line each with its count in all, and its share in all and in the last three years; the proposal for each (keep / merge / rename).
3. The skills and knowledge: use counts; the changes proposed, each in one line with its reason; any id missing from or unused on the lists.
4. The modules: how many, in how many sections; for each, its kinds and the share it covers. Whether `--check` ends with 0.
5. The read of rule 5: the ids read, and how many records you would change, and why (in a line each).
6. What you are unsure of, for the planning chat.
7. Each check and its result, the test count before and after. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

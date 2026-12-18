# 0148 — Briefs of CAT 2025 slot 3: the four reading sets

## Where this stands

CAT 2025 slot 1 is made and active. Slot 2's units are made; the last of them are being read blind (0146, 0147). **The owner's word of 18 Dec (entry 10): our own sets for every past unit of CAT 2025, a slot a batch, the supervisor's read the gate.** Slot 3 is next.

By the supervisor's count from the records (`check-made.ts` rule 2), slot 3 may give eight parents: the reading sets `2025-s3-p1` (q02 to q05), `2025-s3-p2` (q10 to q13), `2025-s3-p3` (q17 to q20), `2025-s3-p4` (q21 to q24); and the questions that stand alone `2025-s3-q07`, `q08`, `q09`, `q15`. Not parents now: `2025-s3-q01` and `q16` (not validated, on the list for a person), `q06` and `q14` (standing alone, not sure). **This note writes the four set briefs only.** Note 0149 writes the four standing-alone briefs. Later notes, in fresh sessions that never open a parent, make the units.

If you find the list above wrong by the code, say so in the report and write briefs only for what rule 2 allows.

**If 0145 is not on `main` (no 0145 line in `BANK_STATUS.md`), stop and say so.** Read no other line of `BANK_STATUS.md` but the ones you need for that.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Do not open `checks/made/`** (another note's blind readings may be on `main`). You need nothing there.
3. **The shape of a brief is that of the briefs in `made/briefs/`:** read `2025-s1-p4.json` and `2025-s2-p4.json` first and write the four in the same shape, `made/briefs/<parent id>.json`. Everything of note 0113's rule 2 holds:
   - **For a passage:** its kind of writing in general terms (never its subject); words and paragraphs (by code); the weight of reading; its tone in a few words; only the reasoning features its four questions rest on, one line each, said as a feature, not as content.
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text; each wrong choice's trap, in general words, with its fault (one of the seven of `K-choice-faults`).
   - **Never in a brief:** the parent's subject, any person, place, thing, image, example or number of it; any phrase of its passage, question or choices; a sentence frame; the stem's wording.
4. **From our own records only.** You read the parent's passage and question text and our own records (`passages/`, `questions/`). **You never open** a kept page of any site (`past_papers/raw/`, `past_papers/raw-keys/`), nor any explanation, nor a key page. Use our own answer and solution.
   - **Where our record's answer is not settled** (marked not sure, or its key differs from our first solve): say so in `"parent_doubt"`, and write the traps from the reading the key and our record now hold. Name such parents in the report. (By the records, `2025-s3-q10` is marked not sure.)
5. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) runs over each new brief and ends with 0. A brief that fails it is written again in other words, not nudged word by word.
6. **A trap is said as the fault a reader makes,** never by what the parent's choice says.
7. **Change nothing else.** Only the four new briefs and `BANK_STATUS.md`. No made unit, earlier brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0148-briefs-2025-s3-sets`, cut from `main`. One commit for each passage brief; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (nineteen briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the four briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each brief, by parent id: words and paragraphs; its count of features and of traps.
3. Each parent with a `parent_doubt`, and in a line why.
4. Whether the list of parents rule 2 allows and blocks in slot 3 matches the one above, by the code.
5. Any brief written again after the check failed it, and how many times.
6. That you opened nothing rule 2 or rule 4 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

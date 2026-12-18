# 0196 — Briefs of CAT 2024 slot 1: the reading sets

## Where this stands

CAT 2025's three slots are made: every parent rule 2 allows has its unit; the last five are validated and made active by 0195. **The owner's word of 18 Dec (entry 10): our own sets for every past unit of CAT 2025, then CAT 2024, a slot a batch, the supervisor's read the gate.** CAT 2024 slot 1 is next.

By the supervisor's count from the records, slot 1 may give: the reading sets `2024-s1-p1` (q05 to q08), `2024-s1-p3` (q15 to q18), `2024-s1-p4` (q20 to q23); and the questions that stand alone `2024-s1-q01`, `q02`, `q04`, `q09`, `q10`, `q19`, `q24`. Not parents now: `2024-s1-p2` (its `q13` is on the list for a person) and `q03` (the same). **This note writes the set briefs only.** A later note writes the standing-alone briefs. Later notes, in fresh sessions that never open a parent, make the units.

If you find the list above wrong by the code (`check-made.ts` rule 2), say so in the report and write briefs only for the sets rule 2 allows.

**If 0195 is not on `main` (a 0195 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md` but the ones you need for that.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Do not open `checks/made/`, `made/questions/` or `made/passages/`.** You need nothing there.
3. **The shape of a brief is that of the briefs in `made/briefs/`:** read `made/RULES.md` whole, then `2025-s3-p1.json` and `2025-s3-p4.json`, and write the briefs in the same shape, `made/briefs/<parent id>.json`. Everything of note 0113's rule 2 holds:
   - **For a passage:** its kind of writing in general terms (never its subject); words and paragraphs (by code); the weight of reading; its tone in a few words; only the reasoning features its four questions rest on, one line each, said as a feature, not as content.
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text; each wrong choice's trap, in general words, with its fault (one of the seven of `K-choice-faults`).
   - **Never in a brief:** the parent's subject, any person, place, thing, image, example or number of it; any phrase of its passage, question or choices; a sentence frame; the stem's wording.
4. **The grain, line by line** (`made/RULES.md`, note 0152; the faults mended in 0185): every field passes the test **could a maker who reads this line guess what the parent is about, or any thing, person, place, image, example or number in it?** If so, say it by its role in the argument only. `kind_of_writing`: at most 20 words, a broad area and how the text moves.
5. **The brief read whole** (`made/RULES.md`, note 0190): read each brief through, all its lines together. If together they spell out one real event, history, case or person's life, say the parts by role so loosely that many histories fit, and say in the report which brief and what you loosened.
6. **From our own records only.** You read the parent's passage and question text and our own records (`passages/`, `questions/`). **You never open** a kept page of any site (`past_papers/raw/`, `past_papers/raw-keys/`), nor any explanation, nor a key page. Use our own answer and solution.
   - **Where our record's answer is not settled** (marked not sure, or its key differs from our first solve): say so in `"parent_doubt"`, and write the traps from the reading the key and our record now hold. Name such parents in the report.
7. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) runs over each new brief and ends with 0. A brief that fails it is written again in other words, not nudged word by word.
8. **A trap is said as the fault a reader makes,** never by what the parent's choice says.
9. **Change nothing else.** Only the new briefs and `BANK_STATUS.md`. No made unit, earlier brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0196/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0196-briefs-2024-s1-sets`, cut from `main`. One commit for each passage brief; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the new briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each brief, by parent id: words and paragraphs; its count of features and of traps; `kind_of_writing` word count.
3. Each parent with a `parent_doubt`, and in a line why.
4. Whether the list of parents rule 2 allows and blocks in slot 1 matches the one above, by the code (sets and standing-alone questions both).
5. Any brief written again after the check failed it, and how many times; any line said again by rule 4 or 5, by brief and field.
6. That you opened nothing rule 2 or rule 6 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

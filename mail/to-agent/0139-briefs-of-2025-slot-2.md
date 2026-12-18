# 0139 — Briefs of CAT 2025 slot 2: four parents

## Where this stands

CAT 2025 slot 1 is made: one made unit for each past unit whose parent may be one (`check-made.ts` rule 2), all nine "validated". Slot 2 has one set made (`made-2025-s2-p1-5`, from the brief `2025-s2-p1`). **The planning chat's word of 18 Dec stands: go on, a slot a batch, your read (the supervisor's) the gate.** Nothing is `"active"` without the owner's word.

The batch is **the rest of 2025 slot 2 that may be a parent**, four parents: the reading set `2025-s2-p4` (q18 to q21) and the questions that stand alone `2025-s2-q17`, `2025-s2-q23`, `2025-s2-q24`. **This note writes their four briefs only.** A later note, in a fresh session that never opens a parent, makes the units from them.

**Not in this batch, because rule 2 of `check-made.ts` does not let them be parents now** (not validated, on the list for a person, re-solved after the key, or a standing-alone question not sure): the sets `2025-s2-p2` (its q09) and `2025-s2-p3` (its q15); the standing-alone `2025-s2-q05`, `q06`, `q07`, `q12`, `q22`. If you find this list wrong by the code, say so in the report and write briefs only for what rule 2 allows.

**If 0138 is not on `main` (no 0138 line in `BANK_STATUS.md`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The shape of a brief is that of the eleven in `made/briefs/`:** read `2025-s1-p4.json` and `2025-s1-q17.json` first and write the four in the same shape, `made/briefs/<parent id>.json`. Everything of note 0113's rule 2 holds:
   - **For a passage:** its kind of writing in general terms (never its subject); words and paragraphs (by code); the weight of reading; its tone in a few words; only the reasoning features its four questions rest on, one line each, said as a feature, not as content.
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text; each wrong choice's trap, in general words, with its fault (one of the seven of `K-choice-faults`).
   - **For a question that stands alone:** its kind; the number of sentences and their words, roughly; the joins that carry its logic, named by the work they do, never by their words; the trap of each wrong choice or order, in general words.
   - **Never in a brief:** the parent's subject, any person, place, thing, image, example or number of it; any phrase of its passage, question or choices; a sentence frame; the stem's wording.
3. **From our own records only.** You read the parent's passage and question text and our own records (`passages/`, `questions/`). **You never open** a kept page of any site (`past_papers/raw/`, `past_papers/raw-keys/`), nor any explanation, nor a key page. Use our own answer and solution.
   - **Where our record's answer is not settled** (marked not sure, or its key differs from our first solve): say so in `"parent_doubt"`, and write the traps from the reading the key and our record now hold. Name such parents in the report.
4. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) runs over each new brief and ends with 0. A brief that fails it is written again in other words, not nudged word by word.
5. **A trap is said as the fault a reader makes,** never by what the parent's choice says.
6. **Change nothing else.** Only the four new briefs and `BANK_STATUS.md`. No made unit, earlier brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
7. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0139-briefs-2025-s2`, cut from `main`. One commit for the passage brief; one for the three standing-alone briefs; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (fifteen briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the four briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each brief, by parent id: its count of features and of traps; words and paragraphs (for the passage).
3. Each parent with a `parent_doubt`, and in a line why.
4. Whether the list of parents rule 2 blocks matches the one above, by the code.
5. Any brief written again after the check failed it, and how many times.
6. That you opened nothing rule 3 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

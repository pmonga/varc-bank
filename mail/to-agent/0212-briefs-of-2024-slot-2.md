# 0212 — Briefs of CAT 2024 slot 2: its one reading set and its questions that stand alone

## Where this stands

CAT 2024 slot 1's units are made and are being read blind (0210, 0211). **The owner's word of 18 Dec (entries 10 and 12): our own sets for every past unit of CAT 2025, then CAT 2024, a slot a batch.** Slot 2 is next. It gives few parents, so its set brief and its standing-alone briefs go in this one note.

By the supervisor's count from the records, slot 2 may give:
- **The reading set** `2024-s2-p1` (q01 to q04).
- **The questions that stand alone** `2024-s2-q05`, `q15`, `q16`, `q17`, `q22`, `q23`, `q24`.
- **Not parents now:** `2024-s2-p2` (its `q08` is on the list for a person), `p3` (its `q13`, the same), `p4` (its `q18`, the same), and `q14` (the same).

If you find the list above wrong by the code (`check-made.ts` rule 2), say so in the report and write briefs only for what rule 2 allows.

**If 0197 and 0198 are not on `main` (a line for each in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md` but the ones you need for that. This note does not need 0210 or 0211, and you need nothing of theirs.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Do not open `checks/made/`, `made/questions/` or `made/passages/`.** You need nothing there.
3. **The shape of a brief is that of the briefs in `made/briefs/`:** read `made/RULES.md` whole; then `2024-s1-p1.json` for the set, and `2024-s1-q02.json`, `2024-s1-q01.json` and `2024-s1-q04.json` for the ones that stand alone. Write each in the same shape, `made/briefs/<parent id>.json`. Everything of note 0113's rule 2 holds:
   - **For a passage:** its kind of writing in general terms (never its subject); words and paragraphs (by code); the weight of reading; its tone in a few words; only the reasoning features its four questions rest on, one line each, said as a feature, not as content.
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text; each wrong choice's trap, in general words, with its fault (one of the seven of `K-choice-faults`).
   - **For a question that stands alone:** the number of sentences and their words, roughly; the joins that carry its logic, named by the work they do, never by their words; the trap of each wrong choice or order, in general words.
   - **Never in a brief:** the parent's subject, any person, place, thing, image, example or number of it; any phrase of its passage, sentences, question or choices; a sentence frame; the stem's wording.
4. **The odd one out (`q24`): the joins rule** (`made/RULES.md`, the owner's side, 18 Dec, entry 12). Its brief says, for each join, how the parent makes it: by a pointing word alone, or by sense (and which kind of sense); and gives `pointer_joins`, as `2024-s1-q04.json` does. Say also by what sense the odd sentence is found.
5. **The grain, line by line** (`made/RULES.md`, note 0152; the faults mended in 0185): every field passes the test **could a maker who reads this line guess what the parent is about, or any thing, person, place, image, example or number in it?** If so, say it by its role in the argument only. `kind_of_writing`: at most 20 words, a broad area and how the text moves.
6. **The brief read whole** (`made/RULES.md`, note 0190): read each brief through, all its lines together. If together they spell out one real event, history, case or person's life, say the parts by role so loosely that many histories fit, and say in the report which brief and what you loosened.
7. **From our own records only.** You read the parent's passage and question text and our own records (`passages/`, `questions/`). **You never open** a kept page of any site (`past_papers/raw/`, `past_papers/raw-keys/`), nor any explanation, nor a key page. Use our own answer and solution.
   - **Where our record's answer is not settled** (marked not sure, or its key differs from our first solve): say so in `"parent_doubt"`, say what made it close, and write the traps from the reading the key and our record now hold. The made unit must not be close in the same way (entry 11). Name such parents in the report.
8. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) runs over each new brief and ends with 0. A brief that fails it is written again in other words, not nudged word by word.
9. **A trap is said as the fault a reader makes,** never by what the parent's choice or sentence says.
10. **Change nothing else.** Only the eight new briefs and `BANK_STATUS.md`. No made unit, earlier brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0212/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0212-briefs-2024-s2`, cut from `main`. One commit for the set's brief; one for the seven standing-alone briefs; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the eight new briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For the set brief: words and paragraphs; its count of features and of traps; `kind_of_writing` word count.
3. For each standing-alone brief, by parent id: its kind; its count of sentences and of traps. For `q24`: its joins, by how each is made, and its `pointer_joins`.
4. Each parent with a `parent_doubt`, and in a line why.
5. Whether the list rule 2 allows and blocks in slot 2 matches the one above, by the code (set and standing-alone both).
6. Any brief written again after the check failed it, and how many times; any line said again by rule 5 or 6, by brief and field.
7. That you opened nothing rule 2 or rule 7 forbids, plainly said.
8. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

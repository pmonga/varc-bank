# 0259 — Briefs of CAT 2024 slot 3: its two reading sets and its six questions that stand alone

## Where this stands

The four live sets that stood too close to their parents are all made again and live (the last, 0258). **The order of the planning chat (entries 15 and 16): CAT 2024 next, a slot a batch.** Slots 1 and 2 have their briefs and units. Slot 3 is next. Its briefs go in this one note, as 0212 did for slot 2. This note writes briefs only; later notes make the units.

By the supervisor's count from the records, slot 3 may give:
- **The reading sets** `2024-s3-p2` (q09 to q12) and `2024-s3-p4` (q21 to q24; q22 was solved "not sure", and the key agrees).
- **The questions that stand alone** `2024-s3-q01`, `q06`, `q08`, `q18`, `q19`, `q20`.
- **Not parents now:** `2024-s3-p1` (its `q03` is on the list for a person), `p3` (its `q14`, the same), and `q07` and `q17` (the same).

If you find the list above wrong by the code (`check-made.ts` rule 2), say so in the report and write briefs only for what rule 2 allows.

**If 0258 is not on `main` (a 0258 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** You may read the last three lines of `BANK_STATUS.md` to copy its format; no other line.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Do not open `checks/made/`, `made/questions/`, `made/passages/` or `trial/`.** You need nothing there.
3. **The shape of a brief is that of the briefs in `made/briefs/`:** read `made/RULES.md` whole; then, for a set, `2024-s2-p1.json` (its shape, and its `parent_doubt`) and `2025-s3-p3.json` (the style of a brief loosened to moves, note 0252); for the ones that stand alone, `2024-s2-q05.json` (summary), `2024-s2-q16.json` (place a sentence) and `2024-s2-q24.json` (odd one out). Write each in the same shape, `made/briefs/<parent id>.json`. Everything of note 0113's rule 2 holds:
   - **For a passage:** its kind of writing in general terms (never its subject); words and paragraphs (by code); the weight of reading; its tone in a few words; only the reasoning features its four questions rest on, one line each, said as a feature, not as content.
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text; each wrong choice's trap, in general words, with its fault (one of the seven of `K-choice-faults`).
   - **For a question that stands alone:** the number of sentences and their words, roughly; the joins that carry its logic, named by the work they do, never by their words; the trap of each wrong choice or order, in general words.
   - **Never in a brief:** the parent's subject, any person, place, thing, image, example or number of it; any phrase of its passage, sentences, question or choices; a sentence frame; the stem's wording.
4. **Moves, not cast, from the first write** (`made/RULES.md`, note 0220; the planning chat, entry 13). Each part of the parent is said by the **move** it makes in the argument, never by the kind of person, body, book, field or thing that makes it. `kind_of_writing`: at most 20 words; a broad way the text moves, no kind of book and no field of learning or setting. If a brief lists a leading figure, a model and a mender, or a body and a group under it, of the parent's kind, it is too close: say each by what it does.
5. **The test, each set brief read whole:** read it through. Then write down, in your scratch folder only, three walks of life **far from the parent's own** (not its field, not its kind of setting) in which the whole run could be told, one line each. If you cannot find three, loosen again. Put the three in the report, as kinds of world only (three or four words each).
6. **The odd ones out (`q06`, `q08`): the joins rule** (`made/RULES.md`, entry 12). Each brief says, for each join, how the parent makes it: by a pointing word alone, or by sense (and which kind of sense); and gives `pointer_joins`, as `2024-s2-q24.json` does. Say also by what sense the odd sentence is found.
7. **The brief read whole** (`made/RULES.md`, note 0190): read each brief of a question that stands alone through, all its lines together. If together they spell out one real event, history, case or person's life, say the parts by role so loosely that many fit, and say in the report which brief and what you loosened.
8. **From our own records only.** You read the parent's passage and question text and our own records (`passages/`, `questions/`). **You never open** a kept page of any site (`past_papers/raw/`, `past_papers/raw-keys/`), nor any explanation, nor a key page. Use our own answer and solution.
   - **Where our record's answer is not settled** (marked not sure): in a set's brief say so in `"parent_doubt"`; in a standing-alone brief, `parent_close` as the code asks. Say what made it close, and write the traps from the reading our record holds. The made unit must not be close in the same way (entry 11). Name such parents in the report.
9. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) runs over each new brief and ends with 0. A brief that fails it is written again in other words, not nudged word by word.
10. **A trap is said as the fault a reader makes,** never by what the parent's choice or sentence says.
11. **Change nothing else.** Only the eight new briefs and `BANK_STATUS.md`. No made unit, earlier brief, past record, list, note, key, `checks/`, `trial/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0259/`, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass. No text of a parent in `BANK_STATUS.md`, a commit message or the report.

## The work

Branch `work/0259-briefs-2024-s3`, cut from `main`. One commit for the two set briefs; one for the six standing-alone briefs; then `BANK_STATUS.md` (one line, counts only).

**The proof, before the change:** `check-made.ts` counts the briefs (say how many); after, it counts eight more.

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` writes 0 files (46 active, 0 validated, 0 draft expected); `git diff main --stat` shows only the eight new briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set brief: words and paragraphs; its count of features and of traps; `kind_of_writing` word count; rule 5's three kinds of world.
3. For each standing-alone brief, by parent id: its kind; its count of sentences and of traps. For `q06` and `q08`: their joins, by how each is made, and their `pointer_joins`.
4. Each parent with a `parent_doubt` or `parent_close`, and in a line why.
5. Whether the list rule 2 allows and blocks in slot 3 matches the one above, by the code (sets and standing-alone both).
6. Any brief written again after the check failed it, and how many times; any line said again by rule 4, 5 or 7, by brief and field.
7. That you opened nothing rule 2 or rule 8 forbids, plainly said; any slip named.
8. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

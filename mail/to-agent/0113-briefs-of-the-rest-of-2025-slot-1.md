# 0113 — Briefs of the rest of CAT 2025 slot 1: seven parents

## Where this stands

Our first made sample (two reading sets and four questions that stand alone, from six parents) has been made from **briefs** (0099, 0100, 0108), answered blind, and read by the planning chat. **Its word of 18 Dec: go on, a slot a batch, one made unit for each past unit of CAT 2025, your read (the supervisor's) the gate.** Everything stays `"draft"`, then `"validated"`; nothing is `"active"` without the owner's word.

The batch is **the rest of 2025 slot 1**, seven parents: the reading sets `2025-s1-p2`, `2025-s1-p3`, `2025-s1-p4` (four questions each), and the questions that stand alone `2025-s1-q01`, `2025-s1-q10`, `2025-s1-q17`, `2025-s1-q24`. **This note writes their seven briefs only.** A later note, in a fresh session that never opens a parent, makes the units from them.

**If `made/briefs/` does not hold the six briefs of 0099, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The shape of a brief is 0099's,** rule 3, as the six in `made/briefs/` are: read two of them first (`2025-s1-p1.json` and `2025-s1-q11.json`) and write the seven in the same shape. `made/briefs/<parent id>.json`.
   - **For a passage:** its kind of writing in general terms (never its subject); words and paragraphs (by code); the weight of reading; its tone in a few words; then only the reasoning features its four questions rest on, one line each, said as a feature, not as content. Where a question names a place ("the last paragraph"), the brief may say where the feature sits; otherwise no order of paragraphs and no plan.
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text; and each wrong choice's trap, in general words, with its fault.
   - **For a question that stands alone:** its kind; the number of sentences and their words, roughly; the joins that carry its logic, named by the work they do, never by their words; the trap of each wrong choice or order, in general words.
   - **Never in a brief:** the parent's subject, any person, place, thing, image, example or number of it; any phrase of its passage, question or choices; a sentence frame; the stem's wording.
3. **From our own records only.** You read the parent's passage and question text and our own records (`passages/`, `questions/`: `question.json`, `solution.json`, `css.json`, `metadata.json`, `reading.json`). **You never open** a kept page of any site (`past_papers/raw/`, `past_papers/raw-keys/`), nor any explanation, nor a key page. The key is in our records already (`metadata.json`); use our own answer and solution.
   - **Where our record's answer is not settled** (a parent on the list for a person, `checks/for-a-person.json`, or marked not sure, or whose key differs from our first solve): say so in the brief, in a line `"parent_doubt"`, and write the traps from the reading the key and our record now hold. The maker will make a question two readers agree on; a parent's doubt is not carried into its child. Name such parents in the report.
4. **The brief check of `check-made.ts`** (0099, rule 4: no five words in a row of the parent, no name of the parent) runs over each new brief and ends with 0. A brief that fails it is written again in other words, not nudged word by word.
5. **Take care of the trap lines.** A trap is said as the fault a reader makes ("takes a part for the whole", "pairs a pointer with the nearest noun, not the one it points to"), never by what the parent's choice says.
6. **Change nothing else.** Only the seven new briefs and `BANK_STATUS.md`. No made unit, earlier brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
7. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0113-briefs-2025-s1-rest`, cut from `main`. One commit for the three passage briefs; one for the four standing-alone briefs; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (thirteen briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the seven briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each brief, by parent id: its lines, its count of features and of traps, its words and paragraphs (for a passage).
3. Each parent with a `parent_doubt`, and in a line why.
4. Any brief written again after the check failed it, and how many times.
5. That you opened nothing rule 3 forbids, plainly said.
6. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

# 0185 — The five briefs of the left-out standing-alone questions said again at the grain

## Where this stands

Note 0183 wrote the briefs of `2025-s2-q05` (place the sentence), `2025-s2-q06` (summary) and `2025-s2-q22` (odd one out); note 0184 writes those of `2025-s3-q06` (order) and `2025-s3-q14` (odd one out). The supervisor read 0183's three: their shape, steps, traps and `parent_close` are sound, but **lines in them say what things of the parent are, not only their role**, against `made/RULES.md` (the grain, note 0152). For example: in `q05`, that the product is *worn* and by *the great*, *unearthly* makers, a source that *grows yearly* in *one place*, *two measures of lightness*; in `q22`, a *change in the body*, *illnesses*, *those who treat the exposed*, a *popular label*, members and *what they are used for*; in `q06`, a *warning against a harm*, *rules harsh and sharing*, a *firm* that *paid*. A maker reading these could guess back to the parent's world. **This note says the five briefs again at the grain, before any unit is made from them.** Nothing else changes.

**If 0184 is not on `main` (no 0184 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The grain** (`made/RULES.md`, note 0152), the test for every line of the five: **could a maker who reads this line guess what the parent is about, or any thing, person, place, image, example or number in it?** If so, say it again by role in the argument only: "a thing prized", "a doubt about who made it", "a group of things", "a finding and its worth", "a later party credited", "a measure", "a background line". The model is the grain of `2025-s3-q07.json`, `2025-s3-q15.json` and `2025-s2-q17.json`: read them first.
   - `kind_of_writing`: at most 20 words, a broad area ("history", "a science", "the humanities") and how the text moves; no kind of product, field of science, body, health, game, trade or money.
   - Every field is read by the test: `kind_of_writing`, `joins`, `steps`, `right_answer`, each `trap` and `fault`, `parent_close`.
3. **Keep what the brief fixes:** the kind, sentences and words, the order and work of each join, skills and knowledge, the steps, the form, what is asked, how the right answer stands, each trap's fault, and what `parent_close` says made the parent close (its two choices or places, by role, and the mark that settles it). Only the words that name the parent's world change. A brief that already passes the test is left as it is; say which.
4. **From our own records only,** as 0183's rule 7. You may open the five parents' records in `questions/` and the briefs. **You never open** `past_papers/raw/`, `past_papers/raw-keys/`, any key page or explanation, `checks/made/`, `made/questions/`, `made/passages/` or `study/notes/`.
5. **`parent_doubt`:** add none, remove none. (0183's three have none, by its rule 7; that the earlier `2025-s1-q10` and `q17` briefs carry one is known, and not changed here.)
6. **The brief check of `check-made.ts`** ends with 0 over each brief. One that fails is written again in other words, not nudged word by word.
7. **Change nothing else.** Only the five briefs (as needed) and `BANK_STATUS.md`. Each changed brief's `note` stays as it was and no field is added, as the briefs 0152 said again (the commit and `BANK_STATUS.md` record the mend). No made unit, earlier brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0185/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run.

## The work

Branch `work/0185-briefs-at-the-grain`, cut from `main`. One commit for the briefs; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (twenty-eight briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each of the five, by parent id: changed or left; the count of lines (fields or list items) said again; the `kind_of_writing` word count after.
3. Any line you could not say at the grain without losing what the brief fixes: by brief and field, and what you did.
4. That rule 3's fixed parts are unchanged: say how you checked it (for example, by code, the counts of joins, steps and traps, and the skills, knowledge, form and parent choices of each trap, before and after).
5. That you opened nothing rule 4 forbids, plainly said.
6. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

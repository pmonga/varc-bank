# 0116 — The try of `S-word-in-context` made again, on a subject of its own

## Where this stands

Note 0112 wrote the learning note of `S-word-in-context` (`study/notes/S-word-in-context.json`), and 0114 answers it blind. The supervisor read it: the three examples and the try are sound, and the answers agree with his own. **One fault:** the try's subject (how a translator carries jokes into another language) is the subject of past items: past CAT questions on literary translation and on whether translation can be done stand in 2017 slot 1 (q28) and 2018 slot 1 (q04), and translation for screen in 2023 slot 2 (passage 3). The note's rule was "not on the subject of any past passage". So the try is made again, whole, on a new subject. The examples do not change.

**If 0114 is not on `main` (`checks/notes/S-word-in-context-blind.json`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Only the try changes:** its passage, question, choices, answer, steps and whatever of the note's pieces points to it (a mistake that points to the try points to the new try only if the new try shows that fault; else to an example that does, or to none, as 0112's rule 8 says). The idea, `know`, the three examples and the mistakes' counts and ids do not change.
3. **The new try is as 0112's rules 3, 5, 6 and 7 said:** the same five steps of the routine, in the same order; no easier than example 3, in the kind of prose CAT uses (a writer's view, an argument, some hard words); one close wrong choice, named as such in its steps, that fails on a clue a student can point to; a figurative phrase or a word whose everyday sense is the trap; 150 to 220 words; the right choice not its longest; its answer id used no more than twice across the note's four items (the check holds it).
4. **The subject is new.** Not the subject of any past passage or past question that stands alone (an order, odd one, place or summary item counts), nor of another note's passage, nor of a passage in `made/`, nor of the three examples. Before writing, choose the subject and search for it by code over `past_papers/read/`, `study/notes/` and `made/`, with at least five key words of the subject (and their plural and other forms); **in the report, list the words searched and the hits**. A hit that is only a passing word in a passage on another subject is fine: say so.
5. **Facts of the world:** as 0112's rule 6. State a fact only where you are sure of it; else cut it or say less, or set it in a made-up place or with a made-up person, borrowing no real name. No invented study, finding, figure, quotation or person presented as real. List each fact the new try states in the report.
6. **Our own writing,** written in this note. No sentence of a past passage, question or choice; nothing from any site; no published source; no eight words in a row of any passage or question of the bank or of a kept key page.
7. **The status.** The note's status becomes `"draft"` (if 0114 made it `"validated"`), and its `note` line `"0116"`. `checks/notes/S-word-in-context-blind.json` and `checks/notes/compare.json` are **not** changed here: a later note answers the note blind again.
8. **Change nothing else.** Only the note and `BANK_STATUS.md`. No record, list, key, `checks/`, `made/`, other note, code, test, config, `docs/` or `past_papers/` change. If a check stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
9. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass.

## The work

Branch `work/0116-word-in-context-try-again`, cut from `main`. One commit for the note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0; `notes-blind.ts --skill S-word-in-context` runs; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only the note and `BANK_STATUS.md`; by code, the idea, `know`, the three examples and the mistakes are the same as on `main` before (say so); merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The new try: its subject in three or four words, its word count, paragraphs, kind of stem, the word or phrase asked about, literal or figurative, the clue that settles it, whether the right choice is its longest, which is the close wrong choice and why it fails, and how sure you are. **No answer of the item.**
3. The words searched for the subject, and the hits.
4. The facts of the world the new try states, a few words each.
5. Any mistake whose pointer changed, and why.
6. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

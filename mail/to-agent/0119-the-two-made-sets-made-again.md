# 0119 — The two made reading sets made again, as `-3`

## Where this stands

0115 merged the fact lists. Five draft units hold a claim to be made again. This note does **the two reading sets**: `made-2025-s1-p1-2` (with `made-2025-s1-q02-2` to `q05-2`) and `made-2025-s2-p1-2` (with `made-2025-s2-q01-2` to `q04-2`). A later note does the three standing-alone ones (`q11-3`, `q16-2`, `q19-3`).

**The supervisor's rulings (decided, the owner's to overrule):**

- **"Made again" means a new unit with a new id, a new fact list and two new blind readings.** Because all of that is done again, the new set **may keep its subject** and any part of the old set that rests on no doubted claim. The planning chat read set 1's passage as sound and at CAT's weight; that is worth keeping. What carried a doubted claim is not said, or is said so that it claims only what you are sure of.
- **0115's three asks:** going past the guard was right (only `BANK_STATUS.md`, which the note itself asked for; the guard's words were too wide, my fault). The "kept hidden" claim as one of its own: right.
- **A wrong choice whose false claim is the very reason it is wrong** (it turns round what the passage states, and the passage says the true thing): allowed, and **not listed** as a claim, as you did for the "according to the passage" choices. The fact list holds every claim of the world a unit states as true, plus each wrong choice's claim that is false or doubtful **for another reason than the one that makes it wrong**. So the "brain stops listening" claim of `q16-2` was rightly listed only because it was doubtful; it goes with that unit.

**If `made/RULES.md` on `main` has no `"make again"` line, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The briefs `made/briefs/2025-s1-p1.json` and `made/briefs/2025-s2-p1.json`; the two `-2` sets and their fact lists; `checks/made/` (the readers' whys); `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **Each set is written again from its brief,** keeping what the brief fixes (0100, rule 3). The subject may stay (ruling above). **No claim of the world** in the passage or in any choice, right or wrong, that you are not sure is true: where the old set had a doubted claim, leave it out or say less, and make sure no question now rests on it. If a question rested on it, write that question afresh. Read set 1's fourth question again: a wrong choice there was about three times the others' length and said something odd (the planning chat); every wrong choice is plain and of like length.
4. **The answer is fixed first;** one answer two careful readers agree on, sure. Each wrong choice wrong for a reason a student can point to in the text. The right choice is the longest (by words; a tie counts) in at most one of a set's four questions. The place of the right choice is set by `made.ts` from the id; if it breaks this, change the wording, not the place.
5. **The records,** in the whole form, as the `-2` sets: `made/passages/made-2025-s1-p1-3/` and `made/passages/made-2025-s2-p1-3/`; questions `made-2025-s1-q02-3` to `q05-3`, `made-2025-s2-q01-3` to `q04-3`. `status: "draft"`; `made: "written by AI"`; family as before; note `0119`; version 1; dates. **No `facts` list yet:** a fresh session writes it in a later note.
6. **The two `-2` sets are taken out** (passages and their eight questions), in a commit of their own, before the `-3` sets are added. Git keeps them. `checks/made/` is not changed: its files are the record of the readings of `-2`.
7. **`made/RULES.md`, three lines only:**
   - the two older lines that list `done` values and what `check-made.ts` fails (0115's report, section 4) now name `"make again"` too;
   - add: a wrong choice whose false claim is the reason it is wrong, the passage saying the true thing, is allowed and not listed; any other false or doubtful claim in a choice is listed (the supervisor, note 0119, the owner's to overrule);
   - add: a unit made again gets a new id, a new fact list and two new blind readings; it may keep its subject and any part that rested on no doubted claim (the supervisor, note 0119, the owner's to overrule).
8. **`check-made.ts` ends with 0,** with the closeness check, and prints no unit to be made again among the `-3` ids. A unit that fails is written again, not nudged until it passes.
9. **Change nothing else.** Only the two `-2` sets out, the two `-3` sets in, the three lines of `made/RULES.md`, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md` or a commit message.**

## The work

Branch `work/0119-made-sets-again`, cut from `main`. One commit takes out the two `-2` sets; one commit for each `-3` set; one for `made/RULES.md`; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs and its sheet holds the eight `-3` questions; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: subject kept or new (three or four words); for each doubted claim of the `-2` list, by its number, what became of it (left out, said less, a question written afresh); its likeness by the check and its shared five-word runs; for each question, its answer's place, whether the right choice is its longest, how sure you are.
3. A count of the claims of the world you left out or said less, beyond the doubted ones.
4. `made/RULES.md`: its count of lines, and the three lines.
5. That you opened nothing rule 2 forbids, plainly said.
6. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

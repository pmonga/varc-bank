# 0120 — The three made standing-alone questions made again: `q11`, `q16`, `q19`

## Where this stands

0115 merged the fact lists. Five draft units hold a claim marked `"make again"`. 0119 makes the two reading sets again. **This note does the three standing alone:** `made-2025-s1-q11-3` (a sentence placed in a gap; 3 doubted claims), `made-2025-s1-q16-2` (choices; 2 doubted claims, both in wrong choices), `made-2025-s1-q19-3` (an order; all 4 of its claims doubted).

**The supervisor's rulings (decided, the owner's to overrule), as in 0119:** "made again" means a new unit with a new id, a new fact list and two new blind readings. A unit made again may keep its subject and any part that rests on no doubted claim. A wrong choice whose false claim is the very reason it is wrong (the text saying the true thing) is allowed and not listed.

**For these three:**

- `q19` gets a **new subject**: every claim the old unit rested on was doubted, so nothing of it is kept.
- `q11` and `q16` may keep their subject. What carried a doubted claim is not said, or is said so that it claims only what you are sure of.

**If `made/RULES.md` on `main` has no `"make again"` line, stop and say so.** If 0119 is not on `main` (no `made/passages/made-2025-s1-p1-3/`), stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The briefs `made/briefs/2025-s1-q11.json`, `2025-s1-q16.json`, `2025-s1-q19.json`; the three old units and their fact lists; `checks/made/` (the readers' whys); `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **Each is written again from its brief,** keeping what the brief fixes (0100, rule 3: kind, skills and knowledge, steps, form, features, the trap of each wrong choice). **No claim of the world** in the text or in any choice, right or wrong, that you are not sure is true; where unsure, leave it out, say less, or set it with a made-up place or person, borrowing no real name. No invented study, finding, figure, quotation or person presented as real.
4. **A new subject (`q19`, and `q11` or `q16` if you change theirs)** is far from the parent's, from the old unit's, and from every other made unit's. Search by code with at least five key words (and their other forms) over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only. A past standing-alone item's subject counts as a past subject.
5. **For the order question (`q19-4`):** as 0108, rule 4. Try **every** order that keeps the opening and the close plausible; each but one fails on a mark a student can point to (a word that points back, a turn that needs something before it, a time word, a name first given in full). The closing sentence only closes. The `wrong` list weighs at least the two nearest orders, each with the mark that rules it out.
6. **For the gap question (`q11-4`):** as 0108, rule 5. Set the sentence in **every** gap; each but one fails on a mark in the text. The sentence cannot serve as a summing-up of any later part. Its `wrong` list weighs each gap.
7. **For the choices question (`q16-3`):** each wrong choice is plain, of like length to the others, and wrong for a reason a student can point to in the text. Neither of the two doubted wrong-choice claims of `q16-2` comes back in any form.
8. **The answer is fixed first;** one answer two careful readers agree on, sure. The right choice's place is set by `made.ts` from the id; if that breaks a rule, change the wording, not the place. The right choice is the longest (by words; a tie counts) in at most one of the standing-alone questions with choices (`q11-4`, `q16-3`, `q18-2` together).
9. **The records,** in the whole form, as the old units: ids `made-2025-s1-q11-4`, `made-2025-s1-q16-3`, `made-2025-s1-q19-4`. `status: "draft"`; `made: "written by AI"`; `source: "our own writing"`; family = the parent's id; note `0120`; version 1; dates. The order question's `solution.json` holds the whole right order beside the answer. **No `facts` list yet:** a fresh session writes it in a later note.
10. **The three old units are taken out** in a commit of their own, before the new ones are added. Git keeps them. `checks/made/` is not changed.
11. **`check-made.ts` ends with 0,** with the closeness check, and prints none of the three new ids to be made again. A unit that fails is written again, not nudged until it passes.
12. **Change nothing else.** Only the three old units out, the three new in, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
13. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md` or a commit message:** blind sessions read both.

## The work

Branch `work/0120-standalones-again`, cut from `main`. One commit takes out the three old units; one commit for each new unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs and its sheet holds the three new ids (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 12's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each new unit: subject kept or new (three or four words); for each doubted claim of the old unit, by its number, what became of it; its likeness by the check and its shared five-word runs; how sure you are.
3. For `q19-4`: how many orders you tried, and for each order other than the answer, the kind of mark that rules it out (one line each, no sentence quoted).
4. For `q11-4`: for each gap other than the answer, the kind of mark that rules it out (one line each).
5. For `q11-4` and `q16-3`: the answer's place, and whether the right choice is its longest; the count, over the three standing-alone questions with choices, where the right choice is the longest.
6. The words searched for each new subject, and the hits by count.
7. That you opened nothing rule 2 forbids, plainly said.
8. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

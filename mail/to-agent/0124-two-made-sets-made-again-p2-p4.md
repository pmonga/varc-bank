# 0124 — Two made reading sets made again, as `-2`: passage 2 and passage 4 of 2025 slot 1

## Where this stands

0121 wrote the fact lists of the eight new units. Two reading sets hold a claim marked `"make again"`, each in **one wrong choice** only:

- `made-2025-s1-p2-1`: a wrong choice of `made-2025-s1-q08-1` (a claim marked not sure).
- `made-2025-s1-p4-1`: choice 2 of `made-2025-s1-q22-1` (a claim marked false).

0122 and 0123 answer the whole sheet blind; that does not change what this note does. **This note makes these two sets again** as `made-2025-s1-p2-2` (questions `made-2025-s1-q06-2` to `q09-2`) and `made-2025-s1-p4-2` (questions `made-2025-s1-q20-2` to `q23-2`).

**If 0123 is not on `main` (no 0123 line in `BANK_STATUS.md`, and no `checks/made/blind-6.json` by `git ls-tree main checks/made/`), stop and say so.** If `made/RULES.md` on `main` has no `"make again"` line, stop and say so.

**The supervisor's rulings (decided, the owner's to overrule):**

- As `made/RULES.md` says (note 0119): a unit made again gets a new id, a new fact list and two new blind readings; it **may keep its subject and any part that rests on no doubted claim.** Here nothing else in either set was doubted, and the blind readings so far agree with every answer of both sets. So **the two passages may be kept as they are, word for word,** and each question other than the one named is kept, unless rule 4 below asks for a change.
- **0121's question on choice 4 of `q22-1`** (a supposed survey that finds the largest flares spread evenly over the years, when in fact they follow the sun's cycle of about eleven years): a wrong choice that supposes a finding **against a known fact of the world** is not kept, even if it names no real event and the passage gives no ground for it. A student could leave believing it. So in `q22-2` **neither the old choice 2 nor the old choice 4 comes back in any form.** A wrong choice may still turn round what the passage itself states (allowed and not listed, note 0119).

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The briefs `made/briefs/2025-s1-p2.json` and `made/briefs/2025-s1-p4.json`; the two `-1` sets, their fact lists and their questions; `checks/made/` (the readers' whys); `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **The two named questions are written afresh** from their brief (0100, rule 3: kind, skills and knowledge, steps, form, the trap of each wrong choice). In `q08-2`, the wrong choice that carried the doubted claim is replaced by one whose fault a student can point to in the passage and that states no claim of the world you are not sure is true. In `q22-2`, the old choices 2 and 4 are both replaced (ruling above).
4. **Every wrong choice of both sets, read again** against the ruling above and note 0119's: any other wrong choice that states or supposes something false or doubtful of the real world, for another reason than the one that makes it wrong, is replaced too. Say how many you found, by id and choice.
5. **The answer is fixed first;** one answer two careful readers agree on, sure. Each wrong choice plain, of like length to the others, and wrong for a reason a student can point to in the text. The right choice's place is set by `made.ts` from the id; it may move with the new ids. The right choice is the longest (by words; a tie counts) in at most one of a set's four questions; if a place breaks this, change the wording, not the place.
6. **The records,** in the whole form, as the `-1` sets: `made/passages/made-2025-s1-p2-2/`, `made/passages/made-2025-s1-p4-2/`, and their eight questions. `status: "draft"`; `made: "written by AI"`; `source: "our own writing"`; family as before; note `0124`; version 1; dates. **No `facts` list yet:** a fresh session writes it in a later note. Each question's solution and `wrong` list are written for its new choices, in full.
7. **The two `-1` sets are taken out** (passages and their eight questions), in a commit of their own, before the `-2` sets are added. Git keeps them. `checks/made/` is not changed.
8. **`check-made.ts` ends with 0,** with the closeness check, and prints no `-2` id of these sets to be made again. A unit that fails is written again, not nudged until it passes.
9. **Change nothing else.** Only the two `-1` sets out, the two `-2` sets in, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md` or a commit message:** blind sessions read both.

## The work

Branch `work/0124-p2-p4-again`, cut from `main`. One commit takes out the two `-1` sets; one commit for each `-2` set; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs and its sheet holds the eight `-2` questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: passage kept word for word, or changed (and why, in a line); for each question, kept or written afresh, and each choice replaced, by its number.
3. Rule 4: how many other wrong choices you found and replaced, by id and choice; or none.
4. For each question: its answer's place, whether the right choice is its longest, how sure you are.
5. That you opened nothing rule 2 forbids, plainly said.
6. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

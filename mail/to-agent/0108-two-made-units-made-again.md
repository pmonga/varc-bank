# 0108 — Two made units made again: `q19` and `q11`, as `-3`

## Where this stands

0100 made the six again from the briefs (ids `-2`). Two blind sessions answered them (0104, 0105); `checks/made/readers.json` sets the readings side by side. Ten of twelve stand: all three agree and both blind readers were sure. **Two do not:**

- **`made-2025-s1-q19-2`** (order): both blind readers gave another order, sure, and the supervisor read the same. Two orders can be defended. Its `wrong` list does not weigh that order.
- **`made-2025-s1-q11-2`** (a sentence placed in a gap): all agree on the answer, but one blind reader was not sure: the sentence could also sit in a later gap, as a summing-up.

**Decided by the supervisor, the owner's to overrule:** both are made again. A made question must have one answer two careful readers agree on, sure; a second defensible order, or a second gap a reader can argue for, is a fault in the making, not in the reader.

**If 0105 is not on `main` (`checks/made/readers.json`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything.
2. **What you may open.** `made/briefs/2025-s1-q19.json` and `made/briefs/2025-s1-q11.json`; the two `-2` units and `checks/made/` (the readers' whys and doubts tell you where each fault is); `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. As in 0100, rule 4.
3. **Each is written again from its brief, on a new subject,** not the `-2` unit mended word by word. What the brief fixes is kept (0100, rule 3: kind, skills and knowledge, steps, form, features, the trap of each wrong choice). The subject is far from the parent's and from the `-2` unit's; search by code for your own key words in `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only.
4. **For the order question (`q19-3`).** Before you write the records, try **every** order of the four sentences that keeps the opening and the close plausible, and write down why each but one fails. Each failing order must fail on a mark a student can point to in the text: a word that points back ("this", "such", "the same"), a turn ("yet", "but") that needs something just before it to turn against, a time word, a name first given in full. **The sentence that closes must only close:** nothing in it may also serve to open or to turn. **The `wrong` list of its `solution.json` weighs each order a careful reader could give** (at least the two nearest), each with the mark that rules it out.
5. **For the gap question (`q11-3`).** Before you write the records, set the sentence in **every** gap, and write down why each but one fails, again on a mark in the text (what the sentence points back to, what the next sentence needs from it). **The sentence must not be able to serve as a summing-up of any later part**, which is the fault the blind reader found. Its `wrong` list weighs each gap.
6. **Rules 5, 6, 7 and 8 of 0100 hold as written:** no invented study, finding, figure, quotation or person presented as real; the answer fixed first; the right choice's place set by `made.ts` from the id; the right choice the longest in at most one of the standing-alone questions with choices (`q11-3`, `q16-2`, `q18-2` together); the whole form; `status: "draft"`; `made: "written by AI"`; `source: "our own writing"`; family = the parent's id; note `0108`; version 1; dates. **Ids end in `-3`.** The typed question's `solution.json` holds the whole right order beside the answer.
7. **The two `-2` units are taken out**, in a commit of their own, before the `-3` units are added (as 0099 did for 0095's). Git keeps them. **`checks/made/` is not changed:** its files are the record of the readings of `-2`.
8. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails it is written again, not nudged until it passes.
9. **Change nothing else.** No other made unit, brief, past record, list, note, key, `past_papers/`, `checks/` or config change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **No answer of a made question in `BANK_STATUS.md` or a commit message:** blind sessions read both.

## The work

Branch `work/0108-made-again-3`, cut from `main`. One commit takes out the two `-2` units; one commit for each `-3` unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` prints its sheet with 12 items and ends with 0 (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the two `-2` folders gone, the two `-3` folders, and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each `-3` unit: its subject in three or four words, and its field; its likeness by the check and its shared five-word runs; how sure you are.
3. **For `q19-3`:** how many orders you tried, and for each order other than the answer, the kind of mark that rules it out (one line each, no sentence of the unit quoted).
4. **For `q11-3`:** for each gap other than the answer, the kind of mark that rules it out (one line each).
5. For `q11-3`: its answer's place, and whether the right choice is its longest; the count of the standing-alone questions with choices where the right choice is the longest.
6. What you searched to see the subjects are new.
7. That you opened nothing rule 2 forbids, plainly said.
8. The tests, before and after. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

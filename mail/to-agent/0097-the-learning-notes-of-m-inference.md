# 0097 — The learning notes of `M-inference`: two notes

## Where this stands

The notes are written a module at a time. `M-stated-detail` is done (0092), answered blind (0093) and merged through 0096. Next is `M-inference` (`study/modules.md`). Its skills: `S-supported-or-not`, `S-apply-idea`, `S-untangle-stem`. `S-untangle-stem` has its note already. So this note writes **two notes, new:** `S-supported-or-not` and `S-apply-idea`. 0094 read the uses of `S-apply-idea` against its line and moved 14; the counts below are after it.

A later note answers every item blind. **Here both notes are `"draft"`.**

**If `checks/notes/compare.json` and `checks/apply-idea-read.json` are not both on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **The shape is 0092's**, with the planning chat's four changes of 18 Dec (last example at CAT's grade with one close wrong choice named as such; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose). Each note says `"status": "draft"`, its skill, `"note": "0097"`, and the same `shape` line as 0092's notes. `check-notes.ts` as it stands holds all of this; it is not changed here.
3. **Each skill has its own routine,** the same steps in the same order in every example and in the try of its note:
   - `S-supported-or-not`: for each choice, find the line of the passage that bears on it; say whether the passage says it, supports it, or overstates, twists or never says it; keep only what the text carries. Its items hold both kinds of stem: "can be inferred" and "the author would agree". At least one item has a choice that is true in the world but not supported by the passage.
   - `S-apply-idea`: first name the passage's idea in one line of her own, before reading a choice; then test each case against that line. Its items hold at least one new case like the idea, one asking for the idea's opposite, and one analogy (a pattern carried to another field). The case in the right choice is **not** named in the passage (this is the line 0094 read by: if the case is in the passage, it is another skill).
4. **Know:** each note's `know` holds the knowledge its skill rests on (`study/skills.md`), each with a line or two in our words of what she needs from it here.
5. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. The answers are ones two careful readers agree on: a wrong choice is wrong for a reason a student can see in the passage, not by a fine shade. Where you are not sure of an item, write another. **Inference is where readers part most: be stricter here than in 0092.** A right choice must follow from the passage without a step the passage does not give.
6. **The passages are our own writing,** written in this note. 120 to 220 words. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the twelve subjects of the three notes now in `study/notes/`, nor each other's: each passage its own subject). No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank, or of a kept key page. **And no invented study, finding, figure, quotation or person presented as real** (added by the supervisor before this note started; decided, the owner's to overrule): a passage may argue a view in the writer's own voice, state what is well and widely known (only where you are sure of it), or set a case plainly as a supposition.
7. **The answers' places are spread:** in a note's examples and try together, no choice id is the answer more than twice (the check holds it).
8. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start:
   - `S-supported-or-not`: the questions whose first way uses it, sorted by id, every 10th from the 1st.
   - `S-apply-idea`: the questions whose first way uses it, sorted by id, every 3rd from the 1st.
   - Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
9. **Change nothing else.** Only the two new notes and `BANK_STATUS.md`. No record, list, key, `checks/`, code, test, config or `past_papers/` change. If a check of the code stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.

## The work

Branch `work/0097-notes-inference`, cut from `main`. One commit for each note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all five notes; `notes-blind.ts --skill <id>` runs for each of the two; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only the two notes and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each note: the pieces; for each example and the try, its subject in three or four words, its word count, its kind of stem, whether the right choice is its longest, and how sure you are; which is the close wrong choice of the last example. **No answer of any item.**
3. The usual mistakes of each note: the ids read, and each mistake in one line with its count and fault.
4. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

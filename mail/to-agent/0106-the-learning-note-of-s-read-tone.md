# 0106 — The learning note of `S-read-tone`: one note

## Where this stands

The notes are written a module at a time. `M-stated-detail`, `M-inference` and `M-main-idea` are written and validated (0092 to 0102). Next is `M-purpose-and-tone` (`study/modules.md`). Its skills: `S-map-argument` (its note is written and validated, 0101 and 0102; it is not changed here) and `S-read-tone`, which has no note. So this note writes **one note, new: `S-read-tone`.**

A later note answers every item blind. **Here the note is `"draft"`.**

**If `study/notes/S-main-point.json` and `study/notes/S-map-argument.json` are not both on `main` with `"status": "validated"`, stop and say so.** (0104 and 0105, on the made units, may or may not be merged; either way is fine.)

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The shape is 0101's**, with the planning chat's four changes of 18 Dec (last example at CAT's grade with one close wrong choice named as such; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose). The note says `"status": "draft"`, its skill, `"note": "0106"`, and a `shape` line written as 0101's are. `check-notes.ts` as it stands holds all of this; it is not changed here.
3. **The routine,** the same steps in the same order in every example and in the try:
   1. Find what the stem asks the attitude **towards**: the whole subject, one view, one person, or one claim. (A tone question often asks about one target while the passage feels another way about something else.)
   2. Mark the loaded words, images and turns that the writer aims at that target, and say for each whether it leans for, against, or mixed; say if one is meant the other way round (irony).
   3. Say the stance in a few words of her own, with its strength (mild, firm, strong), before reading a choice.
   4. Test each choice for its direction (for or against), its strength (too strong, too weak), and its target (the writer's feeling about something else).
   5. Take the choice that fits all three.
   - The items hold at least one "the author's attitude towards X is best described as" stem, one "the tone of the passage is" stem, and one where the right reading turns on irony or on a word meant the other way round. At least one item has a wrong choice that is right in direction but too strong, and one that names the writer's feeling about another target in the passage.
4. **Know:** the note's `know` holds the knowledge the skill rests on (`study/skills.md`: `K-tone-words`, `K-context-clues`), each with a line or two in our words of what she needs from it here. A tone choice is often a pair of words ("guarded admiration", "amused scepticism"): say in `know` that both words must fit.
5. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. **A tone question parts readers when two choices differ only by a shade.** So each wrong choice must fail on direction, strength or target in a way a student can point to in the passage (a word, an image, a turn). Where you are not sure of an item, write another. Two choices that are near in meaning ("critical" and "disapproving") are never both on one item unless one fails plainly on strength or target.
6. **The passages are our own writing,** written in this note. 150 to 260 words, one paragraph or more. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the subjects of the seven notes now in `study/notes/`, nor the subjects of the passages in `made/`, nor each other's: each passage its own subject). No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank, or of a kept key page. **No invented study, finding, figure, quotation or person presented as real:** a passage may argue a view in the writer's own voice, state what is well and widely known (only where you are sure of it), or set a case plainly as a supposition. A passage with a clear tone needs a writer with a view: write in the writer's own voice.
7. **The answers' places are spread:** in the note's examples and try together, no choice id is the answer more than twice (the check holds it).
8. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start: **every question whose first way uses `S-read-tone`, all of them** (12 on `main` now, by `study/counts.json`; if the count differs, read them all and say the count). Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
9. **Change nothing else.** Only the one new note and `BANK_STATUS.md`. No record, list, key, `checks/`, `made/`, other note, code, test, config, `docs/` or `past_papers/` change. If a check of the code stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass. If a run fails and a rerun passes, say which test failed and give its error line in the report (no text of a passage).

## The work

Branch `work/0106-note-read-tone`, cut from `main`. One commit for the note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all eight notes; `notes-blind.ts --skill S-read-tone` runs; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only the note and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The note's pieces; for each example and the try: its subject in three or four words, its word count, its paragraphs, its kind of stem, the target the stem asks about, whether the right choice is its longest, and how sure you are; which is the close wrong choice of the last example, and on which of direction, strength or target it fails. **No answer of any item.**
3. The usual mistakes: the ids read (and their count), and each mistake in one line with its count and fault.
4. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

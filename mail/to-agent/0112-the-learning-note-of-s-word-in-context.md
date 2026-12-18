# 0112 — The learning note of `S-word-in-context`: one note

## Where this stands

The notes are written a module at a time. `M-stated-detail`, `M-inference`, `M-main-idea` and `M-purpose-and-tone` are written and validated (0092 to 0107: eight notes). Seven skills have no note yet. Next is `M-meaning-in-context` (`study/modules.md`), with one skill: **`S-word-in-context`.** So this note writes **one note, new.**

A later note answers every item blind. **Here the note is `"draft"`.**

**If `study/notes/S-read-tone.json` is not on `main` with `"status": "validated"`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The shape is 0101's and 0106's**, with the planning chat's four changes of 18 Dec (the last example at CAT's grade with one close wrong choice named as such; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose). The note says `"status": "draft"`, its skill, `"note": "0112"`, and a `shape` line written as 0106's is. `check-notes.ts` as it stands holds all of this; it is not changed here.
3. **The routine,** the same steps in the same order in every example and in the try:
   1. Find the word or phrase, and read its whole sentence, the one before and the one after.
   2. Cover it, and say in her own words what must stand there for the lines to say what they say, before reading a choice.
   3. Name the clue that tells her: a contrast, a restatement, an example, a cause, or the tone of the lines. Say whether the use is literal or figurative.
   4. Put each choice in the word's place and read the lines again. Strike the common dictionary sense that does not fit here, a sense the word has elsewhere in the passage, and a literal reading of a figurative use.
   5. Take the choice that keeps the lines saying what they say.
   - The items hold at least one where the word's everyday sense is the trap and the lines want an older or less common sense; one where the phrase is figurative; and one with a "most nearly means, as used in the passage" stem. At least one item has a wrong choice that fits the sentence alone but not the paragraph.
4. **Know:** the note's `know` holds the knowledge the skill rests on (`study/skills.md`: `K-context-clues`, `K-academic-vocabulary`, `K-figurative-language`), each with a line or two in our words of what she needs from it here.
5. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. **Each wrong choice must fail for a reason a student can point to in the lines** (a clue word, a contrast, the tone). Two choices that are near in meaning are never both on one item unless one fails plainly on a clue. Where you are not sure of an item, write another.
6. **The passages are our own writing,** written in this note. **150 to 220 words** (the check's cap), one paragraph or more. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the eight notes now in `study/notes/`), nor of a passage in `made/`, nor each other's. No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank, or of a kept key page. **No invented study, finding, figure, quotation or person presented as real.** And, new from the planning chat (18 Dec, the design copy v1.03): **what a passage says of the real world must be true.** State a fact only where you are sure of it; where you are not, cut it or say less. Or set the case plainly in a made-up place or with a made-up person, borrowing no real name. In the report, list by item any fact of the world a passage states (a few words each), so the supervisor can check it.
7. **The answers' places are spread:** in the note's examples and try together, no choice id is the answer more than twice (the check holds it).
8. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start: **every question whose first way uses `S-word-in-context`, all of them** (43 on `main` now, by the supervisor's count; if yours differs, read them all and say the count). Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
9. **Change nothing else.** Only the one new note and `BANK_STATUS.md`. No record, list, key, `checks/`, `made/`, other note, code, test, config, `docs/` or `past_papers/` change. If a check of the code stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass. If a run fails and a rerun passes, say which test failed and give its error line in the report (no text of a passage).

## The work

Branch `work/0112-note-word-in-context`, cut from `main`. One commit for the note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all nine notes; `notes-blind.ts --skill S-word-in-context` runs; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only the note and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The note's pieces; for each example and the try: its subject in three or four words, its word count, its paragraphs, its kind of stem, the word or phrase asked about, literal or figurative, the clue that settles it, whether the right choice is its longest, and how sure you are; which is the close wrong choice of the last example, and why it fails. **No answer of any item.**
3. The facts of the world each passage states, by item, a few words each.
4. The usual mistakes: the ids read (and their count), and each mistake in one line with its count and fault.
5. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

# 0101 — The learning notes of `M-main-idea`: two notes

## Where this stands

The notes are written a module at a time. `M-stated-detail` is done and validated (0092, 0093). `M-inference` is written (0097) and is being answered blind (0098). Next is `M-main-idea` (`study/modules.md`). Its skills: `S-main-point`, `S-map-argument`. Neither has a note. So this note writes **two notes, new:** `S-main-point` and `S-map-argument`. (`S-map-argument` is also a skill of `M-purpose-and-tone`; its one note is written here.)

A later note answers every item blind. **Here both notes are `"draft"`.**

**If `study/notes/S-supported-or-not.json` and `study/notes/S-apply-idea.json` are not both on `main`, stop and say so.** (0098 and 0099 may or may not be merged; either way is fine.)

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **The shape is 0092's and 0097's**, with the planning chat's four changes of 18 Dec (last example at CAT's grade with one close wrong choice named as such; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose). Each note says `"status": "draft"`, its skill, `"note": "0101"`, and the same `shape` line as the notes now in `study/notes/`. `check-notes.ts` as it stands holds all of this; it is not changed here.
3. **Each skill has its own routine,** the same steps in the same order in every example and in the try of its note:
   - `S-main-point`: first say in one line of her own what each paragraph does (a few words each); then say in one line what the whole builds to, before reading a choice; then test each choice for three faults: it is only one part of the text, it adds a claim the text does not make, or it twists the text's point. Its items hold at least one "central idea / main point" stem and one "best title or one-line gist" stem. At least one item has a wrong choice that is true of one paragraph only, and one has a wrong choice that goes past the text.
   - `S-map-argument`: first name the role of each part (claim, example or evidence, objection, concession, answer, conclusion), using the signal words that mark the moves; then answer from that map. Its items hold at least one "what does paragraph N do in the passage" stem, one "which best describes how the passage is built" stem, and one where the right reading turns on a signal word (a "but", "yet", "so", "in short" or the like) a careless reader skips.
4. **Know:** each note's `know` holds the knowledge its skill rests on (`study/skills.md`: `K-paragraph-roles`, `K-signal-words`), each with a line or two in our words of what she needs from it here.
5. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. The answers are ones two careful readers agree on: a wrong choice is wrong for a reason a student can see in the passage, not by a fine shade. Where you are not sure of an item, write another. **A main-point question parts readers when two choices both cover the text; write each wrong choice so that its fault (one part only, too wide, adds, twists) can be pointed to in the passage.**
6. **The passages are our own writing,** written in this note. 150 to 260 words, more than one paragraph where the item needs a map. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the twenty subjects of the five notes now in `study/notes/`, nor the subjects of the passages in `made/`, nor each other's: each passage its own subject). No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank, or of a kept key page. **No invented study, finding, figure, quotation or person presented as real:** a passage may argue a view in the writer's own voice, state what is well and widely known (only where you are sure of it), or set a case plainly as a supposition.
7. **The answers' places are spread:** in a note's examples and try together, no choice id is the answer more than twice (the check holds it).
8. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start:
   - `S-main-point`: the questions whose first way uses it, sorted by id, every 10th from the 1st.
   - `S-map-argument`: the questions whose first way uses it, sorted by id, every 8th from the 1st.
   - Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
9. **Change nothing else.** Only the two new notes and `BANK_STATUS.md`. No record, list, key, `checks/`, `made/`, code, test, config or `past_papers/` change. If a check of the code stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **A test run that fails is read before anything is pushed.** Run `npm test` so that a failing test prints its name, and push `main` only after a run you have seen pass whole. If a run fails and a rerun passes, say which test failed and paste its error line in the report (no text of a passage). (0096 pushed before it saw one failing run, and could not say which test it was.)

## The work

Branch `work/0101-notes-main-idea`, cut from `main`. One commit for each note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all seven notes; `notes-blind.ts --skill <id>` runs for each of the two; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only the two notes and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each note: the pieces; for each example and the try, its subject in three or four words, its word count, its paragraphs, its kind of stem, whether the right choice is its longest, and how sure you are; which is the close wrong choice of the last example. **No answer of any item.**
3. The usual mistakes of each note: the ids read, and each mistake in one line with its count and fault.
4. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

# 0160 — The learning note of `S-judge-summary`: one note

## Where this stands

Ten learning notes are written and validated (`study/notes/`, the last `S-test-argument`, notes 0153 and 0154). The owner's word of 18 Dec (entry 10) is to write the notes for the skills that have none, beside our own sets. Five skills have none. Next is `M-summary` (`study/modules.md`): its skills are `S-judge-summary` and `S-main-point`, and `S-main-point` has its note. So this note writes **one note, new: `S-judge-summary`.**

A later note answers every item blind. **Here the note is `"draft"`.**

**If `study/notes/S-test-argument.json` is not on `main` with `"status": "validated"`, or `study/notes/S-judge-summary.json` already exists, stop and say so.** (This note may run before or after 0155 to 0159; it touches none of their files.)

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The shape is 0153's** (`study/notes/S-test-argument.json`): the shape of 0089 with the planning chat's four changes (the last example at CAT's grade with one close wrong choice named as such; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose), and the seventh fault, "too weak", where it fits. The note says `"status": "draft"`, its skill, `"note": "0160"`, and a `shape` line written as 0153's is, with this note's routine and where each kind of item sits. `check-notes.ts` as it stands holds all of this; it is not changed here.
3. **What sets this note apart from `S-main-point`'s.** That note reads a passage of three paragraphs for its central idea or a title. This one is the CAT summary question: **one paragraph** (two at most), and four choices that each sound like a summary of it, close to one another. The skill is to test each against the whole paragraph, part by part: what it keeps, what it drops, what it adds, what it turns, and how far it goes. Do not repeat that note's examples or its routine word for word.
4. **The routine,** the same steps in the same order in every example and in the try:
   1. Read the stem: it asks for the summary that best holds the paragraph (or its essence).
   2. Mark the paragraph's parts in a few words each: the claim, what supports it, and any turn (a but, a however, a qualifier such as "often" or "in part").
   3. Say in one line of her own what the paragraph comes to, with its turn and its qualifier, before reading a choice.
   4. Test each choice against that line, part by part: does it keep the point and the turn; does it drop a part (a part taken for the whole); add a claim the paragraph does not make (outside the text); turn a relation round, a cause or a contrast (twist or reversal); or go further or less far than the paragraph (too strong, too weak).
   5. Take the choice that keeps every part, adds nothing, and goes as far as the paragraph and no further.
   - Across the items: at least one wrong choice that keeps only one side of a turn; at least one that adds a claim; at least one that twists a relation; and at least one that drops or hardens the qualifier (too strong or too weak). The last example's close wrong choice keeps every part but goes one step too far or not far enough, and its line says so.
5. **Know:** the note's `know` holds the knowledge the skill rests on (`study/skills.md`: `K-summary-tests`, `K-choice-faults`), each with a line or two in our words of what she needs from it here.
6. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. **Each wrong choice must fail for a reason a student can point to in the lines** (the part it drops, the claim it adds, the relation it turns, how far it goes). Two choices that fail by the same fault on the same part are never both on one item. Where you are not sure of an item, write another.
7. **The passages are our own writing,** written in this note. **120 to 220 words** (the check's bounds), one paragraph (two at most), each with a point, its support and a turn. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the ten notes now in `study/notes/`), nor of a passage in `made/`, nor each other's. No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank, or of a kept key page. **No invented study, finding, figure, quotation or person presented as real. What a passage says of the real world must be true:** state a fact only where you are sure of it; where you are not, cut it or say less. Or set the case plainly in a made-up place or with a made-up person, borrowing no real name. In the report, list by item any fact of the world a passage states (a few words each), so the supervisor can check it.
8. **The answers' places are spread:** in the note's examples and try together, no choice id is the answer more than twice (the check holds it).
9. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start: **every question whose first way uses `S-judge-summary`, all of them** (69 on `main` now, by the supervisor's count; if yours differs, read them all and say the count). Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
10. **Change nothing else.** Only the one new note and `BANK_STATUS.md`. No record, list, key, `checks/`, `made/`, other note, code, test, config, `docs/` or `past_papers/` change. If a check of the code stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note (`scratch-0160/`), never in `/tmp`. Run `tsx` from the repo root.
11. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass. If a run fails and a rerun passes, say which test failed and give its error line in the report (no text of a passage).

## The work

Branch `work/0160-note-judge-summary`, cut from `main`. One commit for the note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all eleven notes; `npx tsx scripts/bank/notes-blind.ts --skill S-judge-summary` runs; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only the note and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The note's pieces; for each example and the try: its subject in three or four words, its word count, its paragraphs, its turn and qualifier in a few words of your own, whether the right choice is its longest, and how sure you are; which is the close wrong choice of the last example, and why it fails. **No answer of any item.**
3. The facts of the world each passage states, by item, a few words each.
4. The usual mistakes: the ids read (and their count), and each mistake in one line with its count and fault.
5. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

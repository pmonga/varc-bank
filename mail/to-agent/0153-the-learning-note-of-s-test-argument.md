# 0153 — The learning note of `S-test-argument`: one note

## Where this stands

Nine learning notes are written and validated (`study/notes/`, the last `S-word-in-context`, notes 0112 to 0116). The owner's word of 18 Dec (entry 10) is to write the notes for the skills that have none, beside our own sets. Six skills have none. Next is `M-argument` (`study/modules.md`): its skills are `S-test-argument` and `S-untangle-stem`, and `S-untangle-stem` has its note. So this note writes **one note, new: `S-test-argument`.**

A later note answers every item blind. **Here the note is `"draft"`.**

**If `study/notes/S-word-in-context.json` is not on `main` with `"status": "validated"`, or `study/notes/S-test-argument.json` already exists, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The shape is 0112's** (`study/notes/S-word-in-context.json`): the shape of 0089 with the planning chat's four changes (the last example at CAT's grade with one close wrong choice named as such; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose), and the seventh fault, "too weak" (the planning chat, 18 Dec, entry 8), where it fits. The note says `"status": "draft"`, its skill, `"note": "0153"`, and a `shape` line written as 0112's is, with this note's routine and where each kind of item sits. `check-notes.ts` as it stands holds all of this; it is not changed here.
3. **The routine,** the same steps in the same order in every example and in the try:
   1. Read the stem first and say what it asks for: what adds to the claim, what takes from it, or what the claim must take for granted. Restate a turned stem (a not, an EXCEPT, a least) as a plain search.
   2. Find the claim the writer draws and the reason given for it, each in her own words.
   3. Name the gap: what the reason leaves open on the way to the claim.
   4. Test each choice against that gap. For what adds or takes: does it act on the link from reason to claim, and in which direction? For what the claim takes for granted: deny the choice; if the claim then falls, it is taken for granted.
   5. Take the choice that acts on the gap, in the direction asked, no further than the lines allow.
   - The items hold at least one that asks what adds to a claim, one that asks what takes from it, and one that asks what it takes for granted, solved by denying each choice. At least one item has a wrong choice on the passage's topic that leaves the link untouched; one has a wrong choice that acts in the wrong direction; one has a wrong choice that goes past the claim (too strong for what is taken for granted).
4. **Know:** the note's `know` holds the knowledge the skill rests on (`study/skills.md`: `K-argument-support`, `K-question-stems`), each with a line or two in our words of what she needs from it here.
5. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. **Each wrong choice must fail for a reason a student can point to in the lines** (the gap it misses, its direction, how far it goes). Two choices that act on the gap alike are never both on one item. Where you are not sure of an item, write another.
6. **The passages are our own writing,** written in this note. **150 to 220 words** (the check's cap), one paragraph or more, each a short argument with a claim and a reason. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the nine notes now in `study/notes/`), nor of a passage in `made/`, nor each other's. No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank, or of a kept key page. **No invented study, finding, figure, quotation or person presented as real. What a passage says of the real world must be true:** state a fact only where you are sure of it; where you are not, cut it or say less. Or set the case plainly in a made-up place or with a made-up person, borrowing no real name. In the report, list by item any fact of the world a passage states (a few words each), so the supervisor can check it.
7. **The answers' places are spread:** in the note's examples and try together, no choice id is the answer more than twice (the check holds it).
8. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start: **every question whose first way uses `S-test-argument`, all of them** (43 on `main` now, by the supervisor's count; if yours differs, read them all and say the count). Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
9. **Change nothing else.** Only the one new note and `BANK_STATUS.md`. No record, list, key, `checks/`, `made/`, other note, code, test, config, `docs/` or `past_papers/` change. If a check of the code stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass. If a run fails and a rerun passes, say which test failed and give its error line in the report (no text of a passage).

## The work

Branch `work/0153-note-test-argument`, cut from `main`. One commit for the note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all ten notes; `npx tsx scripts/bank/notes-blind.ts --skill S-test-argument` runs; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only the note and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The note's pieces; for each example and the try: its subject in three or four words, its word count, its paragraphs, what its stem asks (adds, takes, taken for granted), the gap in a few words of your own, whether the right choice is its longest, and how sure you are; which is the close wrong choice of the last example, and why it fails. **No answer of any item.**
3. The facts of the world each passage states, by item, a few words each.
4. The usual mistakes: the ids read (and their count), and each mistake in one line with its count and fault.
5. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

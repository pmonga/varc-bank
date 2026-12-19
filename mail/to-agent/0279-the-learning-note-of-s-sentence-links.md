# 0279 — The learning note of `S-sentence-links`: one note

## Where this stands

Twelve learning notes are written and validated (`study/notes/`), the last `S-place-sentence` (0277, validated by 0278). The owner's order (from-owner, entry 15) goes on: **the notes for the skills that have none.** Three have none: `S-sentence-links`, `S-odd-sentence`, `S-order-sentences`. This note writes **one note, new: `S-sentence-links`**, the shared skill under the three sentence skills. It goes now because its items can be four-choice questions, the shape every note has; the odd-one and order notes need a shape the planning chat has not yet settled.

A later note answers every item blind. **Here the note is `"draft"`.**

**If 0278 is not on `main` (its line in `BANK_STATUS.md`), or `study/notes/S-sentence-links.json` already exists, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **No code change in this note.** The check stays as it is.
3. **The shape is the notes' shape** (`study/notes/S-place-sentence.json`, note 0277): idea; know; three examples, easiest first; mistakes; try with its answer, steps and wrong lines in `kept_apart`; each wrong choice with a line and one fault of `K-choice-faults`; the last example at CAT's grade with one close wrong choice named as such in its line; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose; the seventh fault, "too weak", where it fits. The note says `"status": "draft"`, its skill, `"note": "0279"`, and a `shape` line written as 0277's is, with this note's routine, what each item asks, and where each kind of wrong choice sits.
4. **What this skill is** (`study/skills.md`): read the links between sentences: see what each pointing word refers to and what each connective needs before it. CAT never asks it alone; it is the work under the order, odd-one and place questions. So the note's items are teaching questions of four choices, each on a paragraph or a set of numbered sentences of our own, and they climb toward CAT's sentence questions:
   - **Example 1:** what a pointing word (this, such, these, the latter, it) in a named sentence points back to. Four choices, each a thing the paragraph names.
   - **Example 2:** which connective fits a marked place between two sentences (a contrast, a cause, a case, a restating; four choices, each one word or a short phrase).
   - **Example 3 and the try, at CAT's grade:** a set of four or five numbered sentences, out of order, of our own; the question asks which pair must sit side by side, and in which order (choices like "2 then 4"). The right pair is earned from what the sentences say: **at most one join may rest on a pointing word alone** (from-owner, entry 12). Each wrong pair fails for a reason a student can point to (the pointing word would land on the wrong thing; the connective needs a relation the sentence before does not give; a term used bare before it is brought in).
   - Each item's `question` asks it plainly. The passage of a numbered set is the sentences with their numbers; its word count is within the check's 120 to 220.
5. **The routine,** the same steps in the same order in every example and in the try:
   1. Read the stem: what link is asked about.
   2. Mark every link word in the sentences in play: pointing words, connectives, terms used as if already known.
   3. For each, say what it needs on the other side (a thing named, a relation, an introduction).
   4. Test each choice against those needs; strike each that leaves a need unmet or lands a link on the wrong thing, naming it.
   5. Take the one choice where every need is met, and read the lines through once with it.
6. **Faults.** Name the fault of `K-choice-faults` that fits each wrong choice. If a wrong choice fits none of the seven, stop and say so: there is no eighth fault (from-owner, entry 13). Two wrong choices of one item never fail by the same fault on the same link.
7. **Know:** the knowledge the skill rests on (`study/skills.md`: `K-reference-words`, `K-signal-words`), and `K-choice-faults`, each with a line or two in our words of what she needs from it here.
8. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. Where you are not sure of an item, write another.
9. **The passages are our own writing,** written in this note. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the twelve in `study/notes/`), nor of a passage or question in `made/`, nor each other's. No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank. **No invented study, finding, figure, quotation or person presented as real. What a passage says of the real world must be true;** where you are not sure, cut it or say less, or set the case plainly in a made-up place with made-up people, borrowing no real name. In the report, list by item any fact of the world a passage states (a few words each).
10. **The answers' places are spread:** no choice id is the answer of more than two items (the check holds it), and the right choice is not the longest by habit.
11. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start. The past questions whose first way (`solution.json`, `ways[0].skills`) names `S-sentence-links` are 140 by the supervisor's count. Sort their ids as text; read the first, the fifth, the ninth and so on (every fourth, from the first), **and** the three whose kind is not order, odd-one or place: 37 by the supervisor's count. If yours differs, say both counts and read by the rule. Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
12. **Change nothing else.** Only the one new note and `BANK_STATUS.md`. No code, test, record, list, key, `checks/`, `made/`, other note, config, `docs/` or `past_papers/` change. If a check stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0279/`, never in `/tmp`. Run `tsx` from the repo root.
13. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass. If a run fails and a rerun passes, say which test failed and its error line (no text of a passage).

## The work

Branch `work/0279-note-sentence-links`, cut from `main`. Commits: the note; then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all thirteen notes; `npx tsx scripts/bank/notes-blind.ts --skill S-sentence-links` runs; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only rule 12's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The note's pieces; for each example and the try: what it asks (pointing word, connective, pair), its subject in three or four words, its word count, whether a pointing word alone would settle it, and how sure you are; which is the close wrong choice of the last example, and why it fails. **No answer of any item.**
3. The facts of the world each passage states, by item, a few words each.
4. The usual mistakes: the ids read (and their count), and each mistake in one line with its count and fault.
5. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

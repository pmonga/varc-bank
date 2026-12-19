# 0281 — The learning note of `S-order-sentences`: one note

## Where this stands

Thirteen learning notes are written and validated (`study/notes/`), the last `S-sentence-links` (0279, validated by 0280). The owner's order (from-owner, entry 15) goes on: **the notes for the skills that have none.** Two are left: `S-order-sentences` and `S-odd-sentence`. This note writes **one note, new: `S-order-sentences`.**

**How its items hold their answers (decided by the supervisor, 19 Dec, the owner's to overrule):** CAT asks the order as a typed answer. In a note, each item is a **four-choice question**, as CAT's older papers set it: each choice a whole order of the numbered sentences (written as in `S-sentence-links`, e.g. "2 then 5 then 4 then 1 then 3"), or, for the first examples, a part of the order (rule 4). This is the shape every note has now: **no code change.**

A later note answers every item blind. **Here the note is `"draft"`.**

**If 0280 is not on `main` (its line in `BANK_STATUS.md`), or `study/notes/S-order-sentences.json` already exists, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **No code change in this note.** The check stays as it is.
3. **The shape is the notes' shape** (`study/notes/S-sentence-links.json`, note 0279): idea; know; three examples, easiest first; mistakes; try with its answer, steps and wrong lines in `kept_apart`; each wrong choice with a line and one fault of `K-choice-faults`; the last example at CAT's grade with one close wrong choice named as such in its line; the try no easier; a mistake may be a misread question; the right choice the longest in at most one item; the last passage in CAT's kind of prose; the seventh fault, "too weak", where it fits. The note says `"status": "draft"`, its skill, `"note": "0281"`, and a `shape` line written as 0279's is, with this note's routine, what each item asks, and where each kind of wrong choice sits.
4. **What this skill is** (`study/skills.md`): put sentences in order: find the opener, fix the pairs that must sit together, and find the close. It rests on `K-reference-words`, `K-signal-words`, `K-paragraph-roles`. Each item is a set of four or five numbered sentences of our own, out of order, and a four-choice question:
   - **Example 1:** which sentence opens the paragraph. Four choices, each one sentence ("Sentence 3"). The opener is the one that leans on nothing before it.
   - **Example 2:** the opener is given in the question; which order of the rest follows (or: which sentence closes it). Four choices.
   - **Example 3 and the try, at CAT's grade:** five sentences; which whole order makes the paragraph. Four choices, each a whole order. The right order is earned from what the sentences say: **at most one join may rest on a pointing word alone** (from-owner, entry 12). The wrong orders are not random: each keeps some true pair and breaks a need a student can point to (an opener that leans on something before it; a pointing word landing on the wrong thing; a connective whose relation the sentence before does not give; a term used bare before it is brought in; a close that is not a close). The close wrong order of example 3 differs from the right one by one move.
   - Each item's `question` asks it plainly. The passage is the sentences with their numbers; its word count is within the check's 120 to 220.
5. **The routine,** the same steps in the same order in every example and in the try:
   1. Read the stem: what is asked (opener, the rest, the whole order).
   2. Find the opener: the sentence that brings in the subject and leans on nothing before it.
   3. Mark every link: pointing words, connectives, terms used as if already known; for each, say what must come before it.
   4. Fix the pairs that must sit together, and find the close.
   5. Test each choice against the opener, the pairs and the close; strike each that breaks one, naming it.
   6. Read the paragraph through once in the order left.
6. **Faults.** Name the fault of `K-choice-faults` that fits each wrong choice. If a wrong choice fits none of the seven, stop and say so: there is no eighth fault (from-owner, entry 13). Two wrong choices of one item never fail by the same fault on the same link.
7. **Know:** `K-reference-words`, `K-signal-words`, `K-paragraph-roles`, and `K-choice-faults`, each with a line or two in our words of what she needs from it here.
8. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. **Each set has one order only:** read every choice through as a paragraph; if a second order also reads well, rewrite the set. Where you are not sure of an item, write another.
9. **The passages are our own writing,** written in this note. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the thirteen in `study/notes/`), nor of a passage or question in `made/`, nor each other's. No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank. **No invented study, finding, figure, quotation or person presented as real. What a passage says of the real world must be true;** where you are not sure, cut it or say less, or set the case plainly in a made-up place with made-up people, borrowing no real name. In the report, list by item any fact of the world a passage states (a few words each).
10. **The answers' places are spread:** no choice id is the answer of more than two items (the check holds it), and the right choice is not the longest by habit.
11. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines and any note of where the solve was unsure; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start. The past questions whose first way (`solution.json`, `ways[0].skills`) names `S-order-sentences` are 63 by the supervisor's count, all typed answers. Sort their ids as text; read the first, the third, the fifth and so on (every second, from the first): 32 by the supervisor's count. If yours differs, say both counts and read by the rule. Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
12. **Change nothing else.** Only the one new note and `BANK_STATUS.md`. No code, test, record, list, key, `checks/`, `made/`, other note, config, `docs/` or `past_papers/` change. If a check stops a note that keeps to these rules, stop and say so; do not change the check. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0281/`, never in `/tmp`. Run `tsx` from the repo root.
13. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass. If a run fails and a rerun passes, say which test failed and its error line (no text of a passage).

## The work

Branch `work/0281-note-order-sentences`, cut from `main`. Commits: the note; then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all fourteen notes; `npx tsx scripts/bank/notes-blind.ts --skill S-order-sentences` runs; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only rule 12's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The note's pieces; for each example and the try: what it asks (opener, the rest, whole order), its subject in three or four words, its word count, whether a pointing word alone would settle any join, and how sure you are; which is the close wrong choice of the last example, and why it fails. **No answer of any item.**
3. The facts of the world each passage states, by item, a few words each.
4. The usual mistakes: the ids read (and their count), and each mistake in one line with its count and fault.
5. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

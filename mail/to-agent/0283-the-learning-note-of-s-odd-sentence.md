# 0283 — The learning note of `S-odd-sentence`: one note, and five choices for it in the check

## Where this stands

Fourteen learning notes are written and validated (`study/notes/`), the last `S-order-sentences` (0281, validated by 0282). The owner's order (from-owner, entry 15) goes on: **the notes for the skills that have none.** One is left: `S-odd-sentence`. This note writes **one note, new: `S-odd-sentence`**, and lets the notes' check take five choices for that one skill.

**How its items hold their answers (decided by the supervisor, 19 Dec, the owner's to overrule):** CAT gives five sentences and asks which one does not belong. In the note, each item has **five choices, "Sentence 1" to "Sentence 5"**, one for each numbered sentence. `check-notes.ts` now asks for exactly four choices in every item; it will ask for **exactly five in a note of `S-odd-sentence`, and four in every other note**, as before.

A later note answers every item blind. **Here the note is `"draft"`.**

**If 0282 is not on `main` (its line in `BANK_STATUS.md`), or `study/notes/S-odd-sentence.json` already exists, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/check-made.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The check, test first.**
   - In `tests/check-notes.test.ts`, add tests (none removed, none loosened): (a) a note of `S-odd-sentence` whose items have five choices with their own ids passes rule 4; (b) a note of `S-odd-sentence` with an item of four choices fails rule 4; (c) a note of any other skill with an item of five choices still fails rule 4. Commit the tests first, and see (a) and (b) fail before the change; say which failed and how.
   - Then change `scripts/bank/check-notes.ts`, rule 4 only: the number of choices is five for `S-odd-sentence`, four for every other skill; every other part of rule 4 stays (ids distinct, a text each, the answer among them, one line and one fault for each wrong choice). Name the skill and its number in one constant beside `MOST_SAME_ANSWER`, and write the change into the file's head comment (rule 4) with this note's number. No other rule changes. The error line may say the number it wanted.
   - If `notes-blind.ts` or the compare holds four anywhere so that five choices break it, say so and stop: do not change them in this note.
3. **The shape is the notes' shape** (`study/notes/S-order-sentences.json`, note 0281): idea; know; three examples, easiest first; mistakes; try with its answer, steps and wrong lines in `kept_apart`; each wrong choice with a line and one fault of `K-choice-faults`; the last example at CAT's grade with one close wrong choice named as such in its line; the try no easier; a mistake may be a misread question; the last passage in CAT's kind of prose; the seventh fault, "too weak", where it fits. The note says `"status": "draft"`, its skill, `"note": "0283"`, and a `shape` line written as 0281's is, with this note's routine, what each item asks, and where each kind of wrong choice sits.
4. **What this skill is** (`study/skills.md`): find the sentence that does not belong: build the paragraph the links allow, and find the sentence it does not need. It rests on `K-paragraph-unity` and `K-reference-words`. Each item is five numbered sentences of our own, out of order, and the question: which sentence does not belong to the paragraph the other four make. Five choices, "Sentence 1" to "Sentence 5".
   - **Example 1:** the odd sentence is on the same broad subject but another point of it; the four make a plain chain.
   - **Example 2:** the odd sentence shares a key word with the others and could follow one of them, but the four close without it.
   - **Example 3 and the try, at CAT's grade:** the odd sentence is on the subject, in the same tone, and shares terms; it fails because it shifts the focus, the time, the scale or the speaker the four keep, or because nothing in the four needs it and it needs something they do not give. The four are earned from what they say: **at most one join of the four may rest on a pointing word alone** (from-owner, entry 12). The close wrong choice of example 3 is a sentence that looks like the stray (it seems to step aside) but that another sentence needs: say which sentence needs it, and by what.
   - **Each set has one odd sentence only:** take out each sentence in turn and read the four left as a paragraph; only one taking-out leaves a whole paragraph. If two do, rewrite the set.
   - Each item's `question` asks it plainly. The passage is the five sentences with their numbers, out of order; its word count is within the check's 120 to 220.
5. **The routine,** the same steps in the same order in every example and in the try:
   1. Read the stem: one sentence is to come out.
   2. Find what the paragraph is about, and its opener.
   3. Mark every link: pointing words, connectives, terms used as if known; for each, say what it needs before it.
   4. Build the chain the links allow; set aside the sentence nothing needs and that needs nothing the others give.
   5. Test each choice: for each sentence, name what ties it in, or say that nothing does.
   6. Read the four left through once as a paragraph.
6. **Faults.** Each of the four wrong choices of an item is a sentence that belongs; its line says what ties it in (which sentence needs it, or which it needs) and names the fault of `K-choice-faults` that fits why a student would pick it (for instance a sentence that looks like an aside but is needed). If a wrong choice fits none of the seven, stop and say so: there is no eighth fault (from-owner, entry 13). Two wrong choices of one item never fail by the same fault on the same link.
7. **Know:** `K-paragraph-unity`, `K-reference-words`, and `K-choice-faults`, and `K-signal-words` if the routine uses it, each with a line or two in our words of what she needs from it here.
8. **The examples, easiest first; the last at CAT's grade.** The try is no easier than the last example. Where you are not sure of an item, write another.
9. **The passages are our own writing,** written in this note. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (the fourteen in `study/notes/`), nor of a passage or question in `made/`, nor each other's. No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank. **No invented study, finding, figure, quotation or person presented as real. What a passage says of the real world must be true;** where you are not sure, cut it or say less, or set the case plainly in a made-up place with made-up people, borrowing no real name. In the report, list by item any fact of the world a passage states (a few words each).
10. **The answers' places are spread:** no choice id is the answer of more than two items (the check holds it).
11. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines and any note of where the solve was unsure; no kept page, no key page, no explanation of any site), counted on `main` as it is when you start. The past questions whose first way (`solution.json`, `ways[0].skills`) names `S-odd-sentence` are 48 by the supervisor's count, all odd-one-out. Sort their ids as text; read the first, the third, the fifth and so on (every second, from the first): 24 by the supervisor's count. If yours differs, say both counts and read by the rule. Each mistake in our words, with the count of the read questions it was seen in, and its ids. A misread question carries `"misread question"` and points to an example whose steps read the stem rightly; every other mistake points only to wrong choices whose line names the same fault.
12. **Change nothing else.** Only the tests and rule 4 of rule 2, the one new note, and `BANK_STATUS.md`. No other code, test, record, list, key, `checks/`, `made/`, other note, config, `docs/` or `past_papers/` change. If a check stops a note that keeps to these rules, stop and say so; do not change the check beyond rule 2. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0283/`, never in `/tmp`. Run `tsx` from the repo root.
13. **A test run that fails is read before anything is pushed.** Never pipe `npm test` into another command in a gate run; read its exit code and its count. Push `main` only after a whole run you saw pass. If a run fails and a rerun passes, say which test failed and its error line (no text of a passage).

## The work

Branch `work/0283-note-odd-sentence`, cut from `main`. Commits: the tests (failing); the check; the note; then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (every test passes; say the count, which rises by the tests added); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all fifteen notes; `npx tsx scripts/bank/notes-blind.ts --skill S-odd-sentence` runs and shows five choices for each item; `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `git diff main --stat` shows only rule 12's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The check: the tests added, which failed before the change and how; the change in one or two lines.
3. The note's pieces; for each example and the try: its subject in three or four words, its word count, how the odd sentence fails (focus, time, scale, speaker, or not needed), whether a pointing word alone would settle any join of the four, and how sure you are; which is the close wrong choice of the last example, and what ties it in. **No answer of any item.**
4. The facts of the world each passage states, by item, a few words each.
5. The usual mistakes: the ids read (and their count), and each mistake in one line with its count and fault.
6. Each check and its result. What was not run. Any test run that failed, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

# 0221 — The reading set of `2024-s1-p3` made again from the loosened brief, as `made-2024-s1-p3-3`

## Where this stands

The draft set `made-2024-s1-p3-2` (questions `made-2024-s1-q15-2`, `q16-3`, `q17-2`, `q18-2`) is its parent told in costume (the planning chat, on the owner's behalf, 18 Dec, 10:02 pm): the same kind of world, each figure one for one with the parent's. Note 0220 loosened its brief to the moves of the argument, not its cast, and wrote the rule into `made/RULES.md`. **This note takes out the old draft set and makes the set afresh from the loosened brief, on a subject from another walk of life.** Keep the kinds of question. It stays `"draft"`; later notes write its fact list and answer it blind.

`made/RULES.md`: a `"draft"` unit is not mended; it is made again under a new id.

**If 0220 is not on `main` (a 0220 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/briefs/2024-s1-p3.json` does not have `"note": "0220"`, stop and say so. If any of the five old ids is not `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the brief, blind to the parent.** You open the brief `made/briefs/2024-s1-p3.json`, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2024-s2-p1-1` with its four questions. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, any other brief, or any file of the old set `made-2024-s1-p3-2` and its four questions (you check their status by code only, printing the status field). Running `check-made.ts` is fine. If any program prints a sentence of a past paper to you, stop and say so.
3. **The old draft set out first.** `made/passages/made-2024-s1-p3-2/` and `made/questions/made-2024-s1-q15-2/`, `q16-3/`, `q17-2/`, `q18-2/`, all their files, by `git rm`, in a commit of its own, after you confirm by code that each is `"draft"`. Git keeps them. `checks/made/` is not changed.
4. **What is kept from the brief, and what is ours:** as `made/RULES.md`. The brief fixes the kind of writing in general, the reading weight, the tone, the features, and for each question its kind, skills and knowledge, steps, form, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, who or what fills each move, order, sentences. Words within a tenth of the brief's; paragraphs as the brief's.
5. **The passage is our own writing** (kind 1): `source: "our own writing"`. On a subject such essays treat, written afresh. It follows no one real essay's run of argument and puts no real essay into other words.
6. **Another walk of life** (the planning chat, entry 13: "a trade, a sport, a kitchen, a court"). **Not on:** any learned field, school of thought, university, college or academy; scholars, research or the study of anything; archives, libraries, records or museums; economics, money, markets or trade as a field of study; psychology, the mind, or how people choose; peer review, publishing or a harbour (subjects of other made sets). Carry the brief's moves (a practice once sure of itself, now borrowing; its picture of the person it serves doubted; a repair that adds one thing and drops another the text calls vital) into a practice plainly other. **Who or what fills each move is yours:** do not give it a founder, a model with a learned name and a named mender just because a parent might have had them; use as many or as few persons as the run needs. Search **by code**, with at least five key words (and their other forms), over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones, and other than every made unit's.
7. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real. A practice that is real (a real trade or sport) may be named, **but every claim about it is one you are sure is true;** any person, place, date or number is set in an invented place or body, made up whole, and said to be so. A made-up case borrows no real name and retells no real event, history or life with the names changed. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true;** a wrong choice may be false only where its false claim is the very reason it is wrong. Where you are not sure, leave it out or say less.
8. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
   - **The tone question** (for `q16`): the old set's tone question had to be made again because its right choice's attitude word was too strong for the line's light, dry irony. **The right choice's attitude word matches the line's strength exactly;** each wrong choice is wrong by direction, target or content, never only by a shade of strength.
   - **The term question** (for `q15`): the term is the practice's own word for its picture of the person it serves; its meaning is earned from the text around it, not from knowing the term.
   - **Where a paragraph states its purpose in so many words** (the owner's side, entry 11), the right choice of a question on that part carries that purpose, or the question asks something else.
9. **Wrong choices are plain:** each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of the four questions.** The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
10. **The records, in the whole form, as the shape unit of rule 2:** `made/passages/made-2024-s1-p3-3/passage.json` with `made/questions/made-2024-s1-q15-3/`, `q16-4/`, `q17-3/`, `q18-3/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id (as the brief gives it); the question's `source` names its brief; note `0221`; version 1; dates. No level, no key field. **No `facts` list yet.** If `made.ts` or `check-made.ts` does not take these ids, stop and say so; do not change the code in this note.
11. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
12. **Change nothing else.** Only the old set out, the new set in, and `BANK_STATUS.md`. No brief, other made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0221/`, never in `/tmp`. Run `tsx` from the repo root.
13. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question, and no choice's words, in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0221-made-2024-s1-p3-again`, cut from `main`. One commit taking out the old set (rule 3); one for the new set (passage and its four questions); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the four new questions and none of the old (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 12's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The subject in three or four words, and its walk of life; its words and paragraphs against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. Who or what fills each of the brief's three moves, by kind only (a few words each), and how many persons the passage names.
4. For each question: its kind, whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The set's count of "right longest".
5. Your search words, and the hits (ids and counts). Subjects dropped for real hits or for rule 6.
6. Where rule 7 bit: what is invented (in a few words), and a count of the places you said less or left out a fact you were not sure of.
7. How rule 8 was met for the tone question, without naming its attitude word.
8. Any brief line you could not follow without knowing the parent: by field.
9. That you opened nothing rule 2 forbids, plainly said.
10. The tests, before and after; each check and its result; what was not run; any failing run, by name. The counts of made units by status after.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

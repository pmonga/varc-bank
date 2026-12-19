# 0228 — The reading set of `2025-s1-p3` made again from the loosened brief, as `made-2025-s1-p3-3`

## Where this stands

The live set `made-2025-s1-p3-2` (questions `made-2025-s1-q12-2`, `q13-2`, `q14-2`, `q15-2`) keeps a cast that stands one for one with its parent's (the planning chat, entry 13). Note 0226 loosened its brief to the moves of the argument, not its cast. **This note makes the set afresh from the loosened brief, on a subject from another walk of life, as `made-2025-s1-p3-3`, `"draft"`.** Keep the kinds of question. Later notes write its fact list and answer it blind.

**The live set `made-2025-s1-p3-2` stays as it is, live, untouched.** It is taken out by a later note, only once the new set is validated.

**If 0226 is not on `main` (a 0226 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/briefs/2025-s1-p3.json` does not have `"note": "0226"`, stop and say so. If any of the ids `made-2025-s1-p3-3`, `made-2025-s1-q12-3`, `q13-3`, `q14-3`, `q15-3` already exists, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the brief, blind to the parent.** You open the brief `made/briefs/2025-s1-p3.json`, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2024-s1-p3-3` with its four questions. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, any other brief, or any file of the live set `made-2025-s1-p3-2` and its four questions. Running `check-made.ts` is fine. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as `made/RULES.md`. The brief fixes the kind of writing in general, the reading weight, the tone, the features, and for each question its kind, skills and knowledge, steps, form, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, who or what fills each move, order, sentences. Words within a tenth of the brief's; paragraphs as the brief's.
4. **The passage is our own writing** (kind 1): `source: "our own writing"`. On a subject such essays treat, written afresh. It follows no one real essay's run of argument and puts no real essay into other words.
5. **Another walk of life** (entry 13: "a trade, a sport, a kitchen, a court"). **Not on:** any art or craft as art (sculpture, painting, music, dance, theatre, film, writing, poetry, design), galleries or their visitors; any learned field, school of thought, university, college or academy; scholars, research or the study of anything; archives, libraries, records or museums; economics, money, markets or trade as a field of study; psychology, the mind, or how people choose; peer review, publishing, a harbour or grand hotels (subjects of other made sets). Carry the brief's moves (a new way of doing a familiar thing; two doubts against it, whether what it yields counts as the thing at all and whether it leaves out the person; an older warm idea of the thing set against a cooler definition from outside; a barrier of new terms that lifts once the methods are understood; a phrase naming what belongs to the new way alone) into a practice plainly other. **Who or what fills each move is yours:** use as many or as few persons as the run needs. Search **by code**, with at least five key words (and their other forms), over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones, and other than every made unit's.
6. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real. **The quoted definition from an outside source** is invented and plainly so: put it in the mouth of a made-up body or a made-up person in an invented place, said to be so; never a real dictionary, body or author. A practice that is real may be named, **but every claim about it is one you are sure is true;** any person, place, date or number is set in an invented place or body, made up whole, and said to be so. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true;** a wrong choice may be false only where its false claim is the very reason it is wrong. Where you are not sure, leave it out or say less.
7. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
   - **The phrase question** (for `q15`): the borrowed phrase or uncommon word is one whose sense a student earns from the contrast and the praise in its sentence, not from knowing it. If it is a phrase from another language, it is one in common use, and you are sure of its sense. The right choice's word fits that sense exactly; the trap that "shares a root or a look" really does share one.
   - **The exception question** (for `q14`): each of the three wrong choices is a role the text plainly gives the definition, which a student can point to; the right choice is a role the text never gives. None is right by a shade of wording.
   - **Where a paragraph states its purpose in so many words** (entry 11), the right choice of a question on that part carries that purpose, or the question asks something else.
8. **Wrong choices are plain:** each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of the four questions.** The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
9. **The records, in the whole form, as the shape unit of rule 2:** `made/passages/made-2025-s1-p3-3/passage.json` with `made/questions/made-2025-s1-q12-3/`, `q13-3/`, `q14-3/`, `q15-3/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id (as the brief gives it); the question's `source` names its brief; note `0228`; version 1; dates. No level, no key field. **No `facts` list yet.** If `made.ts` or `check-made.ts` does not take these ids, stop and say so; do not change the code in this note.
10. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
11. **Change nothing else.** Only the new set in, and `BANK_STATUS.md`. No brief, other made unit (the live set above included), past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0228/`, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question, and no choice's words, in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0228-made-2025-s1-p3-again`, cut from `main`. One commit for the new set (passage and its four questions); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the four new questions and no other (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file (expect 46 active, 0 validated, 5 draft); `git diff main --stat` shows only rule 11's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The subject in three or four words, and its walk of life; its words and paragraphs against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. Who or what fills each of the brief's moves, by kind only (a few words each), and how many persons the passage names.
4. For each question: its kind, whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The set's count of "right longest".
5. Your search words, and the hits (ids and counts). Subjects dropped for real hits or for rule 5.
6. Where rule 6 bit: what is invented (in a few words), and a count of the places you said less or left out a fact you were not sure of.
7. How rule 7 was met for the phrase and the exception questions, without naming the phrase or the right choice.
8. Any brief line you could not follow without knowing the parent: by field.
9. That you opened nothing rule 2 forbids, plainly said.
10. The tests, before and after; each check and its result; what was not run; any failing run, by name. The counts of made units by status after.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

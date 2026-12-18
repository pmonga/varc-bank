# 0177 — `made-2025-s1-q10-1` made again as `made-2025-s1-q10-2`, so no wrong choice rests on a doubtful claim

## Where this stands

Note 0173's fresh session wrote the fact list of `made-2025-s1-q10-1` (a summary, with choices). Nine claims true; **one not sure, in wrong choice 4:** its second half states, as plain fact, a prediction of what would happen to copying if every designer gave all patterns away. Nobody can check it, and the world speaks against it. The text was left and the claim marked `"make again"`. Notes 0175 and 0176 still give the old unit its blind readings; that does no harm, and they are not changed.

`made/RULES.md`: a `"draft"` unit holding a claim `"make again"` is made again under a new id, with a new fact list and two new blind readings, and it may keep any part of the old unit that rested on no doubt.

**The supervisor's ruling (decided, the owner's to overrule):** made again as `made-2025-s1-q10-2`. The paragraph, the stem and choices 1, 2 and 3 are kept word for word. **Only choice 4 is written again.** It keeps its role and its fault: a summary that brings in what the paragraph never says (a duty laid on designers, a remedy), so it is wrong as "outside the text". But **it states nothing of the real world as fact that a careful reader could doubt:** no prediction given as sure, no finding, no number. A view of what someone ought to do, plainly given as advice, is allowed; a forecast of an outcome is not.

**If 0176 is not on `main` (no 0176 line in `BANK_STATUS.md`, by `grep -c` only; read no line of it), stop and say so.** If `made/questions/made-2025-s1-q10-1/` is not on `main`, or is not `"draft"`, or its `facts` holds no claim `"make again"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2025-s1-q10.json`; the unit `made-2025-s1-q10-1` and its fact list; `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/` (the blind readings of 0175 and 0176 too), a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **Choice 4.** Written again as the ruling says. Between 25 and 40 words, so the right choice is not the longest and choice 4 is not far the shortest. It must not echo the paragraph's closing point, and it must not be a fair summary by any reading.
4. **The answer does not move.** Before you write the records, test each of the four choices against every sentence of the paragraph, the last one too, as a doubting reader would. Say in a line for each wrong choice why it cannot be taken. If the new choice 4 could be defended as the best summary, write it again; if you cannot, stop and say so. The ruling on each choice must be one two careful readers agree on, sure.
5. **The solution and its records** are written again only where they speak of choice 4; everything else word for word. The `wrong` list and traps still match the choices.
6. **Rule 4 of `made/RULES.md`:** no new words state or suppose something false or doubtful of the real world. Say in the report each claim of the world the new choice makes, and why you hold it true or plainly a view.
7. **The records,** in the whole form, as the old unit: `made/questions/made-2025-s1-q10-2/`. `status: "draft"`; `made: "written by AI"`; family and brief as before; note `0177`; version 1; dates. **No `facts` list:** a fresh session writes it in the next note. If `made.ts` sets the places of the choices for the new id, let it, and say where the right one now sits.
8. **The old unit is taken out** in a commit of its own, before the new unit is added. Git keeps it. `checks/made/` is not changed.
9. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails is written again, not nudged until it passes.
10. **Change nothing else.** Only the old unit out, the new unit in, and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0177/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0177-s1-q10-again`, cut from `main`. One commit takes out the old unit; one commit adds the new unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 and prints no unit as holding a claim to be made again; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the new unit and not the old (do not save the sheet in the repo; count its items only, print no line of it); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 10's files; by code, the new question's paragraph, stem and the texts of choices 1 to 3 are the old ones word for word, and only choice 4's text differs; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Choice 4: what changed, in a few words of your own; its word count; the word counts of all four choices; that nothing else of the text changed (by code).
3. For each wrong choice, in a line, why a doubting reader could not take it (no text of the paragraph, no answer).
4. The claims of the world the new choice makes, and why each is true or plainly a view.
5. The solution: which lines changed, and why.
6. How sure you are of the answer.
7. That you opened nothing rule 2 forbids, plainly said.
8. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

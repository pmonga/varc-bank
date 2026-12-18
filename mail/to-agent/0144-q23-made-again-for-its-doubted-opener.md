# 0144 — `made-2025-s2-q23-1` made again as `made-2025-s2-q23-2`, for the one doubted claim of its opening line

## Where this stands

Note 0141 wrote the fact list of `made-2025-s2-q23-1` (a sentence placed in one of four gaps). One claim was marked "not sure" and `"make again"`: that most accounts of rural life pass over the change in the villein's bond. It sits in the paragraph's opening line, which the rulings on gaps 1 and 2 rest on, so the text was left.

`made/RULES.md`: a doubted claim of a `"draft"` unit is not mended; the unit is made again under a new id, with a new fact list and two new blind readings, and it may keep any part of the old unit that rested on no doubted claim.

**The supervisor's ruling (decided, the owner's to overrule):** the unit is made again as `made-2025-s2-q23-2`. The paragraph and the given sentence are kept word for word **except** the words of the opening line that say how other accounts treat the change. Those words are written again so that they make no claim about what other writers do: the line still names the narrower and the wider word and still says the historian wants to bring out a change (for example, a change that the wider word hides). Nothing else in the paragraph changes. The gaps stay where they are. The choices are kept word for word, their places set by `made.ts` for the new id.

**If 0143 is not on `main` (no 0143 line in `BANK_STATUS.md`), stop and say so.** Read no other line of `BANK_STATUS.md` to check it. If `made/questions/made-2025-s2-q23-1/` is not on `main`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2025-s2-q23.json`; the unit `made-2025-s2-q23-1` and its fact list; `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/`, a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **The opening line.** Only the words that hold the doubted claim are written again, so that no claim of them is one a careful reader would doubt. Say less; make no claim about what most writers, books or accounts do. The line still reads whole, still names both words, and still sets up the change the next line names. Nothing in the paragraph now says more of the world than before.
4. **The answer does not move.** Before you write the records, try the sentence in every gap of the new paragraph, as a doubting reader would, and say in a line for each wrong gap why it cannot be taken. If the new line makes a second gap defensible, write the line again; if you cannot, stop and say so. The ruling on each gap must still be one two careful readers agree on, sure.
5. **The solution and its records** are written again only where they speak of the changed words (for example, a line that calls the change "overlooked"); everything else word for word. The `wrong` list and traps still match the choices.
6. **Rule 4 of `made/RULES.md`:** no new words state or suppose something false or doubtful of the real world.
7. **The records,** in the whole form, as the old unit: `made/questions/made-2025-s2-q23-2/`. `status: "draft"`; `made: "written by AI"`; family as before; note `0144`; version 1; dates. **No `facts` list:** a fresh session writes it in a later note.
8. **The old unit is taken out** in a commit of its own, before the new unit is added. Git keeps it. `checks/made/` is not changed.
9. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails is written again, not nudged until it passes.
10. **Change nothing else.** Only the old unit out, the new unit in, and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0144-q23-again`, cut from `main`. One commit takes out the old unit; one commit adds the new unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the new unit and not the old (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 10's files; by code, the new question text differs from the old only in the words of rule 3; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The opening line: the old and new claim in a few words of your own; the count of words changed; that nothing else of the paragraph or the sentence changed (by code).
3. For each wrong gap, in a line, why a doubting reader could not take it (no text of the paragraph, no answer).
4. The solution: which lines changed, and why.
5. How sure you are of the answer.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

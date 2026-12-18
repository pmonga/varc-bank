# 0156 — `made-2025-s2-q23-2` made again as `made-2025-s2-q23-3`, so the one rival gap is shut

## Where this stands

`made-2025-s2-q23-2` (a sentence placed in one of four gaps) was answered by blind sessions 10 and 11. Both gave the record's answer, but session 10 was not sure, so `check-made.ts` rule 8 cannot validate it, and two more readings of the same text would not mend that. Both sessions named the **same rival: gap 2.** In their reading, the given sentence sits well right after the historian picks the narrower word, and it brings in the bond to a lord's land as something new ("a ... bond"), just ahead of the line that speaks of "the bond" loosening. What alone ruled gap 2 out was one pointer back: "those centuries", which needs the centuries named first.

`made/RULES.md`: a `"draft"` unit is not mended; it is made again under a new id, with a new fact list and two new blind readings, and it may keep any part of the old unit that rested on no doubt.

**The supervisor's ruling (decided, the owner's to overrule):** made again as `made-2025-s2-q23-3`. The paragraph is kept word for word. In the given sentence, only the words that bring in the bond are written again, so that they **point back to the bond and its loosening as already told** (for example: that same bond, which the plague years were loosening), not bring it in as new. Then at gap 2 the sentence would point back twice to things not yet said, and the line after gap 2 still reads whole without it. The sentence keeps its other parts (the narrower word bound up with the wider; the first gain; the clerks of those centuries; the tie today's word has let slip). The gaps stay where they are. The choices are kept word for word, their places set by `made.ts` for the new id.

**If 0155 is not on `main` (no 0155 line in `BANK_STATUS.md`; read no other line of it to check), stop and say so.** If `made/questions/made-2025-s2-q23-2/` is not on `main`, or is not `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2025-s2-q23.json`; the unit `made-2025-s2-q23-2` and its fact list; `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/`, a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **The sentence.** Only the words that bring in the bond change, as the ruling says. Nothing in it says more of the world than before. It still reads as one sentence a writer of this paragraph would write.
4. **The answer does not move.** Before you write the records, try the new sentence in every gap, as a doubting reader would, and say in a line for each wrong gap why it cannot be taken. **Gap 2 must now fail on at least two grounds a reader can point to.** If a gap is still defensible, write the words again; if you cannot, stop and say so. The ruling on each gap must be one two careful readers agree on, sure.
5. **The solution and its records** are written again only where they speak of the changed words, and where the case against gap 2 now rests on more; everything else word for word. The `wrong` list and traps still match the choices.
6. **Rule 4 of `made/RULES.md`:** no new words state or suppose something false or doubtful of the real world.
7. **The records,** in the whole form, as the old unit: `made/questions/made-2025-s2-q23-3/`. `status: "draft"`; `made: "written by AI"`; family as before; note `0156`; version 1; dates. **No `facts` list:** a fresh session writes it in the next note.
8. **The old unit is taken out** in a commit of its own, before the new unit is added. Git keeps it. `checks/made/` is not changed.
9. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails is written again, not nudged until it passes.
10. **Change nothing else.** Only the old unit out, the new unit in, and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0156-q23-again`, cut from `main`. One commit takes out the old unit; one commit adds the new unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the new unit and not the old (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 10's files; by code, the new question text differs from the old only in the given sentence's words of rule 3; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The sentence: what changed, in a few words of your own; the count of words changed; that the paragraph did not change (by code).
3. For each wrong gap, in a line, why a doubting reader could not take it; for gap 2, each ground (no text of the paragraph, no answer).
4. The solution: which lines changed, and why.
5. How sure you are of the answer.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

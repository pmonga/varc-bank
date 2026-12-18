# 0167 — `made-2025-s3-p2-1` made again as `made-2025-s3-p2-2`, for one doubted choice and one summary that leaves out the close

## Where this stands

Note 0162 wrote the fact list of `made-2025-s3-p2-1` (the set on a written scheme for judging wine). One claim was marked "not sure" and `"make again"`: in `made-2025-s3-q10-1`, choice 3 calls "tasting for character" the stance **most often** set against counting faults. Nobody can stand behind "most often". The claim is in a choice, and a question is never mended by a fact change.

The supervisor's own read found one more thing, of the kind the planning chat asked to watch for (18 Dec, 4:01 pm: when a passage states its point in so many words, the right choice should carry it). The passage's last paragraph states its conclusion plainly: the comparison with calendars leaves a condition unspoken, nothing in a glass says which theory should judge it, the theories have not converged, so the scheme can serve only as an instrument in a taster's hand. `made-2025-s3-q11-1` asks for the summary of the passage as a whole, and **its answer leaves that conclusion out**: it is the best of four, not a whole summary.

`made/RULES.md`: a `"draft"` unit is not mended; it is made again under a new id, with a new fact list and two new blind readings, and it may keep any part of the old unit that rested on no doubted claim.

**The supervisor's ruling (decided, the owner's to overrule):** the set is made again as `made-2025-s3-p2-2` (questions `made-2025-s3-q10-2` to `q13-2`).
- **The passage is kept word for word.**
- **`q10-2`:** stem and choices 1, 2 and 4 word for word. In choice 3 only the words that make the claim of the world change, so that the label is the judge's own (for example: a stance **he** sets against counting faults), not a claim of what most tasters hold. The choice keeps its role and the fault that decides it.
- **`q11-2`:** the stem and the three wrong choices are kept where each still works. The answer is written again so that it **carries the last paragraph's conclusion** (the unspoken condition, and the scheme only an instrument), and is still one summary of the whole, of like length to the others. If a wrong choice now needs a word changed to stay wrong for its own fault and of like length, change it, and say why.
- **`q12-2`, `q13-2`:** word for word.
- The choices' places set by `made.ts` for the new ids.

**If 0166 is not on `main` (`git ls-tree main checks/made/` lists `readers-12-13.json`; read no file there), stop and say so.** If `made/passages/made-2025-s3-p2-1/` is not on `main`, or is not `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2025-s3-p2.json`; the set `made-2025-s3-p2-1`, its fact list and its four questions with their records; `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/` (the blind readings of this set are not yours to read for this note), a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **`q10-2`, choice 3.** Only the words that claim what tasters most often hold change. Nothing in it says more of the world than before. Its decisive fault, and its length against the other choices, stay as they were.
4. **`q11-2`, the answer.** Written afresh from the brief's step for this question, so that a student who holds the whole passage, its close included, finds it there and finds it nowhere else. It must have **one answer two careful readers agree on, sure**: before you write the records, read each wrong choice as a doubting reader would, and say in a line why it cannot be taken. Each wrong choice stays wrong for a fault a student can point to in the text.
5. **Rule 4 of `made/RULES.md`, for every new or changed line:** no line, right or wrong, states or supposes something false or doubtful of the real world for another reason than the one that makes it wrong.
6. **The right choice is the longest** (by words; a tie counts) in at most one of the set's four questions; if a place or a new line breaks this, change the wording, not the place.
7. **The solutions and their records** are written again only where they speak of the changed words; everything else word for word. Each question's `wrong` list and traps still match its choices.
8. **The records,** in the whole form, as the old set: `made/passages/made-2025-s3-p2-2/` and its four questions. `status: "draft"`; `made: "written by AI"`; `source: "our own writing"`; family as before; note `0167`; version 1; dates. **No `facts` list:** a fresh session writes it in a later note.
9. **The old set is taken out** (passage and its four questions), in a commit of its own, before the new set is added. Git keeps it. `checks/made/` is not changed.
10. **`check-made.ts` ends with 0,** with the closeness check, and no longer lists a unit holding a claim `"make again"`. A unit that fails is written again, not nudged until it passes.
11. **Change nothing else.** Only the old set out, the new set in, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0167/`, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report's text beyond the table of point 5 below:** blind sessions read them.

## The work

Branch `work/0167-s3p2-again`, cut from `main`. One commit takes out the old set; one commit adds the new set; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the four new questions and not the old (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 11's files; by code, the new passage text is the old word for word, and `q12-2`, `q13-2` are the old word for word but for the choices' places; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. `q10-2` choice 3: the old and new claim, in a few words of your own; the count of words changed.
3. `q11-2`: each choice by its old number, kept, changed or new; for each wrong choice, in a line, why a doubting reader could not take it (no text of the passage).
4. Rule 5: any line you changed for it; or none.
5. For each question: its answer's place, whether the right choice is its longest, how sure you are.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

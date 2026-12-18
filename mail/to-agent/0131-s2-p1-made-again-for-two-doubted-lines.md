# 0131 — `made-2025-s2-p1-4` made again as `made-2025-s2-p1-5`, for two doubted lines of its fourth paragraph

## Where this stands

Note 0128 wrote the fact list of `made-2025-s2-p1-4`. Two claims of the passage, both in its fourth paragraph, were marked "not sure" and `"make again"`: that the stem's small scales are tissue that serves no purpose, and that they cannot be helped (a plant of that family must still build them). The text was left, because `made-2025-s2-q02-4` rests on both lines: its stem names the first, and its answer turns on the second.

`made/RULES.md`: a doubted claim of a `"draft"` unit is not mended; the unit is made again under a new id, with a new fact list and two new blind readings, and it may keep any part of the old unit that rested on no doubted claim.

**The supervisor's ruling (decided, the owner's to overrule):** the set is made again as `made-2025-s2-p1-5` (questions `made-2025-s2-q01-5` to `q04-5`). The passage is kept word for word **except** the two doubted lines, which are written again so that they claim only what a careful writer could stand behind (for example, that the scales seem to do little, and that the plant's way of building a shoot may be why it still bears them), and `q02` is written afresh on the new lines. `q01`, `q03` and `q04` are kept word for word, their choices placed by `made.ts` for the new ids.

**If 0130 is not on `main` (no 0130 line in `BANK_STATUS.md`), stop and say so.** Read no other line of `BANK_STATUS.md` to check it. If `made/passages/made-2025-s2-p1-4/` is not on `main`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2025-s2-p1.json`; the set `made-2025-s2-p1-4`, its fact list and its four questions; `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/` (the blind readings of this set are not yours to read for this note), a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **The passage.** Word for word as `made-2025-s2-p1-4`, except the two sentences that hold the two doubted claims. Those are written again so that no claim of them is one a careful reader would doubt: say less, or say it as a likely account, not as settled. Change no other sentence. The paragraph still reads whole, and nothing in it now says more of the world than before. `word_count` set to the new count.
4. **`q02-5` is written afresh** from its brief (kind, skills and knowledge, steps, form, the trap of each wrong choice), on the new lines. It may ask why the passage gives for the scales, as the old one did, but its stem does not call a doubted thing settled. It must have **one answer two careful readers agree on, sure**: before you write the records, read each wrong choice as a doubting reader would, and say in a line why it cannot be taken for the answer. Choices kept from `q02-4` are allowed only where each rests on no doubted claim; say which.
5. **Rule 4 of `made/RULES.md`, for the new text and choices:** no new line, right or wrong, states or supposes something false or doubtful of the real world for another reason than the one that makes it wrong (notes 0119, 0124, 0127, 0129).
6. **The answer is fixed first.** Each wrong choice plain, of like length to the others, and wrong for a reason a student can point to in the text. The right choice's place is set by `made.ts` from the id. The right choice is the longest (by words; a tie counts) in at most one of the set's four questions; if a place breaks this, change the wording, not the place.
7. **`q01-5`, `q03-5`, `q04-5`:** word for word as `-4`. If one of them, or its solution, rests on either doubted line, stop and say so before writing it.
8. **The records,** in the whole form, as the old set: `made/passages/made-2025-s2-p1-5/` and its four questions. `status: "draft"`; `made: "written by AI"`; `source: "our own writing"`; family as before; note `0131`; version 1; dates. **No `facts` list:** a fresh session writes it in a later note. Each question's solution and `wrong` list are written for its choices, in full.
9. **The old set is taken out** (passage and its four questions), in a commit of its own, before the new set is added. Git keeps it. `checks/made/` is not changed.
10. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails is written again, not nudged until it passes.
11. **Change nothing else.** Only the old set out, the new set in, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report's text beyond the table of rule 5 below:** blind sessions read them.

## The work

Branch `work/0131-s2p1-again`, cut from `main`. One commit takes out the old set; one commit adds the new set; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs and its sheet holds the four new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 11's files; by code, the new passage differs from the old only in the two sentences of rule 3 (and id, note, questions, word count, dates); merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The passage: the two sentences changed, each old and new claim in a few words of your own; the word count before and after; that nothing else changed (by code).
3. `q02-5`: stem new or not; each choice by number, kept or new; for each wrong choice, in a line, why a doubting reader could not take it (no text of the passage).
4. Rule 4: any new line you changed for it; or none.
5. For each question: its answer's place, whether the right choice is its longest, how sure you are.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

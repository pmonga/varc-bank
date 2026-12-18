# 0127 — Two made sets made again for one doubted question each: `made-2025-s1-p3-2` and `made-2025-s2-p1-4`

## Where this stands

Blind readings 5 and 6 (notes 0122, 0123) answered the whole sheet. Every answer agrees with the records. Two questions were marked **not sure**:

- `made-2025-s1-q13-1` (set `made-2025-s1-p3-1`): one reader not sure. The pull was toward **choice 1**, the line that the barrier stands apart from both complaints.
- `made-2025-s2-q01-3` (set `made-2025-s2-p1-3`): both readers not sure. The pull was toward **choice 2**, the line on where the plant grows, which a reader can take as its setting rather than an adaptation.

`made/RULES.md`: a question a reader marks not sure is made again, not mended. **This note makes these two sets again** as `made-2025-s1-p3-2` (questions `made-2025-s1-q12-2` to `q15-2`) and `made-2025-s2-p1-4` (questions `made-2025-s2-q01-4` to `q04-4`).

**If 0126 is not on `main` (no 0126 line in `BANK_STATUS.md`), stop and say so.** If `made/passages/made-2025-s1-p3-1/` or `made/passages/made-2025-s2-p1-3/` is not on `main`, stop and say so.

**The supervisor's rulings (decided, the owner's to overrule):**

- As note 0124: **the two passages are kept word for word,** and every question other than the one named is kept word for word, its choices placed by `made.ts` for the new id. Nothing else in either set was doubted: their fact lists hold no doubted claim and both readers agreed and were sure on every other question.
- **0124's question on rule 4, answered:** a wrong choice that speaks only of the passage's own made-up case (a supposed alert, a pictured town) states nothing of the real world, and is not listed, **so long as it does not also state a general claim of how the world works.** Where it does, that general claim is judged as any other. Add this as one line to `made/RULES.md`, under the lines of notes 0115 and 0119, credited "(the supervisor, note 0127; the owner's to overrule)".

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The briefs `made/briefs/2025-s1-p3.json` and `made/briefs/2025-s2-p1.json`; the two old sets, their fact lists and their questions; `checks/made/blind-5.json` and `blind-6.json` (the readers' whys and doubts, for these two questions only); `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **The two named questions are written afresh** from their brief (kind, skills and knowledge, steps, form, the trap of each wrong choice), on the same passage. The choice that drew the doubt does not come back in any form. The new question must have **one answer two careful readers agree on, sure**: before you write the records, read each wrong choice as the reader who doubted would, and say in a line why it cannot be taken for the answer.
   - `q13-2`: no wrong choice may be a fair account of how the paragraph stands to the complaints. If the old stem invites two fair accounts, write a new stem.
   - `s2-q01-4`: if it stays a question of the passage's own lines, every wrong choice is a line that plainly names a change in the plant itself, and the right one plainly does not speak of the plant. A line that names only where it lives is not used as a wrong choice.
4. **Rule 4, for the new choices only:** no new choice, right or wrong, states or supposes something false or doubtful of the real world for another reason than the one that makes it wrong (the ruling above, and notes 0119 and 0124).
5. **The answer is fixed first.** Each wrong choice plain, of like length to the others, and wrong for a reason a student can point to in the text. The right choice's place is set by `made.ts` from the id. The right choice is the longest (by words; a tie counts) in at most one of a set's four questions; if a place breaks this, change the wording, not the place.
6. **The records,** in the whole form, as the old sets: `made/passages/made-2025-s1-p3-2/`, `made/passages/made-2025-s2-p1-4/`, and their eight questions. `status: "draft"`; `made: "written by AI"`; `source: "our own writing"`; family as before; note `0127`; version 1; dates. **No `facts` list:** a fresh session writes it in a later note. Each question's solution and `wrong` list are written for its choices, in full.
7. **The two old sets are taken out** (passages and their eight questions), in a commit of their own, before the new sets are added. Git keeps them. `checks/made/` is not changed.
8. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails is written again, not nudged until it passes.
9. **Change nothing else.** Only the two old sets out, the two new sets in, the one line of `made/RULES.md`, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md` or a commit message:** blind sessions read both.

## The work

Branch `work/0127-p3-s2p1-again`, cut from `main`. One commit takes out the two old sets; one commit for each new set; one for `made/RULES.md`; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs and its sheet holds the eight new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: passage kept word for word (checked by code); for each question, kept or written afresh; for the two written afresh, whether the stem is new, and each choice by number.
3. For each of the two new questions: each wrong choice, in a line, why the doubting reader could not take it (no text of the passage).
4. Rule 4: any new choice you changed for it; or none.
5. For each question: its answer's place, whether the right choice is its longest, how sure you are.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

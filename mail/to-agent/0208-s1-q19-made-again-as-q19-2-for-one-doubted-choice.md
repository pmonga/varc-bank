# 0208 — `made-2024-s1-q19-1` made again as `made-2024-s1-q19-2`, for one doubted choice

## Where this stands

Note 0204 wrote the fact list of `made-2024-s1-q19-1` (the summary on systems of measure). One claim was marked "not sure" and `"make again"`: choice 1, besides its fault against the paragraph, adds a claim of the real world (that a system's seeming natural is kept up to hide whose interests it serves). It is a contested reading, not a known fact. The supervisor has read 0204 and agrees the claim was rightly listed: a wrong choice whose doubtful claim is not the reason it is wrong is listed (`made/RULES.md`, 0119 to 0129). Every other claim of the question is true.

`made/RULES.md`: a `"draft"` unit is not mended; it is made again under a new id, with a new fact list and two new blind readings, and it may keep any part of the old unit that rested on no doubted claim.

**The supervisor's ruling (decided, the owner's to overrule; as for 0205):** the question is made again as `made-2024-s1-q19-2`.
- **The stem and the paragraph are kept word for word.** Choices 2, 3 and 4 word for word.
- **Choice 1 is written again.** It keeps its fault against the paragraph (the first half, which turns the paragraph round), and drops the added clause on whose interests a system serves. It adds **no other claim of the real world**, true or doubtful, beyond what the paragraph says or what it turns round. It stays of like length to the others, and as likely to a careless reader as before.
- The choices' places set by `made.ts` for the new id.

**If 0204 is not on `main` (a 0204 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/questions/made-2024-s1-q19-1/` is not on `main`, or is not `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2024-s1-q19.json`; the unit `made-2024-s1-q19-1`, its fact list and its records; `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/`, a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `study/notes/`, or any other made unit. If any program prints a sentence of a past paper to you, stop and say so.
3. **Choice 1.** As the ruling above. Read all four choices again as a doubting reader would: the answer stays one two careful readers agree on, sure, and choice 1 stays plainly wrong for the same kind of fault.
4. **Rule 4 of `made/RULES.md`, for the changed line:** it states or supposes nothing false or doubtful of the real world, beyond the very point that makes it wrong.
5. **Length.** The right choice is not the longest (by words; a tie counts as longest), as in the old unit. If the new line breaks this, change the new line's wording, not the place.
6. **The solution and its records** are written again only where they speak of choice 1; everything else word for word. The `wrong` list and traps still match the choices.
7. **The records,** in the whole form, as the old unit: `made/questions/made-2024-s1-q19-2/`. `status: "draft"`; `made: "written by AI"`; `source` as the old unit's; family as before; note `0208`; version 1; dates. **No `facts` list:** a fresh session writes it in a later note.
8. **The old unit is taken out,** in a commit of its own, before the new one is added. Git keeps it. `checks/made/` is not changed.
9. **`check-made.ts` ends with 0,** with the closeness check, and no longer lists `made-2024-s1-q19-1` as holding a claim to be made again (others made by other notes may still be listed; name them). A unit that fails is written again, not nudged until it passes.
10. **Change nothing else.** Only the old unit out, the new unit in, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0208/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0208-s1q19-again`, cut from `main`. One commit takes out the old unit; one commit adds the new one; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the new question and not the old (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 10's files; by code, the stem with its paragraph and choices 2, 3, 4 are the old word for word but for the choices' places; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Choice 1: the old and new line's claim, in a few words of your own; that the new one claims nothing of the real world beyond its fault; its length against the others.
3. Whether the right choice is the longest (not which is right); how sure you are.
4. That you opened nothing rule 2 forbids, plainly said.
5. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

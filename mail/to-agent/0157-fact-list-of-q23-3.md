# 0157 — The fact list of the question made again by 0156: `made-2025-s2-q23-3`

## Where this stands

Note 0156 made `made-2025-s2-q23-2` again as `made-2025-s2-q23-3`, `"draft"`, with no `facts` list. Only the words of the given sentence that bring in the bond were written again, so that the sentence points back to it; one blind reading had been not sure of the gap.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the list. You are the fresh session:** read the question as one who did not make it.

**If 0156 is not on `main` (no `made/questions/made-2025-s2-q23-3/`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The new unit (question, solution, records); `made/RULES.md`; the design copy; the code. **Write the list before you look at anything else.** You never open `made-2025-s2-q23-2` or its list, git history included; a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/` or `study/notes/`.
3. **The list, as `made/RULES.md` has it.** Read the paragraph and the given sentence whole. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, who did what, a general claim of how a thing works. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". A line the paragraph gives as a likely account, or as a matter to look into, is judged as what it is.
4. **Choices.** The choices are gap numbers; none is listed.
5. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence a gap's ruling rests on. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the unit is listed for the supervisor. A question is never mended by a fact change.
6. **Any text you change:** its `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
7. **Change nothing else.** Only the unit's `facts` (and its text where rule 5 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them.

## The work

Branch `work/0157-facts-q23-3`, cut from `main`. One commit for the list (any change of text named in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0, prints no unit as without a list, and prints no unit as holding a claim to be made again (or, if it does, name it); `npx tsx scripts/bank/made-blind.ts --draft` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The count of claims; how many true, not sure, false; how many cut, said less, make again; whether `made_up`.
3. Each claim not marked true: the claim in a few words, its mark, why, and what was done.
4. Whether the text changed, and that the change touches nothing a gap's ruling rests on.
5. Whether the unit now holds a `"make again"` claim.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

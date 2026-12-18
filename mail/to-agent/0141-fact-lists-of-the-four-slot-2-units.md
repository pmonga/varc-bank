# 0141 — The fact lists of the four units made by 0140

## Where this stands

Note 0140 makes four units of CAT 2025 slot 2 from their briefs: the set `made-2025-s2-p4-1` (questions `made-2025-s2-q18-1` to `q21-1`) and the questions that stand alone `made-2025-s2-q17-1`, `q23-1`, `q24-1`. All `"draft"`, with no `facts` list.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the four lists. You are the fresh session:** read each unit as one who did not make it.

**If 0140 is not on `main` (no 0140 line in `BANK_STATUS.md`), stop and say so.** If 0140 made fewer than these four units, write lists for those it made, and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The four new units (passage, questions, solutions, records); `made/RULES.md`; the design copy; the code; and, for the shape of a list only, the `facts` of `made-2025-s2-p1-5` and `made-2025-s1-q19-4`. **Write each list before you look at anything else of that unit's making.** You never open a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/`, `study/notes/`, or 0140's report or scratch files.
3. **The list, as `made/RULES.md` has it.** Read each text whole, and every choice, right and wrong. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". A line the text gives as a likely account, not as settled, is judged as the likely account it is. Where a unit is plainly made up, say so (`made_up`).
4. **Choices.** As `made/RULES.md` has it (notes 0119, 0124, 0127, 0129): a wrong choice whose false claim is the very reason it is wrong is not listed; one that speaks only of the text's own made-up case is not listed unless it also states a general claim of how the world works; the choices of an assumption question are not listed unless one states a general claim or a named fact; any other false or doubtful claim in a choice is listed and judged.
5. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence a question rests on and no word a choice turns on. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the unit is listed for the supervisor. A question is never mended by a fact change.
6. **Any text you change:** its `word_count`, `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
7. **Change nothing else.** Only the four units' `facts` (and their text where rule 5 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them.

## The work

Branch `work/0141-facts-2025-s2`, cut from `main`. One commit for each unit's list (any change of text named in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 and prints none of the four as without a list; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each unit: the count of claims; how many true, not sure, false; how many cut, said less, make again; whether `made_up`; how many claims come from choices.
3. Each claim not marked true: its unit, the claim in a few words, its mark, why, and what was done.
4. Whether any text changed, and that the change touches nothing a question rests on.
5. Each unit that now holds a `"make again"` claim.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

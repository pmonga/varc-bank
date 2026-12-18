# 0178 — The fact list of `made-2025-s1-q10-2`

## Where this stands

Note 0177 made `made-2025-s1-q10-1` again as `made-2025-s1-q10-2` (a summary, with choices): paragraph, stem and choices 1 to 3 word for word; only choice 4 new. `"draft"`, with no `facts` list.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the list, in the question's `metadata.json`. You are the fresh session:** read the question as one who did not make it.

**If 0177 is not on `main` (no 0177 line in `BANK_STATUS.md`, by `grep -c` only, or no `made/questions/made-2025-s1-q10-2/`), stop and say so.** If it already has a `facts` list, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The new question (question, solution, records); `made/RULES.md`; the design copy; the code; and, for the shape of a list only, the `facts` of `made-2025-s3-q07-1` and `made-2025-s3-q08-1`. **Write the list before you look at anything else of its making.** You never open a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/`, `study/notes/`, any other made unit, the old unit `made-2025-s1-q10-1` in git's history, or 0173's or 0177's report, branch or scratch files.
3. **The list, as `made/RULES.md` has it.** Read the paragraph whole and every choice, right and wrong. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". A line the text gives as a likely account, or as the writer's view or argument, or a choice's advice given as advice, is judged as what it is.
4. **Choices.** As `made/RULES.md` has it (notes 0119, 0124, 0127, 0129): a wrong choice whose false claim is the very reason it is wrong is not listed; one that speaks only of the text's own case is not listed unless it also states a general claim of how the world works; any other false or doubtful claim in a choice is listed and judged.
5. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no word a choice turns on and none of the words that carry the paragraph's stated purpose or conclusion. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the question is listed for the supervisor. A question is never mended by a fact change.
6. **Any text you change:** its `word_count` (if the record has one), `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
7. **Change nothing else.** Only the question's `facts` (and its text where rule 5 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0178/`, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them. **Do not print the draft sheet** (count its items only).

## The work

Branch `work/0178-facts-2025-s1-q10-2`, cut from `main`. One commit for the list (any change of text named in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0, does not print `made-2025-s1-q10-2` as without a list, and prints no unit as holding a claim to be made again (or, if it does, name it); `npx tsx scripts/bank/made-blind.ts --draft` runs (do not save or print the sheet; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The count of claims; how many true, not sure, false; how many cut, said less, make again; how many come from choices.
3. Each claim not marked true: the claim in a few words, its mark, why, and what was done.
4. Whether any text changed, and that the change touches nothing a choice turns on.
5. Whether the question now holds a `"make again"` claim.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

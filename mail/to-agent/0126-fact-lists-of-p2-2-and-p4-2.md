# 0126 — The fact lists of the two sets made again: `made-2025-s1-p2-2` and `made-2025-s1-p4-2`

## Where this stands

Note 0124 made two reading sets again, all `"draft"`, with no `facts` list: `made-2025-s1-p2-2` (questions `made-2025-s1-q06-2` to `q09-2`) and `made-2025-s1-p4-2` (questions `made-2025-s1-q20-2` to `q23-2`). Their passages may be the same as the `-1` sets'; some choices are new.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the two lists. You are the fresh session:** read each set as one who did not make it.

**If 0124 is not on `main` (no `made/passages/made-2025-s1-p2-2/` or no `made/passages/made-2025-s1-p4-2/`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The two `-2` sets (passage, questions, solutions, records); `made/RULES.md`; the design copy; the code. **Write each list before you look at anything else.** You never open the `-1` sets or their lists (git history included), a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/` or `study/notes/`.
3. **The list, as `made/RULES.md` has it.** Read the text whole, and every choice, right and wrong. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure".
4. **Choices.** A wrong choice whose false claim is the very reason it is wrong (the passage says the true thing) is not listed (note 0119). A wrong choice that states, or supposes ("if it were found that ..."), something false or doubtful of the real world for another reason **is** listed and judged, even if it names no real event (the supervisor's ruling of round 104, in note 0124).
5. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence a question rests on and no word a choice turns on. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the set is listed for the supervisor. A question is never mended by a fact change.
6. **Any text you change:** its `word_count`, `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
7. **Change nothing else.** Only the two sets' `facts` (and their text where rule 5 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them.

## The work

Branch `work/0126-facts-p2-p4`, cut from `main`. One commit for the two lists (any change of text named by set in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 and prints neither set as without a list; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: its count of claims; how many true, not sure, false; how many cut, said less, make again; whether `made_up`; how many claims come from choices.
3. Each claim not marked true: the set, the claim in a few words, its mark, why, and what was done.
4. Each set whose text changed, and that the change touches nothing a question rests on.
5. Each set now holding a `"make again"` claim, by id.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

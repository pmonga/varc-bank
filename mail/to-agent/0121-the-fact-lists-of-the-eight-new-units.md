# 0121 — The fact lists of the eight new made units

## Where this stands

Notes 0118, 0119 and 0120 made eight new units, all `"draft"`, none with a `facts` list:

- reading sets (list in `passage.json`): `made-2025-s1-p2-1`, `made-2025-s1-p3-1`, `made-2025-s1-p4-1` (0118); `made-2025-s1-p1-3`, `made-2025-s2-p1-3` (0119);
- standing alone (list in `metadata.json`): `made-2025-s1-q11-4`, `made-2025-s1-q16-3`, `made-2025-s1-q19-4` (0120).

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the eight lists. You are the fresh session:** read each unit as one who did not make it.

**If 0120 is not on `main` (no `made/questions/made-2025-s1-q19-4/`), stop and say so.** If `made/RULES.md` has no `"make again"` line, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The eight units (passage, questions, solutions, records); `made/RULES.md`; the design copy; the code. You need nothing else. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, or `study/notes/`.
3. **The list, as `made/RULES.md` and note 0111 rules 3 to 5 have it.** Read the text whole. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". Choices too, right and wrong, by the rule of 0119 (a wrong choice whose false claim is the very reason it is wrong, the passage saying the true thing, is not listed; any other false or doubtful claim in a choice is).
4. **A hypothetical choice.** A choice of a strengthen or weaken question that says "if it were found that ..." is a supposition, not a claim. **But where it supposes the reverse of a real, named event,** list it with a line of why, mark it as the event stands, and judge it: if a student could leave believing the false version, it is not left; it is `"make again"` (rule 5) unless a change that touches nothing a question turns on can make it plainly a supposition about no real event. 0118's report flags choice 2 of `made-2025-s1-q22-1`: judge it by this rule and say what you did.
5. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence a question rests on and no word a choice turns on (for an order or gap question: no sentence at all). Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the unit is listed for the supervisor. A question is never mended by a fact change.
6. **Any text you change:** its `word_count`, `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change by unit in the report, old and new claim in a few words.
7. **Made-up texts.** A text plainly about a made-up place or person has `"made_up": true`, names no real person, and its `claims` may be empty. A text with no checkable claim at all has empty `claims` and a `"none"` line.
8. **Change nothing else.** Only the eight units' `facts` (and their text where rule 5 allows) and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md` or a commit message:** later blind sessions read both.

## The work

Branch `work/0121-fact-lists-eight`, cut from `main`. One commit for the five sets' lists; one for the three standing-alone lists (any change of text named by unit in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 and prints no unit without a list; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 8's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each of the eight units, by id: its count of claims; how many true, not sure, false; how many cut, said less, make again; whether `made_up`.
3. Each claim not marked true: the unit, the claim in a few words, its mark, why, and what was done. What you did with `q22-1` choice 2, and why.
4. Each unit whose text changed, and that the change touches nothing a question rests on.
5. Each unit now holding a `"make again"` claim, by id.
6. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

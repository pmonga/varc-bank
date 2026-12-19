# 0263 — The fact list of the set `made-2024-s3-p2-2`

## Where this stands

Note 0262 made the reading set `made-2024-s3-p2-2` (a passage and its four questions, `made-2024-s3-q09-2`, `q10-2`, `q11-2`, `q12-2`) again from the set `made-2024-s3-p2-1`, whose fact list (note 0261) held one claim to make again, in a wrong choice of its last question. That choice alone was written again; the rest is as it was. The new set is a new unit and needs its own list, written afresh. It is `"draft"`, with no `facts` list.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the set's one list, in its `passage.json`, as the shape sets have it (note 0209). You are the fresh session:** read the set as one who did not make it.

**If 0262 is not on `main` (a 0262 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`; for the shape of your own line, copy the shape of this note's words, not earlier lines. If `made/passages/made-2024-s3-p2-2/` is not on `main`, or is not `"draft"`, stop and say so. If it already has a `facts` list, leave it and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The set (passage, its four questions, solutions, records); `made/RULES.md`; the design copy; the code; and, for the shape of a list only, the `facts` of `made-2024-s2-p1-1` and `made-2025-s2-q23-3`. **Write the list before you look at anything else of the set's making** (its `css.json` files and the `review` lines of its records come after). You never open a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/`, `study/notes/`, any other made unit, the old set `made-2024-s3-p2-1` or its fact list in git's history, or the reports or scratch files of notes 0259 to 0262. Write your list afresh, as if no list had been written before.
3. **The list, as `made/RULES.md` has it.** Read the passage whole, and every choice, right and wrong. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works or how an institution runs, a claim of what people believe. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". A line the text gives as a likely account, or as the writer's view or argument, is judged as what it is.
4. **A made-up case.** Where the text's case, person, place, body, study or figure is made up, mark it `made_up`, and do not list what is said only of the invented case. **But a general claim of how the real world works, set inside the made-up case, is listed and judged.** Say in the report whether the text makes plain that its case is made up, or only uses a made-up name. A figure, a study or a name that reads as real and is not said to be made up is a fault: list it, mark it "not sure" at best, and say so.
5. **Choices.** As `made/RULES.md` has it (notes 0119, 0124, 0127, 0129): a wrong choice whose false claim is the very reason it is wrong is not listed; one that speaks only of the text's own made-up case is not listed unless it also states a general claim of how the world works; any other false or doubtful claim in a choice is listed and judged. Say in the report which choice claims you left off the list under this rule, by question and choice number and the rule's reason, in a line each.
6. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence a question rests on and no word a choice turns on. Never touch a pointer word (a "this", "that", "such", "these", a "but", a "so", a "yet", an "also", a "then", a number word, a repeated key word), nor the words that open or close a sentence a question rests on. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the set is listed for the supervisor. A question is never mended by a fact change.
7. **A real story with the names changed.** After the list, read the text whole once more and ask: does it, step by step, retell a real history or a real case you know, with only the names or the place changed? `made/RULES.md` (0190) forbids it. If it does, say so in a line naming the kind of case (no text), mark `done: "make again"` on its claims, and change no text. If it does not, say so plainly. A text that only follows a general trend of a real field, with no real person, place or event behind it, is not a real story retold; say which it is.
8. **Any text you change:** its `word_count` (if the record has one), `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
9. **Change nothing else.** Only the set's `facts` (and its text where rule 6 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0263/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them. **In the report, name no choice's words and no attitude or answer word of a right choice;** a claim is said in a few words of its own, not the choice's. Print no made unit's text to your screen beyond what you need to read it once.

## The work

Branch `work/0263-facts-2024-s3p2-2`, cut from `main`. One commit for the list (any change of text named in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0, does not print `made-2024-s3-p2-2` as without a list, and prints no unit as holding a claim to be made again (or, if it does, name it); `npx tsx scripts/bank/made-blind.ts --draft` runs (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The count of claims; how many true, not sure, false; how many cut, said less, make again; what is `made_up`, and whether the text says it is.
3. Each claim not marked true: the claim in a few words, its mark, why, and what was done.
4. The choice claims left off under rule 5, a line each.
5. Whether any text changed, and that the change touches no pointer word and no sentence a question rests on.
6. Whether the set now holds a `"make again"` claim.
7. Rule 7's answer, in a line.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

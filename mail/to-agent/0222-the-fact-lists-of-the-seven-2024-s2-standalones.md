# 0222 — The fact lists of the seven standing-alone questions of CAT 2024 slot 2, made by 0217

## Where this stands

Note 0217 made the seven questions of CAT 2024 slot 2 that stand alone, from their briefs: `made-2024-s2-q16-1`, `q17-1`, `q23-1` (a sentence placed in a gap), `made-2024-s2-q05-1`, `q15-1`, `q22-1` (summary), and `made-2024-s2-q24-1` (odd one out, typed answer). All `"draft"`, with no `facts` list. The supervisor has read 0217's merge and answered all seven blind first: sound.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the seven lists, one in each question's `metadata.json`, as the shape units have them. You are the fresh session:** read each question as one who did not make it. It is a copy of note 0204, for the seven of slot 2.

The set of 0216 (note 0219 lists it), the order question of 0214 (note 0218) and the set of 0221 are not this note's, even if they are on `main`.

**If 0217 is not on `main` (no 0217 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If any of the seven already has a `facts` list, leave that one and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The seven new questions (question, solution, records); `made/RULES.md`; the design copy; the code; and, for the shape of a list only, the `facts` of `made-2025-s2-q17-1` and `made-2025-s2-q23-3`. **Write each list before you look at anything else of that question's making.** You never open a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/`, `study/notes/`, any other made unit, or 0217's report or scratch files.
3. **The list, as `made/RULES.md` has it.** Read each text whole (for `q24-1`, all five sentences, the odd one too; for a gap question, the given sentence too), and every choice, right and wrong. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". A line the text gives as a likely account, or as the writer's view or argument, is judged as what it is.
4. **A made-up case.** Where a text's case, person, place or figure is made up (an invented town, country or valley, its people, its years and its figures), mark it `made_up`, and do not list what is said only of the invented case. **But a general claim of how the real world works, set inside the made-up case, is listed and judged** (for example, of where an insect lays its eggs and what eats its young, of what draining a pond does to what lives in it, of how moving water wears stone, of what makes a great forest fire, of what speaking aloud does for the mind). **An invented body's study, survey or quotation is `made_up` only if the text says plainly that the body is invented; if it does not, list it and say so**. Say in the report whether each text makes plain that its case is made up, or only uses a made-up name.
5. **Choices.** As `made/RULES.md` has it (notes 0119, 0124, 0127, 0129): a wrong choice whose false claim is the very reason it is wrong is not listed; one that speaks only of the text's own made-up case is not listed unless it also states a general claim of how the world works; any other false or doubtful claim in a choice is listed and judged. The gap questions' choices are gap numbers: nothing to list. `q24-1` has a typed answer: its sentences are the text, and are listed as text. Say in the report, for each summary, which choice claims you left off the list under this rule, by choice number and the rule's reason, in a line each.
6. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence a question rests on and no word a choice turns on. In a gap or odd-one question every sentence is one the question rests on, and its pointer and link words (a "this", "that", "these", "those", "they", "it", "In spite of this", "Yet", "Still", "Also", "First", "Besides", "Indeed", "Then", "that same", a number word, a repeated key word) and the words that open or close a sentence are never touched. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the question is listed for the supervisor. A question is never mended by a fact change.
7. **A real story with the names changed.** After each list, read the text whole once more and ask: does it, step by step, retell a real history or a real case you know, with only the names or the place changed? `made/RULES.md` (0190) forbids it. If it does, say so in the report, in a line naming the kind of case (no text), mark `done: "make again"` on its claims, and change no text. If it does not, say so plainly.
8. **Any text you change:** its `word_count` (if the record has one), `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
9. **Change nothing else.** Only the seven questions' `facts` (and their text where rule 6 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0222/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them. Print no made unit's text to your screen beyond what you need to read it once.
11. **If time runs short,** finish and merge the lists that are done, whole, and say which are not. Never merge half a list.

## The work

Branch `work/0222-facts-2024-s2-alone`, cut from `main`. One commit for each question's list (any change of text named in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0, prints none of the seven as without a list, and prints no unit as holding a claim to be made again (or, if it does, name it); `npx tsx scripts/bank/made-blind.ts --draft` runs (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each question: the count of claims; how many true, not sure, false; how many cut, said less, make again; whether `made_up`, and whether the text makes that plain (rule 4); how many claims come from choices.
3. Each claim not marked true: its question, the claim in a few words, its mark, why, and what was done.
4. For each summary, the choice claims left off the list under rule 5, by choice number and reason.
5. Whether any text changed, and that the change touches nothing a question rests on.
6. Each question that now holds a `"make again"` claim.
7. Rule 7's answer for each question: does it retell a real story, yes or no, and why, in a line.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

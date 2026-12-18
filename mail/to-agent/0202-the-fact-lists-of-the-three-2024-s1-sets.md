# 0202 — The fact lists of the three reading sets of CAT 2024 slot 1 made by 0199

## Where this stands

Note 0199 made the three reading sets of CAT 2024 slot 1 from their briefs: `made-2024-s1-p1-1` (questions `made-2024-s1-q05-1` to `q08-1`), `made-2024-s1-p3-1` (`q15-1` to `q18-1`) and `made-2024-s1-p4-1` (`q20-1` to `q23-1`). All `"draft"`, with no `facts` list. The supervisor has read 0199's merge: sound.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the three lists, one for each passage (its questions' choices listed with it, as the shape units have them). You are the fresh session:** read each set as one who did not make it. It is a copy of note 0162, for three sets, with 0192's rule on a real story.

The order questions of 0200 and the standalones of 0201 are not this note's, even if they are on `main`: later notes list them.

**If 0199 is not on `main` (no 0199 line in `BANK_STATUS.md`, by `grep -c` only), or any of the three passages already has a `facts` list, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The three new sets (passage, questions, solutions, records); `made/RULES.md`; the design copy; the code; and, for the shape of a list only, the `facts` of `made-2025-s2-p4-1` and `made-2025-s2-q23-3`. **Write each list before you look at anything else of that set's making.** You never open a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/`, `study/notes/`, any other made unit, or 0199's report or scratch files.
3. **The list, as `made/RULES.md` has it.** Read each passage whole, and every choice, right and wrong. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". A line the text gives as a likely account, or as the writer's view or argument, is judged as what it is.
4. **A made-up case.** All three passages say plainly that their country, university or valley is invented: mark each `made_up`, and do not list what is said only of the invented place, its people or its dates. **But a general claim of how the real world works, set inside the made-up case, is listed and judged** (for example, of how a theatre, a public hall's rules, a game studio, a life table, a field of study, a ferment, a yeast or a grain works).
5. **Choices.** As `made/RULES.md` has it (notes 0119, 0124, 0127, 0129): a wrong choice whose false claim is the very reason it is wrong is not listed; one that speaks only of the text's own made-up case is not listed unless it also states a general claim of how the world works; any other false or doubtful claim in a choice is listed and judged.
6. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence a question rests on and no word a choice turns on. Never touch a pointer word (a "this", "that", "such", "these", a "but", a "so", an "also", a "then", a number word, a repeated key word), nor the words that open or close a sentence a question rests on. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the unit is listed for the supervisor. A question is never mended by a fact change.
7. **A real story with the names changed.** After each list, read the passage whole once more and ask: does it, step by step, retell a real history or a real case you know, with only the names or the place changed? `made/RULES.md` (0190) forbids it. If it does, say so in the report, in a line naming the kind of case (no text), mark `done: "make again"` on its claims, and change no text. If it does not, say so plainly. A passage that only follows a general trend of a real field, with no real person, place or event behind it, is not a real story retold; say which it is.
8. **Any text you change:** its `word_count`, `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
9. **Change nothing else.** Only the three passages' `facts` (and their text where rule 6 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0202/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them. Print no made unit's text to your screen beyond what you need to read it once.

## The work

Branch `work/0202-facts-2024-s1-sets`, cut from `main`. One commit for each set's list (any change of text named in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0, prints none of the three sets as without a list, and prints no unit as holding a claim to be made again (or, if it does, name it); `npx tsx scripts/bank/made-blind.ts --draft` runs (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: the count of claims; how many true, not sure, false; how many cut, said less, make again; whether `made_up`; how many claims come from choices.
3. Each claim not marked true: its set, the claim in a few words, its mark, why, and what was done.
4. Whether any text changed, and that the change touches nothing a question rests on.
5. Each set that now holds a `"make again"` claim.
6. Rule 7's answer for each set: does it retell a real story, yes or no, and why, in a line.
7. That you opened nothing rule 2 forbids, plainly said.
8. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

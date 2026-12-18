# 0218 — The fact list of `made-2025-s2-q24-3`

## Where this stands

Note 0214 made the order question `made-2025-s2-q24-3` (four sentences, typed answer) afresh from the brief of `2025-s2-q24`, on a new subject. It is `"draft"`, with no `facts` list. The supervisor has read 0214's merge: sound.

The owner's rule (18 Dec): before a made unit is "validated", a fresh session lists every claim in it that could be checked and marks each: true, not sure, false, from what it knows. `made/RULES.md` holds the rule, the shape of the list, and what is done with a claim not marked true. **This note writes the one list, in the question's `metadata.json`, as the shape units have it. You are the fresh session:** read the question as one who did not make it. It is a copy of note 0203, for one unit.

**If 0214 is not on `main` (a 0214 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made-2025-s2-q24-3` already has a `facts` list, leave it and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The question `made-2025-s2-q24-3` (question, solution, records); `made/RULES.md`; the design copy; the code; and, for the shape of a list only, the `facts` of `made-2025-s1-q19-5` and `made-2025-s2-q23-3`. **Write the list before you look at anything else of the question's making** (its `css.json` and the `review` lines of its `metadata.json` come after). You never open a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, a brief, `checks/`, `study/notes/`, any other made unit (the old `made-2025-s2-q24-1` and `made-2025-s2-q24-2` least of all, in git or anywhere), or 0214's report or scratch files.
3. **The list, as `made/RULES.md` has it.** Read every sentence whole. Every claim of the world that could be checked: a name with what is said of it, a material, a number, a finding of a field, a general claim of how a thing works, a claim of what people believe. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". Judge with care the claims of what a living thing gives off, of how the parts of a material are built and what that does to it, and of how often a thing begins one way and not another: a word like "seldom", "far" or "for years" is part of the claim.
4. **A made-up case.** If any case, person, place or figure in the text is made up, mark it `made_up`, as the rule says. If none is, say so.
5. **A claim not marked true:** cut, or said less, and the new wording listed and marked in its turn, **only where** the change touches no sentence the question rests on. In an order question every sentence is one the question rests on, and its pointer words (a "this", "that", "such", "these", "those", "it", "them", "the whole", a "yet", a "but", a "so", an "also", a "then", a number word, a repeated key word or material name) and the words that open or close a sentence are never touched. Otherwise the text is left, the claim keeps its mark, `done` is `"make again"`, and the question is listed for the supervisor. A question is never mended by a fact change.
6. **A real story with the names changed.** After the list, read the text whole once more and ask: does it, step by step, retell a real history or a real case you know, with only the names or the place changed? `made/RULES.md` (0190) forbids it. Say yes or no plainly, and why, in a line (no text). A text that tells how a thing in nature works, with no person, place or event behind it, is not a real story retold; say which it is.
7. **Any text you change:** `version` (+1) and `updated` change with it, and `check-made.ts`'s closeness check still passes. Say each change in the report, old and new claim in a few words.
8. **Change nothing else.** Only the question's `facts` (and its text where rule 5 allows) and `BANK_STATUS.md`. No other made unit, status, brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0218/`, never in `/tmp`. Run `tsx` from the repo root.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them. Print the question's text to your screen no more than you need to read it once.

## The work

Branch `work/0218-facts-s2q24-3`, cut from `main`. One commit for the list (any change of text named in the message); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0, does not print `made-2025-s2-q24-3` as without a list, and prints no unit as holding a claim to be made again (or, if it does, name it); `npx tsx scripts/bank/made-blind.ts --draft` runs (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 8's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The count of claims; how many true, not sure, false; how many cut, said less, make again; whether anything is `made_up`.
3. Each claim not marked true: the claim in a few words, its mark, why, and what was done.
4. Whether any text changed, and that the change touches no pointer word and no sentence's opening or closing words.
5. Whether the question now holds a `"make again"` claim.
6. Rule 6's answer, in a line.
7. That you opened nothing rule 2 forbids, plainly said.
8. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

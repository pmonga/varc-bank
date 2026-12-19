# 0234 — The fact lists of the two Fable trial sets

## Where this stands

Note 0233 made two trial sets on the other model and kept them apart, in `trial/fable/made/`: `made-2025-s1-p3-91` (questions `made-2025-s1-q12-91` to `q15-91`) and `made-2025-s3-p2-91` (questions `made-2025-s3-q10-91` to `q13-91`). Both are `"draft"`, with no `facts` list. The planning chat's entry 15 of 19 Dec: each trial set still gets its fact list and two blind readings, as our own sets do.

**This note writes each trial set's one fact list, in its own `passage.json` under `trial/fable/made/passages/`, as `made/RULES.md` has the shape. You are the fresh session:** read each set as one who did not make it.

**If 0233 is not on `main` (a 0233 line in `BANK_STATUS.md`, by `grep -c` only; read no other line of it), stop and say so.** If either trial set is missing, is not `"draft"`, or already has a `facts` list, leave it and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The two trial sets (each passage, its four questions, solutions, records) under `trial/fable/made/`; `made/RULES.md`; the design copy; the code; and, for the shape of a list only, the `facts` of `made-2024-s2-p1-1` and `made-2025-s2-q23-3`. **Write each list before you look at anything else of that set's making** (its `css.json` files come after). You never open: `trial/fable/pair-*.md`, `trial/fable/key.json`, `trial/fable/makers.json`, `trial/fable/prompts/`; a past passage or question or their records (`passages/`, `questions/`); `past_papers/`; a brief; `checks/`; `study/notes/`; any made unit in `made/` other than the two named for shape (the live sets `made-2025-s1-p3-3` and `made-2025-s3-p2-2` and their questions above all, git history included); or 0233's report or scratch files.
3. **The list, as `made/RULES.md` has it.** Read the passage whole, and every choice, right and wrong. Every claim of the world that could be checked: a name with what is said of it, a date, a place, an event, a number, a finding of a field, who did what, a general claim of how a thing works or how an institution runs, a claim of what people believe. Each in one short line of our own words, marked `"true"`, `"not sure"` or `"false"`, with a line of why. **Nothing is fetched; no web, by any tool.** Mark "true" only where you would stake the bank's name on it. If you hesitate, it is "not sure". A line the text gives as a likely account, or as the writer's view or argument, is judged as what it is.
4. **A made-up case.** Where the text's case, person, place, body, study or figure is made up, mark it `made_up`, and do not list what is said only of the invented case. **But a general claim of how the real world works, set inside the made-up case, is listed and judged** (for example, how a way of cooking works, or how map projections behave). Say in the report whether the text makes plain that its case is made up, or only uses a made-up name. A figure, a study or a name that reads as real and is not said to be made up is a fault: list it, mark it "not sure" at best, and say so.
5. **Choices.** As `made/RULES.md` has it (notes 0119, 0124, 0127, 0129): a wrong choice whose false claim is the very reason it is wrong is not listed; one that speaks only of the text's own made-up case is not listed unless it also states a general claim of how the world works; any other false or doubtful claim in a choice is listed and judged. Say in the report which choice claims you left off under this rule, by set, question and choice number and the rule's reason, a line each.
6. **No text of a trial set changes, for any reason** (it is a trial: the sets are judged as the maker left them, and the pairs are already built from them). A claim not marked true keeps its mark, its `done` is `"make again"`, and the set is listed for the supervisor. The only change to a trial set is its `facts` list (and nothing else in its `passage.json`: no `version`, `updated` or other field).
7. **A real story with the names changed.** After each list, read that text whole once more and ask: does it, step by step, retell a real history or a real case you know, with only the names or the place changed? `made/RULES.md` (0190) forbids it. If it does, say so in a line naming the kind of case (no text), and mark `done: "make again"` on its claims. If it does not, say so plainly. A text that only follows a general trend of a real field, with no real person, place or event behind it, is not a real story retold; say which it is.
8. **The check of each set, by code.** For each set: a fresh root `scratch-0234/root-<brief id>/`, filled by `git archive <your branch head> | tar -x -C` that folder, with that one trial set's 17 files copied into its `made/passages/` and `made/questions/`; then `npx tsx scripts/bank/check-made.ts --root scratch-0234/root-<brief id>` from the repo root ends with 0. Say whether it prints the set as holding a claim to be made again. Delete the roots before you run `npm test` (a full copy under the repo makes the address test fail, as 0233 found).
9. **Change nothing else.** Only the two trial sets' `passage.json` (`facts` only) and `BANK_STATUS.md`. No file in `made/` changes; no pair, key, prompt or `makers.json`; no status; no brief, past record, list, note, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0234/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a trial or made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them. **In the report, name no choice's words and no attitude or answer word of a right choice;** a claim is said in a few words of its own, not the choice's. Print no set's text to your screen beyond what you need to read it once.

## The work

Branch `work/0234-facts-fable-trial`, cut from `main`. One commit for each set's list; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 on the same 46 units; rule 8's check of each trial set ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file (46 active, 0 validated, 0 draft); `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: the count of claims; how many true, not sure, false; how many `"make again"`; what is `made_up`, and whether the text says it is.
3. Each claim not marked true: set, the claim in a few words, its mark, why.
4. The choice claims left off under rule 5, a line each.
5. Rule 7's answer for each set, in a line.
6. Rule 8's result for each set.
7. That you opened nothing rule 2 forbids, plainly said.
8. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

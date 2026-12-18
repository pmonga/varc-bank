# 0129 — The fact list of `made-2025-s1-p4-2`: the choices of its assumption question taken out

## Where this stands

Note 0126 wrote the fact lists of `made-2025-s1-p2-2` and `made-2025-s1-p4-2`. In p4-2 it listed five claims from the choices of `made-2025-s1-q23-2`, an assumption question, and marked three of them `"make again"` (one false, two not sure). It asked: are the choices of an assumption question claims about the world at all?

**The supervisor's answer (the owner's to overrule):** no. The choices of an assumption question are suppositions the passage's argument may or may not need, about its own pictured case (here: the households that get the pictured alert). They are offered to be weighed, not stated as true. So, by the ruling 0127 writes into `made/RULES.md` (a choice that speaks only of the passage's own made-up case is not listed unless it also states a general claim of how the world works), they are not on the list. A choice of an assumption question that does state a general claim of the world, or a named fact, is still listed and judged.

So the five claims drawn from the choices of `made-2025-s1-q23-2` come off the list, the true ones with the doubted ones, so the list follows one rule. Nothing of the question changes.

**If 0128 is not on `main` (no 0128 line in `BANK_STATUS.md`), or `made/RULES.md` holds no line for the ruling above (0127), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The change.** In `made/passages/made-2025-s1-p4-2/passage.json`, take out of `facts.claims` exactly the claims drawn from the choices of `made-2025-s1-q23-2` (0126 listed five; each begins "Supposed:" and matches one of that question's four choices). Leave every other claim as it is, word for word, with its mark and done. If what you find is not five such claims, stop and say what you found.
3. **No text changes.** The passage, every question, choice and solution stay as they are; so do `word_count` and `status`. Set the passage's `version` +1 and `updated`. If the list's shape has a place for a line of why a claim was taken out, use it; otherwise add nothing, and say so: the commit message and `BANK_STATUS.md` hold the why.
4. **`made/RULES.md`, one line,** under "What a text may say of the world", after 0127's line: the choices of an assumption question are suppositions about the passage's own case, not stated as true, and are not listed unless one states a general claim of the world or a named fact (the supervisor, note 0129; the owner's to overrule).
5. **Change nothing else.** Only that passage file, `made/RULES.md` (one line) and `BANK_STATUS.md`. No other made unit, status, fact list, brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
6. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** later blind sessions read them.

## The work

Branch `work/0129-p4-2-list`, cut from `main`. One commit for the list and the RULES line; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 and no longer prints `made-2025-s1-p4-2` as holding a claim to be made again; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 5's files; by code, the passage file's only changes are the five claims out, `version` and `updated`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The claims taken out: how many, and their marks (counts). The list's count before and after, and its counts of true, not sure, false after.
3. That no text, choice, answer or other claim changed, and how you checked it.
4. Each check and its result. The tests, before and after. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

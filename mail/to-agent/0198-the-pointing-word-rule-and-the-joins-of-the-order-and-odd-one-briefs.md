# 0198 — The pointing-word rule, and how each join is made in the order and odd-one briefs

## Where this stands

The planning chat's read of 18 Dec (from the owner's side, entry 12) found one made order question too easy for its parent: three of its four sentences open on a pointing word that names the sentence before ("that", "those", "this" and the like), so the order falls out as a chain with no reading for sense. CAT's own give one such join at most; the others are earned from what the sentences say.

The supervisor has since read all eight order and odd-one questions now live. **All three made order questions are pure chains** (`made-2025-s1-q19-4`, `made-2025-s2-q24-1`, `made-2025-s3-q06-1`); the five odd-one questions are not (the odd sentence must be found by sense). Part of the cause is in the briefs: their `joins` say "a sentence that points back to …" for each join, and say nothing of how the join is made.

**This note sets the rule down and mends the briefs.** It makes no question. A later note makes the three order questions again from the mended briefs.

**If 0197 is not on `main` (a 0197 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Two lines added to `made/RULES.md`,** under "The answer and the choices", as they stand here, and no other line of it changes:
   - "- In a made order or odd-one-out question, at most one join rests on a pointing word alone (a word such as this, that, these, those, such, it, they, or a 'the' that names a thing just said). Every other join is earned from what the sentences say: a cause and its result, a claim and its case, a general point and its narrowing, a turn against what came before, an order in time a reader must work out. Ask of each: could it be solved by pointing words alone? If so, it is made again. (the owner's side, 18 Dec, entry 12)"
   - "- A brief of an order or odd-one-out question says, for each join, how the parent makes it: by a pointing word alone, or by sense (and which kind of sense). The made question is no easier than its parent: no more joins by a pointing word alone than the parent has, and never more than one. (the owner's side, 18 Dec, entry 12)"
3. **The briefs mended:** every brief in `made/briefs/` whose kind is `order-sentences` or `odd-one-out` (find them by code; say the count and the ids). For each:
   - Each line of `joins` says, after what the join does, **how the parent makes it**: "by a pointing word alone", or "by sense: <the kind of sense, in general words>". Where the parent leans on a pointing word but the join also needs its sense, say "by sense, with a pointing word that does not settle it alone".
   - Add one field, `"pointer_joins"`: the number of the parent's joins that rest on a pointing word alone. If that number is more than one, the brief's `joins` say which joins the made question must earn by sense instead, so that the made one has at most one.
   - For an odd-one-out brief, say also how the odd sentence is told apart: by sense, or by a missing pointer (and the made one must be told apart by sense).
4. **How you learn how the parent makes a join:** read the parent's sentences in our own record (`questions/<year>-slot<n>/q<nn>/question.json`) and our own `solution.json` and `css.json`. You never open `past_papers/raw/`, `past_papers/raw-keys/`, any key page or explanation. **You write no word of the parent's sentences into the brief:** the kind of word only ("a pointing word"), never the word itself with what follows it. The brief check (no five words in a row of the parent, no name) ends with 0.
5. **Keep the grain** (`made/RULES.md`, notes 0152 and 0190): every line passes the test "could a maker who reads this guess what the parent is about, or any thing, person, place, image, example or number in it?", and the brief read whole spells out no real story.
6. **Keep what the brief fixes:** kind, sentences and words, the count of joins, skills and knowledge, the steps, the form, what is asked, how the right answer stands, each trap's parent choice and fault. Only the `joins` lines change, the odd-one line of rule 3, and the new field. Check it by code, before and after, and say how.
7. **`check-made.ts` and the new field.** If `check-made.ts` refuses a brief for the new field, the smallest change to it that lets `pointer_joins` stand (a whole number, 0 or more, on an order or odd-one brief only), with one test that fails before the change and passes after. No other rule of it is loosened. If no change is needed, say so.
8. **Do not open** `made/questions/` or `made/passages/`, nor `checks/made/`. You need nothing there. No made unit changes.
9. **Change nothing else.** Only `made/RULES.md` (rule 2's two lines), the order and odd-one briefs, at most rule 7's code and test, and `BANK_STATUS.md`. No made unit, other brief, past record, list, note, key, `checks/`, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0198/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0198-pointer-rule-and-joins`, cut from `main`. Commits: the two lines of `made/RULES.md`; the code and test, if any; the briefs; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count, before and after); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the counts of briefs and made units); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The briefs mended, by id: kind; the count of joins; `pointer_joins`; for an odd-one brief, how the odd sentence is told apart.
3. Each brief whose parent has more than one join by a pointing word alone, and which joins the made one must earn by sense instead.
4. That rule 6's fixed parts are unchanged, and how you checked it.
5. Whether `check-made.ts` changed (rule 7); the test, failing before and passing after.
6. That you opened nothing rules 4 and 8 forbid, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

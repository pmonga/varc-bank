# Report on 0222-the-fact-lists-of-the-seven-2024-s2-standalones.md

- started: 2026-12-18T17:21:14Z
- finished: 2026-12-18T17:25:39Z
- exit code: 0
- main before: a1a9836a · main after: 63100dc5
- permission mode: auto

## The agent's report

# Report: note 0222, the fact lists of the seven standalone questions of CAT 2024 slot 2

The seven lists are written and merged to `main`. Every claim is marked true, no text was changed, and no question needs to be made again.

## 1. Merge
- Branch `work/0222-facts-2024-s2-alone` is merged to `main` with merge commit `63100dc5`. Both the branch and `main` are pushed.
- There are eight commits: one list each for q16-1 (`9a0598b4`), q17-1 (`e10c4d50`), q23-1 (`a2c889a0`), q05-1 (`ade52bc5`), q15-1 (`5abe1e8c`), q22-1 (`3e58dbd0`) and q24-1 (`6370ded6`), then `BANK_STATUS.md` (`fdc0e4b4`).
- Before starting I checked that 0217 is on `main` (`grep -c` gave 1) and that none of the seven already had a `facts` list.

## 2. Each question
In every case below, the text says plainly that its case is made up, so all seven are `made_up: true`. No claim comes from a choice. Nothing was cut, said less or marked "make again".

| Question | Claims | True / not sure / false | How the text says it is made up |
|---|---|---|---|
| q16-1 | 0 | 0 / 0 / 0 | "an imagined hill country"; a `none` line says why there is nothing to list |
| q17-1 | 3 | 3 / 0 / 0 | "an invented valley" |
| q23-1 | 3 | 3 / 0 / 0 | the institute is "as imaginary as" its town, so its study, figures and quotation are not listed |
| q05-1 | 4 | 4 / 0 / 0 | "imagined city" |
| q15-1 | 2 | 2 / 0 / 0 | "an imagined town" |
| q22-1 | 1 | 1 / 0 / 0 | "the milliner this piece invents" |
| q24-1 | 3 | 3 / 0 / 0 | "an imagined country"; all five sentences were read, the odd one too |

In total: 16 claims, all true.

The claims are general facts of how the world works, each in one line of our own words:
- **q17-1:** water wearing stone below falls.
- **q23-1:** self-talk, and whether the text's bold verdict on it is fair. The bold verdict is listed as a framed overstatement: the text itself says at once that it claims too much, and that framing was judged true.
- **q05-1:** where mosquitoes breed, how they are fought, and frogs losing a drained pond.
- **q15-1:** how fireworks are made and fired.
- **q22-1:** how a felt hat is shaped on a block.
- **q24-1:** embers starting fires, the causes of great fires, and how putting out every small fire lets fuel build up.

## 3. Claims not marked true
None.

## 4. Choice claims left off the list (rule 5)
- **q05-1:** choices 1 to 4 speak only of the made-up city's board and state no general claim (note 0127).
- **q15-1:** choices 1 to 4 speak only of the made-up town's makers and designers (note 0127).
- **q22-1:**
  - Choices 1 to 3 speak only of the made-up milliner's case and her views (note 0127).
  - Choice 4 reports a view as the milliner's; it states no claim of the world as true. Its overstatement of her view is the very reason it is wrong (note 0119).

## 5. Text changes
None. No `word_count`, `version` or `updated` changed, and the closeness check still passes.

## 6. Questions holding a "make again" claim
None.

## 7. Does any text retell a real story? (rule 7)
- **q16-1:** No. It tells how a craft spread among herders and carvers, and I know no real history it follows.
- **q17-1:** No. It is a general puzzle of stone worn down below falls, with no real case behind it.
- **q23-1:** No. It is in the general style of a light science column, but no known study's design is retold.
- **q05-1:** No. It describes ordinary city mosquito control, not one real city's history.
- **q15-1:** No. It is a general clash between two trades.
- **q22-1:** No. It is a general craftsperson's view.
- **q24-1:** No. It takes a real general debate (putting out every small fire, against blaming the weather), but tells no event, person or date. The debate's general claims are listed and judged true.

## 8. What I opened
- I opened only what rule 2 allows: the seven questions, `made/RULES.md`, the code (`check-made.ts` facts rules), the `facts` of `made-2025-s2-q17-1` and `made-2025-s2-q23-3`, and q16-1's solution, after its list was written.
- I opened no past passage, question or record, nothing in `past_papers/`, no brief, nothing in `checks/` or `study/notes/`, no other made unit, and no part of 0217's report or scratch files.
- **One slip:** I printed the last three lines of `BANK_STATUS.md` (0219, 0220, 0221) to copy the shape of a status line. The note said to read no line but the `grep -c`. It had no bearing on the lists.

## 9. Tests and checks
- **Before:** `npm ci`, `npm run types` and `npm test` (500 passed) all ended with 0, as did `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy`.
- **After:**
  - `types` ended with 0, and `npm test` gave 500 passed, exit 0.
  - `check-made` ended with 0. It prints none of the seven as without a list; the only unit it lists is `made-2024-s1-p3-3` (not this note's). It prints no unit as holding a claim to be made again.
  - `made-blind.ts --draft` ran: 10 units, 16 items (2 sets of 4, plus 8 standalone). The sheet was kept only in `scratch-0222/`.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
  - `made-active.ts --dry` would write 0 files. Made units stand at 37 active, 0 validated, 10 draft.
  - `git diff main --stat` showed only the seven `metadata.json` files and `BANK_STATUS.md`.
- No run failed, and nothing was left unrun.

## What is not done, and what I need
Nothing is left from this note, and I need nothing.

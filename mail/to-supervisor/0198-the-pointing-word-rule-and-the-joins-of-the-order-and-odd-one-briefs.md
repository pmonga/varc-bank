# Report on 0198-the-pointing-word-rule-and-the-joins-of-the-order-and-odd-one-briefs.md

- started: 2026-12-18T13:44:02Z
- finished: 2026-12-18T13:49:33Z
- exit code: 0
- main before: e8fa897 · main after: 6db1a33
- permission mode: auto

## The agent's report

# Report on note 0198: the pointing-word rule and the joins of the order and odd-one briefs

All of the note's work is done, merged to `main` and pushed, and every check passes. 0197 was on `main` (`grep -c` gave 1).

## 1. Merged
- `2e13f01`: the two lines added to `made/RULES.md`, under "The answer and the choices", word for word as the note gives them.
- `08730f3`: the nine briefs mended.
- `7f247dd`: one line in `BANK_STATUS.md`, counts only.
- `6db1a33`: the merge commit on `main`. The branch `work/0198-pointer-rule-and-joins` and `main` are both pushed.

## 2. The briefs mended
I found them by code: 9 briefs have the kind `order-sentences` or `odd-one-out`. A "join" here means a join between two neighbouring sentences: 3 in an order brief, and 3 among the four kept sentences in an odd-one brief. The opener line now says how the sentence is known to open; it is not counted as a join.

| Brief | Kind | `joins` lines | `pointer_joins` | How the odd sentence is told apart |
|---|---|---|---|---|
| 2025-s1-q19 | order | 4 | 0 | – |
| 2025-s2-q24 | order | 4 | 2 | – |
| 2025-s3-q06 | order | 4 | 1 | – |
| 2024-s1-q04 | odd one out | 5 | 1 | by sense |
| 2025-s1-q17 | odd one out | 5 | 0 | by sense |
| 2025-s1-q18 | odd one out | 5 | 0 | by sense (a conclusion word with no reason in the set helps, but no pointer is missing) |
| 2025-s2-q22 | odd one out | 5 | 0 | by sense |
| 2025-s3-q07 | odd one out | 5 | 1 | by sense |
| 2025-s3-q14 | odd one out | 5 | 1 | by sense |

No odd sentence is told apart by a missing pointer. Each odd-one brief now also says that the made one must be told apart by sense.

Whether a join rests on a pointing word alone is my own judgement, made by the note's test: could it be solved by pointing words alone? I marked a join "by sense, with a pointing word that does not settle it alone" wherever another sentence could also take the pointer. The closest calls were 2025-s1-q18 (two bare pointers, which I marked as not settling the join alone) and 2025-s3-q06 (its second sentence, which I marked as resting on a pointing word alone). The supervisor may judge these differently.

## 3. A parent with more than one join by a pointing word alone
Only 2025-s2-q24 (2025, slot 2, q24) has more than one. Its second sentence may stay joined by its pointer. The made one must earn the join of the closing list by sense instead: the list's pointer may stay, but another sentence must offer a set it could also land on, and the members must be things only the process could give off.

## 4. The fixed parts are unchanged
- A script removed `joins` and `pointer_joins` from each of the 9 briefs, kept the count of `joins` lines, and printed the rest. Its output before and after is byte for byte the same (`cmp`).
- A second script confirmed that every old `joins` line is kept unchanged at the start of its new line: 0 differ.
- `git diff main --stat` shows only the files rule 9 allows.
- One wording was softened for grain before the commit, in 2025-s1-q19's third join.

## 5. `check-made.ts`
It did not change. It does not refuse a field it does not know, and it passed with `pointer_joins` in place. So no test was added.

## 6. What I opened
- For the parents I read only our own `question.json`, `solution.json` and `css.json` of the 9 questions (and their sentences, through `question.json`).
- I did not open `past_papers/raw/`, `past_papers/raw-keys/`, any key page or explanation, `made/questions/`, `made/passages/` or `checks/made/`.
- I read no line of `BANK_STATUS.md` except the 0197 line, which I looked at only to match its form.
- No request went to any site.

## 7. Tests and checks
- **Tests:** 500 passed before and 500 after. `npm test` was never piped into another command.
- **Before any change:** `npm ci`, `npm run types`, `npm test`, `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all passed (exit 0).
- **After, the gate:**
  - `npm run types`: 0.
  - `check-made`: 0, with 38 briefs and 28 made units.
  - `check-notes`: 0.
  - `lists --check`: 0.
  - `pastpapers/check`: 0.
  - `check-copy`: 0.
  - `made-active --dry`: would write 0 files (28 active).
- There was no failing run.

**Not done, by the note's own plan:** the three order questions are not made again; a later note does that. Scratch files are in `scratch-0198/`, untracked.

**Needed:** nothing.

# Report on 0064-the-key-reader-reads-a-direction-line-set-apart.md

- started: 2026-12-17T18:16:35Z
- finished: 2026-12-17T18:23:02Z
- exit code: 0
- main before: 7cfbeb8 · main after: ed3ca42
- permission mode: auto

## The agent's report

# Note 0064 report: the key reader now reads a direction line set apart

## 1. What happened
- Merged to `main` with a merge commit (`ed3ca42`) and pushed. The branch `work/0064-key-direction-line` is pushed too.
- Commits:
  - `86c7f44`: the test and the mend.
  - `cf6f855`: the key files.
  - `98337ad`: the records.
  - `d05085f`: the compare files.
  - `21e50ec`: `BANK_STATUS.md`.
- Both 0058 and 0063 were merged on `main` when I began, so 2018 slot 1 was in scope.

## 2. The rule and the test
- **The rule:** some questions match none of ours surely, neither in their passage nor alone. If such a question sits under a block their page sets as a passage, and that block matched none of our passages surely, I join the block before the question's words. Then I try the question once more among ours that stand alone. The rule looks only at where the text sits on the page, never at what it says. The bar (0.8) and margin (0.2) are unchanged.
- **Why a second try, not always joining:** joining only after the first try fails means every match made before stays exactly as it was. That is how the other key files keep their bytes.
- A block left out because two of their passages matched one of ours is not joined.
- **The test that failed before:** `tests/keys.test.ts` › "keys a typed question whose direction line their page sets apart: the block that matches none of our passages is joined before it". It runs on a made-up page where every word is made up. Before the mend the key was null; after it, the key is right.
- Two guard tests were added. They pass before and after: no block means nothing is joined, and a block that matches one of our passages is not joined.

## 3. Each changed paper

**2019 slot 2:** 2 newly keyed, 0 still without a key.

| Question | Score | Margin | Result |
|---|---|---|---|
| q17 | 1.0 | 0.494 | agrees with ours, not sure; validated |
| q18 | 1.0 | 0.511 | differs: ours 4231 (not sure), the key's 2431 |

**2018 slot 1:** 3 newly keyed, 1 still without a key.

| Question | Score | Margin | Result |
|---|---|---|---|
| q02 | 0.914 | 0.432 | agrees with ours, sure; validated |
| q04 | 1.0 | 0.523 | differs: ours 1 (not sure), the key's 2 |
| q21 | 0.927 | 0.423 | agrees with ours, not sure; validated |

- 2018 slot 1 q16 is still without a key: the choice their page marks matched none of ours surely (weak). That has another cause and is not this note's.
- In all five, the numbered sentences matched with a lowest score of 1 and a smallest margin of 0.7 or more.
- The first site has 0 clashes with 2iim in both papers.

## 4. Proof that nothing else changed
- I took the sha256 of all 21 key files before and after. 19 are the same bytes, including all six 2020 files, so none of the 4 unkeyed 2020 questions got a key.
- Only 2018 slot 1 and 2019 slot 2 changed. In each, the top fields and the list of question ids are the same. Every entry is identical except the 5 that had no key before.
- A second run of each program gave the same bytes:
  - `read-keys.ts` over all 21 papers;
  - `key.ts` and `key-compare.ts` for the 2 changed papers.

## 5. Totals over the 21 keyed papers

| | Agree | Differ | No key |
|---|---|---|---|
| All | 497 | 38 | 5 |
| Sure | 422 | 13 | |
| Not sure | 75 | 25 | |

- 480 are validated.

## 6. Text of the site's pages
None was printed or read: no explanation, hint or solution. I printed only word counts, scores, our ids and the answer values in our numbering. No request was made to any site.

## 7. Checks
- At the start, all passed: `npm ci`, types, 224 tests, `check.ts`, `check-copy.ts`, and `check-records --solved` for all 21 solved papers.
- At the end, all passed:
  - `npm run types`.
  - `npm test`: 227 passed. No test was removed or loosened.
  - `check.ts` and `check-copy.ts` both ended with 0.
  - `check-records --solved` ended with 0 for all 21 papers.
  - `git ls-files past_papers/raw-keys` is empty.
  - `git diff main -- questions` shows only the 5 `metadata.json` files.
  - `git diff main -- passages` is empty.
  - `.gitignore`, `config/` and `fetch.ts` are unchanged.
- Nothing the note named was left unrun.

## What is not done, and what I need
- Nothing is settled. These differ and are listed for a person: 2018 slot 1 q04, and 2019 slot 2 q18.
- 2018 slot 1 q16 and the 4 unkeyed questions of 2020 are still without a key.
- I need no decision now.

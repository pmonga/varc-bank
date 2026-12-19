# Report on 0235-the-two-fable-trial-sets-answered-blind-a-first-time.md

- started: 2026-12-19T02:53:49Z
- finished: 2026-12-19T02:58:07Z
- exit code: 0
- main before: a3d58df5 · main after: f436431d
- permission mode: auto

## The agent's report

# Report: note 0235, trial blind 91

I answered both Fable trial sets blind, and all 8 answers agree with the makers' answers. The work is merged to `main` and pushed (merge `f436431d`).

**1. Commits** on `work/0235-trial-blind-91`, cut from `main`:
- `5770e73c`: the blind answers, committed first and alone (`trial/fable/checks/blind-91.json`).
- `0db6927e`: the compare (`trial/fable/checks/compare-91.json`, with `"sheet": "draft"`).
- `463f89f8`: one line in `BANK_STATUS.md`, counts only.

**2. How I stayed blind**
- The stop checks were all clear before I began:
  - `BANK_STATUS.md` has a 0234 line, found with `grep -c` only.
  - `trial/fable/checks/` was empty on `main`.
  - Since `545ef2be`, only the two 0234 commits touched `trial/fable/made`.
- I built the scratch root with `git archive` and copied the 2 passage folders and 8 question folders in with `cp -r`. I listed folder names with `ls` and never opened a file in them.
- For the answers I read only the draft sheet. It showed only the passages, the question texts and their choices: 2 sets and 8 questions.
- The note's "count the `--- set` lines" gives 8, because those lines mark the questions. I counted the 2 sets by their `=== set` lines.
- Of the code, I read only the parts of `made-blind.ts` that give the sheet's layout and the blind file's shape. I opened no blind file, nothing of rule 3, no web page, and nothing by mistake.
- One departure from CLAUDE.md, made on purpose: I did not read `BANK_STATUS.md` at the start, even though CLAUDE.md says to. Rule 3 of the note forbids reading it before the answers are committed. After that commit I read only its last five lines, to place my own line.
- Before committing, I checked the whys and doubts against the sheet: no run of eight words in a row. The compare's own check also passed.

**3. Results:** 2 sets and 8 questions on the sheet: 8 agree, 0 differ, 0 not sure. For `made-2025-s3-q12-91` I marked "sure" but wrote down a doubt about one other choice. The compare shows it agreeing, so per rule 8 I opened no trial question afterwards.

**4. Checks**
- **Before any change:** `npm ci`, `npm run types` and `npm test` (500 passed) all passed. So did `check-made`, `check-notes`, `lists --check`, `pastpapers/check` (24 papers) and `check-copy`, each ending with 0.
- **check-made output:** it printed only unit ids and other counts, with no choice and no answer.
- **The gate:**
  - `npm run types` passed.
  - `npm test` passed 500 of 500, run after deleting `scratch-0235/root/`. I read its exit code directly, without a pipe.
  - The compare ended with 0.
  - `git diff main --stat` showed only the three files rule 11 allows.
  - `check-made` ended with 0 on the same 46 units. `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
  - `made-active --dry` would write no file: 46 active, 0 validated, 0 draft.
- No run failed. Every check the note names was run.

**Not done:** trial blind 92 and the side-by-side reading are for the next note. I need nothing.

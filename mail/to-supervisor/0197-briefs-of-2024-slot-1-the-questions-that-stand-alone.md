# Report on 0197-briefs-of-2024-slot-1-the-questions-that-stand-alone.md

- started: 2026-12-18T13:37:57Z
- finished: 2026-12-18T13:43:57Z
- exit code: 0
- main before: ba1682e · main after: e8fa897
- permission mode: auto

## The agent's report

# Report: note 0197, briefs of the standing-alone questions of CAT 2024 slot 1

Note 0196 is on `main` (`grep -c` found 1 line). The tree was clean apart from old scratch folders.

**1. Merged.** The branch `work/0197-briefs-2024-s1-alone` is merged to `main` with a merge commit, and both are pushed.
- `676bba9`: the seven briefs.
- `0254f4f`: `BANK_STATUS.md`, one line.
- `e8fa897`: the merge.

**2. The briefs**

| Parent | Kind | Sentences | Traps |
|---|---|---|---|
| 2024-s1-q01 | place-sentence | 7 | 3 |
| 2024-s1-q02 | summary | 5 | 3 |
| 2024-s1-q04 | odd-one-out | 5 | 4 |
| 2024-s1-q09 | summary | 6 | 3 |
| 2024-s1-q10 | place-sentence | 6 | 3 |
| 2024-s1-q19 | summary | 6 | 3 |
| 2024-s1-q24 | place-sentence | 8 | 3 |

That is 22 traps in all.

**3. `parent_doubt`: none.** All seven were solved "sure", and the key agrees with each, so none needed a `parent_doubt` or a `parent_close`.

**4. The list of parents matches the note.** I checked it against the code's rule 2 (status, `checks/for-a-person.json`, re-solved after the key, stands alone). Rule 2 allows q01, q02, q04, q09, q10, q19 and q24. It blocks q03, which is on the list for a person, is still "solved" and not validated, and was re-solved after its key was read.

**5. Briefs written again**
- **q09, once.** The five-word test found 3 runs, all from one line. I wrote the whole brief again in other words, and the check then passed.
- **Rule 4 (one line could give away the subject):**
  - q01, `joins` (the long line and the harm line), `traps` choice 2, and the gap names that point to them: now said by role, so they no longer point to a trade-route subject.
  - q10, `joins` (the given sentence and the closing comparison), one step, `right_answer`, and `traps` choices 1 and 4: the two household images are now said only as "a familiar kind".
- **Rule 5 (the brief read whole):** q24's lines together could spell out one real history of an art. While drafting I left out the event, the year, how long it lasted and the other field's famous figures. The lines left are general enough to fit many histories.

**6. Nothing forbidden was opened.** I did not open `checks/made/`, `made/questions/`, `made/passages/`, `past_papers/raw/`, `past_papers/raw-keys/`, any key page or any explanation. I read only `questions/2024-slot1/` (our own records), `made/RULES.md`, earlier briefs, `check-made.ts`, `study/knowledge.md` and `checks/for-a-person.json`, which the rule-2 check reads.

**7. Tests and checks**
- **Before:** `npm ci`, `npm run types` and `npm test` (500 passed) all passed. So did all five scripts: `check-made` (31 briefs), `check-notes`, `lists --check`, `pastpapers/check` and `check-copy`.
- **After:** `npm run types` passed; `npm test` passed 500, with its exit code read directly, not through a pipe.
  - `check-made` exits 0 with 38 briefs.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each exit 0.
  - `git diff main --stat` shows only the seven new briefs and `BANK_STATUS.md`.
- **Failing runs:** apart from `check-made` on the first draft of q09, which is the rewrite in point 5, none.
- **Not run:** nothing the note names was skipped. My scratch scripts are in `scratch-0197/`.

**Not done:** nothing. I need no decision.

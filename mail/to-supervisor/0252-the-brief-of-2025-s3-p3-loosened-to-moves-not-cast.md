# Report on 0252-the-brief-of-2025-s3-p3-loosened-to-moves-not-cast.md

- started: 2026-12-19T05:50:06Z
- finished: 2026-12-19T05:53:29Z
- exit code: 0
- main before: 6cf0a265 · main after: 6aab0c59
- permission mode: auto

## The agent's report

# Report: note 0252, the brief of 2025-s3-p3 loosened

## 1. Merged and pushed
Merged to `main` with a merge commit, and pushed. `main` matches the remote.
- `61122917`: the brief.
- `8f411787`: `BANK_STATUS.md`, one line, counts only.
- `6aab0c59`: the merge.

0251 was on `main` before I started (`grep -c` gave 1). I read only the last three lines of `BANK_STATUS.md`.

## 2. What changed in the brief
- **`note`:** now `"0252"`.
- **`kind_of_writing`:** a kind of book went, and a cast word for the plan ("rule") went. It now says how the text moves. Word count went from 18 to 20.
- **`reading_weight`:** a public-life word ("official terms") and a cast phrase ("named bodies") went. It is now "many dates and names", the weight, and the count of hard words.
- **`features` (4 of 4):** the cast went ("ruling body", "first group", "draft", "older rule"). In their place: the side with the say over a shared thing, the side that uses it, and the earlier and later plans. "Passed" or "in force" became "adopted" or "in use". Feature 1 now also states the two charges and the first side's answer, as the note asked.
- **`steps`:** cast words went in all 4 questions.
- **`asks`:** changed in q19 and q20 ("rules" became "plans", "reform" became "change").
- **`right_answer`:** cast words went in all 4 questions.
- **Traps:** 6 of the 12 trap lines changed. Each trap's `parent_choice` and `fault` are the same.

## 3. Rule 4, checked by code
`scratch-0252/rule4.py` compared the old brief (from `main`) with the new one. It made 77 comparisons, 0 differ, and it exits with 0. It compared:
- `id`, `of`, `status`, `words`, `paragraphs` and `tone`
- the list of keys, in order
- the count of features, and each feature's position
- the count of questions, and each question's keys, `parent`, kind, skills, knowledge and form
- the count of traps, and each trap's keys, `parent_choice` and `fault`

## 4. Rule 9's word search
- **Before:** 24 found in the old brief.
- **After:** 0 found. The script exits with 0.
- `tone` still holds "ruling body". `tone` is outside the search and stays as it was under rule 4.

## 5. Rule 6: three walks of life outside public life
- a covered market
- a family firm's workshop
- a sports club's ground

## 6. What I opened
I opened only what rule 2 allows:
- `made/RULES.md`
- the brief
- the four loosened briefs
- our records of 2025 slot 3 passage 3 and q17 to q20, with our own solutions

I did not open `made/passages/`, `made/questions/`, `checks/made/`, `trial/`, any kept page, or any key or explanation. One slip: a `find` command printed the name of one folder under `made/questions/`. I did not open it.

## 7. Tests and checks
- **Before the change:** `npm ci`, `npm run types` and `npm test` (500 passed) all passed. So did `check-made` (46 briefs, the old brief among them), `check-notes`, `lists --check`, `pastpapers/check` (24 papers) and `check-copy`. All ended with 0.
- **After the change (the gate):** all of these ended with 0:
  - `npm run types`
  - `npm test`: 500 passed
  - `check-made`: 46 briefs, the same count as before
  - `check-notes`
  - `lists --check`
  - `pastpapers/check`
  - `check-copy`
  - `made-active --dry`: it would write 0 files; made units are 46 active, 0 validated, 0 draft
  - the rule 8 and rule 9 scripts
- **Changed files:** `git diff main --stat` showed only the brief and `BANK_STATUS.md`.
- No run failed, and every check the note names was run.

## Not done, and what I need
- The set is not made again from this brief. That is for a later note.
- `made-2025-s3-p3-1` stays active and untouched.
- I need nothing.

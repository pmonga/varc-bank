# Report on 0094-the-uses-of-s-apply-idea-read-against-its-line.md

- started: 2026-12-18T02:14:20Z
- finished: 2026-12-18T02:24:14Z
- exit code: 0
- main before: 989267a · main after: f63b8a3
- permission mode: auto

## The agent's report

# Report: note 0094, the uses of `S-apply-idea` read against its line

## 1. Merged, with one change beyond the note's file list

- 0091 is on `main` (7aaa561). All start checks passed before I changed anything.
- Branch `work/0094-apply-idea-read`. Merged to `main` with a merge commit (f63b8a3), and both pushed.
- The commits:
  - fd9cffb: the test (7 of 7 failed before the check)
  - e0d1f05: the check in `lists.ts`
  - f2ab889: the list and the 14 moved records
  - d530b9b: `BANK_STATUS.md`
- **Two more files changed than the note allowed:** `docs/For_the_reader.md` and `tests/for-the-reader.test.ts`.
  - Why: the existing reader test failed on the new `checks/apply-idea-read.json`. That test fails on any file under `checks/` that the page does not name.
  - What I did: I named the new file and its fields on the page, and added the new file to the list of files the test knows. This adds to the test; it does not loosen it.
  - The note says nothing else may change. The code requires this change, so I followed the code and am reporting it here.

## 2. Counts

- Read by code: **54 questions name the skill; 50 of them in their first way** (the same as 0086).
- **38 fit, 14 moved, 2 not sure.**
- Moved: 7 to `S-locate-and-read` and 7 to `S-supported-or-not`.
  - 11 of the 14 were first ways.
  - 3 were not first ways: 2019 slot 2 q14, 2021 slot 3 q02 and 2022 slot 2 q02.
- In 8 of the moved records the new skill was already in the way, so `S-apply-idea` was just removed.
- No knowledge was changed. Both new skills rest on the same two knowledge entries as `S-apply-idea` (`K-question-stems`, `K-choice-faults`).
- Each moved record: version 2 → 3, one review line naming 0094. The answer, sure, doubt, status, kind and key are unchanged; I checked this by code.

## 3. The moved and not-sure questions

**Moved to `S-locate-and-read`:**
- 2017 slot 1 q23: the explorers are named in the passage; the answer joins what it says of them to its account of the church maps.
- 2017 slot 1 q25: all four kinds of map are named, each with its reason.
- 2019 slot 2 q08: every argument in the choices is in the passage; she sorts the firms' own case from the critics' charge.
- 2019 slot 2 q14 (second way): every reason is in the passage; the answer is a cost the last paragraph names.
- 2020 slot 1 q09: cutting cloth to pay a small sum is the passage's own case.
- 2020 slot 1 q25: the faster sites and the chance of who settled first are both in the passage.
- 2022 slot 2 q15: all four animals are named in the passage.

**Moved to `S-supported-or-not`:**
- 2018 slot 1 q31: the passage names the blocked laws on producers and the lax legal frame.
- 2019 slot 2 q23: the critics and their charge are in the passage; she judges which claim their view supports.
- 2021 slot 1 q11: the marks of utopia are listed in the passage; she checks which choice restates them.
- 2021 slot 3 q02 (second way): quantum computers and grandfather clocks are both named.
- 2021 slot 3 q17: robots healing inside the body is the passage's own stated hope.
- 2022 slot 2 q02 (second way): each part of the teaching in the choices is named in the passage.
- 2024 slot 2 q19: the legend and its tie to scarcity and price are in the passage.

**Not sure (left as they are):**
- 2021 slot 1 q07: the passage names food and eco travel as cases today; the choices are close to these but not the same.
- 2024 slot 2 q09: the right choice is a risk the passage names, but the other choices are new measures judged by the idea.

## 4. Skill counts after

| Skill | Any way (before → after) | First way (before → after) |
|---|---|---|
| `S-apply-idea` | 54 → 40 | 50 → 39 |
| `S-locate-and-read` | 287 → 287 | 241 → 242 |
| `S-supported-or-not` | 205 → 207 | 117 → 120 |

## 5. The skill's line in `study/skills.md`

It still reads right. All 38 that fit, and both not-sure questions, read against it cleanly; I did not change it.

## 6. Tests and checks

- `npm test`: 306 → **313**, all pass.
- `npm run types`: 0.
- `lists.ts --check`: 0. `lists.ts` run twice gives the same bytes.
- `for-a-person.ts --check`: 0.
- `check-notes.ts`: 0.
- `pastpapers/check.ts`: 0.
- `check-copy.ts`: 0.
- `check-records.ts --paper <p> --solved`: 0 on all 24 papers.
- The new check sits in `lists.ts --check`. It ends with 1 when:
  - a question that names the skill is not in the list;
  - a question marked "no" still names it;
  - an entry is not in shape (a fit other than the three, a missing or unknown target skill, a why over 25 words, an id listed twice, totals that do not match).

**Not done or not checked:**
- The fit/not-fit calls are my own reading. Nobody else has checked them.
- No site, kept page or key page was opened.
- Scratch files are in `../scratch-0094/`, outside the repo and not committed.

**What I need:** a person to decide the 2 not-sure questions, and to confirm the reader-page change in point 1.

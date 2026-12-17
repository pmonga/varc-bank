# Report on 0087-for-the-reader-what-each-field-means.md

- started: 2026-12-17T20:57:27Z
- finished: 2026-12-17T21:06:12Z
- exit code: 0
- main before: 8d084bc · main after: eb68882
- permission mode: auto

## The agent's report

# Report: note 0087, the page for the reader

## What happened
- **Merged to `main` and pushed** (merge `eb68882`). Note 0082 is on `main`, and so are 0083 to 0086. The page describes what they added: the second site's key in the records, the re-solves, and the lists proposed in `study/`.
- Commits on `work/0087-for-the-reader`:
  - `2722905`: the new test, which failed because the page was not there yet.
  - `c08a51c`: `docs/For_the_reader.md`.
  - `8186295`: one line in `BANK_STATUS.md`.
- No record, check, config or code was changed. Nothing was fetched from any site, no kept key page was opened, and `CLAUDE.md` and the design page were not touched.

## 1. Field paths named on the page: 176, in 11 kinds of file
| Kind of file | Paths |
|---|---|
| question | 15 |
| solution | 12 |
| css | 16 |
| metadata | 26 |
| passage | 10 |
| reading | 6 |
| key file | 21 |
| key-compare | 40 |
| order-pairs | 4 |
| second-solve | 8 |
| compare | 18 |

## 2. The closed sets, with the number of records holding each value
- **`status`:** validated 566, solved 76, draft 0, active 0.
  - The 76 solved: 7 have no key, 30 still differ from the key, and 39 now agree but were re-solved after the key was read, so only a person can validate them.
- **`sure`:** sure 503, not sure 139. 144 records have a `doubt`, including 5 that are sure.
- **`answer_form`:** choice 531, typed 111. Choices are numbered "1" to "4" by position.
- **`area`:** RC 438, VA 204.
- **`kind`:** 13 kinds are used, with counts on the page. `complete-paragraph` has 0.
- **`key.from`:** 2iim 635, none 7, "the kept page" 0.
- **`key.agrees_with_ours`:** true 605, false 30, null 7. `key.official` is false in all 642.
- **`review[].by`:** agent 712, code 566, person 0.
- **`reading_needed`:** 19 / 177 / 173 / 172 / 101. **`closeness`:** far 109, near 426, very near 107.
- **`matched.how`** in the key files has 5 values: 426 / 196 / 11 / 5 / 3.
- **`result`** in key-compare: agree 605, differ 30, no key 7.

## 3. The test
- `tests/for-the-reader.test.ts` collects every field path in `questions/`, `passages/`, `checks/` and `past_papers/keys/`. It fails if a path is missing from the page's section for its file, or if a file is of a kind it does not know.
- It failed before the page existed and passes now. Test count went from 238 to 240.

## 4. Where the code and earlier notes or the design differ (the page follows the code)
- **Statuses:** the design copy names draft, validated and active. The code adds "solved", and the check allows "active" on the same terms as "validated", though nothing sets it.
- **Where an answer rests:** the design says "which lines"; the code keeps paragraph numbers.
- **Key file name:** this note calls it `keys/<paper>.json`; the real name is `<year>-slot<slot>.json`.
- **`version`** is not a count of the review entries. It goes up when code validates a record, when a re-solve after the key rewrites it, and when code then writes that key again.
- **`checks/<paper>/compare.json`** (2025 only) is a record of its day: 5 of its 72 first answers are no longer the record's answer.

## 5. For the planning chat
- For the 204 questions that stand alone, `rests_on.paragraphs` is always `[1]`. The code only asks for whole numbers from 1. I wrote it as "the question's own words taken as one". Please confirm that reading.
- 5 records are "sure" but still have a `doubt`. I described that as allowed. Please confirm.
- In `second-solve.json`, `doubt` is sometimes an empty string (36 records), and I wrote that it means "none".
- On what a student is shown: the design copy says students see past papers, while the QA ruling says only our own questions are shown. I wrote both as they stand and left the question open, as the note asks.

## 6. Checks
| Check | Result |
|---|---|
| `npm ci` | 0 |
| `npm run types` | 0 |
| `npm test` | 240 passed |
| `check.ts` | 0 |
| `check-copy.ts` | 0 (2,893 files) |
| `check-records --solved`, all 24 papers | 0, before and after |
| `git diff main --stat` | only the page, the test and `BANK_STATUS.md` |

Not run: `lists.ts --check`, `key.ts`, `key-compare.ts` and `compare.ts` (none of them was needed). The scratch folder `scratch-0087/` was never committed and has been removed.

## What is not done, and what I need
Nothing from the note is left undone, and I need no decision to go on. The open questions above are for the planning chat to answer when it reads the page.

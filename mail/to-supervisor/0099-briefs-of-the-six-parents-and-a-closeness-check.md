# Report on 0099-briefs-of-the-six-parents-and-a-closeness-check.md

- started: 2026-12-18T03:05:15Z
- finished: 2026-12-18T03:21:25Z
- exit code: 0
- main before: 1e1b468 · main after: f5aceb7
- permission mode: auto

## The agent's report

# Report: note 0099, briefs of the six parents and a closeness check

## 1. What happened

The note is merged to `main` with a merge commit (`f5aceb7`) and pushed. `main` was after `e17627b` when I started.

One fault of mine: after the merge, one run of the full `npm test` failed, and `main` was pushed anyway. My command piped `npm test` into `grep`, which hid the failure. The failure is in section 5.

The commits on branch `work/0099-briefs-and-closeness`:
- `633462d`: 0095's six units taken out (2 passages, 12 questions). Git keeps them.
- `4e3a02b`: the tests and the made-up bank.
- `f5fc317`: the changes to `check-made.ts`:
  - **The closeness check:** it fails a made unit on any shared run of five words, or a likeness of 0.23 or more.
  - **The brief check:** it fails a brief on five words of its parent in a row, or on a name of its parent. It also checks the brief's fields, its kind, its words and paragraphs, and that its traps cover the parent's wrong choices.
  - **The messages:** every message, old and new, names ids and numbers only. A value read from a made file prints only if it looks like an id; otherwise it prints "(not an id)".
- `f9b6b2d`: the six briefs.
- `40617a6`: the `BANK_STATUS.md` line.

`check-made` ends with 0 on a bank with no made unit, and with no `made/` folder at all. That needed no mend.

## 2. The six briefs

| Brief | Lines | Features or joins | Questions | Traps |
|---|---|---|---|---|
| 2025-s1-p1 | 169 | 6 features | 4 | 12 |
| 2025-s2-p1 | 169 | 6 features | 4 | 12 |
| 2025-s1-q19 | 44 | 4 joins | | 2 |
| 2025-s1-q18 | 55 | 5 joins | | 4 |
| 2025-s1-q11 | 50 | 5 joins | | 3 |
| 2025-s1-q16 | 49 | 5 joins | | 3 |

- The check finds no names and no five-word runs in any of the six.
- After the check passed, I reread them and made several lines more general where they still carried the parent's own logic.
- The 2025-s1-p1 brief says the parent's own solve of 2025-s1-q02 was not sure, so 0100's maker makes that answer plainly the best.

## 3. The likeness, and the control

**The likeness used:** for two sentences, 2 × (longest common subsequence of their word lists) ÷ (the words of both). For a unit, it is the mean, over its sentences of six words or more, of each one's highest likeness to any parent sentence of six words or more.

**The control:** no pair of past units reaches 0.23, so I did not stop.
- **Passages,** 336 ordered pairs over 24 papers: the highest is 0.220 (2018-s1-p2 against 2018-s1-p4). No pair shares a five-word run.
- **Standing alone, same kind,** 360 ordered pairs: the highest is 0.200 (2024-s3-q06 against 2024-s3-q08). No pair shares a five-word run.

7 past standing-alone questions have no direction line as their first line. The control kept their first line. The check itself always sets the first line aside, on both sides. If one of those 7 is ever a parent, its first sentence would not be compared.

## 4. 0095's six by the new check (read from git)

| Unit | Highest likeness | Shared five-word runs | Result |
|---|---|---|---|
| made-2025-s1-p1-1 | 0.254 | 1 | fail |
| made-2025-s2-p1-1 | 0.196 | 0 | pass |
| made-2025-s1-q19-1 | 0.325 | 1 | fail |
| made-2025-s1-q18-1 | 0.240 | 0 | fail |
| made-2025-s1-q11-1 | 0.362 | 2 | fail |
| made-2025-s1-q16-1 | 0.258 | 0 | fail |

## 5. Tests and checks

**Tests:** 387 before, 400 after. None was removed or loosened. 0095's tests run on the made-up bank, which now has a parent text with a name in it, and briefs.

**The gate, on the branch:** every check passed.
- `types` 0 and `npm test` 0 (400 of 400).
- `check-made` 0: no units, six briefs.
- `check-notes` 0, `lists --check` 0, `check` 0, `check-copy` 0.
- `check-records --paper <p> --solved` 0 on all 24 papers.
- `git diff main --stat` showed only `made/`, `check-made.ts`, its test, the made-up bank and `BANK_STATUS.md`.

**After the merge, on `main`:** `npm test` failed in 3 of 6 full runs. The first was the run after the merge, the one that pushed. I did not save its log. The two logged failures were the same test, timing out at 5 seconds: `tests/check-notes.test.ts`, "check-notes: the command > ends with 0 on a sound note and 1 on a faulty one". It starts `tsx` four times.
- This note did not touch `check-notes` or its test.
- Run alone, that test file passed twice on `main` and twice on the commit before the merge (`1e1b468`).
- The box's load average was near 11 on 4 cores at the time, from other work.
- I did not change the timeout.

**Not run:** the reader page test was not run alone. It ran inside `npm test`, and no file under `checks/` changed.

## 6. What is not done, and what I need

- 0100 makes the six again from the briefs.
- That `check-notes` test may need a longer timeout on this box, or a quieter box. That is for a note to decide.
- Nothing in the note went against `CLAUDE.md` or the design copy. No request was made to any site.
- My scratch files are in `scratch-0099/`, untracked.

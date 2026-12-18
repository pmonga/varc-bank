# Report on 0194-the-draft-sheet-answered-blind-a-twenty-first-time.md

- started: 2026-12-18T13:21:01Z
- finished: 2026-12-18T13:24:32Z
- exit code: 0
- main before: 6836bee · main after: 1a8445f
- permission mode: auto

## The agent's report

# Report: note 0194, blind session 21, then readings 20 and 21 side by side

**1. Merged.** I merged `work/0194-draft-blind-21` into `main` with a merge commit (`1a8445f`) and pushed both. `main` and `origin/main` match.
- **Blind answers, alone:** `97a080e`.
- **A second commit to the blind file:** `9bab13d`. The first compare run stopped with code 1. The `why` of alone 2 held 6 runs of eight words from the sheet's paragraph. I rewrote that one phrase in my own words; no answer and no "sure" changed. I found the runs by checking my file against the sheet I had already been shown, and opened nothing new to do it.
- **Then:** the compare (`dd36163`), the side by side (`95eac2a`) and `BANK_STATUS.md` (`fd5b517`).

**2. Blindness.**
- Before my answers were committed, I saw only:
  - the draft sheet;
  - the code of `made-blind.ts`, for the file's shape;
  - the code of the eight-word test in `check-*.ts`;
  - names listed by `git ls-tree`;
  - the 0191 and 0192 subject lines;
  - a count of the 0193 line in `BANK_STATUS.md`.
- I did not read `BANK_STATUS.md` at the start, even though `CLAUDE.md` says to read it first. Rule 2 of the note forbids it, so I kept to the note.
- I opened no file in `made/`, no earlier file in `checks/made/`, no `scratch-0*` folder, no `work/` branch and nothing on `mailbox`.
- The sheet held exactly 5 questions: their text, their choices and "typed answer", nothing else.
- I added my line to `BANK_STATUS.md` by code, after the 0193 line, without printing any line of the file.
- Nothing was opened by mistake. There was no web access.

**3. The draft sheet:** 5 items, 5 agree, 0 differ, 0 not sure.

**4. Readings 20 and 21:** all 5 items agree and are sure, for the record, blind 20 and blind 21. None part and none is "not sure":
- `made-2025-s2-q05-1`
- `made-2025-s2-q06-2`
- `made-2025-s2-q22-1`
- `made-2025-s3-q06-1`
- `made-2025-s3-q14-1`

Nothing parted, so rule 9 did not apply and I opened no made question. Nothing was validated and no made file changed.

**5. Checks:**

| Check | Before | After |
|---|---|---|
| `npm ci` | 0 | not rerun |
| `npm run types` | 0 | 0 |
| `npm test` | 0, 500 passed | 0, 500 passed |
| `check-made.ts` | 0, printed unit ids only | 0 |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |

- The compare ended with 1 on its first run (the eight-word runs above), then with 0.
- The side by side failed once, only because `compare-21.json` did not exist yet. After the compare, it ended with 0.
- `git diff main -- checks/made/` showed only the 3 new files, and `git diff main --stat` showed only those 3 plus `BANK_STATUS.md`.
- Nothing failed except the compare and side-by-side runs above, and every check in the gate was run.

**Not done:** validation, which is for a later note.

**Need:** nothing.

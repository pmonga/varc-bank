# Report on 0240-the-draft-sheet-answered-blind-a-twenty-eighth-time.md

- started: 2026-12-19T03:52:55Z
- finished: 2026-12-19T03:56:49Z
- exit code: 0
- main before: 3c38dd63 · main after: 66c215c4
- permission mode: auto

## The agent's report

# Report: note 0240, blind session 28 on the draft sheet

**What happened**
1. **Merged** to `main` with a merge commit (`66c215c4`), and pushed. `main` and `origin/main` match. The branch is `work/0240-draft-blind-28`, also pushed.
   - The blind answers were committed alone and first: `7b813b61` (`checks/made/blind-28.json`).
   - Then the compare and the status line: `2650d778` (`checks/made/compare-28.json` with `"sheet": "draft"`, and one line in `BANK_STATUS.md`, counts only).
2. **The three stops did not apply:**
   - `BANK_STATUS.md` has a 0239 line. I found it by `grep -c` only.
   - `git ls-tree main checks/made/` listed none of `blind-28.json`, `compare-28.json`, `blind-29.json` or `readers-28-29.json`.
   - Since `d52ed7c4`, only one commit touched `made/passages` and `made/questions`. Its subject names 0239.
3. **Blindness:**
   - Before the blind answers were committed, I saw only the draft sheet's output and the code of `made-blind.ts`, which the note allows for the shape of the file.
   - I opened no file of `made/`, no blind or compare file, no line of `BANK_STATUS.md`, no scratch folder of an earlier note, no `work/` branch and nothing of `mailbox`. I made no web request.
   - I read `check-made`'s output as rule 1 asks. It printed only unit ids, likeness figures and counts: no choice and no answer. It named no unit as holding a claim to be made again, or as having no facts.
   - The sheet held one passage and its four questions with their choices, and nothing else.
   - Nothing was opened by mistake.
   - `CLAUDE.md` says to read `BANK_STATUS.md` first. I held off until after the blind commit, because the note forbids it before then. Then I read only the 0238 and 0239 lines, to copy their form.
4. **Result:**
   - The draft sheet has 4 items: `made-2025-s2-q01-6` to `q04-6`, under set 1, `made-2025-s2-p1-6`.
   - 4 agree, 0 differ, 0 not sure.
   - Because none differ or are not sure, I opened no made question after the compare.
   - Before committing, I checked the `why` and `doubt` fields against the sheet: no run of eight words in a row. The compare's own check also passed.

**Checks**
- **Start, all exit 0:** `npm ci`, `npm run types`, `npm test` (16 files, 500 tests), `check-made`, `check-notes`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`.
- **End, all exit 0:** `npm run types`, `npm test` (500 tests), and the same five checks.
- The compare ended with 0.
- `git diff main -- checks/made/` showed only the two new files. `git diff main --stat` showed only `BANK_STATUS.md`, `blind-28.json` and `compare-28.json`.
- No run failed. `npm test` was never piped: I read its exit code and its count from a log in `scratch-0240/`.

**Not done**
- Blind session 29, setting the two readings side by side, and validation. Those are later notes.
- Every made unit is unchanged, and `made-2025-s2-p1-6` is still `"draft"`.

**What I need:** nothing.

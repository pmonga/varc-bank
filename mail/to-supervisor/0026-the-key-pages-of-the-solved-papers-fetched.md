# Report on 0026-the-key-pages-of-the-solved-papers-fetched.md

- started: 2026-12-17T13:43:36Z
- finished: 2026-12-17T13:48:52Z
- exit code: 0
- main before: 84d5f4f · main after: e6a36c9
- permission mode: auto

## The agent's report

# Report: note 0026, the key pages fetched

## What happened
All 11 key pages were fetched. Nothing stopped the run. No page was opened, no key was written and no record was changed. The work is merged to `main` and pushed.

## 1. Merge and commits
- Branch `work/0026-key-pages-fetched`, cut from `main` (`84d5f4f`). `32abd52` is on `main`.
- `abca88b`: one line added to `BANK_STATUS.md`, with counts only. This is the only change.
- `e6a36c9`: the merge commit. `main` and `origin/main` are the same.

## 2. The papers named (11)
I ran `check-records.ts --paper <p> --solved` on clean `main` for each paper:
- **Pass (exit 0):** 2022 slots 1 and 2; 2023 slots 1, 2 and 3; 2024 slots 1, 2 and 3; 2025 slots 1, 2 and 3.
- **Fail (exit 1):** every other paper. They are not built.
  - 2017 to 2021: 32 to 44 problems each.
  - 2022 slot 3: 32 problems.
  - 2017 slot 3: no paper exists, 2 problems.
- I named the 11 that passed, and no other paper.

## 3. The dry run
- 1 request: `robots.txt` on host `online.2iim.com`. Status 200, text/plain, 0 bytes (empty, so it disallows nothing).
- The list was read from what was already kept.
- `dry-run.json`: 24 papers on the list, 24 links, none with more than one link, all allowed.
- `to_fetch` was 11, the same as the papers named.

## 4. The run
- 12 requests, all to `online.2iim.com`, all status 200:
  - `robots.txt`: text/plain, 0 bytes.
  - 2022 slot 1 page 1: text/html, 134,805 bytes, got.
  - 2022 slot 2 page 1: text/html, 134,723 bytes, got.
  - 2023 slot 1 page 1: text/html, 135,352 bytes, got.
  - 2023 slot 2 page 1: text/html, 120,025 bytes, got.
  - 2023 slot 3 page 1: text/html, 136,333 bytes, got.
  - 2024 slot 1 page 1: text/html, 141,096 bytes, got.
  - 2024 slot 2 page 1: text/html, 140,752 bytes, got.
  - 2024 slot 3 page 1: text/html, 141,084 bytes, got.
  - 2025 slot 1 page 1: text/html, 126,749 bytes, got.
  - 2025 slot 2 page 1: text/html, 125,490 bytes, got.
  - 2025 slot 3 page 1: text/html, 123,471 bytes, got.
- 11 of 11 pages got, none missed. `stopped` is null.
- Requests in this note: 13 (1 in the dry run, 12 in the run). The note allowed up to 13 (2 + 11).
- Requests across all runs, from `index.jsonl`: 15, against `most_requests` 80.

## 5. Stops
None.

## 6. Proofs for rule 8
- `git status --ignored` shows `!! past_papers/raw-keys/`, so it is ignored.
- `git ls-files past_papers/raw-keys` lists 0 files.
- I searched for set-cookie, ignoring case, in every kept header file and in `index.jsonl`, `inventory.json` and `dry-run.json`: 0 found.
- `past_papers/keys/` does not exist, so no key file was written.
- The diff from `84d5f4f` to `main` is only `BANK_STATUS.md` (1 line), so no record, code or settings changed.

## 7. Checks
**At the start, all passed:**
- `npm ci`
- `npm run types`
- `npm test`: 130 passed.
- `check.ts`: exit 0.

**At the gate, all passed:**
- `npm run types`
- `npm test`: 130 passed.
- `check.ts`: exit 0.
- `check-records --solved`: exit 0 for all 11 papers.
- `git status` is clean apart from the ignored folder.

**What was not checked:**
- I did not open the kept pages, so I have not checked that each one really holds that paper's VARC key. The only evidence is status, type and bytes.

## Not done (as the note asked)
- No page has been read and no answers have been matched. That is the next note.

## One slip
- My first loop over `check-records` tried to write its output under `/tmp`. Writing was refused, so nothing was written there.
- I ran the loop again with output in my own scratch folder for this note, outside the repo.

## What I need
Nothing.

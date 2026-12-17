# Report on 0051-the-key-page-of-cat-2019-slot-1-fetched.md

- started: 2026-12-17T16:44:57Z
- finished: 2026-12-17T16:48:46Z
- exit code: 0
- main before: 7410074 · main after: 3cda28e
- permission mode: auto

## The agent's report

# Report: note 0051, the key page of CAT 2019 slot 1

**What happened:** I fetched the key page of 2019 slot 1 from the second site, and nothing more. No page was opened or read. No key file was written, no record was changed, and no code or settings were changed.

1. **Merged:** yes, and pushed. `main` matches `origin/main`.
   - `c606bbe` adds the `BANK_STATUS.md` line. It is the only change on the branch.
   - `3cda28e` is the merge commit `Merge work/0051-key-page-2019-1`.
   - The branch `work/0051-key-page-2019-1` is pushed too.
2. **2019-1 at the start:** 0050 was merged on `main`. `check-records --paper 2019-1 --solved` passed with exit 0: 34 questions, 5 passages, 73 records filled, 0 empty.
3. **Dry run:** 1 request, to `robots.txt`: status 200, empty. `to_fetch` was 1.
   - The list held exactly one VARC page for 2019 slot 1. It was allowed by `robots.txt` and was on the same single host.
   - On that list, each of the 24 papers had one VARC page.
4. **Run:** 2 requests, both to the same host as the dry run.
   - `robots.txt`: 200, text/plain, 0 bytes.
   - The 2019 slot 1 page: 200, text/html, 118,371 bytes, got. No redirect, no error.
   - **Requests:** 3 in this note, which is the most the note allows. Across all runs `index.jsonl` now counts 33, all status 200, all to one host, against a `most_requests` of 80.
5. **Stops:** none. `inventory.json` shows `stopped: null`.
6. **Proofs of rule 8:**
   - `git status --ignored` shows `past_papers/raw-keys/` as ignored.
   - `git ls-files past_papers/raw-keys` lists 0 files.
   - Searching the kept header and record files for set-cookie found 0 files.
   - `git status` is clean. The only ignored items are `node_modules/`, `past_papers/raw-keys/` and a `.scratch/` folder that was there before this note; I did not touch it.
7. **Checks, all passing:**
   - At the start: `npm ci`, `npm run types`, `npm test` (190 of 190 tests), `check.ts` ("all checks pass").
   - At the gate: `npm run types` exit 0; `npm test` exit 0 (190 of 190); `check.ts` exit 0; `check-records --solved` exit 0 for each of the 19 papers solved on `main` (2019-1, 2020-1 to 3, 2021-1 to 3, 2022-1 to 3, 2023-1 to 3, 2024-1 to 3, 2025-1 to 3).
   - Scratch output is in `~/scratch/0051`, not `/tmp`.

**Not run, by the note's own rules:** I did not read the page, did not open `past_papers/keys/` or any `key-compare.json`, and did not run `key.ts`.

**One small departure:** the note says to run from `main`. I cut the branch (from `main`, with a clean tree, at the same commit) before the dry run, so both fetches ran on the branch. The fetch writes only into the ignored folder, so nothing differs from running on `main`.

**Not done:** reading this page into the records and comparing the key. That is a later note.

**Needed:** nothing.

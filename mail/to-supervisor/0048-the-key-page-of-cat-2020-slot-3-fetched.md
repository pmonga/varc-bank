# Report on 0048-the-key-page-of-cat-2020-slot-3-fetched.md

- started: 2026-12-17T16:22:44Z
- finished: 2026-12-17T16:25:09Z
- exit code: 0
- main before: 2a1b4ca · main after: 42e230f
- permission mode: auto

## The agent's report

# Report: note 0048. The key page of CAT 2020 slot 3 was fetched and nothing more

The answer key page for 2020 slot 3 came down from the second site in 3 requests, with no stop. No page was opened, no key file was written and no record was changed.

1. **Merged.** Branch `work/0048-key-page-2020-3`, commit `949bea4` (the `BANK_STATUS.md` line only). Merged to `main` with the merge commit `42e230f`. Both are pushed. Note 0047 was on `main` at the start (`2a1b4ca`).
2. **2020-3 at the start:** `check-records.ts --paper 2020-3 --solved` ended with 0 (56 records filled, 0 empty). Before that, `npm ci`, `npm run types`, `npm test` (190 tests) and `check.ts` all passed, and the tree was clean.
3. **Dry run:** 1 request, for robots.txt: 200, empty, to the one second site. `to_fetch` was 1.
4. **The run:** 2 requests, both to that one host:
   - robots.txt: 200, text/plain, 0 bytes.
   - the page for 2020 slot 3: 200, text/html, 138,949 bytes, got. No redirect, no error.

   That is 3 requests in this note (the most allowed is 3). Across all runs, `index.jsonl` now holds 30 requests, all to that one host, against a `most_requests` of 80.
5. **Stops:** none. `inventory.json` shows `stopped: null`, 1 of 1 page got.
6. **Proofs of rule 8:**
   - `git status --ignored` shows `past_papers/raw-keys/` as ignored.
   - `git ls-files past_papers/raw-keys` is empty, both on the branch and on `main` after the merge.
   - Kept header files that contain set-cookie: 0.
   - What I report comes only from `index.jsonl`, `inventory.json` and `dry-run.json`.
7. **The gate:**
   - `npm run types` passes.
   - `npm test` passes (6 files, 190 tests).
   - `check.ts` ends with 0.
   - `check-records --solved` ends with 0 for all 18 solved papers on `main` (2020 to 2025, slots 1 to 3).
   - `git status` is clean but for the ignored folders.
   - `main` matches `origin/main`.

**Not done (by the note):** I opened no kept page, old or new. I did not open `past_papers/keys/` or any `key-compare.json`. No key file was written and no record was changed. There was no code or settings change and no request to any other site. I made no scratch files. Reading the page is for a later note.

**Needed:** nothing.

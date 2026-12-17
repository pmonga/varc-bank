# Report on 0057-the-key-page-of-cat-2019-slot-2-fetched.md

- started: 2026-12-17T17:36:29Z
- finished: 2026-12-17T17:39:36Z
- exit code: 0
- main before: 57d4a71 · main after: 7eebd02
- permission mode: auto

## The agent's report

# Report on note 0057: the key page of CAT 2019 slot 2 was fetched, and nothing more

The page is now on the box and the work is merged to `main`. I did not open any page, write a key file or change a record.

1. **Merged.** I made one commit on `work/0057-key-page-2019-2`: `e41649b`, which adds one line to `BANK_STATUS.md`. I merged it into `main` with a merge commit, `7eebd02`. Both the branch and `main` are pushed.

2. **At the start:** note 0056 was merged on `main`. `check-records.ts --paper 2019-2 --solved` ended with 0. It counted 34 questions and 73 of our records filled, none empty. The tree was clean.

3. **The dry run:** it made 1 request, for `robots.txt`. It came back 200 and empty, from the one host of the second site. In `dry-run.json`:
   - `to_fetch` is 1.
   - The list held one VARC page for each of the 24 papers. No paper had more than one.
   - Nothing on the list was disallowed.

4. **The run:** it made 2 requests:
   - `robots.txt`: 200, text/plain, 0 bytes.
   - The VARC page of 2019 slot 2: 200, text/html, 115,014 bytes, got.

   That is 1 page of 1 got. There were 3 requests in this note, against the most of 3. `index.jsonl` holds 36 requests across all runs, all to one host, against `most_requests` 80.

5. **Stops:** none. No 429, no 403, no sign-in and no redirect. `stopped` in `inventory.json` is null.

6. **Proofs of rule 8:**
   - `git status --ignored` shows `past_papers/raw-keys/` as ignored.
   - `git ls-files past_papers/raw-keys` is empty (0 files), checked both before and after the merge.
   - I searched the kept headers for set-cookie: 0 found.

7. **Checks:** each of these ran at the start and again at the gate, and each passed:
   - `npm ci` (at the start only).
   - `npm run types`.
   - `npm test`: 209 of 209 passed.
   - `scripts/pastpapers/check.ts`: ended with 0.
   - `check-records.ts --paper <p> --solved` for all 20 solved papers (2019-1 to 2025-3): each ended with 0.

   After the merge, `git status` was clean apart from ignored folders.

   **Not run, as the note says:** I did not open or read any kept page, and I did not open `past_papers/keys/` or any `key-compare.json`. I did not run the key reader, `key.ts` or `key-compare`.

**Other points**
- I did not change any code or settings.
- My scratch output went in `.scratch/0057/`, which git ignores. Nothing went in `/tmp`.

**Not done:** reading this key, as the note asks; that is a later note.

**Needed:** nothing.

# Report on 0034-the-key-pages-of-four-newly-solved-papers-fetched.md

- started: 2026-12-17T14:45:49Z
- finished: 2026-12-17T14:49:29Z
- exit code: 0
- main before: 4063278 · main after: 95a4042
- permission mode: auto

## The agent's report

# Report on note 0034: key pages of the four newly solved papers fetched

The key pages of all 4 papers were fetched. There were 6 requests, all to one host and all returned 200, and nothing stopped the run. It is merged to `main` and pushed.

1. **Merged.** The branch is `work/0034-key-pages-fetched-2`. It has one commit, `93ff29b`, which adds one line to `BANK_STATUS.md` and changes nothing else. It is merged to `main` by `95a4042` with a merge commit. The branch and `main` are both pushed.

2. **Papers named:** CAT 2022 slot 3, and CAT 2021 slots 1, 2 and 3. Each passed `check-records --solved` at the start (exit 0). CAT 2021 slot 3 was already merged on `main` (0033). The tree was clean, and both runs were made from `main`.

3. **Dry run:** 1 request, to `robots.txt` on online.2iim.com: status 200, text/plain, 0 bytes. The list of papers was read from what was already kept. `to_fetch` was 4, the same as the number of papers named.

4. **The run:** 5 requests, all to online.2iim.com, with no redirect and no error:

   | Request | Status | Type | Bytes | Got |
   |---|---|---|---|---|
   | `robots.txt` | 200 | text/plain | 0 | yes |
   | CAT 2021 slot 1, page 1 | 200 | text/html | 127,387 | yes |
   | CAT 2021 slot 2, page 1 | 200 | text/html | 128,875 | yes |
   | CAT 2021 slot 3, page 1 | 200 | text/html | 128,011 | yes |
   | CAT 2022 slot 3, page 1 | 200 | text/html | 123,816 | yes |

   - This note made 6 requests, which is the most it allowed (2 + 4).
   - Across all runs there are now 21 requests, all to that one host (`index.jsonl`), against `most_requests` 80.

5. **Stops:** none. `robots.txt` was empty and allowed everything. There was no 429, no 403, no sign-in page and no redirect.

6. **Proofs for rule 8:**
   - `git status --ignored` shows `past_papers/raw-keys/` as ignored.
   - `git ls-files past_papers/raw-keys` returns 0 lines, both before and after the merge.
   - A search for "set-cookie" over the kept header files and `index.jsonl`, `inventory.json` and `dry-run.json` found 0.
   - No key file was written: `past_papers/keys/` still holds 11 files, the same as before. I only counted the names; no file was opened.
   - No record was changed: the only tracked change is the `BANK_STATUS.md` line.
   - No kept page was opened. What I report comes from `index.jsonl`, `inventory.json` and `dry-run.json` only.

7. **Checks:** every one passed.
   - `npm ci` passed.
   - `npm run types` passed, at the start and at the gate.
   - `npm test`: 161 of 161 passed, at the start and at the gate.
   - `scripts/pastpapers/check.ts` ended with 0, at the start and at the gate.
   - `check-records --solved` ended with 0 for all 15 solved papers on `main` (2021 to 2025, all three slots each).
   - `git status` is clean, apart from ignored folders.

   **Not run:** `check-copy.ts` and `key-compare.ts`. This note named neither, and both are for a later note.

**Not done:** reading the 4 new pages into key files, and comparing them with our answers. That waits for a later note, as this note says.

**What I need:** nothing.

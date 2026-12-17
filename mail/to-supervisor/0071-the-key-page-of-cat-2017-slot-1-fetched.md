# Report on 0071-the-key-page-of-cat-2017-slot-1-fetched.md

- started: 2026-12-17T19:15:33Z
- finished: 2026-12-17T19:19:09Z
- exit code: 0
- main before: 8d8c267 · main after: d316af6
- permission mode: auto

## The agent's report

# Report: note 0071, the key page of CAT 2017 slot 1

**What happened:** I fetched the one VARC key page of CAT 2017 slot 1 from the second site. Nothing stopped the run. I did not open any kept page, I wrote no key file, and I changed no record, code or setting. The work is merged to `main` and pushed.

1. **Merged:** yes. The branch is `work/0071-key-page-2017-1` with one commit, `19d3ea1` (the `BANK_STATUS.md` line). The merge commit is `d316af6`. Both `main` and the branch are pushed. Note 0070 was already merged on `main` (`8d8c267`) before I started.
2. **2017-1 `--solved` at the start:** passed, exit 0. It holds 34 questions and 5 passages, with 73 of our records filled and 0 empty.
3. **The dry run:** 1 request, `robots.txt`, to one host (online.2iim.com). Status 200, and the file is empty. The list held 24 papers, each with exactly one VARC link, all allowed. 2017 slot 1 has 1 link, allowed. `to_fetch` is 1.
4. **The run:** 2 requests to the same host:
   - `robots.txt`: 200, text/plain, 0 bytes.
   - the VARC page: 200, text/html, 154,451 bytes, got. No redirect.

   That is 3 requests in this note, against a most of 3. Across all runs, `index.jsonl` and `inventory.json` both count 45, against `most_requests` 80. The inventory shows no stop and 1 page got.
5. **Stops:** none. There was no 429, no 403, no sign-in and no refusal.
6. **Proofs of rule 8:**
   - `git status --ignored` shows `past_papers/raw-keys/` as ignored.
   - `git ls-files past_papers/raw-keys` is empty.
   - Set-cookie in the kept header files: 0 files.
   - My scratch logs are in `.scratch/0071`, which is also ignored.
7. **Checks:**
   - At the start: `npm ci` ran; `npm run types` passed; `npm test` passed 227 of 227; `check.ts` ended with 0.
   - At the gate: types exit 0; tests 227 of 227 passed; `check.ts` exit 0.
   - `check-records --solved` ended with 0 for all 23 papers solved on `main` (2017-1 through 2025-3).
   - `git status` is clean apart from the ignored folders.

**Not run, by design:** I opened no kept page, new or old. I did not open `past_papers/keys/` or any `key-compare.json`. I made no request to any other site. Reading the page and comparing the key is left for a later note.

**What I need:** nothing. No part of the note went against `CLAUDE.md` or the design page.

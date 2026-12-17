# Report on 0077-the-key-page-of-cat-2017-slot-2-fetched.md

- started: 2026-12-17T20:05:04Z
- finished: 2026-12-17T20:08:43Z
- exit code: 0
- main before: f2f9575 · main after: a467259
- permission mode: auto

## The agent's report

# Report on note 0077: the key page of CAT 2017 slot 2

I fetched the key page for 2017 slot 2 from the second site and merged to `main` with a merge commit. I opened no page, wrote no key file and changed no record. I made no code or settings change, and nothing went to any other site.

1. **Merged.** Note 0076 was on `main` before I started.
   - `a3083ed`: the one new line in `BANK_STATUS.md`, counts only.
   - `a467259`: the merge to `main`.
   - Both the branch `work/0077-key-page-2017-2` and `main` are pushed.
2. **2017-2 at the start:** `check-records --paper 2017-2 --solved` ended with 0. It found 34 questions and 5 passages, with 73 of our records filled and 0 empty.
3. **The dry run** made 1 request: robots.txt, status 200, empty, to the one host. The list held one VARC page for each of the 24 papers, none with more than one, all allowed. `to_fetch` was 1.
4. **The run** made 2 requests to the same host:
   - robots.txt: 200, text/plain, 0 bytes, got.
   - The VARC page of 2017 slot 2: 200, text/html, 155,768 bytes, got.
   - That makes 3 requests in this note, the most allowed. Across all runs, `index.jsonl` now holds 48 requests, all to that one host, against `most_requests` 80.
5. **No stop.** No 429, no 403, no sign-in, no redirect.
6. **Rule 8 proofs:**
   - `git status --ignored` shows `past_papers/raw-keys/` as ignored.
   - `git ls-files past_papers/raw-keys` is empty (0 files).
   - The kept files hold 0 set-cookie headers. I counted with grep and did not read the files.
7. **Checks:**
   - At the start: `npm ci` ran; `npm run types` passed; `npm test` passed 227 of 227; `check.ts` ended with 0 for all 24 papers.
   - At the gate: `npm run types` exit 0; `npm test` exit 0 (227 passed); `check.ts` exit 0.
   - `check-records --solved` ended with 0 for all 24 papers on `main`.
   - `git status` is clean apart from ignored folders. The `.scratch/` folder there was ignored before this note began. My own scratch folder, `.scratch-0077`, is deleted.
   - **Not run:** no key file was written, and `key.ts` and key-compare were not run, as the note asks.

**Not done:** reading the page and writing the key for 2017-2. That is the later note.

**What I need:** nothing.

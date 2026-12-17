# Report on 0045-the-key-page-of-cat-2020-slot-2-fetched.md

- started: 2026-12-17T16:02:43Z
- finished: 2026-12-17T16:06:10Z
- exit code: 0
- main before: 1e84f9a · main after: 1ace029
- permission mode: auto

## The agent's report

# Report for note 0045: the key page of CAT 2020 slot 2 was fetched and nothing more

1. **Merged.** I merged the branch into `main` with a merge commit (`1ace029`) and pushed both. The branch has one commit (`bf19419`), which adds one line to `BANK_STATUS.md` with counts only. No code or settings changed.

2. **2020-2 at the start:** 0042 was merged on `main`. `check-records --paper 2020-2 --solved` ended with 0: 26 questions, 4 passages, 56 records filled, 0 empty.

3. **The dry run:** it made 1 request, for robots.txt (status 200, empty, on the 2iim host). `to_fetch` was 1.
   - I started the dry run on the new branch just after cutting it, when the branch was still the same commit as `main`. I ran the real fetch from `main` itself, with a clean tree.

4. **The run:** it made 2 requests, both to the 2iim host:

   | Request | Status | Type | Bytes | Got |
   |---|---|---|---|---|
   | robots.txt | 200 | text/plain | 0 | read, nothing disallowed |
   | VARC page of 2020-2 (page 1) | 200 | text/html | 106,768 | got |

   - 1 of 1 page got. The wait between requests was about 6 s.
   - This note made 3 requests, the most it allowed.
   - Across all runs there are 27 requests in `index.jsonl`, all 200 and all to one host, against the `most_requests` limit of 80.

5. **Stops:** none.

6. **Proofs of rule 8:**
   - `git status --ignored` shows `past_papers/raw-keys/` as ignored.
   - `git ls-files past_papers/raw-keys` is empty.
   - set-cookie appears in 0 of the kept header files (I counted only).

7. **Checks:**
   - At the start: `npm ci`, `npm run types`, `npm test` (190 passed) and `check.ts` all ended with 0.
   - At the gate: `npm run types` passed, `npm test` passed (190), and `check.ts` ended with 0.
   - `check-records --solved` ended with 0 for all 17 papers solved on `main` (2020-1 through 2025-3).
   - After the merge, `git status` is clean apart from ignored folders. One of those, `.scratch/`, comes from note 0027; this note did not create it.

**Not done, as the note says:** I opened no kept page, new or old, and did not open `past_papers/keys/` or any `key-compare.json`. I wrote no key file and changed no record. My counts come only from `index.jsonl`, `inventory.json` and `dry-run.json`.

**Two things to know:**
- My scratch output (the program's console output) is in `/home/varc/dev/scratch-0045`, outside the repo and not in `/tmp`.
- `BANK_STATUS.md` already had the 0039 line twice, from before this note. I left it as it was; a later note can remove the copy.

**Needs:** nothing. Reading the 2020-2 key page is the next note.

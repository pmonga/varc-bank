# 0077 — The key page of CAT 2017 slot 2 fetched, and nothing more

## Where this stands

Notes 0039, 0045, 0048, 0051, 0057, 0062, 0067 and 0071 fetched the key pages of CAT 2020 slots 1 to 3, 2019 slots 1 and 2, 2018 slots 1 and 2, and 2017 slot 1 (at most 3 requests each, one host). Note 0076 solves CAT 2017 slot 2. If the list holds no VARC page for 2017 slot 2, or more than one, the dry run shows it; stop and report.

**If 0076 is not merged on `main`, stop and say so.** The owner allows the key from that one site (`from-owner.md`, 17 Dec entry 3; `CLAUDE.md`, "Past papers: the rules", point 5). **A paper's key page is fetched only after its solve is committed.**

**This note:** fetch the VARC page of CAT 2017 slot 2, as 0067 and 0071 did, and nothing else. **No page is opened or read, no key file is written, no record is changed.** Reading it is a later note.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`: all pass before you do anything else.
2. **One paper: `2017-2`,** only if it is merged on `main` and passes `npx tsx scripts/bank/check-records.ts --paper 2017-2 --solved` at the start. If not, stop and say so. **No other paper.** Run from `main`, with a clean tree.
3. **No code change, no settings change.** If the program refuses the paper or the run stops, do not change the code to get past it: stop and report.
4. **The manners hold, unchanged** (`CLAUDE.md`, point 2). Contact: `ATP_PASTPAPERS_CONTACT='Alchemist, New Delhi'`.
5. **Two runs at most, in this order:**
   1. The dry run: `ATP_PASTPAPERS_CONTACT='Alchemist, New Delhi' npx tsx scripts/pastpapers/fetch.ts --keys 2iim --out past_papers/raw-keys --dry --papers 2017-2`. Read `dry-run.json`: `to_fetch` must be 1. If not, stop and report.
   2. The run: the same line without `--dry`.
   - **At most 3 requests in this note,** all to that one host. Nothing is tried again; a run is not repeated.
6. **Stop and report, fetching nothing more,** if: `robots.txt` disallows the page; a 429 or a 403 comes; a page asks for a sign-in; a redirect leads off the list; the program refuses the paper; the run stops for any reason. Then still finish the gate with what you have.
7. **You do not open any kept page,** new or old. What you report comes from `index.jsonl`, `inventory.json` and `dry-run.json` only. You do not open `past_papers/keys/` or any `key-compare.json`.
8. **Nothing of `past_papers/raw-keys/` is committed.** Prove it: `git status --ignored` shows it ignored; `git ls-files past_papers/raw-keys` is empty. Search the kept headers for set-cookie (count only).
9. **Scratch output goes in a folder of your own named for this note, never in `/tmp`** (0039 slipped there once).
10. **Run only the repo's own tools.** Run `tsx` from the repo root, never from a folder outside it; if `npx` would install anything, stop that command and run it from the repo.
11. No key file is written. No record is changed. No request to any other site.

## The work

Branch `work/0077-key-page-2017-2`, cut from `main`. Its only change is `BANK_STATUS.md`: one line, counts only. No address.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; nothing of `past_papers/raw-keys/` tracked; `git status` clean but for the ignored folder; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. `2017-2`'s `--solved` result at the start.
3. The dry run: each request, its status and host; `to_fetch`.
4. The run: each request by what it was, its status, type, bytes, got or not. Requests in this note, and across all runs (from `index.jsonl`), against `most_requests` 80.
5. Any stop, and at what point.
6. The proofs of rule 8.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

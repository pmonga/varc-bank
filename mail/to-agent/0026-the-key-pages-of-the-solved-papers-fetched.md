# 0026 — The key pages of the solved papers fetched, and nothing more

## Where this stands

Note 0023 made the key program (`--keys 2iim`) fit for VARC, proved it on the made-up site, and ran the dry run: 2 requests, `robots.txt` empty, the list at its path, one VARC link for each of the 24 papers. I have read that merge (`32abd52`) and it is sound.

The owner allows the key from that one site (`from-owner.md`, 17 Dec entry 3; `CLAUDE.md`, "Past papers: the rules", point 5). **A paper's key page is fetched only after its solve is committed.**

**This note:** fetch the VARC page of each paper whose solve is merged on `main` when you start, and nothing else. **No page is opened or read in this note, no key is written, no record is changed.** Reading the pages and matching their answers to our questions is the next note, after I have read this report.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`: all pass before you do anything else. If `32abd52` is not on `main`, stop and say so.
2. **Which papers.** Every paper that is merged on `main` and passes `npx tsx scripts/bank/check-records.ts --paper <p> --solved` at the start of this note. That is at least the nine of 2023, 2024 and 2025 (all three slots); 2022 slots 1 and 2 too, if their notes (0024, 0025) have merged. **No other paper.** Run from `main`, with a clean tree, so the program's own "solved and committed" test holds.
3. **No code change, no settings change.** The program and `config/pastpapers.json` stay as `main` has them. If the program refuses a paper, or the run stops, do not change the code to get past it: stop and report.
4. **The manners hold, unchanged** (`CLAUDE.md`, point 2). Contact: `ATP_PASTPAPERS_CONTACT='Alchemist, New Delhi'`.
5. **Two runs at most, in this order:**
   1. A dry run with the papers named:
      `ATP_PASTPAPERS_CONTACT='Alchemist, New Delhi' npx tsx scripts/pastpapers/fetch.ts --keys 2iim --out past_papers/raw-keys --dry --papers <the list>`
      It fetches `robots.txt` again (the list is read from what was kept). Read `dry-run.json`: `to_fetch` must equal the number of papers named (one page each, as the dry run of 0023 found). If not, stop and report.
   2. The run itself: the same line without `--dry`.
   - **At most 2 + (the number of papers named) requests in this note,** all to that one host. Nothing is tried again; a run is not repeated.
6. **Stop and report, fetching nothing more,** if: `robots.txt` disallows a page; a 429 or a 403 comes; a page asks for a sign-in; a redirect leads off the list; the program refuses a paper; the run stops for any reason. Then still finish the gate below with what you have, and say what stopped it.
7. **You do not open any kept page of a paper.** Not to look, not to check its shape, not for an answer. What you report comes from `index.jsonl`, `inventory.json` and `dry-run.json` only (status, type, bytes, got or not). No key of any kind is read.
8. **Nothing of `past_papers/raw-keys/` is committed.** Prove it: `git status --ignored` shows it ignored; `git ls-files past_papers/raw-keys` is empty. Prove no set-cookie is kept: search the kept headers for it (count only).
9. **No key file** (`past_papers/keys/`) is written. No record of any paper is changed. No file under `questions/` or `passages/` is opened for this note beyond what the program and `check-records` read.
10. No request to any other site; no other request than rule 5's.

## The work

Branch `work/0026-key-pages-fetched`, cut from `main`. Its only change is `BANK_STATUS.md`: one line under "Notes", counts only (papers named, pages got, requests made). No address.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records.ts --paper <p> --solved` still ends with 0 for each paper solved on `main`; nothing of `past_papers/raw-keys/` tracked; `git status` clean but for the ignored folder; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The papers named, by year and slot, and how you chose them (each one's `--solved` result).
3. The dry run: requests made, by what each was (`robots.txt`), its status and host (no address beyond the host); `to_fetch`.
4. The run: each request by what it was (`robots.txt`, or year, slot and page), its status, type, bytes, got or not, and why not. Requests in all, in this note and across all runs so far (from `index.jsonl`), against `most_requests` 80.
5. Any stop, and at what point.
6. The proofs of rule 8, and that no key file was written and no record changed.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.

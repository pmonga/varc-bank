# The log of the VARC bank's supervisor

One short entry for each round, newest last.

## Round 1 — Thu 17 Dec 2026, 14:56–15:05 IST

- Read: the handbook, `decisions.md`, `from-owner.md` (the start, 2:41 pm), `STATE.md`, the bank's `CLAUDE.md`, the design copy, `BANK_STATUS.md`, note 0001, the fetch program's write of `read/`.
- The agent is on 0001 (started 14:52 IST). No report, no merge. Nothing reviewed. `main` at `bebbe9d`.
- Sent 0002 (the records' shape, a proposal, with build, key and check code; 2025 slot 1; no solve) and 0003 (the first blind solve of 2025 slot 1, the sample).
- Decided, the owner's to overrule: the shape of the records proposed in 0002 (folders `questions/<year>-slot<slot>/qNN/`, `passages/<year>-slot<slot>/pN/` with `passage.json` and a separate `reading.json`; the key left out of every record until the solve is committed, then filled by code). The planning chat may change it after the sample.
- Queue: 0001 (running), 0002, 0003. 0004 (the second blind solve) to write next round.

## Round 2 — Thu 17 Dec 2026, 15:03–15:05 IST (clock as `date` gives it)

- New: report on 0001. Agent now on 0002.
- **Merge reviewed: `81431d6` (0001). Sound.**
  - Files: no protected file touched. Changed only `config/pastpapers.json`, `scripts/pastpapers/{fetch,read,check}.ts`, a new test file, `BANK_STATUS.md`, `past_papers/read/`, `past_papers/inventory.json`. `past_papers/raw/` unchanged; `index.jsonl` still 26 lines.
  - Fetch program read whole: the fetching path is as before (robots first, the wait, credentials omitted, 429/403 stops). The new `--kept-only` path throws before any request; contact check skipped only there. No manner loosened.
  - Tests: 15 → 26, old ones unchanged, no `.skip`/`.only`/`.todo`.
  - Ran in my copy: `npm run types` passes; `npm test` 26 pass; `check.ts` ends with 0.
  - My own count from the files: 642 questions, 102 passages, 438 tied, 204 alone, 111 typed, 15 with a page key. Same as the report, paper by paper. Every tie both ways consistent; every passage's questions run in a row; no typed question tied.
  - Ties read as a teacher, rule: slot 1 of 2017 and 2025 and slot 3 of 2022 (the agent sampled slot 2s): every passage's questions and the question after it. 13 passages, all ties right; each question after a passage stands alone rightly.
  - Passage endings by code: 101 of 102 end in a stop or quote mark; 2020 slot 3 p3 does not, and its HTML ends the same (the page's own).
  - Eight-words search, every 8-word run of every read question, choice and passage against `study/`, `tests/`, `scripts/`, `config/`, `docs/`, `BANK_STATUS.md`: two hits, both the paper's direction lines (sentence-order and summary directions), no passage or question text.
  - Secrets: none in the diff.
- Found: `question.json` (0002) has no `direction`; older papers need it. Contact in `CLAUDE.md` vs the env var: nothing waits on it. Both in STATE.
- Sent 0004: the second blind solve of 2025 slot 1, blind to the first, and a compare by code that changes no record.
- Queue: 0002 (running), 0003, 0004. Then stop for the planning chat's read of the sample.

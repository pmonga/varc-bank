# The supervisor's state

**Written:** Thu 17 Dec 2026, 15:05 IST, round 2.

- **Head of `main` last reviewed:** `81431d6` (merge of 0001). Sound: see the log, round 2.
- **The agent:** on note 0002 since 15:03 IST.
- **Queued:**
  - 0002 (running) — the records' shape (a proposal, in the note), `scripts/bank/build.ts`, `key.ts`, `check-records.ts`; for 2025 slot 1 only; no solve.
  - 0003 — the first blind solve of 2025 slot 1, the sample. Solves committed before `key.ts` is run.
  - 0004 — the second blind solve of 2025 slot 1 into `checks/2025-slot1/second-solve.json`, blind to the first; committed alone; then `scripts/bank/compare.ts` writes `checks/2025-slot1/compare.json`; changes no record.
- **To look for when 0002 merges:** the key not in any record; the build never wipes a filled solve; the eight-words check really runs over `study/` and our fields; no `level`/`time`; tests fail on each broken case. Counts for 2025 slot 1: 24 questions, 4 passages (q2–5, q6–9, q12–15, q20–23), 16 tied, 8 alone, 4 typed, 0 with a page key.
- **To look for when 0003 merges:** the solve commit comes before the key commit (git log); no answer changed after the key (2025 slot 1 has **no** page key, so `key.ts` fills nothing: the only check of the answers is 0004 and my own read); my own blind read of at least 8 questions, my answer first; skills general, not one per question; doubts marked honestly; the eight-words search by hand on ten questions.
- **To look for when 0004 merges:** the second solve's commit before the compare's; nothing of `questions/` or `study/` changed by 0004 (git diff); the compare's counts against my own count; every disagreement read by me as a teacher, my answer first.
- **After 0004:** stop. Put the sample (0002–0004) under "Taken in" in `for-owner.md` for the planning chat: the shape, the agreement rate, the disagreements by number. No further paper until it has read it. If the agent would stand idle, a note that needs no owner's word may go (none planned yet).
- **Findings not yet in a note:**
  - Older papers carry a `direction` in the read file (2019 slot 2 has two direction blocks; 0001's report). 0002's `question.json` has no `direction` field. Before any paper with a direction is built, the build must carry it. Not needed for 2025 slot 1.
  - `CLAUDE.md` says the user agent's contact is the company's name; the code takes it from `ATP_PASTPAPERS_CONTACT` on the box (config `_about` says so). No fetch is allowed for VARC, so nothing waits on it. If a fetch is ever allowed, the note must say the variable holds the company's name.
  - 2020 slot 3 p3 ends without a full stop: the page's own (its HTML ends so); 536 words, whole.
- **Open with the owner:** `decisions.md` section 5 (the VARC key's source; a lawyer's look; who the teacher is). Nothing new from me.

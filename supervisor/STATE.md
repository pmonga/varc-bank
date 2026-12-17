# The supervisor's state

**Written:** Thu 17 Dec 2026, 15:18 IST, round 3.

- **Head of `main` last reviewed:** `0a80ba9` (merge of 0002). Sound: see the log, round 3.
- **The agent:** on note 0003 since 15:11 IST.
- **Queued:**
  - 0003 (running) — the first blind solve of 2025 slot 1, the sample. Solves committed before `key.ts` is run.
  - 0004 — the second blind solve into `checks/2025-slot1/second-solve.json`, blind to the first; committed alone; then `scripts/bank/compare.ts` writes `compare.json`; changes no record.
  - 0005 — the direction line out of the passage: the reader (kept-only) puts it in a `direction` field of the passage read file; `passage.json` and `question.json` carry `direction`; 2025 slot 1's paragraph numbers lowered by one, by code, and paragraph mentions in our sentences mended by hand; no answer changed.
- **To look for when 0003 merges:**
  - Note 0003 rule 11 asks for `status: "solved"`, but `check-records.ts` allows only `draft`, `validated`, `active`. The agent must mend the check (add the status, with a test) or say so. Adding a status is a mend, not a loosening; read it.
  - The solve commit before the key commit (git log); no answer changed after the key; 2025 slot 1 has **no** page key (0 of 24), so the only checks of the answers are 0004 and my own read.
  - My own blind read of at least 8 questions, my answer first; skills general, not one per question; doubts honest; the eight-words search by hand on ten questions.
  - Paragraph numbers in the solve count the direction line as paragraph 1 (0005 mends it). Not a fault of 0003.
- **To look for when 0004 merges:** the second solve's commit before the compare's; nothing of `questions/` or `study/` changed by 0004; the compare's counts against my own; every disagreement read by me, my answer first.
- **To look for when 0005 merges:** `past_papers/raw/` untouched; read files changed only by a reader run (no hand edits: re-run the reader in a scratch copy and diff); 97 passages with `direction`, 5 without (my count); `check.ts` counts unchanged; `git diff` of `solution.json` shows only paragraph numbers, no `answer` line; each renumbered `rests_on` read against the passage for two or three questions; no direction line or passage text in tests or report.
- **After 0005:** stop. Put the sample (0002–0005) under "Taken in" in `for-owner.md` for the planning chat: the shape, the agreement rate, the disagreements by number. No further paper until it has read it. If the agent would stand idle, a note that needs no owner's word may go (none planned yet).
- **Findings not yet in a note:**
  - The summary question of 2025 slot 1 (a VA question) holds its direction line in `text`, as the page gave it. Left as is; no harm to the solve. Look again when the shape is settled.
  - `CLAUDE.md` says the user agent's contact is the company's name; the code takes it from `ATP_PASTPAPERS_CONTACT` on the box. No fetch is allowed for VARC, so nothing waits on it.
  - 2020 slot 3 p3 ends without a full stop: the page's own.
  - `key.ts`'s "committed" check (git) has no test (0002's report). Small; mend when `key.ts` is next touched.
- **Open with the owner:** `decisions.md` section 5 (the VARC key's source; a lawyer's look; who the teacher is). Nothing new from me.

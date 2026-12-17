# The supervisor's state

**Written:** Thu 17 Dec 2026, 15:25 IST, round 4.

- **Head of `main` last reviewed:** `914c747` (merge of 0003). Sound: see the log, round 4.
- **The agent:** on note 0004 since 15:23 IST.
- **Queued:**
  - 0004 (running) — the second blind solve into `checks/2025-slot1/second-solve.json`, blind to the first; committed alone; then `scripts/bank/compare.ts` writes `compare.json`; changes no record.
  - 0005 — the direction line out of the passage: the reader (kept-only) puts it in a `direction` field of the passage read file; `passage.json` and `question.json` carry `direction`; 2025 slot 1's paragraph numbers lowered by one, by code, and paragraph mentions in our sentences mended by hand; no answer changed.
- **The first solve of 2025 slot 1 (0003), for comparing with 0004:** answers q01 3142, q02 1, q03 2, q04 4, q05 1, q06 4, q07 1, q08 3, q09 1, q10 1, q11 1, q12 4, q13 1, q14 1, q15 1, q16 3, q17 4, q18 1, q19 3421, q20 4, q21 2, q22 3, q23 2, q24 3 (choice ids; q24's ids are shuffled against the gap numbers). Not sure: q01, q02, q06, q10, q17. My own blind read agreed on q03, q06, q09, q12, q15, q18, q21, q24.
- **To look for when 0004 merges:** the second solve's commit before the compare's; nothing of `questions/` or `study/` changed by 0004; the compare's counts against my own (from the answers above); every disagreement read by me, my answer first. Not yet read by me: q01, q02, q10, q17 (the not-sure ones) — read them with the disagreements. Choice "1" is the answer of 9 of the 20 choice questions: see whether the second solve leans the same way.
- **To look for when 0005 merges:** `past_papers/raw/` untouched; read files changed only by a reader run (no hand edits: re-run the reader in a scratch copy and diff); 97 passages with `direction`, 5 without (my count); `check.ts` counts unchanged; `git diff` of `solution.json` shows only paragraph numbers, no `answer` line; each renumbered `rests_on` read against the passage for two or three questions (q13 and q15 are the ones 0003 says use the shifted numbers); no direction line or passage text in tests or report.
- **After 0005:** stop. Put the sample (0002–0005) under "Taken in" in `for-owner.md` for the planning chat: the shape, the agreement rate, the disagreements by number, and these for its decision: (a) 0003 asks for an "assumption" kind (q23 filed under strengthen-weaken); (b) the draft lists, 13 skills and 10 knowledge entries; (c) a question that stands alone has `rests_on.paragraphs` `[1]`. No further paper until it has read it. If the agent would stand idle, a note that needs no owner's word may go (none planned; I judged none worth the risk of rework before the shape is read).
- **Findings not yet in a note:**
  - The summary question of 2025 slot 1 (a VA question) holds its direction line in `text`, as the page gave it. Left as is; no harm to the solve. Look again when the shape is settled.
  - `CLAUDE.md` says the user agent's contact is the company's name; the code takes it from `ATP_PASTPAPERS_CONTACT` on the box. No fetch is allowed for VARC, so nothing waits on it.
  - 2020 slot 3 p3 ends without a full stop: the page's own.
  - `key.ts`'s "committed" check (git) has no test (0002's report). Small; mend when `key.ts` is next touched.
- **Open with the owner:** `decisions.md` section 5 (the VARC key's source; a lawyer's look; who the teacher is). Nothing new from me.

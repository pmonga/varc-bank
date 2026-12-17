# The supervisor's state

**Written:** Thu 17 Dec 2026, 15:32 IST, round 5.

- **Head of `main` last reviewed:** `d0f527d` (merge of 0004). Sound: see the log, round 5.
- **The agent:** on note 0005 since 15:29 IST.
- **Queued:**
  - 0005 (running) — the direction line out of the passage: the reader (kept-only) puts it in a `direction` field of the passage read file; `passage.json` and `question.json` carry `direction`; 2025 slot 1's paragraph numbers lowered by one, by code, and paragraph mentions in our sentences mended by hand; no answer changed.
  - 0006 — two small mends: `check-records.ts` runs the eight-words test over `checks/` (one copy of the code, `copiedInFolder`); `key.ts`'s "committed" guard moved into a function and proved in a temporary `git init` repo. Changes no record. Needs 0005 on `main`. Sent so the agent is not idle while the planning chat reads the sample.
- **The sample's result so far (0003 + 0004):** 24 questions, 23 agree, 1 disagrees: q01 (VA, typed order), first 3142, second 2143, both not sure. Listed for a person, not settled. My own read of q01: 2143, not sure (does not settle it). Not sure: first 5 (q01, q02, q06, q10, q17), second 4 (same less q06), either 5. My blind reads so far, 18 questions (q01–q04, q06, q07, q09, q10, q12, q13, q15–q19, q21, q22, q24): every one of the 17 agreed answers I agree with.
- **To look for when 0005 merges:** `past_papers/raw/` untouched; read files changed only by a reader run (no hand edits: re-run the reader in a scratch copy and diff); 97 passages with `direction`, 5 without (my count); `check.ts` counts unchanged; `git diff` of `solution.json` shows only paragraph numbers, no `answer` line; each renumbered `rests_on` read against the passage for two or three questions (q13 and q15 are the ones 0003 says use the shifted numbers); `compare.ts` still 23/1; no direction line or passage text in tests or report.
- **To look for when 0006 merges:** only `scripts/bank/`, `tests/`, `BANK_STATUS.md` changed; the guard's behaviour the same (read `main()` before and after); the test's git name/email made up and set only in its temp repo; no test loosened; `check-records.ts --solved` passes over `checks/`.
- **After 0005 merges (whatever 0006 is doing):** put the sample (0002–0005) under "Taken in" in `for-owner.md` for the planning chat: the shape, 23 of 24 agree, q01 listed, and these for its decision: (a) 0003 asks for an "assumption" kind (q23 filed under strengthen-weaken); (b) the draft lists, 13 skills and 10 knowledge entries; (c) a question that stands alone has `rests_on.paragraphs` `[1]`. No further paper until it has read it. After 0006 nothing is planned; I judged no other note worth the risk of rework before the shape is read.
- **Findings not yet in a note:**
  - **For the next second-solve note:** `BANK_STATUS.md` names the first solve's not-sure questions, and the agent must read it first; so the second solver knew those five flags (0004's report says so). Small leak. In the next such note, say the first solve's line in `BANK_STATUS.md` names its doubts, and ask the first solve's note to keep its `BANK_STATUS.md` line to counts, not ids.
  - Choice "1" is the answer of 9 of 20 choice questions in both solves. I read q02, q07, q10, q13 (all "1"): each sound on its own. Watch the next paper.
  - The summary question of 2025 slot 1 (a VA question) holds its direction line in `text`, as the page gave it. Look again when the shape is settled.
  - `CLAUDE.md` says the user agent's contact is the company's name; the code takes it from `ATP_PASTPAPERS_CONTACT` on the box. No fetch is allowed for VARC, so nothing waits on it.
  - 2020 slot 3 p3 ends without a full stop: the page's own. (So does sentence 3 of 2025 s1 q01: the page's own.)
- **Open with the owner:** `decisions.md` section 5 (the VARC key's source; a lawyer's look; who the teacher is). Nothing new from me.

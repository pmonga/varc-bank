# The supervisor's state

**Written:** Thu 17 Dec 2026, 15:05 IST, round 1.

- **Head of `main` last reviewed:** `bebbe9d` (the setup only; nothing merged by the agent yet).
- **The agent:** on note 0001 since 14:52 IST. No report yet.
- **Queued:**
  - 0002 — the records' shape (a proposal, in the note), `scripts/bank/build.ts`, `key.ts`, `check-records.ts`; for 2025 slot 1 only; no solve.
  - 0003 — the first blind solve of 2025 slot 1, the sample. Solves committed before `key.ts` is run.
- **To look for when 0001 merges:** no request made (its test; `past_papers/raw/index.jsonl` unchanged, still 26 lines); counts per paper (expected 642 in 24 papers; confirm, not force); every passage tied to the right questions; no passage text outside `past_papers/`; `check.ts` ends with 0 and has a failing test for each broken case. If the read layout differs from what 0002 assumes (`read/cracku/<year>/slot<slot>/varc/qNNN.json`, `passages/pN.json`, key in the read file), send a mending note before 0002 starts, or note it.
- **To look for when 0002 merges:** the key not in any record; the build never wipes a filled solve; the eight-words check really runs over `study/` and our fields; no `level`/`time`; tests fail on each broken case.
- **To look for when 0003 merges:** the solve commit comes before the key commit (git log); no answer changed after the key; my own blind read of at least 8 questions plus every one where ours and the page's key differ, my answer first; skills general, not one per question; doubts marked honestly; the eight-words search by hand on ten questions.
- **Next to write (after 0003's report, or when the queue is one):** 0004 — the second blind solve of 2025 slot 1, answers with a reason and why each wrong choice is wrong, into a file of its own (proposed `checks/2025-slot1/second-solve.json`), told not to open `solution.json`, `css.json`, `metadata.key` or the read files' key; then a compare by code. After 0004: stop; put the sample under "Taken in" for the planning chat. No further paper until it has read it.
- **Findings not yet in a note:** none.
- **Open with the owner:** `decisions.md` section 5 (the VARC key's source; a lawyer's look; who the teacher is). Nothing new from me.

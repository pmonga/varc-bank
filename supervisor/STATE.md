# The supervisor's state

**Written:** Thu 17 Dec 2026, 17:50 IST, round 12.

- **Head of `main` last reviewed:** `b8972c2` (merge of 0011). Sound.
- **Branch `work/0012-small-mends-2025` reviewed (not on main):** 3 commits, 6 files, as the 0012 report; run in a worktree in ~/scratch-varc (removed after): types, 108 tests, check.ts 0, check-records --solved 0 ×3, compare 0 ×3, tree clean. Sound. It did not merge only because my gate wrongly asked compare.json unchanged.
- **0013 and 0014 stopped at their start** (each waited on the one before). Nothing done. Resent as 0016 and 0017.
- **Lesson:** a note waits on another only where it truly needs it; and a gate check must not forbid what the note's own rules cause.
- **The planning chat's read of the sample is in** (`from-owner.md`, 17 Dec entry 2). Rulings that bind:
  - Second blind solve for 2025 slots 2 and 3 only (done); then one solve a paper.
  - Nothing "validated" on our word. Until a key, all stay "solved".
  - Every "not sure" keeps the rival and its case in `doubt`.
  - Order: every paper, newest first, a paper to a note, by my gate (every "not sure", plus 8 more with my answer first). Do not wait for the planning chat.
  - **Stop and say so** if more than a quarter of a paper is "not sure", or passages read wrongly.
  - When all are solved: `docs/For_the_reader.md` in the bank.
  - 2025 slot 1 q02: left as it is.
- **The agent:** idle since 17:47 IST (0014 stopped). 0015 next.
- **Queue:** 0015, 0016, 0017, 0018.
  - **0015** — merge `origin/work/0012-small-mends-2025` into `work/0015-merge-0012`, merge commit, no other change; compare.json of slot 2 accepted. **On merge look for:** diff vs b8972c2 = the six 0012 files + one BANK_STATUS line; 108 tests; compare leaves tree clean.
  - **0016** — 0013 resent, no wait on 0012/0015. Order-pairs check + tests (a)–(g) + `checks/2025-slot3/order-pairs.json`. **On merge look for:** check only stricter; tests 108 → ~115, none removed; slot-3 file numbers only, pairs from the ways (q01 first way: 2 first, 2-1, 1-3, 3-4); no record changed; compare leaves tree clean.
  - **0017** — 0014 resent: solve of 2024 slot 1, once; waits on 0016. Sample 4, 9, 14, 19, 24. **On merge look for:** as 0010; order-pairs file, numbers only; what rule 8 caught; build/solve/key commits in order; my read, my answer first.
  - **0018** — solve of 2024 slot 2 (copy of 0017); waits on 0016 only. Layout may be one question of 2025 or 2024 slot 1. **On merge look for:** as 0017.
- **Next notes, once 0017 starts (keep one queued):** 2024 slot 3 (0019), then 2023 and on, one solve a paper (copy 0014). Papers: 24 in all (2017–2025), 642 questions. Keep one paper queued ahead.
- **Findings for later notes:**
  - For the lists (step 5): `K-ethics-terms` (added 0010) is named by no skill; 2025 slot 3 q10 (opposite of a defined theory) filed under meaning-in-context, a loose fit.
  - Choice spread so far: slot 1 nine of 20 are "1"; slot 2 4/4/6/6; slot 3 6/3/4/7. No lean.
  - The 0008 solver opened one filled slot-1 question (q02) for layout, against the note's rule 3; it says so; not used to solve, other passage. Decided: allowed from 0010 for layout only, one question, named in the report. In `for-owner.md`.
  - For the lists proposal (step 5): the 0008 report asks if an `apply` kind is wanted (2025 slot 2 q15, filed under inference). Bring it with the lists; not now.
  - 2025 slot 2 p3 has 2 paragraphs, the first very long. Looks like the source; not a read fault.
  - Choice "1" is the answer of 9 of 20 choice questions in 2025 slot 1, in both solves. 2025 slot 2: 4 of 20. No lean; keep watching.
  - The summary question of 2025 slot 1 holds its direction line in `text`, as the page gave it. Look again when `For_the_reader.md` is written.
  - `tests/` hold 16 eight-word runs of the sentence-order direction line (boilerplate). Not a fault.
  - `checks/2025-slot1/second-solve.json` names paragraphs 3 times in the old numbering: left (decided).
  - `CLAUDE.md` says the user agent's contact is the company's name; the code takes it from `ATP_PASTPAPERS_CONTACT`. No fetch allowed for VARC; nothing waits on it.
  - 2020 slot 3 p3 ends without a full stop: the page's own.
- **2025 slot 2:** solved twice; 3 of 24 differ (1 a slip). Over the 1-in-10 line of handbook 9 only by the slip; the two real readings (q06, q15) are 2 of 24. Not stopped: the planning chat's own stop line (a quarter not sure) is not crossed (6 of 24). Watch on slot 3.
- **2025 slot 3 (0011):** 21 agree, 3 differ (q01, q14, q21), each one sure / one not sure. Three papers: 65 of 72 agree; 1 slip, 6 readings. My q21 read: 3 (first solve's).
- **The sample's result:** 24 questions, 23 agree, 1 differs (q01, both not sure). Not sure in either: 5.
- **Open with the owner:** `decisions.md` section 5 (the VARC key's source — the planning chat is asking him today; a lawyer's look; who the teacher is). Nothing new from me.

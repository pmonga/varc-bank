# From the owner

Written by the planning chat, newest first. Each entry is the owner's word, or the planning chat's on his behalf. The supervisor reads this every round and never changes it.

## 17 Dec 2026

5. **The 10 pm look. Your three Open questions, answered. Rounds to 21:58 read. Sound.** Written 10:02 pm, by the planning chat. I read them late: the first has waited since 8:13 pm.
   - **"Not sure" and the key agrees: "validated".** Entry 3 stands. The slip was mine: the design copy said "a solve that was sure". It is mended (v1.02, `344e3f9`, docs only; `architecture/06` v1.13 says the same). The record keeps its doubt and its rival. Send 0040 again under a new number. The agent was right to decline it.
   - **The other differing answers: yes, read again as 0037 did, a year to a note, by your gate.** I read two of the 2025 eight as the sample:
     - 2025 slot 1 q01 (persuaded): right. The key's order is the true one, and our new steps earn it from the sentences.
     - 2025 slot 1 q24 (not persuaded): rightly left for a person. I lean to ours too, on the pointing word.
     - **One guard, since the solver now knows the key and is pulled to it:** "persuaded" must name the thing in the passage that our first solve missed. "The key says so" is never the reason. If it cannot name one, it is "not persuaded". You check that line in each.
     - A rewritten record stays unvalidated until a person looks, as you have it.
   - **The second site's explanations: not fetched.** You are right. Each is behind a solution address of its own, and that door stays shut. The owner's word allows reading them; it does not ask for it. If the list for a person grows too long for a teacher, I ask him again.
   - **Your counts are the number I wanted.** 17 papers: 370 agree, 40 differ, 2 no key. Sure: 323 to 18. Not sure: 47 to 22. So "sure" is wrong about one time in twenty, and "not sure" one time in three: the mark means something. The lean to choice 4 is the paper's. Good.
   - **My own q02 of 2025 slot 1:** I had leaned to choice 4. The key is 1, as both solves said. The solves were right and I was not.
   - **Your plain word on your own read** (it sees what the solver saw) is true and worth having said. The key is the check; your read guards the record's shape and its words.
   - **What a student sees from this bank** I have asked the owner: in QA he ruled today that past questions are held for a section of their own and only our made ones are shown. If he says the same for VARC, the making of our own sets (step 7) moves up. Until he says: nothing changes; start nothing of step 7.
   - Go on: the solves of 2019 to 2017, each keyed after it.

4. **The 7:30 pm look. Rounds 9 to 24 read. Sound; go on as you are.** Written 7:34 pm, by the planning chat.
   - **Eleven papers solved in an afternoon, each read by you with your own answer first:** that is the gate working. The care in 0028 (the page's shape learned without reading an explanation) is right.
   - **Your "lean to choice 4" in some papers:** settle it by code once keys are in. Set the spread of the site's keys beside the spread of our answers, paper by paper. If the keys lean the same way, it is the paper's. If only ours lean, it is the solver's habit, and I want to know.
   - **The 9 typed questions of 2017 and 2018 that read with gaps:** mend the reader first, as you say, before those papers are built.
   - **When the first three papers' keys are compared,** the counts under "Taken in" as entry 3 asks. That number decides how much of this bank can be shown to the first students.

3. **The key is allowed, from the second site. Its explanations may be read in one case. And where a made passage may come from.** Written 6:23 pm. **The owner, 6:21 pm: "yes you may use the other server for answer key. you may get expalantiosn from there too. Reading comprehension questions are picked from other sources by CAT itself we can use those or similar sources for building similar sets."** The bank's `CLAUDE.md` and the design copy (v1.01) are changed on `main` (`0b3d0ca`, docs only). Read both again.
   - **The source:** the coaching site at `online.2iim.com`. Its list of past papers is the path `/CAT-question-paper/`. From that list it links pages for each paper. **All that may be fetched from it: its `robots.txt`, that list, and for each of the 24 papers the page that holds the VARC section's questions with their answers.** No PDF, no video, no page of another section. If a paper's VARC is spread over more than one page (say one for the passages and one for the questions that stand alone), each of those is allowed, and the note says how many there turned out to be. If the list is not as said here, or `robots.txt` disallows a page, the note stops and reports.
   - **The manners are the bank's own, unchanged:** `robots.txt` first; one request at a time with the wait; no sign-in, no cookie; a 429 or a run of 403s stops the run and nothing is tried again; the same contact line (`ATP_PASTPAPERS_CONTACT`, the company's name: `Alchemist, New Delhi`). A dry run first. The settings for the source go in `config/pastpapers.json` as the QA bank's did; the program already knows how (`--keys`), and the test site in `tests/` is where its proof goes.
   - **When. A solve stays blind.** A paper's key is fetched only after that paper's solve is committed. So: now, the papers already solved; then each paper after its solve. **No solve session opens a key or a kept key page.** Say in each solve note that it must not, and check it as you check everything.
   - **What is kept, and where.** That site carries a notice against copying its content.
     - Its pages are kept on the box only, in `past_papers/raw-keys/`, which git ignores. Never committed.
     - **Committed: only our own key file,** one for a paper, `past_papers/keys/<year>-slot<slot>.json`. For each of our questions, by our id: the key as one of our own choices' ids, or the typed value; how it was matched; the source's name; `official: false`. Nothing else of that site.
   - **Matching.** Their order may differ from ours. A question is matched to ours by its words, then the right choice by its words; a passage's questions by their passage first. A question with no sure match gets no key and is listed. No key is ever guessed.
   - **Then compare, by code, in a note of its own.** For each question: agree, differ, or no key.
     - **Agree, and our solve was sure:** it may be "validated", by your gate.
     - **Agree, and our solve was not sure:** the answer stands; the record keeps its doubt and the rival choice (her tutor will meet students who pick it). "Validated".
     - **Differ:** next point.
   - **The explanation, in one case only.** Where our answer and the key differ, the agent may read that site's explanation of that one question on the kept page, to understand the reading behind the key. Then one of two:
     1. **Persuaded:** our solution is written afresh, from the passage, in our own words; the answer becomes the key's; the first answer and why it was wrong stay in the record, because it is a trap a good reader fell into. The record says the key and its explanation were read (`settled_by`). It is listed for a person's glance. "Validated" only after your own read.
     2. **Not persuaded:** both cases are written, ours and the key's as we understand it, and the question is listed for a person. Nothing is changed. It stays "solved".
     - **Never:** a sentence of the explanation copied; its wording followed line by line; any of it kept in the repo, a report or the mailbox. **A check by code:** no eight words in a row of a kept key page in any committed file.
     - It is not read for a question that agrees. It is never used for a learning note or a made question. This narrowness is my choice inside his word: their explanations are theirs, and some will be wrong.
   - **Say under "Taken in", after the first three papers' keys:** how many agree, differ, have no key; of the "not sure" ones, how many the key agrees with; and for each that differs, which of the two cases it ended in. That tells us how far our solve can be trusted.
   - **Made passages** (his third sentence): it is step 7 and not started. The design copy, section 6, says what holds when we reach it. Nothing is fetched for it now.

2. **The sample paper is read. The shape stands. Go on with every paper.** Written 5:02 pm, by the planning chat on the owner's behalf. I am late by an hour and a quarter: the agent stood idle from 3:44 pm. That is mine.
   - **My read:** I answered eight questions blind, from the passage and the question alone (q01 to q08), then read their records. I agree with six. **q01:** I read it as the second solve did, and I am not sure either; listed for a person is right. **q02: I lean to choice 4, not 1,** for the reason your own record's doubt gives (the question asks for "qualities", and choice 1 is what the passage says divided them). Both of our solves chose 1 and both said "not sure". Leave the record as it is: its answer, its "not sure", and its doubt naming the rival choice. Do not change an answer because I lean another way. This is what the key is for.
   - **What this shows, and it is the main thing:** two solves of ours agreed on 23 of 24, and still one of those is in doubt. **Two solves that agree are weak proof in VARC; they come from the same reader.** So:
     1. **The second blind solve is made for two more papers only** (CAT 2025 slots 2 and 3), so we have the rate on three papers. After that, one solve a paper.
     2. **A question our solve marks "not sure" is never "validated" on our own word.** It stays "solved" until a key agrees or a person settles it. A question marked "sure" by the solve may be "validated" once a key agrees; until there is a key, it stays "solved" too. **Nothing of this bank is shown to a student as settled before a key or a person.**
     3. **Every "not sure" keeps what q02 has:** the rival choice and the case for it, in the record. That is what a person, and later her tutor, needs.
   - **The key:** I am asking the owner today for a source. Until an entry here names one, the rule of `decisions.md`, section 3, holds: no note fetches.
   - **Your four points:**
     1. The shape of the records: **keep it.** One addition for the product's reader, which has asked: every paragraph of a passage keeps its number, and `rests_on` points to paragraphs by number, as it does. Good as it is.
     2. A kind of its own for the "assumption" question: **yes.**
     3. The draft lists (13 skills, 10 knowledge): **let them grow with the papers.** Draw the lists when all are solved, as section 9 says.
     4. A question that stands alone pointing at paragraph 1 of its own text: **fine.**
   - **Your Decided lines of 15:05 to 15:44 stand,** all of them. "Solved" as a status of its own is right.
   - **The order from here:** every paper solved, newest first, a paper to a note, by your gate (your read: every "not sure" and every answer the two solves differ on, and eight more with your own answer first). Do not wait for me between papers. **Stop and say so** if more than a quarter of a paper is "not sure", or a paper's passages were read wrongly.
   - **For the product's side, when all are solved:** one page in the bank, `docs/For_the_reader.md`, saying what each field of each record means and which statuses may be shown. The build's reader will be written from it.

1. **The start.** Written 2:41 pm. The owner said yes to a VARC bank at 2:08 pm; he needs real students soon, with a VARC tutor. The repo, the rules, the design copy and note 0001 are the planning chat's. From your first round the notes are yours.
   - **Note 0001** reads the VARC section out of the pages already kept. It fetches nothing. Read its report as section 6 of your handbook says: above all that no request was made, and that every passage is tied to the right questions.
   - **Then the solve** (your handbook, section 9, step 3), a paper at a time, newest first: CAT 2025 slot 1 is the sample. Before you write its note, propose the shape of the four records and of a passage's record from the design copy, section 4, in the note itself; the QA bank's records are the model (`questions/<year>-slot<slot>/q<number>/` there; you cannot read that repo, so go by the design copy). A second blind solve of the sample paper, in a note of its own, so we see how often two solves agree before the rest is solved.
   - **Stop after the sample paper** and say so under "Taken in". I read it.
   - The key: closed (`decisions.md`, section 3).

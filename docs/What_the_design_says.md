# What the design says about the VARC bank

**Version:** 1.00 · **Date:** 17 Dec 2026 · **Status:** A copy, kept by the planning chat, of what the owner's design pages and his words say about a section's bank. The pages themselves are in the product's repo (`architecture/06_Content_and_the_Content_Engine.md`, `architecture/06a_The_Course_Map.md`), not here. Where this copy and a page differ, the page holds. The bank's agent never changes this page.

## Change Log

| Version | Date | Change |
|---|---|---|
| 1.00 | 17 Dec 2026 | First version, written from the QA bank's copy (v1.06) and the owner's words of 17 Dec: he needs real students soon, with all three tutors. What was settled by trial in the QA bank is carried here as it stands. What is special to VARC is marked as a proposal. |

## 1. What the owner decided

- **We study the past CAT papers.** From them: the skill map, the learning notes, and similar questions of our own.
- **The past papers are held by the bank,** untouched.
- **Students see the past papers too** (16 Dec): the question as it was and the answer the paper marks, with our own solution. They are also the templates our own questions are built on.
- **A site's solution is never shown, never reused, and never brought into our form.** Not its explanation, not its hints, not its video.
- **Lessons that others teach** are for structure only. None of their words, examples or questions go into ours.
- **Levels are kept flexible.** A question keeps its measures; it does not keep a level typed onto it.
- **Our solutions are our own:** every past question gets our own solution, written from our own solve.
- **Every way is kept** (16 Dec). In VARC a "way" is a way of reaching the answer that a student could really use: reading for the main idea and then testing each choice; going to the lines the question points to; striking out the choices that cannot be right; for a jumble, finding the pair that must sit together. The shortest sound way first.
- **Every past question gets a key before a student sees it.** The key is the site's reading, not an official key, and is marked so. **Where the key for VARC comes from is not settled: the owner's yes of 16 Dec covers the QA pages of the second source only. Nothing is fetched for a key until an entry of `from-owner.md` allows it.**
- **He needs real students soon, with a VARC tutor** (17 Dec: "the small invited group will need all the three tutors"). So what a tutor teaches from comes first: the questions solved, the skills, and a learning note for each skill.
- **The lists are decided by the planning chat on his behalf** (17 Dec: "You decide, I will just go through your final list"). He goes through the final list and may change it.

## 2. How the bank is filled

The order the QA bank followed, as it stands on 17 Dec.

| Step | What |
|---|---|
| 1 | **The papers taken in.** Done: the pages are in `past_papers/raw/`. |
| 2 | **The VARC section read out,** by the program's own reader: every passage with its questions, and every question that stands alone. Checked against counts. |
| 3 | **Every question solved blind,** in the whole form (section 4). A paper at a time. |
| 4 | **The key compared,** once a source is allowed. Where our answer and the key differ: one more blind solve, then a person. |
| 5 | **The lists:** the kinds of question, the skills, the knowledge, the modules. A proposal; the planning chat decides. |
| 6 | **A learning note for each skill.** |
| 7 | **Our own passages and questions,** made from the past ones (section 6). |

## 3. The unit, and the kinds (a proposal, from what CAT asks)

- **The unit is a passage with its questions, or one question that stands alone.**
- **Reading comprehension:** a passage and its questions. A question may ask for the main idea, what the author would agree with, what a line implies, the purpose of a part, what would weaken or strengthen a claim, the tone, or a fact stated.
- **Verbal ability, each a question that stands alone:** putting jumbled sentences in order (the answer is typed); the sentence that does not belong; the best summary of a paragraph; where a sentence fits in a paragraph, or which sentence completes it.
- These names are a first list, to be corrected from the papers themselves. The real kinds and their share by year come from the study, not from this page.
- **A passage is held once,** and each of its questions points to it.

## 4. What every question keeps (as the QA bank does)

One folder for each question, and one for each passage.

- `question.json`: made by code from `past_papers/read/`. The words, the choices or that it is typed, and the id of its passage if it has one.
- `solution.json`: the answer; the ways, each with a name, its steps, its skills and its knowledge; and for each wrong choice, in a line, why it is wrong. A check of the answer is its own line.
- `css.json`, the structure record: what is asked; the kind; where the answer rests in the passage (which lines, said in our words, never copied); the entry point; the ways; what makes each wrong choice tempting (the trap); the measures (steps on the shortest way, how much must be read, how close the best wrong choice is). No level, no time.
- `metadata.json`: the id, the section, the area, the kind, the source and its details, the key (its value, where it came from, not official, whether it agrees with our answer, by code), the status, the review history, the dates, the version. No level.
- **A passage's record:** its text as it was; in our own words, its subject, the kind of writing, how its argument runs part by part, and its tone. Word counts by code.
- **Skills and knowledge are kept apart.** A skill is what she can do (follow an argument across paragraphs; tell what is implied from what is stated). Knowledge is what she must know (what "infer" means in a question; the marks that tie two sentences in order). Each skill names the knowledge it rests on. Shared lists: `study/skills.md` and `study/knowledge.md`.
- **Skills are general, not narrow** (the owner, 16 Dec): what she can do, not one question's trick. Not so broad that a skill is a whole module's name (17 Dec).

## 5. The course

- **Course → sections → modules → lessons and assignments, with a check.**
- **A module is the complete teaching of one kind of work, or of two or three small close ones.** Never a whole area. It is a setting.
- No fixed order of modules. Her coach decides the order with her; only what a module needs first limits it.
- **A learning note for a skill holds, as pieces a message can show one at a time:** the idea in a few plain lines; what she must know for it; two or three worked examples, easiest first, on short passages of our own writing; the usual mistakes, drawn from the traps; one to try.

## 6. Our own passages and questions (settled in the QA bank by trial; carried here)

- **Kept from the parent:** the kind, the skills, the knowledge, the steps, the form, and the trap of each wrong choice. **Changed wholly:** the subject, the setting, the wording.
- **A made passage is our own writing, on another subject than its parent's,** with the same kind of writing, the same run of the argument, about the same length and the same weight of reading. No sentence of the parent, and no eight words in a row of any past passage, is in it.
- **The answer is fixed first.** Then the choices: one right; each wrong choice built on the same trap as the parent's.
- **A fresh session answers it blind** and must reach the same answer. In VARC this matters more than anywhere: an answer two careful readers would not agree on is a fault of the question, not of the reader. Such a question is not mended to fit. It is made again.
- The place of the right choice is set by code.
- Up to five from one past unit, by honesty and need. A parent and all made from it are one family, named in each record.
- "draft", then "validated" (the checks by code, the blind answer, the supervisor's read), then "active" (shown to a student), which needs a further word.

## 7. What every item keeps

- Where it came from, and the id it had there.
- How it was made: taken as it is, extracted, written by AI, or written by a person.
- Its state and its version.

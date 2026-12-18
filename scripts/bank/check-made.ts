/**
 * The check of the made units, our own passages and questions (the bank's note 0095), run on every made unit after:
 *
 *   npx tsx scripts/bank/check-made.ts [--root <repo>]
 *
 * A made unit is a made passage with its questions (made/passages/<id>/passage.json, each question in made/questions/<id>/), or one made
 * question that stands alone. A made question keeps question.json, solution.json, css.json and metadata.json, in the shape of the past
 * ones (docs/What_the_design_says.md, section 4) with these changes: its metadata names its family (the parent's id), how it was made,
 * the note, and has no key and no level; each css trap names the parent's wrong choice whose trap it carries (parent_choice) and its
 * fault. Ids: made-<parent id>-<n>.
 *
 * It ends with 0, or with 1 and names each fault (never a passage's or a question's words), when:
 *   1. a record is missing or cannot be read; a field is missing or empty (only these may be empty: a typed question's choices, a
 *      four-choice question's sentences, a standing-alone question's passage, a sure solve's doubt); a field named level, time or key;
 *      an id is not made-<family>-<n>, or not its folder's name;
 *   2. the parent is not there, or not as note 0095's rule 2: a parent question is "validated", not on checks/for-a-person.json, and its
 *      review holds no "re-solved after the key was read"; a parent of a standing-alone question also stands alone and was solved "sure";
 *      a parent passage has exactly four questions, each as above, and the made passage's four questions are made from those four, one
 *      each; a made question tied to a passage is tied to the made passage of its parent's passage;
 *   3. the kind (metadata and css), the first way's skills or knowledge (as sets), the form (choices or typed, how many choices, how many
 *      sentences), or the steps (css measures.steps, and the first way's step count) differ from the parent's;
 *   4. a wrong choice has no why_wrong or no trap; a trap names no parent choice, a parent choice that is not a wrong choice of the
 *      parent, the same parent choice twice, or no fault (for a reading question or a summary, one of the six of K-choice-faults); the
 *      traps do not carry every wrong choice of the parent, one each (so a typed question has as many wrong lines as its parent);
 *   5. a passage's words (by code) are more than 15% from its parent's; its word_count, paragraphs or paragraph_count are not what code
 *      makes from its text; a standing-alone question's text (its direction line, the first line, set aside) is more than 15% from its
 *      parent's;
 *   6. the right choice is the longest (by words; a tie counts) in more than one question of a made passage, or in more than one of the
 *      standing-alone questions with choices;
 *   7. the place of the right choice (and of each wrong one) is not what made.ts gives; the answer is not a choice, a full order of the
 *      labels, or one label, by the form;
 *   8. a status is not "draft", or made is not "written by AI";
 *   9. a skill or knowledge id is not on study/skills.md or study/knowledge.md;
 *  10. any string of a made file holds eight words in a row of a passage or question of the bank (past_papers/read), of a learning note
 *      (study/notes), or of a kept key page (past_papers/raw-keys/*.body, its tags taken out; this folder is on the box only, and where
 *      it is not there the check says so and goes on).
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { SHINGLE, pastShingles, readLists } from "./check-records.js";
import { FAULTS } from "./check-notes.js";
import { MADE_DIR, oddAnswer, orderAnswer, placesOf } from "./made.js";
import { KINDS, RESOLVED_AFTER_KEY, paragraphsOf, wordCount } from "./records.js";

export const STATUS_MADE = "draft";
export const MADE_HOW = "written by AI";
export const WORDS_WITHIN = 0.15;
export const MOST_RIGHT_LONGEST = 1;
const FILES = ["question.json", "solution.json", "css.json", "metadata.json"];
const FORBIDDEN = /^(level|time|key)$|(^|_)(level|time)(_|$)/i;
/** The fields that may be empty, by file and path, and when. */
const MAY_BE_EMPTY: Record<string, (rec: any, all: Record<string, any>) => boolean> = {
  "question.json:choices": (_r, a) => a["question.json"]?.answer_form === "typed",
  "question.json:sentences": (_r, a) => a["question.json"]?.answer_form === "choices",
  "question.json:passage": () => true,
  "solution.json:doubt": (_r, a) => a["solution.json"]?.sure === "sure",
};

export interface MadeResult { code: 0 | 1; problems: string[]; checked: string[]; notes: string[] }

const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
function shingles(w: string[], n = SHINGLE): string[] { const out: string[] = []; for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(" ")); return out; }
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { out.push(k); strings(x, out); }
  return out;
}
const read = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const empty = (v: unknown): boolean => v === null || v === undefined || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && v.length === 0);
const setEq = (a: unknown, b: unknown): boolean => {
  const x = new Set(Array.isArray(a) ? a : []), y = new Set(Array.isArray(b) ? b : []);
  return x.size === y.size && [...x].every((v) => y.has(v));
};
const within = (n: number, of: number): boolean => of > 0 && Math.abs(n - of) <= WORDS_WITHIN * of;
const body = (text: string): string => text.split("\n").slice(1).join("\n");

/** The shingles a made file must not hold: past passages and questions, learning notes, and kept key pages where they are. */
export function forbiddenShingles(root: string): { set: Set<string>; keyPages: number } {
  const set = pastShingles(root);
  const notes = join(root, "study", "notes");
  if (existsSync(notes)) for (const f of readdirSync(notes).filter((x) => x.endsWith(".json"))) {
    let v: unknown; try { v = read(join(notes, f)); } catch { continue; }
    for (const s of strings(v)) for (const sh of shingles(words(s))) set.add(sh);
  }
  let keyPages = 0;
  const raw = join(root, "past_papers", "raw-keys");
  if (existsSync(raw)) for (const f of readdirSync(raw).filter((x) => x.endsWith(".body"))) {
    keyPages++;
    const text = readFileSync(join(raw, f), "utf8").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"');
    for (const sh of shingles(words(text))) set.add(sh);
  }
  return { set, keyPages: existsSync(raw) ? keyPages : -1 };
}

/** A past question's folder from its id (2025-s1-q02), or a past passage's (2025-s1-p1). */
const QID = /^(\d{4})-s(\d)-q(\d{2})$/, PID = /^(\d{4})-s(\d)-p(\d+)$/;
const parentQDir = (root: string, id: string): string | null => { const m = QID.exec(id); return m ? join(root, "questions", `${m[1]}-slot${m[2]}`, `q${m[3]}`) : null; };
const parentPDir = (root: string, id: string): string | null => { const m = PID.exec(id); return m ? join(root, "passages", `${m[1]}-slot${m[2]}`, `p${m[3]}`) : null; };

interface Parent { id: string; q: any; s: any; c: any; m: any }

function onList(root: string): Set<string> {
  const p = join(root, "checks", "for-a-person.json");
  if (!existsSync(p)) return new Set();
  try { const v = read(p); return new Set((Array.isArray(v?.questions) ? v.questions : []).map((x: any) => x?.id)); } catch { return new Set(); }
}

/** A parent question as rule 2 has it, or the reasons it is not. */
function parentQuestion(root: string, id: string, listed: Set<string>): { parent: Parent | null; why: string[] } {
  const dir = parentQDir(root, id);
  if (!dir || !FILES.every((f) => existsSync(join(dir, f)))) return { parent: null, why: [`the parent ${id} is not there`] };
  let parent: Parent;
  try { parent = { id, q: read(join(dir, "question.json")), s: read(join(dir, "solution.json")), c: read(join(dir, "css.json")), m: read(join(dir, "metadata.json")) }; }
  catch { return { parent: null, why: [`the parent ${id} cannot be read`] }; }
  const why: string[] = [];
  if (parent.m?.status !== "validated") why.push(`the parent ${id} is not validated`);
  if (listed.has(id)) why.push(`the parent ${id} is on checks/for-a-person.json`);
  if ((Array.isArray(parent.m?.review) ? parent.m.review : []).some((r: any) => r?.what === RESOLVED_AFTER_KEY)) why.push(`the parent ${id} was re-solved after its key`);
  return { parent, why };
}

const longestIsRight = (q: any, answer: unknown): boolean => {
  const cs: any[] = Array.isArray(q?.choices) ? q.choices : [];
  const right = cs.find((c) => c?.id === answer);
  return !!right && wordCount(String(right.text)) >= Math.max(...cs.map((c) => wordCount(String(c?.text ?? ""))));
};

/** Check one made question; returns its problems, and whether its right choice is its longest. */
function checkQuestion(root: string, id: string, listed: Set<string>, lists: { skills: Set<string>; knowledge: Set<string> }, forbidden: Set<string>):
  { problems: string[]; rec: Record<string, any> | null; parent: Parent | null; rightLongest: boolean } {
  const at = `${MADE_DIR}/questions/${id}`;
  const dir = join(root, MADE_DIR, "questions", id);
  const problems: string[] = [];
  const rec: Record<string, any> = {};
  for (const f of FILES) {
    if (!existsSync(join(dir, f))) { problems.push(`${at}: ${f} is missing`); continue; }
    try { rec[f] = read(join(dir, f)); } catch { problems.push(`${at}: ${f} is not JSON`); }
  }
  if (problems.length) return { problems, rec: null, parent: null, rightLongest: false };
  const q = rec["question.json"], s = rec["solution.json"], c = rec["css.json"], m = rec["metadata.json"];

  // 1. fields, ids
  const need: Record<string, string[]> = {
    "question.json": ["id", "answer_form", "text", "choices", "sentences", "passage"],
    "solution.json": ["answer", "ways", "wrong", "check", "sure", "doubt"],
    "css.json": ["asks", "kind", "rests_on", "entry_point", "ways", "traps", "measures"],
    "metadata.json": ["id", "section", "area", "kind", "family", "made", "note", "status", "review", "version", "created", "updated"],
  };
  for (const [f, fields] of Object.entries(need)) for (const k of fields) {
    if (!(k in rec[f])) { problems.push(`${at}: ${f} has no field ${k}`); continue; }
    if (empty(rec[f][k]) && !MAY_BE_EMPTY[`${f}:${k}`]?.(rec[f], rec)) problems.push(`${at}: ${f} field ${k} is empty`);
  }
  for (const f of FILES) {
    const walk = (v: unknown, path: string): void => {
      if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) {
        if (FORBIDDEN.test(k)) problems.push(`${at}: ${f} holds a field named ${k}`);
        if (path && (x === null || (typeof x === "string" && !x.trim()))) problems.push(`${at}: ${f} field ${path.slice(1)}.${k} is empty`);
        walk(x, `${path}.${k}`);
      }
    };
    walk(rec[f], "");
  }
  for (const w of Array.isArray(s.ways) ? s.ways : []) if (empty(w?.name) || empty(w?.steps) || empty(w?.skills) || empty(w?.knowledge)) problems.push(`${at}: a way has an empty name, steps, skills or knowledge`);
  if (empty(c.rests_on?.paragraphs) || empty(c.rests_on?.in_our_words)) problems.push(`${at}: css rests_on is empty`);
  if (q.id !== id || m.id !== id) problems.push(`${at}: an id is not its folder's name`);
  const fam = typeof m.family === "string" ? m.family : "";
  if (!new RegExp(`^made-${fam.replace(/[-]/g, "\\-")}-\\d+$`).test(id)) problems.push(`${at}: its id is not made-<family>-<n> (family ${fam || "none"})`);

  // 8. status and how made
  if (m.status !== STATUS_MADE) problems.push(`${at}: status is not "${STATUS_MADE}"`);
  if (m.made !== MADE_HOW) problems.push(`${at}: made is not "${MADE_HOW}"`);

  // 2. the parent
  const { parent, why } = parentQuestion(root, fam, listed);
  problems.push(...why.map((x) => `${at}: ${x}`));
  if (!parent) return { problems, rec, parent: null, rightLongest: false };
  if (q.passage === null) {
    if (parent.q?.passage !== null) problems.push(`${at}: it stands alone, but its parent ${fam} is tied to a passage`);
    if (parent.s?.sure !== "sure") problems.push(`${at}: its parent ${fam} stands alone and was not solved "sure"`);
  } else if (parent.q?.passage === null) problems.push(`${at}: it is tied to a passage, but its parent ${fam} stands alone`);

  // 3. kind, skills, knowledge, form, steps
  if (m.kind !== parent.m?.kind || c.kind !== parent.m?.kind) problems.push(`${at}: its kind is not its parent's (${parent.m?.kind})`);
  const w0 = Array.isArray(s.ways) ? s.ways[0] : null, p0 = Array.isArray(parent.s?.ways) ? parent.s.ways[0] : null;
  if (!setEq(w0?.skills, p0?.skills)) problems.push(`${at}: the first way's skills are not its parent's`);
  if (!setEq(w0?.knowledge, p0?.knowledge)) problems.push(`${at}: the first way's knowledge is not its parent's`);
  const nCh = (x: any): number => (Array.isArray(x?.choices) ? x.choices.length : 0), nSe = (x: any): number => (Array.isArray(x?.sentences) ? x.sentences.length : 0);
  if (q.answer_form !== parent.q?.answer_form || nCh(q) !== nCh(parent.q) || nSe(q) !== nSe(parent.q)) problems.push(`${at}: its form is not its parent's (${parent.q?.answer_form}, ${nCh(parent.q)} choices, ${nSe(parent.q)} sentences)`);
  if (c.measures?.steps !== parent.c?.measures?.steps) problems.push(`${at}: its steps (${c.measures?.steps}) are not its parent's (${parent.c?.measures?.steps})`);
  if (!Array.isArray(w0?.steps) || w0.steps.length !== c.measures?.steps) problems.push(`${at}: its first way has not the steps its measures give`);
  const wayNames = (Array.isArray(s.ways) ? s.ways : []).map((w: any) => w?.name);
  if (JSON.stringify(wayNames) !== JSON.stringify(c.ways)) problems.push(`${at}: the css ways are not the solution's ways`);

  // 9. ids on the lists
  for (const w of Array.isArray(s.ways) ? s.ways : []) {
    for (const k of Array.isArray(w?.skills) ? w.skills : []) if (!lists.skills.has(k)) problems.push(`${at}: names ${k}, which is not on study/skills.md`);
    for (const k of Array.isArray(w?.knowledge) ? w.knowledge : []) if (!lists.knowledge.has(k)) problems.push(`${at}: names ${k}, which is not on study/knowledge.md`);
  }

  // 4. wrong choices and their traps
  const ids: string[] = q.answer_form === "choices" ? (Array.isArray(q.choices) ? q.choices.map((x: any) => x?.id) : []) : (Array.isArray(q.sentences) ? q.sentences.map((x: any) => String(x?.number)) : []);
  const wrong: any[] = Array.isArray(s.wrong) ? s.wrong : [], traps: any[] = Array.isArray(c.traps) ? c.traps : [];
  const parentWrong = new Set((Array.isArray(parent.s?.wrong) ? parent.s.wrong : []).map((x: any) => String(x?.choice)));
  const wrongIds = wrong.map((x) => String(x?.choice));
  if (q.answer_form === "choices" || parent.m?.kind === "odd-one-out") {
    const expected = ids.filter((x) => x !== String(s.answer)).sort();
    if (JSON.stringify([...wrongIds].sort()) !== JSON.stringify(expected)) problems.push(`${at}: the wrong lines are not one for each choice but the answer`);
  } else if (wrong.length < parentWrong.size) problems.push(`${at}: fewer wrong orders (${wrong.length}) than its parent's (${parentWrong.size})`);
  for (const x of wrong) if (empty(x?.why_wrong)) problems.push(`${at}: wrong choice ${String(x?.choice)} has no why_wrong`);
  if (JSON.stringify(traps.map((x) => String(x?.choice)).sort()) !== JSON.stringify([...wrongIds].sort())) problems.push(`${at}: the traps are not one for each wrong choice`);
  const fromSix = (KINDS.RC as readonly string[]).includes(parent.m?.kind) || parent.m?.kind === "summary";
  const named: string[] = [];
  for (const t of traps) {
    const tc = String(t?.choice);
    if (empty(t?.why_tempting)) problems.push(`${at}: trap ${tc} has no why_tempting`);
    if (empty(t?.parent_choice)) { problems.push(`${at}: trap ${tc} names no parent choice`); continue; }
    const pc = String(t.parent_choice);
    if (!parentWrong.has(pc)) problems.push(`${at}: trap ${tc} names ${pc}, which is not a wrong choice of its parent`);
    if (named.includes(pc)) problems.push(`${at}: the parent choice ${pc} is named by two traps`);
    named.push(pc);
    if (empty(t?.fault)) problems.push(`${at}: trap ${tc} names no fault`);
    else if (fromSix && !FAULTS.includes(t.fault)) problems.push(`${at}: trap ${tc}'s fault is not one of the six of K-choice-faults`);
  }
  if (!setEq(named, [...parentWrong])) problems.push(`${at}: the traps do not carry every wrong choice of the parent, one each`);

  // 7. the answer, and its place by made.ts
  if (ids.length < 2 || ids.length > 9) problems.push(`${at}: ${ids.length} choices or sentences, so no place can be checked`);
  else if (q.answer_form === "choices") {
    if (!ids.includes(String(s.answer))) problems.push(`${at}: the answer is not one of its choices`);
    const places = placesOf(id, ids.length);
    if (String(s.answer) !== String(places[0])) problems.push(`${at}: the right choice is not in the place made.ts gives`);
    const ranked = traps.filter((t) => !empty(t?.parent_choice)).map((t) => ({ choice: String(t.choice), pc: String(t.parent_choice) }))
      .sort((a, b) => Number(a.pc) - Number(b.pc) || a.pc.localeCompare(b.pc));
    ranked.forEach((t, r) => { if (t.choice !== String(places[r + 1])) problems.push(`${at}: wrong choice ${t.choice} is not in the place made.ts gives`); });
  } else if (parent.m?.kind === "odd-one-out") {
    if (String(s.answer) !== oddAnswer(id, ids.length)) problems.push(`${at}: the odd sentence's label is not the one made.ts gives`);
  } else {
    if (String(s.answer) !== orderAnswer(id, ids.length)) problems.push(`${at}: the order's labels are not the ones made.ts gives`);
  }
  const labels = (Array.isArray(q.sentences) ? q.sentences : []).map((x: any) => x?.number);
  if (q.answer_form === "typed" && JSON.stringify(labels) !== JSON.stringify(labels.map((_: unknown, i: number) => i + 1))) problems.push(`${at}: its sentences are not labelled 1 to n in a row`);

  // 5. a standing-alone question's length
  if (q.passage === null && typeof q.text === "string" && typeof parent.q?.text === "string") {
    const n = wordCount(body(q.text)), of = wordCount(body(parent.q.text));
    if (!within(n, of)) problems.push(`${at}: its text has ${n} words (the direction line aside), more than 15% from its parent's ${of}`);
  }

  // 10. eight words in a row
  let runs = 0;
  for (const f of FILES) for (const x of strings(rec[f])) runs += shingles(words(x)).filter((y) => forbidden.has(y)).length;
  if (runs) problems.push(`${at}: holds eight words in a row of a past passage or question, a learning note or a kept key page (${runs} runs)`);

  return { problems, rec, parent, rightLongest: q.answer_form === "choices" && longestIsRight(q, s.answer) };
}

/** Every made unit. */
export function checkMade(rootIn: string): MadeResult {
  const root = resolve(rootIn);
  const problems: string[] = [], checked: string[] = [], notes: string[] = [];
  const lists = readLists(root);
  problems.push(...lists.problems);
  const listed = onList(root);
  const { set: forbidden, keyPages } = forbiddenShingles(root);
  notes.push(keyPages < 0 ? "past_papers/raw-keys/ is not here: the kept key pages were not checked" : `${keyPages} kept key page(s) read for the eight-words test`);
  const qRoot = join(root, MADE_DIR, "questions"), pRoot = join(root, MADE_DIR, "passages");
  const qIds = existsSync(qRoot) ? readdirSync(qRoot).filter((f) => statSync(join(qRoot, f)).isDirectory()).sort() : [];
  const pIds = existsSync(pRoot) ? readdirSync(pRoot).filter((f) => statSync(join(pRoot, f)).isDirectory()).sort() : [];
  const results = new Map<string, ReturnType<typeof checkQuestion>>();
  for (const id of qIds) { const r = checkQuestion(root, id, listed, lists, forbidden); results.set(id, r); problems.push(...r.problems); }
  const tied = new Set<string>();

  for (const id of pIds) {
    const at = `${MADE_DIR}/passages/${id}`;
    checked.push(id);
    const path = join(pRoot, id, "passage.json");
    if (!existsSync(path)) { problems.push(`${at}: passage.json is missing`); continue; }
    let p: any;
    try { p = read(path); } catch { problems.push(`${at}: passage.json is not JSON`); continue; }
    for (const k of ["id", "family", "text", "paragraphs", "word_count", "paragraph_count", "subject", "kind_of_writing", "run", "tone", "questions", "made", "note", "status", "version", "created", "updated"])
      if (!(k in p)) problems.push(`${at}: passage.json has no field ${k}`);
      else if (empty(p[k])) problems.push(`${at}: passage.json field ${k} is empty`);
    for (const k of Object.keys(p)) if (FORBIDDEN.test(k)) problems.push(`${at}: passage.json holds a field named ${k}`);
    for (const r of Array.isArray(p.run) ? p.run : []) if (empty(r?.paragraphs) || empty(r?.what_it_does)) problems.push(`${at}: a part of its run is empty`);
    if (p.id !== id) problems.push(`${at}: its id is not its folder's name`);
    const fam = typeof p.family === "string" ? p.family : "";
    if (!new RegExp(`^made-${fam.replace(/[-]/g, "\\-")}-\\d+$`).test(id)) problems.push(`${at}: its id is not made-<family>-<n> (family ${fam || "none"})`);
    if (p.status !== STATUS_MADE) problems.push(`${at}: status is not "${STATUS_MADE}"`);
    if (p.made !== MADE_HOW) problems.push(`${at}: made is not "${MADE_HOW}"`);
    const text = typeof p.text === "string" ? p.text : "";
    if (p.word_count !== wordCount(text)) problems.push(`${at}: word_count is not what code counts (${wordCount(text)})`);
    if (JSON.stringify(p.paragraphs) !== JSON.stringify(paragraphsOf(text)) || p.paragraph_count !== paragraphsOf(text).length) problems.push(`${at}: paragraphs or paragraph_count are not what code makes from the text`);
    const maxPara = paragraphsOf(text).length;
    for (const r of Array.isArray(p.run) ? p.run : []) for (const n of Array.isArray(r?.paragraphs) ? r.paragraphs : []) if (!(Number.isInteger(n) && n >= 1 && n <= maxPara)) problems.push(`${at}: its run names paragraph ${String(n)}, which it has not`);

    // the parent passage
    const pdir = parentPDir(root, fam);
    let parentP: any = null;
    if (!pdir || !existsSync(join(pdir, "passage.json"))) problems.push(`${at}: the parent ${fam || "(none)"} is not there`);
    else {
      try { parentP = read(join(pdir, "passage.json")); } catch { problems.push(`${at}: the parent ${fam} cannot be read`); }
    }
    if (parentP) {
      const pq: string[] = Array.isArray(parentP.questions) ? parentP.questions : [];
      if (pq.length !== 4) problems.push(`${at}: the parent ${fam} has ${pq.length} questions, not four`);
      for (const x of pq) problems.push(...parentQuestion(root, x, listed).why.map((y) => `${at}: ${y}`));
      if (!within(wordCount(text), parentP.word_count)) problems.push(`${at}: ${wordCount(text)} words, more than 15% from its parent's ${parentP.word_count}`);
      const mine: string[] = Array.isArray(p.questions) ? p.questions : [];
      const fams = mine.map((x) => results.get(x)?.rec?.["metadata.json"]?.family);
      if (mine.length !== 4 || !setEq(fams, pq) || new Set(fams).size !== mine.length) problems.push(`${at}: its questions are not made one each from its parent's four`);
    }

    // its questions
    const mine: string[] = Array.isArray(p.questions) ? p.questions : [];
    let longest = 0;
    for (const x of mine) {
      tied.add(x);
      const r = results.get(x);
      if (!r) { problems.push(`${at}: its question ${x} is not in ${MADE_DIR}/questions`); continue; }
      if (r.rec?.["question.json"]?.passage !== id) problems.push(`${at}: its question ${x} does not point to it`);
      if (r.parent && r.parent.q?.passage !== fam) problems.push(`${at}: its question ${x} is made from a question not of its parent passage`);
      if (r.rightLongest) longest++;
    }
    if (longest > MOST_RIGHT_LONGEST) problems.push(`${at}: the right choice is the longest (by words, ties counted) in ${longest} of its questions, more than ${MOST_RIGHT_LONGEST}`);

    let runs = 0;
    for (const x of strings(p)) runs += shingles(words(x)).filter((y) => forbidden.has(y)).length;
    if (runs) problems.push(`${at}: holds eight words in a row of a past passage or question, a learning note or a kept key page (${runs} runs)`);
  }

  // the standing-alone questions
  let aloneLongest = 0;
  for (const id of qIds) {
    const r = results.get(id)!;
    const ps = r.rec?.["question.json"]?.passage;
    if (ps === null || ps === undefined) { checked.push(id); if (r.rightLongest) aloneLongest++; }
    else if (!tied.has(id)) problems.push(`${MADE_DIR}/questions/${id}: it points to the passage ${String(ps)}, which does not list it`);
  }
  if (aloneLongest > MOST_RIGHT_LONGEST) problems.push(`${MADE_DIR}/questions: the right choice is the longest (by words, ties counted) in ${aloneLongest} of the standing-alone questions, more than ${MOST_RIGHT_LONGEST}`);

  return { code: problems.length ? 1 : 0, problems, checked, notes };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." } } });
  const r = checkMade(values.root!);
  for (const p of r.problems) console.log(p);
  for (const n of r.notes) console.log(n);
  console.log(r.checked.length ? `${r.checked.length} made unit(s) looked at: ${r.checked.join(", ")}` : `no made units in ${MADE_DIR}/`);
  console.log(r.code ? `${r.problems.length} problem(s)` : "all checks pass");
  process.exit(r.code);
}

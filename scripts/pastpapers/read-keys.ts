/**
 * The key's reader and matcher (the bank's note 0028): reads the answers out of the kept key page(s) of one paper (from the second site,
 * kept in past_papers/raw-keys/ by `fetch.ts --keys`, never committed), matches them to our questions by words, and writes our own key
 * file, past_papers/keys/<year>-slot<slot>.json, and nothing else:
 *
 *   npx tsx scripts/pastpapers/read-keys.ts --paper 2025-1
 *
 * No request is made. The kept page is read as it is and never changed.
 *
 * What is taken out of a page, and nothing more (the shape found on the site's VARC page, note 0028): inside `ol.ques`, each `p` that is
 * a child of it is a passage, and the `li` children after it are the questions that follow it on the page. Of each question: the text of
 * its own `p` children (the question's words; for a typed question, its numbered sentences), the texts of `ol.choice > li` (its
 * choices), and the one `.tooltip` whose button reads "Correct Answer": its `.tooltiptext`, which is "Choice X" in a `b` and that choice's
 * words, or a typed value alone. The headings, the links (to the site's solution and video), the other tooltip and everything outside
 * `ol.ques` are never read: their text is not asked for, so it is never taken out, kept or written.
 *
 * The matcher, by code: their passage to one of ours by the passage's words; then each of their questions that follows it to ours within
 * that passage, by the question's words (its stem and its choices together); a question that matches none there surely is tried among
 * ours that stand alone. A match is sure only when its score is at least BAR and clear of the next best by at least MARGIN. The marked
 * choice is taken by its letter on their page, and that choice's words matched to ours (their position is never our id); a typed value
 * is rewritten into our numbering by matching their numbered sentences to ours. One of theirs to two of ours, or two to one, or anything
 * not sure: no key, and a reason. Note 0031: a numbered sentence may run over several lines of their page; and where their page sets
 * our typed question with choices, it is keyed only if their choices are our sentences one to one, each sure (the marked choice's
 * sentence, in our numbering).
 *
 * Note 0044: a marked choice whose pick is tied (never weak) is keyed only where exactly one of ours is the very same words in the same
 * order (`matched.how` says so); and a paper with no row in the latest run's inventory has its kept page found from what the fetch
 * program kept in earlier runs (`findKeptPages`), with no request.
 *
 * Note 0052 (the site's page of CAT 2019): each group in its own `ol.ques`, the group's passage the `p` just before that list, outside it
 * (only `br` between; taken only where the list holds no `p` of its own); and a typed mark in digits alone in one `b`, the words after it
 * checked as a lettered mark's are (note 0041).
 *
 * Note 0064: a question that matches none of ours surely, within its passage or alone, and that stands under a block their page sets as
 * a passage which matched none of our passages surely (not "two of theirs to one of ours"), is tried once more among ours that stand
 * alone, with that block joined before its words (their page sets the direction line of a typed question apart; ours holds it in the
 * question's words). The rule is where the text sits, not what it says; the bar and the margin are the same.
 *
 * It refuses a paper that is not built, does not pass `check-records.ts --solved`, or is not committed (`paperReady`, as fetch.ts).
 * It never opens our solution or metadata: no answer of ours is compared with the key here.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { parse, HTMLElement, TextNode, type Node } from "node-html-parser";
import { chooseLinks, final, loadConfig, paperReady, type KeySource } from "./fetch.js";
import { parsePaper, passagesDir, questionsDir, readJson, toJson, type Paper } from "../bank/records.js";

/** The bar a score must reach, and the margin it must clear the next best by, for a match to be sure (passage, question, choice and
 *  sentence alike). The score is the Dice score of the two texts' words (2 × shared words ÷ all words, counted with repeats): the same
 *  text set on two sites scores near 1 (a stray word of print or a split word lowers it a little); two different questions on one
 *  passage, or two choices of one question, share some words and score well under it. 0.8 leaves room for the sites' print and is far
 *  above two different texts; a margin of 0.2 asks that the best be plainly the best. */
export const BAR = 0.8;
export const MARGIN = 0.2;
export const SOURCE_NAME = "2iim";
export const KEYS_FOLDER = join("past_papers", "keys");
export const RAW_KEYS = join("past_papers", "raw-keys");
const MARK_LABEL = /^\s*correct\s+answer\s*$/i;
const LETTER = /^\s*choice\s+([A-Z])\s*$/i;
const TYPED = /^\s*(\d+)\s*$/;
const LETTERS = "ABCDEFGHI";
/** Note 0041: a typed mark in letters, alone in one `b` of the tip (as "CABD", or "C" with that sentence's words after it). */
const TYPED_LETTERS = /^\s*([A-I]{1,9})\s*$/;
/** Note 0052: a typed mark in digits, alone in one `b` of the tip (as "2341", or "2" with that sentence's words after it). */
const TYPED_DIGITS = /^\s*([1-9]{1,9})\s*$/;

// ---- the page -------------------------------------------------------------------------------------------------------------------

export interface TheirMark { letter: string | null; typed: string | null; words: string }
export interface TheirQuestion { n: number; group: number | null; stem: string; choices: string[]; sentences: { number: number; text: string }[]; mark: TheirMark | null }
export interface TheirPassage { n: number; text: string }
export interface TheirPage { passages: TheirPassage[]; questions: TheirQuestion[] }

const tag = (n: Node): string => (n instanceof HTMLElement ? (n.rawTagName ?? "").toLowerCase() : "");
const kids = (n: HTMLElement): HTMLElement[] => n.childNodes.filter((c): c is HTMLElement => c instanceof HTMLElement);

/** The text of an element, a line for each `br`, its spaces made single. */
function lines(el: HTMLElement, skip: (e: HTMLElement) => boolean = () => false): string {
  const parts: string[] = [];
  const go = (n: Node): void => {
    if (n instanceof TextNode) parts.push(n.text);
    else if (n instanceof HTMLElement) { if (skip(n)) return; if (tag(n) === "br") parts.push("\n"); else n.childNodes.forEach(go); }
  };
  go(el);
  return parts.join("").split("\n").map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
}

/** The numbered sentences of a typed question, "1. ..." or "(1) ...", or lettered, "A. ..." or "(A) ..." (note 0041: the site's page of
 *  CAT 2020 letters them; A is sentence 1, B is 2, and so on; one question is all numbers or all letters). A sentence opens on a line that begins with the next number in
 *  turn (1, then 2, ...), with or without a space after its mark, and may stand alone on that line; it runs on over the lines after it
 *  until the next number in turn (note 0031: the site's page breaks a sentence over lines). Lines before sentence 1 are not a sentence. */
export function theirSentences(stem: string): { number: number; text: string }[] {
  const out: { number: number; text: string }[] = [];
  let lettered: boolean | null = null;
  for (const line of stem.split("\n")) {
    const m = /^\(?\s*(\d+|[A-Z])\s*[.)]\s*(.*)$/.exec(line);
    const isLetter = m !== null && /^[A-Z]$/.test(m[1]);
    const want = (letter: boolean) => (letter ? LETTERS[out.length] : String(out.length + 1));
    const next = m !== null && (lettered === null || lettered === isLetter) && m[1] === want(isLetter);
    if (m && next) { lettered = isLetter; out.push({ number: out.length + 1, text: m[2].trim() }); continue; }
    if (out.length) { const last = out[out.length - 1]; last.text = [last.text, line.trim()].filter(Boolean).join(" "); }
  }
  return out.filter((s) => s.text !== "");
}

/** The answer mark of a question block: the one tooltip whose button reads "Correct Answer". Null if there is none, or more than one. */
function markOf(li: HTMLElement, hasChoices: boolean): TheirMark | null {
  const marks = li.querySelectorAll(".tooltip").filter((t) => { const b = t.querySelector("button"); return b !== null && MARK_LABEL.test(b.text); });
  if (marks.length !== 1) return null;
  const tip = marks[0].querySelector(".tooltiptext");
  if (!tip) return null;
  const bs = tip.querySelectorAll("b").map((b) => b.text.trim());
  const letter = bs.length === 1 ? LETTER.exec(bs[0])?.[1]?.toUpperCase() ?? null : null;
  const words = lines(tip, (e) => tag(e) === "b").replace(/\n/g, " ").trim();
  if (letter) return { letter, typed: null, words };
  // note 0041: on a question with no choices, a typed mark in letters in one `b`: A is 1, B is 2, ...; the words after it are kept, to be
  // checked against the sentence it names
  const tl = !hasChoices && bs.length === 1 ? TYPED_LETTERS.exec(bs[0]) : null;
  if (tl) return { letter: null, typed: [...tl[1]].map((x) => String(LETTERS.indexOf(x) + 1)).join(""), words };
  // note 0052: on a question with no choices, a typed mark in digits in one `b`, the words after it kept and checked in the same way
  const td = !hasChoices && bs.length === 1 ? TYPED_DIGITS.exec(bs[0]) : null;
  if (td) return { letter: null, typed: td[1], words };
  const t = TYPED.exec(words);
  return bs.length === 0 && t ? { letter: null, typed: t[1], words } : null;
}

/** Note 0052: the `p` element just before `el` among its parent's children, with only `br` and blank text between; else null. */
function pBefore(el: HTMLElement): HTMLElement | null {
  const sibs = el.parentNode?.childNodes ?? [];
  for (let i = sibs.indexOf(el) - 1; i >= 0; i--) {
    const c = sibs[i];
    if (c instanceof TextNode) { if (c.text.trim() === "") continue; return null; }
    if (!(c instanceof HTMLElement)) continue;
    if (tag(c) === "br") continue;
    return tag(c) === "p" ? c : null;
  }
  return null;
}

/** What one kept page holds, as the reader takes it out (above). Nothing else of the page is kept. */
export function readKeyPage(html: string): TheirPage {
  const doc = parse(html);
  const out: TheirPage = { passages: [], questions: [] };
  for (const list of doc.querySelectorAll("ol.ques")) {
    let group: number | null = null;
    // note 0052: a list that holds no `p` of its own takes the `p` just before it (only `br` between) as its passage, as the site's page
    // of CAT 2019 sets it; a `p` of direction lines taken so matches none of ours, and its questions are matched among ours that stand alone
    if (!kids(list).some((c) => tag(c) === "p")) {
      const before = pBefore(list);
      if (before) { const n = out.passages.length + 1; out.passages.push({ n, text: lines(before) }); group = n; }
    }
    for (const c of kids(list)) {
      if (tag(c) === "p") { const n = out.passages.length + 1; out.passages.push({ n, text: lines(c) }); group = n; continue; }
      if (tag(c) !== "li") continue;
      const stem = kids(c).filter((x) => tag(x) === "p").map((x) => lines(x)).join("\n");
      const choices = c.querySelectorAll("ol.choice > li").map((x) => lines(x).replace(/\n/g, " "));
      out.questions.push({ n: out.questions.length + 1, group, stem, choices, sentences: theirSentences(stem), mark: markOf(c, choices.length > 0) });
    }
  }
  return out;
}

// ---- our side: only the paper's words, from question.json and passage.json ---------------------------------------------------------

export interface OurQuestion { id: string; passage: string | null; form: "choice" | "typed"; words: string; choices: { id: string; text: string }[]; sentences: { number: number; text: string }[] }
export interface Ours { passages: { id: string; text: string }[]; questions: OurQuestion[] }

/** Our paper's words: each question.json and passage.json, as the build wrote them from the read files. No solution, no metadata. */
export function loadOurs(p: Paper): Ours {
  const qd = questionsDir(p), pd = passagesDir(p);
  const questions = readdirSync(qd).filter((x) => /^q\d+$/.test(x)).sort().map((x) => {
    const q = readJson(join(qd, x, "question.json"));
    return { id: q.id, passage: q.passage ?? null, form: q.answer_form === "typed" ? "typed" as const : "choice" as const,
      words: [q.direction ?? "", q.text].join("\n"), choices: q.choices ?? [], sentences: q.sentences ?? [] };
  });
  const passages = existsSync(pd) ? readdirSync(pd).filter((x) => /^p\d+$/.test(x)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))
    .map((x) => { const v = readJson(join(pd, x, "passage.json")); return { id: v.id, text: v.text }; }) : [];
  return { passages, questions };
}

// ---- the score, and the sure pick ---------------------------------------------------------------------------------------------------

const words = (s: string): string[] => s.normalize("NFKC").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
/** Dice score of two texts' words, counted with repeats: 1 for the same words, 0 for none shared. */
export function score(a: string, b: string): number {
  const A = words(a), B = words(b);
  if (!A.length || !B.length) return 0;
  const count = new Map<string, number>();
  for (const w of A) count.set(w, (count.get(w) ?? 0) + 1);
  let shared = 0;
  for (const w of B) { const c = count.get(w) ?? 0; if (c > 0) { shared++; count.set(w, c - 1); } }
  return (2 * shared) / (A.length + B.length);
}
const r3 = (x: number): number => Math.round(x * 1000) / 1000;

export interface Pick { ok: boolean; id: string | null; score: number; margin: number; why: "weak" | "tied" | "none" | null; near: string[] }
/** The sure pick among candidates: the best at least BAR and clear of the next by at least MARGIN. `near`: the best and any within the
 *  margin of it, for the reason of a pick that is not sure. */
export function pick(cands: { id: string; score: number }[]): Pick {
  if (!cands.length) return { ok: false, id: null, score: 0, margin: 0, why: "none", near: [] };
  const s = [...cands].sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  const best = s[0], margin = best.score - (s[1]?.score ?? 0);
  const near = s.filter((x) => best.score - x.score < MARGIN).map((x) => x.id);
  if (best.score < BAR) return { ok: false, id: best.id, score: r3(best.score), margin: r3(margin), why: "weak", near };
  if (margin < MARGIN) return { ok: false, id: best.id, score: r3(best.score), margin: r3(margin), why: "tied", near };
  return { ok: true, id: best.id, score: r3(best.score), margin: r3(margin), why: null, near: [best.id] };
}
const sm = (p: Pick) => ({ score: p.score, margin: p.margin });

// ---- the match ----------------------------------------------------------------------------------------------------------------------

/** Note 0044: where the marked choice's pick was tied and exactly one of ours is their marked choice's very words in the same order. */
export const SAME_WORDS = " then choice by the same words in order";
/** Note 0064: matched alone, with the block their page set apart before it (a passage of theirs that matched none of ours) joined. */
export const JOINED = "alone, their block before it joined as its direction line";
type How = "passage then question" | "alone" | typeof JOINED;
export interface Matched {
  how: How | `${How}${typeof SAME_WORDS}`;
  passage: { score: number; margin: number } | null;
  question: { score: number; margin: number };
  choice: { score: number; margin: number } | null;
  sentences: { count: number; lowest_score: number; smallest_margin: number } | null;
}
export interface KeyEntry { key: string | null; matched: Matched | null; why_none: string | null }

const questionWords = (stem: string, choices: string[]): string => [stem, ...choices].join("\n");

/** Their page matched to our paper: one entry for each of our questions, in our order. */
export function matchPaper(theirs: TheirPage, ours: Ours): Record<string, KeyEntry> {
  const out: Record<string, KeyEntry> = {};
  const reasons = new Map<string, string>();
  const note = (id: string, why: string) => { if (!reasons.has(id)) reasons.set(id, why); };

  // passages: theirs to ours, then two of theirs to one of ours undone
  const pmatch = new Map<number, { id: string; pick: Pick }>();
  const pfail = new Map<number, { why: string; near: string[] }>();
  for (const tp of theirs.passages) {
    const p = pick(ours.passages.map((op) => ({ id: op.id, score: score(tp.text, op.text) })));
    if (p.ok) pmatch.set(tp.n, { id: p.id!, pick: p }); else pfail.set(tp.n, { why: `their passage had no sure match (${p.why}, score ${p.score}, margin ${p.margin})`, near: p.near });
  }
  const twice = new Set([...pmatch.values()].map((x) => x.id).filter((id, i, all) => all.indexOf(id) !== i));
  for (const [n, m] of [...pmatch]) if (twice.has(m.id)) { pmatch.delete(n); pfail.set(n, { why: "two of their passages matched one passage of ours", near: [m.id] }); }

  // questions: within the passage first, then among ours that stand alone
  const alone = ours.questions.filter((q) => q.passage === null);
  const qmatch: { t: TheirQuestion; id: string; how: Matched["how"]; q: Pick; p: Pick | null }[] = [];
  for (const t of theirs.questions) {
    const tw = questionWords(t.stem, t.choices);
    const vs = (qs: OurQuestion[]) => pick(qs.map((q) => ({ id: q.id, score: score(tw, questionWords(q.words, q.choices.map((c) => c.text))) })));
    const pm = t.group !== null ? pmatch.get(t.group) : undefined;
    const inPassage = pm ? vs(ours.questions.filter((q) => q.passage === pm.id)) : null;
    if (inPassage?.ok) { qmatch.push({ t, id: inPassage.id!, how: "passage then question", q: inPassage, p: pm!.pick }); continue; }
    const asAlone = vs(alone);
    if (asAlone.ok) { qmatch.push({ t, id: asAlone.id!, how: "alone", q: asAlone, p: null }); continue; }
    // note 0064: a block their page sets as a passage that matched none of ours surely is read as the direction line of each question
    // under it, joined before that question's words, and tried again among ours that stand alone; only where the try without it was
    // not sure, so that every match made without it stays as it was. Where the block sits decides it, never what it says.
    const block = t.group !== null && !pmatch.has(t.group) && pfail.get(t.group)?.why.startsWith("their passage had no sure match")
      ? theirs.passages.find((x) => x.n === t.group) : undefined;
    if (block) {
      const tb = questionWords([block.text, t.stem].join("\n"), t.choices);
      const joined = pick(alone.map((q) => ({ id: q.id, score: score(tb, questionWords(q.words, q.choices.map((c) => c.text))) })));
      if (joined.ok) { qmatch.push({ t, id: joined.id!, how: JOINED, q: joined, p: null }); continue; }
    }
    // no sure match: the reason goes to our nearest question(s)
    const tried = [inPassage, asAlone].filter((x): x is Pick => x !== null).sort((a, b) => b.score - a.score)[0];
    const pf = t.group !== null ? pfail.get(t.group) : undefined;
    if (pf) for (const q of ours.questions.filter((q) => q.passage !== null && pf.near.includes(q.passage))) note(q.id, pf.why);
    for (const id of tried.near) note(id, `their nearest question's match was ${tried.why} (score ${tried.score}, margin ${tried.margin})`);
  }
  const taken = new Map<string, number>();
  for (const m of qmatch) taken.set(m.id, (taken.get(m.id) ?? 0) + 1);

  for (const q of ours.questions) {
    const ms = qmatch.filter((m) => m.id === q.id);
    if ((taken.get(q.id) ?? 0) > 1) { out[q.id] = { key: null, matched: null, why_none: `two or more of their questions matched it (${ms.length})` }; continue; }
    if (!ms.length) { out[q.id] = { key: null, matched: null, why_none: reasons.get(q.id) ?? "no question of theirs matched it" }; continue; }
    const m = ms[0];
    const matched: Matched = { how: m.how, passage: m.p ? sm(m.p) : null, question: sm(m.q), choice: null, sentences: null };
    out[q.id] = keyOf(m.t, q, matched);
  }
  return out;
}

/** The key of one matched question, in our ids or our numbering; or none, and why. */
function keyOf(t: TheirQuestion, q: OurQuestion, matched: Matched): KeyEntry {
  const none = (why: string): KeyEntry => ({ key: null, matched, why_none: why });
  if (!t.mark) return none("their page marks no answer for it");
  if (q.form === "choice") {
    if (!t.mark.letter) return none("their mark is not a choice, and ours is a question with choices");
    const i = t.mark.letter.charCodeAt(0) - 65;
    const theirs = t.choices[i];
    if (theirs === undefined) return none("their mark names a choice their question does not have");
    if (score(t.mark.words, theirs) < BAR) return none("the words of their mark differ from the choice its letter names");
    const c = pick(q.choices.map((x) => ({ id: x.id, score: score(theirs, x.text) })));
    matched.choice = sm(c);
    if (c.ok) return { key: c.id, matched, why_none: null };
    // note 0044: a tied pick only, and only where exactly one of ours is their marked choice's very words, in the same order (the words
    // as the score reads them: case and marks left out). Its score and margin stay as found. A weak pick is never helped by this.
    if (c.why === "tied") {
      const tw = words(theirs).join(" ");
      const same = q.choices.filter((x) => words(x.text).join(" ") === tw);
      if (same.length === 1) { matched.how = `${matched.how as How}${SAME_WORDS}`; return { key: same[0].id, matched, why_none: null }; }
    }
    return none(`their marked choice matched none of ours surely (${c.why})`);
  }
  if (!t.mark.typed) {
    // note 0031: their page may set our typed question with choices; it is keyed only when their choices are our sentences, one to one
    if (!t.mark.letter || !t.choices.length) return none("their mark is a choice, and ours is typed");
    if (t.choices.length !== q.sentences.length) return none(`their mark is a choice, and ours is typed; their choices are not our sentences (${t.choices.length} against ${q.sentences.length})`);
    const map = new Map<number, number>(), picks: Pick[] = [];
    let low = Infinity, small = Infinity;
    for (const [i, c] of t.choices.entries()) {
      const p = pick(q.sentences.map((x) => ({ id: String(x.number), score: score(c, x.text) })));
      if (!p.ok) return none(`their mark is a choice, and ours is typed; a choice of theirs matched none of our sentences surely (${p.why})`);
      low = Math.min(low, p.score); small = Math.min(small, p.margin);
      map.set(i, Number(p.id)); picks.push(p);
    }
    if (new Set(map.values()).size !== map.size) return none("their mark is a choice, and ours is typed; two of their choices matched one sentence of ours");
    const i = t.mark.letter.charCodeAt(0) - 65;
    const theirs = t.choices[i];
    if (theirs === undefined) return none("their mark names a choice their question does not have");
    if (score(t.mark.words, theirs) < BAR) return none("the words of their mark differ from the choice its letter names");
    matched.sentences = { count: map.size, lowest_score: r3(low), smallest_margin: r3(small) };
    matched.choice = sm(picks[i]);
    return { key: String(map.get(i)), matched, why_none: null };
  }
  if (!t.sentences.length || t.sentences.length !== q.sentences.length) return none(`their numbered sentences could not be read as ours (${t.sentences.length} against ${q.sentences.length})`);
  const map = new Map<string, number>();
  let low = Infinity, small = Infinity;
  for (const s of t.sentences) {
    const p = pick(q.sentences.map((x) => ({ id: String(x.number), score: score(s.text, x.text) })));
    if (!p.ok) return none(`a sentence of theirs matched none of ours surely (${p.why})`);
    low = Math.min(low, p.score); small = Math.min(small, p.margin);
    map.set(String(s.number), Number(p.id));
  }
  if (new Set(map.values()).size !== map.size) return none("two of their sentences matched one sentence of ours");
  // note 0041: words beside a typed mark (other than the mark itself) must be the one sentence it names, as a choice's words must be
  if (t.mark.words !== "" && t.mark.words !== t.mark.typed) {
    if (t.mark.typed.length !== 1) return none("their mark holds words beside an order");
    const named = t.sentences.find((s) => String(s.number) === t.mark!.typed);
    if (!named || score(t.mark.words, named.text) < BAR) return none("the words of their mark differ from the sentence it names");
  }
  matched.sentences = { count: map.size, lowest_score: r3(low), smallest_margin: r3(small) };
  const value = [...t.mark.typed].map((d) => map.get(d));
  if (value.some((x) => x === undefined)) return none("their typed value names a sentence their question does not have");
  return { key: value.join(""), matched, why_none: null };
}

// ---- the run ------------------------------------------------------------------------------------------------------------------------

/** The kept pages of a paper, in page order, from the inventory the fetch program wrote. */
export function keptPages(root: string, year: number, slot: number, source?: KeySource): string[] {
  return findKeptPages(root, year, slot, source).files;
}

type Kept = Parameters<typeof final>[0];
export interface FoundPages { files: string[]; from: "inventory" | "an earlier run" | null; why: string | null }

/** A paper's kept pages, in page order. Where the latest run's inventory has a row for the paper, from it, as before. Else (note 0044:
 *  the fetch program writes the inventory whole each run, so a paper fetched in an earlier run has no row there) from what the fetch
 *  program kept in raw-keys/: its record of every answer (index.jsonl), the last final answer for each address as the program itself
 *  takes it (`final`); the kept index page; the paper's links on it, chosen by the program's own rule (`chooseLinks`); and each link's
 *  kept answer, which must be a final 200 with its body kept. No request of any kind is made. `source` is the key source's settings
 *  (config/pastpapers.json, `2iim`), read only when the inventory has no row for the paper. */
export function findKeptPages(root: string, year: number, slot: number, source?: KeySource): FoundPages {
  const dir = join(root, RAW_KEYS);
  const nowhere: FoundPages = { files: [], from: null, why: `no kept page for ${year} slot ${slot} in ${RAW_KEYS}; nothing is fetched here` };
  const inv = join(dir, "inventory.json");
  const rows: any[] = existsSync(inv) ? readJson(inv).rows ?? [] : [];
  const mine = rows.filter((r) => r.year === year && r.slot === slot);
  if (mine.length) {
    const files = mine.filter((r) => r.got === "got" && typeof r.file === "string").sort((a, b) => a.page - b.page).map((r) => join(dir, r.file)).filter(existsSync);
    return files.length ? { files, from: "inventory", why: null } : nowhere;
  }
  const record = join(dir, "index.jsonl");
  if (!existsSync(record)) return nowhere;
  const kept = new Map<string, Kept>();
  for (const line of readFileSync(record, "utf8").split("\n").filter(Boolean)) { const k = JSON.parse(line) as Kept; if (final(k)) kept.set(k.address, k); }
  const s = source ?? loadConfig().key_sources[SOURCE_NAME];
  const indexAddress = new URL(s.index, s.base).toString();
  const idx = kept.get(indexAddress);
  if (!idx || idx.status !== 200 || !idx.file || !existsSync(join(dir, idx.file))) return nowhere;
  const links = chooseLinks(readFileSync(join(dir, idx.file), "utf8"), indexAddress, s).find((p) => p.year === year && p.slot === slot)?.links ?? [];
  if (links.length > s.pages_a_paper_most) return { files: [], from: null, why: `the kept list gives ${links.length} links for ${year} slot ${slot}, more than ${s.pages_a_paper_most}; no key is read` };
  const answers = links.map((l) => kept.get(l));
  if (!links.length || answers.every((k) => k === undefined)) return nowhere;
  const bad = answers.filter((k) => k === undefined || k.status !== 200 || !k.file || !existsSync(join(dir, k.file)));
  if (bad.length) return { files: [], from: null, why: `a page of ${year} slot ${slot} was kept, but not as a final 200 (${bad.map((k) => (k ? String(k.status) : "not kept")).join(", ")}); no key is read` };
  return { files: answers.map((k) => join(dir, k!.file!)), from: "an earlier run", why: null };
}

export const keyPath = (root: string, year: number, slot: number): string => join(root, KEYS_FOLDER, `${year}-slot${slot}.json`);

export interface ReadKeysResult { code: 0 | 1; lines: string[] }

/** Reads, matches and writes the key file of one paper. `lines` is what the command prints: counts, our numbers, scores; no word of theirs. */
export function readKeys(o: Paper & { source?: KeySource }): ReadKeysResult {
  const root = resolve(o.root), { year, slot } = o;
  const why = paperReady(root, year, slot);
  if (why) return { code: 1, lines: [`refused: ${year} slot ${slot} ${why}; no key is read`] };
  const found = findKeptPages(root, year, slot, o.source);
  if (!found.files.length) return { code: 1, lines: [`refused: ${found.why}`] };
  const files = found.files;
  const page: TheirPage = { passages: [], questions: [] };
  for (const f of files) {
    const one = readKeyPage(readFileSync(f, "utf8"));
    const shift = page.passages.length;
    for (const p of one.passages) page.passages.push({ ...p, n: p.n + shift });
    for (const q of one.questions) page.questions.push({ ...q, n: page.questions.length + 1, group: q.group === null ? null : q.group + shift });
  }
  const entries = matchPaper(page, loadOurs({ root, year, slot }));
  const file = { source: SOURCE_NAME, official: false, questions: entries };
  mkdirSync(join(root, KEYS_FOLDER), { recursive: true });
  writeFileSync(keyPath(root, year, slot), toJson(file));

  const ids = Object.keys(entries), keyed = ids.filter((x) => entries[x].key !== null);
  const ms = ids.map((x) => entries[x]).filter((e) => e.key !== null).map((e) => e.matched!);
  const scores = ms.flatMap((m) => [m.passage, m.question, m.choice].filter((x) => x !== null).map((x) => x!.score)).concat(ms.flatMap((m) => (m.sentences ? [m.sentences.lowest_score] : [])));
  const margins = ms.flatMap((m) => [m.passage, m.question, m.choice].filter((x) => x !== null).map((x) => x!.margin)).concat(ms.flatMap((m) => (m.sentences ? [m.sentences.smallest_margin] : [])));
  const lines = [
    `${year} slot ${slot}: ${files.length} kept page(s), found by ${found.from === "inventory" ? "the inventory" : "an earlier run's kept answers"}; theirs: ${page.passages.length} passages, ${page.questions.length} questions (${page.questions.filter((q) => q.mark?.typed).length} typed, ${page.questions.filter((q) => !q.mark).length} with no mark)`,
    `ours: ${ids.length} questions; with a key ${keyed.length}, without ${ids.length - keyed.length}`,
    `among those keyed: lowest score ${scores.length ? Math.min(...scores) : "-"}, smallest margin ${margins.length ? Math.min(...margins) : "-"} (bar ${BAR}, margin ${MARGIN})`,
    ...ids.map((x) => { const e = entries[x], n = x.slice(-3);
      return e.key !== null ? `${n}: keyed, ${e.matched!.how}` : `${n}: no key: ${e.why_none}`; }),
    `written: ${keyPath(".", year, slot).replace(/^\.\//, "")}`,
  ];
  return { code: 0, lines };
}

function main(): void {
  const { values } = parseArgs({ options: { paper: { type: "string" }, root: { type: "string", default: "." } } });
  if (!values.paper) { console.log("give --paper <year>-<slot>, as 2025-1"); process.exitCode = 1; return; }
  const { year, slot } = parsePaper(values.paper);
  const r = readKeys({ root: resolve(values.root!), year, slot });
  for (const l of r.lines) console.log(l);
  process.exitCode = r.code;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

/**
 * One paper's page read into its questions, by the paths a source names in config/pastpapers.json (note 0134b). Only these are read:
 * the question, its number, its text, its choices, the typed-answer box, the key the page marks, the passage it belongs to, the
 * section it is in, and the addresses of its pictures. Nothing else on the page is read: not the site's solution, explanation, video,
 * hints, or its own words around the question. A path is a CSS selector; `selector@attr` reads an attribute, `@attr` one of the node
 * itself.
 * Text is read with its paragraphs kept apart (`textOf`): each block, and each <br>, is a line of its own (the bank's note 0001); in a
 * passage, a paragraph cut mid-sentence by the page is joined again, by a closed rule (`isCut`: the bank's note 0055).
 */
import { parse, type HTMLElement, type Node } from "node-html-parser";

export interface ReadPaths {
  /** Each question's node. */ question: string;
  /** Its number on the paper, from the question's node. */ number: string;
  /** Its text, inside the question's node. */ text: string;
  /** Each choice, inside the question's node; `choice_id` and `choice_text` inside a choice. */ choice: string; choice_id: string; choice_text: string;
  /** The box for a typed answer, inside the question's node. */ typed: string;
  /** The key, where the page marks it, inside the question's node. */ key: string;
  /** A passage, or a set's shared words: it belongs to the questions after it, up to the next block, and never past the end of
   * the section its first question is in (note 0001). See `alone` and `direction` for blocks that are not passages. */ passage: string;
  /** Each section's block in the page's own list of questions; `section_label` and `section_numbers` inside a block. */ section: string; section_label: string; section_numbers: string;
  /** A picture inside a text, a choice or a passage: its address. */ picture: string;
  /** A `passage` block whose words match one of these (a regular expression, any case) is not a passage: it only says that the
   * questions after it, up to the next block, stand alone. Nothing of it is kept. */ alone?: string[];
  /** A `passage` block whose words match one of these is the paper's direction for the questions after it, up to the next block:
   * they stand alone, and each keeps the direction's words as found. */ direction?: string[];
  /** A passage block whose first line matches one of these (the whole line) begins with the paper's direction for the passage (the
   * line that says a passage follows with its questions): that line is kept, as found, in the passage's `direction`, and left out of
   * its `text` (the bank's note 0005). Where the next lines are on the list too, they go with it, each on its line. Known by this closed list, not by the page: the page does not mark the line apart the same way
   * in every paper. A passage whose first line is not on the list keeps its text whole, and its direction is null. */ passage_direction?: string[];
}
/** What a page asks that is not open to us: a mark on the page (a sign-in form, a pay wall). */
export interface Gate { marks: string[] }

export interface Choice { id: string; text: string; html: string; pictures: string[] }
export interface ReadQuestion {
  number: number; sectionLabel: string | null; kind: "choices" | "typed" | null;
  text: string; html: string; pictures: string[]; choices: Choice[]; key: string | null; passage: number | null; direction: string | null;
}
/** A passage: `text` is the passage's own words; `direction` the paper's line before it, as found, or null (note 0005); `html` the
 * block as the page has it, whole. */
export interface ReadPassage { index: number; direction: string | null; text: string; html: string; pictures: string[] }
export interface ReadPage { questions: ReadQuestion[]; passages: ReadPassage[]; gated: boolean }

const split = (path: string): [string, string | null] => {
  const at = path.lastIndexOf("@");
  return at < 0 ? [path, null] : [path.slice(0, at), path.slice(at + 1)];
};
/** Each value a path finds inside `root`: an attribute's, or a node's. */
const all = (root: HTMLElement, path: string): (HTMLElement | string)[] => {
  const [sel, attr] = split(path);
  const nodes = sel ? root.querySelectorAll(sel) : [root];
  return attr ? nodes.map((n) => n.getAttribute(attr)).filter((v): v is string => v !== undefined && v !== "") : nodes;
};
const one = (root: HTMLElement, path: string): HTMLElement | string | null => all(root, path)[0] ?? null;
/** A block's tags: each starts a new line in the text. */
const BLOCK = new Set(["P", "DIV", "LI", "UL", "OL", "BLOCKQUOTE", "H1", "H2", "H3", "H4", "H5", "H6", "TABLE", "TR", "SECTION", "ARTICLE", "PRE"]);
/** A node's words, its paragraphs kept apart: each block (and each <br>) is a line of its own, however the page's source is laid out;
 * the spaces inside a line are made one. */
export function textOf(n: HTMLElement): string {
  const lines: string[] = [];
  let cur = "";
  const end = (): void => { const t = cur.replace(/\s+/g, " ").trim(); if (t) lines.push(t); cur = ""; };
  const walk = (x: Node): void => {
    if (x.nodeType === 3) { cur += x.text; return; }
    if (x.nodeType !== 1) return;
    const tag = (x as HTMLElement).tagName;
    if (tag === "BR") { end(); return; }
    if (tag === "SCRIPT" || tag === "STYLE") return;
    const block = BLOCK.has(tag);
    if (block) end();
    for (const c of x.childNodes) walk(c);
    if (block) end();
  };
  walk(n); end();
  return lines.join("\n");
}
const str = (v: HTMLElement | string | null): string | null => v === null ? null : typeof v === "string" ? v : textOf(v);
const pics = (n: HTMLElement | null, path: string): string[] => n ? all(n, path).map((v) => typeof v === "string" ? v : "").filter(Boolean) : [];

/** A passage block's text split into the paper's direction (its first lines, each on the list, in a row; most often one line) and the
 * passage's own text. A block whose first line is not on the list keeps its text whole, with no direction; a block that is nothing but
 * such lines is left whole too. */
export function passageDirection(text: string, list: string[] | undefined): { direction: string | null; rest: string } {
  const lines = text.split("\n");
  let k = 0;
  while (k < lines.length - 1 && (list ?? []).some((rx) => new RegExp(rx, "i").test(lines[k]))) k++;
  if (k === 0) return { direction: null, rest: text };
  return { direction: lines.slice(0, k).join("\n"), rest: lines.slice(k).join("\n") };
}

/** A sentence's end at the end of a line: `.`, `?`, `!`, `:` or `…`, with any closing quotes or brackets after it (note 0055). */
const SENTENCE_END = /[.?!:…]["'”’)\]»}]*$/u;
/** Whether two paragraphs in a row are one paragraph cut mid-sentence by the page (the bank's note 0055), by a closed rule: the first
 * ends with no sentence end, and the second begins with a lower-case letter. Never by what a sentence means. */
export const isCut = (first: string, second: string): boolean => !SENTENCE_END.test(first.trimEnd()) && /^\p{Ll}/u.test(second);
/** Paragraphs with each cut joined: one space between the parts, none after a dash. `map[i]` is the joined paragraph number (from 1)
 * that the paragraph i + 1 of the list given went into. */
export function joinCut(paragraphs: string[]): { paragraphs: string[]; map: number[] } {
  const out: string[] = [], map: number[] = [];
  for (const x of paragraphs) {
    const last = out.length - 1;
    if (last >= 0 && isCut(out[last], x)) out[last] = /[-‐‑–—]$/u.test(out[last]) ? out[last] + x : `${out[last]} ${x}`;
    else out.push(x);
    map.push(out.length);
  }
  return { paragraphs: out, map };
}
/** The pairs of a text's paragraphs (its lines) that the rule would join: the number of the first of each pair, from 1. */
export function cutPairs(text: string): number[] {
  const lines = text.split("\n");
  return lines.slice(1).flatMap((x, i) => isCut(lines[i], x) ? [i + 1] : []);
}

export function readPage(html: string, p: ReadPaths, gate: Gate): ReadPage {
  const d = parse(html);
  const gated = gate.marks.some((m) => d.querySelector(m) !== null);
  const sectionOf = new Map<number, string>();
  for (const block of d.querySelectorAll(p.section)) {
    const label = str(one(block, p.section_label));
    if (!label) continue;
    for (const n of all(block, p.section_numbers)) {
      const num = Number(str(n));
      if (Number.isInteger(num) && !sectionOf.has(num)) sectionOf.set(num, label);
    }
  }
  const questions: ReadQuestion[] = [], passages: ReadPassage[] = [];
  const qSel = split(p.question)[0], pSel = split(p.passage)[0];
  const passageNodes = new Set(d.querySelectorAll(pSel));
  const matches = (list: string[] | undefined, t: string): boolean => (list ?? []).some((rx) => new RegExp(rx, "i").test(t));
  /** What the questions after the last block belong to: a passage, a direction, or nothing; and the section of the first of them. */
  let current: { passage: number | null; direction: string | null; section: string | null | undefined } = { passage: null, direction: null, section: undefined };
  for (const n of d.querySelectorAll(`${qSel}, ${pSel}`)) {
    if (passageNodes.has(n)) {
      const text = textOf(n);
      if (matches(p.alone, text)) current = { passage: null, direction: null, section: undefined };
      else if (matches(p.direction, text)) current = { passage: null, direction: text, section: undefined };
      else {
        const { direction, rest } = passageDirection(text, p.passage_direction);
        // a paragraph cut mid-sentence by the page is one paragraph (note 0055); html keeps the block as the page has it
        const joined = joinCut(rest.split("\n")).paragraphs.join("\n");
        passages.push({ index: passages.length + 1, direction, text: joined, html: n.innerHTML, pictures: pics(n, p.picture) });
        current = { passage: passages.length, direction: null, section: undefined };
      }
      continue;
    }
    const number = Number(str(one(n, p.number)));
    const textNode = one(n, p.text);
    const t = typeof textNode === "string" || textNode === null ? null : textNode;
    const choices: Choice[] = all(n, p.choice).filter((c): c is HTMLElement => typeof c !== "string").map((c) => {
      const body = one(c, p.choice_text), b = typeof body === "string" || body === null ? null : body;
      return { id: str(one(c, p.choice_id)) ?? "", text: b ? textOf(b) : "", html: b?.innerHTML ?? "", pictures: pics(b, p.picture) };
    });
    const typed = all(n, p.typed).length > 0;
    const sectionLabel = sectionOf.get(number) ?? null;
    // a block belongs to the questions after it in its own section only: a question past a section's end is given nothing of it
    if (current.section === undefined) current.section = sectionLabel;
    else if (current.section !== sectionLabel) current = { passage: null, direction: null, section: sectionLabel };
    questions.push({
      number: Number.isInteger(number) ? number : NaN, sectionLabel,
      kind: choices.length ? "choices" : typed ? "typed" : null,
      text: t ? textOf(t) : "", html: t?.innerHTML ?? "", pictures: pics(t, p.picture), choices,
      key: str(one(n, p.key)), passage: current.passage, direction: current.direction,
    });
  }
  return { questions, passages, gated };
}

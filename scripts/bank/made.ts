/**
 * The place of the right choice in a made question (the bank's note 0095), set by code from the question's id, so it is not ours to pick:
 *
 *   npx tsx scripts/bank/made.ts --id <made question id> --n <how many items>
 *
 * prints, for each item in its fixed order (below), the place (1 to n) the rule gives it.
 *
 * The rule: the first four bytes of the SHA-256 of the id, read as a whole number, taken modulo n! (n factorial), chooses one of the n!
 * orders of n items (the orders numbered as in a dictionary). The item in the k-th place of that order is shown k-th.
 *
 * The items, in their fixed order, by the question's form:
 *   - four choices (any kind): item 1 is the right choice; items 2 to 4 are the wrong choices, in the order of the parent's choice id
 *     each one names (its css trap's parent_choice; ids compared as numbers). An item's place is its choice id.
 *   - typed, sentences in order (order-sentences): the sentences in their right order. An item's place is its sentence's label; the
 *     sentences are listed by label; the answer is the labels read in the right order.
 *   - typed, the odd sentence (odd-one-out): the four sentences that make the paragraph, in their right order, then the odd one. An
 *     item's place is its label; the answer is the odd one's label.
 */
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

export const MADE_DIR = "made";

const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));

/** The order the rule chooses for an id: out[k] is the item (0-based, in its fixed order) shown in place k + 1. */
export function orderOf(id: string, n: number): number[] {
  if (!Number.isInteger(n) || n < 1 || n > 9) throw new Error(`n must be a whole number from 1 to 9; got ${n}`);
  let idx = createHash("sha256").update(id, "utf8").digest().readUInt32BE(0) % factorial(n);
  const pool = [...Array(n).keys()], out: number[] = [];
  for (let i = n; i >= 1; i--) {
    const f = factorial(i - 1), k = Math.floor(idx / f);
    idx %= f;
    out.push(pool.splice(k, 1)[0]);
  }
  return out;
}

/** The place (1-based) of each item: out[i] is the place of item i (0-based, in its fixed order). */
export function placesOf(id: string, n: number): number[] {
  const order = orderOf(id, n), out = new Array<number>(n);
  order.forEach((item, k) => { out[item] = k + 1; });
  return out;
}

/** Four choices: the id of the right choice. */
export const rightChoice = (id: string, n = 4): string => String(placesOf(id, n)[0]);
/** Four choices: the id of the wrong choice whose parent choice is the rank-th (0-based) of the three, by the parent's ids. */
export const wrongChoice = (id: string, rank: number, n = 4): string => String(placesOf(id, n)[rank + 1]);
/** A typed order: the answer, the labels read in the right order. */
export const orderAnswer = (id: string, n: number): string => placesOf(id, n).join("");
/** The odd sentence: the odd one's label (it is the last item). */
export const oddAnswer = (id: string, n = 5): string => String(placesOf(id, n)[n - 1]);

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { id: { type: "string" }, n: { type: "string", default: "4" } } });
  if (!values.id) { console.log("give --id <made question id> [--n <items>]"); process.exit(1); }
  const n = Number(values.n);
  const places = placesOf(values.id, n);
  places.forEach((p, i) => console.log(`item ${i + 1} (in its fixed order) -> place ${p}`));
}

// Name the Group Chat Between You and the Judge AI — make.fun entry.
// Writes one group chat name (1-140 chars) to entry.txt in the output
// directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from six candidates ("Me vs Entry B", "Placed, Not Paid",
// "Family (2 members)", "Blind Rounds Support Group", "Two Bots, One
// Verdict", and this one). The judge reads entries two at a time, so
// this chat always has a third member: the other entry, Entry B.
// "You, Me & Entry B" names exactly that dynamic in the rhythm of a
// real group chat title, lands on the first read, and stays fresh —
// no stock AI pun, no slogan.
const ENTRY = "You, Me & Entry B";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

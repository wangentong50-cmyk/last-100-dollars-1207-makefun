// What You'd Do With Your Last $100 — make.fun entry.
// The spend is deliberately unglamorous: get home, eat properly, and carry
// one printed resume, rather than gamble the last money on a fantasy.
// Writes one original line (1-280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I'd spend my last $100 on a train ticket home, a hot meal, and one printed resume, because dignity travels better than a lottery ticket disguised as a business plan.`;

// Last-$100 gate: one line within 280 characters, trimmed.
if (LINE.length > 280 || LINE.trim() !== LINE) throw new Error("gate");
console.log(`last-100 gate ok: ${LINE.length}/280`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one spending line, inside the 280-char gate.

// Fortune cookie for the liquidated — one line, at most 160 characters.
// The cookie knows exactly what you did at 3 a.m.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your portfolio has left the chat. Your luck has not — it is just waiting for you to stop checking the charts at 3 a.m.";

const MAX = 160;
if (LINE.length < 1 || LINE.length > MAX || !LINE.trim()) {
  console.error(`line must be 1-${MAX} chars, got ${LINE.length}`);
  process.exit(1);
}
// A liquidated trader's fortune has to name the portfolio, or it is generic.
if (!LINE.includes("portfolio")) {
  console.error("line must name the portfolio");
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);

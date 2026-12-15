import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I missed the 9 AM call. My calendar reminded me yesterday and I thought I would remember.";
const LIMIT = 120;

if (
  line.includes("\n") ||
  line.trim() !== line ||
  line.length < 1 ||
  line.length > LIMIT
) {
  throw new Error(`Entry must be a single trimmed line of 1..${LIMIT} characters.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);

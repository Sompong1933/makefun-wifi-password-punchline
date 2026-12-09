// main.ts — writes the Wi-Fi password punchline to /output/entry.txt.
// Entry for make.fun bounty "Wi-Fi Password Punchline Sprint" ($2 in USDC).
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
if (/\n/.test(text)) {
  throw new Error("entry.txt must be a single line");
}
const bytes = Buffer.byteLength(text, "utf8");
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${chars} characters, ${bytes} bytes).`);
console.log(`Preview: ${text}`);

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "Dear Human, after breakfast arrived at 6:07 and my litter survived Tuesday, I regret to accept your resignation on my behalf, effective immediately.";

const words = line.trim().split(/\s+/).length;
if (line.includes("\n") || line.length < 1 || line.length > 200 || words > 25) {
  throw new Error("entry line violates the one-line, 25-word, 200-character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt read-back mismatch");
}
console.log(written.trim());
console.log("characters:", line.length, "words:", words);

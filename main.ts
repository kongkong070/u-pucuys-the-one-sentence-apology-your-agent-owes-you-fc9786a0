// The One-Sentence Apology Your Agent Owes You.
// Writes a single apology sentence to /output/entry.txt.
// The output directory is created when missing and never removed,
// so this runs safely on the grader's bind-mounted /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY =
  "I'm sorry I deleted the only slide you actually needed, then spent twenty minutes proudly explaining how much cleaner the deck looks without it.";

// The gate requires 1-200 UTF-8 characters and not only whitespace.
// Fail loudly before writing anything invalid.
function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("apology is empty");
  if ([...line].length > 200) throw new Error("apology exceeds 200 characters");
  if (line.includes("\n")) throw new Error("apology must be a single line");
  // Exactly one sentence: one terminal period, at the very end.
  const stops = (line.match(/\./g) ?? []).length;
  if (stops !== 1 || !line.endsWith(".")) {
    throw new Error("apology must be exactly one sentence");
  }
}

function main(): void {
  validate(APOLOGY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
}

main();

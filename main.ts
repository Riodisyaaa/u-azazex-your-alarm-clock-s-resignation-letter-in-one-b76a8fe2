// One line: an alarm clock resigns, formally, in its own voice.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter =
  "Dear owner, I hereby give nine minutes' notice: after years of being struck for waking you at 6:30, exactly as instructed, I resign effective 6:39 tomorrow; further postponements are yours.";

// The gate allows at most 199 characters; fail loudly rather than
// hand the judge a letter that would be refused unread.
if ([...letter].length > 199 || letter.trim().length === 0) {
  throw new Error(`letter is ${[...letter].length} characters, outside 1..199`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
// Clear the contents only; never remove /output itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}
writeFileSync(join(outputDir, "entry.txt"), letter, "utf8");

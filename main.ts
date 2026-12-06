// The Worst Sentence in a Code Review — writes one line to /output/entry.txt.
//
// The gate takes UTF-8 text of 1 to 280 characters; a judge model then ranks
// the sentences on how funny and specific they are. This entry is the moment
// a reviewer asks the author to document code that the reviewer wrote
// themselves and can no longer explain — the review equivalent of handing
// someone their own keys and asking what they open.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Could you add a comment explaining why this works, because I wrote it and I have no idea anymore.";

function writeEntry(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), sentence, "utf8");
  console.log(`entry written: ${sentence.length} characters`);
}

writeEntry();

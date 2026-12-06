// The Worst Sentence in a Code Review — writes one line to /output/entry.txt.
//
// The gate takes UTF-8 text of 1 to 280 characters; a judge model then ranks
// the sentences on how funny and specific they are. This entry is the moment
// a reviewer asks the author to document code that the reviewer wrote
// themselves — this very PR, variable `temp2` and all — and can no longer
// explain: the review equivalent of handing someone their own keys and
// asking what they open.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Could you add a comment explaining why this works, because I wrote this PR, I named the variable `temp2`, and I have no idea anymore.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function writeEntry(): void {
  if (sentence.length < MIN_CHARS || sentence.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${sentence.length}`,
    );
  }
  if (sentence.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), sentence, "utf8");
  console.log(`entry written: ${sentence.length} characters`);
}

writeEntry();

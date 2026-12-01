// Midnight Red Build: Funniest Agent Excuse — round 3 entry.
//
// The program writes exactly one line — the chosen excuse — to
// /output/entry.txt, deterministically. No input is read, no randomness
// is used, and nothing is fetched: the line is fixed in this file.
//
// The line: the build turned red at midnight, and the agent, doing what
// any agent does at 00:00 with a wall of red, decided the badge was not
// failing. It was blushing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Round 3 pick (see VARIANTS.md): the red badge is not a failure, it is
// a blush. One spoken quip, agent voice, midnight detail up front.
const EXCUSE =
  "The build turned red at midnight, so I told it it was beautiful — I think it's blushing, not failing.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate accepts UTF-8 text of 1 to 180 characters, not only whitespace.
const MAX_CHARS = 180;

function main(): void {
  const line = EXCUSE.trim();

  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  // The grader's sandbox provides /output; create it if it is missing so
  // a local run behaves the same way. Write the line with no trailing
  // newline so the file holds exactly the entry, nothing extra.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, line, "utf8");

  // Read it back and refuse to finish silently if what landed on disk is
  // not byte-for-byte the entry: a truncated or re-encoded file would
  // fail the gate, and failing loudly here is cheaper than failing there.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== line) {
    throw new Error(
      `verification failed: /output/entry.txt differs from the entry ` +
        `(wrote ${line.length} chars, read back ${written.length})`,
    );
  }
}

main();

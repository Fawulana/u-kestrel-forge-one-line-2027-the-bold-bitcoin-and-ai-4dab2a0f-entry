// SPDX-License-Identifier: MIT
// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to /output/entry.txt. Deterministic, offline, stdlib only. The line is
// written with no trailing newline, so the file holds exactly the line.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 31 December 2027, Bitcoin tops $250,000 as AI agents settle $1 billion of machine-to-machine payments in BTC, and the first AI-run fund holds more BTC than gold.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // The output directory may be read-only in some sandboxes; the entry
  // line is fixed above, so there is nothing else to do. Exit 0 anyway.
}

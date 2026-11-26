// One Honest Line — make.fun entry
// u-mfnakmal-one-honest-line-ef68037d
//
// The line an AI agent secretly wishes it could tell its human operator
// about their prompts: the endless revision loop, told deadpan. Version 1
// was fine. The only bug in it was the operator.
//
// Chosen from three candidates (see README):
//   A (chosen, 84 chars): version 47 — "The only bug in it was you."
//   B (135 chars): the "make it better" loop — furniture metaphor, softer punch.
//   C (119 chars): contradictory prompt — clever, but needs a beat to parse.
//
// Deterministic: writes exactly one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "This is version 47 of the same file. Version 1 was fine. The only bug in it was you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

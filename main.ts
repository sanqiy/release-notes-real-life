// Release Notes From Real Life — make.fun bounty entry.
//
// The entry is a single line, at most 160 characters, formatted as a
// changelog entry or release note for an everyday human habit or a minor
// life bug. This program writes that line to /output/entry.txt, where a
// sealed scorer checks the gate and the house judge compares it pairwise
// against the other entries, weighing wit, specificity and punch.
//
// The line itself: a flat, factual changelog for a gym membership that
// has sat at version 0.0.1 for 14 months. The joke is specific to this
// habit — "motivation crashes on launch every January, then never
// restarts" — a concrete moment (January, the resolution season) and the
// funniest phrase is saved for last, in real release-note voice: version
// number, "Known issue", no motivational uplift, no self-help tone.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. No trailing newline in the file.
const LINE =
  "v0.0.1 — Gym membership: still unreleased after 14 months. Known issue: motivation crashes on launch every January, then never restarts.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Line must be 1-160 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();

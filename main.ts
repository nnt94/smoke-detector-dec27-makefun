// Smoke Detector Restaurant Review — make.fun entry program.
// Prompt: a single-line restaurant review of dinner, written by the
// kitchen smoke detector that watched it happen — a scathing critique
// from the alarm that went off, fast laugh, recognisable kitchen image.
// Gate to confirm from kit RULES.txt in phase-2 check (kit extraction
// was safety-flagged in phase-1): expected /output/entry.txt, UTF-8,
// one line, 1-160 characters, not only white space. The line below is
// kept well inside that envelope either way.
//
// Candidates considered (crowded motifs avoided: plain "five stars for
// the smoke", "compliments to the chef", plain "would scream again"):
//  1. Incident report: the salmon entered the pan medium-rare and left
//     as evidence; management silenced the reviewer from a chair. (v1)
//  2. Sectioned review: Food / Service / Ambience scored separately,
//     ending on not surviving a second seating — review-format twist
//     with a specific cremated dish as evidence.
//  3. Health-inspector citation: garlic bread cited as charcoal, chef
//     waved a tea towel at the inspector, inspector hushed twice.
//  4. Michelin evacuation: anonymous inspector fled the tasting menu.
//     Funny, but detectors do not flee; they scream in place.
//  5. Evacuation review: dessert cancelled by the fire brigade.
//     Needs a bigger disaster than dinner usually is.
//  6. Battery hostage note: review withheld until batteries replaced.
//     About the detector, not about the dinner.
//
// v1 reasoning: "left as evidence" gives the dish a before/after, and
// silencing the reviewer is the one management response only a smoke
// detector critic could receive — the chair detail is the recognisable
// kitchen image (someone standing on a chair to hush the alarm).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "One star: the salmon entered the pan medium-rare and left as evidence, and management silenced the reviewer from a kitchen chair.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  for (const piece of ["salmon", "evidence", "silenced the reviewer"]) {
    if (!text.includes(piece)) throw new Error(`mechanism piece missing: ${piece}`);
  }
}

validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

const back = readFileSync(out, "utf8").replace(/\n$/, "");
validate(back);
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`${back} (${back.length}/160 characters)`);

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
//     with a specific cremated dish as evidence. (revision 1)
//  3. Health-inspector citation: garlic bread cited as charcoal, chef
//     waved a tea towel at the inspector, inspector hushed twice.
//  4. Michelin evacuation: anonymous inspector fled the tasting menu.
//     Funny, but detectors do not flee; they scream in place.
//  5. Evacuation review: dessert cancelled by the fire brigade.
//     Needs a bigger disaster than dinner usually is.
//  6. Battery hostage note: review withheld until batteries replaced.
//     About the detector, not about the dinner.
//
// Revision 1 reasoning: v1 was an incident report wearing a star
// rating — the prompt asks for a restaurant *review*, so the mechanism
// changes to the review's own format: the three sections every review
// scores (Food, Service, Ambience), each damned by specific evidence
// only the detector could file. Food: garlic bread cremated, not
// toasted. Service: the chef's response to the critic was waving a tea
// towel at it — the universal kitchen gesture. Ambience: the reviewer's
// own screaming, which is also the proof it was there. The closer swaps
// the crowded "would scream again" for survival: a second seating is a
// thing a detector, unlike a diner, might literally not survive.
//
// Revision 2 reasoning (final): open with the verdict — "Zero stars."
// makes the scathing judgement land before the evidence, the way a
// real review's rating does, and zero (not one) is the detector's
// whole personality: no partial credit. "Waved a tea towel at" becomes
// "fanned the critic with a tea towel", naming the exact gesture
// everyone has performed at a screaming alarm and making the critic
// the object being fanned. Sections, dish, and survival closer stay:
// verdict, evidence, evidence, evidence, sentence — nothing spare.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Zero stars. Food: cremated garlic bread. Service: chef fanned the critic with a tea towel. Ambience: my own screaming. Would not survive a second seating.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: the zero-star verdict, the three review sections
  // with their specific evidence, and the survival closer.
  for (const piece of [
    "Zero stars",
    "Food: cremated garlic bread",
    "Service: chef fanned the critic with a tea towel",
    "Ambience: my own screaming",
    "Would not survive a second seating",
  ]) {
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

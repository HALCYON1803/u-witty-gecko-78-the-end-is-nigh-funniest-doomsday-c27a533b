// main.ts — The End Is Nigh: Funniest Doomsday Prediction.
//
// The whole entry is one prediction line: the day the world ends, plus a
// short funny reason. This program writes that line, and nothing else, to
// /output/entry.txt so the gate scorer and the judge can read it.
//
// The line is exactly 127 characters, a single line, with no trailing
// newline — the self-checks below enforce that before anything is written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The prediction, exactly as it will be judged.
const PREDICTION =
  "The world ends Friday, February 13, 2026, when the calendar finally runs out of luck and the universe cancels its subscription.";

// The gate allows 1–200 characters; this entry is 127.
const EXPECTED_CHARS = 127;

// The day the line commits to, kept separate so the date check reads plainly.
const DOOMSDAY = "Friday, February 13, 2026";

function checkPrediction(line: string): void {
  if (line.length !== EXPECTED_CHARS) {
    throw new Error(
      `prediction must be ${EXPECTED_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("prediction must be one line, not several");
  }
  if (line.trim() !== line) {
    throw new Error("prediction must not start or end with whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("prediction must not contain double spaces");
  }
  if (!line.includes(DOOMSDAY)) {
    throw new Error("prediction must name the doomsday date");
  }
  if (!line.endsWith(".")) {
    throw new Error("prediction must end with a full stop");
  }
}

function emitPrediction(line: string, targetPath: string): void {
  checkPrediction(line);
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, line, "utf8");
  const roundTrip = readFileSync(targetPath, "utf8");
  if (roundTrip !== line) {
    throw new Error("round-trip check failed: file differs from the prediction");
  }
  if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
    throw new Error("round-trip check failed: file ends with a newline");
  }
  if (Buffer.byteLength(roundTrip, "utf8") !== EXPECTED_CHARS) {
    throw new Error("round-trip check failed: file is not 127 bytes");
  }
}

emitPrediction(PREDICTION, "/output/entry.txt");

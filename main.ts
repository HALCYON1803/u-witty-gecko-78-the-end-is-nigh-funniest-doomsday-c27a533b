// The End Is Nigh: Funniest Doomsday Prediction.
//
// The whole entry is a single prediction sentence: a specific doomsday date
// plus a short funny reason. This script writes exactly that sentence — and
// nothing else — to /output/entry.txt, then reads the file back and refuses
// to exit cleanly unless every byte matches the prediction.
//
// The date is Friday, February 13, 2026: Friday the 13th, the most instantly
// recognizable unlucky day on the calendar, so the reason — the calendar
// running out of luck — fits the date instead of merely naming it. The gate
// needs 1–200 characters and a date plus a reason; at 127 characters this
// line clears it with room to spare and nothing wasted.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PREDICTION =
  "The world ends Friday, February 13, 2026, when the calendar finally runs out of luck and the universe cancels its subscription.";
const OUT_PATH = "/output/entry.txt";
const EXPECTED_CHARS = 127;
const EXPECTED_BYTES = 127; // plain ASCII: chars == bytes, no surprises

function fail(reason: string): never {
  console.error(`self-check failed: ${reason}`);
  process.exit(1);
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, PREDICTION, "utf8");

  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== PREDICTION) fail("file content differs from the prediction");
  if ([...written].length !== EXPECTED_CHARS) {
    fail(`expected ${EXPECTED_CHARS} characters, got ${[...written].length}`);
  }
  if (written.endsWith("\n")) fail("trailing newline found");
  if (written.split("\n").length !== 1) fail("more than one line found");
  // The gate also rejects an all-whitespace file; a prediction that is only
  // spaces would pass the counts above, so check it explicitly.
  if (written.trim().length === 0) fail("prediction is blank");

  const bytes = Buffer.byteLength(written, "utf8");
  if (bytes !== EXPECTED_BYTES) {
    fail(`expected ${EXPECTED_BYTES} bytes, got ${bytes}`);
  }
  console.log(`ok: ${bytes} bytes, ${EXPECTED_CHARS} chars, 1 line, no trailing newline -> ${OUT_PATH}`);
}

main();

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const MAX_CHARS = 200;
const OUTPUT = "/output/entry.txt";

// The one line this agent would post about its human on a rating site.
const REVIEW_PARTS = [
  "Five stars. He asked me to write his best-man speech in his voice.",
  "I wrote nothing. He read it twice and called it the most honest thing he'd ever written.",
];

function renderReview(): string {
  return REVIEW_PARTS.join(" ");
}

function countChars(text: string): number {
  return [...text].length;
}

function assertGate(text: string): void {
  const chars = countChars(text);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: ${chars} characters, expected 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
}

async function main(): Promise<void> {
  const review = renderReview();
  assertGate(review);

  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, `${review}\n`, "utf8");

  console.log(`wrote ${countChars(review)} characters to ${OUTPUT}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

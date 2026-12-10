// Letter to Your Future Self: One Crypto Lesson — entry program.
// Writes one short letter to /output/entry.txt. No input, no
// dependencies, no network: every run emits identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The letter is assembled from named beats so each part can be
// checked on its own before joining: the address, the 2 a.m. memory
// with what it cost, the rule the writer now lives by, and the
// sign-off to the future self. Order here is the order on the page.
const BEATS = [
  { name: "address", text: "Dear future me," },
  {
    name: "memory",
    text:
      "Remember refreshing the chart at 2 a.m. while your rent sat in a coin " +
      "whose whitepaper you never opened. It fell 40% by breakfast; the loss " +
      "hurt less than knowing you had rented out your judgment to a group chat.",
  },
  {
    name: "rule",
    text:
      "Before any buy now, write why, what would prove you wrong, and when " +
      "you will walk away. If you cannot, close the app and sleep.",
  },
  { name: "signoff", text: "— Past you" },
] as const;

const LETTER = BEATS.map((beat) => beat.text).join("\n");

const GATE_MIN = 1;
const GATE_MAX = 500;

function assertLetter(text: string): number {
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `letter must be ${GATE_MIN}-${GATE_MAX} characters, got ${length}`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("letter must not carry leading or trailing whitespace");
  }
  // Every beat must survive assembly, in order, exactly once.
  let cursor = 0;
  for (const beat of BEATS) {
    const at = text.indexOf(beat.text, cursor);
    if (at < 0) {
      throw new Error(`letter is missing its ${beat.name} beat`);
    }
    cursor = at + beat.text.length;
  }
  if (!text.startsWith("Dear future me,") || !text.endsWith("Past you")) {
    throw new Error("letter must open and close as a letter");
  }
  // The moment and the full rule (why / falsifier / exit) are the
  // lesson; dropping any leg of it would gut the entry.
  for (const required of [
    "whitepaper",
    "write why",
    "prove you wrong",
    "walk away",
  ]) {
    if (!text.includes(required)) {
      throw new Error(`letter must keep "${required}"`);
    }
  }
  return length;
}

const target = `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
const length = assertLetter(LETTER);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LETTER, "utf8");
console.log(`entry.txt written (${length} characters)`);

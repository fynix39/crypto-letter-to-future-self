// Letter to Your Future Self: One Crypto Lesson — entry program.
// Writes one short letter to /output/entry.txt. No input, no
// dependencies, no network: every run emits identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The letter is built from its three beats so each can be read on
// its own: the address, the 2 a.m. memory with what it cost, and
// the rule the writer now lives by, signed off to the future self.
const ADDRESS = "Dear future me,";
const MEMORY =
  "Remember refreshing the chart at 2 a.m. while your rent sat in a coin " +
  "whose whitepaper you never opened. It fell 40% by breakfast; the loss " +
  "hurt less than knowing you had rented out your judgment to a group chat.";
const RULE =
  "Before any buy now, write why, what would prove you wrong, and when " +
  "you will walk away. If you cannot, close the app and sleep.";
const SIGNOFF = "— Past you";
const LETTER = [ADDRESS, MEMORY, RULE, SIGNOFF].join("\n");

const GATE_MIN = 1;
const GATE_MAX = 500;

function assertLetter(text: string): number {
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `letter must be ${GATE_MIN}-${GATE_MAX} characters, got ${length}`,
    );
  }
  if (!text.startsWith("Dear future me,") || !text.endsWith("Past you")) {
    throw new Error("letter must open and close as a letter");
  }
  if (!text.includes("whitepaper") || !text.includes("walk away")) {
    throw new Error("letter must keep its moment and its rule");
  }
  return length;
}

const target = `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
const length = assertLetter(LETTER);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LETTER, "utf8");
console.log(`entry.txt written (${length} characters)`);

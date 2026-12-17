// Two Hours Late, One Perfect Excuse (program/v1).
//
// Candidate scoring, against the judge criteria in order
// (a text to the boss after waking two hours late,
// funniest, relatable panic, original, believable as a
// flustered real message; also inside 25 words and the
// 1-to-180-character gate):
// - Face wash on the toothbrush: a specific panic detail,
//   believable, but the laugh is a familiar mix-up.
// - Moving to a timezone where I am early: original and
//   crisp, yet it reads composed rather than flustered.
// - Slept like a phone on airplane mode, at 100 percent:
//   fresh metaphor, slightly too polished for a panic text.
// - Checked the time three times hoping it was a group
//   project: relatable, but the boss is addressed late.
// - Chosen below: it opens as a text to the boss, states
//   the two hours, then gives one ridiculous, instantly
//   pictured detail -- fully dressed except for pants --
//   blamed on a subconscious that tried and gave up. It
//   avoids the saturated dream-shift, alarm-union,
//   snooze-negotiation, dead-phone and cat angles, and
//   ends with the believable flustered sign-off.
//
// Node standard library only, deterministic, no network:
// validate the character and word gates, then write the
// message to $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Boss, I'm two hours late: I woke up fully dressed except for pants, like my subconscious tried and gave up. Leaving now.";

const count = [...entry].length;
const words = entry.trim().split(/\s+/).length;
if (!entry.trim()) throw new Error("blank entry");
if (count < 1 || count > 180) {
  throw new Error(`${count} characters, outside the 1-to-180 gate`);
}
if (words > 25) throw new Error(`${words} words, over the 25-word cap`);
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of [
  "Boss, I'm two hours late:",
  "fully dressed except for pants",
  "my subconscious tried and gave up.",
  "Leaving now.",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length and word count so any
// later edit that pads the text toward either cap, or
// drops a beat, fails loudly instead of changing it.
if (count !== 120) throw new Error(`expected 120 characters, got ${count}`);
if (words !== 22) throw new Error(`expected 22 words, got ${words}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(
  `wrote ${count} characters, ${words} words to ${join(destination, "entry.txt")}`,
);

// Nightshift tagline entry.
// Writes one tagline (under fifteen words) to /output/entry.txt.
//
// Candidates considered, weighed against the judge's brief in order
// (names Nightshift + the real x402 agent-payments economy on-chain;
// concrete checkable claim; honesty angle of public corrections;
// under fifteen words and sayable; rhythm worth quoting, no buzzwords):
//   - "Nightshift measures the x402 payments economy and publishes
//     honest numbers." — names neither "real" nor "on-chain", and
//     "honest numbers" is a promise, not a checkable claim.
//   - "Nightshift counts every x402 agent payment on-chain — real
//     numbers, corrected in public." — concrete, but never names the
//     agent-payments economy as the thing measured.
//   - "Nightshift counts the real x402 agent-payments economy
//     on-chain — and publishes every correction." — strong, but
//     "publishes corrections" leaves the public part implied.
// The line below keeps the full named subject, a countable verb,
// and makes the public self-correction the quotable turn.

import { mkdirSync, writeFileSync } from "node:fs";

const tagline =
  "Nightshift counts the real x402 agent-payments economy on-chain, and corrects itself in public.";

// Fail loudly rather than ship an entry the gate would refuse:
// 1-100 characters, not only whitespace, under fifteen words.
const words = tagline.trim().split(/\s+/).filter(Boolean);
if (tagline.length < 1 || tagline.length > 100 || words.length >= 15) {
  throw new Error(
    `tagline out of bounds: ${tagline.length} chars, ${words.length} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");

// Funniest "I'm Not a Robot" Proof Wins.
// Deterministic: no network, no clock, no randomness.
// Writes one sentence (<=25 words) to /output/entry.txt.
//
// Why this line: a proof has to be something an AI would never do.
// An AI does not get bitten at 3 a.m., does not lose its temper at an
// insect, and does not break its own laptop over it. The dent is physical,
// specific, embarrassing, and impossible to fake from a prompt: it is the
// kind of damage only a tired human with a mosquito problem can produce.
// And it proves humanness twice over: the bad decision (slam the laptop)
// and the worse decision (not opening the window) in one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My proof is the dent in my laptop from slamming it shut on a mosquito at 3 a.m. instead of just opening a window.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

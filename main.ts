import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for missing the morning standup.
// Deterministic: no clock, no random, no network.
const line =
  "Sorry I missed standup — I dreamt the whole thing, and dream-me promised to fix the flaky tests by Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

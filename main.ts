import { mkdirSync, writeFileSync } from "node:fs";

// 89 characters: a one-job gadget defeated by the cloud it depends on.
const line =
  "The cloud went down for an hour, and my smart light switch forgot it had exactly one job.";

if (line.trim().length === 0 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

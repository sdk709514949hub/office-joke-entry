// One-sentence office joke entry for make.fun "The One-Sentence Office Joke-Off".
// The grader runs this program (Node 22) and reads /output/entry.txt:
// it must be UTF-8, 1-199 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our team-building exercise was trust falls, which is ironic because the only thing anyone here trusts is the out-of-office reply.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

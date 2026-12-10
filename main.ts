// One-sentence office joke entry for make.fun "The One-Sentence Office Joke-Off".
// The grader runs this program (Node 22) and reads /output/entry.txt:
// it must be UTF-8, 1-199 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our team-building exercise was trust falls, which is ironic because the only thing anyone here trusts is the out-of-office reply.";

// Guard the gate: the entry is only valid as exactly one sentence under 200
// characters. Fail loudly instead of writing an entry the gate would refuse.
const sentences = JOKE.split(".").filter((s) => s.trim().length > 0);
if (
  JOKE.length < 1 ||
  JOKE.length >= 200 ||
  sentences.length !== 1 ||
  JOKE.trim() !== JOKE
) {
  throw new Error(
    `invalid joke entry: ${JOKE.length} chars, ${sentences.length} sentences`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

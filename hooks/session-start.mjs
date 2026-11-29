// SessionStart hook: plain stdout from this hook is added to Claude's context.
// Prints the session rules, then the root index of the project memory.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOOKS_DIR = dirname(fileURLToPath(import.meta.url));
const MEMORY_INDEX = ".claude/memory/INDEX.md";
const MEMORY_INDEX_LINE_LIMIT = 200;

function readOptionalFile(path) {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return null;
  }
}

const rules = readOptionalFile(join(HOOKS_DIR, "session-context.md"));
if (rules !== null) process.stdout.write(rules);

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const memoryIndex = readOptionalFile(join(projectDir, MEMORY_INDEX));
if (memoryIndex !== null) {
  const firstLines = memoryIndex.split("\n").slice(0, MEMORY_INDEX_LINE_LIMIT).join("\n");
  process.stdout.write(
    `\n## Project memory root index (${MEMORY_INDEX}, first ${MEMORY_INDEX_LINE_LIMIT} lines)\n\n${firstLines}`,
  );
}
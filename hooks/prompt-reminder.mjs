// UserPromptSubmit hook: plain stdout from this hook is added to Claude's context.
// Repeats the skill rules, because SessionStart text weakens in long sessions.
import { readStdin } from "./lib/stdin.mjs";

await readStdin();

console.log("coders plugin rule: the first tool call of a task is the Skill tool with coders:auto-memory (recall).");
console.log(
  "coders plugin rule: before the first edit of a .ts or .tsx file, load coders:boy-scout and coders:typescript-clean-code (and coders:clean-tests for test files).",
);
// PreToolUse hook for Edit|Write|MultiEdit.
// Adds a context note that names the coders skills for TypeScript and test files.
// Plain stdout does not reach Claude for PreToolUse, so the note is sent as
// hookSpecificOutput.additionalContext. The hook never blocks the edit.
import { basename } from "node:path";
import { readStdin } from "./lib/stdin.mjs";

const TYPESCRIPT_FILE = /\.tsx?$/;
const TEST_FILE = /\.(test|spec)\./;

function editedFilePath(hookInput) {
  try {
    return JSON.parse(hookInput)?.tool_input?.file_path ?? "";
  } catch {
    return "";
  }
}

function requiredSkills(filePath) {
  return TEST_FILE.test(basename(filePath))
    ? "coders:boy-scout, coders:typescript-clean-code, and coders:clean-tests"
    : "coders:boy-scout and coders:typescript-clean-code";
}

const filePath = editedFilePath(await readStdin());

if (TYPESCRIPT_FILE.test(filePath)) {
  const message = `coders plugin rule: this edit changes a TypeScript file. The skills ${requiredSkills(filePath)} must be loaded with the Skill tool before this edit, if they were not loaded earlier in this session. This includes text and i18n changes.`;
  const output = { hookSpecificOutput: { hookEventName: "PreToolUse", additionalContext: message } };
  console.log(JSON.stringify(output));
}
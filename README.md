# coders

A Claude Code plugin for front-end work in TypeScript and Next.js.

It gives Claude:

- **Skills** for clean TypeScript code, Next.js App Router work, a persistent project memory, and design grilling with domain modeling.
- **Rules** that `UserPromptSubmit` hooks print into the context on every prompt: skill loading, reporting style, clarifying questions, and project memory.
- **Memory recall** at the start of each session through a `SessionStart` hook.

## Install

Add this repository as a marketplace, then install the plugin:

```text
/plugin marketplace add https://github.com/FDiskas/claude-plugin
/plugin install coders@coders
```

To try a local checkout without installing it:

```sh
claude --plugin-dir /path/to/claude-plugin
```

Restart Claude Code (or run `/reload-plugins`) after you install or change the plugin.

### Requirements

The hooks are one-line `echo` commands. They run on macOS, Linux, and Windows with Git Bash. No Node.js is needed.

## What is included

### Skills

Plugin skills are namespaced. Call them as `/coders:<skill>`, or let Claude pick them from their descriptions.

| Skill | Use it for |
| --- | --- |
| `typescript-clean-code` | The full Clean Code catalog for TypeScript. |
| `boy-scout` | Leave touched code cleaner. Calls the other clean-code skills. |
| `clean-names` | Names of variables, functions, types, and modules. |
| `clean-functions` | Function size, arguments, and single responsibility. |
| `clean-comments` | Comments and TSDoc. |
| `clean-general` | DRY, magic numbers, clear intent, abstractions. |
| `clean-tests` | Test speed, boundaries, and one concept per test. |
| `nextjs-developer` | Next.js 14+ App Router, Server Components, Server Actions, deployment. |
| `auto-memory` | Save and recall project facts under `.claude/memory/` in your project. |
| `grilling` | Interview you in rounds of questions to stress-test a plan or decision. |
| `domain-modeling` | Sharpen domain terms and keep `GLOSSARY.md` and ADRs in `docs/adr/` up to date. |
| `grill-with-docs` | Run `grilling` and `domain-modeling` together. Call it manually only. |

The upstream source and commit of each skill is in [skills-lock.json](skills-lock.json).

### Hooks

A hook cannot call a skill. It can only add text to the context. The plugin keeps this simple: each hook is an `echo` command in [hooks/hooks.json](hooks/hooks.json).

**`SessionStart`** (`startup`, `resume`, `clear`, `compact`) prints `/coders:auto-memory` to start memory recall.

**`UserPromptSubmit`** prints five rules on **every prompt**. The rules are fresh in each turn, so they do not weaken in long sessions or after a compaction.

| Rule | What it does |
| --- | --- |
| Skills | Load `coders:boy-scout` and the `clean-*` skills (`clean-comments`, `clean-functions`, `clean-general`, `clean-names`, `clean-tests`) before any code is written, edited, or reviewed. |
| Reporting style | Write chat reports in ASD-STE100 Simplified Technical English, always in English. |
| Clarification | Ask with `AskUserQuestion` when a task is unclear, before acting. |
| Project memory | Use `coders:auto-memory` (`.claude/memory/`) for project facts, not the built-in user-level memory. |
| Process cleanup | Stop every dev server, watcher, and browser the session started before the final message of each turn, and check that they are gone. |

To change a rule, edit its `echo` command in [hooks/hooks.json](hooks/hooks.json). The `\n` in a command is a JSON escape for a new line.

## Layout

```text
.claude-plugin/
  plugin.json          Plugin manifest
  icon.png             Plugin icon (1024 x 1024 PNG)
  marketplace.json     Single-plugin marketplace for this repo
hooks/
  hooks.json           Hook registration and rule text (SessionStart, UserPromptSubmit)
skills/<name>/SKILL.md Skills
skills-lock.json       Upstream sources of the skills
```

## Development

Validate the plugin and the marketplace:

```sh
claude plugin validate .
```

Load the working copy in a session:

```sh
claude --plugin-dir .
```

Bump `version` in [.claude-plugin/plugin.json](.claude-plugin/plugin.json) when you release a change. Installed copies update only when the version changes.

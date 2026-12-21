# coders

A Claude Code plugin for front-end work in TypeScript and Next.js.

It gives Claude:

- **Skills** for clean TypeScript code, Next.js App Router work, a persistent project memory, and design grilling with domain modeling.
- **Rules** that a `SessionStart` hook prints into the context once per session: skill loading, clarifying questions, process cleanup, and reporting style.
- **Memory recall** at the start of each new session through a `SessionStart` hook.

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
| `typescript-clean-code` | Entry point: the full Clean Code catalog for TypeScript and the Boy Scout Rule. Loaded once per session before the first code edit. |
| `boy-scout` | Deep dive: leave touched code cleaner. |
| `clean-names` | Deep dive: names of variables, functions, types, and modules. |
| `clean-functions` | Deep dive: function size, arguments, and single responsibility. |
| `clean-comments` | Deep dive: comments and TSDoc. |
| `clean-general` | Deep dive: DRY, magic numbers, clear intent, abstractions. |
| `clean-tests` | Deep dive: test speed, boundaries, and one concept per test. |

The deep-dive skills have `paths` set to TypeScript (or test) files and load only when their examples are needed.
| `nextjs-developer` | Next.js 14+ App Router, Server Components, Server Actions, deployment. |
| `auto-memory` | Save and recall project facts under `.claude/memory/` in your project. Loaded once per session; later prompts read `.claude/memory/INDEX.md` directly instead of invoking the skill again. |
| `grilling` | Interview you in rounds of questions to stress-test a plan or decision. |
| `domain-modeling` | Sharpen domain terms and keep `GLOSSARY.md` and ADRs in `docs/adr/` up to date. |
| `grill-with-docs` | Run `grilling` and `domain-modeling` together. Call it manually only. |

The upstream source and commit of each skill is in [skills-lock.json](skills-lock.json).

### Hooks

A hook cannot call a skill. It can only add text to the context. The plugin keeps this simple: each hook is an `echo` command in [hooks/hooks.json](hooks/hooks.json).

All hooks are `SessionStart` hooks, so the text enters the context once per session, not on every prompt.

**Memory** (`startup`, `clear`) tells Claude to invoke `coders:auto-memory` and to keep project facts in `.claude/memory/`, not in the built-in user-level memory. It does not run on `resume` or `compact`, because memory is already loaded in that session. The hook text and the skill description both tell Claude to invoke the skill one time only, so a new prompt in the same conversation does not invoke it again.

**Rules** (`startup`, `clear`, `compact`) print four rules. They print again after a compaction, so they survive it.

| Rule | What it does |
| --- | --- |
| Clean code, once | Invoke `coders:typescript-clean-code` one time before the first code edit of the session. Load a `clean-*` skill only for its examples. |
| Clarification | Ask with `AskUserQuestion` when a task is unclear, before acting. |
| Stop what you start | If Claude starts a dev server, watcher, browser, or background command, it stops it before the final message of that turn. Turns that start nothing skip this rule. |
| Reporting style | Write chat reports in ASD-STE100 Simplified Technical English, always in English. |

To change a rule, edit its `echo` command in [hooks/hooks.json](hooks/hooks.json). The `\n` in a command is a JSON escape for a new line.

## Layout

```text
.claude-plugin/
  plugin.json          Plugin manifest
  icon.png             Plugin icon (1024 x 1024 PNG)
  marketplace.json     Single-plugin marketplace for this repo
hooks/
  hooks.json           Hook registration and rule text (SessionStart)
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

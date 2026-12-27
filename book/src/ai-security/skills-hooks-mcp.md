# Skills, Hooks, MCP and Claude's Structure

Using Claude Code (a coding agent) as the example. Other agents have the same ideas under other names.

## The structure of a project

```text
my-project/
├── CLAUDE.md              # instructions loaded into every session
├── .mcp.json              # MCP servers shared with the project
└── .claude/
    ├── settings.json      # permissions and hooks
    ├── skills/
    │   └── deploy/
    │       └── SKILL.md   # one skill
    └── agents/
        └── reviewer.md    # one subagent
```

There is also a personal `~/.claude/` folder that applies to all your projects.

| Piece | What it is | When it works |
|---|---|---|
| **CLAUDE.md** | Standing notes about the project | Always in the context |
| **Skill** | A saved how-to for one kind of task | Loaded when the task matches its description |
| **Hook** | Your command, run automatically on an event | Every time, whether the model wants it or not |
| **MCP server** | A plug that gives the agent new tools | When the model calls one of its tools |
| **Subagent** | A helper with its own context | When a task is delegated |
| **Permissions** | What may run without asking | Checked before tools run |

## Skills

A folder with a `SKILL.md`: a short description, then the instructions.

```markdown
---
name: deploy
description: Use when the user asks to deploy the app.
---
1. Run the tests.
2. Build the image.
3. Ask before pushing.
```

Only the description is visible up front; the rest loads when needed, which saves context.

## Hooks

Code that runs on events such as `PreToolUse`, `PostToolUse`, `UserPromptSubmit`, `SessionStart` and `Stop`.

```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash",
        "hooks": [ { "type": "command", "command": "./check-command.sh" } ] }
    ]
  }
}
```

This runs a check before every shell command. A `PreToolUse` hook that exits with code 2 blocks the call. **A skill or CLAUDE.md is a request; a hook is enforcement.**

## MCP (Model Context Protocol)

A standard way to connect tools and data: write a server once, use it from any agent that speaks MCP. It can run locally (a process on your machine) or remotely (over HTTP).

```json
{
  "mcpServers": {
    "tickets": { "command": "node", "args": ["tickets-server.js"] }
  }
}
```

## Where the risk is

| Piece | Risk |
|---|---|
| Hooks | They run real commands on your machine. A cloned repository may bring its own |
| MCP servers | A third party program with your access; tool descriptions can carry hidden instructions |
| Skills and CLAUDE.md | Text that steers the agent: read it before trusting a repository |
| Permissions | A broad allow rule removes the human check |

**Before opening a stranger's project with an agent:** read `.claude/`, `.mcp.json` and `CLAUDE.md`. See also [MCP Security](mcp-security.md).

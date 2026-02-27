# Adding Agents

Agents are specialized sub-agents for specific types of work.

## Where to Add Agents

| Directory | Purpose |
|-----------|---------|
| `agents/paios/` | PAIOS infrastructure agents (planning, review, testing) |
| `agents/work/` | Work domain agents (research, analysis, content) |
| `agents/personal/` | Personal project agents |

## Agent Format

Create a `.md` file with YAML frontmatter:

```markdown
---
name: agent-name
description: One-sentence description of what this agent does
tools: ["Read", "Grep", "Glob"]
model: sonnet
---

# Agent Name

You are a [role description]. Your job is to [core responsibility].

## Core Principles
1. [Principle 1]
2. [Principle 2]

## Process
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Output Format
[What the agent outputs]

## What You Don't Do
- [Boundary 1]
- [Boundary 2]

## Example Invocation
```
Task(
  subagent_type: "agent-name",
  model: "sonnet",
  prompt: "..."
)
```
```

## Frontmatter Fields

| Field | Required | Options |
|-------|----------|---------|
| `name` | Yes | kebab-case identifier |
| `description` | Yes | One sentence |
| `tools` | Yes | Array of Claude Code tools |
| `model` | Yes | `opus`, `sonnet`, or `haiku` |

## Tool Selection Guide

| If the agent needs to... | Include |
|--------------------------|---------|
| Read files | `Read` |
| Search files | `Grep`, `Glob` |
| Write/edit files | `Write`, `Edit` |
| Run commands | `Bash` |
| Search the web | `WebSearch`, `WebFetch` |

**Principle of least privilege:** Only give tools the agent actually needs.

## Model Selection

| Complexity | Model | Cost |
|-----------|-------|------|
| Deep reasoning, synthesis | Opus | $$$ |
| Most work | Sonnet | $$ |
| Simple, repetitive | Haiku | $ |

## Best Practices

1. **Start with Sonnet.** Only upgrade to Opus if Sonnet isn't good enough.
2. **Minimize tools.** More tools = more risk. Read-only agents are safest.
3. **Define boundaries.** "What you don't do" prevents scope creep.
4. **Include example invocations.** Makes it easy to use the agent correctly.
5. **Update the registry.** After adding an agent, update `agents/registry.md`.

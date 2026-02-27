# Agent Orchestration

## Available Agents

### PAIOS Infrastructure Agents (`agents/paios/`)

| Agent | Model | When to Use |
|-------|-------|-------------|
| planner | Opus | Complex planning requiring phased approach and risk assessment |
| architect | Opus | System design decisions, ADR format, scalability |
| code-reviewer | Sonnet | Code quality review with severity-ranked output |
| build-resolver | Sonnet | Build error fixing with minimal diffs |
| doc-updater | Haiku | CLAUDE.md maintenance, changelogs, documentation sync |
| e2e-runner | Sonnet | Playwright E2E testing for web deliverables |

Add your own domain-specific agents in `agents/work/` and `agents/personal/`.

## When to Delegate

Use agents immediately (no prompt needed) when:
1. Complex planning — Use planner agent
2. Code just written — Use code-reviewer agent
3. Build failure — Use build-resolver agent
4. Architecture decision — Use architect agent

## Parallel Execution

ALWAYS use parallel Task execution for independent operations:

```
GOOD: Launch 3 agents in parallel for independent work
BAD: Run them sequentially when they don't depend on each other
```

## Handoff Documents

When orchestrating multi-agent workflows, pass structured handoff documents:

```
## Handoff: [Source Agent] -> [Target Agent]

### Context
What was done and why

### Key Findings
Numbered list of discoveries

### Open Questions
What the next agent should investigate

### Constraints
What NOT to do or assume
```

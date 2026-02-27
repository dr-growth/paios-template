# Agent Registry

All agent definitions for PAIOS infrastructure.

## Active Agents — `paios/`

| Agent | Model | Purpose |
|-------|-------|---------|
| planner | Opus | Implementation planning, phased approach, risk assessment |
| architect | Opus | System design, ADR format, scalability decisions |
| code-reviewer | Sonnet | Security + quality review, severity-ranked output |
| build-resolver | Sonnet | Build error fixing, minimal diffs, 3-strike rule |
| doc-updater | Haiku | CLAUDE.md maintenance, changelogs, registry updates |
| e2e-runner | Sonnet | Playwright E2E testing for web deliverables |

## Planned Agents

| Agent | Status | Purpose |
|-------|--------|---------|
| Knowledge Graph Orchestrator | Planned | Graph health, agent dispatch, structure proposals |
| Content Reader | Skill ready | Read files, extract entities/relationships |
| Documentation Writer | Skill ready | Write CLAUDE.md files from actual content |
| Structure Architect | Skill ready | Propose directory restructuring |
| Connection Discovery | Planned | Find non-obvious relationships |
| Project Manager | Planned | Track project states, flag stale work |
| Maintenance | Planned | Duplicates, orphans, cleanup |

## Custom Agents

Add domain-specific agents in:
- `agents/work/` — Work-related agents
- `agents/personal/` — Personal project agents

See `docs/ADDING-AGENTS.md` for the agent definition format.

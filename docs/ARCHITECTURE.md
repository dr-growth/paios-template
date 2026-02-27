# PAIOS Architecture

## Overview

PAIOS (Personal AI Operating System) uses a 6-layer infrastructure model adapted from the [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) (ECC) architecture, combined with a 5-layer knowledge stack.

## The 6 Infrastructure Layers

Each layer builds on the ones below it. Together they create a self-improving AI operating system.

### Layer 1: Rules (`rules/`)

Always-on behavioral constraints that Claude follows in every interaction.

**What they do:** Define communication style, enforce quality standards, set security boundaries.

**How they work:** Claude Code automatically loads `.md` files from the `rules/` directory and applies them as behavioral constraints. Rules in `common/` apply everywhere; rules in `work/` and `personal/` apply to those domains.

**Included rules (7):**
- `communication-style.md` — Tone, formatting, anti-patterns
- `confidence-scoring.md` — 3-tier scoring system (HIGH/MEDIUM/LOW)
- `session-discipline.md` — Every session produces a concrete next action
- `changelog-protocol.md` — When and how to log changes
- `agents.md` — Agent orchestration and delegation patterns
- `performance.md` — Model routing (Opus/Sonnet/Haiku)
- `security.md` — Secrets management, input validation, MCP trust

### Layer 2: Hooks (`hooks/`)

Event-driven scripts that run automatically during Claude Code sessions.

**What they do:** Persist session state, suggest context compaction, enforce changelog updates, extract patterns for learning.

**How they work:** `hooks.json` maps lifecycle events to Node.js scripts. Scripts run automatically and output context via stdout or reminders via stderr.

**Lifecycle events (5):**
- `SessionStart` — Load previous context, detect project area, count resources
- `PreToolUse` — Count Edit/Write calls, suggest compaction at threshold
- `PreCompact` — Save state before context window reset
- `Stop` — Check if PAIOS files were modified without changelog update
- `SessionEnd` — Persist session summary, evaluate for extractable patterns

### Layer 3: Commands (`commands/`)

User-invocable slash commands for common workflows.

**What they do:** Provide structured processes for planning, verification, learning, and orchestration.

**How they work:** `.md` files in `commands/` define slash commands Claude can execute. Each command describes a multi-step workflow.

**Included commands (8):**
- `/plan` — Phased planning with risk assessment
- `/verify` — Quality gates (code/content/data)
- `/checkpoint` — Session state management
- `/learn` — Pattern extraction from current session
- `/evolve` — Promote patterns into skills/rules
- `/orchestrate` — Multi-agent workflow pipelines
- `/build-fix` — Incremental error resolution
- `/security-scan` — Configuration security audit

### Layer 4: Contexts (`contexts/`)

Mode-switching files that change Claude's behavior for different types of work.

**What they do:** Shift priorities, tools, and communication style based on whether you're doing work, personal projects, research, review, or learning.

**How they work:** Context files define behavioral modes. When activated, Claude adjusts its approach to match the context.

**Included contexts (5):**
- `work.md` — Business impact, deliverables, metrics
- `personal.md` — Identity alignment, growth, values
- `research.md` — Exploration first, confidence-scored findings
- `review.md` — Severity-ranked quality analysis
- `learning.md` — First principles, mental models, exercises

### Layer 5: Agents (`agents/`)

Specialized sub-agents that handle specific types of work.

**What they do:** Provide focused expertise for planning, architecture, code review, build fixing, documentation, and testing.

**How they work:** Each agent is defined in a `.md` file with YAML frontmatter specifying name, tools, and model. Agents are invoked via the `Task` tool.

**Included agents (6):**
- `planner` (Opus) — Complex planning
- `architect` (Opus) — System design
- `code-reviewer` (Sonnet) — Code quality
- `build-resolver` (Sonnet) — Build errors
- `doc-updater` (Haiku) — Documentation
- `e2e-runner` (Sonnet) — E2E testing

### Layer 6: Skills (`skills/`)

Reusable methodologies that agents and commands can reference.

**What they do:** Define structured approaches to recurring tasks like content reading, graph operations, verification, and learning.

**How they work:** Each skill is a `SKILL.md` file with YAML frontmatter defining name, description, and triggers. Skills describe methodology, not implementation.

**Included skills (11):**
- `content-reader` — Extract structured knowledge from files
- `knowledge-graph` — Graph operations and maintenance
- `documentation-writer` — Write CLAUDE.md files from content
- `structure-architect` — Propose directory restructuring
- `verification-loop` — Quality gates for all work types
- `cost-aware-routing` — Model selection discipline
- `eval-harness` — Define success criteria before implementation
- `strategic-compact` — Context compaction timing
- `iterative-retrieval` — Focused codebase search
- `continuous-learning` — Pattern detection and instinct system
- `security-scan` — Configuration security audit

## The 5-Layer Knowledge Stack

```
Layer 5: Agent Layer (Orchestrator + Sub-Agents)
Layer 4: Data Sources (Local projects -> later: Slack, Notion, CRM, etc.)
Layer 3: Knowledge Graph (Graphiti + Neo4j/FalkorDB)
Layer 2: Active Projects & Life Domains (work, personal, transferable)
Layer 1: Core Identity (your goals, values, decisions)
```

### How Knowledge Flows

1. **Data Sources** (Layer 4) feed raw information into the system
2. **Content Reader** extracts entities and relationships
3. **Knowledge Graph** (Layer 3) stores and connects everything
4. **Domain Tagging** (Layer 2) separates work/personal/transferable
5. **Agents** (Layer 5) query the graph to make informed decisions

## Domain Separation

Every piece of knowledge is tagged with a domain:

| Domain | Meaning | On Job Change |
|--------|---------|---------------|
| `work` | Company-specific | Export as subgraph |
| `personal` | Yours forever | Stays local |
| `transferable` | Professional skills | Portable |

This enables clean separation when you change jobs or contexts.

## Confidence Propagation

Confidence scores flow downstream:
- Content Reader assigns initial scores (HIGH/MEDIUM/LOW)
- Knowledge Graph inherits source confidence
- Agents cannot claim higher confidence than their inputs
- Time degrades confidence (6 months = -1 tier)

## Self-Improvement Loop

The system is designed to get better over time:

```
Work in session
  -> Hooks observe patterns (observations.jsonl)
  -> /learn extracts patterns (Instinct nodes)
  -> /evolve promotes patterns (new skills/rules/commands)
  -> System becomes smarter
  -> Repeat
```

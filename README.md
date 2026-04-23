# PAIOS — Personal AI Operating System

A ready-to-use template for building your own AI-powered personal operating system with Claude Code.

PAIOS is an agent-orchestrated knowledge architecture that reads, understands, connects, and continuously optimizes your personal and professional knowledge. It's not a folder reorganizer — it's an operating system for your information.

## What You Get

- **6-layer infrastructure**: Rules, Hooks, Commands, Contexts, Agents, Skills — each layer builds on the last
- **Knowledge graph integration**: Graphiti + Neo4j/FalkorDB for temporal, queryable knowledge
- **Domain separation**: Tag everything as `work`, `personal`, or `transferable` — clean boundaries, portable knowledge
- **Self-improving system**: Every session leaves the system smarter than it found it
- **Privacy-first**: Runs locally on your machine. Your data stays yours.

## Who This Is For

- Power users of Claude Code who want persistent, cross-session intelligence
- People drowning in scattered projects, notes, and knowledge across multiple directories
- Anyone who wants an AI system that actually knows their work context

## The Four Building Blocks

Every PAIOS is assembled from four blocks. Learn these before you build anything.

```
Skill   ──►  A reusable instruction set. How to do a specific job well.
Agent   ──►  A role with a job, a brain, skills it can use, tools it can call.
Framework ►  Multiple agents under one orchestrator, working toward one job.
System  ──►  Multiple frameworks. Governance. Memory. A synthetic organization.
```

Most AI work plateaus at Level 2 (a single agent). PAIOS is built to operate at Level 3+ (frameworks composing into a system).

## Architecture

```
Level 3+ : Frameworks    ─► Multi-agent orchestrators (Entourage ships included)
Level 2  : Agents        ─► Specialized sub-agents with distinct roles
Level 1  : Skills        ─► Reusable methodologies
Plumbing : Commands      ─► Slash commands (/plan, /verify, /learn, ...)
           Hooks         ─► Event-driven session automation
           Contexts      ─► Mode switching per work type
           Rules         ─► Always-on behavioral constraints (common / personal / work)
           Knowledge     ─► Graph + changelog
```

Built on the layered architecture popularized by [Everything Claude Code](https://github.com/affaan-m/everything-claude-code), extended with the **frameworks tier** and **portability boundary**.

## Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/paios-template.git
cd paios-template
bash setup.sh
```

The setup script will:
1. Ask where you want your PAIOS installed (default: `~/paios`)
2. Ask your name and project directory paths
3. Create the full directory structure
4. Replace all placeholder tokens with your info

Then open it in Claude Code:

```bash
cd ~/paios  # or wherever you installed
claude
```

Claude will read your CLAUDE.md and understand the entire system.

See [QUICKSTART.md](QUICKSTART.md) for the full 4-step guide.

## What's Inside

```
template/
├── CLAUDE.md              # Master system file — directive-first, Session Protocol at top
├── PLAN.md                # Phased roadmap (Phase 0-5)
├── rules/                 # Always-on behavioral constraints (common / personal / work)
├── hooks/                 # Session lifecycle automation
├── commands/              # Slash commands (/plan, /verify, /learn, etc.)
├── contexts/              # Mode-switching (work, personal, research, etc.)
├── skills/                # Reusable methodologies (Level 1)
├── agents/                # Specialized sub-agents (Level 2)
├── frameworks/            # Multi-agent orchestrators (Level 3) — ships with Entourage
│   └── entourage/        # Chief of Staff + Scout + Strategist (starter framework)
└── knowledge/             # Knowledge graph data & changelog
```

## Core Loop

```
Read → Understand → Structure → Improve → Repeat
```

Every session:
1. Claude reads CLAUDE.md + changelog to understand current state
2. You work on whatever you need
3. The system logs what was learned, what changed, and what to do next
4. Knowledge compounds across sessions

## Documentation

- [Architecture Guide](docs/ARCHITECTURE.md) — How the layers work together
- [Personalization Guide](docs/PERSONALIZATION.md) — How to make it yours
- [Adding Rules](docs/ADDING-RULES.md) — Create domain-specific behavioral constraints
- [Adding Skills](docs/ADDING-SKILLS.md) — Create reusable methodologies (Level 1)
- [Adding Agents](docs/ADDING-AGENTS.md) — Create specialized sub-agents (Level 2)
- [Adding Frameworks](docs/ADDING-FRAMEWORKS.md) — Create multi-agent orchestrators (Level 3) — NEW
- [Adding Commands](docs/ADDING-COMMANDS.md) — Create custom slash commands
- [Portability Boundary](docs/PORTABILITY-BOUNDARY.md) — What belongs in personal vs work repos — NEW
- [Auto-Improve](docs/AUTO-IMPROVE.md) — Agents that score their own outputs and improve over time — NEW

## Companion Repos

PAIOS Template is one piece of a three-repo open-source toolkit for building, governing, and auditing your own AI operating system:

| Repo | Job | When to use |
|---|---|---|
| **paios-template** (you are here) | Start your own OS | Level 1 → 2 builders |
| **[agent-forge](https://github.com/dr-growth/agent-forge)** | Govern your agents | Level 2 → 3 builders |
| **[os-audit](https://github.com/dr-growth/os-audit)** | Audit what you built | Level 3+ builders |

Pair them as your system matures. Scaffold with `paios-template`, harden with `agent-forge`, diagnose with `os-audit`.

## Key Concepts

### Domain Tagging
Every piece of knowledge gets tagged:
- `work` — Company-specific knowledge (exportable when you leave)
- `personal` — Your property forever (identity, values, personal projects)
- `transferable` — Professional skills portable across jobs

### Confidence Scoring
All claims are scored 0.0-1.0:
- **0.80+** HIGH — Confirmed by multiple sources
- **0.60-0.79** MEDIUM — Inferred from available data
- **<0.60** LOW — Assumption, needs validation

Downstream systems can never claim higher confidence than their inputs.

### Changelog-First
Every change is logged with reasoning before it happens. The changelog is the system's memory of its own evolution.

## Extending PAIOS

PAIOS is designed to grow with you. Start with the included infrastructure, then:

1. Add domain-specific rules for your industry (`rules/work/`)
2. Create agents for your workflows (`agents/work/`)
3. Build skills for your repeating patterns (`skills/`)
4. Connect data sources via MCP servers (Slack, Notion, CRM, etc.)

## Requirements

- [Claude Code](https://claude.ai/claude-code) CLI
- macOS, Linux, or WSL
- Optional: Docker (for knowledge graph in Phase 2+)

## License

MIT — See [LICENSE](LICENSE)

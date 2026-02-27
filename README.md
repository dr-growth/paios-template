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

## Architecture

```
Layer 6: Skills        — Reusable agent methodologies (11 included)
Layer 5: Agents        — Specialized sub-agents for planning, reviewing, building (6 included)
Layer 4: Contexts      — Mode-switching for different work types (5 included)
Layer 3: Commands      — Slash commands for common workflows (8 included)
Layer 2: Hooks         — Event-driven session automation (6 lifecycle hooks)
Layer 1: Rules         — Always-on behavioral constraints (7 common rules)
```

Built on the [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) (ECC) layered architecture pattern.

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
├── CLAUDE.md              # Master system file — Claude reads this first
├── PLAN.md                # Phased roadmap (Phase 0-5)
├── rules/                 # Always-on behavioral constraints
├── hooks/                 # Session lifecycle automation
├── commands/              # Slash commands (/plan, /verify, /learn, etc.)
├── contexts/              # Mode-switching (work, personal, research, etc.)
├── agents/                # Specialized sub-agents
├── skills/                # Reusable agent methodologies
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

- [Architecture Guide](docs/ARCHITECTURE.md) — How the 6 layers work together
- [Personalization Guide](docs/PERSONALIZATION.md) — How to make it yours
- [Adding Rules](docs/ADDING-RULES.md) — Create domain-specific behavioral constraints
- [Adding Agents](docs/ADDING-AGENTS.md) — Create specialized sub-agents
- [Adding Skills](docs/ADDING-SKILLS.md) — Create reusable agent methodologies
- [Adding Commands](docs/ADDING-COMMANDS.md) — Create custom slash commands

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

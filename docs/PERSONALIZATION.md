# Personalization Guide

How to make PAIOS yours. The template provides architecture; you provide the content.

## Quick Wins (Do First)

### 1. CLAUDE.md
Open `CLAUDE.md` and fill in:
- Your name, role, company
- Your working style preferences
- Your current project directories

### 2. Identity File
Create `personal/identity.md` with:
- Your values and priorities
- Your strengths (CliftonStrengths, MBTI, or your own framework)
- Your career goals and growth edges
- What motivates you

### 3. Work Context
Edit `contexts/work.md` to include:
- Your team members and roles
- Your company's key tools and platforms
- Your metrics and priorities
- Your domain-specific terminology

## Layer-by-Layer Customization

### Rules
- `rules/common/` — Edit `communication-style.md` to match your preferences
- `rules/work/` — Add industry or company-specific rules
- `rules/personal/` — Rename `identity-alignment.md.example` and customize

### Commands
- Add commands for your repeating workflows in `commands/`
- Promote example commands from `commands/examples/` when ready
- See `docs/ADDING-COMMANDS.md` for format

### Contexts
- `contexts/work.md` — Add your team, tools, and priorities
- `contexts/personal.md` — Add your values and goals
- `contexts/learning.md` — Add your learning resources

### Agents
- `agents/work/` — Add agents for your domain workflows
- `agents/personal/` — Add agents for personal projects
- See `docs/ADDING-AGENTS.md` for format

### Skills
- Customize existing skills with your conventions
- Add new skills as you discover repeating patterns
- See `docs/ADDING-SKILLS.md` for format

## Connecting Data Sources

As you grow PAIOS, connect external data via MCP servers:

| Phase | Source | Purpose |
|-------|--------|---------|
| First | Slack | Team communications and decisions |
| First | Notion | Strategic docs and meeting notes |
| Second | CRM (Salesforce/HubSpot) | Pipeline and account data |
| Second | Calendar | Meeting patterns and time allocation |
| Third | Cloud storage | Internal docs and presentations |
| Later | Health data | Energy/performance correlation |

Configure MCP servers in Claude Code settings:
```bash
claude mcp add slack -- npx -y @anthropic-ai/mcp-server-slack
```

## Environment Variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `PAIOS_ROOT` | `~/paios` | Root directory for all PAIOS files |
| `COMPACT_THRESHOLD` | `50` | Edit/Write calls before suggesting compaction |

## Tips

- **Start small.** Don't try to customize everything at once. Run Phase 0 first.
- **Let patterns emerge.** Use `/learn` to capture patterns, then `/evolve` to formalize them.
- **Review monthly.** Check if rules and contexts still match your actual workflow.
- **Domain tag everything.** It pays off when you change jobs or export knowledge.

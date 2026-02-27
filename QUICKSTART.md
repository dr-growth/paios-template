# PAIOS Quick Start

Get your Personal AI Operating System running in under 5 minutes.

## Prerequisites

- [Claude Code](https://claude.ai/claude-code) CLI installed
- A terminal (macOS, Linux, or WSL)

## Step 1: Run Setup

```bash
cd paios-template
bash setup.sh
```

The script will ask you:
- **Install location** — Where to create your PAIOS (default: `~/paios`)
- **Your name** — Used in CLAUDE.md for personalization
- **Project directories** — Paths to your existing work (e.g., `~/projects`, `~/work`)

It creates the full directory structure and replaces all placeholder tokens.

## Step 2: Open in Claude Code

```bash
cd ~/paios  # or wherever you installed
claude
```

If you want Claude to also see your existing project directories:

```bash
claude --add-dir ~/projects --add-dir ~/work
```

Claude will automatically read your CLAUDE.md and understand the system.

## Step 3: Start Phase 0 — Deep Read

Tell Claude:

```
Read PLAN.md and start Phase 0, Step 0.1 — deep content audit of my project directories.
```

This scans your existing projects and builds a content map:
- What each project is about
- What tools and frameworks are used
- How projects relate to each other
- What's active vs. abandoned

Output goes to `knowledge/content-map.json`.

## Step 4: Review Together

Once the content map is ready:

```
Show me the content map. What surprised you? What connections did you find?
```

Review the findings. Correct anything wrong. This becomes the foundation for everything that follows.

## What Happens Next

After Phase 0, the system progresses through:

| Phase | What | When |
|-------|------|------|
| 0 | Deep read & content map | Just completed |
| 1 | Clean house & structure | Next session |
| 2 | Knowledge graph bootstrap | When ready for Docker |
| 3 | Graph connectivity & validation | After graph is live |
| 4 | Infrastructure optimization | Ongoing |
| 5 | MCP integration & automation | When you want external data |

Each phase builds on the last. You control the pace.

## Available Commands

Once set up, you have these slash commands:

| Command | What It Does |
|---------|-------------|
| `/plan` | Structured phased planning with risk assessment |
| `/verify` | Quality gates for code, content, or data |
| `/checkpoint` | Save session state for long work sessions |
| `/learn` | Extract patterns from the current session |
| `/evolve` | Cluster learned patterns into new skills or rules |
| `/orchestrate` | Run multi-agent workflows |
| `/build-fix` | Iterative build error resolution |
| `/security-scan` | Audit your PAIOS configuration |

## Tips

- **Start small.** Phase 0 is just reading. No files get moved or changed.
- **Trust the changelog.** Everything the system does is logged in `knowledge/changelog.md`.
- **Add your own rules.** Drop `.md` files in `rules/work/` or `rules/personal/` for domain-specific behavior.
- **The system proposes, you decide.** Changes to structure always require your approval.

## Troubleshooting

**Claude doesn't seem to know about the system**
Make sure you're running `claude` from your PAIOS root directory so it reads CLAUDE.md.

**Hooks aren't firing**
Check that `hooks/hooks.json` has the correct path to your PAIOS root. The setup script should have set this automatically.

**Commands not available**
Slash commands are loaded from the `commands/` directory. Verify the files exist and have `.md` extension.

## Learn More

- [Architecture Guide](docs/ARCHITECTURE.md) — How the layers work
- [Personalization Guide](docs/PERSONALIZATION.md) — Make it yours
- [README](README.md) — Full overview

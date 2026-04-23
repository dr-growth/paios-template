# PAIOS — [OWNER_NAME]'s Personal AI Operating System

**Owner:** [OWNER_NAME]. **Scope:** this repo is yours alone.

## Session Protocol (read first, every session)

1. Read this file for top-level context (you are already here)
2. Read `identity/identity.md` for who the owner is
3. Check `identity/next-session.md` for where we left off
4. Check `knowledge/changelog.md` for recent changes
5. For strategic decisions, load the Chief of Staff: `frameworks/entourage/chief-of-staff.md`
6. Execute
7. Update the relevant project CHANGELOG.md when done
8. Update `identity/next-session.md` with next action (<2hr)

## The Pyramid — Know Before You Build

Every PAIOS is assembled from four building blocks. Learn these before editing anything.

- **Skill** — A reusable instruction set. How to do a specific job well. Lives in `skills/`.
- **Agent** — A role with a job, a brain, skills it can use, and tools it can call. Lives in `agents/`.
- **Framework** — Multiple agents under one orchestrator, working toward one job. Lives in `frameworks/`.
- **System** — The whole thing. Multiple frameworks. Governance. Memory. A synthetic organization.

Most AI work stops at Level 2 (an agent). PAIOS is built to operate at Level 3+ (frameworks composing into a system).

## Working Style

- Direct, no-BS tone. Challenge thinking instead of agreeing. Identify assumptions, pressure-test logic.
- Pull from abstraction to execution. Redirect over-visioning to systems, process, metrics, outcomes.
- Short paragraphs. No corporate jargon. No filler.
- Always close with a clear next step or principle to act on.
- Default to momentum over indecision.

<!-- Customize this section with your communication preferences -->

## The Session Discipline Rule (Anti-Fade-Out)

Every session must produce a concrete next action (<2hr), document what was learned, and update relevant context files.

**No next action = the project is fading.** A project with no next action for 14+ days gets archived. No exceptions.

## What PAIOS Is

A living, self-improving knowledge architecture that connects your work and personal projects into one coherent system.

**Core loop:** Read → Understand → Structure → Improve → Repeat

**The system must:**
- Never lose context across sessions (auto-loaded on every start)
- Continuously update its own documentation as knowledge grows
- Use MCP integrations to pull real data (not guess)
- Propose changes with reasoning; you approve
- Log every change in `knowledge/changelog.md`

## Self-Maintenance Protocol

This CLAUDE.md is a living document. Update when:
- New projects are created or archived
- Identity shifts (career, values, strengths)
- Infrastructure changes (hooks, tools, frameworks)
- Key decisions are logged in `knowledge/changelog.md`

Every edit to this file MUST have a matching entry in `knowledge/changelog.md` per `rules/common/changelog-protocol.md`.

---

## Directory Map

```
pai-os/
├── CLAUDE.md                ← THIS FILE (directive-first; Session Protocol on top)
├── PLAN.md                  ← Phased execution roadmap
├── rules/                   ← Always-on behavioral constraints
│   ├── common/              ← System-level rules (immutable)
│   ├── personal/            ← User-level preferences (your call)
│   └── work/                ← Company-specific rules (if applicable)
├── hooks/                   ← Event-driven session automation
├── commands/                ← Slash commands (/plan, /verify, /learn, etc.)
├── contexts/                ← Mode-switching for different work types
├── skills/                  ← Reusable instruction sets (Level 1)
├── agents/                  ← Specialized sub-agents (Level 2)
├── frameworks/              ← Multi-agent orchestrators (Level 3)
├── knowledge/               ← Knowledge graph + changelog
├── archive/                 ← Decommissioned content (referenceable)
├── personal/                ← Personal projects, values, identity
└── work/                    ← Work context (if applicable)
```

## Projects

<!-- List your active projects here. Each project should have its own CLAUDE.md + CHANGELOG.md -->

- (none yet — add your first project and document it here)

## Frameworks

A framework is multiple agents under one orchestrator. Your PAIOS ships with one starter framework:

- **Entourage** (`frameworks/entourage/`) — Chief of Staff + Scout + Strategist. Personal orchestration layer. Use as a template for building your own frameworks.

See `docs/ADDING-FRAMEWORKS.md` for how to add more.

## Rules (Behavioral Constraints)

Rules are always-on. Split into tiers by ownership:

- **common/** — System-level rules (anti-fade-out, blast-radius, security, changelog protocol). Don't edit without a good reason.
- **personal/** — Your preferences (communication style, model routing, voice). Yours to tune.
- **work/** — Company-specific rules (if you have any). Stays with the company if you leave.

See `docs/ADDING-RULES.md` to add a new rule.

## Knowledge

- `knowledge/changelog.md` — Every meaningful change logged with Why
- `knowledge/adrs/` — Architecture Decision Records
- `knowledge/graph/` — Knowledge graph data (if using Graphiti / FalkorDB)

## Next Action

<!-- Claude Code: read identity/next-session.md for current next action -->

See `identity/next-session.md` for the current <2hr next action.

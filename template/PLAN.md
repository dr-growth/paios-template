# PAIOS Execution Plan

> This is the living execution plan for your Personal AI Operating System.
> Claude Code: Read this on every session start. Pick up where we left off.

## Current Status

**Phase:** 0 — Deep Read & Knowledge Graph Bootstrap
**Step:** 0.1 — Content Audit
**Last Updated:** (setup date)
**Blocker:** None — ready to begin

---

## Phase 0: Deep Read & Content Map

**Goal:** Understand what you have before changing anything.
**Duration:** 1-2 sessions

### Step 0.1: Content Audit [STATUS: NOT STARTED]

Scan all project directories and build a content map:

1. Read all CLAUDE.md and key project files across your project directories
2. For each project, extract: purpose, status, key files, entities (people, tools, frameworks, decisions)
3. Identify relationships between projects (shared entities, dependencies)
4. Assess duplicates and orphans
5. Output: `knowledge/content-map.json`

Use the content-reader skill for structured extraction.

### Step 0.2: Content Map Review [STATUS: NOT STARTED]

Review the content map together:
- What surprised you?
- What connections did you find?
- What's active vs abandoned?
- Any duplicates or misplaced projects?

### Step 0.3: Entity Registry [STATUS: NOT STARTED]

Extract all unique entities from the content map:
- People (team members, contacts, industry figures)
- Tools (software, services, platforms)
- Frameworks (methodologies, processes)
- Decisions (choices made, with reasoning)

Output: `knowledge/entity-registry.json`

---

## Phase 1: Clean House & Structure

**Goal:** Organize without destroying. Symlinks first, then physical moves.
**Duration:** 1 session
**Depends on:** Phase 0 complete

### Step 1.1: Identify Structure Issues
- Duplicated content (>50% shared entities)
- Orphaned projects (no relationships)
- Misplaced content (relates to distant directory)
- Overgrown directories (>15 loose files)

### Step 1.2: Propose New Structure
- Use structure-architect skill
- Present [PROPOSAL] with [REASONING] and [IMPACT]
- Wait for approval before any changes

### Step 1.3: Execute Cleanup
- Create symlinks first to validate structure
- Physical moves only after symlinks validated
- Rewrite CLAUDE.md files based on actual content (not templates)
- Update all cross-references

---

## Phase 2: Knowledge Graph Bootstrap

**Goal:** Deploy a queryable knowledge graph for your projects.
**Duration:** 1-2 sessions
**Depends on:** Phase 1 complete, Docker available

### Step 2.1: Deploy Graph Database
- Install Docker if not present
- Deploy Neo4j or FalkorDB via Docker
- Configure Graphiti framework
- See `knowledge/graph/SETUP.md` for instructions

### Step 2.2: Ingest Content Map
- Load content-map.json into graph as nodes
- Load entity-registry.json as entity nodes
- Load relationship-map.json as edges
- Verify with graph health metrics

### Step 2.3: Validate Graph
- Run graph health queries (node counts, edge counts, orphan detection)
- Test common queries ("What projects use this tool?", "Who works on this?")
- Verify domain tagging (work/personal/transferable)

---

## Phase 3: Graph Connectivity & Validation

**Goal:** Prove the graph adds value to your workflows.
**Duration:** 1-2 sessions
**Depends on:** Phase 2 complete

### Step 3.1: Visual Export
- Export graph to visualization tool (Obsidian, Neo4j Browser, etc.)
- Verify connections look correct
- Identify unexpected clusters or gaps

### Step 3.2: A/B Test Graph Context
- Pick a workflow (research, planning, content creation)
- Run it once without graph context (baseline)
- Run it once with graph context (augmented)
- Compare quality scores

### Step 3.3: Cross-References
- Add cross-references between related files
- Maintain via graph-linker skill (if promoted)

---

## Phase 4: Infrastructure Optimization

**Goal:** Optimize rules, hooks, commands, contexts, agents, and skills.
**Duration:** Ongoing
**Depends on:** Phase 3 complete

### Step 4.1: Convention Audit
- Review all infrastructure files for consistency
- Add missing frontmatter to skills
- Verify agent registry is accurate
- Test all hooks fire correctly

### Step 4.2: Custom Rules
- Add domain-specific rules for your work (`rules/work/`)
- Add personal rules if needed (`rules/personal/`)

### Step 4.3: Custom Commands
- Create commands for your repeating workflows
- Use the `/orchestrate` pattern for multi-step processes

---

## Phase 5: MCP Integration & Automation

**Goal:** Connect external data sources for real-time intelligence.
**Duration:** Ongoing
**Depends on:** Phase 4 stable

### Step 5.1: Priority MCP Servers
Connect your most valuable data sources:

| Source | Priority | What It Unlocks |
|--------|----------|----------------|
| Slack | P1 | Team communications, decisions |
| Notion | P1 | Strategic docs, meeting notes |
| CRM | P2 | Pipeline, account data |
| Calendar | P2 | Meeting patterns, time allocation |
| Email | P3 | Communication history |

### Step 5.2: Daily Agent Loop
Create an automated end-of-day agent that:
1. Scrapes today's meetings/messages
2. Extracts entities, decisions, action items
3. Maps to existing projects
4. Flags stale projects
5. Reports what moved, what's stuck, what's new

### Step 5.3: Continuous Improvement
Build the autonomous improvement loop:
1. Monitor for changes
2. Extract entities from new content
3. Ingest into knowledge graph
4. Discover new connections
5. Propose structural changes
6. All proposals logged, you approve

---

## Open Questions

Track decisions that need your input here:

| Question | Context | Where It Blocks |
|----------|---------|----------------|
| (none yet) | | |

---

## Future Data Sources

| Source | Priority | What It Unlocks | Status |
|--------|----------|----------------|--------|
| Slack | P1 | Team signals, decisions | Not connected |
| Notion | P1 | Meeting notes, planning | Not connected |
| CRM | P2 | Pipeline, accounts | Not connected |
| Calendar | P2 | Time allocation | Not connected |
| Cloud storage | P3 | Internal docs | Not connected |
| Health data | P4 | Energy/performance correlation | Not connected |

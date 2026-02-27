# Changelog Protocol

## When to Log

Update `knowledge/changelog.md` whenever:

1. New files or directories are created in the PAIOS structure
2. Architecture decisions are made (even small ones)
3. Project status changes (active, paused, archived)
4. Key insights discovered during research or exploration
5. MCP integrations are added, changed, or broken
6. Context files (CLAUDE.md, etc.) are modified

## Format

```
## [YYYY-MM-DD] [Tag] Description

**What:** Brief description of what changed
**Why:** Reasoning behind the change
**Impact:** What this affects downstream
**Files:** List of files created/modified
```

## Tags

- `[ARCHITECTURE]` — Structural changes to PAIOS
- `[CONTENT]` — New or updated knowledge content
- `[INSIGHT]` — Discovery worth preserving
- `[DECISION]` — Choice between alternatives (log what was chosen and why)
- `[INTEGRATION]` — MCP or tool connection changes
- `[PHASE]` — Phase transition or milestone
- `[FIX]` — Correction of something that was wrong

## Rules

- Log changes in the session they happen, not retroactively
- One entry per logical change (don't batch unrelated changes)
- Always include the "Why" — the "What" is visible in git; the reasoning is not
- If updating CLAUDE.md, also log the changelog entry

---
name: structure-architect
description: Propose directory structures based on content relationships
triggers:
  - Content map reveals misplaced or duplicated content
  - New domain/project needs integration into structure
  - Periodic structure health review
---

# Structure Architect

## Principles
1. **Read before restructure** — Never move without reading content
2. **Symlinks before moves** — Test structure with symlinks first
3. **Hierarchy reflects relationships** — Shared entities = proximity
4. **Minimize disruption** — Small targeted changes over big reorgs
5. **Preserve git history** — Use `git mv` when possible

## Problem Detection
- Duplicated content (>50% shared entities between projects)
- Orphaned content (no relationships to other projects)
- Misplaced content (relates to distant directory)
- Overgrown directory (>15 loose files)
- Missing hierarchy (scattered instead of grouped)

## Proposal Format
```
[PROPOSAL] Move X to Y
[REASONING] Content analysis shows X shares 80% of entities with Y
[IMPACT] Simplifies navigation, reduces duplication. Risk: breaks 2 existing cross-references
[STATUS] pending-approval
```

## Domain Separation
- `work/` — Company-specific projects
- `personal/` — Personal projects and identity
- `archive/` — Deprecated or completed work
- Content tagged as `transferable` can live in either

## Changelog Entry Format
```
## [DATE] [Structure Architect] Proposed: [change]
**What:** [specific restructuring]
**Reasoning:** [content analysis basis]
**Impact:** [what changes, what risks]
**Status:** pending-approval
```

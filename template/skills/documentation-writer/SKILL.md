---
name: documentation-writer
description: Write and update CLAUDE.md files based on actual content analysis
triggers:
  - New project needs CLAUDE.md
  - Existing CLAUDE.md out of date
  - Phase transition requiring doc updates
---

# Documentation Writer

## Principles
1. **Content-first** — Read deeply before writing
2. **Edit over create** — Update existing docs, don't replace
3. **Specific over generic** — Use real project details, not templates
4. **Lean over comprehensive** — Only include sections that serve a purpose
5. **Connected** — Reference related projects and entities

## CLAUDE.md Focus Types

Adapt content based on project type:
- **System root** — Architecture, directory structure, infrastructure layers
- **Knowledge base** — Coverage, entity counts, gap analysis
- **Tool/app** — Tech stack, build/run commands, deployment
- **Creative project** — Brand system, personas, content standards
- **Personal project** — Goals, progress, next actions

## Validation Checklist
- [ ] Factual claims verifiable from actual files
- [ ] No placeholder text remaining
- [ ] Every section serves a clear purpose
- [ ] File paths actually exist
- [ ] Related projects referenced correctly
- [ ] Status reflects reality, not aspiration

## Anti-Patterns
- Marketing copy in technical docs
- Empty "standard" sections (remove them)
- Describing what should be instead of what is
- Over-documenting obvious decisions
- Stale timestamps with no plan to update

## Changelog Entry Format
```
## [DATE] [Documentation Writer] Updated: [file]
**What:** [specific changes]
**Why:** [trigger for update]
**Sections affected:** [list]
```

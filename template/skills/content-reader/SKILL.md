---
name: content-reader
description: Read project directories and extract structured knowledge into content maps
triggers:
  - Starting deep read of project directory
  - Project modified, needs re-scanning
  - Verifying CLAUDE.md accuracy against content
---

# Content Reader

## When to Use
- Starting new deep read of a project directory
- Project was modified and needs re-scanning
- New files added to existing project
- Verifying CLAUDE.md accuracy against actual content

## Process

### 1. Enumerate Key Files
Prioritize: CLAUDE.md, README.md, package.json, .claude/ directory
Skip: node_modules/, .git/, __pycache__/, build/, dist/

### 2. Extract from CLAUDE.md
- stated_purpose, stated_status
- mentioned_people, mentioned_tools, mentioned_projects
- instructions, custom_fields

### 3. Infer from Content
- Actual activity level (file dates, git history)
- Real purpose (vs what CLAUDE.md claims)
- Hidden relationships (cross-references to other projects)
- Evolution signals (renamed files, deprecated code)

### 4. Produce Output
JSON entry matching content-map.json schema:

```json
{
  "id": "kebab-case-slug",
  "original_path": "/full/path",
  "name": "Human-Readable Name",
  "purpose": "2-3 sentence description based on actual content",
  "status": "active | paused | deprecated | abandoned",
  "domain": "work | personal | transferable",
  "key_files": ["list of important files"],
  "claude_md_summary": "what CLAUDE.md says",
  "entities": {
    "people": [{"name": "...", "role": "..."}],
    "tools": [{"name": "...", "usage": "..."}],
    "frameworks": [{"name": "...", "context": "..."}],
    "decisions": [{"decision": "...", "confidence": "high|medium|low"}]
  },
  "relationships": [
    {
      "target_project": "other-id",
      "type": "evolved-from | depends-on | duplicates | relates-to",
      "evidence": "..."
    }
  ],
  "last_modified": "ISO timestamp",
  "file_count": 23,
  "size_estimate": "~500KB",
  "notes": "anything notable"
}
```

## Quality Checks
- Purpose based on CONTENT, not directory name
- Status reflects actual file activity, not just CLAUDE.md claims
- All named people/tools/projects captured
- Cross-references captured as relationships
- Entry makes sense to someone who never saw the project

## Confidence Levels
- HIGH: Explicitly stated in docs
- MEDIUM: Inferred from file content and structure
- LOW: Best guess, needs confirmation

## Changelog Entry Format
```
## [DATE] [Content Reader] Scanned: project-name
**Path:** /full/path
**Files read:** X of Y (key files only)
**Entities extracted:** N people, N tools, N frameworks, N decisions
**Relationships found:** N
**Confidence:** [level] on purpose, [level] on status
```

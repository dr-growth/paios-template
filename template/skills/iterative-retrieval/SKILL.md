---
name: iterative-retrieval
description: Guide subagent context gathering in focused coarse-to-fine loops
triggers:
  - Subagent needs to find information across codebase
  - Research task with unclear scope
  - Multi-file investigation
---

# Iterative Retrieval

## Steps

### 1. Scope the Search
- Define the question precisely
- Set boundaries (which directories, file types)
- Choose keywords and patterns
- Define output format

### 2. Broad Scan
- Glob for file patterns first
- Grep for keywords in files_with_matches mode
- Don't read file contents yet

### 3. Targeted Read
- Prioritize files with most keyword hits
- Follow references and imports
- Stop when the question is answerable
- Cap at 5-15 files per investigation

### 4. Synthesize
- Answer the question directly
- Cite file paths and line numbers
- Note confidence level
- Flag open questions

## Anti-Patterns

| Pattern | Problem | Fix |
|---------|---------|-----|
| Firehose | Read every file in directory | Scan first, read selectively |
| Tunnel Vision | Read one file, conclude | Cross-reference at least 2-3 files |
| Context Dump | Output raw file contents | Synthesize and cite |
| Premature Conclusion | Answer after one file | Verify against additional sources |

## Validation Checklist
- [ ] Scope defined before starting
- [ ] Used Glob/Grep before Read
- [ ] Stayed within 5-15 file limit
- [ ] Output directly answers the question
- [ ] File paths cited
- [ ] Open questions flagged

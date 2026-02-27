# /evolve — Cluster Learnings into Skills

Analyze accumulated patterns and promote recurring ones into formal skills, agents, or rules.

## Usage

`/evolve`

## Process

1. **Gather Instincts**
   - Read all patterns from memory files
   - Query knowledge graph for Instinct nodes
   - Review recent changelog entries tagged `[INSIGHT]`

2. **Cluster by Theme**
   - Group related patterns
   - Identify clusters with 3+ related patterns (promotion threshold)
   - Score each cluster by frequency and impact

3. **Promote Candidates**

   | Source | Target | Threshold |
   |--------|--------|-----------|
   | 3+ related patterns | New skill in `skills/` | Recurring workflow |
   | 5+ uses of same agent pattern | Agent refinement | Consistent usage |
   | Universal convention | New rule in `rules/` | Always applies |
   | Multi-step workflow | New command in `commands/` | Repeated orchestration |

4. **Draft Promotion**
   - Write the new skill/rule/command in proper format
   - Link back to source patterns
   - Present for approval

5. **Clean Up**
   - Archive promoted patterns
   - Update knowledge graph edges
   - Log evolution to changelog

## Output

```
## Evolution Report

### Clusters Found
1. [Cluster name] — X patterns, [promotion candidate]
2. [Cluster name] — X patterns, [not yet ready]

### Promotions Proposed
- Pattern cluster -> Skill: [name]
- Pattern cluster -> Rule: [name]

### Archived
- [Pattern] — promoted to [target]
```

## Rules

- Don't promote patterns seen only once
- Every promotion requires approval
- Log all promotions to changelog

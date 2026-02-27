---
name: continuous-learning
description: Detect recurring patterns across sessions and feed them to the knowledge graph
triggers:
  - After completing non-trivial task
  - Same pattern appears 3+ times
  - Workaround discovered for recurring problem
  - When /evolve is run
---

# Continuous Learning

## Observation Pipeline

```
Session Activity -> Hook observes -> observations.jsonl -> pattern detection -> Instinct nodes -> linked via edges
```

## Instinct Node Schema

```json
{
  "name": "pattern-name",
  "type": "Instinct",
  "attributes": {
    "category": "error-resolution | workflow | convention | integration",
    "confidence": 0.40,
    "observation_count": 1,
    "first_seen": "ISO date",
    "last_seen": "ISO date",
    "description": "What this pattern is",
    "trigger": "When to apply it",
    "example": "Concrete example"
  }
}
```

## Confidence Evolution

| Observations | Confidence | Label |
|-------------|-----------|-------|
| 1 | 0.40 | Noted |
| 2 | 0.55 | Emerging |
| 3-4 | 0.70 | Established |
| 5+ | 0.85 | Proven |

## Graph Integration

Instinct nodes connect via edges:
- APPLIES_TO -> Project
- USES -> Tool
- DISCOVERED_BY -> Person
- EVOLVES_INTO -> Skill / Rule / Command

## Quality Checks
- No trivial patterns (must save future time)
- Merge duplicates (same pattern, different wording)
- Retire unused instincts (not triggered in 90 days)
- Include trigger conditions (when does this apply?)

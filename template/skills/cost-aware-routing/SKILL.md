---
name: cost-aware-routing
description: Select the right model for each task based on complexity and cost
triggers:
  - Delegating work to sub-agents
  - Choosing model for Task tool invocation
  - Reviewing model usage patterns
---

# Cost-Aware Routing

## Routing Matrix

| Task Type | Model | Rationale |
|-----------|-------|-----------|
| Architecture decisions | Opus | Deepest reasoning |
| Strategic planning | Opus | Complex dependencies |
| Research synthesis | Opus | Multi-source integration |
| Code implementation | Sonnet | Best balance |
| Code review | Sonnet | Nuanced analysis |
| Content creation | Sonnet | Creative + structured |
| Build error fixing | Sonnet | Diagnostic skill |
| E2E test generation | Sonnet | Pattern recognition |
| Documentation updates | Haiku | High frequency, low complexity |
| Simple lookups | Haiku | Fast, cheap |
| File formatting | Haiku | Template-based |
| Changelog entries | Haiku | Structured, simple |

## Cost Ratios
- Opus: ~5x Sonnet, ~15x Haiku
- Default to Sonnet when uncertain
- Use Haiku for any template-based or repetitive work

## Task Tool Examples

```
// Expensive but worth it
Task(subagent_type: "planner", model: "opus", ...)

// Default for most work
Task(subagent_type: "code-reviewer", model: "sonnet", ...)

// Cheap and fast
Task(subagent_type: "doc-updater", model: "haiku", ...)
```

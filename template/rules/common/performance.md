# Performance and Model Routing

See also: cost-aware-routing skill for detailed model selection guidance.

## Model Selection Strategy

**Haiku** (cheapest, fastest — use for high-frequency, low-complexity):
- Documentation updates, CLAUDE.md maintenance
- Simple file transformations
- Changelog entries
- Lightweight research summaries

**Sonnet** (best balance — default for most work):
- Main development and execution tasks
- Code generation and review
- Multi-agent workflow orchestration
- Content creation and editing
- Data analysis and reporting

**Opus** (deepest reasoning — reserve for high-stakes):
- Complex architectural decisions
- Strategic planning with dependencies and risks
- Deep research requiring synthesis across many sources
- System design and refactoring proposals

## Cost Awareness

- Don't use Opus for tasks Sonnet handles well
- Don't use Sonnet for tasks Haiku handles well
- When delegating via Task tool, specify model explicitly
- Prefer Haiku for subagents that run frequently

## Context Window Management

Avoid the last 20% of context window for:
- Multi-file changes
- Complex debugging sessions
- Feature implementation spanning many files

Use `/compact` strategically:
- After completing a major phase (not mid-task)
- When context is stale (lots of exploration, about to start execution)
- Before starting a new unrelated topic

Lower context sensitivity tasks (safe late in window):
- Single-file edits
- Documentation updates
- Simple lookups

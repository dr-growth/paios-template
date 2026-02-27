---
name: strategic-compact
description: Guide when to use /compact for optimal context preservation
triggers:
  - suggest-compact.js hook fires (50+ Edit/Write calls)
  - Switching between major topics
  - After completing a research phase
---

# Strategic Compact

## When to Compact

### Good Times
- After research phase, before execution
- After completing a major milestone
- When context is full of exploration results no longer needed
- Before switching to an unrelated topic

### Bad Times
- Mid-implementation (you'll lose code context)
- While debugging (you'll lose error details)
- During multi-agent orchestration (you'll lose handoff context)
- Right before needing earlier context

## Before Compacting
Ensure:
- Clean stopping point reached
- Decisions documented in changelog
- Next action written down
- No pending file modifications

## After Compacting
You retain:
- CLAUDE.md (always loaded)
- Conversation summary
- Session state

You lose:
- Specific error messages and stack traces
- Code snippets from earlier in the session
- Nuanced context from earlier exploration
- Tool output details

Plan accordingly for what context will be lost.

# /checkpoint — State Management

Create, verify, or list workflow checkpoints for long sessions.

## Usage

`/checkpoint [create|verify|list|clear] [name]`

## Create

1. Verify current state is clean (no errors in progress)
2. Save checkpoint with name and timestamp
3. Log to `~/.claude/sessions/checkpoints.log`

## Verify

Compare current state to a named checkpoint:
- Files added/modified since checkpoint
- What was accomplished between then and now
- Any regressions or issues

## List

Show all checkpoints in current session with name, timestamp, and what was in progress.

## Clear

Remove old checkpoints (keeps last 5).

## When to Checkpoint

- Before starting a new phase in a multi-phase plan
- After completing a complex operation successfully
- Before making risky changes
- At natural break points

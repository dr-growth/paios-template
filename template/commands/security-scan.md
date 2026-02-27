# /security-scan — PAIOS Security Audit

Scan PAIOS configuration for security issues.

## Usage

`/security-scan [quick|full]`

## What Gets Scanned

### CLAUDE.md Files
- Prompt injection risks (user-controlled content in system prompts)
- Overly broad instructions that could be exploited
- Hardcoded secrets or paths that shouldn't be exposed

### Settings and Permissions
- `~/.claude/settings.json` — Overly permissive tool access
- `~/.claude.json` — Auto-accepted tools that shouldn't be
- Hook permissions — Commands that run with elevated access

### Hooks
- Command injection risks in hook scripts
- Unsafe use of stdin/stdout data
- Missing input validation
- Scripts that execute user-controlled strings

### Agents
- Unrestricted tool access (should be minimal)
- Agents with Write/Edit that don't need it
- Missing model specification

### MCP Servers
- Overly broad data access
- Missing authentication
- Sensitive data exposure through tool outputs

## Output

```
PAIOS SECURITY AUDIT
====================

Grade: [A-F]

CRITICAL:
- [Issue] — [File] — [Fix]

HIGH:
- [Issue] — [File] — [Fix]

MEDIUM:
- [Issue] — [File] — [Fix]

LOW:
- [Issue] — [File] — [Fix]

Recommendations:
1. [Priority fix]
2. [Secondary fix]
```

## Grading

- **A**: No critical/high issues
- **B**: No critical, 1-2 high
- **C**: No critical, 3+ high
- **D**: 1 critical issue
- **F**: Multiple critical issues

## Rules

- Run at least monthly
- Run after adding new hooks, agents, or MCP servers
- Fix CRITICAL issues before continuing any other work

---
name: security-scan
description: Audit PAIOS configuration for security vulnerabilities
triggers:
  - Monthly security review
  - After adding new hooks, agents, or MCP servers
  - Before connecting external data sources
---

# Security Scan

## Scan Categories

### CLAUDE.md Files
- Prompt injection risks (CRITICAL)
- Hardcoded secrets (CRITICAL)
- Overly broad instructions (HIGH)
- Path exposure (MEDIUM)

### Settings & Permissions
- dangerouslySkipPermissions (CRITICAL)
- Broad allowedTools (HIGH)
- Missing MCP auth (HIGH)

### Hook Scripts
- Command injection (CRITICAL)
- Missing input validation (HIGH)
- Arbitrary file operations (HIGH)
- Missing error handling (MEDIUM)

### Agent Definitions
- Unrestricted tools (HIGH)
- Missing model spec (MEDIUM)
- Broad file access (MEDIUM)

## Grading
- **A**: No critical/high issues
- **B**: No critical, 1-2 high
- **C**: No critical, 3+ high
- **D**: 1 critical
- **F**: Multiple critical

## Output Format
```
PAIOS SECURITY AUDIT — [date]

Grade: [A-F]

CRITICAL: [count]
HIGH: [count]
MEDIUM: [count]
LOW: [count]

[Details by severity]

Recommendations:
1. [Priority fix]
2. [Secondary fix]
```

## Remediation Quick Reference

| Issue | Fix |
|-------|-----|
| Hardcoded secret | Move to .env, add to .gitignore |
| Command injection | Validate/sanitize all inputs |
| Missing validation | Add input checks at boundaries |
| Broad tool access | Restrict to minimum needed |

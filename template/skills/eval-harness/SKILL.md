---
name: eval-harness
description: Define success criteria BEFORE implementation, check after
triggers:
  - Starting any non-trivial implementation
  - Defining acceptance criteria for a feature
  - Reviewing whether work meets requirements
---

# Eval Harness

## Process

### 1. Define Evals (Before Work)

| Category | Meaning |
|----------|---------|
| Must Pass | Blocking. Work fails without these. |
| Should Pass | Important but not blocking. |
| Nice to Have | Aspirational. Bonus if achieved. |

### 2. Check Evals (After Work)

For each eval:
- Status: PASS / FAIL / PARTIAL
- Evidence: What proves it passed or failed

### 3. Report

```
EVAL RESULTS: [scope]
=====================
Must Pass:    X/Y passed
Should Pass:  X/Y passed
Nice to Have: X/Y passed

Details:
- [Must] [PASS] Description — Evidence
- [Must] [FAIL] Description — What's missing
- [Should] [PASS] Description — Evidence
```

## Example: Infrastructure Change

**Must Pass:**
- All existing hooks still fire correctly
- No files reference deleted paths
- Changelog updated

**Should Pass:**
- Documentation reflects new structure
- Cross-references updated
- Tests pass

**Nice to Have:**
- Performance improvement measurable
- Reduced token usage

## Rules
- Define evals BEFORE starting work
- Every Must Pass must be testable
- If you can't define evals, the requirements aren't clear enough — ask

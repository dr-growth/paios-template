---
name: verification-loop
description: Quality gates before shipping any work
triggers:
  - Before committing code
  - Before sharing content externally
  - Before publishing data analysis
  - After multi-agent orchestration completes
---

# Verification Loop

## Categories

### Code Verification
- [ ] Build passes
- [ ] Type checking passes
- [ ] Linting clean
- [ ] Tests pass with acceptable coverage
- [ ] No hardcoded secrets
- [ ] No console.log in production
- [ ] Git status clean

### Content Verification
- [ ] Target persona identified and addressed
- [ ] All claims at MEDIUM+ confidence
- [ ] Brand voice matches standards
- [ ] Single clear CTA
- [ ] At least one proof point included
- [ ] No jargon, filler, or em dashes
- [ ] Passes the "would I share this?" test

### Data/Research Verification
- [ ] Every claim has source attribution
- [ ] Confidence level stated per finding
- [ ] Data freshness noted (>6 months flagged)
- [ ] Required fields populated
- [ ] Cross-referenced where possible
- [ ] Open questions listed

## Output Format
```
VERIFICATION: [PASS/FAIL]

[Check 1]:  [OK/FAIL - details]
[Check 2]:  [OK/FAIL - details]
...

Ready to ship: [YES/NO]
Next action: [what to fix if NO]
```

## Rules
- Never skip verification
- FAIL on any critical issue
- WARN on medium issues
- Document what was verified and when

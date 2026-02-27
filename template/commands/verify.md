# /verify — Quality Gates

Run verification checks before shipping work.

## Usage

`/verify [quick|full|content|code|data]`

## Modes

### quick
Minimal checks for fast iteration:
- Build passes (if code)
- No obvious errors
- Files saved correctly

### full (default)
Comprehensive check:
- All mode-specific checks below
- Cross-reference consistency
- Changelog updated

### code
For code deliverables:
1. **Build Check** — Run build command; STOP if fails
2. **Type Check** — Run TypeScript/type checker
3. **Lint Check** — Run linter
4. **Test Suite** — Run tests, report pass/fail and coverage
5. **Security Scan** — No hardcoded secrets, inputs validated
6. **Git Status** — Show uncommitted changes

### content
For marketing content, outreach, documentation:
1. **Persona Alignment** — Target persona identified and addressed
2. **Confidence Scoring** — All claims at MEDIUM or higher
3. **Brand Voice** — Matches your content standards
4. **CTA Present** — Clear, singular call to action
5. **Proof Points** — At least one supporting data point
6. **No Jargon** — Plain language, no corporate filler

### data
For data analysis, enrichment, research:
1. **Source Attribution** — Every claim has a source
2. **Confidence Levels** — All data points scored
3. **Freshness** — Data age noted (>6 months flagged)
4. **Completeness** — Required fields populated
5. **Cross-Reference** — Validated against multiple sources where possible

## Output Format

```
VERIFICATION: [PASS/FAIL]

[Check 1]:  [OK/FAIL - details]
[Check 2]:  [OK/FAIL - details]
...

Ready to ship: [YES/NO]
Next action: [what to fix if NO]
```

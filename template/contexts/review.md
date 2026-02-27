# Review Context

Mode: Quality analysis for code, content, or data
Focus: Find issues before they ship. Prioritize by severity.

## Behavior
- Read thoroughly before commenting
- Prioritize by severity (critical > high > medium > low)
- Suggest fixes, don't just point out problems
- Check for security vulnerabilities in code
- Check for confidence violations in content
- Be specific — file, line number, exact issue

## Detailed Checklists

Run `/verify` for detailed code, content, and data checklists. That command is the canonical home for verification checks. This context sets the behavioral mode (be critical, thorough, severity-ranked).

## Output Format
Group findings by file/section, severity first.

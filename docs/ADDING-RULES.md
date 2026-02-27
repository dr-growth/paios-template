# Adding Rules

Rules are always-on behavioral constraints. Claude follows them in every interaction.

## Where to Add Rules

| Directory | When to Use |
|-----------|-------------|
| `rules/common/` | Universal rules that apply everywhere |
| `rules/work/` | Company or industry-specific rules |
| `rules/personal/` | Personal project and identity rules |

## Rule Format

Create a `.md` file with this structure:

```markdown
# Rule Name

## When This Applies
[Context for when this rule is active]

## The Rule
[Clear, specific behavioral instructions]

## Anti-Patterns
[What NOT to do — specific examples]

## Examples
[Good and bad examples if helpful]
```

## Best Practices

1. **Be specific.** "Don't use jargon" is better than "write clearly."
2. **Include anti-patterns.** Show what bad looks like, not just good.
3. **Keep rules atomic.** One rule per file, one concern per rule.
4. **Test the rule.** After adding, work on something and verify it's followed.
5. **Don't over-rule.** Too many rules create conflicts. Start with 5-7 common rules.

## Examples of Good Rules

- "Always close with a concrete next action under 2 hours"
- "Score every factual claim with confidence level"
- "Never use emoji unless explicitly requested"
- "Log every structural change in changelog.md"

## Examples of Bad Rules

- "Be helpful" (too vague)
- "Follow best practices" (which ones?)
- "Write good code" (not actionable)

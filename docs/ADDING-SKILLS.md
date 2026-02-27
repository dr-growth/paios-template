# Adding Skills

Skills are reusable methodologies that agents and commands reference. They define HOW to do something, not the code to do it.

## Where to Add Skills

Create a directory under `skills/` with a `SKILL.md` file:

```
skills/
└── your-skill-name/
    └── SKILL.md
```

## Skill Format

```markdown
---
name: skill-name
description: One-sentence description
triggers:
  - When to use this skill
  - Another trigger condition
---

# Skill Name

## When to Use
[Detailed conditions for applying this skill]

## Process
### 1. First Step
[What to do]

### 2. Second Step
[What to do]

## Output
[What the skill produces]

## Quality Checks
- [ ] [Validation criteria]
- [ ] [Validation criteria]

## Changelog Entry Format
```
## [DATE] [Skill Name] [Action]
**What:** [specific details]
**Why:** [reasoning]
```
```

## Frontmatter Fields

| Field | Required | Purpose |
|-------|----------|---------|
| `name` | Yes | kebab-case identifier |
| `description` | Yes | One sentence |
| `triggers` | Recommended | When to apply this skill |

## Skill vs Rule vs Command vs Agent

| Component | What it is | When to use |
|-----------|-----------|-------------|
| Rule | Always-on constraint | Behavior that should ALWAYS apply |
| Command | User-triggered workflow | Multi-step process invoked with `/command` |
| Agent | Specialized sub-agent | Complex task needing dedicated context |
| Skill | Reusable methodology | Process referenced by agents and commands |

## The Promotion Path

Skills often evolve from patterns discovered during work:

```
Session observation -> /learn -> Pattern -> /evolve -> Skill
```

1. You notice a recurring pattern during work
2. `/learn` captures it as a pattern (Instinct node)
3. After 3+ observations, `/evolve` suggests promotion
4. You formalize it as a skill in `skills/`

## Best Practices

1. **Describe methodology, not code.** Skills are instructions, not implementations.
2. **Include quality checks.** Every skill should have validation criteria.
3. **Keep skills focused.** One skill, one methodology.
4. **Reference, don't duplicate.** Skills can reference other skills and rules.
5. **Include changelog format.** Standardizes logging for activities using this skill.

# Work Agents

Add agents specific to your work domain here.

## Examples

- **Account researcher** — Research prospect companies
- **Content creator** — Draft marketing or sales content
- **Data analyst** — Query and analyze business data
- **Pipeline reviewer** — Review sales pipeline data

## Agent Format

Each agent is a `.md` file with YAML frontmatter:

```yaml
---
name: agent-name
description: What this agent does
tools: ["Read", "Grep", "Glob"]  # Minimum needed
model: sonnet  # opus | sonnet | haiku
---
```

See `docs/ADDING-AGENTS.md` for the full format guide.

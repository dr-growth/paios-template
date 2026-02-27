# Adding Commands

Commands are user-invocable slash commands that define multi-step workflows.

## Where to Add Commands

Create a `.md` file in `commands/`:

```
commands/
├── your-command.md     <- Active command
└── examples/
    └── template.md.example  <- Example for reference
```

## Command Format

```markdown
# /command-name — Short Description

Brief description of what this command does.

## Usage

`/command-name [arguments]`

## Process

1. **Step Name**
   - Detail
   - Detail

2. **Step Name**
   - Detail

## Output Format

```
[Expected output structure]
```

## Rules

- [Constraint 1]
- [Constraint 2]
```

## Naming Conventions

- Use kebab-case for file names (`daily-brief.md`)
- Command name matches file name (`/daily-brief`)
- Keep names short and descriptive

## Best Practices

1. **Define clear steps.** Each step should be actionable.
2. **Include output format.** Show what the command produces.
3. **Add guardrails.** Define when to stop or ask for help.
4. **Keep it focused.** One command, one workflow.
5. **Reference skills.** Commands can use existing skills for specific steps.

## Examples of Good Commands

- `/plan` — Structured planning before execution
- `/verify` — Quality checks before shipping
- `/learn` — Extract patterns from session

## Promotion from Examples

When you're ready to activate an example command:

```bash
# Move from examples to active
mv commands/examples/daily-brief.md.example commands/daily-brief.md
```

Then customize the content for your specific workflow.

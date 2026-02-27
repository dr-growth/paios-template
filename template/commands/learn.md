# /learn — Extract Session Patterns

Analyze the current session and extract reusable patterns worth preserving.

## Usage

`/learn`

## Process

1. **Review Session**
   - Scan conversation for non-trivial problem-solving
   - Identify error resolution patterns, debugging techniques, workarounds
   - Look for project-specific conventions discovered during work

2. **Evaluate Worth**

   Extract if:
   - The pattern will save time in future sessions
   - It reveals a non-obvious convention or constraint
   - It connects multiple pieces of knowledge in a useful way

   Skip if:
   - Trivial fix (typos, simple syntax)
   - One-time issue (specific API outage, temporary bug)
   - Already documented elsewhere in PAIOS

3. **Save Pattern**

   Write to PAIOS memory:
   - Create or update topic-specific files
   - Include: what the pattern is, when to apply it, example

4. **Optionally Add to Knowledge Graph**

   If the pattern connects to existing entities:
   - Add as a graph node (type: Instinct)
   - Link to related entities via edges
   - Set confidence based on validation count

## Output

```
## Learned Pattern: [Name]

**Type:** [Error Resolution | Debugging | Convention | Workflow | Integration]
**Applies to:** [Project/tool/general]
**Confidence:** [HIGH/MEDIUM/LOW]

### Pattern
[Description of what was learned]

### When to Apply
[Conditions that trigger this pattern]

### Example
[Concrete example from this session]
```

## Rules

- One pattern per extraction (keep focused)
- Confirm before saving
- Don't extract patterns that contradict existing rules
- See also: continuous-learning skill for the Instinct system

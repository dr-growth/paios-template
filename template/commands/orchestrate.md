# /orchestrate — Multi-Agent Workflows

Run sequential agent pipelines with structured handoffs.

## Usage

`/orchestrate [workflow-type] [target]`

## Workflow Types

### content-create
Create content with quality gates:
1. **Research** -> Gather context, data, proof points
2. **Draft** -> Write first version targeting specific persona
3. **Review** -> Run `/verify content` checks
4. **Refine** -> Address any failures

### research
Deep exploration before action:
1. **Scope** -> Define questions and sources
2. **Gather** -> Read docs, query MCP tools, search web
3. **Synthesize** -> Combine findings with confidence scores
4. **Recommend** -> Actionable next steps

### build
Code implementation with quality gates:
1. **Plan** -> Use planner agent for approach
2. **Implement** -> Write code
3. **Review** -> Use code-reviewer agent
4. **Verify** -> Run `/verify code` checks
5. **Document** -> Update relevant CLAUDE.md

### custom
Define your own pipeline:
1. List stages with agent assignments
2. Define handoff format between stages
3. Set quality gates per stage

## Handoff Format

Between each stage, pass a structured handoff:

```
## Handoff: [Source] -> [Target]

### Context
What was done and why

### Key Findings
1. Finding one
2. Finding two

### Open Questions
- Question for next stage

### Constraints
- What NOT to do
```

## Rules

- Never skip stages in a workflow
- Each stage must complete before the next begins
- If a stage fails, stop and report (don't proceed with bad data)
- Log the full orchestration to changelog when complete

# /plan — Structured Planning

Create a phased implementation plan before executing.

## Usage

`/plan [description of what to build/do]`

## Process

1. **Understand the Goal**
   - Read the request carefully
   - Identify scope, constraints, and success criteria
   - Check relevant CLAUDE.md files and context

2. **Research Phase**
   - Use Read, Grep, Glob to understand existing code/content
   - Identify dependencies and risks
   - Check knowledge graph for related entities

3. **Draft the Plan**

   Structure as:

   ```
   # Plan: [Title]

   ## Context
   What exists now and why this change is needed

   ## Approach
   High-level strategy (1-2 paragraphs)

   ## Phases
   ### Phase 1: [Name]
   - Files to create/modify
   - Dependencies
   - Estimated complexity (low/medium/high)

   ### Phase 2: [Name]
   ...

   ## Risks
   - [Risk] -> [Mitigation]

   ## Verification
   How to confirm each phase succeeded

   ## Files to Modify
   | File | Change |
   |------|--------|
   ```

4. **Wait for Approval**
   - Present the plan
   - Do NOT execute until approved
   - Adjust based on feedback

5. **Execute in Phases**
   - Complete one phase at a time
   - Verify before moving to next
   - Update changelog after each phase

## Rules

- Plans for technical work should include verification steps
- Plans for content should include persona alignment and confidence scoring
- Plans for research should include sources to check and success criteria
- Always estimate which phases can run in parallel vs must be sequential

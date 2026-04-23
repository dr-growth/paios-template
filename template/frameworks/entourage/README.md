# The Entourage

A starter framework for personal orchestration. Three agents working as a team.

**What it is:** A Level-3 framework (multiple agents under one orchestrator). The pattern you'll reuse when building your own frameworks.

**What it does:** Takes a high-level request, decomposes it into research + synthesis, and returns a single consolidated output.

---

## The three agents

- **Chief of Staff** (`chief-of-staff.md`) — The orchestrator. Receives the prompt, decomposes it, delegates to specialists, and assembles the final response. Does not do the work itself.
- **Scout** (`scout.md`) — The researcher. Pulls data from external sources (Notion, Clay, CRM, LinkedIn, etc.). Returns raw evidence, not opinions.
- **Strategist** (`strategist.md`) — The synthesizer. Takes raw evidence and produces insight: angle, risk, recommended play.

The Entourage is designed to be extended. When one job requires deeper specialist skills, the Chief of Staff can call in sub-agents from other frameworks you build (e.g., an Account Researcher from a go-to-market framework, a Revenue Architect from a commercial framework).

---

## Architecture

```
                     [ User Prompt ]
                            |
                            v
                   +-------------------+
                   |  Chief of Staff   |
                   |   (orchestrator)  |
                   +-------------------+
                        /         \
                       v           v
                +----------+   +----------+
                |  Scout   |   | Strategist|
                | research |   | synthesize|
                +----------+   +----------+
                        \         /
                         v       v
                  +-------------------+
                  |   Consolidated    |
                  |     Response      |
                  +-------------------+
```

## When to invoke

Use the Entourage when:

- The request requires both **research** (gathering evidence) and **synthesis** (turning evidence into a decision)
- The deliverable needs to be one clean output, not three disjointed agent responses
- You want the operator (you) out of the coordination loop

Don't use the Entourage when:

- A single skill can handle the request (e.g., "format this as a bulleted list")
- The request is pure research with no synthesis needed (just call Scout directly)
- The request is pure synthesis with no new data needed (just call Strategist directly)

## How to invoke (in Claude Code)

Open this directory in Claude Code and say what you need:

```
> I need to prep for a meeting with Acme. Use the Entourage.
```

The Chief of Staff will:
1. Parse the request
2. Delegate to Scout (research the account)
3. Delegate to Strategist (synthesize the play)
4. Return one consolidated meeting brief

## Extending

The Entourage is your template for building your own frameworks. Common extensions:

- **Creative Director framework** — brand-aware content production (designer + copywriter + brand-voice checker)
- **Revenue Growth Engineer framework** — GTM research + signal triage + outbound orchestration (account researcher + signal analyst + sequence writer)
- **Incident Response framework** — on-call triage + root cause analysis + post-mortem writer

See `docs/ADDING-FRAMEWORKS.md` for how to build one.

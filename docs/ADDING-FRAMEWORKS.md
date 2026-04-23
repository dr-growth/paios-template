# Adding a Framework

A framework is **multiple agents under one orchestrator**, working toward one job. It's the Level-3 block in the pyramid:

> Skill → Agent → **Framework** → System

Frameworks are how your PAIOS scales past "one agent, one job" into "one orchestrated team per domain."

---

## When to add a framework (vs just adding an agent)

Add a framework when all three are true:

- The job requires **more than one specialist** — one agent can't cover it
- The specialists' outputs need to be **assembled** before returning to the operator (so the operator doesn't get three disjointed responses)
- You'll invoke this job type **more than a handful of times** — otherwise, just call the agents individually as needed

Don't add a framework when:

- A single agent + skills can handle it — just build the agent
- You'll only run this job once — don't build infrastructure for a one-off
- The "framework" is really a script — just write the script

---

## The pattern

Every framework has:

1. **An orchestrator** — receives the prompt, decomposes it, delegates, assembles the output. Never does the specialist work itself.
2. **Two or more specialists** — each owns a distinct capability (research, analysis, production, QA, etc.)
3. **A README** — explains when to invoke and when not to
4. **A typical request pattern** — one or two example prompts and their expected flow

See `frameworks/entourage/` in this template for a working example.

---

## Directory layout

```
frameworks/
├── entourage/               ← ships with the template
│   ├── README.md
│   ├── chief-of-staff.md   ← orchestrator
│   ├── scout.md            ← research specialist
│   └── strategist.md       ← synthesis specialist
│
└── your-framework/          ← you add this
    ├── README.md
    ├── {orchestrator}.md
    └── {specialist-1}.md
```

---

## Steps

### 1. Identify the job

Write one sentence: *"This framework exists to ___."*

If you can't say it in one sentence, the job isn't clear enough yet.

### 2. Identify the specialists

List the distinct capabilities needed. Each capability = one agent.

Keep it tight: **2-4 specialists per framework** is the sweet spot. More than that and the orchestrator spends more tokens coordinating than the specialists spend working.

### 3. Write the orchestrator

Start from `frameworks/entourage/chief-of-staff.md` as a template. The orchestrator's job is decomposition + delegation + assembly, never specialist work.

### 4. Write each specialist

Each specialist is an agent. Follow the agent pattern in `docs/ADDING-AGENTS.md`. Give each one:

- A clear single job
- An input/output contract
- A list of skills + tools it's allowed to use
- A confidence-scoring discipline (`rules/common/confidence-scoring.md`)

### 5. Write the README

Document:

- When to invoke this framework
- When NOT to invoke (use a single agent or skill instead)
- The architecture diagram (ASCII is fine)
- One example invocation

### 6. Register in CLAUDE.md

Add a one-line entry under the "Frameworks" section in your root CLAUDE.md.

---

## Cross-framework orchestration

Once you have multiple frameworks, your orchestrators can call each other's specialists.

Example: the Entourage's Chief of Staff can call the Revenue Growth Engineer's Account Researcher when a request requires deep account research.

The Chief of Staff doesn't care which framework an agent lives in. It just needs the agent's name and job description. This is how frameworks compose into a system (Level 4).

---

## Governance

Every agent in every framework should declare its governance mode (Observe / Suggest / Autonomous) and respect blast-radius limits. See `rules/common/blast-radius.md`.

Orchestrators operate in Suggest mode by default — they propose assemblies, you approve. Specialists can be Autonomous within their scope if you trust them, but start in Suggest and earn promotion.

---

## Testing

Run your framework on 3-5 real prompts before declaring it done. Catch:

- Does the orchestrator actually delegate, or does it try to do specialist work?
- Do specialists stay in their lane, or do they synthesize when asked to research?
- Is the assembled output one clean deliverable, or three stitched-together responses?

If any answer is wrong, tighten the agent files before shipping.

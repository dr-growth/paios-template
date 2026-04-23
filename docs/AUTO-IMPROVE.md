# Auto-Improve

**Pattern:** agents that improve themselves over time by scoring their own outputs and proposing targeted edits.

This document covers the concept. For the working implementation, see the **[agent-forge](https://github.com/dr-growth/agent-forge)** companion repo — specifically `agent-forge/self-improvement/autoimprove/`.

---

## The problem

You've built an agent. It works. Three months later it still works the same way — neither better nor worse. Your PAIOS isn't learning from its own outputs.

Manual improvement doesn't scale:

- You can't remember which prompts produced which quality
- You can't track which edits actually helped vs were neutral
- You burn attention comparing outputs side-by-side
- You regress when you "improve" without measurement

Auto-improve solves this.

---

## How it works

```
Real work  ─────►  Score output on N dimensions  ─────►  Identify weakest dimension
                                                                    │
                                                                    ▼
Propose targeted edit to agent file  ◄─────  Compare to prior best on test cases
                                                                    │
                                                                    ▼
Commit winners (score ↑)        |        Revert losers (score ↓)
```

Key properties:

1. **Git ratchet** — quality only goes up. Losing changes are reverted automatically.
2. **One dimension per iteration** — no "multiple changes made it better" confusion
3. **Scored on fixed test cases** — outputs are comparable across time
4. **Cheap** — a single iteration costs pennies ($0.10-0.20 in API fees typically)

---

## The 6 scoring dimensions

The canonical autoimprove scoring rubric evaluates each output against:

1. **Task completion** — did it do what was asked?
2. **Specificity** — concrete vs generic
3. **Evidence** — claims backed by sources / data
4. **Structure** — is the output organized as requested?
5. **Brevity** — no padding, no filler
6. **Voice** — consistent with the operator's tone

Score 1-5 per dimension. Total 30. Higher = better.

---

## What to auto-improve

Good candidates:

- **Agents** you invoke often (the feedback loop is worth the investment)
- **Skills** that produce structured outputs (easier to score)
- **Any agent that's currently scoring 60-75/100** — this is the sweet spot for autoimprove (below 60, the system is usually structurally wrong; above 85, marginal gains aren't worth the cost)

Poor candidates:

- **One-off agents** (no compounding benefit)
- **Agents that handle highly varied inputs** (test cases can't capture the range)
- **Low-scoring agents (<50)** — fix the architecture first, then auto-improve

---

## Getting started

The companion [agent-forge](https://github.com/dr-growth/agent-forge) repo ships a working Python implementation:

```bash
git clone https://github.com/dr-growth/agent-forge.git
cd agent-forge/self-improvement/autoimprove
pip install -r requirements.txt  # or use uv / poetry
export ANTHROPIC_API_KEY=sk-ant-...
python -m src.loop --skill my-agent --max-iterations 5
```

See `agent-forge/docs/self-improvement.md` for the full walkthrough.

---

## Cadence

Reasonable defaults:

- **Weekly auto-improve pass** on your top 3-5 most-used agents
- **Monthly** across the rest of your portfolio
- **After any major architectural change** — rerun on affected agents

Log every iteration in `knowledge/changelog.md` with the score delta and the specific edit that won/lost.

---

## Anti-patterns

- **Don't auto-improve without test cases.** You'll score noise and commit garbage.
- **Don't run it on broken agents.** Auto-improve assumes the structure is right and you're refining. For broken agents, use the **[os-audit](https://github.com/dr-growth/os-audit)** companion repo to diagnose first.
- **Don't change multiple dimensions per iteration.** If your score went up and you changed 3 things, you learned nothing.
- **Don't skip the changelog.** The compounding benefit of auto-improve is that you can look back in six months and see exactly what made each agent better.

---

## Related

- **[agent-forge](https://github.com/dr-growth/agent-forge)** — the working autoimprove implementation + the broader agent governance framework
- **[os-audit](https://github.com/dr-growth/os-audit)** — qualitative audit to find what needs fixing before you auto-improve

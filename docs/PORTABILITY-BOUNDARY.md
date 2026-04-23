# The Portability Boundary

**The rule:** every file in your PAIOS repo must pass one of two gates at commit time.

This is what lets your system travel across jobs, clients, and decades without becoming a liability.

---

## The two gates

### Personal-repo gate

Could you publish this in a consulting playbook without revealing anything proprietary about any employer or client?

- **Yes** → commit to your personal PAIOS repo
- **No** → extract the generic pattern, discard the data

### Work-repo gate

Does this contain company-specific data, configurations, or customizations that belong to that company?

- **Yes** → commit to a company-specific work repo (separate from your personal PAIOS)
- **No** → promote it to your personal PAIOS instead

---

## What NEVER belongs in your personal PAIOS

- Customer names, account lists, pipeline data
- CRM records (Salesforce, HubSpot)
- Meeting transcripts or internal meeting content
- Company-specific ICP criteria or signal lists
- Colleague PII or contact information
- Revenue, financial, or compensation data
- Product roadmap or internal strategy details
- API keys, tokens, credentials of any kind

---

## What ALWAYS belongs in your personal PAIOS

- **Patterns** that work across companies
- **Methodologies** you developed
- **Agents, skills, frameworks** that are tool-agnostic
- **Your own identity, values, preferences**
- **Generic examples** of real work (with all identifying data stripped)

---

## The "extract the pattern, discard the data" test

When something useful happens at work, ask:

- **Pattern:** "3-touch outbound sequence with signal-triggered timing" → goes in personal PAIOS
- **Data:** "Our Q2 campaign targeting Acme Corp" → stays in work repo

Same insight. Different ownership. Different durability.

---

## Skill / agent / framework classification

When building a new skill, agent, or framework, classify at creation time:

| Question | If YES | Lives in |
|---|---|---|
| Could I use this for a different company tomorrow? | Generic | Personal PAIOS |
| Does it hardcode company names, ICP, voice, brand? | Company-specific | Work repo |
| Is it a methodology I developed? | Personal IP | Personal PAIOS |
| Is it a configuration of someone else's tool for a specific company? | Company-specific | Work repo |

---

## Weekly hygiene

Every Friday (or on your cadence):

1. Review recent commits to your personal PAIOS for accidental company data
2. Review recent commits to work repos for generic patterns worth promoting
3. Promote any reusable pattern from work to personal (strip company specifics)
4. Log promotions in `knowledge/changelog.md`

---

## The "franchise test"

When you leave a company or end a client engagement:

- You delete the work repo clone (`rm -rf ~/wrk-os/{company}/`)
- Your personal PAIOS is untouched
- Every generic improvement you made during that engagement is already in your personal repo
- Nothing proprietary leaves with you
- Everything reusable already traveled with you

If you can't do this cleanly, your portability boundary is broken. Fix it before your next move, not during.

---

## Implementation

If you have a work repo, it should live outside your personal PAIOS directory entirely. Example layout:

```
~/pai-os/             ← your personal PAIOS (public-safe by default)
~/wrk-os/company-a/   ← work repo for company A
~/wrk-os/company-b/   ← work repo for company B (if you have multiple)
```

Each work repo is an independent git repo with its own remote. They are not nested inside your personal PAIOS.

Your personal PAIOS can read from work repos (via symlinks or explicit paths) for context. Work repos never write back into your personal PAIOS.

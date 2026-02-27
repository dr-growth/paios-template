# Confidence Scoring

## Tiers

Every claim about data, relationships, or external facts gets a confidence score:

| Tier | Range | Meaning | Usage |
|------|-------|---------|-------|
| HIGH | 0.80+ | Confirmed by multiple sources | Safe for external materials, customer-facing content |
| MEDIUM | 0.60-0.79 | Inferred from public data or single source | Use with hedging ("based on available data...") |
| LOW | <0.60 | Assumption or estimate | Flag for validation before acting on |

## Rules

1. Downstream systems cannot claim higher confidence than their inputs. If enrichment data is MEDIUM, the analysis built on it is at best MEDIUM.
2. Always state confidence when making factual claims about companies, people, market data, or competitive intelligence.
3. Prefer logging low-confidence assessments over omitting them. Tag clearly so you can confirm or correct.
4. When aggregating multiple sources, confidence can increase: two MEDIUM sources with aligned signals can become HIGH.
5. Time degrades confidence. Data older than 6 months drops one tier unless re-verified.

## In Practice

When presenting research, analysis, or recommendations:
- Lead with the confidence level
- Cite the source(s)
- Flag anything below 0.60 as needing validation
- Never present LOW confidence data as fact in external materials

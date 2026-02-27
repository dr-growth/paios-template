---
name: knowledge-graph
description: Build, query, and maintain the PAIOS knowledge graph
triggers:
  - Ingesting content map into graph
  - Querying relationships between entities
  - Graph maintenance (dedup, staleness, orphans)
---

# Knowledge Graph Operations

## Technology Stack
- **Graph DB:** Neo4j or FalkorDB (via Docker)
- **Framework:** Graphiti (temporal knowledge graph with episodic memory)
- **Query Language:** Cypher + Graphiti Python API

## Why Graphiti
- Episodes (time-stamped knowledge events)
- Entity resolution (automatic dedup across sources)
- Temporal edges (valid_from/valid_to timestamps)
- Semantic search (find by meaning, not exact match)
- Dynamic evolution (updates without losing history)

## Node Types
Person, Tool, Project, Framework, Decision, Organization, Skill, DataSource

## Edge Types
WORKS_ON, USES, IMPLEMENTS, RELATES_TO, EVOLVED_FROM, DUPLICATES, DEPENDS_ON, DECIDED, EMPLOYS, CUSTOMER_OF, TAGGED

## Domain Tags
- `domain:personal` — Your property forever, survives job changes
- `domain:work` — Company-specific, exportable on departure
- `domain:transferable` — Professional knowledge, portable across jobs

## Key Operations

### Ingest
Load content-map.json into graph as nodes and edges.

### Query Patterns
- "What projects use this tool?"
- "What relates to this project?"
- "What decisions were made about X?"
- "What changed since last week?"
- "What connects these two entities?"

### Maintenance
- **Deduplication:** Merge nodes representing the same entity
- **Staleness detection:** Flag nodes not updated in 90+ days
- **Orphan detection:** Find nodes with no edges

## Graph Health Metrics
- Node counts by type
- Edge counts by type
- Average degree (connections per node)
- Orphan count (nodes with 0 edges)
- Staleness ratio (% nodes not updated in 90 days)
- Domain distribution (work/personal/transferable split)

## Security
- Work-domain nodes exportable as standalone subgraph
- Personal-domain nodes stay local
- On job departure: sever work edges, export work subgraph, personal graph continues clean

## Changelog Entry Format
```
## [DATE] [Knowledge Graph] [OPERATION]
**Action:** [what was done]
**Source:** [data source]
**Nodes created/modified:** N
**Edges created/modified:** N
**Entities merged:** N
**Reversible:** Yes/No
```

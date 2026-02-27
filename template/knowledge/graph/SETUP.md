# Knowledge Graph Setup

This guide walks you through deploying a knowledge graph for PAIOS (Phase 2).

## Prerequisites

- Docker Desktop installed and running
- Python 3.10+ (for Graphiti)
- OpenAI API key (for embeddings) or alternative embedding provider

## Option A: FalkorDB (Recommended for Local)

FalkorDB is a lightweight graph database that runs in Docker.

### 1. Start FalkorDB

```bash
docker run -d \
  --name falkordb \
  -p 6379:6379 \
  -p 3000:3000 \
  falkordb/falkordb:latest
```

### 2. Access the UI

Open http://localhost:3000 in your browser.

### 3. Install Graphiti

```bash
pip install graphiti-core
```

### 4. Configure Environment

Create `.env` in the `knowledge/graph/` directory:

```
OPENAI_API_KEY=your-key-here
FALKORDB_HOST=localhost
FALKORDB_PORT=6379
NEO4J_URI=bolt://localhost:6379
```

## Option B: Neo4j

Neo4j is more feature-rich but heavier.

### 1. Start Neo4j

```bash
docker run -d \
  --name neo4j \
  -p 7474:7474 \
  -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/your-password \
  neo4j:latest
```

### 2. Access the UI

Open http://localhost:7474 in your browser.

### 3. Configure Environment

```
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=your-password
OPENAI_API_KEY=your-key-here
```

## Graphiti MCP Server (Optional)

For Claude Code to query the graph directly:

```bash
git clone https://github.com/getzep/graphiti.git
cd graphiti/mcp_server
docker compose up -d
```

This exposes tools like `search_nodes`, `search_memory_facts`, `add_memory`, `get_episodes` via MCP HTTP API.

## Ingesting Data

After setting up the graph, create an ingest script:

```python
from graphiti_core import Graphiti
import json

# Initialize
g = Graphiti(neo4j_uri, neo4j_user, neo4j_password)

# Load content map
with open('../content-map.json') as f:
    data = json.load(f)

# Ingest each project as an episode
for project in data['projects']:
    await g.add_episode(
        name=project['name'],
        body=json.dumps(project),
        group_id='paios'
    )
```

## Validation Queries

After ingestion, verify with:

```cypher
// Count nodes by type
MATCH (n) RETURN labels(n), count(n) ORDER BY count(n) DESC

// Find orphan nodes (no relationships)
MATCH (n) WHERE NOT (n)--() RETURN n.name, labels(n)

// Check domain distribution
MATCH (n) WHERE n.domain IS NOT NULL RETURN n.domain, count(n)
```

## Troubleshooting

**Docker not running:** `docker info` to verify. Start Docker Desktop if needed.

**Port conflicts:** Change the `-p` flags if 6379/3000/7474/7687 are in use.

**Memory issues:** Allocate at least 2GB to Docker for Neo4j.

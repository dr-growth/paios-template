#!/usr/bin/env bash
# Append observations to JSONL file
OBSERVATIONS_DIR="${HOME}/.claude/sessions"
OBSERVATIONS_FILE="${OBSERVATIONS_DIR}/observations.jsonl"

mkdir -p "$OBSERVATIONS_DIR"

while IFS= read -r line; do
  if [ -n "$line" ]; then
    TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
    echo "{\"timestamp\":\"${TIMESTAMP}\",\"data\":${line}}" >> "$OBSERVATIONS_FILE"
  fi
done

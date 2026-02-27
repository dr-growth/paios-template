#!/usr/bin/env bash
set -euo pipefail

# PAIOS Setup Script
# Creates your Personal AI Operating System from the template

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE_DIR="$SCRIPT_DIR/template"

echo ""
echo "==================================="
echo "  PAIOS — Personal AI Operating System"
echo "==================================="
echo ""

# Check template directory exists
if [ ! -d "$TEMPLATE_DIR" ]; then
  echo "Error: template/ directory not found at $TEMPLATE_DIR"
  echo "Make sure you're running this from the paios-template root."
  exit 1
fi

# Step 1: Install location
read -p "Where should PAIOS be installed? [~/paios]: " PAIOS_ROOT
PAIOS_ROOT="${PAIOS_ROOT:-$HOME/paios}"
PAIOS_ROOT="${PAIOS_ROOT/#\~/$HOME}"

if [ -d "$PAIOS_ROOT" ]; then
  echo ""
  echo "Directory $PAIOS_ROOT already exists."
  read -p "Overwrite? This will replace existing files. [y/N]: " OVERWRITE
  if [[ ! "$OVERWRITE" =~ ^[Yy]$ ]]; then
    echo "Aborted."
    exit 0
  fi
fi

# Step 2: Owner name
echo ""
read -p "Your name (used in CLAUDE.md): " OWNER_NAME
if [ -z "$OWNER_NAME" ]; then
  echo "Error: Name is required."
  exit 1
fi

# Step 3: Role and company (optional)
echo ""
read -p "Your role (e.g., 'Senior Engineer', optional): " OWNER_ROLE
read -p "Your company (optional): " OWNER_COMPANY

# Step 4: Project directories
echo ""
echo "Which directories contain your existing projects?"
echo "Enter paths separated by spaces, or press Enter to skip."
echo "Example: ~/projects ~/work ~/code"
read -p "Project directories: " PROJECT_DIRS_INPUT

# Convert to array
PROJECT_DIRS=""
if [ -n "$PROJECT_DIRS_INPUT" ]; then
  for dir in $PROJECT_DIRS_INPUT; do
    expanded="${dir/#\~/$HOME}"
    if [ -d "$expanded" ]; then
      PROJECT_DIRS="$PROJECT_DIRS $expanded"
    else
      echo "Warning: $dir does not exist, skipping."
    fi
  done
fi

# Step 5: Create directory structure
echo ""
echo "Creating PAIOS at $PAIOS_ROOT..."

mkdir -p "$PAIOS_ROOT"

# Copy entire template directory
cp -R "$TEMPLATE_DIR"/* "$PAIOS_ROOT"/
cp "$TEMPLATE_DIR"/.gitignore "$PAIOS_ROOT"/ 2>/dev/null || true

# Step 6: Replace placeholder tokens
echo "Personalizing files..."

# Build sed-safe strings
SAFE_NAME=$(echo "$OWNER_NAME" | sed 's/[&/\]/\\&/g')
SAFE_ROLE=$(echo "$OWNER_ROLE" | sed 's/[&/\]/\\&/g')
SAFE_COMPANY=$(echo "$OWNER_COMPANY" | sed 's/[&/\]/\\&/g')
SAFE_ROOT=$(echo "$PAIOS_ROOT" | sed 's/[&/\]/\\&/g')

# Build project dirs string for CLAUDE.md
if [ -n "$PROJECT_DIRS" ]; then
  DIRS_DISPLAY=$(echo "$PROJECT_DIRS" | xargs -n1 | sort | tr '\n' ', ' | sed 's/,$//')
else
  DIRS_DISPLAY="(none configured yet)"
fi
SAFE_DIRS=$(echo "$DIRS_DISPLAY" | sed 's/[&/\]/\\&/g')

# Find all text files and replace tokens
find "$PAIOS_ROOT" -type f \( -name "*.md" -o -name "*.json" -o -name "*.js" -o -name "*.sh" -o -name "*.example" \) | while read -r file; do
  if [[ "$(uname)" == "Darwin" ]]; then
    sed -i '' \
      -e "s|\[OWNER_NAME\]|$SAFE_NAME|g" \
      -e "s|\[YOUR_ROLE\]|$SAFE_ROLE|g" \
      -e "s|\[YOUR_COMPANY\]|$SAFE_COMPANY|g" \
      -e "s|\[PAIOS_ROOT\]|$SAFE_ROOT|g" \
      -e "s|\[YOUR_PROJECT_DIRS\]|$SAFE_DIRS|g" \
      -e "s|__PAIOS_ROOT__|$SAFE_ROOT|g" \
      "$file"
  else
    sed -i \
      -e "s|\[OWNER_NAME\]|$SAFE_NAME|g" \
      -e "s|\[YOUR_ROLE\]|$SAFE_ROLE|g" \
      -e "s|\[YOUR_COMPANY\]|$SAFE_COMPANY|g" \
      -e "s|\[PAIOS_ROOT\]|$SAFE_ROOT|g" \
      -e "s|\[YOUR_PROJECT_DIRS\]|$SAFE_DIRS|g" \
      -e "s|__PAIOS_ROOT__|$SAFE_ROOT|g" \
      "$file"
  fi
done

# Step 7: Initialize git repo
echo "Initializing git repository..."
cd "$PAIOS_ROOT"
git init -q
git add -A
git commit -q -m "Initialize PAIOS for $OWNER_NAME"

# Step 8: Set PAIOS_ROOT environment variable hint
echo ""
echo "==================================="
echo "  PAIOS installed successfully!"
echo "==================================="
echo ""
echo "Location: $PAIOS_ROOT"
echo ""
echo "Directory structure:"
find "$PAIOS_ROOT" -maxdepth 2 -type d | head -30 | sed "s|$PAIOS_ROOT|.|g" | sort
echo "  ..."
echo ""
echo "Next steps:"
echo ""
echo "  1. Add PAIOS_ROOT to your shell profile:"
echo "     echo 'export PAIOS_ROOT=\"$PAIOS_ROOT\"' >> ~/.zshrc"
echo ""
echo "  2. Open in Claude Code:"
if [ -n "$PROJECT_DIRS" ]; then
  ADD_DIRS=$(echo "$PROJECT_DIRS" | xargs -n1 | sed 's/^/--add-dir /' | tr '\n' ' ')
  echo "     cd $PAIOS_ROOT && claude $ADD_DIRS"
else
  echo "     cd $PAIOS_ROOT && claude"
fi
echo ""
echo "  3. Tell Claude to start Phase 0:"
echo "     'Read PLAN.md and start Phase 0, Step 0.1'"
echo ""

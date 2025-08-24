#!/bin/bash
set -e

# Load env vars
if [ -f .env.deploy ]; then
  export $(grep -v '^#' .env.deploy | xargs)
else
  echo "Missing .env.deploy file"
  exit 1
fi

# Auto-detect repo name from folder name if not set
if [ -z "$GITHUB_REPO" ]; then
  REPO_NAME=$(basename "$(pwd)")
else
  REPO_NAME=$GITHUB_REPO
fi

REPO_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"

echo "➡️  Checking GitHub repo: $REPO_NAME"

# Ensure git initialized
git init
git branch -M main

# Check if repo exists, else create
if ! gh repo view "$GITHUB_USER/$REPO_NAME" > /dev/null 2>&1; then
  echo "📦 Repo not found. Creating new repo..."
  gh repo create "$GITHUB_USER/$repo" --public --source=. --remote=origin --push || true
  git remote set-url origin https://github.com/$GITHUB_USER/$repo.git
  git push -u origin main
else
  echo "📦 Repo exists. Pushing latest changes..."
  git remote add origin "$REPO_URL" 2>/dev/null || true
  git add .
  git commit -m "chore: update portfolio $(date)" || true
  git push -u origin main
fi

echo "🚀 Deploying to Vercel..."

vercel --token $VERCEL_TOKEN --prod --confirm --yes

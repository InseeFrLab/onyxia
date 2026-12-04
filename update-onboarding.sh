#!/bin/bash
set -euo pipefail

# Resolve the repository from the script so it also works from subdirectories and worktrees.
cd "$(dirname "${BASH_SOURCE[0]}")"
cd "$(git rev-parse --show-toplevel)"

ONBOARDING_SUBMODULE="onboarding"

git submodule update --init --recursive -- "$ONBOARDING_SUBMODULE"
git -C "$ONBOARDING_SUBMODULE" fetch --tags

# onyxia-backend publishes all components from the same semantic version tag.
latestTag=$(git -C "$ONBOARDING_SUBMODULE" tag --sort=-v:refname |
  { grep -E '^v?[0-9]+\.[0-9]+\.[0-9]+(-rc\.[0-9]+)?$' || true; } |
  sed -n '1p')

if [[ -z "$latestTag" ]]; then
  echo "Error: No onboarding release tag found" >&2
  exit 1
fi

currentCommit=$(git -C "$ONBOARDING_SUBMODULE" rev-parse HEAD)
latestCommit=$(git -C "$ONBOARDING_SUBMODULE" rev-parse "$latestTag^{commit}")
currentTag=$(git -C "$ONBOARDING_SUBMODULE" describe --tags --exact-match HEAD 2>/dev/null || echo "$currentCommit")

if [[ "$latestCommit" == "$currentCommit" ]]; then
  echo "Onyxia Onboarding is already pinned to the latest version: $latestTag"
  exit 0
fi

git -C "$ONBOARDING_SUBMODULE" checkout --detach "$latestTag"

# Commit only the pin, leaving any other staged changes untouched.
git add -- "$ONBOARDING_SUBMODULE"
git commit --only -m "Bump onyxia-onboarding pin to $latestTag (previously pinned to $currentTag)" -- "$ONBOARDING_SUBMODULE"

echo "Done. Don't forget to push the changes to the remote repository. 👋"

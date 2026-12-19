#!/usr/bin/env bash
# Install Ubuntu packages on a GitHub-hosted runner when their command is missing.
#
# Usage: apt-install.sh <command-to-check> <package> [package ...]
#
# Uses the runner's package lists first; refreshes them from the Ubuntu archive only (apt-sources.py disables
# unavailable third-party repositories, signatures stay verified) and retries transient mirror errors (ci-retry.py).
set -euo pipefail
here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
command_name=$1
shift
if command -v "$command_name" >/dev/null; then
  exit 0
fi
sudo rm -f /var/lib/man-db/auto-update
if sudo apt-get install -y --no-install-recommends "$@" >/dev/null 2>&1; then
  exit 0
fi
sudo python3 "$here/apt-sources.py"
python3 "$here/ci-retry.py" --attempts 3 --delay 10 -- sudo apt-get update
python3 "$here/ci-retry.py" --attempts 3 --delay 10 -- sudo apt-get install -y --no-install-recommends "$@"

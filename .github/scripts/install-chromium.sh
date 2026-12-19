#!/usr/bin/env bash
# Install Playwright's Chromium and its system libraries on a GitHub-hosted Ubuntu runner.
#
# Usage: install-chromium.sh [extra `playwright install` arguments, e.g. --only-shell]
#
# - System libraries come from the Ubuntu archive only: third-party repositories on the runner image are disabled
#   first (apt-sources.py), so an unavailable repository Chromium does not need cannot fail the install. apt still
#   verifies every signature.
# - Library and browser downloads are retried with exponential backoff, but only on transient download or mirror
#   errors (ci-retry.py); a final transient failure is annotated "Infrastructure failure" for the merge queue.
# - The browser download is skipped when the restored Playwright cache (~/.cache/ms-playwright) already holds this
#   version; Playwright checks that itself.
set -euo pipefail
here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)

sudo python3 "$here/apt-sources.py"
# Skip the man-db index rebuild, the slowest part of a package install on the runner.
sudo rm -f /var/lib/man-db/auto-update
python3 "$here/ci-retry.py" --attempts 3 --delay 10 -- npx playwright install-deps chromium
python3 "$here/ci-retry.py" --attempts 3 --delay 10 -- npx playwright install "$@" chromium

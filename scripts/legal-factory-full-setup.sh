#!/usr/bin/env bash
# The serialized lane must run full setup unless an explicit preflight says
# there is no work, or the successful lease-only sweep says it drained work.
# A skipped step has no output; never interpret that as a completed sweep.
set -euo pipefail

required=1
if [[ "${EVENT:-}" == push || "${MODE:-}" == serialized ]] && [[ "${PENDING:-}" == 0 ]]; then
    required=0
elif [[ "${LEASE_OUTCOME:-}" == success && "${LEASE_REQUIRED:-}" == 0 ]]; then
    required=0
fi
printf 'Serialized full setup required: %s\n' "$required"
printf 'required=%s\n' "$required" >> "$GITHUB_OUTPUT"

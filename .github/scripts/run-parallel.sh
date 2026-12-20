#!/usr/bin/env bash
# Run independent CI commands side by side and fail if any of them fails.
#
# Usage: run-parallel.sh 'Name::command' ['Name::command' ...]
#
# Each command runs in its own bash with its output captured, so outputs never interleave. When all have ended,
# each output is printed in a collapsible log group in the order given, with its result and duration, and every
# failure is annotated. Use only for commands that share no port, database or output file.
set -uo pipefail

if [ "$#" -eq 0 ]; then
  echo "usage: $0 'Name::command' ..." >&2
  exit 2
fi

here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
names=()
pids=()
for spec in "$@"; do
  i=${#names[@]}
  names+=("${spec%%::*}")
  command=${spec#*::}
  (
    start=$SECONDS
    python3 "$here/ci-resource.py" run "${names[$i]}" -- bash -c "$command" >"$dir/$i.log" 2>&1
    echo "$? $((SECONDS - start))" >"$dir/$i.result"
  ) &
  pids+=("$!")
done

failed=0
for i in "${!pids[@]}"; do
  wait "${pids[$i]}"
  code=1 seconds=?
  read -r code seconds 2>/dev/null <"$dir/$i.result" || echo "${names[$i]} ended without a result" >>"$dir/$i.log"
  [[ "$code" =~ ^[0-9]+$ ]] || code=1
  if [ "$code" -eq 0 ]; then outcome=ok; else outcome="failed (exit $code)"; fi
  echo "::group::${names[$i]}: $outcome in ${seconds}s"
  cat "$dir/$i.log"
  echo "::endgroup::"
  if [ "$code" -ne 0 ]; then
    echo "::error::${names[$i]} failed (exit $code); expand its log group above"
    failed=1
  fi
done
exit "$failed"

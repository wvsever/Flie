"""Change-aware routing of the LR7 legal quality pipeline (ADR 0060 amendment of 13 December 2026).

Classifies a verified pull request, main push or exact integration-group dispatch. Unknown paths, manual full runs,
other events and any failure select everything. Routing can only skip work whose inputs did not change:

- factory (scripts, workflows, review contracts and policies, schemas): compatibility tests, the full pipeline and its
  determinism repeats, because the code that produces the outputs changed;
- sources (archive, passage index, source registry, regulatory register): the full pipeline, because evidence
  verdicts of unchanged records can change;
- corrections (modified propositions), research (added propositions), results (review results and assessments): the
  full pipeline once; the code did not change, so the compatibility tests and determinism repeats it already passed
  on main are not repeated;
- documentation only (Markdown under docs/legal-knowledge/review/): nothing; no pipeline input changed.

Writes kinds=<comma list>, tests, repeat and reconcile (true/false) to $GITHUB_OUTPUT."""
import json
import os
import re
import subprocess
import sys

PROPOSITION = re.compile(r"docs/legal-knowledge/propositions/lk-[0-9a-f]{8}-[0-9a-f]{4}-"
                         r"4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.json")
RUN_RECORD = re.compile(r"docs/legal-knowledge/review/runs/[A-Za-z0-9_-]+\.jsonl")
TEMPORAL_RECORD = re.compile(r"docs/legal-knowledge/review/temporal-attestations/ta-[0-9a-f]{64}\.json")
RECONCILIATION_RECORD = re.compile(r"docs/legal-knowledge/review/history-reconciliations/hr-[0-9a-f]{64}\.json")
ACQUISITION_MANIFEST = re.compile(
    r"docs/legal-acquisition-(?:(?:retry-)?[0-9]{4}-[0-9]{2}-[0-9]{2}|"
    r"reviewed-[0-9]{4}-[0-9]{2}-[0-9]{2}(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?)\.json"
)
SHA = re.compile(r"[0-9a-f]{40}")
FACTORY = ("scripts/", ".github/", "docs/legal-knowledge/review/policy/", "docs/legal-knowledge/review/quality")
SOURCES = ("legal-sources/", "docs/legal-knowledge/generated/", "docs/regulations")
RESULTS = ("docs/legal-knowledge/review/results/", "docs/legal-knowledge/review/assessments/")
EVERYTHING = {"kinds": ["all"], "tests": True, "repeat": True, "reconcile": True}


def kind_of(status, path):
    if PROPOSITION.fullmatch(path):
        return "research" if status == "A" else "corrections"
    # A schema or policy under a data directory is still a contract change.
    if path.startswith(FACTORY) or path.endswith(".schema.json"):
        return "factory"
    if path.startswith(RESULTS) or RUN_RECORD.fullmatch(path) or (status == "A" and (TEMPORAL_RECORD.fullmatch(path) or RECONCILIATION_RECORD.fullmatch(path))):
        return "results"
    if path.startswith(SOURCES) or ACQUISITION_MANIFEST.fullmatch(path) or path == "docs/texts-to-download.md":
        return "sources"
    if path.startswith("docs/legal-knowledge/review/") and path.endswith(".md"):
        return "documentation"
    if path.startswith("docs/legal-knowledge/review/") and path.endswith(".json"):
        return "factory"  # cohorts, registries and other inputs of the LR7 scripts
    return "unknown"


def decide(changes):
    """changes: [(status, path)]. Returns the routing dict."""
    if not changes:
        return dict(EVERYTHING)
    kinds = sorted({kind_of(s, p) for s, p in changes})
    if "unknown" in kinds or "factory" in kinds:
        return {"kinds": kinds, "tests": True, "repeat": True, "reconcile": True}
    if kinds == ["documentation"]:
        return {"kinds": kinds, "tests": False, "repeat": False, "reconcile": False}
    return {"kinds": kinds, "tests": False, "repeat": False, "reconcile": True}


def git(*args):
    return subprocess.check_output(["git", *args])


def verified_diff(base, head):
    if (not SHA.fullmatch(base) or not SHA.fullmatch(head)
            or git("rev-parse", "HEAD").decode().strip() != head):
        raise ValueError("unverified comparison")
    raw = git("diff", "--raw", "--no-renames", "-z", base, head)
    rows = raw.split(b"\0")
    if rows[-1] != b"" or (len(rows) - 1) % 2:
        raise ValueError("malformed diff")
    changes = []
    for i in range(0, len(rows) - 1, 2):
        fields = rows[i].split()
        if (len(fields) != 5 or fields[0] not in (b":100644", b":000000")
                or fields[1] not in (b"100644", b"000000")
                or fields[4] not in (b"A", b"D", b"M")):
            raise ValueError("unsupported diff entry")
        changes.append((fields[4].decode(), rows[i + 1].decode("utf-8")))
    return changes


def pr_changes(event):
    pr = event["pull_request"]
    base, head = pr["base"]["sha"], pr["head"]["sha"]
    # Verify both parents against the event, never a capped API path list.
    parents = git("show", "-s", "--format=%P", "HEAD").decode().split()
    if parents != [base, head] or not SHA.fullmatch(head):
        raise ValueError("HEAD is not the pull request's merge commit")
    return verified_diff(base, git("rev-parse", "HEAD").decode().strip())


def push_changes(event):
    base, head = event["before"], event["after"]
    if event.get("forced") or base == "0" * 40 or not SHA.fullmatch(base) or not SHA.fullmatch(head):
        raise ValueError("forced or unverifiable push")
    # With a shallow checkout this succeeds for the normal single integration
    # commit. A missing ancestor or larger range falls back to comprehensive CI.
    git("merge-base", "--is-ancestor", base, head)
    return verified_diff(base, head)


def dispatch_group_changes(env):
    head = env.get("GITHUB_SHA", "")
    if (env.get("LR7_FULL", "").lower() == "true"
            or not env.get("GITHUB_REF", "").startswith("refs/heads/merge-queue/group/")
            or not SHA.fullmatch(head)):
        raise ValueError("not a reduced integration-group dispatch")
    parents = git("show", "-s", "--format=%P", head).decode().split()
    if len(parents) < 3 or not all(SHA.fullmatch(p) for p in parents):
        raise ValueError("unverified integration group parents")
    # The first parent is the exact current main for the custom queue group.
    # A moving base, missing ref or fetch failure requires full validation.
    git("fetch", "--no-tags", "--depth=1", "origin", "refs/heads/main:refs/remotes/origin/main")
    base = git("rev-parse", "refs/remotes/origin/main").decode().strip()
    if parents[0] != base:
        raise ValueError("integration base changed")
    return verified_diff(base, head)


def route_event(event_name, event, env):
    if event_name == "pull_request":
        return decide(pr_changes(event))
    if event_name == "push" and env.get("GITHUB_REF") == "refs/heads/main":
        routing = decide(push_changes(event))
        # Keep a main snapshot for documentation-only pushes as before.
        return routing if routing["reconcile"] else dict(EVERYTHING)
    if event_name == "workflow_dispatch":
        return decide(dispatch_group_changes(env))
    return dict(EVERYTHING)


def main():
    routing = dict(EVERYTHING)
    event_name = os.environ.get("GITHUB_EVENT_NAME")
    try:
        event = {}
        if event_name in ("pull_request", "push"):
            with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as file:
                event = json.load(file)
        routing = route_event(event_name, event, os.environ)
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as error:
        print(f"Change detection unavailable; running everything: {error}", file=sys.stderr)
    print(json.dumps(routing))
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as out:
        out.write(f"kinds={','.join(routing['kinds'])}\n")
        for key in ("tests", "repeat", "reconcile"):
            out.write(f"{key}={'true' if routing[key] else 'false'}\n")


if __name__ == "__main__":
    main()

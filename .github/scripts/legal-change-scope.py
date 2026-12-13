"""Change-aware routing of the LR7 legal quality pipeline (ADR 0060 amendment of 13 December 2026).

Classifies a pull request's changes and decides which parts of the pipeline its result can depend on. Unknown paths,
non-pull-request events and any failure select everything, so routing can only skip work whose inputs did not change:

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

PROPOSITION = re.compile(r"docs/legal-knowledge/propositions/lk-[0-9a-f-]{36}\.json")
FACTORY = ("scripts/", ".github/", "docs/legal-knowledge/review/policy/", "docs/legal-knowledge/review/quality")
SOURCES = ("legal-sources/", "docs/legal-knowledge/generated/", "docs/regulations")
RESULTS = ("docs/legal-knowledge/review/results/", "docs/legal-knowledge/review/assessments/")
EVERYTHING = {"kinds": ["all"], "tests": True, "repeat": True, "reconcile": True}


def kind_of(status, path):
    if PROPOSITION.fullmatch(path):
        return "research" if status == "A" else "corrections"
    if path.startswith(RESULTS):
        return "results"
    if path.startswith(SOURCES):
        return "sources"
    if path.startswith(FACTORY) or path.endswith(".schema.json"):
        return "factory"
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


def pr_changes(event):
    pr = event["pull_request"]
    base, head = pr["base"]["sha"], pr["head"]["sha"]
    # The checkout is the synthetic merge commit: compare its tree with the base, as ci-scope.py does.
    parents = subprocess.check_output(["git", "show", "-s", "--format=%P", "HEAD"]).decode().split()
    if parents != [base, head]:
        raise ValueError("HEAD is not the pull request's merge commit")
    raw = subprocess.check_output(["git", "diff", "--name-status", "--no-renames", "-z", base, "HEAD"]).decode()
    parts = raw.split("\0")
    return [(parts[i][:1], parts[i + 1]) for i in range(0, len(parts) - 1, 2)]


def main():
    routing = dict(EVERYTHING)
    if os.environ.get("GITHUB_EVENT_NAME") == "pull_request":
        try:
            with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as file:
                routing = decide(pr_changes(json.load(file)))
        except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as error:
            print(f"Change detection unavailable; running everything: {error}", file=sys.stderr)
    print(json.dumps(routing))
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as out:
        out.write(f"kinds={','.join(routing['kinds'])}\n")
        for key in ("tests", "repeat", "reconcile"):
            out.write(f"{key}={'true' if routing[key] else 'false'}\n")


if __name__ == "__main__":
    main()

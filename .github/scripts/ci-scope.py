"""Conservative change routing for CI. Unknown inputs require full CI.

- pull_request: the synthetic merge commit's tree against its verified PR base parent.
- push to main: the pushed range, unless it was forced or cannot be verified.
- workflow_dispatch on a branch other than main (the Legal Factory and the merge queue start CI this way on
  publication and queued branches, ADR 0060): the branch head against its merge base with current main, the same
  comparison a pull request shows. A dispatch on main, a dispatch with the `full` input, a head that is not the
  dispatched commit, or a branch whose merge base with main cannot be found runs full CI.
- merge_group and anything else: full CI.
"""
import json
import os
import re
import subprocess
import sys

ROOT_MARKDOWN = re.compile(r"[A-Za-z0-9_.-]+\.md")
DOC_MARKDOWN = re.compile(r"docs/(?:[A-Za-z0-9_.-]+/)*[A-Za-z0-9_.-]+\.md")
PROPOSITION = re.compile(
    r"docs/legal-knowledge/propositions/lk-[0-9a-f]{8}-[0-9a-f]{4}-"
    r"4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.json"
)
# These are authored factory records, not application code. Schema and
# evidence validation still run in legal mode.
LEGAL_RECORD = re.compile(
    r"docs/legal-knowledge/review/(?:"
    r"lr7-c-acceptance-[0-9]{4}-[0-9]{2}-[0-9]{2}(?:-[0-9]{4}z)?\.json|"
    r"results/[A-Za-z0-9_.-]+\.json|"
    r"assessments/qa-[0-9a-f]{64}\.json|"
    r"runs/[A-Za-z0-9_.-]+\.jsonl|"
    r"policy/review-policy-[0-9]+\.[0-9]+\.[0-9]+\.json|"
    r"trials/[0-9]{4}-[0-9]{2}-[0-9]{2}/(?:results/[A-Za-z0-9_.-]+\.json|runs\.jsonl)"
    r")"
)
ACQUISITION_MANIFEST = re.compile(r"docs/legal-acquisition-(?:retry-)?[0-9]{4}-[0-9]{2}-[0-9]{2}\.json")
LEGAL_DOCS = {"docs/legal-sources.md", "docs/regulations.md", "docs/regulations-details.md"}


def classify(paths):
    if not paths:
        return "full"
    mode = "markdown"
    for path in paths:
        if path == "docs/demo-guide.md":
            return "full"
        if PROPOSITION.fullmatch(path) or LEGAL_RECORD.fullmatch(path) or ACQUISITION_MANIFEST.fullmatch(path):
            mode = "legal"
        elif not (ROOT_MARKDOWN.fullmatch(path) or DOC_MARKDOWN.fullmatch(path)):
            return "full"
        elif path in LEGAL_DOCS or path.startswith("docs/legal-knowledge/"):
            mode = "legal"
    return mode


def git(*args):
    return subprocess.check_output(["git", *args])


def pr_mode(event, changed=None):
    pr = event["pull_request"]
    base, head = pr["base"]["sha"], pr["head"]["sha"]
    # Checkout uses the synthetic PR merge commit. Verify both parents before
    # comparing the actual tree that CI tests, not a truncated API file list.
    parents = git("show", "-s", "--format=%P", "HEAD").decode().split()
    if len(parents) != 2 or parents[1] != head:
        print("PR merge head or parent count does not match the event; full CI required", file=sys.stderr)
        return "full"
    actual_base = parents[0]
    if actual_base != base:
        # GitHub can regenerate the synthetic merge after the event was queued (PR #428).
        # Only accept a forward move on main, verified against the fetched main ref.
        # Never route a different PR head, divergent base or unverifiable history as reduced CI.
        if pr["base"].get("ref") != "main" or not all(
            re.fullmatch(r"[0-9a-f]{40}", sha) for sha in (base, head, actual_base)
        ):
            print("PR base mismatch cannot be verified; full CI required", file=sys.stderr)
            return "full"
        try:
            git("merge-base", "--is-ancestor", base, actual_base)
            git("merge-base", "--is-ancestor", actual_base, "origin/main")
        except subprocess.SubprocessError:
            print("PR merge base is not a verified forward move on main; full CI required", file=sys.stderr)
            return "full"
        print(f"PR merge base advanced from {base[:12]} to {actual_base[:12]}; classifying tested tree",
              file=sys.stderr)
    return diff_mode(actual_base, changed)


def push_mode(event, changed=None):
    base, head = event["before"], event["after"]
    # New branches, forced updates and unverifiable commit ranges fail closed.
    if event.get("forced") or not re.fullmatch(r"[0-9a-f]{40}", base):
        return "full"
    if base == "0" * 40 or git("rev-parse", "HEAD").decode().strip() != head:
        return "full"
    git("merge-base", "--is-ancestor", base, head)
    return diff_mode(base, changed)


def dispatch_mode(env, changed=None):
    ref, sha = env.get("GITHUB_REF", ""), env.get("GITHUB_SHA", "")
    if env.get("CI_FULL", "").lower() == "true" or not ref.startswith("refs/heads/") or ref == "refs/heads/main":
        return "full"
    if not re.fullmatch(r"[0-9a-f]{40}", sha) or git("rev-parse", "HEAD").decode().strip() != sha:
        return "full"
    main = git("rev-parse", "--verify", "origin/main^{commit}").decode().strip()
    base = git("merge-base", main, "HEAD").decode().strip()
    if not re.fullmatch(r"[0-9a-f]{40}", base):
        return "full"
    if base != main:
        print(f"Branch is behind main; classifying its own changes since merge base {base[:12]}", file=sys.stderr)
    return diff_mode(base, changed)


def diff_mode(base, changed=None):
    raw = git("diff", "--raw", "-z", "--no-renames", base, "HEAD")
    records = raw.split(b"\0")
    if records[-1] != b"" or (len(records) - 1) % 2:
        return "full"
    paths = []
    existing = []
    for i in range(0, len(records) - 1, 2):
        fields = records[i].split()
        # Symlinks, submodules, executable or other unusual modes require full CI.
        if len(fields) != 5 or fields[0] not in (b":100644", b":000000"):
            return "full"
        if fields[1] not in (b"100644", b"000000"):
            return "full"
        if fields[4] not in (b"A", b"D", b"M"):
            return "full"
        path = records[i + 1].decode("utf-8")
        paths.append(path)
        if fields[4] != b"D":
            existing.append(path)
    mode = classify(paths)
    if changed is not None and mode == "legal":
        changed.extend(existing)
    return mode


def format_manifest(mode, changed):
    # Bound job output and environment size. If the exact legal path list is
    # too large, require repository-wide formatting without escalating unrelated
    # application tests. The scope was already proven against the tested tree.
    manifest = json.dumps(changed, ensure_ascii=True, separators=(",", ":"))
    if mode == "legal":
        return mode, manifest if len(manifest) <= 24000 else "ALL"
    return mode, "[]"


def main():
    mode = "full"
    changed = []
    event_name = os.environ.get("GITHUB_EVENT_NAME")
    if event_name in ("pull_request", "push", "workflow_dispatch"):
        try:
            if event_name == "workflow_dispatch":
                mode = dispatch_mode(os.environ, changed)
            else:
                with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as file:
                    event = json.load(file)
                mode = pr_mode(event, changed) if event_name == "pull_request" else push_mode(event, changed)
        except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as exc:
            print(f"Change detection unavailable; full CI required: {exc}", file=sys.stderr)
    mode, manifest = format_manifest(mode, changed)
    head = git("rev-parse", "HEAD").decode().strip() if mode == "legal" else ""
    if mode == "legal" and not re.fullmatch(r"[0-9a-f]{40}", head):
        mode, manifest, head = "full", "[]", ""
    print(f"CI mode: {mode}")
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        output.write(f"mode={mode}\nformat_paths={manifest}\nformat_head={head}\n")


if __name__ == "__main__":
    main()

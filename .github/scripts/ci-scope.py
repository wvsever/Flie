"""Conservative PR change routing. Unknown inputs always require full CI."""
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
LEGAL_DOCS = {"docs/legal-sources.md", "docs/regulations.md", "docs/regulations-details.md"}


def classify(paths):
    if not paths:
        return "full"
    mode = "markdown"
    for path in paths:
        if path == "docs/demo-guide.md":
            return "full"
        if PROPOSITION.fullmatch(path):
            mode = "legal"
        elif not (ROOT_MARKDOWN.fullmatch(path) or DOC_MARKDOWN.fullmatch(path)):
            return "full"
        elif path in LEGAL_DOCS or path.startswith("docs/legal-knowledge/"):
            mode = "legal"
    return mode


def git(*args):
    return subprocess.check_output(["git", *args])


def pr_mode(event):
    pr = event["pull_request"]
    base, head = pr["base"]["sha"], pr["head"]["sha"]
    # Checkout uses the synthetic PR merge commit. Verify both parents before
    # comparing the actual tree that CI tests, not a truncated API file list.
    parents = git("show", "-s", "--format=%P", "HEAD").decode().split()
    if parents != [base, head]:
        return "full"
    raw = git("diff", "--raw", "-z", "--no-renames", base, "HEAD")
    records = raw.split(b"\0")
    if records[-1] != b"" or (len(records) - 1) % 2:
        return "full"
    paths = []
    for i in range(0, len(records) - 1, 2):
        fields = records[i].split()
        # Symlinks, submodules, executable or other unusual modes require full CI.
        if len(fields) != 5 or fields[0] not in (b":100644", b":000000"):
            return "full"
        if fields[1] not in (b"100644", b"000000"):
            return "full"
        if fields[4] not in (b"A", b"D", b"M"):
            return "full"
        paths.append(records[i + 1].decode("utf-8"))
    return classify(paths)


def main():
    mode = "full"
    if os.environ.get("GITHUB_EVENT_NAME") == "pull_request":
        try:
            with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as file:
                mode = pr_mode(json.load(file))
        except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as exc:
            print(f"Change detection unavailable; full CI required: {exc}", file=sys.stderr)
    print(f"CI mode: {mode}")
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        output.write(f"mode={mode}\n")


if __name__ == "__main__":
    main()

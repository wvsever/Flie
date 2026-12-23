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
    r"history-reconciliations/hr-[0-9a-f]{64}\.json|"
    r"temporal-attestations/ta-[0-9a-f]{64}\.json|"
    r"history-reconciliations/hr-[0-9a-f]{64}\.json|"
    r"evidence-repairs/er-[0-9a-f]{64}\.json|"
    r"runs/[A-Za-z0-9_.-]+\.jsonl|"
    r"policy/review-policy-[0-9]+\.[0-9]+\.[0-9]+\.json|"
    r"trials/[0-9]{4}-[0-9]{2}-[0-9]{2}/(?:results/[A-Za-z0-9_.-]+\.json|runs\.jsonl)"
    r")"
)
# Review manifests are inert, hash-bound acquisition data; the importer still
# independently validates them before any archive write. Restrict the optional
# descriptive suffix to reviewed manifests, never arbitrary config or schemas.
ACQUISITION_MANIFEST = re.compile(
    r"docs/legal-acquisition-(?:(?:retry-)?[0-9]{4}-[0-9]{2}-[0-9]{2}|"
    r"reviewed-[0-9]{4}-[0-9]{2}-[0-9]{2}(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?)\.json"
)
# Explicitly inspected candidate manifests with nonstandard descriptive names.
# Do not generalize to arbitrary dated configuration or schema JSON.
ACQUISITION_MANIFEST_EXACT = {"docs/legal-acquisition-2026-12-17-child-labour-amendment.json"}
LEGAL_DOCS = {"docs/legal-sources.md", "docs/regulations.md", "docs/regulations-details.md"}


def classify(paths):
    if not paths:
        return "full"
    mode = "markdown"
    for path in paths:
        if path == "docs/demo-guide.md":
            return "full"
        if (PROPOSITION.fullmatch(path) or LEGAL_RECORD.fullmatch(path) or ACQUISITION_MANIFEST.fullmatch(path)
                or path in ACQUISITION_MANIFEST_EXACT):
            mode = "legal"
        elif not (ROOT_MARKDOWN.fullmatch(path) or DOC_MARKDOWN.fullmatch(path)):
            return "full"
        elif path in LEGAL_DOCS or path.startswith("docs/legal-knowledge/"):
            mode = "legal"
    return mode


# Deliberately separate application CI routing from the merge queue's existing
# compatibility classification. These paths are absent from every application's
# sparse checkout; static checks and the complete legal index still run.
# Only an edit to this existing standalone Factory workflow qualifies; additions,
# deletions, mode changes and all other workflows remain full CI.
FACTORY_REQUEST_WORKFLOW = ".github/workflows/legal-factory-requests.yml"
LEGAL_TOOLING_EXACT = {
    FACTORY_REQUEST_WORKFLOW,
    # Factory contracts are not application inputs. Keep classify() unchanged:
    # contract edits require legal-tooling regressions and are not legal data.
    "docs/legal-knowledge/review/quality-assessment.schema.json",
    "docs/legal-knowledge/review/temporal-attestation.schema.json",
    "docs/legal-knowledge/review/review-result.schema.json",
    "docs/legal-knowledge/review/remote/request.schema.json",
    "docs/legal-knowledge/review/remote/response.schema.json",
    "scripts/legal-sources.ts", "scripts/download-vlarem-original.py",
    ".github/scripts/acquire-legal-sources.py",
    ".github/scripts/import-reviewed-legal-sources.py",
    ".github/scripts/legal-acquisition-attempts.py",
    ".github/scripts/legal-acquisition-backlog.py",
    ".github/scripts/legal-acquisition-review-queue.py",
    ".github/scripts/test-acquire-legal-sources-language.py",
    ".github/scripts/test-legal-acquisition-backlog.py",
    ".github/scripts/test-import-reviewed-legal-sources.py",
}
LEGAL_TOOLING_PY = re.compile(
    r"scripts/(?:legalfactory/(?:[A-Za-z0-9_]+/)*[A-Za-z0-9_]+|(?:test-)?legal-[A-Za-z0-9_-]+)\.py"
)
LEGAL_ARCHIVE = re.compile(r"legal-sources/[A-Za-z0-9_.-]+\.(?:html|htm|pdf|txt|docx|xml|zip|json)")
LEGAL_GENERATED = re.compile(
    r"docs/legal-knowledge/generated/(?:coverage\.json|sources\.jsonl|passages/[A-Za-z0-9_.-]+\.jsonl)"
)


def legal_tooling_path(path):
    return (path in LEGAL_TOOLING_EXACT or LEGAL_TOOLING_PY.fullmatch(path) is not None
            or LEGAL_ARCHIVE.fullmatch(path) is not None or LEGAL_GENERATED.fullmatch(path) is not None)


# Exact standalone Python queue/metrics implementation and test files.
# These have no application-runtime dependency; their callers are Actions
# queue and reporting workflows. CI policy, workflows, dependencies, legal
# records and unknown paths are deliberately not covered by this allowlist.
QUEUE_TOOLING_EXACT = {
    ".github/scripts/merge-queue.py",
    ".github/scripts/merge-queue-batch.py",
    ".github/scripts/merge-queue-git.py",
    ".github/scripts/merge-queue-recovery.py",
    ".github/scripts/merge-queue-reviewed-import.py",
    ".github/scripts/queue-cancellation-report.py",
    ".github/scripts/queue_performance.py",
    ".github/scripts/test-merge-queue.py",
    ".github/scripts/test-merge-queue-batch.py",
    ".github/scripts/test-merge-queue-recovery.py",
    ".github/scripts/test-merge-queue-reviewed-import.py",
    ".github/scripts/test-queue-cancellation-report.py",
}


def classify_ci(paths):
    mode = classify(paths)
    if mode != "full":
        return mode
    if paths and all(p in QUEUE_TOOLING_EXACT or classify([p]) == "markdown" for p in paths):
        return "queue-tooling"
    if paths and all(classify([p]) != "full" or legal_tooling_path(p) for p in paths):
        return "legal-tooling"
    return "full"


# Browser shards are a separate positive selection on a verified tree delta.
# Angular sources, assets, styles and configuration are all UI inputs. Keep
# browser harness and shared dependency/toolchain changes covered as well.
# Non-UI backend, Factory and queue changes still receive their ordinary CI.
BROWSER_INPUT_EXACT = {
    "package.json", "package-lock.json", "npm-shrinkwrap.json", ".npmrc", ".nvmrc",
    "angular.json", "tsconfig.json", "tsconfig.base.json",
    "playwright.config.ts", "playwright.demo.config.ts",
    "scripts/e2e-server.ts", "scripts/local-d1.ts",
    ".github/workflows/ci.yml", ".github/workflows/browser-regression.yml",
    ".github/scripts/install-chromium.sh", ".github/scripts/ci-validation-reuse.py",
}
BROWSER_INPUT_PREFIXES = ("frontend/", "tests/e2e/", "backend/test/e2e-front/")
# Only this reviewed executable retains ordinary scope classification.
# Other regular executable modes retain full general CI, but do not by
# themselves imply a browser input. Nonregular or unverifiable deltas fail closed.
STABLE_EXECUTABLE_EXACT = {".github/scripts/run-parallel.sh"}


def browser_relevant(path):
    # Archived legislative HTML is evidence, not an application template.
    if legal_tooling_path(path) or classify([path]) != "full":
        return False
    return (path in BROWSER_INPUT_EXACT or path.startswith(BROWSER_INPUT_PREFIXES)
            or path.endswith((".html", ".htm")))


ROUTING = {}


def browser_required(mode, event):
    if mode != "full":
        return False
    # The verified delta is authoritative for PRs, combined queue trees and
    # main pushes alike. Explicit full runs and unverifiable diffs fail closed.
    return not (event in ("pull_request", "workflow_dispatch", "push")
                and ROUTING.get("reason") in ("FULL_PATHS", "MIXED_VALIDATION_SCOPES", "REGULAR_FILE_MODE_CHANGE")
                and ROUTING.get("browserRelevant") is False)


def route_reason(code, **details):
    ROUTING.update(reason=code, **details)


def routing_diagnostic(mode, event, head, manifest):
    data = dict(ROUTING, mode=mode, event=event, testedHead=head,
                browserShardsSelected=6 if browser_required(mode, event) else 0,
                formattingManifestBytes=len(manifest.encode()))
    data.setdefault("reason", "UNCLASSIFIED_FULL_FALLBACK")
    return data


def git(*args):
    return subprocess.check_output(["git", *args])


def pr_mode(event, changed=None):
    pr = event["pull_request"]
    base, head = pr["base"]["sha"], pr["head"]["sha"]
    # Checkout uses the synthetic PR merge commit. Verify both parents before
    # comparing the actual tree that CI tests, not a truncated API file list.
    parents = git("show", "-s", "--format=%P", "HEAD").decode().split()
    if len(parents) != 2 or parents[1] != head:
        route_reason("PR_PARENT_MISMATCH")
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
            route_reason("PR_BASE_UNVERIFIED")
            print("PR base mismatch cannot be verified; full CI required", file=sys.stderr)
            return "full"
        try:
            git("merge-base", "--is-ancestor", base, actual_base)
            git("merge-base", "--is-ancestor", actual_base, "origin/main")
        except subprocess.SubprocessError:
            route_reason("PR_BASE_DIVERGED")
            print("PR merge base is not a verified forward move on main; full CI required", file=sys.stderr)
            return "full"
        print(f"PR merge base advanced from {base[:12]} to {actual_base[:12]}; classifying tested tree",
              file=sys.stderr)
    return diff_mode(actual_base, changed)


def push_mode(event, changed=None):
    base, head = event["before"], event["after"]
    # New branches, forced updates and unverifiable commit ranges fail closed.
    if event.get("forced") or not re.fullmatch(r"[0-9a-f]{40}", base):
        route_reason("PUSH_FORCED_OR_INVALID_BASE")
        return "full"
    if base == "0" * 40 or git("rev-parse", "HEAD").decode().strip() != head:
        route_reason("PUSH_NEW_OR_HEAD_MISMATCH")
        return "full"
    git("merge-base", "--is-ancestor", base, head)
    return diff_mode(base, changed)


def dispatch_mode(env, changed=None):
    ref, sha = env.get("GITHUB_REF", ""), env.get("GITHUB_SHA", "")
    if env.get("CI_FULL", "").lower() == "true" or not ref.startswith("refs/heads/") or ref == "refs/heads/main":
        route_reason("EXPLICIT_FULL" if env.get("CI_FULL", "").lower() == "true" else "DISPATCH_MAIN_OR_NON_BRANCH")
        return "full"
    if not re.fullmatch(r"[0-9a-f]{40}", sha) or git("rev-parse", "HEAD").decode().strip() != sha:
        route_reason("DISPATCH_HEAD_MISMATCH")
        return "full"
    main = git("rev-parse", "--verify", "origin/main^{commit}").decode().strip()
    base = git("merge-base", main, "HEAD").decode().strip()
    if not re.fullmatch(r"[0-9a-f]{40}", base):
        route_reason("DISPATCH_BASE_UNVERIFIED")
        return "full"
    if base != main:
        print(f"Branch is behind main; classifying its own changes since merge base {base[:12]}", file=sys.stderr)
    return diff_mode(base, changed)


def diff_mode(base, changed=None):
    route_reason("DIFF_UNAVAILABLE", comparisonBase=base)
    raw = git("diff", "--raw", "-z", "--no-renames", base, "HEAD")
    records = raw.split(b"\0")
    if records[-1] != b"" or (len(records) - 1) % 2:
        route_reason("MALFORMED_DIFF")
        return "full"
    paths = []
    existing = []
    regular_mode_paths = []
    for i in range(0, len(records) - 1, 2):
        fields = records[i].split()
        # Inspect the complete regular-file delta even when an executable mode
        # forces full general CI. A symlink, submodule or malformed record
        # remains an unverifiable browser delta.
        path = records[i + 1].decode("utf-8")
        if len(fields) != 5 or fields[0] not in (b":100644", b":100755", b":000000"):
            route_reason("UNSUPPORTED_OLD_MODE", path=path[:240])
            return "full"
        if fields[1] not in (b"100644", b"100755", b"000000"):
            route_reason("UNSUPPORTED_NEW_MODE", path=path[:240])
            return "full"
        status = fields[4]
        if (status not in (b"A", b"D", b"M")
                or (fields[0] == b":000000") != (status == b"A")
                or (fields[1] == b"000000") != (status == b"D")):
            route_reason("UNSUPPORTED_DIFF_STATUS")
            return "full"
        stable_executable = (path in STABLE_EXECUTABLE_EXACT
                             and fields[0] == b":100755" and fields[1] == b"100755" and status == b"M")
        if not stable_executable and (fields[0] == b":100755" or fields[1] == b"100755"):
            regular_mode_paths.append(path)
        if path == FACTORY_REQUEST_WORKFLOW and fields[4] != b"M":
            route_reason("FACTORY_WORKFLOW_STRUCTURE_CHANGED", path=path)
            return "full"
        paths.append(path)
        if fields[4] != b"D":
            existing.append(path)
    mode = "full" if regular_mode_paths else classify_ci(paths)
    full_paths = [p for p in paths if classify_ci([p]) == "full"]
    reason = ("REGULAR_FILE_MODE_CHANGE" if regular_mode_paths else
              "FULL_PATHS" if full_paths else "MIXED_VALIDATION_SCOPES" if paths and mode == "full"
              else "VERIFIED_" + mode.upper().replace("-", "_") if paths else "EMPTY_DIFF")
    route_reason(reason,
                 changedCount=len(paths), fullPathCount=len(full_paths),
                 browserRelevant=not paths or any(browser_relevant(p) for p in paths),
                 regularModePaths=[p[:240] for p in regular_mode_paths[:20]],
                 fullPaths=[p[:240] for p in full_paths[:20]])
    if changed is not None and mode in ("legal", "queue-tooling"):
        # Python queue tools are covered by their own regression tests, not
        # Prettier. Verify formatting of accompanying documentation only.
        changed.extend(existing if mode == "legal" else
                       [p for p in existing if classify([p]) == "markdown"])
    return mode


def format_manifest(mode, changed):
    # Bound job output and environment size. If the exact legal path list is
    # too large, require repository-wide formatting without escalating unrelated
    # application tests. The scope was already proven against the tested tree.
    manifest = json.dumps(changed, ensure_ascii=True, separators=(",", ":"))
    if mode in ("legal", "queue-tooling"):
        return mode, manifest if len(manifest) <= 24000 else "ALL"
    return mode, "[]"


def main():
    mode = "full"
    changed = []
    ROUTING.clear()
    event_name = os.environ.get("GITHUB_EVENT_NAME")
    route_reason("UNSUPPORTED_EVENT")
    if event_name in ("pull_request", "push", "workflow_dispatch"):
        try:
            if event_name == "workflow_dispatch":
                mode = dispatch_mode(os.environ, changed)
            else:
                with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as file:
                    event = json.load(file)
                mode = pr_mode(event, changed) if event_name == "pull_request" else push_mode(event, changed)
        except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as exc:
            route_reason("CHANGE_DETECTION_ERROR", errorType=type(exc).__name__)
            print(f"Change detection unavailable; full CI required: {type(exc).__name__}", file=sys.stderr)
    mode, manifest = format_manifest(mode, changed)
    try:
        tested_head = git("rev-parse", "HEAD").decode().strip()
    except (OSError, ValueError, subprocess.SubprocessError):
        tested_head = None
    if mode in ("legal", "legal-tooling", "queue-tooling") and not (
            isinstance(tested_head, str) and re.fullmatch(r"[0-9a-f]{40}", tested_head)):
        mode, manifest = "full", "[]"
        route_reason("REDUCED_SCOPE_HEAD_UNVERIFIED")
    head = tested_head if mode in ("legal", "queue-tooling") else ""
    data = routing_diagnostic(mode, event_name, tested_head, manifest)
    line = "CI routing v1: " + json.dumps(data, sort_keys=True, ensure_ascii=True)
    print(line, flush=True)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        try:
            with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
                summary.write("\n" + line.replace("<", "&lt;").replace(">", "&gt;") + "\n")
        except OSError:
            print("CI routing summary unavailable; log retained", file=sys.stderr)
    print(f"CI mode: {mode}")
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        output.write(f"mode={mode}\nformat_paths={manifest}\nformat_head={head}\n"
                     f"tested_head={tested_head or ''}\n"
                     f"browser_required={str(browser_required(mode, event_name)).lower()}\n")


if __name__ == "__main__":
    main()

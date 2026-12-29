"""Conservative integration-PR batching for the personal-repository merge queue.

Only trusted main code runs here. Source PRs keep their own identities and green
exact-head CI; the integration tree gets fresh required CI against current main.
No branch is force-pushed, and no source PR is closed by this script.
"""
import base64
from collections import OrderedDict
import difflib
import datetime
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import re
import sys
import tempfile
import time
import urllib.error
import urllib.parse
from types import SimpleNamespace

PREFIX = "merge-queue/group/"
BOT = "github-actions[bot]"
# Legacy API-only test adapter cap; production uses the bounded local object store.
MAX_FILES = 300
# Allow two large compatible members up to the hard cap. Additional members
# are bounded by a softer tree-construction budget.
SOFT_FILES = 120
# Preparation is deliberately bounded more tightly than ordinary Factory recovery.
PREPARE_MINUTES = 10
# A created group keeps its combined CI this long without a runner. Closing the group wastes that run, and
# the replacement runs join the back of the same runner line (group #1967, 29 December 2026).
GROUP_RUNNER_WAIT_MINUTES = 10
# Batch recovery must fit inside the preparation timeout, unlike ordinary sync.
SYNC_WAKE_GRACE_SECONDS = 120
# Three durable bypasses per skipped PR, at most twelve skipped PRs and 24 inspected per batch.
# With one bypass, each application PR that had been skipped once stopped every later legal group until it merged.
MAX_OVERTAKES = 3
# Three skips ended the search at the fourth application PR and left later legal PRs to merge singly.
LOOKAHEAD = 24
MAX_DEFERRED = 12
DEFER_MARKER = "<!-- flie-merge-queue:batch-deferral:v1 -->"
# Only this human-readable acquisition backlog has an explicitly supported line merge.
SHARED_TEXT = {"docs/texts-to-download.md"}
# Generated navigation is not human-authored legal evidence. Only these exact
# files can be replaced by the trusted renderer, never arbitrary Markdown.
NAV_PATHS = {"docs/legal-knowledge/propositions/README.md"} | {
    f"docs/legal-knowledge/review/navigation/{level}.md"
    for level in ("P0", "P1", "P2", "P3", "UNKNOWN")}
NAV_CODE = ("scripts/legalfactory/__init__.py", "scripts/legalfactory/navindex.py",
            "scripts/legalfactory/priority.py")
REGISTER = "docs/regulations.md"
PROP_ID = re.compile(r"lk-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}")
TEXT_MAX_BYTES = 1024 * 1024
TEXT_MAX_LINES = 4000
SHA = re.compile(r"[0-9a-f]{40}\Z")
MARKER = "Flie merge group v1\n"
SPEC_PREFIX = "merge-queue/speculation/"
SPEC_MARKER = "Flie speculative batch v1\n"
# One successor per active group, at most two additional source-CI starts.
SPEC_CI_STARTS = 2
SPEC_ATTEMPTS = 2
_speculation_attempt = None
STRUCTURAL_REJECTIONS = {"UNSUPPORTED_PATHS", "UNSUPPORTED_CHANGE", "BASE_PATH_CHANGED", "NAVIGATION_ONLY"}
STRUCTURAL_CACHE_LIMIT = 256
# A negative scheduling hint cannot authorize a merge, reserve main, or
# suppress an active group. Re-evaluate even identical snapshots periodically.
NEGATIVE_SCAN_MAX_SECONDS = 30
NEGATIVE_SCAN_MAX_SKIPS = 2
NEGATIVE_SCAN_MAX_ENTRIES = 32

_spec = importlib.util.spec_from_file_location("ci_scope", Path(__file__).with_name("ci-scope.py"))
_scope = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_scope)
_git_spec = importlib.util.spec_from_file_location("queue_git", Path(__file__).with_name("merge-queue-git.py"))
_git = importlib.util.module_from_spec(_git_spec)
_git_spec.loader.exec_module(_git)
_store = None

_recovery_spec = importlib.util.spec_from_file_location(
    "merge_queue_recovery", Path(__file__).with_name("merge-queue-recovery.py"))
_recovery = importlib.util.module_from_spec(_recovery_spec)
_recovery_spec.loader.exec_module(_recovery)


# Admission estimates are integer seconds, not CI results or semantic proofs.
# The shared setup is charged once; marginal work and tree construction are
# charged for every member, including repeated shared-path writes.
# Legal tooling retains static checks and legal regressions but has no
# application/browser jobs. Keep its budget conservative until sampled.
WORKLOAD_SETUP = {"markdown": 45, "legal": 180, "legal-tooling": 360, "queue-tooling": 180, "full": 600}
# One corpus validation serves every member of these groups, so a batch relieves busy runners instead of loading them.
# The same holds for full application CI, whose duration hardly depends on the size of the change.
PRESSURE_EXEMPT = {"markdown", "legal", "full"}
# A failed application group costs a full CI run before it is halved, so keep these groups small.
MAX_APPLICATION_MEMBERS = 4
WORKLOAD_LIMIT = {"markdown": 480, "legal": 1100, "legal-tooling": 1800, "queue-tooling": 1100, "full": 2200}


def nonnegative_int(value):
    return value if type(value) is int and value >= 0 else None


def observed_ci_seconds(runs, head):
    durations = []
    for run in runs:
        if (run.get("head_sha") != head or run.get("status") != "completed"
                or run.get("conclusion") != "success"):
            continue
        try:
            start = datetime.datetime.fromisoformat(run["run_started_at"].replace("Z", "+00:00"))
            end = datetime.datetime.fromisoformat(run["updated_at"].replace("Z", "+00:00"))
            seconds = int((end - start).total_seconds())
        except (KeyError, TypeError, ValueError, AttributeError, OverflowError):
            continue
        if 0 < seconds <= 86400:
            durations.append(seconds)
    # Use the upper observation rather than assuming a fast run is representative.
    return max(durations, default=0)


def remember_ci_duration(q, runs, head):
    """Bounded, exact-head successful CI observations; never a merge authorization."""
    seconds = observed_ci_seconds(runs, head)
    if not seconds:
        return
    if not hasattr(q, "_batch_ci_samples"):
        q._batch_ci_samples = OrderedDict()
    samples = q._batch_ci_samples
    samples[head] = seconds
    samples.move_to_end(head)
    while len(samples) > 32:
        samples.popitem(last=False)


def preparation_budget(q, cap):
    """Bound preparation by source CI AND the exact cohort's sync workload.

    The stale count is observed before requesting fenced sync, not inferred
    from queue depth. Budget for the serial fallback even if independent
    Factory requests execute concurrently. A frozen operator cap always wins.
    """
    if cap <= 0:
        return 0
    samples = sorted(getattr(q, "_batch_ci_samples", {}).values())
    typical = samples[(3 * len(samples) - 1) // 4] if samples else 180
    stale = getattr(q, "_batch_preparation_stale_count", 0)
    # Measured 17 Dec: ~74s startup/checkout and ~39s per sequential sync.
    # Include admission/filing overhead, runner startup, sync and fresh CI.
    sync_seconds = 135 + 45 * stale if stale else 0
    return min(cap, max(120, typical + 40 + sync_seconds))


def workload_profile(pr, changes, runs=()):
    paths = [change["path"] for change in changes]
    mode = _scope.classify_ci(paths)
    # Oversized legal manifests require full formatting, not full application CI.
    propositions = sum(bool(_scope.PROPOSITION.fullmatch(path)) for path in paths)
    records = sum(bool(_scope.LEGAL_RECORD.fullmatch(path) or
                       _scope.ACQUISITION_MANIFEST.fullmatch(path)) for path in paths)
    archive = sum(path.startswith(("docs/legal-sources/", "docs/legal-knowledge/sources/"))
                  for path in paths)
    code = sum(_scope.classify([path]) == "full" for path in paths)
    added, deleted = nonnegative_int(pr.get("additions")), nonnegative_int(pr.get("deletions"))
    # Missing metadata is never free. Changed lines are a conservative proxy
    # for evidence references, archive volume and code complexity, not a count
    # of verified legal dependencies or actual bytes.
    lines = added + deleted if added is not None and deleted is not None else 80 * len(paths)
    evidence_proxy = max(6 * (propositions + records), (lines + 19) // 20) if propositions or records else 0
    tree = len(paths) + len({path.rpartition("/")[0] for path in paths})
    marginal = (8 + tree + 2 * propositions + 2 * records + evidence_proxy
                + archive * 12 + (lines + 49) // 50)
    if mode == "legal":
        # Corpus validation has a shared scan/setup cost. Per-file Git work
        # and changed lines are proxies, not literal seconds per evidence line.
        # Keep positive, monotonic marginal costs and the hard file limit.
        marginal = (8 + (tree + 3) // 4 + propositions + records
                    + (evidence_proxy + 9) // 10 + archive * 12 + (lines + 499) // 500)
    if mode == "legal-tooling":
        marginal += 45 + 8 * code + (lines + 49) // 50
    elif mode == "full":
        # Every job runs once for the combined tree. More files and lines mainly raise the chance of a failed group.
        marginal = 40 + (tree + 3) // 4 + code + (lines + 99) // 100
    return {"paths": paths, "mode": mode, "marginal": marginal,
            "observed": observed_ci_seconds(runs, pr["head"]["sha"])}


def workload_capacity(q):
    """Bounded repository pressure signal, not an account-wide runner count."""
    configured = os.environ.get("FLIE_QUEUE_RUNNER_CAPACITY")
    try:
        capacity = int(configured) if configured is not None else 4
        if not 1 <= capacity <= 256:
            raise ValueError("invalid capacity")
        active = q.api("GET", "/actions/workflows/ci.yml/runs?status=in_progress&per_page=1")
        waiting = q.api("GET", "/actions/workflows/ci.yml/runs?status=queued&per_page=1")
        counts = [nonnegative_int(value.get("total_count")) for value in (active, waiting)]
        if any(value is None for value in counts):
            return 75
        # At saturation retain progress, but shrink discretionary batch work.
        return max(50, min(100, 100 - 50 * sum(counts) // capacity))
    except (OSError, ValueError, TypeError, KeyError, AttributeError):
        return 75


def workload_estimate(profiles):
    paths = [path for profile in profiles for path in profile["paths"]]
    mode = _scope.classify_ci(paths)
    _, manifest = _scope.format_manifest(mode, paths)
    # Same-directory writes and shared paths add a conflict/rework proxy.
    # Exact overlap validation remains mandatory and independent of this estimate.
    risk = 0
    previous = set()
    for profile in profiles:
        directories = {path.rpartition("/")[0] for path in profile["paths"]}
        risk += 3 * len(previous & directories)
        previous.update(directories)
    # Estimate the work of the *new* combined tree using the current routing
    # policy. Previous source CI wall time may include queue delay, older full
    # routing or retries; do not charge it again as combined setup.
    setup = WORKLOAD_SETUP[mode]
    # Full repository formatting is shared by the batch, not charged per PR.
    if manifest == "ALL":
        setup += 120
    return mode, setup + sum(profile["marginal"] for profile in profiles) + risk


def workload_budget(mode, pressure):
    return WORKLOAD_LIMIT[mode] * (100 if mode in PRESSURE_EXEMPT else pressure) // 100


def workload_admits(profiles, candidate, pressure, hard_files):
    combined = profiles + [candidate]
    if sum(len(profile["paths"]) for profile in combined) > hard_files:
        return False
    if not profiles:
        # Keep the queue head available for ordinary single-PR fallback.
        return True
    mode, cost = workload_estimate(combined)
    if mode == "full" and len(combined) > MAX_APPLICATION_MEMBERS:
        return False
    if cost > workload_budget(mode, pressure):
        return False
    # Compare like-for-like: one combined validation versus independent
    # validations of the same members. Observed exact-head timings inform
    # diagnostics, not eligibility, so preflight and final admission agree.
    return cost <= independent_workload(combined)


def independent_workload(profiles):
    return sum(workload_estimate([profile])[1] for profile in profiles)


class Ineligible(ValueError):
    """A group cannot be assembled or is no longer safe to merge."""


def require(condition, reason):
    if not condition:
        raise Ineligible(reason)


def local_store(q):
    """Production always uses local Git; API-only adapters are retained for network-free mocks."""
    repo = getattr(q, "REPO", None)
    if not isinstance(repo, str) or not repo:
        return None
    global _store
    require(re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo), "invalid repository")
    require(bool(os.environ.get("GH_TOKEN")), "local Git fetch token unavailable")
    if _store is None:
        _store = git_call(_git.GitStore, "https://github.com/" + repo + ".git", os.environ["GH_TOKEN"])
    q.GIT_TIMING_SNAPSHOT = _store.timing_snapshot
    return _store


def git_call(function, *args):
    try:
        return function(*args)
    except (ValueError, OSError) as error:
        # Never fall back to a potentially truncated API comparison.
        raise Ineligible("exact local Git operation unavailable: " + type(error).__name__) from error


def comparison_for(q, base, head):
    store = local_store(q)
    if store is not None:
        return git_call(store.compare, base, head)
    return q.api("GET", f"/compare/{base}...{head}?per_page=1")


def file_limit(q):
    store = local_store(q)
    return store.max_files if store is not None else MAX_FILES


def manifest(base, members):
    require(isinstance(base, str) and SHA.fullmatch(base), "invalid base")
    require(isinstance(members, list) and 2 <= len(members) <= 8, "invalid member count")
    seen = set()
    for member in members:
        require(isinstance(member, list) and len(member) == 2, "invalid member")
        number, sha = member
        require(type(number) is int and number > 0 and number not in seen, "invalid PR number")
        require(isinstance(sha, str) and SHA.fullmatch(sha), "invalid member SHA")
        require(sha != base, "member equals base")
        seen.add(number)
    require(len({m[1] for m in members}) == len(members), "duplicate member head")
    return {"base": base, "members": members}


def body(data):
    return MARKER + json.dumps(data, sort_keys=True, separators=(",", ":"))


def branch(data):
    return PREFIX + hashlib.sha256(body(data).encode()).hexdigest()[:32]


def parse(pr):
    raw = pr.get("body") or ""
    require(raw.startswith(MARKER), "missing batch manifest")
    try:
        data = json.loads(raw[len(MARKER):])
        data = manifest(data["base"], data["members"])
    except (ValueError, KeyError, TypeError) as error:
        raise Ineligible("invalid batch manifest") from error
    require(raw == body(data) and pr["head"]["ref"] == branch(data), "manifest/branch mismatch")
    return data


def eligibility_failures(q, pr, owner, base=None):
    # GitHub's mergeable=null is asynchronous, especially immediately after
    # main advances. For a constituent (never merged directly by this module),
    # the complete raw diff, regular modes, unchanged base blobs, disjoint
    # changes and exact combined-tree CI provide the conflict proof instead.
    # Explicit conflicts fail closed unless exact regular-file inventory
    # proves that only allowlisted generated navigation overlaps.
    checks = {
        "NOT_QUEUE_CANDIDATE": bool(q.candidates([pr])),
        "OTHER_REPOSITORY": q.same_repo(pr),
        "NOT_QUEUE_AUTHORIZED": q.queue_label_authorized(pr, owner),
        "QUEUE_BLOCKED": "queue:blocked" not in q.labels(pr),
        "INTEGRATION_BRANCH": not pr["head"]["ref"].startswith(PREFIX),
        "SOURCE_CONFLICT": pr.get("mergeable") is not False,
        "MERGEABILITY_METADATA_INVALID": "mergeable" in pr
            and (pr["mergeable"] is True or pr["mergeable"] is False or pr["mergeable"] is None),
    }
    failures = [reason for reason, passed in checks.items() if not passed]
    if failures == ["SOURCE_CONFLICT"] and isinstance(getattr(q, "REPO", None), str):
        try:
            # GitHub's base.sha stays at the main commit of the last push, so it cannot prove a conflict with main
            # today. Every legal merge then left all other publications conflicting on the navigation index.
            navigation_conflict_changes(q, pr, base or q.main_sha(), {})
        except (Ineligible, KeyError, urllib.error.HTTPError):
            pass
        else:
            failures.clear()
    return failures


def eligible(q, pr, owner, base=None):
    return not eligibility_failures(q, pr, owner, base)


def tree_of(q, sha, cache):
    require(isinstance(sha, str) and SHA.fullmatch(sha), "invalid commit SHA")
    key = ("commit", sha)
    if key not in cache:
        store = local_store(q)
        cache[key] = ({"tree": {"sha": git_call(store.tree, sha)}} if store is not None
                      else q.api("GET", f"/git/commits/{sha}"))
    return cache[key]["tree"]["sha"]


def entry(q, root, path, cache):
    """Read an exact tree entry, not a dereferenced symlink or truncated recursive listing."""
    tree = root
    parts = path.split("/")
    require(all(p not in ("", ".", "..") for p in parts), "invalid file path")
    for index, name in enumerate(parts):
        key = ("tree", tree)
        if key not in cache:
            store = local_store(q)
            if store is not None:
                cache[key] = git_call(store.entries, tree)
            else:
                response = q.api("GET", f"/git/trees/{tree}")
                require(not response.get("truncated"), "truncated Git tree")
                cache[key] = {item["path"]: item for item in response["tree"]}
        item = cache[key].get(name)
        if item is None:
            return None
        if index == len(parts) - 1:
            return (item["mode"], item["type"], item["sha"])
        require(item["mode"] == "040000" and item["type"] == "tree", "directory collision")
        tree = item["sha"]
    raise Ineligible("empty path")


def paths_overlap(first, second):
    return first == second or first.startswith(second + "/") or second.startswith(first + "/")


def within_file_budget(count, total, added, hard_limit=None):
    """Adapt to the observed file workload while preserving the original hard limit."""
    return total + added <= (MAX_FILES if hard_limit is None else hard_limit) and (count < 2 or total + added <= SOFT_FILES)


# Explicitly reviewed acquisition data processing modules; no executors,
# workflow changes, acquisition entrypoints or changes to the legal corpus.
ACQUISITION_BATCH_CODE = {
    ".github/scripts/legal-acquisition-attempts.py",
    ".github/scripts/legal-acquisition-backlog.py",
    ".github/scripts/legal-acquisition-review-queue.py",
    ".github/scripts/test-legal-acquisition-backlog.py",
    ".github/scripts/test-acquire-legal-sources-language.py",
}


# These standalone processors have dedicated regression tests in legal CI.
# Do not generalize to every script in the legal-tooling routing closure:
# entrypoints, validators of admission policy, schemas and workflows stay out.
STANDALONE_BATCH_CODE = {
    "scripts/legal-index.py",
    "scripts/legal-personal-data.py",
}


# The remote runner CLI orchestrates requests but is not the remote protocol,
# queue admission, or workflow policy. Admit it only in engineering-only
# groups, with its hosted remote regression fixture changed by the same PR.
REMOTE_RUNNER_BATCH_CODE = "scripts/legal-factory-remote.py"
REMOTE_RUNNER_BATCH_TEST = "scripts/test-legal-factory-remote.py"


def factory_code(path):
    # Ordinary Python modules and regression tests must be in the proven
    # legal-tooling CI closure. Keep all other entrypoints and policy excluded.
    return _scope.legal_tooling_path(path) and bool(
        path in ACQUISITION_BATCH_CODE or path in STANDALONE_BATCH_CODE
        or path == REMOTE_RUNNER_BATCH_CODE
        or re.fullmatch(r"scripts/legalfactory/(?:[A-Za-z0-9_]+/)*[A-Za-z0-9_]+\.py", path)
        and not re.search(r"(?:^|/)(?:remote|cli|__main__|__init__|config|policy|guard|validate|validation)(?:/|\.py$)", path)
        or re.fullmatch(r"scripts/test-legal-[A-Za-z0-9_-]+\.py", path))


MIGRATIONS = "database/migrations"
MIGRATION = re.compile(MIGRATIONS + r"/([0-9]{4})_[a-z0-9_]+\.sql")
APPLICATION_EXACT = {"contracts/openapi.yaml", "database/seed/demo-company.sql", "database/seed/demo.sql",
                     "docs/demo-guide.md", "scripts/demo-data.ts", "scripts/demo-export.ts", "scripts/demo-fixtures.ts"}


def application_code(path):
    """Application source, its tests, contract, migrations and demo data; never CI, dependencies or deployment."""
    return bool(path in APPLICATION_EXACT or MIGRATION.fullmatch(path) or re.fullmatch(
        r"docs/demo-guide/[a-z-]+\.md|(?:(?:frontend|backend)/src/(?:[A-Za-z0-9_.-]+/)*[A-Za-z0-9_.-]+\.(?:ts|html|css|scss)"
        r"|(?:backend/test|tests/e2e)/(?:[A-Za-z0-9_.-]+/)*[A-Za-z0-9_.-]+\.ts)", path))


def application_merge_path(path):
    """Files that application PRs may share in a group. Legal documents and records never qualify."""
    return application_code(path) or _scope.classify([path]) == "markdown"


def supported_paths(names):
    """Allow content or bounded code/test changes, never CI/workflow infrastructure."""
    if not names:
        return False
    if not all(_scope.classify([path]) in ("legal", "markdown")
               or application_code(path) or factory_code(path) for path in names):
        return False
    # Do not combine implementation/test changes with legal proposition or
    # assessment/policy records; the same trusted implementation must validate
    # legal data. Documentation can accompany code.
    application = any(application_code(path) for path in names)
    tooling = any(factory_code(path) for path in names)
    legal_records = any(_scope.classify([path]) == "legal" and not path.endswith(".md")
                        for path in names)
    # Independent tooling changes can share one legal-tooling validation,
    # never change the validator together with the records it validates.
    # Do not combine application changes with tooling either.
    return not ((application or tooling) and legal_records or application and tooling)

def batch_diagnostic(q, event, **details):
    q.notice("Queue batch diagnostic v1: " + json.dumps(dict(event=event, **details),
                                                         sort_keys=True, ensure_ascii=True))


def admission_reason(error):
    if isinstance(error, urllib.error.HTTPError):
        return "HTTP_" + str(error.code)
    codes = {"source PR is not eligible": "SOURCE_INELIGIBLE",
             "source CI is not green": "SOURCE_CI_NOT_GREEN",
             "source has unresolved conversations": "UNRESOLVED_REVIEW",
             "source has outstanding changes requested": "CHANGES_REQUESTED",
             "source is already included": "ALREADY_INCLUDED",
             "Factory publication needs fenced synchronization": "FACTORY_SYNC_REQUIRED",
             "source exceeds hard file cap": "FILE_CAP",
             "incomplete comparison diff": "INCOMPLETE_DIFF",
             "source contains unsupported code, unknown paths or duplicate paths": "UNSUPPORTED_PATHS",
             "rename, removal or unusual change": "UNSUPPORTED_CHANGE",
             "main has independently changed this path": "BASE_PATH_CHANGED",
             "group exceeds adaptive workload budget or reduces predicted throughput": "WORKLOAD_BUDGET",
             "combined group mixes code with legal records or unsupported paths": "MIXED_GROUP",
             "source PR directory paths overlap": "DIRECTORY_OVERLAP",
             "source PR paths overlap": "PATH_OVERLAP",
             "application edits conflict": "APPLICATION_CONFLICT",
             "application migration number is already used": "MIGRATION_NUMBER_USED",
             "cross-member legal proposition dependency": "LEGAL_DEPENDENCY_OVERLAP",
             "navigation without proposition changes": "NAVIGATION_ONLY",
             "navigation register change requires ordinary merge": "NAVIGATION_REGISTER_CHANGE",
             "main advanced": "MAIN_ADVANCED",
             "combined CI failed": "COMBINED_CI_FAILED",
             "combined LR7 reconciliation failed": "COMBINED_LR7_FAILED",
             "combined required check is not green": "REQUIRED_CHECK_NOT_GREEN",
             "group withdrawn": "GROUP_WITHDRAWN",
             "group has unresolved conversations": "GROUP_UNRESOLVED_REVIEW",
             "group has outstanding changes requested": "GROUP_CHANGES_REQUESTED",
             "group changed during validation": "GROUP_CHANGED",
             "group not mergeable": "GROUP_NOT_MERGEABLE",
             "group review changed": "GROUP_REVIEW_CHANGED",
             "main changed before merge": "MAIN_ADVANCED_BEFORE_MERGE",
             "combined CI disappeared or approval is unresolved": "COMBINED_CI_NOT_GREEN",
             "combined CI disappeared": "COMBINED_CI_MISSING",
             "combined commit differs from exact planned tree": "COMBINED_TREE_MISMATCH",
             "combined required-check refusal previously exhausted": "REQUIRED_CHECK_REFUSAL_EXHAUSTED",
             "GitHub refused combined merge": "MERGE_REFUSED",
             "source membership or head changed": "SOURCE_CHANGED",
             "source eligibility, CI or review changed": "SOURCE_CHANGED"}
    return codes.get(str(error), "OTHER_INELIGIBLE")


# Syncs a publication may have received since its last own green CI.
INHERITED_CI_SYNCS = 3


def inherited_ci(q, pr, base):
    """The earlier green head of a publication whose own CI a legal group may reuse, or None.

    Owner decision of 23 December 2026: a legal publication that was green and has since only been synchronized with
    main does not run CI alone again before a group. The group's CI and LR7 still test the exact tree that reaches
    main. Every commit since the green head must be a merge of main (or the navigation it regenerates), the
    publication's own files must be byte-identical, and no CI run since then may have failed. Ordinary single merges
    never use this.
    """
    head, ref = pr["head"]["sha"], pr["head"]["ref"]
    if not q.publication_id(ref) or local_store(q) is None:
        return None

    def files(base, head):
        return {f["filename"]: f for f in comparison_for(q, base, head)["files"]}

    current = files(base, head)
    if _scope.classify(list(current)) != "legal" or comparison_for(q, base, head)["behind_by"]:
        return None
    if q.ci_state(q.ci_runs(head), head, ref) == "failed":
        return None
    commit = head
    for _ in range(INHERITED_CI_SYNCS):
        parents = [p["sha"] for p in q.api("GET", f"/git/commits/{commit}")["parents"]]
        if len(parents) == 1:
            changed = files(parents[0], commit)
            if not changed or not set(changed) <= NAV_PATHS:
                return None
            parents = [p["sha"] for p in q.api("GET", f"/git/commits/{parents[0]}")["parents"]]
        if len(parents) != 2 or comparison_for(q, base, parents[1])["ahead_by"]:
            return None
        commit = parents[0]
        state = q.ci_state(q.ci_runs(commit), commit, ref)
        if state == "failed":
            return None
        if state == "success":
            def own(changes):
                return {path: (f["status"], f["sha"]) for path, f in changes.items() if path not in NAV_PATHS}
            return commit if own(files(base, commit)) == own(current) else None
    return None


def require_legal_when_inherited(cache, heads, paths):
    require(not any(("inherited-ci", head) in cache for head in heads) or _scope.classify(paths) == "legal",
            "source CI is not green")


def member_changes(q, pr, owner, base, cache, preparing=False):
    if not eligible(q, pr, owner, base):
        batch_diagnostic(q, "eligibility", pr=pr["number"], head=pr["head"]["sha"],
                         base=base, reasons=eligibility_failures(q, pr, owner, base),
                         mergeable=pr.get("mergeable"), mergeableState=pr.get("mergeable_state"))
        raise Ineligible("source PR is not eligible")
    number, head, ref = pr["number"], pr["head"]["sha"], pr["head"]["ref"]
    comparison = comparison_for(q, base, head)
    require(comparison["ahead_by"] > 0, "source is already included")
    # Never substitute a batch merge for the Factory's fenced publish.sync.
    if q.publication_id(ref) and not preparing:
        require(comparison["behind_by"] == 0, "Factory publication needs fenced synchronization")
    changed = comparison.get("files", [])
    require(0 < pr["changed_files"] <= file_limit(q), "source exceeds hard file cap")
    require(len(changed) == pr["changed_files"], "incomplete comparison diff")
    names = [f["filename"] for f in changed]
    if len(set(names)) != len(names) or not supported_paths(names):
        unsupported = [p for p in names if not supported_paths([p])]
        batch_diagnostic(q, "path_policy", pr=number, head=head, changedCount=len(names),
                         unsupportedCount=len(unsupported), unsupportedPaths=[p[:240] for p in unsupported[:20]],
                         duplicateCount=len(names) - len(set(names)), mixed=not unsupported and not supported_paths(names))
        raise Ineligible("source contains unsupported code, unknown paths or duplicate paths")
    # A companion test from a different group member is not sufficient.
    # This applies to speculative/preparation and final admission alike.
    require(REMOTE_RUNNER_BATCH_CODE not in names or REMOTE_RUNNER_BATCH_TEST in names,
            "remote runner change requires same-source regression fixture")
    has_props = any(_scope.PROPOSITION.fullmatch(p) for p in names)
    require(not (set(names) & NAV_PATHS) or has_props, "navigation without proposition changes")
    # The exact local comparison already proves whether a path was removed,
    # renamed or has an unsupported mode. Reject these before fetching mutable
    # CI/review state; keep all exact tree-entry checks for positive admission.
    for file in changed:
        require(file["status"] in ("added", "modified") and not file.get("previous_filename"),
                "rename, removal or unusual change")
        if "old_mode" in file:
            require(file.get("mode") == "100644" and
                    (file["status"] == "added" and file["old_mode"] == "000000" and file.get("old_sha") == "0" * 40
                     or file["status"] == "modified" and file["old_mode"] == "100644"),
                    "rename, removal or unusual change")
    # Reject known-incompatible manifests before mutable CI/review queries.
    # A supported manifest still has to pass every existing gate and exact tree check.
    # Preparation only selects likely-compatible PRs. Final admission never uses this exception.
    if not preparing:
        runs = q.ci_runs(head)
        state, runs, _ = q.ci_approval_state(pr, base, runs)
        if state != "success":
            inherited = inherited_ci(q, pr, base)
            batch_diagnostic(q, "source_ci", pr=number, head=head, state=state, inheritedFrom=inherited)
            require(inherited is not None, "source CI is not green")
            cache[("inherited-ci", head)] = inherited
        cache[("workload-ci", head)] = runs
        remember_ci_duration(q, runs, head)
    require(not q.unresolved_threads(number), "source has unresolved conversations")
    require(q.queue_merge_allowed(pr, owner, list(q.pages(f"/pulls/{number}/reviews"))),
            "source has outstanding changes requested")
    result, _ = exact_member_inventory(q, base, head, comparison, cache, has_props, number,
                                       application=any(application_code(p) for p in names))
    return result


def exact_member_inventory(q, base, head, comparison, cache, has_props, number, application=False):
    changed = comparison.get("files", [])
    ancestor = comparison["merge_base_commit"]["sha"]
    roots = [tree_of(q, sha, cache) for sha in (ancestor, base, head)]
    result, navigation_overlap = [], False
    for file in changed:
        path = file["filename"]
        require(file["status"] in ("added", "modified") and not file.get("previous_filename"),
                "rename, removal or unusual change")
        before, current, after = [entry(q, root, path, cache) for root in roots]
        # An application PR may lag main on a shared file. Its edits are then merged onto main's exact current
        # content (coalesce_changes); a file added or removed on either side still counts as a conflict.
        diverged = (application and before != current and application_merge_path(path)
                    and not MIGRATION.fullmatch(path) and local_store(q) is not None
                    and all(side is not None and side[:2] == ("100644", "blob") for side in (before, current)))
        if before != current and not diverged:
            batch_diagnostic(q, "base_path_changed", pr=number, head=head, base=base, path=path[:240])
        # The trusted renderer re-derives navigation from the exact combined
        # propositions; only these two explicit exceptions may diverge.
        require(before == current or diverged or (has_props and path in NAV_PATHS),
                "main has independently changed this path")
        require(not MIGRATION.fullmatch(path) or file["status"] == "added", "rename, removal or unusual change")
        if before != current and path in NAV_PATHS:
            navigation_overlap = True
        if path in NAV_PATHS and current is not None:
            require(current[:2] == ("100644", "blob"), "navigation is not a regular file")
        require(after is not None and after[:2] == ("100644", "blob") and after[2] == file["sha"],
                "source is not the expected regular file")
        require((file["status"] == "added" and before is None)
                or (file["status"] == "modified" and before is not None
                    and before[:2] == ("100644", "blob")), "unexpected source mode")
        if "old_mode" in file:
            require(file["mode"] == after[0] and
                    (before is None and file["old_mode"] == "000000" and file["old_sha"] == "0" * 40
                     or before is not None and (file["old_mode"], file["old_sha"]) == (before[0], before[2])),
                    "raw Git diff disagrees with exact tree entries")
        result.append({"path": path, "mode": "100644", "type": "blob", "sha": after[2],
                       **({"ancestor": before[2]} if diverged else {})})
    return result, navigation_overlap


def blob_text(q, sha, cache):
    require(isinstance(sha, str) and SHA.fullmatch(sha), "invalid blob identity")
    key = ("blob-text", sha)
    if key not in cache:
        blob = q.api("GET", f"/git/blobs/{sha}")
        require(blob.get("encoding") == "base64" and blob.get("size", TEXT_MAX_BYTES + 1) <= TEXT_MAX_BYTES,
                "shared text is not bounded base64")
        try:
            raw = base64.b64decode("".join(blob["content"].split()), validate=True)
            content = raw.decode("utf-8")
        except (ValueError, KeyError, UnicodeError) as error:
            raise Ineligible("shared text is not valid UTF-8") from error
        digest = hashlib.sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest()
        require(len(raw) == blob["size"] and digest == sha and "\0" not in content,
                "shared text blob failed identity verification")
        require(len(content.splitlines()) <= TEXT_MAX_LINES, "shared text exceeds line bound")
        cache[key] = content
    return cache[key]


def merge_text(base, versions):
    """Combine exact nonoverlapping line edits against one common base; never guess conflict resolution."""
    lines = base.splitlines(keepends=True)
    edits = []
    for version in versions:
        other = version.splitlines(keepends=True)
        for tag, start, end, first, last in difflib.SequenceMatcher(
                None, lines, other, autojunk=False).get_opcodes():
            if tag == "equal":
                continue
            edit = (start, end, tuple(other[first:last]))
            if edit in edits:
                continue
            for old_start, old_end, _ in edits:
                # A shared insertion boundary or insertion into a replaced span is ambiguous.
                overlap = (max(start, old_start) < min(end, old_end)
                           or (start == end and old_start <= start <= old_end)
                           or (old_start == old_end and start <= old_start <= end))
                require(not overlap, "shared text edits overlap")
            edits.append(edit)
    output, pos = [], 0
    for start, end, replacement in sorted(edits):
        output.extend(lines[pos:start])
        output.extend(replacement)
        pos = end
    output.extend(lines[pos:])
    result = "".join(output)
    require(len(result.encode("utf-8")) <= TEXT_MAX_BYTES and len(result.splitlines()) <= TEXT_MAX_LINES,
            "merged shared text exceeds bounds")
    return result


def navigation_conflict_changes(q, pr, base, cache):
    """Prove an explicit conflict consists only of derived navigation overlap.

    Require complete raw Git changes against the trusted live main SHA in base and regular file modes. No
    overlapping authored record, code, registry edit, deletion or rename may
    use this exception. This proof never grants merge permission.
    """
    head = pr["head"]["sha"]
    require(SHA.fullmatch(base) and SHA.fullmatch(head) and pr["base"]["ref"] == "main",
            "navigation recovery requires exact head and base")
    require(local_store(q) is not None, "navigation recovery requires exact local Git")
    comparison = comparison_for(q, base, head)
    changed = comparison["files"]
    require(comparison["behind_by"] > 0 and comparison["ahead_by"] > 0
            and 0 < len(changed) == pr["changed_files"] <= file_limit(q),
            "navigation recovery requires complete divergent manifest")
    names = [f["filename"] for f in changed]
    require(len(set(names)) == len(names) and _scope.classify(names) == "legal"
            and REGISTER not in names and bool(set(names) & NAV_PATHS)
            and any(_scope.PROPOSITION.fullmatch(p) for p in names),
            "navigation recovery requires proposition and generated navigation changes")
    result, overlap = exact_member_inventory(q, base, head, comparison, cache, True, pr["number"])
    require(overlap, "no verified generated navigation overlap")
    return result


def repair_navigation_conflict(q, pr, owner, base):
    """Fast-forward an ordinary owner PR with an exact two-parent repaired tree."""
    require(q.candidates([pr]) and q.same_repo(pr) and q.owner_authored(pr, owner)
            and not q.publication_id(pr["head"]["ref"]) and pr.get("mergeable") is False,
            "navigation repair not eligible")
    number, head, branch = pr["number"], pr["head"]["sha"], pr["head"]["ref"]
    require(not branch.startswith(("legal-factory/", "merge-queue/")) and branch != "main",
            "protected or fenced branch")
    require(not q.unresolved_threads(number)
            and q.owner_merge_allowed(pr, owner, list(q.pages(f"/pulls/{number}/reviews"))),
            "navigation repair has unresolved review")
    cache = {}
    changes = navigation_conflict_changes(q, pr, base, cache)
    combined = coalesce_changes(q, base, changes, cache)
    root = tree_of(q, base, cache)
    tree = verified_tree(q, root, combined)
    fresh = q.api("GET", f"/pulls/{number}")
    ref = urllib.parse.quote("heads/" + branch, safe="/")
    require(q.main_sha() == base and q.candidates([fresh]) and q.same_repo(fresh)
            and q.owner_authored(fresh, owner) and fresh["base"]["ref"] == "main"
            and fresh["head"]["sha"] == head and fresh["head"]["ref"] == branch
            and not q.unresolved_threads(number)
            and q.owner_merge_allowed(fresh, owner, list(q.pages(f"/pulls/{number}/reviews")))
            and q.api("GET", f"/git/ref/{ref}")["object"]["sha"] == head,
            "navigation repair snapshot changed")
    new = q.api("POST", "/git/commits", {
        "message": "Merge main: regenerate derived proposition navigation",
        "tree": tree, "parents": [head, base]})["sha"]
    commit = q.api("GET", f"/git/commits/{new}")
    require(commit["tree"]["sha"] == tree and [p["sha"] for p in commit["parents"]] == [head, base],
            "navigation repair commit differs from plan")
    require(q.main_sha() == base and q.api("GET", f"/git/ref/{ref}")["object"]["sha"] == head,
            "navigation repair snapshot changed")
    q.api("PATCH", f"/git/refs/{ref}", {"sha": new, "force": False})
    q.notice(f"#{number}: regenerated navigation on {new[:12]}; fresh CI required")
    return new


def git_blob_id(raw):
    return hashlib.sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest()


def exact_blobs(q, shas, cache):
    missing = {sha for sha in shas if ("exact-blob", sha) not in cache}
    if missing:
        store = local_store(q)
        if store is not None:
            rows = git_call(store.read_blobs, missing)
        else:
            rows = {sha: blob_text(q, sha, cache).encode() for sha in missing}
        require(set(rows) == missing, "incomplete exact blob read")
        for sha, raw in rows.items():
            require(git_blob_id(raw) == sha, "exact blob identity mismatch")
            cache[("exact-blob", sha)] = raw
    return {sha: cache[("exact-blob", sha)] for sha in shas}


RECONCILIATIONS = "docs/legal-knowledge/review/history-reconciliations/"
REPAIRS = "docs/legal-knowledge/review/evidence-repairs/"


def legal_write_ids(path):
    if _scope.PROPOSITION.fullmatch(path):
        return {Path(path).stem}
    if _scope.LEGAL_RECORD.fullmatch(path):
        if path.startswith("docs/legal-knowledge/review/results/"):
            return {path}
        if path.startswith(("docs/legal-knowledge/review/assessments/",
                            "docs/legal-knowledge/review/temporal-attestations/",
                            RECONCILIATIONS, REPAIRS)):
            return {path, Path(path).stem}
    return set()


def record_refs(value):
    """Find explicit proposition, assessment, attestation, reconciliation, repair and result identities."""
    refs, todo = set(), [value]
    while todo:
        item = todo.pop()
        if isinstance(item, dict):
            todo.extend(item.keys())
            todo.extend(item.values())
        elif isinstance(item, list):
            todo.extend(item)
        elif isinstance(item, str) and (PROP_ID.fullmatch(item)
                or re.fullmatch(r"(?:qa|ta|hr|er)-[0-9a-f]{64}", item)
                or (_scope.LEGAL_RECORD.fullmatch(item)
                    and item.startswith(("docs/legal-knowledge/review/results/",
                                         "docs/legal-knowledge/review/assessments/",
                                         "docs/legal-knowledge/review/temporal-attestations/",
                                         RECONCILIATIONS, REPAIRS)))):
            refs.add(item)
    return refs


def decode_record(raw):
    try:
        value = json.loads(raw)
        require(isinstance(value, dict), "legal record is not an object")
        return value
    except (ValueError, UnicodeError, RecursionError) as error:
        raise Ineligible("invalid legal record in batch") from error


def pinned_proposition(path, record):
    """The proposition whose reviews a reconciliation or evidence repair pins."""
    for key in ("target",) if path.startswith(RECONCILIATIONS) else ("receipt", "proposal"):
        record = record.get(key) if isinstance(record, dict) else None
    pid = record.get("propositionId") if isinstance(record, dict) else None
    require(isinstance(pid, str) and PROP_ID.fullmatch(pid), "invalid legal record in batch")
    return pid


def member_dependency_check(q, members, cache):
    """Fence explicit cross-member legal record dependencies before CI/sync.

    Independent reviews of unchanged records can batch. A reference to a
    proposition, assessment, attestation or result written by another member
    cannot establish independence merely by merging both trees together.
    A history reconciliation pins every current review of its target, and an
    evidence repair pins one assessment and its evidence, so any record of
    another member about that same proposition also depends on it.
    """
    if len(members) < 2:
        return
    writes = [set().union(*(legal_write_ids(c["path"]) for c in member)) for member in members]
    if not any(writes):
        return
    relevant = [[c for c in member if _scope.PROPOSITION.fullmatch(c["path"])
                 or _scope.LEGAL_RECORD.fullmatch(c["path"])] for member in members]
    blobs = exact_blobs(q, {c["sha"] for member in relevant for c in member}, cache)
    member_refs, member_targets = [], []
    for member in relevant:
        refs, targets = set(), set()
        for change in member:
            key = ("legal-refs", change["sha"])
            if key not in cache:
                raw = blobs[change["sha"]]
                if change["path"].endswith(".jsonl"):
                    cache[key] = set().union(*(record_refs(decode_record(line))
                                               for line in raw.splitlines() if line.strip()))
                else:
                    cache[key] = record_refs(decode_record(raw))
            refs.update(cache[key])
            if change["path"].startswith((RECONCILIATIONS, REPAIRS)):
                targets.add(pinned_proposition(change["path"], decode_record(blobs[change["sha"]])))
        member_refs.append(refs)
        member_targets.append(targets)
    for i, refs in enumerate(member_refs):
        other = set().union(*(ids | targets for j, (ids, targets) in enumerate(zip(writes, member_targets))
                              if j != i))
        require(not refs & other, "cross-member legal proposition dependency")


def trusted_navigation(q, root, cache):
    """Verify the renderer and its only import against the exact base tree."""
    checkout = Path(__file__).resolve().parents[2]
    for path in NAV_CODE:
        actual = (checkout / path).read_bytes()
        require(entry(q, root, path, cache) == ("100644", "blob", git_blob_id(actual)),
                "trusted navigation code differs from integration base")
    scripts = checkout / "scripts"
    sys.path.insert(0, str(scripts))
    try:
        from legalfactory import navindex, priority
        require(Path(navindex.__file__).resolve() == scripts / "legalfactory/navindex.py"
                and Path(priority.__file__).resolve() == scripts / "legalfactory/priority.py",
                "unexpected navigation module origin")
        return navindex
    finally:
        sys.path.pop(0)


def base_navigation_inputs(q, base, cache):
    key = ("navigation-base", base)
    if key not in cache:
        root = tree_of(q, base, cache)
        renderer = trusted_navigation(q, root, cache)
        directory = entry(q, root, "docs/legal-knowledge/propositions", cache)
        require(directory is not None and directory[:2] == ("040000", "tree"),
                "missing proposition directory")
        store = local_store(q)
        require(store is not None, "navigation requires exact local Git")
        rows = git_call(store.entries, directory[2])
        paths = {}
        for name, row in rows.items():
            if name.startswith("lk-") and name.endswith(".json"):
                path = "docs/legal-knowledge/propositions/" + name
                require(_scope.PROPOSITION.fullmatch(path) and row["mode"] == "100644"
                        and row["type"] == "blob", "invalid proposition tree entry")
                paths[path] = row["sha"]
        require(0 < len(paths) <= 50000, "proposition inventory outside bound")
        register = entry(q, root, REGISTER, cache)
        require(register is not None and register[:2] == ("100644", "blob"), "missing register")
        paths[REGISTER] = register[2]
        # Retain only the previous verified corpus snapshot in this private
        # worker. Each new tree enumerates exact path/blob IDs again; unchanged
        # records can reuse parsed values without re-reading 8k checkout files.
        previous = getattr(store, "navigation_snapshot", None)
        prior_paths, prior_props, prior_register = previous if previous else ({}, {}, b"")
        props, missing = {}, {}
        for path, sha in paths.items():
            if path != REGISTER and prior_paths.get(path) == sha:
                props[Path(path).stem] = prior_props[Path(path).stem]
            elif path != REGISTER or prior_paths.get(path) != sha:
                missing[path] = sha
        checkout = Path(__file__).resolve().parents[2]
        for path, sha in missing.items():
            if ("exact-blob", sha) in cache:
                continue
            local = checkout / path
            if local.is_file() and not local.is_symlink() and local.stat().st_size <= 4 * 1024 * 1024:
                raw = local.read_bytes()
                if git_blob_id(raw) == sha:
                    cache[("exact-blob", sha)] = raw
        blobs = exact_blobs(q, set(missing.values()), cache)
        for path, sha in missing.items():
            if path == REGISTER:
                continue
            value = decode_record(blobs[sha])
            pid = Path(path).stem
            require(value.get("id") == pid, "proposition path/id mismatch")
            props[pid] = value
        register_bytes = blobs[register[2]] if REGISTER in missing else prior_register
        store.navigation_snapshot = paths, props, register_bytes
        cache[key] = renderer, props, register_bytes
        batch_diagnostic(q, "navigation_input_cache", base=base, total=len(props),
                         reused=len(props) - sum(p != REGISTER for p in missing),
                         loaded=len(missing))
    return cache[key]


def regenerate_navigation(q, base, changes, cache):
    require(not any(c["path"] == REGISTER for c in changes),
            "navigation register change requires ordinary merge")
    renderer, original, register = base_navigation_inputs(q, base, cache)
    props = dict(original)
    edits = [c for c in changes if _scope.PROPOSITION.fullmatch(c["path"])]
    blobs = exact_blobs(q, {c["sha"] for c in edits}, cache)
    for change in edits:
        value = decode_record(blobs[change["sha"]])
        pid = Path(change["path"]).stem
        require(value.get("id") == pid, "proposition path/id mismatch")
        props[pid] = value
    try:
        with tempfile.TemporaryDirectory(prefix="flie-queue-nav-") as directory:
            location = Path(directory) / REGISTER
            location.parent.mkdir(parents=True)
            location.write_bytes(register)
            output = renderer.build(directory, props)
    except (ValueError, TypeError, KeyError, OSError, AttributeError) as error:
        raise Ineligible("navigation regeneration failed") from error
    require(set(output) <= NAV_PATHS and "docs/legal-knowledge/propositions/README.md" in output,
            "unexpected generated navigation paths")
    root = tree_of(q, base, cache)
    result = []
    for path in sorted(NAV_PATHS):
        before = entry(q, root, path, cache)
        require(before is None or before[:2] == ("100644", "blob"), "navigation is not a regular file")
        if path not in output:
            require(before is None, "navigation layout transition requires ordinary merge")
            continue
        raw = output[path]
        require(len(raw) <= 4 * 1024 * 1024, "generated navigation exceeds bound")
        if before is None or git_blob_id(raw) != before[2]:
            result.append({"path": path, "mode": "100644", "type": "blob", "content": raw.decode()})
    return result


def merge_application(q, base, path, group, cache):
    """Merge each member's edits of one file onto main's exact content, in group order, with Git's three-way merge.

    Owner decision of 23 December 2026: application PRs may share files in a group when Git merges them without a
    conflict. This only builds the candidate tree; the group still needs full CI on that exact tree. None means that
    main already has the result.
    """
    store = local_store(q)
    current = entry(q, tree_of(q, base, cache), path, cache)
    require(store is not None and current is not None and current[:2] == ("100644", "blob"),
            "application edits conflict")
    ancestors = [change.get("ancestor", current[2]) for change in group]
    blobs = exact_blobs(q, {current[2], *ancestors, *(change["sha"] for change in group)}, cache)
    content = blobs[current[2]]
    for ancestor, change in zip(ancestors, group):
        try:
            content = store.merge_file(blobs[ancestor], content, blobs[change["sha"]])
        except (ValueError, OSError) as error:
            batch_diagnostic(q, "application_conflict", base=base, path=path[:240], count=len(group))
            raise Ineligible("application edits conflict") from error
    try:
        text = content.decode("utf-8")
    except UnicodeError as error:
        raise Ineligible("application edits conflict") from error
    if git_blob_id(content) == current[2]:
        return None
    return {"path": path, "mode": "100644", "type": "blob", "content": text}


def require_new_migration_numbers(q, base, paths, cache):
    """Two PRs can add different files with the same number, which Git merges without a conflict."""
    numbers = [match.group(1) for match in map(MIGRATION.fullmatch, paths) if match]
    if not numbers:
        return
    used = set()
    store = local_store(q)
    if store is not None:
        directory = entry(q, tree_of(q, base, cache), MIGRATIONS, cache)
        if directory is not None:
            used = {name[:4] for name in git_call(store.entries, directory[2])}
    require(len(set(numbers)) == len(numbers) and not set(numbers) & used,
            "application migration number is already used")


def coalesce_changes(q, base, changes, cache, preview=False):
    """Retain exact source blobs except explicitly derived navigation and shared text."""
    regenerate = any(_scope.PROPOSITION.fullmatch(c["path"]) for c in changes)
    if regenerate:
        require(not any(c["path"] == REGISTER for c in changes),
                "navigation register change requires ordinary merge")
    by_path = {}
    for change in changes:
        path = change["path"]
        by_path.setdefault(path, []).append(change)
    # Check every ancestor against the complete path set, not just adjacent names.
    for path in by_path:
        parts = path.split("/")
        require(not any("/".join(parts[:i]) in by_path for i in range(1, len(parts))),
                "source PR directory paths overlap")
    result = []
    require_new_migration_numbers(q, base, list(by_path), cache)
    application = any(application_code(path) for path in by_path)
    for path, group in by_path.items():
        if regenerate and path in NAV_PATHS:
            continue  # never line-merge generated indexes
        if (application and application_merge_path(path) and not MIGRATION.fullmatch(path)
                and (len(group) > 1 or "ancestor" in group[0]) and local_store(q) is not None):
            merged = merge_application(q, base, path, group, cache)
            if merged is not None:
                result.append(merged)
            continue
        if len(group) == 1:
            result.append(group[0])
            continue
        if path not in SHARED_TEXT:
            batch_diagnostic(q, "overlap", base=base, path=path[:240], count=len(group))
        require(path in SHARED_TEXT, "source PR paths overlap")
        ancestor = entry(q, tree_of(q, base, cache), path, cache)
        require(ancestor is not None and ancestor[:2] == ("100644", "blob"),
                "shared text must exist as a regular file on current main")
        content = merge_text(blob_text(q, ancestor[2], cache),
                             [blob_text(q, change["sha"], cache) for change in group])
        result.append({"path": path, "mode": "100644", "type": "blob", "content": content})
    if regenerate and not preview:
        result.extend(regenerate_navigation(q, base, result, cache))
    return result


def combined_changes(q, data, owner):
    cache, changes, members = {}, [], []
    for number, head in data["members"]:
        pr = q.api("GET", f"/pulls/{number}")
        require(pr["head"]["sha"] == head, "source head changed")
        additions = member_changes(q, pr, owner, data["base"], cache)
        members.append(additions)
        changes.extend(additions)
        require(len(changes) <= file_limit(q), "group exceeds file bound")
    require(supported_paths([c["path"] for c in changes]),
            "combined group mixes code with legal records or unsupported paths")
    require_legal_when_inherited(cache, [head for _, head in data["members"]], [c["path"] for c in changes])
    member_dependency_check(q, members, cache)
    return tree_of(q, data["base"], cache), coalesce_changes(q, data["base"], changes, cache)


def verified_tree(q, root, changes, *, existing_commit=False):
    store = local_store(q)
    expected = git_call(store.combined_tree, root, changes) if store is not None else None
    if existing_commit and expected is not None:
        # Final reconciliation independently reconstructs the tree locally.
        # The immediately following commit_matches() compares it with the
        # existing GitHub commit's tree and ordered parents. Recreating the
        # same remote tree here adds a write without strengthening that proof.
        return expected
    actual = group_write(q, "POST", "/git/trees", {"base_tree": root, "tree": changes}, "CREATE_TREE")["sha"]
    require(expected is None or actual == expected, "GitHub combined tree differs from local Git tree")
    return actual


def expected_tree(q, data, owner):
    root, changes = combined_changes(q, data, owner)
    return verified_tree(q, root, changes)


def commit_matches(q, head, data, tree):
    commit = q.api("GET", f"/git/commits/{head}")
    return ([p["sha"] for p in commit["parents"]] == [data["base"]] + [m[1] for m in data["members"]]
            and commit["tree"]["sha"] == tree)


def group_pr(pr, q):
    return (pr["head"]["ref"].startswith(PREFIX) and q.same_repo(pr)
            and (pr.get("user") or {}).get("login") == BOT)


def close(q, pr, why, infrastructure=None):
    q.notice(f"Merge group #{pr['number']} abandoned: {why}; source PRs stay queued")
    details = ({"reason": infrastructure.reason, "stage": infrastructure.stage}
               if infrastructure is not None else {"reason": admission_reason(Ineligible(why))})
    details["head"] = (pr.get("head") or {}).get("sha")
    try:
        data = parse(pr)
    except (Ineligible, KeyError, TypeError):
        pass
    else:
        details.update(base=data["base"], members=[n for n, _ in data["members"]])
    batch_diagnostic(q, "abandon_requested", group=pr["number"], **details)
    q.api("PATCH", f"/pulls/{pr['number']}", {"state": "closed"})
    batch_diagnostic(q, "abandoned", group=pr["number"], **details)
    return "fallback"


def prior_groups(q, name):
    owner = q.REPO.split("/")[0]
    query = urllib.parse.urlencode({"state": "all", "head": f"{owner}:{name}", "base": "main"})
    return list(q.pages("/pulls?" + query))


def may_defer(q, pr, skipped):
    """Never bypass priority for optional batching; bound ordinary deferrals durably."""
    if "queue:priority" in q.labels(pr) or len(skipped) >= MAX_DEFERRED:
        return False
    comments = q.pages(f"/issues/{pr['number']}/comments")
    return sum((c.get("user") or {}).get("login") == BOT
               and (c.get("body") or "").startswith(DEFER_MARKER) for c in comments) < MAX_OVERTAKES


def record_deferrals(q, skipped):
    # Write before group creation: a crash can lose a batching opportunity, but
    # cannot reset fairness. A previous group attempt counts even if it failed.
    for pr in skipped:
        if not may_defer(q, pr, []):
            return False
    for pr in skipped:
        comment_deferral(q, pr)
    return True


def comment_deferral(q, pr):
    q.api("POST", f"/issues/{pr['number']}/comments", {
        "body": DEFER_MARKER + f"\nA compatible integration batch overtakes this PR. That can happen at most {MAX_OVERTAKES} times; "
        "after that, batches respect its place in the queue."})


def record_prepared_overtakes(q, listed, data, deferred):
    """Count the overtaking that the final scan no longer sees.

    Preparation synchronizes the members, and ranking then puts these current heads
    before an older PR that is still behind main. The scan reaches a full group without
    skipping that PR, so it was passed without a limit. The invested group still goes;
    the count makes the fairness fence stop the next preparation in time.
    """
    members = {number for number, _ in data["members"]}
    counted = {pr["number"] for pr in deferred}
    queued = q.candidates([p for p in listed if "queue:blocked" not in q.labels(p)])
    last = max((i for i, pr in enumerate(queued) if pr["number"] in members), default=0)
    for pr in queued[:last]:
        if pr["number"] not in members | counted and may_defer(q, pr, []):
            comment_deferral(q, pr)


def structural_rejections(q):
    # Per-worker, negative-only cache. No mutable readiness, CI, review, label,
    # permission or API failure is cached; final admission always revalidates.
    if not hasattr(q, "_batch_structural_rejections"):
        q._batch_structural_rejections = OrderedDict()
    return q._batch_structural_rejections


def structural_key(base, pr):
    return base, pr["head"]["sha"]


def remember_structural(q, base, pr, error):
    reason = admission_reason(error)
    if reason in STRUCTURAL_REJECTIONS:
        cache = structural_rejections(q)
        key = structural_key(base, pr)
        cache[key] = reason
        cache.move_to_end(key)
        while len(cache) > STRUCTURAL_CACHE_LIMIT:
            cache.popitem(last=False)


def scan_once(q, listed, owner, base, size, preparing=False, required_first=None, skip_anchor=None,
              ordering=None):
    """Bounded ordered search; all selected heads still undergo exact admission."""
    queued = q.candidates([p for p in listed if "queue:blocked" not in q.labels(p)])
    cache, selected, changes, skipped = {}, [], [], []
    members = []
    committed_skips = []
    profiles = []
    rejected = structural_rejections(q)
    if required_first is not None and (base, required_first[1]) in rejected:
        batch_diagnostic(q, "reserved_structural_shortfall", base=base, pr=required_first[0],
                         head=required_first[1], reason=rejected[(base, required_first[1])])
        return [], []
    if sum(structural_key(base, p) not in rejected for p in queued) < 2:
        # No possible group even if every remaining mutable gate turns green.
        # Do not consume a fairness deferral or repeat prepare/CI API reads.
        if len(queued) >= 2:
            batch_diagnostic(q, "structural_shortfall", base=base, candidates=len(queued),
                             cachedRejected=sum(structural_key(base, p) in rejected for p in queued))
        return [], []
    # The alternate cohort uses the same listing and base; ranking is only
    # a hint. Reuse it for that immediate alternate scan, never the fresh
    # member, review or exact CI checks and never across separate polls.
    if ordering is not None and "ordered" in ordering:
        ordered = ordering["ordered"]
    else:
        rank = getattr(q, "rank_at_base", None)
        ordered = rank(queued, base) if rank is not None else q.in_flight_first(queued)
        if ordering is not None:
            ordering["ordered"] = ordered
    if required_first is not None:
        number, head = required_first
        reserved = [p for p in ordered if p["number"] == number and p["head"]["sha"] == head]
        if len(reserved) != 1:
            return [], []
        ordered = reserved + [p for p in ordered if p["number"] != number]
    if ordering is not None and "pressure" in ordering:
        pressure = ordering["pressure"]
    else:
        pressure = workload_capacity(q)
        if ordering is not None:
            ordering["pressure"] = pressure
    for item in ordered[:LOOKAHEAD]:
        # Cached rejects can use the listed exact head only to decline batching.
        # A changed head is re-evaluated, and positive admission always reads
        # fresh metadata. Fairness still applies to every skipped candidate.
        reason = rejected.get(structural_key(base, item))
        pr = item if reason else q.api("GET", f"/pulls/{item['number']}")
        if required_first is not None and not selected and (pr["number"], pr["head"]["sha"]) != required_first:
            return [], []
        # An eventually consistent open-PR listing can retain members that
        # just closed (especially after an integration merge). A fresh PR
        # read proving withdrawal is not a fairness deferral. Do not let an
        # obsolete durable deferral marker or priority label fence later work.
        # The reserved exact head, however, must always survive revalidation.
        if not reason and (pr.get("state") == "closed" or not q.candidates([pr])
                           or "queue:blocked" in q.labels(pr)):
            if required_first is not None and not selected:
                return [], []
            batch_diagnostic(q, "withdrawn_candidate_skipped", pr=pr["number"],
                             head=pr["head"]["sha"], base=base)
            continue
        try:
            if skip_anchor == (pr["number"], pr["head"]["sha"]):
                # The alternate cohort may overtake the singleton only through
                # the same durable fairness gate as every other skipped PR.
                if "queue:priority" in q.labels(pr) or not may_defer(q, pr, skipped):
                    break
                skipped.append(pr)
                continue
            if reason:
                batch_diagnostic(q, "cached_structural_rejection", pr=pr["number"],
                                 head=pr["head"]["sha"], base=base, reason=reason)
                if required_first is not None and not selected:
                    break
                if not may_defer(q, pr, skipped):
                    break
                skipped.append(pr)
                continue
            try:
                additions = member_changes(q, pr, owner, base, cache, preparing=preparing)
            except Ineligible as error:
                remember_structural(q, base, pr, error)
                raise
            profile = workload_profile(pr, additions, cache.get(("workload-ci", pr["head"]["sha"]), ()))
            hard_limit = file_limit(q)
            if not workload_admits(profiles, profile, pressure, hard_limit):
                mode, cost = workload_estimate(profiles + [profile])
                batch_diagnostic(q, "workload_rejection", pr=pr["number"], base=base,
                                 mode=mode, estimatedSeconds=cost, pressure=pressure,
                                 budgetSeconds=workload_budget(mode, pressure),
                                 fileCount=sum(len(p["paths"]) for p in profiles + [profile]),
                                 fileCap=hard_limit, independentSeconds=independent_workload(profiles + [profile]),
                                 previousEstimate=workload_estimate(profiles)[1] if profiles else 0,
                                 marginal=profile["marginal"], observedSeconds=profile["observed"])
                raise Ineligible("group exceeds adaptive workload budget or reduces predicted throughput")
            require(supported_paths([c["path"] for c in changes + additions]),
                    "combined group mixes code with legal records or unsupported paths")
            require_legal_when_inherited(cache, [p["head"]["sha"] for p in selected + [pr]],
                                         [c["path"] for c in changes + additions])
            member_dependency_check(q, members + [additions], cache)
            coalesce_changes(q, base, changes + additions, cache, preview=True)
        except (Ineligible, urllib.error.HTTPError) as error:
            q.notice(f"#{pr['number']}: not batching ({error})")
            batch_diagnostic(q, "rejected", pr=pr["number"], head=pr["head"]["sha"], base=base,
                             preparing=preparing, reason=admission_reason(error),
                             selected=[p["number"] for p in selected])
            if required_first is not None and not selected:
                break  # never overtake the reserved exact head
            if not may_defer(q, pr, skipped):
                q.notice(f"#{pr['number']}: batch fairness fence; ordinary queue gets its turn")
                break
            skipped.append(pr)
            continue
        selected.append(pr)
        profiles.append(profile)
        members.append(additions)
        changes.extend(additions)
        committed_skips = list(skipped)
        if len(selected) == size:
            break
    estimate = workload_estimate(profiles)[1] if profiles else 0
    q.notice(f"Batch admission: predicted_seconds={estimate} capacity_percent={pressure} "
             f"candidates={len(queued)} selected={len(selected)} "
             f"deferred={len(committed_skips)} files={len(changes)} preparing={preparing}")
    batch_diagnostic(q, "scan", base=base, preparing=preparing, capacity=size,
                     candidates=len(queued), selected=[p["number"] for p in selected],
                     deferred=[p["number"] for p in committed_skips], estimatedSeconds=estimate,
                     fileCount=len(changes), pressure=pressure)
    return selected, committed_skips


def scan(q, listed, owner, base, size, preparing=False, required_first=None):
    """Suppress only repeated unsuccessful optional scans on the same live identity.

    No successful cohort is cached. Membership, head, base, mode, reserved
    head, label/order and listing metadata changes invalidate the hint.
    Hidden CI/review changes are rechecked after at most two skipped scans
    or 30 seconds; ordinary admission remains available in the meantime.
    """
    if not getattr(q, "BATCH_NEGATIVE_SCAN_ENABLED", False):
        return scan_uncached(q, listed, owner, base, size, preparing, required_first)
    signature = tuple((p["number"], p["head"]["sha"], p["head"]["ref"],
                       (p["head"].get("repo") or {}).get("full_name"),
                       tuple(sorted(q.labels(p))), p.get("updated_at"),
                       p.get("mergeable"), p.get("mergeable_state"))
                      for p in q.candidates(listed))
    key = (base, owner, size, preparing, required_first, signature)
    cache = getattr(q, "_batch_negative_scans", None)
    if cache is None:
        cache = q._batch_negative_scans = OrderedDict()
    started = time.monotonic()
    hint = cache.pop(key, None)
    if hint is not None:
        first, skips = hint
        age = started - first
        if 0 <= age < NEGATIVE_SCAN_MAX_SECONDS and skips < NEGATIVE_SCAN_MAX_SKIPS:
            cache[key] = (first, skips + 1)
            batch_diagnostic(q, "negative_scan_skipped", base=base, preparing=preparing,
                             reason="UNCHANGED_NEGATIVE_SCAN", count=skips + 1,
                             elapsedSeconds=int(age), candidates=len(signature))
            return [], []
    selected, deferred = scan_uncached(q, listed, owner, base, size, preparing, required_first)
    if len(selected) < 2:
        cache[key] = (time.monotonic(), 0)
        while len(cache) > NEGATIVE_SCAN_MAX_ENTRIES:
            cache.popitem(last=False)
    return selected, deferred


def scan_uncached(q, listed, owner, base, size, preparing=False, required_first=None):
    ordering = {}
    selected, skipped = scan_once(q, listed, owner, base, size, preparing, required_first, ordering=ordering)
    # A greedy singleton may have the wrong workload class or overlap with
    # every other candidate. Try at most one alternate cohort, only if the
    # singleton can be deferred and there are at least two other candidates.
    # A reserved exact head and a priority singleton are never displaced.
    if required_first is not None or len(selected) != 1:
        return selected, skipped
    anchor = selected[0]
    queued = q.candidates([p for p in listed if "queue:blocked" not in q.labels(p)])
    if len(queued) < 3 or "queue:priority" in q.labels(anchor) or not may_defer(q, anchor, []):
        return selected, skipped
    alternate, deferred = scan_once(q, listed, owner, base, size, preparing,
                                    skip_anchor=(anchor["number"], anchor["head"]["sha"]), ordering=ordering)
    if len(alternate) >= 2 and any(p["number"] == anchor["number"] for p in deferred):
        batch_diagnostic(q, "alternate_cohort", base=base, preparing=preparing,
                         anchor=anchor["number"], selected=[p["number"] for p in alternate],
                         deferred=[p["number"] for p in deferred])
        return alternate, deferred
    return selected, skipped


def choose(q, listed, owner, base, size, deferred=None, required_first=None):
    selected, skipped = scan(q, listed, owner, base, size, required_first=required_first)
    if len(selected) < 2:
        return None
    if deferred is not None:
        deferred.extend(skipped)
    return manifest(base, [[p["number"], p["head"]["sha"]] for p in selected])


def untried_prefix(q, data):
    """Use durable PR tombstones to halve failed groups, never overtake the leading member.

    The base and ordered exact heads are part of the group identity. A closed,
    unmerged group on this snapshot is not attempted again, even after restart.
    A two-member failure returns control to the single-PR queue.
    """
    while len(data["members"]) >= 2:
        previous = prior_groups(q, branch(data))
        if not previous:
            return data
        # An active or already merged group is not a failed validation to split.
        if any(pr.get("state") != "closed" or pr.get("merged_at") for pr in previous):
            return None
        length = len(data["members"])
        if length == 2:
            q.notice("Two-member group previously abandoned; process leading PR individually")
            return None
        smaller = max(2, length // 2)
        q.notice(f"Previously abandoned {length}-member group; trying ordered prefix of {smaller}")
        data = manifest(data["base"], data["members"][:smaller])
    return None


def group_write(q, method, path, payload, operation):
    """Identify the failed write without logging credentials or arbitrary API bodies."""
    try:
        return q.api(method, path, payload)
    except urllib.error.HTTPError as error:
        # Only emit known, fixed diagnostic classifications; API response text is
        # untrusted and may contain private details. Keep the GitHub request ID.
        detail = error.read(8192).decode(errors="replace").lower() if error.fp else ""
        if "not permitted to create or approve pull requests" in detail:
            reason = "ACTIONS_PR_CREATION_DISABLED"
        elif "resource not accessible by integration" in detail:
            reason = "INTEGRATION_PERMISSION_DENIED"
        elif "rate limit" in detail:
            reason = "API_RATE_LIMIT"
        else:
            reason = "UNCLASSIFIED_HTTP_ERROR"
        request_id = (error.headers.get("x-github-request-id", "") if error.headers else "")
        if not re.fullmatch(r"[A-Za-z0-9:.-]{1,100}", request_id):
            request_id = "unknown"
        q.notice(f"Batch infrastructure failure: operation={operation} http={error.code} "
                 f"reason={reason} request_id={request_id}")
        raise


def start(q, data, owner):
    name = branch(data)
    if prior_groups(q, name):
        return "fallback"  # durable tombstone; a failed identical group is never retried
    tree = expected_tree(q, data, owner)
    if q.main_sha() != data["base"]:
        return "fallback"
    if equivalent_speculation(q, data, tree):
        q.notice("Speculative successor tree confirmed exactly; fresh combined-head CI remains mandatory")
    if q.main_sha() != data["base"]:
        return "fallback"
    ref = f"refs/heads/{name}"
    try:
        head = q.api("GET", f"/git/ref/heads/{name}")["object"]["sha"]
    except urllib.error.HTTPError as error:
        if error.code != 404:
            raise
        head = group_write(q, "POST", "/git/commits", {
            "message": "Flie merge group: " + ", ".join(f"#{n}" for n, _ in data["members"]),
            "tree": tree, "parents": [data["base"]] + [m[1] for m in data["members"]]},
            "CREATE_COMMIT")["sha"]
        group_write(q, "POST", "/git/refs", {"ref": ref, "sha": head}, "CREATE_REF")
    else:
        q.notice("Reusing existing integration ref; exact commit verification follows")
    require(commit_matches(q, head, data, tree), "existing group ref does not match expected tree")
    if q.main_sha() != data["base"]:
        return "fallback"
    pr = group_write(q, "POST", "/pulls", {
        "title": "Merge group: " + ", ".join(f"#{n}" for n, _ in data["members"]),
        "head": name, "base": "main", "body": body(data), "draft": False}, "CREATE_PR")
    require(group_pr(pr, q) and pr["head"]["sha"] == head, "group PR creation mismatch")
    q.notice(f"Created merge group #{pr['number']} with {len(data['members'])} source PRs")
    batch_diagnostic(q, "created", group=pr["number"], base=data["base"], head=head, tree=tree,
                     members=[n for n, _ in data["members"]])
    return "busy"


# An optional source preflight must not sleep for 30 seconds per missing run.
# Keep bounded exact-head dispatch receipts in the worker, never as validation.
SOURCE_DISPATCH_VISIBILITY_SECONDS = 30
SOURCE_DISPATCH_LIMIT = 128
ORIGINAL_RUN_VISIBILITY_SECONDS = 120


def original_run_propagating(q, pr, workflow, nonblocking):
    """Bounded visibility grace, never approval or a substitute green run.

    Integration PRs use their durable creation timestamp, so restarting a
    worker cannot extend the window. Newly synchronized source heads may be
    older PRs; optional preparation uses a bounded exact-head observation.
    """
    if pr["head"]["ref"].startswith(PREFIX):
        try:
            created = datetime.datetime.fromisoformat(pr["created_at"].replace("Z", "+00:00"))
            age = (q.now() - created).total_seconds()
            return 0 <= age < ORIGINAL_RUN_VISIBILITY_SECONDS
        except (KeyError, TypeError, ValueError, AttributeError):
            return False
    if not nonblocking:
        return False
    receipts = getattr(q, "_batch_original_visibility", None)
    if receipts is None:
        receipts = q._batch_original_visibility = OrderedDict()
    key = (pr["number"], pr["head"]["sha"], workflow)
    if key not in receipts:
        if len(receipts) >= SOURCE_DISPATCH_LIMIT:
            return False
        receipts[key] = q.now()
    age = (q.now() - receipts[key]).total_seconds()
    return 0 <= age < ORIGINAL_RUN_VISIBILITY_SECONDS


def group_ci(q, pr, workflow, nonblocking=False):
    head, ref = pr["head"]["sha"], pr["head"]["ref"]
    runs = q.api("GET", f"/actions/workflows/{workflow}/runs?head_sha={head}&per_page=100")["workflow_runs"]
    state, runs, hidden = q.ci_approval_state(pr, pr["base"]["sha"], runs, workflow)
    if workflow == "ci.yml" and state == "success":
        remember_ci_duration(q, runs, head)
    batch_diagnostic(q, "validation", pr=pr["number"], head=head, workflow=workflow, state=state)
    if state == "hidden":
        batch_diagnostic(q, "hidden_approval", pr=pr["number"], head=head, workflow=workflow, suites=hidden)
        if original_run_propagating(q, pr, workflow, nonblocking):
            batch_diagnostic(q, "visibility_wait", pr=pr["number"], head=head, workflow=workflow,
                             reason="ORIGINAL_PR_RUN_NOT_LISTED")
            return "busy"  # never dispatch while an original suite is unresolved
        raise _recovery.InfrastructureFailure("APPROVE_CI", "ORIGINAL_PR_RUN_NOT_LISTED")
    if state == "held":
        if not q.approve_held_ci(pr, runs):
            if original_run_propagating(q, pr, workflow, nonblocking):
                return "busy"
            raise _recovery.InfrastructureFailure("APPROVE_CI", "ORIGINAL_PR_RUN_NOT_LISTED")
        return "busy"
    if state == "missing":
        if ref.startswith(PREFIX) and original_run_propagating(q, pr, workflow, False):
            batch_diagnostic(q, "visibility_wait", pr=pr["number"], head=head, workflow=workflow,
                             reason="ORIGINAL_PR_RUN_PROPAGATING")
            return "busy"
        if nonblocking or ref.startswith(PREFIX):
            receipts = getattr(q, "_batch_source_dispatches", None)
            if receipts is None:
                receipts = q._batch_source_dispatches = OrderedDict()
            key = (workflow, ref, head)
            if key in receipts:
                age = (q.now() - receipts[key]).total_seconds()
                if age >= SOURCE_DISPATCH_VISIBILITY_SECONDS:
                    raise _recovery.InfrastructureFailure("DISPATCH_WORKFLOW", "DISPATCH_NOT_VISIBLE")
                return "busy"
            if len(receipts) >= SOURCE_DISPATCH_LIMIT:
                # Do not evict an exact-head dispatch fence to start more runs.
                raise _recovery.InfrastructureFailure("DISPATCH_WORKFLOW", "DISPATCH_BUDGET_EXHAUSTED")
            # Record before the POST: a lost response must not cause another
            # dispatch in the same worker. A future sweep still reads live CI.
            receipts[key] = q.now()
            q.api("POST", f"/actions/workflows/{workflow}/dispatches", {"ref": ref})
            return "busy"
        q.api("POST", f"/actions/workflows/{workflow}/dispatches", {"ref": ref})
        # The Actions listing can lag a dispatch. Do not start another run in
        # the next poll if this dispatch is not yet visible.
        for _ in range(6):
            observed = q.api("GET", f"/actions/workflows/{workflow}/runs?head_sha={head}&per_page=100")[
                "workflow_runs"]
            observed_state, _, _ = q.ci_approval_state(pr, pr["base"]["sha"], observed, workflow)
            if observed_state == "hidden":
                raise _recovery.InfrastructureFailure("APPROVE_CI", "ORIGINAL_PR_RUN_NOT_LISTED")
            if observed_state != "missing":
                return "busy"
            q.sleep(5)
        raise _recovery.InfrastructureFailure("DISPATCH_WORKFLOW", "DISPATCH_NOT_VISIBLE")
    if state == "pending":
        run = q.latest_run(runs, head, ref)
        # Same exact-attempt waiting policy as the ordinary queue. A queued
        # aggregate check can follow several completed validation jobs.
        reservation = _recovery.ci_wait_decision(run, q.now(), q.CI_QUEUE_WAIT_MINUTES,
                                                 q.CI_STUCK_MINUTES, q.api)
        if (reservation["reason"] == "CI_RUNNER_WAIT_EXHAUSTED" and ref.startswith(PREFIX)
                and reservation["idleSeconds"] <= GROUP_RUNNER_WAIT_MINUTES * 60):
            reservation = dict(reservation, reason="CI_GROUP_RUNNER_WAIT", expired=False,
                               limitMinutes=GROUP_RUNNER_WAIT_MINUTES)
        batch_diagnostic(q, "validation_run", pr=pr["number"], head=head,
                         base=pr["base"]["sha"], workflow=workflow, state=state,
                         runId=run.get("id"), runAttempt=run.get("run_attempt") or 1,
                         status=run.get("status"), **reservation)
        if reservation["expired"]:
            batch_diagnostic(q, "validation_reservation_expired", pr=pr["number"], head=head,
                             base=pr["base"]["sha"], workflow=workflow, status=run["status"],
                             runId=run.get("id"), runAttempt=run.get("run_attempt") or 1, **reservation)
            raise _recovery.InfrastructureFailure("COMBINED_CI", reservation["reason"])
        capture = getattr(q, "_batch_pending_ci_capture", None)
        if capture is not None and workflow == "ci.yml" and nonblocking:
            capture[pr["number"]] = (head, ref, run["id"], run.get("run_attempt") or 1, run["status"])
        return "busy"
    if state == "failed":
        run = q.latest_run(runs, head, ref)
        kind, _ = q.run_failure(run)
        if kind == "infrastructure" and (run.get("run_attempt") or 1) <= q.INFRA_RETRIES:
            q.api("POST", f"/actions/runs/{run['id']}/rerun-failed-jobs")
            return "busy"
        if kind in ("infrastructure", "not-started"):
            raise _recovery.InfrastructureFailure("COMBINED_CI", "CI_" + kind.upper().replace("-", "_"))
    return state


def lr7_paths(paths):
    """Match the legal-data trigger of legal-quality.yml, conservatively including legal research."""
    return any(path.startswith(("docs/legal-knowledge/propositions/", "docs/legal-knowledge/review/",
                                "docs/legal-knowledge/generated/", "docs/regulations"))
               for path in paths) or _scope.classify(paths) != "markdown"


def group_needs_lr7(q, pr):
    # Missing, partial or ambiguous file information must not suppress validation.
    store = local_store(q)
    if store is not None:
        try:
            files = comparison_for(q, pr["base"]["sha"], pr["head"]["sha"])["files"]
        except (Ineligible, KeyError):
            return True
    else:
        files = list(q.pages(f"/pulls/{pr['number']}/files"))
    if not files or len(files) != pr.get("changed_files"):
        return True
    paths = [file.get("filename") for file in files]
    if not all(isinstance(path, str) and path for path in paths) or len(set(paths)) != len(paths):
        return True
    return lr7_paths(paths)


def combined_validation(q, pr, needs_lr7):
    """Start/approve both validation workflows before waiting for either to finish."""
    state = group_ci(q, pr, "ci.yml")
    require(state in ("busy", "success"), "combined CI failed")
    if needs_lr7:
        legal = group_ci(q, pr, "legal-quality.yml")
        require(legal in ("busy", "success"), "combined LR7 reconciliation failed")
        if legal == "busy":
            return "busy"
    return state


def poll_member_current(q, number, head, owner, listed):
    """The current paginated list can prove basic membership for a pending poll only.

    Ambiguous or negative list snapshots are re-read; final admission always
    re-reads the individual PR and enforces the full mergeability/review/CI gates.
    """
    matches = [p for p in (listed or ()) if p["number"] == number]
    if len(matches) == 1:
        item = matches[0]
        if (q.candidates([item]) and q.same_repo(item) and q.queue_label_authorized(item, owner)
                and "queue:blocked" not in q.labels(item) and item["head"]["sha"] == head
                and item.get("mergeable") is not False):
            return True
    source = q.api("GET", f"/pulls/{number}")
    return eligible(q, source, owner) and source["head"]["sha"] == head


def reconcile_group(q, pr, owner, owner_token, listed=None):
    try:
        data = parse(pr)
        require(pr["state"] == "open" and not pr["draft"] and pr["base"]["ref"] == "main",
                "group withdrawn")
        require(q.main_sha() == data["base"], "main advanced")
        require(not q.unresolved_threads(pr["number"]), "group has unresolved conversations")
        require(q.owner_merge_allowed(pr, BOT, list(q.pages(f"/pulls/{pr['number']}/reviews"))),
                "group has outstanding changes requested")
        # Check membership/head on every poll without repeating N detail reads
        # while both workflows are running. Full fresh validation below is unchanged.
        for number, head in data["members"]:
            require(poll_member_current(q, number, head, owner, listed),
                    "source membership or head changed")
        needs_lr7 = group_needs_lr7(q, pr)
        if combined_validation(q, pr, needs_lr7) == "busy":
            return "busy"
        root, changes = combined_changes(q, data, owner)
        # Independently re-evaluate the exact combined tree. A partial or inaccurate
        # file listing cannot bypass the original LR7 requirement.
        if not needs_lr7 and lr7_paths([c["path"] for c in changes]):
            state = group_ci(q, pr, "legal-quality.yml")
            if state == "busy":
                return "busy"
            require(state == "success", "combined LR7 reconciliation failed")
        tree = verified_tree(q, root, changes, existing_commit=True)
        head = pr["head"]["sha"]
        require(commit_matches(q, head, data, tree), "combined commit differs from exact planned tree")
        fresh = q.api("GET", f"/pulls/{pr['number']}")
        require(group_pr(fresh, q) and fresh["head"]["sha"] == head and parse(fresh) == data
                and fresh["state"] == "open" and not fresh["draft"] and fresh["base"]["ref"] == "main",
                "group changed during validation")
        if fresh.get("mergeable") is None:
            return "busy"
        require(fresh.get("mergeable") is True and fresh["mergeable_state"] in ("clean", "blocked"),
                "group not mergeable")
        require(not q.unresolved_threads(fresh["number"])
                and q.owner_merge_allowed(fresh, BOT, list(q.pages(f"/pulls/{fresh['number']}/reviews"))),
                "group review changed")
        sources = []
        for number, sha in data["members"]:
            source = q.api("GET", f"/pulls/{number}")
            sources.append(source)
            require(eligible(q, source, owner) and source["head"]["sha"] == sha
                    and not q.unresolved_threads(number)
                    and q.queue_merge_allowed(source, owner, list(q.pages(f"/pulls/{number}/reviews")))
                    and (q.ci_approval_state(source, data["base"], q.ci_runs(sha))[0] == "success"
                         or inherited_ci(q, source, data["base"]) is not None),
                    "source eligibility, CI or review changed")
        require(q.main_sha() == data["base"], "main changed before merge")
        # Same restricted review-only App; every constituent is queue-authorized.
        # GitHub's strict required CI and other core rules still enforce the merge of the group head.
        final_state, final_runs, _ = q.ci_approval_state(fresh, data["base"], q.ci_runs(head))
        require(final_state == "success", "combined CI disappeared or approval is unresolved")
        run = q.latest_run(final_runs, head, fresh["head"]["ref"])
        require(run is not None, "combined CI disappeared")
        if not q.required_check_ready(fresh, data["base"]):
            if q.check_propagating(run):
                q.notice(f"Merge group #{fresh['number']}: waiting for required check propagation")
                return "busy"
            raise Ineligible("combined required check is not green")
        require(not q.durable_refusal_exists(fresh, data["base"], run),
                "combined required-check refusal previously exhausted")
        try:
            result = q.api("PUT", f"/pulls/{fresh['number']}/merge", {"sha": head, "merge_method": "merge"},
                           token=owner_token)
        except urllib.error.HTTPError as error:
            reason = _recovery.classify(error)[0]
            if reason in _recovery.TRANSIENT or reason in ("ACTIONS_PR_CREATION_DISABLED",
                    "INTEGRATION_PERMISSION_DENIED", "API_PERMISSION_DENIED"):
                raise
            detail = error.read().decode(errors="replace") if error.fp else ""
            if q.merge_refusal_retry(fresh, data["base"], run, error.code, detail):
                q.notice(f"Merge group #{fresh['number']}: bounded required-check retry")
                return "busy"
            if q.required_check_refusal(error.code, detail):
                q.record_durable_refusal(fresh, data["base"], run)
            raise Ineligible(f"GitHub refused group merge ({error.code})") from error
        require(result.get("merged") is True, "GitHub refused combined merge")
        q.notice(f"Merged group #{fresh['number']}: " + ", ".join(f"#{n}" for n, _ in data["members"]))
        batch_diagnostic(q, "merged", group=fresh["number"], base=data["base"], head=head, tree=tree,
                         members=[n for n, _ in data["members"]])
        # Group integration does not itself prove a constituent PR was merged.
        # The targeted closure reconciler independently checks every source.
        post_merge = getattr(q, "post_merge_issue_closures", None)
        if post_merge is not None:
            post_merge(sources, True)
        return "merged"
    except _recovery.InfrastructureFailure as error:
        return close(q, pr, f"infrastructure: {error}", infrastructure=error)
    except Ineligible as error:
        return close(q, pr, str(error))
    except urllib.error.HTTPError as error:
        # Never loop forever on a refused approval or merge. Preserve every source PR.
        reason = _recovery.diagnostic(q.notice, "RECONCILE_GROUP", error)
        if reason in ("ACTIONS_PR_CREATION_DISABLED", "INTEGRATION_PERMISSION_DENIED", "API_PERMISSION_DENIED"):
            return close(q, pr, f"infrastructure: {reason}")
        if error.code in (405, 409, 422):
            return close(q, pr, f"GitHub rejected group operation ({error.code})")
        raise


def prepare_candidates(q, listed, owner, base, size):
    """Preflight compatible sources before CI; fenced sync remains Factory-only."""
    selected, _ = scan(q, listed, owner, base, size, preparing=True)
    return selected if len(selected) >= 2 else []


def prepare_syncs(q, stale, base, ready=0, refused=None):
    """File independent exact-head/base requests, then wake the publication writer once.

    Request IDs and the request files survive queue-worker restarts. A timeout falls back to the existing
    single-PR path, never to an unfenced merge. A refused publication is added to refused and leaves the cohort;
    the others continue while at least two members, including the ready ones, remain.
    """
    new, pending, answered = [], [], 0
    refused = [] if refused is None else refused
    for pr in stale:
        head = pr["head"]["sha"]
        publication = q.publication_id(pr["head"]["ref"])
        rid = q.sync_request_id("batch:" + publication, head, base)
        batch_diagnostic(q, "sync_observed", pr=pr["number"], head=head, base=base, requestId=rid)
        path = f"factory-requests/{rid}.json"
        stored = q.read_file(f"responses/{rid}.json", q.FACTORY_RESPONSES)
        if stored is not None:
            # This head is still behind even though its request has an answer: refused, or merged but not yet
            # visible on the PR. Never reinterpret either as readiness; the frozen reservation bounds the wait.
            if q.factory_outcome(json.loads(stored))[0] == "queue:blocked":
                q.notice(f"#{pr['number']}: Factory refused the batch sync; continue without it")
                refused.append(pr)
            else:
                answered += 1
            continue
        filed = q.read_file(path, q.FACTORY_BRANCH)
        if filed is not None:
            created_at = q.parse_time(json.loads(filed)["createdAt"])
            age = q.now() - created_at
            if age.total_seconds() >= PREPARE_MINUTES * 60:
                q.notice(f"#{pr['number']}: batch sync timed out; use ordinary queue")
                return "fallback"
            pending.append(created_at)
            continue
        created = q.now().strftime("%Y-%m-%dT%H:%M:%SZ")
        request = q.sync_request(publication, rid, base, created)
        request["parameters"].update(expectedHead=head, expectedBase=base)
        request["note"] = "Merge group preparation: exact publication head and main base."
        new.append((path, request))
    if q.main_sha() != base or ready + len(stale) - len(refused) < 2:
        return "fallback"
    if new:
        try:
            q.api("GET", f"/git/ref/heads/{q.FACTORY_BRANCH}")
        except urllib.error.HTTPError as error:
            if error.code != 404:
                raise
            q.api("POST", "/git/refs", {"ref": f"refs/heads/{q.FACTORY_BRANCH}", "sha": base})
        for path, request in new:
            if q.main_sha() != base:
                return "fallback"
            raw = (json.dumps(request, indent=2) + "\n").encode()
            q.api("PUT", f"/contents/{path}", {
                "message": f"Merge group: publish.sync {request['requestId']}",
                "content": q.base64.b64encode(raw).decode(), "branch": q.FACTORY_BRANCH})
        q._batch_sync_wake_attempt = (base, q.now())
        q.api("POST", f"/actions/workflows/{q.FACTORY_WORKFLOW}/dispatches",
              {"ref": "main", "inputs": {"mode": "publication"}})
        q.notice(f"Filed {len(new)} exact-base Factory sync request(s) in one sweep on {base[:12]}")
    elif pending:
        # A previous worker may have committed every request and lost the
        # dispatch (or its response). Recover without rewriting requests or
        # extending the existing preparation deadline.
        grace = datetime.timedelta(seconds=SYNC_WAKE_GRACE_SECONDS)
        last_attempt = getattr(q, "_batch_sync_wake_attempt", None)
        if q.now() - max(pending) < grace or (
                last_attempt is not None and last_attempt[0] == base
                and q.now() - last_attempt[1] < grace):
            return "busy"
        runs = q.api("GET", f"/actions/workflows/{q.FACTORY_WORKFLOW}/runs?"
                     f"{q.FACTORY_WAKE_FILTER}&per_page=1")["workflow_runs"]
        if runs and (runs[0]["status"] in _recovery.PENDING | {"in_progress"}
                     or q.now() - q.parse_time(runs[0]["created_at"]) < grace):
            return "busy"
        if q.factory_busy():
            return "busy"
        if q.main_sha() != base:
            return "fallback"
        # Throttle even an ambiguous POST within this worker. A subsequent
        # worker also consults GitHub's recent/active runs before dispatching.
        q._batch_sync_wake_attempt = (base, q.now())
        q.notice(f"Recovering pending batch Factory sync wake-up on {base[:12]}")
        q.api("POST", f"/actions/workflows/{q.FACTORY_WORKFLOW}/dispatches",
              {"ref": "main", "inputs": {"mode": "publication"}})
    return "busy" if new or pending or answered else "ready"


# Skip at most two expensive re-admission scans while every prepared
# publication is demonstrably waiting on its immutable sync request.
SYNC_POLL_MAX_SKIPS = 2
SYNC_POLL_MAX_SECONDS = 60


def preparation_queue_signature(q, listed):
    """Live candidate order/identity only; never an eligibility certificate."""
    return tuple((p["number"], p["head"]["ref"], p["head"]["sha"],
                  (p["head"].get("repo") or {}).get("full_name"),
                  tuple(sorted(q.labels(p))))
                 for p in q.candidates(listed))


def remember_pending_sync_poll(q, listed, base, stale, mixed=False):
    """Save a read-only scheduling hint after actual sync filing/recovery."""
    ids = tuple(q.sync_request_id("batch:" + q.publication_id(pr["head"]["ref"]),
                                  pr["head"]["sha"], base) for pr in stale)
    if len(ids) < (1 if mixed else 2) or len(set(ids)) != len(ids):
        return
    q._batch_sync_poll_hint = (base, preparation_queue_signature(q, listed),
                               ids, q.now(), 0)


def pending_sync_poll(q, listed, base):
    """Use complete live Factory inventories for a bounded *wait*, never a write.

    Any changed head, arrival, label, order, base, response, missing request
    or uncertain inventory returns to the ordinary full scan. A fixed
    elapsed-time and poll-count budget also forces periodic revalidation
    even when review state or CI changes are not visible in the PR listing.
    """
    hint = getattr(q, "_batch_sync_poll_hint", None)
    if hint is None:
        return False
    q._batch_sync_poll_hint = None  # any failure invalidates the hint
    expected_base, signature, ids, started, skips = hint
    try:
        age = (q.now() - started).total_seconds()
        if (base != expected_base or skips >= SYNC_POLL_MAX_SKIPS
                or not 0 <= age < SYNC_POLL_MAX_SECONDS
                or preparation_queue_signature(q, listed) != signature):
            return False
        requests = q.factory_file_inventory(q.FACTORY_BRANCH, "factory-requests")
        if not set(ids) <= requests:
            return False
        responses = q.factory_file_inventory(q.FACTORY_RESPONSES, "responses")
        if set(ids) & responses:
            return False
        # The outer reconciliation loop still owns the original frozen
        # preparation deadline. This never renews it or a sync wake lease.
        q._batch_sync_poll_hint = (base, signature, ids, started, skips + 1)
        batch_diagnostic(q, "pending_sync_poll", base=base, outstanding=len(ids),
                         skippedScans=skips + 1, elapsedSeconds=int(age))
        return True
    except Exception as error:  # noqa: BLE001 - optional hint must fail back to full scan
        batch_diagnostic(q, "pending_sync_poll_fallback", base=base,
                         reason=type(error).__name__)
        return False


def pending_ci_poll(q, listed, base):
    """Bounded negative-only wait for an already prepared, current-base cohort.

    Never authorizes admission or writes. A changed queue, run, base, expired
    reservation, incomplete listing or uncertain response forces a full scan.
    Even unchanged pending runs permit at most two skipped scans (under 60s),
    so changes to other members' reviews/checks cannot hold the queue indefinitely.
    """
    hint = getattr(q, "_batch_ci_poll_hint", None)
    if hint is None:
        return False
    q._batch_ci_poll_hint = None
    expected_base, signature, pending, started, skips = hint
    try:
        age = (q.now() - started).total_seconds()
        if (base != expected_base or skips >= SYNC_POLL_MAX_SKIPS
                or not 0 <= age < SYNC_POLL_MAX_SECONDS
                or preparation_queue_signature(q, listed) != signature):
            return False
        for head, ref, run_id, attempt, status in pending:
            response = q.api("GET", f"/actions/workflows/ci.yml/runs?head_sha={head}&per_page=100")
            runs = response["workflow_runs"]
            if response.get("total_count", len(runs)) > len(runs):
                return False
            if q.ci_state(runs, head, ref) != "pending":
                return False
            run = q.latest_run(runs, head, ref)
            if (run is None or run["id"] != run_id or (run.get("run_attempt") or 1) != attempt
                    or run["status"] != status):
                return False
            waiting = status in _recovery.PENDING
            limit = min(q.CI_QUEUE_WAIT_MINUTES, q.CI_STUCK_MINUTES) if waiting else q.CI_STUCK_MINUTES
            observed = q.now()
            if observed - _recovery.attempt_anchor(run, observed) > q.datetime.timedelta(minutes=limit):
                if not waiting:
                    return False  # absolute attempt limit still requires full admission
                # A queued workflow may be between dependent jobs, even long
                # after the initial runner grace. One exact-attempt job read
                # can establish continuing progress without an entire cohort
                # re-admission scan. Unknown/expired evidence never skips.
                reservation = _recovery.ci_wait_decision(
                    run, observed, q.CI_QUEUE_WAIT_MINUTES, q.CI_STUCK_MINUTES, q.api)
                if (reservation["expired"]
                        or reservation["reason"] not in {"CI_JOB_RUNNING", "CI_RECENT_JOB_PROGRESS"}):
                    return False
                batch_diagnostic(q, "pending_ci_poll_progress", base=base, runId=run_id,
                                 runAttempt=attempt, reason=reservation["reason"])
        q._batch_ci_poll_hint = (base, signature, pending, started, skips + 1)
        batch_diagnostic(q, "pending_ci_poll", base=base, outstanding=len(pending),
                         skippedScans=skips + 1, elapsedSeconds=int(age))
        return True
    except Exception as error:  # noqa: BLE001 - optional hint must fail back to full scan
        batch_diagnostic(q, "pending_ci_poll_fallback", base=base, reason=type(error).__name__)
        return False


def pending_preparation_poll(q, listed, base):
    """For mixed cohorts, both independent negative-only waits must hold."""
    has_sync = getattr(q, "_batch_sync_poll_hint", None) is not None
    has_ci = getattr(q, "_batch_ci_poll_hint", None) is not None
    if has_sync and has_ci:
        if pending_sync_poll(q, listed, base) and pending_ci_poll(q, listed, base):
            batch_diagnostic(q, "pending_mixed_poll", base=base)
            return True
        # A response, completed check or uncertainty on either side requires
        # a full scan, never a fallback to the other half's waiting hint.
        q._batch_sync_poll_hint = None
        q._batch_ci_poll_hint = None
        return False
    return pending_sync_poll(q, listed, base) or pending_ci_poll(q, listed, base)


def preparation_identity(pr):
    return pr["number"], pr["head"]["ref"]


def prepared_cohort(q, listed, base):
    """Optional scheduling hint, never a positive admission or eligibility cache.

    Keep the cohort across expected Factory head changes, but discard it on
    withdrawal, blocked membership, branch changes, base changes or an
    outside priority arrival. Every member is revalidated by prepare().
    """
    snapshot = getattr(q, "_batch_prepared_cohort", None)
    if snapshot is None or snapshot[0] != base:
        return ()
    wanted = snapshot[1]
    queued = q.candidates([p for p in listed if "queue:blocked" not in q.labels(p)])
    current = {preparation_identity(p): p for p in queued}
    if not all(key in current for key in wanted):
        return ()
    if any("queue:priority" in q.labels(p) and preparation_identity(p) not in wanted for p in queued):
        return ()
    return wanted


def defer_partial_admission(q, listed, base, data):
    if data is None:
        return False
    wanted = prepared_cohort(q, listed, base)
    ready = {number for number, _ in data["members"]}
    return bool(wanted) and ready < {number for number, _ in wanted}


def current_ungroupable_head(q, listed, base):
    """A PR that no group can take, already validated or validating on current main; None if there is none.

    A worker keeps its reserved head only in memory. Its successor would prepare a group for minutes, move main
    past this head and discard its CI (#1448, 24 December 2026). This is a scheduling hint only: the ordinary
    sweep makes every merge decision. Each head and base yields once per worker, so a head that cannot merge
    never keeps groups from forming, and a waiting priority PR keeps its place.
    """
    if getattr(q, "_batch_prepared_cohort", None) is not None:
        return None  # preparation is already invested on this base
    queued = q.candidates([p for p in listed if "queue:blocked" not in q.labels(p)])
    rejected = structural_rejections(q)
    if not hasattr(q, "_batch_yielded_heads"):
        q._batch_yielded_heads = set()
    urgent = any("queue:priority" in q.labels(p) for p in queued)
    for pr in queued[:LOOKAHEAD]:
        key = (pr["number"], pr["head"]["sha"], base)
        if (structural_key(base, pr) not in rejected or key in q._batch_yielded_heads
                or urgent and "queue:priority" not in q.labels(pr)
                or not potentially_queue_authorized(pr, getattr(q, "REPO", None))):
            continue
        head = pr["head"]["sha"]
        if comparison_for(q, base, head)["behind_by"] != 0:
            continue
        state = q.ci_state(q.ci_runs(head), head, pr["head"]["ref"])
        # A pending head counts only if the queue itself was waiting for it.
        if state != "success" and not (state == "pending" and "queue:waiting" in q.labels(pr)):
            continue
        if q.unresolved_threads(pr["number"]):
            continue
        q._batch_yielded_heads.add(key)
        return pr["number"], state
    return None


def prepare(q, listed, owner, base, size):
    """Hold main while compatible members prepare; only Factory members need fenced sync."""
    q._batch_preparation_stale_count = 0
    q._batch_sync_poll_hint = None
    q._batch_ci_poll_hint = None
    # Re-run compatibility on the complete live listing so priority and
    # durable fairness are never bypassed. The caller may defer a smaller
    # green subset only while the larger cohort still exists.
    selected = prepare_candidates(q, listed, owner, base, size)
    if not selected or q.main_sha() != base:
        q._batch_prepared_cohort = None
        return "fallback"
    stale, current, kept = [], [], []
    for pr in selected:
        # Re-read membership and exact head before any write. One member that became ineligible does not end the
        # preparation of the others.
        fresh = q.api("GET", f"/pulls/{pr['number']}")
        if not eligible(q, fresh, owner, base):
            batch_diagnostic(q, "preparation_member_dropped", pr=pr["number"], head=fresh["head"]["sha"], base=base,
                             reasons=eligibility_failures(q, fresh, owner, base))
            continue
        if fresh["head"]["sha"] != pr["head"]["sha"]:
            # The requested sync of a publication can land between the scan and this read. Prepare the new head;
            # it still needs its own green CI and the complete final admission. Any other push ends preparation.
            if not q.publication_id(fresh["head"]["ref"]):
                return "fallback"
            batch_diagnostic(q, "preparation_head_moved", pr=pr["number"], base=base,
                             previous=pr["head"]["sha"], head=fresh["head"]["sha"])
        head = fresh["head"]["sha"]
        comparison = comparison_for(q, base, head)
        (stale if comparison["behind_by"] and q.publication_id(fresh["head"]["ref"]) else current).append(fresh)
        kept.append(pr)
    selected = kept
    if len(selected) < 2 or q.main_sha() != base:
        q._batch_prepared_cohort = None
        return "fallback"
    q._batch_preparation_stale_count = len(stale)
    q._batch_prepared_cohort = (base, tuple(preparation_identity(pr) for pr in selected))
    batch_diagnostic(q, "preparation_progress", base=base, members=len(selected),
                     staleMembers=len(stale), currentMembers=len(current),
                     prepared=[p["number"] for p in selected],
                     stale=[p["number"] for p in stale], current=[p["number"] for p in current],
                     estimatedReservationSeconds=preparation_budget(q, 900))
    # Start/approve checks on all current members, not just the first one.
    # Unlisted original runs now get bounded grace while other members start CI.
    waiting = []
    pending = {}
    q._batch_pending_ci_capture = pending
    try:
        for pr in current:
            inherited = inherited_ci(q, pr, base)
            if inherited is not None:
                # Do not approve the held run either: the group's CI replaces it.
                batch_diagnostic(q, "inherited_ci", pr=pr["number"], head=pr["head"]["sha"], base=base,
                                 greenHead=inherited)
                continue
            state = group_ci(q, pr, "ci.yml", nonblocking=True)
            if state not in ("busy", "success"):
                return "fallback"
            if state == "busy":
                waiting.append(pr["number"])
    finally:
        q._batch_pending_ci_capture = None
    if stale:
        refused = []
        outcome = prepare_syncs(q, stale, base, len(current), refused)
        if refused:
            gone = {pr["number"] for pr in refused}
            stale = [pr for pr in stale if pr["number"] not in gone]
            selected = [pr for pr in selected if pr["number"] not in gone]
            q._batch_preparation_stale_count = len(stale)
            q._batch_prepared_cohort = (base, tuple(preparation_identity(pr) for pr in selected))
            batch_diagnostic(q, "preparation_sync_refused", base=base, refused=sorted(gone),
                             remaining=[pr["number"] for pr in selected])
        # Mixed cohorts can also wait cheaply if every unfinished current
        # source has a visible exact pending CI attempt. Both halves must
        # remain pending; a change in either forces full re-admission.
        # Members that are already green have nothing to wait for.
        if outcome == "busy" and set(waiting) == set(pending):
            try:
                remember_pending_sync_poll(q, listed, base, stale, mixed=bool(current))
                if waiting and q._batch_sync_poll_hint is not None:
                    q._batch_ci_poll_hint = (base, preparation_queue_signature(q, listed),
                                             tuple(pending[number] for number in waiting), q.now(), 0)
            except Exception as error:  # noqa: BLE001 - optional hint
                q._batch_sync_poll_hint = None
                q._batch_ci_poll_hint = None
                batch_diagnostic(q, "pending_sync_poll_fallback", base=base,
                                 reason=type(error).__name__)
        if outcome != "ready":
            return outcome
    # Only genuinely pending runs qualify; approval, missing CI, dispatch
    # visibility and retries must take the ordinary path. The hint is never
    # allowed to renew the outer preparation reservation.
    if waiting and len(current) >= 2 and set(waiting) == set(pending):
        try:
            q._batch_ci_poll_hint = (base, preparation_queue_signature(q, listed),
                                     tuple(pending[number] for number in waiting), q.now(), 0)
        except Exception as error:  # noqa: BLE001 - optional hint
            batch_diagnostic(q, "pending_ci_poll_fallback", base=base, reason=type(error).__name__)
    # All selected exact heads have green CI and Factory members are current.
    # Retry final admission on fresh PR metadata before allowing a single merge
    # to advance main. Do not treat preparation as authorization to merge.
    return "busy" if waiting else "ready"


def speculation_ref(predecessor_head):
    require(isinstance(predecessor_head, str) and SHA.fullmatch(predecessor_head), "invalid predecessor head")
    return SPEC_PREFIX + predecessor_head


def rules_digest(q):
    """Fingerprint the live protection requirements; never treat it as merge permission."""
    rules = q.api("GET", "/rules/branches/main")
    require(q.protection_ok(rules) and q.separate_review_rule(rules), "queue protection changed")
    canonical = sorted(json.dumps(rule, sort_keys=True, separators=(",", ":")) for rule in rules)
    return hashlib.sha256("\n".join(canonical).encode()).hexdigest()


def speculation_message(record):
    return SPEC_MARKER + json.dumps(record, sort_keys=True, separators=(",", ":"))


def read_speculation(q, predecessor_head):
    """A single immutable ref is the durable attempt marker, even across worker restarts."""
    try:
        sha = q.api("GET", f"/git/ref/heads/{speculation_ref(predecessor_head)}")["object"]["sha"]
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return None
        raise
    commit = q.api("GET", f"/git/commits/{sha}")
    require(isinstance(commit.get("message"), str) and commit["message"].startswith(SPEC_MARKER),
            "invalid speculative commit message")
    try:
        record = json.loads(commit["message"][len(SPEC_MARKER):])
        require(set(record) == {"predecessor", "predecessorBase", "baseTree", "rules", "batch"},
                "invalid speculative record fields")
        require(type(record["predecessor"]) is int and record["predecessor"] > 0
                and all(isinstance(record[k], str) and SHA.fullmatch(record[k])
                        for k in ("predecessorBase", "baseTree"))
                and re.fullmatch(r"[a-f0-9]{64}", record["rules"]), "invalid speculative bindings")
        data = manifest(record["batch"]["base"], record["batch"]["members"])
        require(record["batch"] == data and data["base"] == predecessor_head
                and commit["message"] == speculation_message(record), "invalid speculative batch")
        require([p["sha"] for p in commit["parents"]] == [predecessor_head] + [m[1] for m in data["members"]]
                and SHA.fullmatch(commit["tree"]["sha"]), "invalid speculative parents/tree")
    except (ValueError, KeyError, TypeError) as error:
        raise Ineligible("invalid speculative record") from error
    return record, commit["tree"]["sha"]


def speculative_candidates(q, listed, owner, predecessor, predecessor_head, size):
    """A conservative ordered prefix; no speculative deferrals or Factory writes."""
    reserved = {n for n, _ in predecessor["members"]}
    queued = q.in_flight_first(q.candidates([p for p in listed if p["number"] not in reserved]))
    cache, selected, changes, members, profiles = {}, [], [], [], []
    for item in queued[:LOOKAHEAD]:
        pr = q.api("GET", f"/pulls/{item['number']}")
        # Factory sync depends on actual main. Do not prepare it on a predicted base,
        # nor skip an earlier Factory member to speculate on a later candidate.
        if q.publication_id(pr["head"]["ref"]):
            break
        try:
            additions = member_changes(q, pr, owner, predecessor_head, cache, preparing=True)
            profile = workload_profile(pr, additions)
            # Same cost model and hard file bound as actual admission, using
            # conservative pressure rather than spending extra polling calls.
            require(workload_admits(profiles, profile, 75, file_limit(q)),
                    "speculative group exceeds adaptive workload budget")
            require(supported_paths([c["path"] for c in changes + additions]),
                    "speculative group contains incompatible paths")
            member_dependency_check(q, members + [additions], cache)
            coalesce_changes(q, predecessor_head, changes + additions, cache, preview=True)
        except (Ineligible, urllib.error.HTTPError):
            break
        selected.append(pr)
        members.append(additions)
        profiles.append(profile)
        changes.extend(additions)
        if len(selected) == size:
            break
    if len(selected) < 2:
        return None
    return (manifest(predecessor_head, [[p["number"], p["head"]["sha"]] for p in selected]),
            selected, coalesce_changes(q, predecessor_head, changes, cache))


def prewarm_stale_sources(q, reserved, listed, owner, attempted, limit):
    """Bounded source-only CI for stale, batch-compatible non-Factory heads.

    Ordinary lookahead deliberately excludes stale heads. A non-Factory
    constituent can instead reuse exact source CI and must subsequently pass
    fresh combined-tree validation. Never sync, update, admit or merge here.
    """
    if limit <= 0:
        return
    base = q.main_sha()
    inspected = started = occupied = 0
    cache = {}
    for item in listed:
        if occupied >= limit or inspected >= 2 * limit:
            break
        number = item["number"]
        head, ref = item["head"]["sha"], item["head"]["ref"]
        key = (base, number, head)
        if (number == reserved or key in attempted or q.publication_id(ref)
                or not q.candidates([item]) or not q.same_repo(item)
                or "queue:blocked" in q.labels(item)
                or not q.lookahead_stale_snapshot(base, item)):
            continue
        inspected += 1
        attempted.add(key)
        try:
            pr = q.api("GET", f"/pulls/{number}")
            if (pr["head"]["sha"] != head or pr["head"]["ref"] != ref
                    or not eligible(q, pr, owner) or q.main_sha() != base):
                continue
            member_changes(q, pr, owner, base, cache, preparing=True)
            state, runs, _ = q.ci_approval_state(pr, base, q.ci_runs(head))
            if state == "pending":
                occupied += 1
                continue
            if state not in ("held", "missing"):
                continue
            fresh = q.api("GET", f"/pulls/{number}")
            if (not eligible(q, fresh, owner) or fresh["head"]["sha"] != head
                    or fresh["head"]["ref"] != ref or q.main_sha() != base
                    or q.unresolved_threads(number)
                    or not q.queue_merge_allowed(fresh, owner, list(q.pages(f"/pulls/{number}/reviews")))):
                continue
            # Re-observe exact CI immediately before any write. Hidden held
            # suites and red validation are never retried by this optional path.
            state, runs, _ = q.ci_approval_state(fresh, base, q.ci_runs(head))
            if state == "pending":
                occupied += 1
                continue
            if state == "held":
                occupied += 1
                if q.approve_held_ci(fresh, runs):
                    started += 1
            elif state == "missing":
                if len([r for r in q.relevant_runs(runs, head, ref)
                        if r["event"] == "workflow_dispatch"]) >= q.MAX_DISPATCHES:
                    continue
                occupied += 1
                q.dispatch_branch_ci(ref, head)
                started += 1
        except Exception as error:  # noqa: BLE001 - optional, never holds the reservation
            q.notice(f"#{number}: stale batch source lookahead deferred: {type(error).__name__}")
    batch_diagnostic(q, "stale_source_lookahead", base=base, pr=reserved,
                     inspected=inspected, occupied=occupied, starts=started)


def speculative_source_ci(q, source):
    """Start at most one run for the exact source head; never retry red CI."""
    sha, ref = source["head"]["sha"], source["head"]["ref"]
    runs = q.ci_runs(sha)
    state, runs, _ = q.ci_approval_state(source, source["base"]["sha"], runs)
    if state == "missing":
        # Reuse the normal bounded dispatch/visibility path. It reads the live
        # run list again before dispatching and never cancels an existing run.
        group_ci(q, source, "ci.yml")
        return True
    if state != "held":
        return False
    return q.approve_held_ci(source, runs)


def prepare_speculation(q, active, listed, owner, size):
    """Prepare a predicted successor while the current group waits for CI.

    A speculative ref is not a PR, a queue admission, a Factory fence or a
    required check. No candidate code executes in this privileged worker.
    The immutable ref is written before any optional source-CI starts; if the
    worker crashes after it, ordinary preparation recovers unfinished checks.
    """
    predecessor = parse(active)
    head = active["head"]["sha"]
    if q.main_sha() != predecessor["base"]:
        return
    if read_speculation(q, head) is not None:
        return  # never start more speculative CI on recovery
    predicted_root = tree_of(q, head, {})
    require(commit_matches(q, head, predecessor, predicted_root), "predecessor commit changed")
    prepared = speculative_candidates(q, listed, owner, predecessor, head, size)
    if prepared is None:
        return
    # Candidate discovery is read-only. Reconstruct the predecessor only
    # for a viable successor, before any durable write or CI dispatch.
    require(expected_tree(q, predecessor, owner) == predicted_root, "predecessor tree differs from plan")
    data, sources, changes = prepared
    rules = rules_digest(q)
    tree = verified_tree(q, predicted_root, changes)
    # Re-read predecessor and source identities before the durable write.
    fresh = q.api("GET", f"/pulls/{active['number']}")
    if (q.main_sha() != predecessor["base"] or not group_pr(fresh, q)
            or fresh["state"] != "open" or fresh["draft"] or fresh["base"]["ref"] != "main"
            or fresh["head"]["sha"] != head or parse(fresh) != predecessor):
        return
    for number, sha in data["members"]:
        source = q.api("GET", f"/pulls/{number}")
        if (not eligible(q, source, owner) or source["head"]["sha"] != sha
                or q.publication_id(source["head"]["ref"])):
            return
    if rules_digest(q) != rules or q.main_sha() != predecessor["base"]:
        return
    record = {"predecessor": active["number"], "predecessorBase": predecessor["base"],
              "baseTree": predicted_root, "rules": rules, "batch": data}
    commit = q.api("POST", "/git/commits", {
        "message": speculation_message(record), "tree": tree,
        "parents": [head] + [m[1] for m in data["members"]]})["sha"]
    q.api("POST", "/git/refs", {"ref": "refs/heads/" + speculation_ref(head), "sha": commit})
    # No combined-tree CI is launched on the prediction: GitHub's merge API
    # creates a different actual main commit, so its status cannot satisfy
    # the subsequent integration head's strict required check.
    q.notice(f"Speculative successor prepared for group #{active['number']}: "
             f"{len(sources)} source heads, predicted tree {tree[:12]}")
    started = 0
    for source in sources:
        if (started >= SPEC_CI_STARTS or q.main_sha() != predecessor["base"]
                or rules_digest(q) != rules):
            break
        fresh = q.api("GET", f"/pulls/{source['number']}")
        sha, ref = source["head"]["sha"], source["head"]["ref"]
        if (not eligible(q, fresh, owner) or fresh["head"]["sha"] != sha
                or fresh["head"]["ref"] != ref or q.publication_id(ref)
                or q.unresolved_threads(fresh["number"])
                or not q.queue_merge_allowed(fresh, owner, list(q.pages(f"/pulls/{fresh['number']}/reviews")))):
            continue
        if speculative_source_ci(q, fresh):
            started += 1
    q.notice(f"Speculative source CI starts: {started}; no speculative combined CI or Factory sync")


def equivalent_speculation(q, data, exact_tree):
    """Recognize the same prediction after the predecessor's protected merge.

    The caller has freshly checked all source heads, reviews, CI and changes
    using expected_tree(). Even a matching prediction never replaces required
    CI on the newly constructed integration head or authorizes a merge.
    """
    try:
        actual = q.api("GET", f"/git/commits/{data['base']}")
        parents = [p["sha"] for p in actual["parents"]]
        if len(parents) != 2:
            return False
        recovered = read_speculation(q, parents[1])
        if recovered is None:
            return False
        record, tree = recovered
        if (record["predecessorBase"] != parents[0]
                or record["baseTree"] != actual["tree"]["sha"]
                or tree != exact_tree or record["batch"]["members"] != data["members"]
                or record["rules"] != rules_digest(q)):
            return False
        prior = q.api("GET", f"/pulls/{record['predecessor']}")
        return (group_pr(prior, q) and prior["state"] == "closed" and prior.get("merged") is True
                and prior.get("merge_commit_sha") == data["base"]
                and prior["head"]["sha"] == parents[1] and parse(prior)["base"] == parents[0]
                and tree_of(q, parents[1], {}) == record["baseTree"])
    except Exception:  # noqa: BLE001 - optional equivalence lookup cannot hold ordinary admission
        return False


def maybe_speculate(q, active, listed, owner, size):
    """Best-effort lookahead cannot hold, abandon or overtake the current group."""
    global _speculation_attempt
    head = active["head"]["sha"]
    try:
        reserved = {number for number, _ in parse(active)["members"]}
        ordered = q.in_flight_first(q.candidates([p for p in listed if p["number"] not in reserved]))
        prefix = []
        for p in ordered[:LOOKAHEAD]:
            if q.publication_id(p["head"]["ref"]) or "queue:blocked" in q.labels(p):
                break  # never speculate beyond the first ineligible queue head
            prefix.append(p)
        if len(prefix) < 2:
            return  # preserve the attempt budget until a viable ordered prefix arrives
        arrivals = tuple((p["number"], p["head"]["sha"]) for p in prefix)
        previous = _speculation_attempt
        attempts = 0 if previous is None or previous[0] != head else previous[2]
        if attempts >= SPEC_ATTEMPTS or (attempts and previous[1] == arrivals):
            return
        _speculation_attempt = (head, arrivals, attempts + 1)
        # Durable speculative ref checks still prevent relaunching source CI.
        prepare_speculation(q, active, listed, owner, size)
    except Exception as error:  # noqa: BLE001 - optional work must not block protected merging
        q.notice(f"Speculative preparation deferred ({type(error).__name__}); ordinary queue continues")


def potentially_queue_authorized(pr, repo):
    """Negative-only listing hint; unknown repository metadata cannot exclude.

    Reviewed imports use their separate proof and ordinary merge lane.
    """
    head = pr.get("head") or {}
    ref = head.get("ref")
    if isinstance(ref, str) and ref.startswith("legal/reviewed-import/"):
        return False
    source_repo = (head.get("repo") or {}).get("full_name")
    return (not isinstance(repo, str) or not repo or
            not isinstance(source_repo, str) or not source_repo or
            source_repo.lower() == repo.lower())

def step(q, owner, owner_token, size, reserved=None, allow_prepare=True):
    """Reconcile normally, or admit a green group led by a reserved single-PR head.

    A reserved attempt is opportunistic: no preparation, source CI dispatch or
    Factory sync, and no group that can overtake the reserved head.
    """
    if size < 2 or not owner_token:
        return "fallback"
    listed = list(q.pages("/pulls?state=open&base=main"))
    # Reuse the exact live listing for priority-aware polling and optional
    # preparation deadlines; do not make a second queue-wide API read.
    observe = getattr(q, "observe_batch_queue", None)
    if observe is not None:
        observe(listed)
    active = [p for p in listed if group_pr(p, q)]
    if len(active) > 1:
        # No group merges until duplicates are resolved. Keep the oldest verified
        # group; close only bot-owned integration PRs, never source PRs or refs.
        verified = [q.api("GET", f"/pulls/{p['number']}") for p in active]
        for pr in verified:
            require(group_pr(pr, q) and pr["state"] == "open", "duplicate group identity changed")
            parse(pr)
        for pr in sorted(verified, key=lambda p: p["number"])[1:]:
            close(q, pr, "infrastructure: duplicate active integration group")
        return "busy"
    if active:
        q._batch_sync_poll_hint = None
        q._batch_ci_poll_hint = None
        q._batch_prepared_cohort = None
        pr = q.api("GET", f"/pulls/{active[0]['number']}")
        try:
            outcome = reconcile_group(q, pr, owner, owner_token, listed)
            if outcome == "busy":
                maybe_speculate(q, pr, listed, owner, size)
            return outcome
        except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
            reason = _recovery.diagnostic(q.notice, "RECONCILE_GROUP", error)
            # Do not keep an integration PR hostage indefinitely after transient
            # failures. Re-read state after an ambiguous merge/close before acting.
            fresh = q.api("GET", f"/pulls/{pr['number']}")
            if fresh.get("merged_at"):
                return "merged"
            if fresh["state"] == "closed":
                return "fallback"
            if (reason in _recovery.TRANSIENT and
                    q.now() - q.parse_time(fresh["created_at"]) > q.datetime.timedelta(minutes=30)):
                require(group_pr(fresh, q) and parse(fresh) == parse(pr)
                        and fresh["head"]["sha"] == pr["head"]["sha"], "group changed during recovery")
                return close(q, fresh, f"infrastructure: bounded recovery exhausted ({reason})")
            raise
    # Still reconcile active groups above, even with no source candidates.
    # A previous queue failure is not permanent after the exact source has
    # been repaired and checked on current main. Recover a bounded number
    # before the blocked-label filter hides otherwise compatible candidates.
    queued = q.candidates(listed)
    blocked = [p for p in queued if "queue:blocked" in q.labels(p)]
    if reserved is None and len(queued) >= 2 and blocked:
        recovery_base = q.main_sha()
        recovered = False
        for candidate in blocked[:4]:
            try:
                recovered = q.recover_blocked_candidate(candidate, owner, recovery_base) or recovered
            except Exception as error:  # noqa: BLE001 - never admit on uncertain recovery
                q.notice(f"#{candidate['number']}: blocker recovery deferred ({type(error).__name__})")
        if recovered:
            listed = list(q.pages("/pulls?state=open&base=main"))
    available = q.candidates([p for p in listed if "queue:blocked" not in q.labels(p)])
    # Only exclude definitely ineligible sources from this cheap listing
    # hint. Admission and final merge still re-read exact source metadata.
    possible = [p for p in available if potentially_queue_authorized(p, getattr(q, "REPO", None))]
    if len(possible) < 2:
        if len(available) >= 2:
            batch_diagnostic(q, "authorization_shortfall", candidates=len(available),
                             potentialAuthorizedCandidates=len(possible),
                             excludedCandidates=len(available) - len(possible),
                             reason="NOT_QUEUE_AUTHORIZED")
        q._batch_sync_poll_hint = None
        q._batch_ci_poll_hint = None
        q._batch_prepared_cohort = None
        return "fallback"
    base = q.main_sha()
    if reserved is not None and reserved[2] != base:
        q._batch_sync_poll_hint = None
        q._batch_ci_poll_hint = None
        return "fallback"
    if reserved is None and allow_prepare:
        if pending_preparation_poll(q, listed, base):
            return "preparing"
    q._batch_sync_poll_hint = None
    q._batch_ci_poll_hint = None
    deferred = []
    data = choose(q, listed, owner, base, size, deferred,
                  required_first=reserved[:2] if reserved is not None else None)
    try:
        # A green prefix is not a reason to destroy already-invested work
        # on a larger compatible cohort. The outer worker owns the frozen
        # deadline; once it expires, the smaller green group is admissible.
        partial = (reserved is None and allow_prepare
                   and defer_partial_admission(q, listed, base, data))
        if partial:
            batch_diagnostic(q, "partial_admission_deferred", base=base,
                             readyMembers=[n for n, _ in data["members"]],
                             preparingMembers=[n for n, _ in q._batch_prepared_cohort[1]])
        if data is None or partial:
            if reserved is not None or not allow_prepare:
                q._batch_prepared_cohort = None
                return "fallback"  # do not delay ordinary work for optional source preparation
            current = None
            if data is None:
                try:
                    current = current_ungroupable_head(q, listed, base)
                except (Ineligible, urllib.error.URLError, TimeoutError, ConnectionError) as error:
                    q.notice(f"Current-head check deferred: {type(error).__name__}")
            if current:
                q.notice(f"#{current[0]}: on current main with {current[1]} CI and in no group; "
                         "ordinary queue goes first")
                batch_diagnostic(q, "current_head_first", base=base, pr=current[0], state=current[1])
                return "fallback"
            try:
                preparation = prepare(q, listed, owner, base, size)
            except (_recovery.InfrastructureFailure, urllib.error.URLError, TimeoutError, ConnectionError) as error:
                details = ({"stage": error.stage, "reason": error.reason}
                           if isinstance(error, _recovery.InfrastructureFailure)
                           else {"stage": "PREPARE", "reason": _recovery.classify(error)[0]})
                batch_diagnostic(q, "preparation_fallback", base=base, **details)
                q.notice("Group preparation infrastructure unavailable; ordinary queue continues")
                preparation = "fallback"
            if preparation == "busy" and (not partial or defer_partial_admission(q, listed, base, data)):
                return "preparing"
            if preparation != "ready" and not partial:
                q._batch_prepared_cohort = None
                return preparation
            # A partial cohort that became incompatible, exhausted its sync
            # or changed membership must yield to fresh final admission.
            q._batch_prepared_cohort = None
            if q.main_sha() != base:
                batch_diagnostic(q, "preparation_fallback", base=base, reason="MAIN_ADVANCED")
                return "fallback"
            listed = list(q.pages("/pulls?state=open&base=main"))
            deferred = []
            data = choose(q, listed, owner, base, size, deferred)
            batch_diagnostic(q, "preparation_transition", base=base,
                             reason="FINAL_ADMISSION_PASSED" if data else "FINAL_ADMISSION_REJECTED",
                             members=[n for n, _ in data["members"]] if data else [])
            if data is None:
                return "fallback"
        q._batch_prepared_cohort = None
        data = untried_prefix(q, data)
        if data is None or q.main_sha() != data["base"]:
            return "fallback"
        if not record_deferrals(q, deferred):
            return "fallback"
        record_prepared_overtakes(q, listed, data, deferred)
        if _recovery.blocker(q, data["members"][0][0], branch(data)):
            q.notice("Exact integration group is in infrastructure cooldown; ordinary queue continues")
            return "fallback"
        try:
            outcome = start(q, data, owner)
            if outcome != "fallback":
                return outcome
            # A matching group may have appeared since the initial listing.
            if any(p.get("state") == "open" for p in prior_groups(q, branch(data))):
                return "busy"
            return "fallback"
        except (Ineligible, urllib.error.URLError, TimeoutError, ConnectionError) as error:
            if isinstance(error, Ineligible):
                # Only fixed, credential-free texts; the reason code alone hid a failed Git download.
                q.notice(f"Merge group creation refused: {error}")
            reason = ("GROUP_IDENTITY_UNCERTAIN" if isinstance(error, Ineligible) else
                      _recovery.diagnostic(q.notice, "START_GROUP", error))
            # A POST may have committed even if the response was lost. Never
            # continue to ordinary merging until GitHub confirms no active group.
            try:
                result = _recovery.recover_creation(q, SimpleNamespace(
                    branch=branch, prior_groups=prior_groups, group_pr=group_pr,
                    parse=parse, expected_tree=expected_tree, commit_matches=commit_matches), data, owner)
            except (_recovery.InfrastructureFailure, Ineligible) as uncertain:
                # The outer Ineligible handler is only for pre-creation admission.
                raise RuntimeError("Integration creation outcome uncertain; reconcile before ordinary merge") from uncertain
            if result == "busy":
                return result
            try:
                _recovery.record_blocker(q, data["members"][0][0], branch(data), "START_GROUP", reason)
            except (urllib.error.URLError, TimeoutError, ConnectionError):
                q.notice("Infrastructure blocker persistence failed; ordinary queue continues")
            return "fallback"
    except (_recovery.InfrastructureFailure, Ineligible) as error:
        q.notice(f"Merge group not started: {error}")
        return "fallback"

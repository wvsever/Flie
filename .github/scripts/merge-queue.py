"""Reconcile Flie's durable, opt-in PR queue using only trusted main code."""
import base64
from collections import OrderedDict
from contextlib import contextmanager
import datetime
import decimal
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import re
import sys
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request

READY = "queue:ready"
PRIORITY = "queue:priority"
CHECK = "Lint, test, build, smoke and browser tests"
CHECK_APP = 15368
CHECK_PROPAGATION_SECONDS = 300
MERGE_REFUSAL_LIMIT = 3
# In-memory bound per worker, exact head/base and CI run. A new run or base gets its own budget.
MERGE_REFUSALS = {}
MERGE_REFUSAL_MARKER = "<!-- flie-merge-queue:required-check-refusal:v1 -->"
SYNC_REFUSAL_MARKER = "<!-- flie-merge-queue:branch-sync-refusal:v1 -->"
SYNC_CONFLICT_MARKER = "<!-- flie-merge-queue:factory-sync-conflict:v1 -->"
# Regenerated on nearly every legal merge, so a change here says nothing about a real conflict.
GENERATED_NAVIGATION = ("docs/legal-knowledge/propositions/README.md", "docs/legal-knowledge/review/navigation/")
STATES = {"queue:waiting", "queue:stale", "queue:blocked"}
# Every label the queue owns. A pull request outside the queue (closed, draft, or without queue:ready) carries no
# state label, and a closed one no queue label at all, so the labels never contradict the PR's real state.
QUEUE_LABELS = {READY, PRIORITY} | STATES
REPO = os.environ.get("GITHUB_REPOSITORY", "")
ROOT = f"/repos/{REPO}"
PUBLISH_PREFIX = "legal-factory/publish/"
BATCH_PREFIX = "merge-queue/group/"
FACTORY_SESSION = "flie-merge-queue"
FACTORY_BRANCH = "legal-factory/requests/" + FACTORY_SESSION
FACTORY_RESPONSES = "legal-factory/responses"
FACTORY_WORKFLOW = "legal-factory-requests.yml"
# Recovery deduplication is scoped to explicit main dispatches, not agent pushes.
FACTORY_WAKE_FILTER = "branch=main&event=workflow_dispatch"
FACTORY_RETRY_MINUTES = 15
# A priority label advances effective creation by 24 hours. An older ordinary
# PR still outranks newly arriving priority work; the lane is not absolute.
PRIORITY_ADVANCE = datetime.timedelta(hours=24)
# Keep exact immutable objects across several admission cycles, with a hard memory cap.
IMMUTABLE_CACHE_MAX_ENTRIES = 384
IMMUTABLE_CACHE_MAX_BYTES = 32 * 1024 * 1024
BATCH_NEGATIVE_SCAN_ENABLED = True
IMMUTABLE_CACHE = OrderedDict()
IMMUTABLE_CACHE_BYTES = 0
IMMUTABLE_CACHE_HITS = 0
IMMUTABLE_CACHE_MISSES = 0
# Ranking repeatedly needs only the ancestry scalar and the Factory IDs,
# not the full compare response and complete Git trees.
ANCESTRY_CACHE_LIMIT = 1024
ANCESTRY_CACHE = OrderedDict()
INVENTORY_CACHE_LIMIT = 4
INVENTORY_CACHE_MAX_IDS = 20000
INVENTORY_CACHE = OrderedDict()
RANKING_CACHE_STATS = {"ancestryHits": 0, "ancestryMisses": 0,
                       "inventoryHits": 0, "inventoryMisses": 0}
TELEMETRY_API_CALLS = 0
TELEMETRY_RATE_LIMIT_FAILURES = 0
TELEMETRY_API_FAMILIES = {}
TELEMETRY_API_TIMINGS = {}
RECONCILE_PHASES = {}
GIT_TIMING_SNAPSHOT = None


def api_family(request):
    """Fixed endpoint families; never record repository paths, query values or credentials."""
    path = urllib.parse.urlsplit(request.full_url).path
    path = re.sub(r"^/repos/[^/]+/[^/]+", "", path)
    method = request.get_method()
    patterns = (
        (r"^/pulls/\d+/merge$", "merge"),
        (r"^/pulls/\d+/update-branch$", "update_branch"),
        (r"^/pulls/\d+/reviews", "reviews"),
        (r"^/pulls/\d+/files", "pr_files"),
        (r"^/pulls/\d+$", "pr_detail"),
        (r"^/pulls", "pr_listing"),
        (r"^/actions/workflows/[^/]+/runs", "workflow_runs"),
        (r"^/actions/", "actions_other"),
        (r"^/compare/", "comparison"),
        (r"^/git/ref", "refs"),
        (r"^/git/", "git_objects"),
        (r"^/contents/", "contents"),
        (r"^/commits/[^/]+/check-runs", "required_checks"),
        (r"^/issues/\d+/labels", "label_writes"),
        (r"^/issues", "issues"),
        (r"^/graphql$", "graphql"),
    )
    family = next((name for pattern, name in patterns if re.search(pattern, path)), "other")
    return method + ":" + family


@contextmanager
def telemetry_urlopen(request, timeout):
    """Measure physical API attempts through response consumption, excluding retry sleeps."""
    global TELEMETRY_API_CALLS, TELEMETRY_RATE_LIMIT_FAILURES
    TELEMETRY_API_CALLS += 1
    family = api_family(request)
    TELEMETRY_API_FAMILIES[family] = TELEMETRY_API_FAMILIES.get(family, 0) + 1
    data = TELEMETRY_API_TIMINGS.setdefault(family, {"calls": 0, "seconds": 0.0, "maxSeconds": 0.0,
                                                     "outcomes": {}})
    started = time.perf_counter()
    outcome = "success"
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            yield response
    except urllib.error.HTTPError as error:
        outcome = "http_" + str(error.code) if 100 <= error.code <= 599 else "http_other"
        if error.code == 429 or (error.code == 403 and error.headers and
                (error.headers.get("X-RateLimit-Remaining") == "0" or error.headers.get("Retry-After"))):
            TELEMETRY_RATE_LIMIT_FAILURES += 1
        raise
    except (TimeoutError, urllib.error.URLError, ConnectionError):
        outcome = "transport_error"
        raise
    except Exception:
        outcome = "response_error"
        raise
    finally:
        elapsed = max(0, time.perf_counter() - started)
        data["calls"] += 1
        data["seconds"] += elapsed
        data["maxSeconds"] = max(data["maxSeconds"], elapsed)
        data["outcomes"][outcome] = data["outcomes"].get(outcome, 0) + 1


def api_timing_snapshot():
    return {name: {"calls": data["calls"], "seconds": round(data["seconds"], 3),
                   "maxSeconds": round(data["maxSeconds"], 3),
                   "outcomes": dict(sorted(data["outcomes"].items()))}
            for name, data in sorted(TELEMETRY_API_TIMINGS.items())}


def setting(name, default, low, high):
    """A bounded integer from a repository variable; an unset or invalid value keeps the default."""
    try:
        return max(low, min(high, int(os.environ.get(name) or default)))
    except ValueError:
        return default


# Re-runs of the failed jobs of one CI run after a verified infrastructure failure (repository variable
# FLIE_MERGE_QUEUE_INFRA_RETRIES, 0 to 5). GitHub's run_attempt counts them, so no state is kept here.
INFRA_RETRIES = setting("INFRA_RETRIES", 2, 0, 5)
# workflow_dispatch runs started for one head before the queue stops dispatching and reports instead.
MAX_DISPATCHES = 3
# A run waiting for a runner should not monopolize main. Running CI retains its longer reservation.
CI_QUEUE_WAIT_MINUTES = setting("CI_QUEUE_WAIT_MINUTES", 2, 1, 120)
CI_STUCK_MINUTES = setting("CI_STUCK_MINUTES", 120, 30, 1440)
# An unanswered Factory publish.sync request is given up after this, and no longer holds the queue.
FACTORY_GIVE_UP_MINUTES = setting("FACTORY_GIVE_UP_MINUTES", 240, 30, 1440)
INFRA_TITLE = "Infrastructure failure"  # annotation title written by .github/scripts/ci-retry.py
# Steps whose failure cannot come from the change under test: runner set-up, checkout, toolchain and cache
# restoration, and system package or browser installation (which use the runner's network, not repository code).
INFRA_STEPS = {
    "Set up job", "Complete job", "Check out", "Set up Node.js", "Set up Node.js for reduced checks",
    "Restore the formatter and type-checker caches", "Find the Playwright version", "Restore the Playwright browsers",
    "Install Chromium for browser tests", "Run npx playwright install --with-deps chromium",
    "Ensure PDF text extractor is available", "Restore the pdftotext extraction cache",
    "Restore content-addressed formatting cache",
}
INFRA_STEP_PREFIXES = ("Run actions/checkout@", "Run actions/setup-node@", "Run actions/cache@",
                       "Run actions/cache/restore@", "Post ")
RUNNER_LOST = re.compile(r"runner has received a shutdown signal|lost communication with the server|"
                         r"hosted runner encountered an error|runner .* did not respond|"
                         r"Failed to (?:download|resolve) action", re.IGNORECASE)
FAILED = {"failure", "cancelled", "timed_out", "startup_failure"}
DECISIONS = []  # (number, state, reason) of this sweep, for the job summary
sleep = time.sleep
monotonic = time.monotonic
POLL_SECONDS = 15
PRIORITY_POLL_SECONDS = 5
PRIORITY_PREPARE_SECONDS = 60
# Ordinary reservations re-read the live queue each normal poll (at most
# 15 seconds of intentional sleep, plus GitHub API and execution latency).
# Bounded lookahead starts source CI without moving main or updating branches.
CI_LOOKAHEAD = setting("CI_LOOKAHEAD", 2, 0, 4)
CI_LOOKAHEAD_SECONDS = 60
CLOSED_LABEL_SCAN_SECONDS = 120
# Never repeatedly invalidate a recent CI run merely to update its base.
# Bound the grace so stale work cannot starve the queue.
SYNC_CI_GRACE_SECONDS = 180
# Prefiling can overlap a slow Factory executor, but a fast executor completes against the old main and
# causes another sync plus stale CI. Default to one current-base sync per selected publication.
SPECULATIVE_SYNC = os.environ.get("SPECULATIVE_SYNC", "").lower() == "true"
BATCH_SIZE = setting("BATCH_SIZE", 1, 1, 8)
# Optional preparation is not an admitted integration. Do not reserve main indefinitely for it.
# Operator cap; zero disables preparation. The batch module chooses a bounded
# allowance from exact-head CI timings and freezes it for each reservation.
BATCH_PREPARE_RESERVATION_SECONDS = setting("BATCH_PREPARE_RESERVATION_SECONDS", 900, 0, 900)
# Match the batch preparation request's durable expiration; waiting is non-exclusive.
BATCH_SYNC_WAIT_MINUTES = 10
RECONCILE_SECONDS = 24 * 60  # leave time for checkout, token creation, summary and follow-up


def phase_call(name, function, *args, **kwargs):
    """Measure serialized work and deliberate waiting separately; never change the decision."""
    started = monotonic()
    calls_before = TELEMETRY_API_CALLS
    if name in {"batch_reconcile", "ordinary_sweep", "reserved_head_poll", "recovery_cleanup"}:
        notice(f"Reconciliation phase starting: {name}")
    try:
        return function(*args, **kwargs)
    finally:
        elapsed = max(0, monotonic() - started)
        data = RECONCILE_PHASES.setdefault(name, {"calls": 0, "seconds": 0.0, "maxSeconds": 0.0})
        data["calls"] += 1
        data["seconds"] += elapsed
        data["maxSeconds"] = max(data["maxSeconds"], elapsed)
        trace("phase_completed", phase=name, durationMs=int(elapsed * 1000),
              apiCalls=TELEMETRY_API_CALLS - calls_before)
        if elapsed >= 10 and name != "poll_wait":
            notice(f"Reconciliation phase {name}: {elapsed:.2f}s; API attempts={TELEMETRY_API_CALLS - calls_before}")


def now():
    return datetime.datetime.now(datetime.timezone.utc)


def parse_time(value):
    return datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
REQUEST_ID = re.compile(r"fr-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\Z")


def immutable_read_path(path):
    """Only address immutable objects by complete object ID, never a branch, PR or check."""
    return bool(re.fullmatch(
        r"/git/(?:commits|trees)/[0-9a-f]{40}|"
        r"/compare/[0-9a-f]{40}\.\.\.[0-9a-f]{40}\?per_page=1", path))


def remember_immutable(key, raw):
    global IMMUTABLE_CACHE_BYTES
    if len(raw) > IMMUTABLE_CACHE_MAX_BYTES:
        return
    old = IMMUTABLE_CACHE.pop(key, None)
    if old is not None:
        IMMUTABLE_CACHE_BYTES -= len(old)
    IMMUTABLE_CACHE[key] = raw
    IMMUTABLE_CACHE_BYTES += len(raw)
    while (len(IMMUTABLE_CACHE) > IMMUTABLE_CACHE_MAX_ENTRIES
           or IMMUTABLE_CACHE_BYTES > IMMUTABLE_CACHE_MAX_BYTES):
        _, old = IMMUTABLE_CACHE.popitem(last=False)
        IMMUTABLE_CACHE_BYTES -= len(old)


def reset_immutable_cache():
    global IMMUTABLE_CACHE_BYTES, IMMUTABLE_CACHE_HITS, IMMUTABLE_CACHE_MISSES
    IMMUTABLE_CACHE.clear()
    IMMUTABLE_CACHE_BYTES = IMMUTABLE_CACHE_HITS = IMMUTABLE_CACHE_MISSES = 0
    ANCESTRY_CACHE.clear()
    INVENTORY_CACHE.clear()
    for key in RANKING_CACHE_STATS:
        RANKING_CACHE_STATS[key] = 0


_recovery_spec = importlib.util.spec_from_file_location(
    "merge_queue_recovery", Path(__file__).with_name("merge-queue-recovery.py"))
recovery = importlib.util.module_from_spec(_recovery_spec)
_recovery_spec.loader.exec_module(recovery)

_import_spec = importlib.util.spec_from_file_location(
    "merge_queue_reviewed_import", Path(__file__).with_name("merge-queue-reviewed-import.py"))
reviewed_import = importlib.util.module_from_spec(_import_spec)
_import_spec.loader.exec_module(reviewed_import)


def api(method, path, body=None, token=None):
    return recovery.call(lambda: _api_once(method, path, body, token), method, path, notice, sleep)


def _api_once(method, path, body=None, token=None):
    global IMMUTABLE_CACHE_HITS, IMMUTABLE_CACHE_MISSES
    # The worker's ordinary token is fixed. Never share a read made with an
    # explicit token or memoize any write, check run, ref, review or PR state.
    key = None
    if method == "GET" and body is None and token is None and immutable_read_path(path):
        key = (os.environ.get("GITHUB_API_URL", "https://api.github.com"), ROOT, path)
        if key in IMMUTABLE_CACHE:
            IMMUTABLE_CACHE.move_to_end(key)
            IMMUTABLE_CACHE_HITS += 1
            return json.loads(IMMUTABLE_CACHE[key])  # caller gets an independent object
        IMMUTABLE_CACHE_MISSES += 1
    data = None if body is None else json.dumps(body).encode()
    request = urllib.request.Request(
        os.environ.get("GITHUB_API_URL", "https://api.github.com") + ROOT + path,
        data=data, method=method, headers={
            "Authorization": "Bearer " + (token or os.environ["GH_TOKEN"]),
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
        })
    with telemetry_urlopen(request, timeout=30) as response:
        raw = response.read()
        result = json.loads(raw) if raw else None
        if key is not None and isinstance(result, dict) and not result.get("truncated"):
            remember_immutable(key, raw)
        # One observational identifier for successful queue-session Factory filings,
        # including batch and speculative requests. No extra reads or writes.
        filed = re.fullmatch(r"/contents/factory-requests/(fr-[0-9a-f-]{36})\.json", path)
        if method == "PUT" and filed and isinstance(body, dict) and body.get("branch") == FACTORY_BRANCH:
            notice("Factory sync request filed " + filed[1])
        return result


def graphql(query, variables):
    request = urllib.request.Request(
        os.environ.get("GITHUB_GRAPHQL_URL", "https://api.github.com/graphql"),
        data=json.dumps({"query": query, "variables": variables}).encode(), method="POST", headers={
            "Authorization": "Bearer " + os.environ["GH_TOKEN"], "Accept": "application/json"})
    with telemetry_urlopen(request, timeout=30) as response:
        answer = json.loads(response.read())
    if answer.get("errors") or not answer.get("data"):
        global TELEMETRY_RATE_LIMIT_FAILURES
        if any(isinstance(error, dict) and error.get("type") == "RATE_LIMITED"
               for error in answer.get("errors") or []):
            TELEMETRY_RATE_LIMIT_FAILURES += 1
        raise RuntimeError(f"GraphQL query failed: {answer.get('errors')}")
    return answer["data"]


THREADS = """query($owner: String!, $name: String!, $number: Int!, $cursor: String) {
  repository(owner: $owner, name: $name) { pullRequest(number: $number) {
    reviewThreads(first: 100, after: $cursor) { nodes { isResolved } pageInfo { hasNextPage endCursor } } } } }"""


def unresolved_threads(number):
    """Count unresolved review conversations; fails closed on an incomplete answer."""
    owner, name = REPO.split("/")
    count, cursor = 0, None
    for _ in range(50):
        threads = graphql(THREADS, {"owner": owner, "name": name, "number": number, "cursor": cursor})[
            "repository"]["pullRequest"]["reviewThreads"]
        count += sum(1 for t in threads["nodes"] if not t["isResolved"])
        if not threads["pageInfo"]["hasNextPage"]:
            return count
        cursor = threads["pageInfo"]["endCursor"]
    raise RuntimeError("Review thread pagination limit exceeded")


def pages(path):
    sep = "&" if "?" in path else "?"
    for page in range(1, 101):
        batch = api("GET", f"{path}{sep}per_page=100&page={page}")
        yield from batch
        if len(batch) < 100:
            return
    raise RuntimeError("Pagination limit exceeded; refusing incomplete queue")


def labels(pr):
    return {item["name"] for item in pr["labels"]}


def priority_key(pr):
    created = parse_time(pr["created_at"])
    urgent = PRIORITY in labels(pr)
    return (created - PRIORITY_ADVANCE if urgent else created, not urgent, created, pr["number"])


def candidates(pulls):
    return sorted(
        (p for p in pulls if READY in labels(p) and not p["draft"]
         and p["state"] == "open" and p["base"]["ref"] == "main"
         and not p.get("head", {}).get("ref", "").startswith(BATCH_PREFIX)),
        key=priority_key)


def protection_ok(rules):
    status = any(
        rule["type"] == "required_status_checks"
        and rule["parameters"].get("strict_required_status_checks_policy") is True
        and any(c.get("context") == CHECK and c.get("integration_id") == 15368
                for c in rule["parameters"].get("required_status_checks", []))
        for rule in rules)
    review = any(
        rule["type"] == "pull_request"
        and rule["parameters"].get("required_approving_review_count", 0) >= 1
        and all(rule["parameters"].get(k) is True for k in (
            "dismiss_stale_reviews_on_push", "require_code_owner_review",
            "require_last_push_approval", "required_review_thread_resolution"))
        for rule in rules)
    return status and review


def separate_review_rule(rules):
    # The bypass must be review-only; a single combined rule set is unsafe.
    ci = {r.get("ruleset_id") for r in rules if r["type"] == "required_status_checks"
          and r["parameters"].get("strict_required_status_checks_policy") is True
          and any(c.get("context") == CHECK for c in r["parameters"].get("required_status_checks", []))}
    review = {r.get("ruleset_id") for r in rules if r["type"] == "pull_request"
              and r["parameters"].get("required_approving_review_count", 0) >= 1}
    core = {r.get("ruleset_id") for r in rules if r["type"] == "pull_request"
            and r["parameters"].get("required_approving_review_count") == 0
            and r["parameters"].get("required_review_thread_resolution") is True}
    return bool((ci & core) - {None}) and bool(review - ci - {None})


def owner_approved(reviews, owner, head):
    # A comment does not supersede a decision; a dismissal or change request does.
    decisions = [r for r in reviews if (r.get("user") or {}).get("login", "").lower() == owner.lower()
                 and r["state"] in {"APPROVED", "CHANGES_REQUESTED", "DISMISSED"}]
    if not decisions:
        return False
    last = max(decisions, key=lambda r: (r.get("submitted_at") or "", r["id"]))
    return last["state"] == "APPROVED" and last["commit_id"] == head


def owner_authored(pr, owner):
    return (pr.get("user") or {}).get("login", "").lower() == owner.lower()


def no_changes_requested(reviews):
    # A review-only App merge still honors outstanding changes requested by any reviewer.
    decisions = {}
    for review in sorted(reviews, key=lambda x: (x.get("submitted_at") or "", x["id"])):
        user = (review.get("user") or {}).get("login", "").lower()
        if user and review["state"] in {"APPROVED", "CHANGES_REQUESTED", "DISMISSED"}:
            decisions[user] = review["state"]
    return "CHANGES_REQUESTED" not in decisions.values()


def owner_merge_allowed(pr, owner, reviews):
    return owner_authored(pr, owner) and no_changes_requested(reviews)


def queue_label_authorized(pr, owner):
    """The owner delegates approval to durable queue membership for same-repo PRs.

    Reviewed imports retain their separate evidence-binding gate. The review
    App can bypass only the approval rule, never strict CI or conversation rules.
    """
    return (bool(candidates([pr])) and same_repo(pr)
            and not pr["head"]["ref"].startswith(reviewed_import.PREFIX))


def queue_merge_allowed(pr, owner, reviews):
    return queue_label_authorized(pr, owner) and no_changes_requested(reviews)


def reviewed_import_candidate(pr):
    return (os.environ.get("REVIEWED_IMPORT_PUBLISH_ENABLED", "").lower() == "true"
            and reviewed_import.candidate(pr, REPO))


def verified_import_merge_allowed(pr, base):
    if not reviewed_import_candidate(pr):
        return False
    try:
        return reviewed_import.verify(pr, base, REPO, api, read_file) is True
    except Exception as error:  # noqa: BLE001 - unavailable or ambiguous evidence never authorizes an App merge
        reason = str(error) if re.fullmatch(r"[A-Z_]{1,80}", str(error)) else type(error).__name__
        notice(f"#{pr['number']}: reviewed-import proof unavailable ({reason}); "
               "fresh exact preparation or ordinary owner approval required")
        return False


IMPORT_CHECKS = OrderedDict()
IMPORT_CHECK_LIMIT = 64


def remember_import_check(key, value):
    IMPORT_CHECKS[key] = value
    while len(IMPORT_CHECKS) > IMPORT_CHECK_LIMIT:
        IMPORT_CHECKS.popitem(last=False)
    return value


def superseded_import_paths(pr, base):
    """Files that main changed after the import was prepared; empty when none or unknown.

    Negative-only and advisory: it never admits an import, and an unavailable
    comparison leaves the ordinary path and its proof in charge.
    """
    if not reviewed_import_candidate(pr):
        return []
    branch = pr["head"]["ref"]  # binds the preparation's base and patch
    found = IMPORT_CHECKS.get(("superseded", branch)) or IMPORT_CHECKS.get(("current", branch, base))
    if found is not None:
        return found
    try:
        paths = reviewed_import.superseded(pr, base, REPO)
    except Exception as error:  # noqa: BLE001 - an optional check must not stop the queue
        notice(f"#{pr['number']}: reviewed-import freshness unavailable ({type(error).__name__})")
        return []
    return remember_import_check(("superseded", branch) if paths else ("current", branch, base), paths)


def import_may_reserve(pr, base):
    """Let an import hold the queue during CI only after its complete proof on this exact head and base.

    The result is used for waiting only; the merge verifies the proof again.
    """
    key = ("proof", pr["number"], pr["head"]["sha"], base, pr.get("body"))
    if key in IMPORT_CHECKS:
        return IMPORT_CHECKS[key]
    return remember_import_check(key, verified_import_merge_allowed(pr, base))


def same_repo(pr):
    return ((pr["head"].get("repo") or {}).get("full_name") or "").lower() == REPO.lower()


def update_refused(pr, error, enabled):
    """Classify a refused update-branch: a moved head is retried, a conflict or a change the workflow
    token may not push needs the owning agent."""
    reason, _, _ = recovery.classify(error)
    detail = error.read().decode(errors="replace")[:300] if error.fp else str(error)
    lowered = detail.lower()
    # A rate-limit refusal is transient, not a branch-specific permission
    # blocker. No update was accepted, so do not reserve main for this PR.
    if reason == "API_RATE_LIMIT":
        mark(pr, "queue:waiting", "Branch synchronization rate limited; retry without reserving the queue", enabled)
        return "retry"
    if "expected head sha" in lowered or error.code == 409:
        mark(pr, "queue:waiting", "Head moved while synchronizing with main; retry next sweep", enabled)
        return "busy"
    if "workflow" in lowered:
        mark(pr, "queue:blocked", "main changed workflow files the queue may not push into this branch; merge main "
             "into it by hand", enabled)
    elif "conflict" in lowered:
        mark(pr, "queue:blocked", "Merge conflict with main; the owning agent must merge main and resolve it", enabled)
    elif reason in {"API_PERMISSION_DENIED", "INTEGRATION_PERMISSION_DENIED", "ACTIONS_PR_CREATION_DISABLED"}:
        # A permission refusal cannot be cured by polling this exact head/base.
        # Let the existing snapshot-scoped blocker cache suppress repeated writes.
        mark(pr, "queue:blocked", f"Branch synchronization permission denied ({error.code}, {reason}); "
             "maintainer action required", enabled)
    else:
        mark(pr, "queue:waiting", f"update-branch refused ({error.code}): {detail}; retry next sweep", enabled)
        return "busy"
    return "skip"


def relevant_runs(runs, head, branch):
    return [r for r in runs if r["head_sha"] == head and r["head_branch"] == branch
            and r["event"] in {"pull_request", "workflow_dispatch"}]


def latest_run(runs, head, branch):
    """The CI run that decides this exact head, or None: the newest pull_request run while it is unfinished
    (GitHub expects the required check from it, and a re-run or an approval keeps its original created_at,
    so a dispatched run started meanwhile looks newer: #301, 14 Dec 2026), otherwise the newest run."""
    relevant = relevant_runs(runs, head, branch)
    pull = max((r for r in relevant if r["event"] == "pull_request"), key=lambda r: (r["created_at"], r["id"]),
               default=None)
    if pull and pull["status"] != "completed":
        return pull
    return max(relevant, key=lambda r: (r["created_at"], r["id"]), default=None)


def ci_state(runs, head, branch):
    relevant = relevant_runs(runs, head, branch)
    if not relevant:
        return "missing"
    # GitHub keeps expecting the required check while the latest pull_request run of the
    # head is held for approval, even when a dispatched run passed (#270, 14 Dec 2026).
    pull = [r for r in relevant if r["event"] == "pull_request"]
    if pull and max(pull, key=lambda r: (r["created_at"], r["id"])).get("conclusion") == "action_required":
        return "held"
    latest = latest_run(runs, head, branch)
    if latest.get("conclusion") == "action_required":
        return "held"
    if latest["status"] != "completed":
        return "pending"
    return "success" if latest["conclusion"] == "success" else "failed"


def infra_step(name):
    return name in INFRA_STEPS or name.startswith(INFRA_STEP_PREFIXES)


def classify_failure(jobs, annotations):
    """('infrastructure' | 'not-started' | 'validation', explanation) for a failed CI run.

    jobs are the run's latest-attempt jobs; annotations maps a job id to its check-run annotations. A failure counts
    as infrastructure only when every failed job is explained by the runner or the network: an "Infrastructure
    failure" annotation from ci-retry.py, a lost-runner message, a job cancelled before any step failed, or only
    set-up and installation steps failing. Anything else, including a failure we cannot explain, is validation."""
    if not jobs:
        return "not-started", "no job ran (approval expired or the workflow did not start)"
    failed = [j for j in jobs if j.get("conclusion") in FAILED and j["name"] != CHECK]
    if not failed:
        # Its runner may hang before the first step (#1436, 24 December 2026). Re-running it on the same head
        # decides nothing by itself: the check must still turn green from the other jobs' results.
        aggregate = [j for j in jobs if j["name"] == CHECK and j.get("conclusion") in FAILED]
        if len(jobs) > 1 and aggregate and all(
                j["conclusion"] == "cancelled" and not any(s.get("conclusion") for s in j.get("steps") or [])
                for j in aggregate):
            return "infrastructure", f"{CHECK}: cancelled before its first step"
        return "validation", "only the aggregate required check failed"
    causes = []
    for job in failed:
        notes = annotations.get(job["id"], [])
        steps = [s["name"] for s in job.get("steps") or [] if s.get("conclusion") in FAILED]
        infra = [n.get("message") or "" for n in notes
                 if n.get("title") == INFRA_TITLE or RUNNER_LOST.search(n.get("message") or "")]
        if infra:
            causes.append(f"{job['name']}: {infra[0][:160]}")
        elif job["conclusion"] == "cancelled" and not any(s.get("conclusion") == "failure" for s in job.get("steps") or []):
            causes.append(f"{job['name']}: cancelled before completion")
        elif steps and all(infra_step(step) for step in steps):
            causes.append(f"{job['name']}: {', '.join(steps)}")
        else:
            return "validation", f"{job['name']}: {', '.join(steps) or job['conclusion']}"
    return "infrastructure", "; ".join(causes)


def run_details(run):
    jobs = api("GET", f"/actions/runs/{run['id']}/jobs?filter=latest&per_page=100")["jobs"]
    annotations = {j["id"]: api("GET", f"/check-runs/{j['id']}/annotations?per_page=50")
                   for j in jobs if j.get("conclusion") in FAILED and j["name"] != CHECK}
    return jobs, annotations


def run_failure(run):
    return classify_failure(*run_details(run))


# A new security advisory turns the dependency audit red on every open PR at once, and the lockfile
# update that repairs it reaches the others only through main. run-parallel.sh names each failed check.
AUDIT_JOB = "Static and repository checks"
AUDIT_STEP = "Audit, format, lint, type check, demo quota tests and repository checks"
AUDIT_CHECK = "Audit dependencies"
LOCKFILE = "package-lock.json"
PARALLEL_FAILURE = re.compile(r"(.+) failed \(exit \d+\); expand its log group above")
STEP_EXIT = re.compile(r"Process completed with exit code \d+\.")


def audit_only_failure(jobs, annotations):
    """True only when the dependency audit is the one thing that failed in the run. Any other failed job,
    step or check, and any failure annotation we do not recognize, means the PR needs its own fix."""
    failed = [j for j in jobs if j.get("conclusion") in FAILED and j["name"] != CHECK]
    if len(failed) != 1 or failed[0]["name"] != AUDIT_JOB or failed[0]["conclusion"] != "failure":
        return False
    steps = [s["name"] for s in failed[0].get("steps") or [] if s.get("conclusion") in FAILED]
    if steps != [AUDIT_STEP]:
        return False
    messages = [n.get("message") or "" for n in annotations.get(failed[0]["id"], [])
                if n.get("annotation_level") == "failure"]
    checks = {match[1] for match in map(PARALLEL_FAILURE.fullmatch, messages) if match}
    return checks == {AUDIT_CHECK} and all(
        PARALLEL_FAILURE.fullmatch(m) or STEP_EXIT.fullmatch(m) for m in messages)


def lockfile_blob(ref):
    try:
        return api("GET", f"/contents/{LOCKFILE}?ref={urllib.parse.quote(ref, safe='')}").get("sha")
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return None
        raise


def audit_repaired_on_main(run, comparison, base):
    """Whether synchronizing may repair a red PR: only its audit failed, and main's lockfile has changed since
    the PR last merged main. Synchronizing moves that merge base, so each lockfile change on main allows at
    most one retry per PR, without stored state."""
    merge_base = (comparison.get("merge_base_commit") or {}).get("sha")
    if not merge_base:
        return False
    jobs, annotations = run_details(run)
    if not audit_only_failure(jobs, annotations):
        return False
    before, after = lockfile_blob(merge_base), lockfile_blob(base)
    return bool(before and after and before != after)


# Formatting recovery is opt-in via queue:ready, uses trusted main's formatter/configuration,
# and never checks out or executes a PR. The workflow token cannot trigger ordinary push CI;
# after a repair the existing exact-head CI dispatch path is used.
FORMAT_REPAIR_MESSAGE = "style: repair Prettier formatting (merge queue)"
FORMAT_REPAIR_ATTEMPTED = set()
FORMAT_JOB_STEPS = {
    "Static and repository checks": "Audit, format, lint, type check, demo quota tests and repository checks",
    "Legal formatting and repository checks": "Check changed reduced-scope files with locked Prettier",
}
FORMAT_SUFFIXES = {".json", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".scss", ".html"}
FORMAT_MAX_FILES = 12
FORMAT_MAX_BYTES = 512 * 1024


def format_repair_path(path):
    """Exclude legal records, source archives, workflow/config files and generated material."""
    parts = path.split("/")
    if any(part in {"", ".", "..", "node_modules", "dist", "coverage", ".angular", ".wrangler"} for part in parts):
        return False
    if any(part.startswith(".") for part in parts):
        return False
    if path.startswith("docs/legal-knowledge/"):
        return path.endswith(".schema.json") and not path.startswith("docs/legal-knowledge/generated/")
    if path.startswith(("legal-sources/", "legal-factory/", "docs/")):
        return False
    name = parts[-1]
    if name in {"package.json", "package-lock.json", "npm-shrinkwrap.json"}:
        return False
    return Path(path).suffix.lower() in FORMAT_SUFFIXES


def format_config_changed(files):
    return any(Path(f["filename"]).name.startswith((".prettier", "prettier.config", ".editorconfig"))
               or Path(f["filename"]).name in {"package.json", "package-lock.json", ".npmrc", ".nvmrc"}
               for f in files)


def format_jobs_only(jobs):
    """Only these failed job/step shapes are candidates; the combined static step is
    ambiguous, so actual formatting changes must be demonstrated independently."""
    failed = [j for j in jobs if j.get("conclusion") not in {"success", "skipped", "neutral"}
              and j.get("name") != CHECK]
    if len(failed) != 1:
        return False
    job = failed[0]
    bad = [step["name"] for step in job.get("steps", []) if step.get("conclusion") in FAILED]
    return (job.get("conclusion") == "failure" and job.get("name") in FORMAT_JOB_STEPS
            and bad == [FORMAT_JOB_STEPS[job["name"]]])


def strict_json(data):
    def pairs(items):
        result = {}
        for key, value in items:
            if key in result:
                raise ValueError("duplicate JSON key")
            result[key] = value
        return result

    def reject_constant(value):
        raise ValueError("invalid JSON constant: " + value)

    return json.loads(data, object_pairs_hook=pairs, parse_float=decimal.Decimal,
                      parse_int=decimal.Decimal, parse_constant=reject_constant)


def same_json(left, right):
    """Check values, types and object order, without floating-point rounding."""
    if type(left) is not type(right):
        return False
    if isinstance(left, dict):
        return list(left) == list(right) and all(same_json(left[k], right[k]) for k in left)
    if isinstance(left, list):
        return len(left) == len(right) and all(same_json(a, b) for a, b in zip(left, right))
    return left == right


def prettier_bytes(path, original):
    root = Path(__file__).resolve().parents[2]
    version = json.loads((root / "package.json").read_text())["devDependencies"]["prettier"]
    if not re.fullmatch(r"\d+\.\d+\.\d+", version):
        raise ValueError("Prettier must have an exact trusted version")
    # Do not expose write tokens or environment secrets to the formatter/npm.
    env = {k: os.environ[k] for k in ("PATH", "HOME", "TMPDIR", "TEMP", "CI", "SYSTEMROOT")
           if k in os.environ}
    env["npm_config_ignore_scripts"] = "true"
    result = subprocess.run(
        ["npx", "--yes", "--package", "prettier@" + version, "--", "prettier",
         "--config", str(root / ".prettierrc"), "--no-editorconfig",
         "--ignore-path", str(root / ".prettierignore"), "--stdin-filepath", path],
        input=original, stdout=subprocess.PIPE, stderr=subprocess.PIPE, cwd=root, env=env,
        timeout=60, check=True)
    return result.stdout


def format_tree_entry(root, path):
    """Resolve the actual Git entry, never follow a symlink or submodule."""
    tree = root
    for i, part in enumerate(path.split("/")):
        entries = api("GET", f"/git/trees/{tree}")
        if entries.get("truncated"):
            return None
        entry = next((e for e in entries["tree"] if e["path"] == part), None)
        if entry is None:
            return None
        if i == len(path.split("/")) - 1:
            return entry if entry["type"] == "blob" and entry["mode"] in {"100644", "100755"} else None
        if entry["type"] != "tree":
            return None
        tree = entry["sha"]
    return None


def format_repair(pr, base, run):
    """Return a new head after an atomic, non-forced formatting-only repair, or None.
    One automatic repair per consecutive head; normal agent edits/new base may retry.
    All original CI gates are still required on the resulting commit."""
    number, head, branch = pr["number"], pr["head"]["sha"], pr["head"]["ref"]
    # Factory publications are manifest-controlled; the Factory already formats their JSON.
    if branch.startswith((PUBLISH_PREFIX, BATCH_PREFIX, "legal-factory/")):
        return None
    key = (head, base)
    if key in FORMAT_REPAIR_ATTEMPTED:
        return None
    FORMAT_REPAIR_ATTEMPTED.add(key)
    if len(FORMAT_REPAIR_ATTEMPTED) > 256:
        FORMAT_REPAIR_ATTEMPTED.clear()
        FORMAT_REPAIR_ATTEMPTED.add(key)
    response = api("GET", f"/actions/runs/{run['id']}/jobs?filter=latest&per_page=100")
    jobs = response["jobs"]
    if response.get("total_count", len(jobs)) != len(jobs) or not format_jobs_only(jobs):
        return None
    commit = api("GET", f"/git/commits/{head}")
    if commit["message"].splitlines()[0] == FORMAT_REPAIR_MESSAGE:
        return None
    files = list(pages(f"/pulls/{number}/files"))
    if len(files) != pr["changed_files"] or format_config_changed(files):
        return None
    selected = [f for f in files if f.get("status") in {"added", "modified", "renamed"}
                and format_repair_path(f["filename"])]
    if not selected or len(selected) > FORMAT_MAX_FILES:
        return None
    root = commit["tree"]["sha"]
    changes = []
    for file in selected:
        path = file["filename"]
        entry = format_tree_entry(root, path)
        if not entry or entry["sha"] != file.get("sha"):
            return None
        blob = api("GET", f"/git/blobs/{entry['sha']}")
        if blob.get("encoding") != "base64" or blob.get("size", FORMAT_MAX_BYTES + 1) > FORMAT_MAX_BYTES:
            return None
        original = base64.b64decode(blob["content"])
        if len(original) > FORMAT_MAX_BYTES:
            return None
        try:
            original.decode("utf-8")
            formatted = prettier_bytes(path, original)
            content = formatted.decode("utf-8")
            if not formatted or len(formatted) > FORMAT_MAX_BYTES:
                return None
            if formatted == original:
                continue
            if path.endswith(".json") and not same_json(strict_json(original), strict_json(formatted)):
                return None
        except (ValueError, OSError, subprocess.SubprocessError) as error:
            notice(f"#{number}: formatter could not safely process {path}: {type(error).__name__}")
            return None
        changes.append({"path": path, "mode": entry["mode"], "type": "blob", "content": content})
    if not changes:
        return None
    # Recheck the exact head, queue opt-in, base and repository immediately before writing.
    fresh = api("GET", f"/pulls/{number}")
    if (not candidates([fresh]) or not same_repo(fresh) or fresh["head"]["sha"] != head
            or fresh["head"]["ref"] != branch or main_sha() != base):
        return None
    ref = urllib.parse.quote("heads/" + branch, safe="/")
    if api("GET", f"/git/ref/{ref}")["object"]["sha"] != head:
        return None
    tree = api("POST", "/git/trees", {"base_tree": root, "tree": changes})["sha"]
    new = api("POST", "/git/commits", {"message": FORMAT_REPAIR_MESSAGE, "tree": tree,
                                     "parents": [head]})["sha"]
    # GitHub refuses a non-fast-forward update if an agent/Factory has moved the branch.
    if api("GET", f"/git/ref/{ref}")["object"]["sha"] != head:
        return None
    api("PATCH", f"/git/refs/{ref}", {"sha": new, "force": False})
    notice(f"#{number}: formatted {len(changes)} changed file(s) in {new[:12]}")
    return new


def ci_runs(head):
    return api("GET", f"/actions/workflows/ci.yml/runs?head_sha={head}&per_page=100")["workflow_runs"]


def required_check_on(sha):
    """Read the actual required aggregate check, not just the enclosing workflow's conclusion."""
    query = urllib.parse.urlencode({"check_name": CHECK, "filter": "latest", "per_page": 100})
    response = api("GET", f"/commits/{sha}/check-runs?{query}")
    if response["total_count"] > len(response["check_runs"]):
        raise RuntimeError("Incomplete required-check listing")
    matches = [c for c in response["check_runs"] if c.get("name") == CHECK
               and (c.get("app") or {}).get("id") == CHECK_APP and c.get("head_sha") == sha]
    if not matches:
        return None
    latest = max(matches, key=lambda c: c["id"])
    return latest.get("status") == "completed" and latest.get("conclusion") == "success"


HELD_RUN_LISTING_SECONDS = 120
_held_run_first_seen = {}


def held_run_listing_lag(number, head):
    """GitHub lists a held run some seconds after its check suite (PR #1243). Allow each exact head one bounded wait
    before the queue blocks it; the wait never approves, dispatches or accepts a check."""
    first = _held_run_first_seen.setdefault((number, head), now())
    return 0 <= (now() - first).total_seconds() < HELD_RUN_LISTING_SECONDS


def hidden_approval_suites(pr, base, runs):
    """GitHub can omit held PR runs from both workflow-run listings (PR #558).

    Check the independent Actions check-suite inventory before accepting a
    dispatch-only result. A suite is evidence of an unresolved approval, not
    authorization to run an unknown workflow or to override branch protection.
    """
    head, branch = pr["head"]["sha"], pr["head"]["ref"]
    relevant = relevant_runs(runs, head, branch)
    # A genuine successful PR run on this head takes precedence over old held
    # suites. The synthetic and exact-head aggregate gates still apply.
    if any(r["event"] == "pull_request" and r["status"] == "completed"
           and r["conclusion"] == "success" for r in relevant):
        return []
    response = api("GET", f"/commits/{head}/check-suites?per_page=100")
    suites = response["check_suites"]
    if response["total_count"] > len(suites):
        raise RuntimeError("Incomplete check-suite listing")
    known = {r.get("check_suite_id") for r in relevant}
    return sorted(s["id"] for s in suites if (s.get("app") or {}).get("id") == CHECK_APP
                  and s.get("head_sha") == head and s.get("head_branch") == branch
                  and s.get("conclusion") == "action_required" and s["id"] not in known
                  and any(p.get("number") == pr["number"] and (p.get("head") or {}).get("sha") == head
                          and (p.get("base") or {}).get("sha") == base
                          for p in s.get("pull_requests") or []))


def ci_approval_state(pr, base, runs, workflow="ci.yml"):
    """Shared single/group admission: no dispatch-only green over a hidden held PR run.

    Resolve a hidden suite through the workflow-specific suite filter first.
    A returned run must bind the exact suite, PR, branch, head and base.
    An unresolved suite is a negative blocker, never a successful check.
    """
    head, branch = pr["head"]["sha"], pr["head"]["ref"]
    state = ci_state(runs, head, branch)
    if state not in ("missing", "success"):
        return state, runs, []
    hidden = hidden_approval_suites(pr, base, runs)
    if not hidden:
        return state, runs, []
    recovered, unresolved = [], []
    for suite in hidden:
        response = api("GET", f"/actions/workflows/{workflow}/runs?check_suite_id={suite}&per_page=100")
        rows = response["workflow_runs"]
        if response.get("total_count", len(rows)) > len(rows):
            raise RuntimeError("Incomplete suite-specific workflow listing")
        matches = [r for r in rows if r.get("check_suite_id") == suite and r.get("head_sha") == head
                   and r.get("head_branch") == branch and r.get("event") == "pull_request"
                   and isinstance(r.get("id"), int)
                   and any(p.get("number") == pr["number"] and (p.get("head") or {}).get("sha") == head
                           and (p.get("base") or {}).get("sha") == base
                           for p in r.get("pull_requests") or [])]
        if len(matches) == 1:
            recovered.extend(matches)
            continue
        # Actions uses the same App for CI, LR7, and other workflows. A suite
        # with no target match is not automatically unrelated: verify a
        # unique exact PR binding in the other known validation workflow.
        other_workflow = {"ci.yml": "legal-quality.yml", "legal-quality.yml": "ci.yml"}.get(workflow)
        if not matches and not rows and other_workflow:
            other = api("GET", f"/actions/workflows/{other_workflow}/runs?check_suite_id={suite}&per_page=100")
            other_rows = other["workflow_runs"]
            if other.get("total_count", len(other_rows)) > len(other_rows):
                raise RuntimeError("Incomplete other-workflow suite listing")
            unrelated = [r for r in other_rows if r.get("check_suite_id") == suite
                         and r.get("head_sha") == head and r.get("head_branch") == branch
                         and r.get("event") == "pull_request" and isinstance(r.get("id"), int)
                         and any(p.get("number") == pr["number"] and (p.get("head") or {}).get("sha") == head
                                 and (p.get("base") or {}).get("sha") == base
                                 for p in r.get("pull_requests") or [])]
            if len(unrelated) == 1 and len(other_rows) == 1:
                notice(f"#{pr['number']}: suite {suite} belongs to {other_workflow}, not {workflow}")
                continue
        # A suite can belong to another PR workflow (CodeQL, acceptance,
        # wake-up, etc.), or be omitted by the workflow-specific listing.
        # Resolve its identity through the repository-wide suite filter.
        # A conflicting/nonempty target listing is not overridden.
        if not rows:
            broad = api("GET", f"/actions/runs?check_suite_id={suite}&per_page=100")
            broad_rows = broad["workflow_runs"]
            if broad.get("total_count", len(broad_rows)) != len(broad_rows):
                raise RuntimeError("Incomplete repository-wide suite listing")
            if len(broad_rows) == 1:
                candidate = broad_rows[0]
                path = candidate.get("path")
                exact = (candidate.get("check_suite_id") == suite
                         and candidate.get("head_sha") == head
                         and candidate.get("head_branch") == branch
                         and candidate.get("event") == "pull_request"
                         and type(candidate.get("id")) is int and candidate["id"] > 0
                         and any(p.get("number") == pr["number"] and (p.get("head") or {}).get("sha") == head
                                 and (p.get("base") or {}).get("sha") == base
                                 for p in candidate.get("pull_requests") or []))
                # GitHub reports paths with an optional @ref suffix.
                identity = path.split("@", 1)[0] if isinstance(path, str) else ""
                if exact and re.fullmatch(r"\.github/workflows/[A-Za-z0-9_.-]+\.ya?ml", identity):
                    if identity == f".github/workflows/{workflow}":
                        recovered.append(candidate)
                        notice(f"#{pr['number']}: recovered suite {suite} through repository-wide listing")
                    else:
                        # This identifies a different workflow, not a passed
                        # check. Required checks and branch protection remain
                        # independently enforced on the exact merge tree.
                        notice(f"#{pr['number']}: suite {suite} belongs to {identity}, not {workflow}")
                    continue
        unresolved.append(suite)
    merged = list({r["id"]: r for r in runs + recovered}.values())
    if unresolved:
        return "hidden", merged, unresolved
    return ci_state(merged, head, branch), merged, []


def approve_held_ci(pr, runs):
    """Approve only the latest held PR run from the exact workflow's verified listing."""
    head, branch = pr["head"]["sha"], pr["head"]["ref"]
    held = [r for r in relevant_runs(runs, head, branch)
            if r["event"] == "pull_request" and r.get("conclusion") == "action_required"]
    if not held:
        return False
    run = max(held, key=lambda r: (r["created_at"], r["id"]))
    api("POST", f"/actions/runs/{run['id']}/approve")
    return True


def required_check_ready(pr, base):
    """If GitHub has a check on the current synthetic merge, it must also be green.

    Otherwise require the exact head check. GitHub still decides whether all
    applicable checks satisfy branch protection at the actual merge endpoint.
    """
    head = pr["head"]["sha"]
    synthetic = pr.get("merge_commit_sha")
    if synthetic and synthetic != head:
        # A stale synthetic commit must not satisfy the gate.
        commit = api("GET", f"/git/commits/{synthetic}")
        if [p["sha"] for p in commit["parents"]] != [base, head]:
            return False
        state = required_check_on(synthetic)
        if state is not None:
            return state is True
    return required_check_on(head) is True


def check_propagating(run):
    if not run:
        return False
    completed = run.get("updated_at") or run.get("created_at")
    if not completed:
        return False
    return 0 <= (now() - parse_time(completed)).total_seconds() <= CHECK_PROPAGATION_SECONDS


def refusal_key(pr, base, run):
    return (pr["number"], pr["head"]["sha"], base, run["id"], run.get("run_attempt", 1))


def required_check_refusal(code, detail):
    """Only the specific observed 405 is eligible; do not retry other ruleset failures."""
    try:
        message = json.loads(detail).get("message", "")
    except (ValueError, AttributeError):
        return False
    lines = [line.strip() for line in message.splitlines() if line.strip()]
    return (code == 405 and len(lines) == 2 and lines[0] == "Repository rule violations found"
            and lines[1] == f'Required status check "{CHECK}" is expected.')


def merge_refusal_retry(pr, base, run, code, detail):
    if not required_check_refusal(code, detail) or not check_propagating(run):
        return False
    key = refusal_key(pr, base, run)
    MERGE_REFUSALS[key] = MERGE_REFUSALS.get(key, 0) + 1
    return MERGE_REFUSALS[key] < MERGE_REFUSAL_LIMIT


def durable_refusal_snapshot(pr, base, run):
    return {"head": pr["head"]["sha"], "base": base,
            "synthetic": pr.get("merge_commit_sha"), "run": run["id"],
            "attempt": run.get("run_attempt", 1), "updated": run.get("updated_at")}


def durable_refusal_exists(pr, base, run):
    snapshot = durable_refusal_snapshot(pr, base, run)
    prefix = MERGE_REFUSAL_MARKER + "\n"
    for comment in pages(f"/issues/{pr['number']}/comments"):
        if (comment.get("user") or {}).get("login") != "github-actions[bot]":
            continue
        raw = comment.get("body") or ""
        if raw.startswith(prefix):
            try:
                if json.loads(raw[len(prefix):]) == snapshot:
                    return True
            except (ValueError, TypeError):
                continue
    return False


def record_durable_refusal(pr, base, run):
    if not durable_refusal_exists(pr, base, run):
        api("POST", f"/issues/{pr['number']}/comments", {
            "body": MERGE_REFUSAL_MARKER + "\n" + json.dumps(
                durable_refusal_snapshot(pr, base, run), sort_keys=True)})


def sync_refusal_snapshot(pr, base):
    return {"head": pr["head"]["sha"], "branch": pr["head"]["ref"], "base": base}


def durable_sync_refusal_exists(pr, base):
    snapshot = sync_refusal_snapshot(pr, base)
    prefix = SYNC_REFUSAL_MARKER + "\n"
    for comment in pages(f"/issues/{pr['number']}/comments"):
        if (comment.get("user") or {}).get("login") != "github-actions[bot]":
            continue
        raw = comment.get("body") or ""
        if raw.startswith(prefix):
            try:
                if json.loads(raw[len(prefix):]) == snapshot:
                    return True
            except (ValueError, TypeError):
                continue
    return False


def record_sync_refusal(pr, base):
    if not durable_sync_refusal_exists(pr, base):
        api("POST", f"/issues/{pr['number']}/comments", {
            "body": SYNC_REFUSAL_MARKER + "\n" + json.dumps(sync_refusal_snapshot(pr, base), sort_keys=True)})


def recover_blocked_candidate(pr, owner, base):
    """Clear obsolete queue state only after fresh, exact-head gates.

    A head on current main passes every current-base gate. A head behind main whose
    failed CI has since passed (a re-run) only gets its place in the queue back: it is
    synchronized and needs fresh CI like any other. While it kept the label, groups
    passed it without counting a deferral, so it could wait for as long as groups formed.

    No publication sync or review refusal is overridden. Batch admission still
    independently verifies eligibility, source CI, trees and combined CI.
    """
    if ("queue:blocked" not in labels(pr) or not candidates([pr]) or not same_repo(pr)
            or not owner_authored(pr, owner) or publication_id(pr["head"]["ref"])):
        return False
    number, head, branch = pr["number"], pr["head"]["sha"], pr["head"]["ref"]
    fresh = api("GET", f"/pulls/{number}")
    if (not candidates([fresh]) or "queue:blocked" not in labels(fresh) or not same_repo(fresh)
            or not owner_authored(fresh, owner) or fresh["mergeable"] is not True
            or (fresh["head"]["sha"], fresh["head"]["ref"]) != (head, branch)):
        return False
    behind = api("GET", f"/compare/{base}...{head}?per_page=1")["behind_by"] != 0
    runs = ci_runs(head)
    if behind:
        state, ready = ci_state(runs, head, branch), required_check_on(head) is True
    else:
        state, runs, _ = ci_approval_state(fresh, base, runs)
        ready = required_check_ready(fresh, base)
    run = latest_run(runs, head, branch)
    if (state != "success" or not run or not ready
            or (behind and durable_sync_refusal_exists(fresh, base))
            or MERGE_REFUSALS.get(refusal_key(fresh, base, run), 0) >= MERGE_REFUSAL_LIMIT
            or durable_refusal_exists(fresh, base, run) or unresolved_threads(number)
            or not owner_merge_allowed(fresh, owner, list(pages(f"/pulls/{number}/reviews")))):
        return False
    confirmed = api("GET", f"/pulls/{number}")
    if (not candidates([confirmed]) or "queue:blocked" not in labels(confirmed)
            or not same_repo(confirmed) or not owner_authored(confirmed, owner)
            or confirmed["mergeable"] is not True
            or (confirmed["head"]["sha"], confirmed["head"]["ref"]) != (head, branch)
            or confirmed.get("merge_commit_sha") != fresh.get("merge_commit_sha")
            or main_sha() != base):
        return False
    clear_state(confirmed, True, {"queue:blocked"})
    notice(f"#{number}: obsolete blocker cleared; its CI is green"
           + (" and it waits to be synchronized with main" if behind else " on current main"))
    return True


CI_DISPATCH_VISIBILITY_SECONDS = 90
CI_LISTING_RECHECKS = 2
CI_DISPATCH_RECEIPT_LIMIT = 128
CI_DISPATCH_RECEIPTS = OrderedDict()


def dispatch_branch_ci(branch, head):
    """Dispatch CI once while its exact-head run propagates.

    A receipt only suppresses redundant writes; it cannot establish a CI
    result or authorize a merge. Return True only for a live visible run.
    """
    runs = ci_runs(head)
    relevant = relevant_runs(runs, head, branch)
    key = ranking_cache_key(branch, head)
    current = monotonic()
    # Do not evict an unexpired receipt to make space for another dispatch.
    for expired in [k for k, (started, _) in CI_DISPATCH_RECEIPTS.items()
                    if not 0 <= current - started < CI_DISPATCH_VISIBILITY_SECONDS]:
        CI_DISPATCH_RECEIPTS.pop(expired)
    before = frozenset(r["id"] for r in relevant)
    receipt = CI_DISPATCH_RECEIPTS.get(key)
    if any(r["status"] in {"queued", "pending", "requested", "waiting", "in_progress"}
           for r in relevant):
        CI_DISPATCH_RECEIPTS.pop(key, None)
        notice(f"CI dispatch avoided: {branch} {head[:12]} already has active CI")
        return True
    if receipt is not None:
        if before - receipt[1]:
            CI_DISPATCH_RECEIPTS.pop(key, None)
            return True  # newly visible; next admission still evaluates actual result
        notice(f"CI dispatch deferred: {head[:12]} exact-head visibility grace")
        return False
    # Batch preparation may have attempted the same source dispatch before
    # falling back to ordinary admission. Its receipt is a negative hint only.
    batch_receipt = globals().get("_batch_source_dispatches", {}).get(("ci.yml", branch, head))
    if batch_receipt is not None and 0 <= (now() - batch_receipt).total_seconds() < CI_DISPATCH_VISIBILITY_SECONDS:
        notice(f"CI dispatch deferred: {head[:12]} batch dispatch visibility grace")
        return False
    if len(CI_DISPATCH_RECEIPTS) >= CI_DISPATCH_RECEIPT_LIMIT:
        notice("CI dispatch deferred: exact-head visibility receipt capacity")
        return False
    # A push starts its own pull_request CI, listed some seconds later (PR #2034, 31 Dec 2026). Look again
    # before a second full run competes with it for runners; a listed run is still judged by the next admission.
    if not before:
        for _ in range(CI_LISTING_RECHECKS):
            sleep(5)
            if relevant_runs(ci_runs(head), head, branch):
                notice(f"CI dispatch avoided: {branch} {head[:12]} now lists its own CI")
                return True
    # Record before the POST: a lost response may still create a run.
    CI_DISPATCH_RECEIPTS[key] = (current, before)
    dispatch_ci(branch)
    for _ in range(6):
        if {r["id"] for r in relevant_runs(ci_runs(head), head, branch)} - before:
            CI_DISPATCH_RECEIPTS.pop(key, None)
            return True
        sleep(5)
    return False


# Observational evidence only: no extra GitHub reads and no admission authority.
TRACE_LIMIT = 10000
TRACE_COUNT = 0
TRACE_DROPPED = 0
TRACE_FAILED = False
TRACE_MERGED = set()
TRACE_GROUPS = set()
TRACE_DEPTH = []


def trace(event, **fields):
    global TRACE_COUNT, TRACE_DROPPED, TRACE_FAILED
    directory = os.environ.get("QUEUE_TRACE_DIR")
    if not directory or TRACE_FAILED:
        return
    if TRACE_COUNT >= TRACE_LIMIT:
        TRACE_DROPPED += 1
        return
    # Only typed diagnostic values, never API bodies, URLs, paths or PR text.
    safe = {}
    for key in ("pr", "group", "runId", "runAttempt", "candidates", "ready", "waiting",
                "blocked", "capacity", "fileCount", "currentMembers", "staleMembers",
                "ageSeconds", "limitMinutes", "durationSeconds", "durationMs", "apiCalls", "urgentPr",
                "attemptAgeSeconds", "runAgeSeconds", "idleSeconds", "jobCount", "activeJobs", "completedJobs"):
        value = fields.get(key)
        if type(value) is int and 0 <= value <= 10**15:
            safe[key] = value
    for key in ("base", "head", "tree", "observedBase", "mergeSha"):
        value = fields.get(key)
        if isinstance(value, str) and re.fullmatch(r"[0-9a-f]{40}", value):
            safe[key] = value
    for key in ("reason", "stage", "state", "status", "workflow", "phase", "outcome"):
        value = fields.get(key)
        if isinstance(value, str) and re.fullmatch(r"[A-Za-z0-9_.:-]{1,80}", value):
            safe[key] = value
    for key in ("members", "selected", "deferred", "prepared", "current", "stale",
                "readyMembers", "preparingMembers"):
        value = fields.get(key)
        if isinstance(value, list):
            safe[key] = [n for n in value[:100] if type(n) is int and 0 < n <= 10**15]
    for key in ("preparing", "priority", "enabled", "expired"):
        if type(fields.get(key)) is bool:
            safe[key] = fields[key]
    request_id = fields.get("requestId")
    if isinstance(request_id, str) and REQUEST_ID.fullmatch(request_id):
        safe["requestId"] = request_id
    record = dict(schemaVersion=1, sequence=TRACE_COUNT + 1, timestamp=now().isoformat(),
                  workerRunId=os.environ.get("GITHUB_RUN_ID", ""),
                  workerAttempt=os.environ.get("GITHUB_RUN_ATTEMPT", ""), event=event, **safe)
    try:
        folder = Path(directory)
        folder.mkdir(parents=True, exist_ok=True)
        with (folder / "events.jsonl").open("a", encoding="utf-8") as file:
            file.write(json.dumps(record, sort_keys=True) + "\n")
        TRACE_COUNT += 1
        if event == "source_merged" and "pr" in safe:
            TRACE_MERGED.add(safe["pr"])
        if event == "batch_merged" and "group" in safe:
            TRACE_GROUPS.add(safe["group"])
            TRACE_MERGED.update(safe.get("members", []))
        if event in ("queue_snapshot", "batch_queue_snapshot") and "ready" in safe:
            if len(TRACE_DEPTH) < 2:
                TRACE_DEPTH.append(safe["ready"])
            else:
                TRACE_DEPTH[-1] = safe["ready"]
    except OSError:
        TRACE_FAILED = True
        print("::warning::Queue trace persistence unavailable; merge policy unchanged", flush=True)


def trace_summary(enabled):
    directory = os.environ.get("QUEUE_TRACE_DIR")
    if not directory:
        return
    trace("worker_summary", enabled=enabled, apiCalls=TELEMETRY_API_CALLS)
    try:
        folder = Path(directory)
        folder.mkdir(parents=True, exist_ok=True)
        report = {"schemaVersion": 1, "workerRunId": os.environ.get("GITHUB_RUN_ID", ""),
                  "workerAttempt": os.environ.get("GITHUB_RUN_ATTEMPT", ""),
                  "writesEnabled": enabled, "traceRecords": TRACE_COUNT,
                  "droppedRecords": TRACE_DROPPED, "traceWriteFailed": TRACE_FAILED,
                  "sourcePrsMergedObserved": sorted(TRACE_MERGED),
                  "integrationGroupsMergedObserved": sorted(TRACE_GROUPS),
                  "firstObservedReadyDepth": TRACE_DEPTH[0] if TRACE_DEPTH else None,
                  "lastObservedReadyDepth": TRACE_DEPTH[-1] if TRACE_DEPTH else None,
                  "apiCalls": TELEMETRY_API_CALLS, "apiTimings": api_timing_snapshot(),
                  "phaseTimings": RECONCILE_PHASES,
                  "coverage": "observed events only; missing summary or dropped events imply incomplete coverage"}
        (folder / "worker.json").write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    except OSError:
        print("::warning::Queue worker report persistence unavailable", flush=True)


def decision_reason(reason):
    prefixes = (("Filing Factory publish.sync", "FACTORY_SYNC_FILE"),
                ("Factory publish.sync", "FACTORY_SYNC_WAIT"),
                ("Synchronizing with main", "BRANCH_SYNC"),
                ("CI run ", "CI_RESERVATION_OR_RUN"),
                ("CI in_progress", "CI_RUNNING"), ("CI queued", "CI_QUEUED"),
                ("CI failed", "CI_FAILED"), ("Approved the held CI", "CI_APPROVED"),
                ("Actions approval required", "CI_APPROVAL_MISSING"),
                ("Ready to merge; waits", "HEAD_OF_LINE"),
                ("GitHub refused", "GITHUB_REFUSAL"),
                ("Required-check refusal", "CHECK_REFUSAL"),
                ("Reviewed import", "REVIEWED_IMPORT_PROOF"),
                ("Recent exact-head CI", "STALE_CI_GRACE"),
                ("Factory sync refused", "FACTORY_SYNC_REFUSED"))
    return next((code for prefix, code in prefixes if reason.startswith(prefix)), "OTHER")


def notice(text):
    # Annotations are readable through the checks API, so a dry run's decisions can be
    # verified without access to Actions logs.
    print(f"::notice title=Flie merge queue::{text}", flush=True)
    prefix = "Queue batch diagnostic v1: "
    if os.environ.get("QUEUE_TRACE_DIR") and text.startswith(prefix):
        try:
            data = json.loads(text[len(prefix):])
            event = data.pop("event", "")
            if isinstance(event, str) and re.fullmatch(r"[a-z_]{1,60}", event):
                trace("batch_" + event, **data)
        except (ValueError, TypeError):
            pass


def mark(pr, state, reason, enabled):
    number = pr["number"]
    DECISIONS.append((number, state, reason))
    run = re.search(r"/actions/runs/(\d+)", reason)
    request = re.search(r"fr-[0-9a-f-]{36}", reason)
    trace("pr_decision", pr=number, head=(pr.get("head") or {}).get("sha"),
          base=(pr.get("base") or {}).get("sha"), state=state,
          reason=decision_reason(reason), runId=int(run[1]) if run else None,
          requestId=request[0] if request else None, enabled=enabled)
    notice(f"#{number}: {state} — {reason}")
    if not enabled:
        return
    existing = labels(pr)
    for old in sorted((existing & STATES) - {state}):
        api("DELETE", f"/issues/{number}/labels/{urllib.parse.quote(old, safe='')}")
    if state not in existing:
        api("POST", f"/issues/{number}/labels", {"labels": [state]})


def clear_state(pr, enabled, names=STATES):
    if enabled:
        for old in sorted(labels(pr) & names):
            api("DELETE", f"/issues/{pr['number']}/labels/{urllib.parse.quote(old, safe='')}")


def clear_obsolete(pulls, enabled, scan_closed=True):
    """Remove queue labels that no longer describe a pull request: state labels on an open PR that left the queue
    (queue:ready removed, converted to draft, retargeted) and every queue label on a closed or merged PR."""
    members = {p["number"] for p in candidates(pulls)}
    stale = [(p, labels(p) & STATES) for p in pulls if p["number"] not in members and labels(p) & STATES]
    if scan_closed:
        for name in sorted(QUEUE_LABELS):
            # One page per label converges on any backlog. Closed-label cleanup
            # is cosmetic, never a queue eligibility or merge decision.
            stale += [(p, labels(p) & QUEUE_LABELS) for p in api(
                "GET", f"/issues?state=closed&labels={urllib.parse.quote(name, safe='')}&sort=updated&per_page=100") or []]
    done = set()
    for pr, names in stale:
        if pr["number"] in done:
            continue
        done.add(pr["number"])
        notice(f"#{pr['number']}: removing obsolete queue labels {', '.join(sorted(names))}")
        clear_state(pr, enabled, names)


def completes_silently(run):
    """GitHub starts no workflow_run event for a run that the workflow token approved or dispatched, so its
    completion wakes no queue (PR #2036, 31 Dec 2026: green at 22:54, merged at 23:33)."""
    return (run.get("triggering_actor") or {}).get("login") == "github-actions[bot]"


def dispatch_ci(ref):
    api("POST", "/actions/workflows/ci.yml/dispatches", {"ref": ref})


ISSUE_CLOSURE_TIMEOUT = 30
MAX_ISSUE_CLOSURE_TARGETS = 8


def post_merge_issue_closures(prs, enabled):
    """Best-effort targeted recovery after a confirmed protected merge.

    A source branch is only a scheduling hint: the trusted reconciler reads
    fresh receipts and verifies the actual merge before any issue write.
    Never pass the restricted merge App token to the closure process.
    """
    if not enabled or REPO != "wvsever/Flie" or os.environ.get("GITHUB_REF") != "refs/heads/main":
        return
    numbers = sorted({pr["number"] for pr in prs
                      if type(pr.get("number")) is int and pr["number"] > 0
                      and re.fullmatch(r"legal-factory/fix/issue-[1-9][0-9]*-[1-9][0-9]*",
                                       (pr.get("head") or {}).get("ref") or "")})
    if not numbers:
        return
    if len(numbers) > MAX_ISSUE_CLOSURE_TARGETS:
        notice("Immediate issue closure deferred: target bound exceeded")
        return
    command = [sys.executable, "-m", "scripts.legalfactory.issueclosure"]
    for number in numbers:
        command.extend(("--pull-request", str(number)))
    env = os.environ.copy()
    env.pop("OWNER_MERGE_TOKEN", None)
    root = Path(__file__).resolve().parents[2]
    try:
        result = phase_call("issue_closure", subprocess.run, command, cwd=root,
                            env=env, timeout=ISSUE_CLOSURE_TIMEOUT, check=False)
        if result.returncode:
            notice("Immediate issue closure deferred: nonzero exit; recovery remains scheduled")
    except (OSError, subprocess.SubprocessError) as error:
        # A timeout may follow a successful issue write. Do not retry blindly;
        # the ordinary recovery pass will re-read GitHub and the current ledger.
        notice(f"Immediate issue closure deferred: {type(error).__name__}")


def wake_prepared_pool():
    """Best-effort wake only after a confirmed protected merge; never a merge gate."""
    if os.environ.get("FACTORY_PREPARED_POOL_WAKE") != "true":
        return
    try:
        api("POST", "/actions/workflows/legal-factory-prepared-pool.yml/dispatches",
            {"ref": "main", "inputs": {"reason": "main-advanced"}})
        notice("Prepared review pool refill dispatched after main advanced")
    except Exception as error:  # noqa: BLE001 - push, demand and recovery remain independent
        notice(f"Prepared review pool wake deferred: {type(error).__name__}")


def ranking_cache_key(*parts):
    return (os.environ.get("GITHUB_API_URL", "https://api.github.com"), ROOT, *parts)


def ranking_behind_count(base, head):
    """Reuse an immutable commit-pair ancestry scalar for ordering only.

    No branch name, PR state, review, status check or merge authorization is
    cached here. Final admission retains independent checks.
    """
    exact = all(isinstance(value, str) and re.fullmatch(r"[0-9a-f]{40}", value)
                for value in (base, head))
    key = ranking_cache_key(base, head) if exact else None
    if key is not None and key in ANCESTRY_CACHE:
        ANCESTRY_CACHE.move_to_end(key)
        RANKING_CACHE_STATS["ancestryHits"] += 1
        return ANCESTRY_CACHE[key]
    RANKING_CACHE_STATS["ancestryMisses"] += 1
    comparison = api("GET", f"/compare/{base}...{head}?per_page=1")
    behind = comparison["behind_by"]
    if type(behind) is not int or behind < 0:
        raise ValueError("invalid comparison behind count")
    if (key is not None and not comparison.get("truncated")
            and (comparison.get("base_commit") or {}).get("sha") == base):
        ANCESTRY_CACHE[key] = behind
        while len(ANCESTRY_CACHE) > ANCESTRY_CACHE_LIMIT:
            ANCESTRY_CACHE.popitem(last=False)
    return behind


def main_sha():
    return api("GET", "/git/ref/heads/main")["object"]["sha"]


def publication_id(branch):
    """The Factory publication request ID of a legal-factory/publish/<requestId> branch, else None."""
    rid = branch[len(PUBLISH_PREFIX):] if branch.startswith(PUBLISH_PREFIX) else ""
    return rid if REQUEST_ID.fullmatch(rid) else None


def sync_request_id(publication, head, base):
    """A deterministic fr-<UUID v4> per publication, head and main, so a repeated sweep files one request."""
    digest = list(hashlib.sha256(f"merge-queue:publish.sync:{publication}:{head}:{base}".encode()).hexdigest()[:32])
    digest[12] = "4"
    digest[16] = "89ab"[int(digest[16], 16) % 4]
    h = "".join(digest)
    return f"fr-{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:32]}"


def sync_request(publication, request_id, base, now):
    return {"schemaVersion": "1.0.0", "requestId": request_id, "sessionId": FACTORY_SESSION,
            "operation": "publish.sync", "parameters": {"publicationRequestId": publication},
            "baseCommit": base, "createdAt": now,
            "note": "Filed by the Flie merge queue for a queued publication that is behind main."}


def factory_outcome(response):
    """(state, reason) for a stored publish.sync response."""
    status = response.get("status")
    if status == "OK":
        if (response.get("result") or {}).get("merged"):
            return "queue:waiting", "Factory synchronized the publication; waiting for fresh CI"
        return "queue:blocked", "Factory sync made no change; maintainer must inspect the publication"
    code = next((e.get("code") for e in response.get("errors") or [] if e.get("code")), status)
    return "queue:blocked", (f"Factory sync refused ({status} {code}): stale or conflicting legal propositions "
                             "need a new Factory improvement and independent review")


def read_file(path, ref):
    try:
        item = api("GET", f"/contents/{urllib.parse.quote(path)}?ref={urllib.parse.quote(ref, safe='')}")
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return None
        raise
    return base64.b64decode(item["content"])


def factory_busy():
    """An explicit main dispatch may already be sweeping durable publication requests."""
    return any(api("GET", f"/actions/workflows/{FACTORY_WORKFLOW}/runs?"
                          f"{FACTORY_WAKE_FILTER}&status={s}&per_page=1")["total_count"]
               for s in ("queued", "pending", "requested", "waiting", "in_progress"))


def factory_recently_started():
    """Bound retries using explicit main dispatches, even if agents continuously push requests."""
    runs = api("GET", f"/actions/workflows/{FACTORY_WORKFLOW}/runs?"
                      f"{FACTORY_WAKE_FILTER}&per_page=1")["workflow_runs"]
    return bool(runs) and now() - parse_time(runs[0]["created_at"]) < datetime.timedelta(minutes=FACTORY_RETRY_MINUTES)


def recorded_sync_conflict(pr):
    """Main's digest of each file in which the Factory found a merge conflict for this exact head, or None."""
    prefix = SYNC_CONFLICT_MARKER + "\n"
    for comment in pages(f"/issues/{pr['number']}/comments"):
        raw = comment.get("body") or ""
        if (comment.get("user") or {}).get("login") != "github-actions[bot]" or not raw.startswith(prefix):
            continue
        try:
            recorded = json.loads(raw[len(prefix):])
            if recorded["head"] == pr["head"]["sha"]:
                return dict(recorded["files"])
        except (ValueError, TypeError, KeyError):
            continue
    return None


def main_digest(path, base):
    content = read_file(path, base)
    return None if content is None else hashlib.sha256(content).hexdigest()


def record_sync_conflict(pr, base, response):
    """Remember a content conflict, so that the same merge is not tried again after every change of main."""
    conflicts = (response.get("result") or {}).get("conflicts")
    if response.get("status") != "CONFLICT" or not isinstance(conflicts, list):
        return
    files = [path for path in conflicts if isinstance(path, str) and not path.startswith(GENERATED_NAVIGATION)]
    if files and recorded_sync_conflict(pr) is None:
        digests = {path: main_digest(path, base) for path in files[:20]}
        api("POST", f"/issues/{pr['number']}/comments", {
            "body": SYNC_CONFLICT_MARKER + "\n" + json.dumps({"head": pr["head"]["sha"], "files": digests},
                                                             sort_keys=True)})


def unchanged_sync_conflict(pr, base):
    """A file that still conflicts: the head and main's version of the file are those of the refused merge."""
    return next((path for path, digest in (recorded_sync_conflict(pr) or {}).items()
                 if digest is not None and main_digest(path, base) == digest), None)


def factory_sync(pr, publication, base, enabled):
    """File or follow one publish.sync request through the existing Factory request workflow.
    Returns True while the sync is in flight, False once the Factory refused it."""
    head = pr["head"]["sha"]
    rid = sync_request_id(publication, head, base)
    trace("factory_sync_observed", pr=pr["number"], head=head, base=base, requestId=rid)
    stored = read_file(f"responses/{rid}.json", FACTORY_RESPONSES)
    if stored is not None:
        response = json.loads(stored)
        state, reason = factory_outcome(response)
        if enabled:
            record_sync_conflict(pr, base, response)
        trace("factory_sync_answered", pr=pr["number"], head=head, base=base, requestId=rid, state=state)
        mark(pr, state, reason, enabled)
        return state != "queue:blocked"
    path = f"factory-requests/{rid}.json"
    filed = read_file(path, FACTORY_BRANCH)
    if filed is None:
        conflict = unchanged_sync_conflict(pr, base)
        if conflict:
            mark(pr, "queue:blocked", f"Factory sync refused earlier and {conflict} still conflicts with main: it "
                 "needs a new Factory improvement and independent review", enabled)
            return False
        mark(pr, "queue:stale", f"Filing Factory publish.sync {rid} to merge main into the publication", enabled)
        if not enabled:
            return True
        try:
            api("GET", f"/git/ref/heads/{FACTORY_BRANCH}")
        except urllib.error.HTTPError as error:
            if error.code != 404:
                raise
            api("POST", "/git/refs", {"ref": f"refs/heads/{FACTORY_BRANCH}", "sha": base})
        created = now().strftime("%Y-%m-%dT%H:%M:%SZ")
        body = json.dumps(sync_request(publication, rid, base, created), indent=2).encode() + b"\n"
        api("PUT", f"/contents/{path}", {"message": f"Merge queue: publish.sync for {publication}",
                                         "content": base64.b64encode(body).decode(), "branch": FACTORY_BRANCH})
        trace("factory_sync_filed", pr=pr["number"], head=head, base=base, requestId=rid)
        # Pushes made with the workflow token start no workflow; dispatch the Factory sweep.
        api("POST", f"/actions/workflows/{FACTORY_WORKFLOW}/dispatches",
            {"ref": "main", "inputs": {"mode": "publication"}})
        return True
    age = now() - parse_time(json.loads(filed)["createdAt"])
    minutes = int(age.total_seconds() // 60)
    if age > datetime.timedelta(minutes=FACTORY_GIVE_UP_MINUTES):
        # Bounded: a request the Factory never answers stops holding the queue.
        mark(pr, "queue:blocked", f"Factory publish.sync {rid} unanswered for {minutes} min; inspect the "
             f"legal-factory-requests runs, or remove queue:blocked after fixing the Factory", enabled)
        return False
    mark(pr, "queue:stale", f"Factory publish.sync {rid} pending for {minutes} min", enabled)
    if (enabled and age > datetime.timedelta(minutes=FACTORY_RETRY_MINUTES) and not factory_recently_started()
            and not factory_busy()):
        # Recover a lost or failed Factory run, at most once per FACTORY_RETRY_MINUTES; the request is answered once.
        notice(f"#{pr['number']}: re-dispatching the Factory request workflow for {rid}")
        api("POST", f"/actions/workflows/{FACTORY_WORKFLOW}/dispatches",
            {"ref": "main", "inputs": {"mode": "publication"}})
    return True


def navigation_repair(pr, owner, base):
    # Load only the same trusted implementation as the batch executor. No PR
    # code is imported or checked out. A narrow repair may also run with size=1.
    if not all(re.fullmatch(r"[0-9a-f]{40}", x) for x in (base, pr["head"]["sha"])):
        return None
    if not owner_authored(pr, owner) or publication_id(pr["head"]["ref"]):
        return None
    spec = importlib.util.spec_from_file_location(
        "merge_queue_navigation_repair", Path(__file__).with_name("merge-queue-batch.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    try:
        return module.repair_navigation_conflict(sys.modules[__name__], pr, owner, base)
    except (module.Ineligible, urllib.error.HTTPError, KeyError) as error:
        notice(f"#{pr['number']}: generated-navigation recovery refused: {type(error).__name__}")
        return None
    finally:
        if module._store is not None:
            module._store.close()


def consider(pr, owner, owner_token, enabled, busy, prefiles=None, sync_blocked=None, try_batch=None,
             observed_base=None):
    """Decide one candidate. Returns 'merged', 'busy' (in flight; holds later syncs and merges), 'retry' (re-check
    soon without holding the queue) or 'skip'. busy is the number of the PR in flight at the head, or None."""
    number = pr["number"]
    if not same_repo(pr):
        mark(pr, "queue:blocked", "Fork PR requires manual maintainer handling", enabled)
        return "skip"
    head, branch = pr["head"]["sha"], pr["head"]["ref"]
    # A reserved poll may supply the main SHA it just read for policy reload.
    # The fresh pre-write and pre-merge head/base checks below are unchanged.
    base = main_sha() if observed_base is None else observed_base
    trace("candidate_evaluation", pr=number, head=head, base=base)
    overwritten = superseded_import_paths(pr, base)
    if overwritten:
        # Synchronizing cannot repair the proof; it would only start another full CI run after
        # every merge, and the waiting PR would stop groups at the fairness limit.
        mark(pr, "queue:blocked", f"Main changed {len(overwritten)} file(s) of this reviewed import after its "
             f"preparation ({overwritten[0]}); close it so that a fresh preparation can replace it", enabled)
        return "skip"
    # Ranking is advisory; independently resolve the exact comparison before acting.
    comparison = api("GET", f"/compare/{base}...{head}?per_page=1")
    if comparison["behind_by"] != 0:
        publication = publication_id(branch)
        if busy:
            mark(pr, "queue:stale", "Behind main; synchronized when it reaches the head of the queue", enabled)
            return "skip"
        # A deterministic refusal on this exact source and base does not become
        # retryable merely because another candidate triggered a sweep. A new
        # head/base, removed blocker label or fresh executor permits retry.
        blocked_key = (number, head, base)
        if sync_blocked is not None and blocked_key in sync_blocked:
            if "queue:blocked" in labels(pr):
                return "skip"
            sync_blocked.discard(blocked_key)
        if not publication and "queue:blocked" in labels(pr) and durable_sync_refusal_exists(pr, base):
            if sync_blocked is not None:
                sync_blocked.add(blocked_key)
            notice(f"#{number}: exact head/base synchronization refusal already recorded; maintainer retry or new snapshot required")
            return "skip"
        # Let recent exact-head CI finish before a queue-driven branch update. Held
        # runs have not started and must not delay synchronization. A bounded grace
        # allows progress even if the previous validation is stuck.
        running = ci_runs(head)
        stale_ci = ci_state(running, head, branch)
        if "queue:blocked" in labels(pr) and stale_ci == "failed":
            failed_run = latest_run(running, head, branch)
            kind, why = run_failure(failed_run)
            if kind == "validation" and audit_repaired_on_main(failed_run, comparison, base):
                notice(f"#{number}: only the dependency audit failed and main's lockfile has changed since; "
                       "synchronizing for fresh CI")
            elif kind == "validation":
                # Advancing main does not repair any other known-red source. Repeated updates
                # create new red CI runs and reserve the queue ahead of healthy work.
                mark(pr, "queue:blocked", f"Exact-head CI still fails ({why}); push a fix, re-run CI "
                     "successfully or explicitly remove queue:blocked to retry synchronization", enabled)
                return "skip"
        if stale_ci == "pending":
            active = latest_run(running, head, branch)
            if (now() - parse_time(active["created_at"])).total_seconds() < SYNC_CI_GRACE_SECONDS:
                mark(pr, "queue:waiting", "Recent exact-head CI running; defer synchronization", enabled)
                return "retry"
        if publication:
            # An optional batch may already have filed an exact-head/base fenced sync.
            # Do not file a second ordinary request while that one is live, or reserve
            # main just because optional preparation has yielded.
            if pending_batch_sync(pr, publication, base):
                notice(f"#{number}: fenced batch sync pending; ordinary queue remains available")
                return "retry"
            # Only Factory publications need the changed-file manifest here.
            # An incomplete listing must never fall back to a generic update.
            files = list(pages(f"/pulls/{number}/files"))
            if len(files) != pr["changed_files"]:
                mark(pr, "queue:waiting", "Incomplete Factory publication manifest; retry fenced synchronization", enabled)
                return "retry"
            # An earlier speculative request fetches main when it executes. If main moved
            # while that request is pending, let it finish before filing a replacement.
            # Its response never substitutes for the ancestry check above.
            prior = (prefiles or {}).get(number)
            if prior and prior[1] != base:
                old_head, old_base, rid = prior
                filed = read_file(f"factory-requests/{rid}.json", FACTORY_BRANCH)
                if (filed is not None and read_file(f"responses/{rid}.json", FACTORY_RESPONSES) is None
                        and now() - parse_time(json.loads(filed)["createdAt"])
                        <= datetime.timedelta(minutes=FACTORY_GIVE_UP_MINUTES)):
                    old_pr = dict(pr, head=dict(pr["head"], sha=old_head))
                    factory_sync(old_pr, publication, old_base, enabled)
                    return "busy"
                # A completed (or expired) request for the previous base cannot establish
                # readiness on this base. Re-file only if the fresh comparison is behind.
                prefiles.pop(number, None)
            return "busy" if factory_sync(pr, publication, base, enabled) else "skip"
        # Every other same-repository branch, legal research included, is synchronized by GitHub's
        # update merge: main is merged in, no proposition is edited, and the fresh CI (history guard,
        # evidence and the other required checks) judges the result. An agent is needed only for a
        # real conflict, a refused update or a failing check.
        if pr["mergeable"] is False:
            repaired = navigation_repair(pr, owner, base) if enabled else None
            if repaired:
                mark(pr, "queue:waiting", f"Generated navigation regenerated on {repaired[:12]}; fresh CI required", enabled)
                # The next sweep checks for a genuine PR run or a hidden held
                # check before dispatching. Do not mask an approval here.
                return "busy"
            mark(pr, "queue:blocked", "Merge conflict with main; the owning agent must merge main and resolve it "
                 "(for a conflict only in the generated navigation index, take main's and regenerate it)", enabled)
            return "skip"
        # An open review conversation blocks the merge whatever CI says, so a merge of main now would
        # only start a full CI run for nothing, again after every merge. Once it is resolved, the next
        # sweep synchronizes the branch.
        threads = unresolved_threads(number)
        if threads:
            mark(pr, "queue:blocked", f"{threads} unresolved review conversation(s); synchronized with main "
                 "once resolved", enabled)
            return "skip"
        if enabled:
            try:
                api("PUT", f"/pulls/{number}/update-branch", {"expected_head_sha": head})
                previous_run = latest_run(running, head, branch)
                trace("branch_update_requested", pr=number, head=head, base=base,
                      state=stale_ci, runId=previous_run.get("id") if previous_run else None,
                      runAttempt=(previous_run.get("run_attempt") or 1) if previous_run else None)
                notice("Queue synchronization diagnostic v1: " + json.dumps(
                    {"pr": number, "head": head, "base": base, "state": stale_ci,
                     "runId": previous_run.get("id") if previous_run else None}, sort_keys=True))
            except urllib.error.HTTPError as error:
                outcome = update_refused(pr, error, enabled)
                if outcome == "skip":
                    if sync_blocked is not None:
                        sync_blocked.add(blocked_key)
                    try:
                        record_sync_refusal(pr, base)
                    except Exception as receipt_error:  # noqa: BLE001 - optional receipt must not stall other PRs
                        notice(f"#{number}: synchronization refusal receipt unavailable ({type(receipt_error).__name__})")
                return outcome
        mark(pr, "queue:stale", "Synchronizing with main; fresh CI (and approval for other authors) required", enabled)
        return "busy"
    if pr["mergeable"] is not True:
        # GitHub computes mergeability lazily; an up-to-date branch reporting null is re-read on a follow-up sweep.
        mark(pr, "queue:waiting", "Mergeability not confirmed yet; re-checked on the next sweep", enabled)
        return "retry"
    runs = ci_runs(head)
    state, runs, hidden = ci_approval_state(pr, base, runs)
    run = latest_run(runs, head, branch)
    kind, why = None, ""
    if state == "failed":
        kind, why = run_failure(run)
        if kind == "not-started":
            state = "missing"
    if state == "hidden" and enabled and held_run_listing_lag(number, head):
        mark(pr, "queue:waiting", "GitHub does not list the held CI run of this head yet; re-checked shortly", enabled)
        return "busy"
    if state == "hidden":
        mark(pr, "queue:blocked", "Actions approval required but original PR run is absent from workflow listings; "
             f"check suite(s) {', '.join(map(str, hidden))}. Recover original PR CI or push a fresh reviewed head; "
             "branch-only dispatch cannot satisfy this check", enabled)
        return "skip"
    if state == "held":
        # Runs GitHub holds because a bot (the Factory or the queue) pushed the head. Same-
        # repository branches only (forks were refused above); approving grants nothing the
        # pusher lacks, and the merge-queue environment never reaches these runs.
        if not enabled:
            mark(pr, "queue:waiting", "CI held for approval; would approve the held runs", enabled)
            return "busy"
        try:
            if not approve_held_ci(pr, runs):
                mark(pr, "queue:blocked", "CI approval required but original run is not listed", enabled)
                return "skip"
        except urllib.error.HTTPError as error:
            mark(pr, "queue:waiting", f"CI held for approval and the queue may not approve it ({error.code}); "
                                      "approve the workflow runs on the PR", enabled)
            return "skip"
        mark(pr, "queue:waiting", "Approved the held CI runs; waiting for CI", enabled)
        return "busy"
    if state == "missing":
        # Same-repository branches only (forks were refused above): whoever pushed the branch
        # already has write access, so a dispatched run grants nothing new. The merge-queue
        # environment and its App key are restricted to main and never reach this run.
        dispatched = [r for r in relevant_runs(runs, head, branch) if r["event"] == "workflow_dispatch"]
        if len(dispatched) >= MAX_DISPATCHES:
            mark(pr, "queue:blocked", f"CI was dispatched {len(dispatched)} times on {head[:12]} without a usable "
                 "run; inspect the CI runs of this head", enabled)
            return "skip"
        cause = "no CI run on this head"
        if kind == "not-started":
            cause = f"CI run {run['html_url']} never started: {why}"
        mark(pr, "queue:waiting", f"{cause}; dispatching CI on the branch head", enabled)
        if enabled and not dispatch_branch_ci(branch, head):
            notice(f"#{number}: dispatched CI is not listed yet; the next sweep checks again")
        return "busy"
    if state == "pending":
        # Release only the reservation, never CI or a source PR. Job evidence
        # changes waiting policy only; exact-head green CI remains mandatory.
        reservation = recovery.ci_wait_decision(run, now(), CI_QUEUE_WAIT_MINUTES, CI_STUCK_MINUTES, api)
        trace("ci_reservation", pr=number, head=head, base=base, runId=run["id"],
              runAttempt=run.get("run_attempt") or 1, status=run["status"], **reservation)
        if reservation["reason"] not in {"CI_INITIAL_RUNNER_GRACE", "CI_ACTIVE_STATUS"}:
            notice("Queue CI reservation diagnostic v1: " + json.dumps(
                dict(reservation, pr=number, head=head, base=base, runId=run["id"],
                     runAttempt=run.get("run_attempt") or 1, status=run["status"]), sort_keys=True))
        if reservation["expired"]:
            mark(pr, "queue:waiting", f"CI run {run['html_url']} reservation expired "
                 f"({reservation['reason']}, {reservation['ageSeconds']}s); no longer holding the queue", enabled)
            # Later PRs proceed either way. Without other work, the worker stays for CI that will not wake it.
            silent = reservation["reason"] == "CI_RUNNER_WAIT_EXHAUSTED" and completes_silently(run)
            return "retry" if silent else "skip"
        # Never reserve main on a bot's claimed identity. An import whose complete
        # proof already holds waits for its CI like any other PR; otherwise each
        # merge ahead of it would restart its CI. The proof is repeated at the merge.
        if not queue_label_authorized(pr, owner) and not import_may_reserve(pr, base):
            mark(pr, "queue:waiting", f"CI {run['status']} ({run['html_url']}); "
                 "reviewed-import evidence must be verified; not holding the queue", enabled)
            return "skip"
        mark(pr, "queue:waiting", f"CI {run['status']} ({run['html_url']})", enabled)
        return "busy"
    if state == "failed":
        attempt = run.get("run_attempt") or 1
        if kind == "infrastructure" and attempt <= INFRA_RETRIES:
            mark(pr, "queue:waiting", f"Infrastructure failure in {run['html_url']} ({why}); re-running the failed "
                 f"jobs on the same head (retry {attempt} of {INFRA_RETRIES})", enabled)
            if enabled:
                fresh = api("GET", f"/pulls/{number}")
                if not candidates([fresh]) or fresh["head"]["sha"] != head or main_sha() != base:
                    notice(f"#{number}: not retrying obsolete CI head {head[:12]}")
                    return "retry"
                api("POST", f"/actions/runs/{run['id']}/rerun-failed-jobs")
            return "busy"
        if enabled and kind == "validation" and any(why.startswith(name + ":") for name in FORMAT_JOB_STEPS):
            try:
                repaired = format_repair(pr, base, run)
            except Exception as error:  # an unsuccessful repair must not stop other PRs
                notice(f"#{number}: automatic formatting repair refused: {type(error).__name__}")
                repaired = None
            if repaired:
                mark(pr, "queue:waiting", f"Prettier repair {repaired[:12]}; full applicable CI required again", enabled)
                # The workflow token's push starts no workflow; explicitly request fresh exact-head CI.
                if not dispatch_branch_ci(branch, repaired):
                    notice(f"#{number}: repaired CI not listed yet; next sweep checks again")
                return "busy"
        if kind == "infrastructure":
            mark(pr, "queue:blocked", f"Infrastructure failure persisted after {attempt} attempt(s) of "
                 f"{run['html_url']} ({why}); re-run it once the service recovers", enabled)
        else:
            mark(pr, "queue:blocked", f"CI failed in {run['html_url']}: {why}; push a fix", enabled)
        return "skip"
    # Once the reserved head has green CI, give newly arrived compatible PRs
    # one chance to join it. Batch admission rechecks source gates and exact
    # trees; if it declines, ordinary admission continues with fresh checks.
    if (try_batch is not None and enabled and not busy and owner_token
            and state == "success" and queue_label_authorized(pr, owner)):
        batch_outcome = try_batch(number, head, base)
        if batch_outcome == "merged":
            wake_prepared_pool()
        if batch_outcome != "fallback":
            return "batch"  # outer loop reconciles the active integration, not this PR
    threads = unresolved_threads(number)
    if threads:
        mark(pr, "queue:blocked", f"{threads} unresolved review conversation(s)", enabled)
        return "skip"
    reviews = list(pages(f"/pulls/{number}/reviews"))
    admitted = queue_label_authorized(pr, owner)
    trusted_import = not admitted and verified_import_merge_allowed(pr, base)
    if not (admitted or trusted_import):
        mark(pr, "queue:waiting", "Reviewed-import evidence not independently bound to this exact head; "
             "fresh preparation required", enabled)
        return "skip"
    if not no_changes_requested(reviews):
        mark(pr, "queue:blocked", "Outstanding changes requested", enabled)
        return "skip"
    if not owner_token:
        mark(pr, "queue:waiting", "Queue admission authorized; configure review-only merge App", enabled)
        return "skip"
    if pr["mergeable_state"] not in {"clean", "blocked", "unstable"}:
        mark(pr, "queue:waiting", f"GitHub merge state {pr['mergeable_state']} not eligible", enabled)
        return "retry" if pr["mergeable_state"] == "unknown" else "skip"
    fresh = api("GET", f"/pulls/{number}")
    if (not candidates([fresh]) or not same_repo(fresh) or fresh["head"]["sha"] != head
            or fresh["head"]["ref"] != branch or main_sha() != base):
        mark(pr, "queue:waiting", "Head, base or queue membership changed; retry next sweep", enabled)
        return "busy"
    if (not no_changes_requested(list(pages(f"/pulls/{number}/reviews")))
            or unresolved_threads(number)):
        mark(fresh, "queue:blocked", "Review changed during reconciliation", enabled)
        return "skip"
    if admitted and not queue_label_authorized(fresh, owner):
        mark(fresh, "queue:blocked", "Queue admission changed during reconciliation", enabled)
        return "skip"
    if trusted_import:
        # The proof binds the exact immutable head/base and original PR body.
        if (not reviewed_import_candidate(fresh) or fresh.get("body") != pr.get("body")
                or main_sha() != base):
            mark(fresh, "queue:blocked", "Reviewed-import admission changed during reconciliation", enabled)
            return "skip"
    if busy:
        # Main moves only for the PR in flight at the head of the queue. Merging this one first would put the head
        # behind main again and discard its fresh CI or its Factory publish.sync, whose checks are bound to the
        # main it merged; this PR merges when the head has merged or stopped holding the queue.
        mark(pr, "queue:waiting", f"Ready to merge; waits for #{busy}, in flight at the head of the queue", enabled)
        return "skip"
    if not required_check_ready(fresh, base):
        mark(pr, "queue:waiting", "GitHub required aggregate check is not yet green on the tested commit", enabled)
        return "busy" if check_propagating(run) else "skip"
    if (MERGE_REFUSALS.get(refusal_key(fresh, base, run), 0) >= MERGE_REFUSAL_LIMIT
            or ("queue:blocked" in labels(fresh) and durable_refusal_exists(fresh, base, run))):
        mark(pr, "queue:blocked", "Required-check refusal budget exhausted; recover PR CI or change head/base/check attempt",
             enabled)
        return "skip"
    DECISIONS.append((number, "merge" if enabled else "would merge", f"{head[:12]} on {base[:12]}"))
    notice(f"#{number}: {'merging' if enabled else 'would merge'} {head[:12]} on {base[:12]}")
    if not enabled:
        return "merged"
    try:
        result = api("PUT", f"/pulls/{number}/merge", {"sha": head, "merge_method": "merge"},
                     token=owner_token)
    except urllib.error.HTTPError as error:
        # GitHub's rules are the final gate (CI, conversations, reviews). A refusal blocks
        # this PR only, never the rest of the queue.
        detail = error.read().decode(errors="replace")
        if merge_refusal_retry(fresh, base, run, error.code, detail):
            mark(pr, "queue:waiting", "GitHub is still propagating the required check; bounded merge retry", enabled)
            return "busy"
        if required_check_refusal(error.code, detail):
            # Persist the exhausted exact check identity before yielding so
            # successor workers do not blindly repeat the same refused merge.
            record_durable_refusal(fresh, base, run)
        mark(pr, "queue:blocked", f"GitHub refused the merge ({error.code}): {detail[:300]}", enabled)
        return "skip"
    if not result.get("merged"):
        mark(pr, "queue:blocked", "GitHub did not merge", enabled)
        return "skip"
    trace("source_merged", pr=number, head=head, base=base, mergeSha=result.get("sha"))
    post_merge_issue_closures([fresh], enabled)
    wake_prepared_pool()
    clear_state(fresh, enabled, QUEUE_LABELS)
    # The review-only App merge triggers main push workflows; reconcile next sweep.
    return "merged"


def main(continuous=False):
    global TELEMETRY_API_CALLS, TELEMETRY_RATE_LIMIT_FAILURES
    TELEMETRY_API_CALLS = TELEMETRY_RATE_LIMIT_FAILURES = 0
    TELEMETRY_API_FAMILIES.clear()
    TELEMETRY_API_TIMINGS.clear()
    DECISIONS.clear()
    RECONCILE_PHASES.clear()
    reset_immutable_cache()
    enabled = os.environ.get("QUEUE_ENABLED", "").lower() == "true"
    print("Queue writes enabled" if enabled else "Read-only dry run")
    rules = api("GET", "/rules/branches/main")
    owner = REPO.split("/")[0]
    owner_token = os.environ.get("OWNER_MERGE_TOKEN", "")
    problem = ("Required strict CI and review rules are not active" if not protection_ok(rules) else
               "Owner merge App requires separate active review and CI rulesets"
               if owner_token and not separate_review_rule(rules) else None)
    if problem:
        if enabled:
            raise RuntimeError(problem + "; refusing queue processing")
        # A read-only run before activation reports instead of failing every five minutes.
        print(f"::warning title=Flie merge queue::{problem}; no PR was evaluated")
        return 0
    # Reconcile a missed post-merge CI dispatch as well as a lost scheduled wake-up.
    try:
        if enabled and not ci_runs(main_sha()):
            dispatch_ci("main")
            request_followup(enabled)
        return (reconcile(owner, owner_token) if continuous and enabled
                else sweep(owner, owner_token, enabled))
    except (urllib.error.URLError, TimeoutError, ConnectionError):
        request_followup(enabled)
        raise
    finally:
        summary(enabled)


def summary(enabled):
    """Write every decision of this sweep to the job summary, so a waiting or blocked PR is explained in one place."""
    notice("Queue telemetry v1: " + json.dumps({"apiCalls": TELEMETRY_API_CALLS,
        "rateLimitFailures": TELEMETRY_RATE_LIMIT_FAILURES, "batchSize": BATCH_SIZE,
        "apiFamilies": dict(sorted(TELEMETRY_API_FAMILIES.items())),
        "apiTimings": api_timing_snapshot(),
        "gitTimings": GIT_TIMING_SNAPSHOT() if GIT_TIMING_SNAPSHOT is not None else None,
        "immutableApiCacheHits": IMMUTABLE_CACHE_HITS, "immutableApiCacheMisses": IMMUTABLE_CACHE_MISSES,
        "rankingCache": dict(RANKING_CACHE_STATS),
        "reconcilePhases": {name: {"calls": data["calls"], "seconds": round(data["seconds"], 3),
                                   "maxSeconds": round(data["maxSeconds"], 3)}
                            for name, data in RECONCILE_PHASES.items()}}, sort_keys=True))
    trace_summary(enabled)
    path = os.environ.get("GITHUB_STEP_SUMMARY")
    if not path:
        return
    lines = ["## Flie merge queue", "", "Writes enabled." if enabled else "Read-only dry run.", "",
             f"Immutable API reads: {IMMUTABLE_CACHE_HITS} cache hit(s), {IMMUTABLE_CACHE_MISSES} miss(es).",
             f"Compact ranking cache: {RANKING_CACHE_STATS['ancestryHits']} ancestry hits, "
             f"{RANKING_CACHE_STATS['inventoryHits']} inventory hits.",
             "Live head, checks, rules and reviews are never cached.", ""]
    if TELEMETRY_API_TIMINGS:
        lines += ["### API attempt timings (including response consumption)", "",
                  "| Endpoint family | Calls | Total seconds | Max seconds | Non-success attempts |",
                  "| --- | ---: | ---: | ---: | ---: |"]
        lines += [f"| {name} | {data['calls']} | {data['seconds']:.3f} | {data['maxSeconds']:.3f} | "
                  f"{data['calls'] - data['outcomes'].get('success', 0)} |"
                  for name, data in sorted(TELEMETRY_API_TIMINGS.items())]
        lines.append("")
    if RECONCILE_PHASES:
        lines += ["### Reconciliation phase timings", "", "| Phase | Calls | Total seconds | Max seconds |",
                  "| --- | ---: | ---: | ---: |"]
        lines += [f"| {name} | {data['calls']} | {data['seconds']:.2f} | {data['maxSeconds']:.2f} |"
                  for name, data in sorted(RECONCILE_PHASES.items())]
        lines.append("")
    if DECISIONS:
        lines += ["| PR | State | Reason |", "| --- | --- | --- |"]
        lines += [f"| #{n} | `{s}` | {r.replace('|', '/')} |" for n, s, r in DECISIONS]
    else:
        lines.append("No queued pull request needed a decision.")
    with open(path, "a", encoding="utf-8") as file:
        file.write("\n".join(lines) + "\n")


def pending_batch_sync(pr, publication, base):
    rid = sync_request_id("batch:" + publication, pr["head"]["sha"], base)
    filed = read_file(f"factory-requests/{rid}.json", FACTORY_BRANCH)
    return (filed is not None
            and now() - parse_time(json.loads(filed)["createdAt"]) < datetime.timedelta(minutes=BATCH_SYNC_WAIT_MINUTES)
            and read_file(f"responses/{rid}.json", FACTORY_RESPONSES) is None)


def pending_sync(pr, base):
    """True while a Factory publish.sync of this publication head onto this main is filed and unanswered."""
    publication = publication_id(pr["head"]["ref"])
    if not publication:
        return False
    rid = sync_request_id(publication, pr["head"]["sha"], base)
    return (read_file(f"factory-requests/{rid}.json", FACTORY_BRANCH) is not None
            and read_file(f"responses/{rid}.json", FACTORY_RESPONSES) is None)


def factory_file_inventory(ref, directory):
    """Read one complete directory at a freshly pinned branch tip.

    For ordering hints only; a missing/truncated/malformed tree is not a
    negative observation. The actual sync decision still reads live files.
    Immutable commit/tree responses can use the existing bounded API cache.
    """
    def identity(value):
        if not isinstance(value, str) or not re.fullmatch(r"[0-9a-f]{40}", value):
            raise ValueError("invalid Factory inventory object identity")
        return value

    def entries(sha):
        data = api("GET", f"/git/trees/{identity(sha)}")
        if data.get("sha") != sha or data.get("truncated") is not False:
            raise ValueError("incomplete Factory inventory tree")
        result = {}
        for item in data["tree"]:
            name = item["path"]
            if not isinstance(name, str) or "/" in name or name in result:
                raise ValueError("invalid Factory inventory entry")
            result[name] = item
        return result

    tip = api("GET", f"/git/ref/heads/{ref}")["object"]
    commit_sha = identity(tip["sha"])
    if tip.get("type") != "commit":
        raise ValueError("Factory ref does not identify a commit")
    # Always read the moving ref above; reuse only a verified immutable tip.
    key = ranking_cache_key(ref, commit_sha, directory)
    if key in INVENTORY_CACHE:
        INVENTORY_CACHE.move_to_end(key)
        RANKING_CACHE_STATS["inventoryHits"] += 1
        return INVENTORY_CACHE[key]
    RANKING_CACHE_STATS["inventoryMisses"] += 1
    commit = api("GET", f"/git/commits/{commit_sha}")
    if commit.get("sha") != commit_sha:
        raise ValueError("Factory inventory commit mismatch")
    folder = entries(commit["tree"]["sha"]).get(directory)
    result = set()
    if folder is not None:
        if folder.get("type") != "tree" or folder.get("mode") != "040000":
            raise ValueError("invalid Factory inventory directory")
        for name, item in entries(folder["sha"]).items():
            if name.endswith(".json") and REQUEST_ID.fullmatch(name[:-5]):
                if item.get("type") != "blob" or item.get("mode") != "100644":
                    raise ValueError("invalid Factory request or response entry")
                identity(item["sha"])
                result.add(name[:-5])
    frozen = frozenset(result)
    if len(frozen) <= INVENTORY_CACHE_MAX_IDS:
        INVENTORY_CACHE[key] = frozen
        while len(INVENTORY_CACHE) > INVENTORY_CACHE_LIMIT:
            INVENTORY_CACHE.popitem(last=False)
    return frozen


def pending_sync_inventory(stale, base):
    """Consolidate repeated presence checks; return None if unverified.

    Only queue ordering consumes this snapshot. No claim, synchronization,
    branch write, review, CI or merge decision can rely on it.
    """
    if len(stale) < 3:
        return None
    try:
        requests = factory_file_inventory(FACTORY_BRANCH, "factory-requests")
        relevant = {sync_request_id(publication_id(pr["head"]["ref"]), pr["head"]["sha"], base)
                    for _, pr in stale}
        filed = requests & relevant
        responses = factory_file_inventory(FACTORY_RESPONSES, "responses") if filed else frozenset()
        pending = filed - responses
        notice(f"Factory inventory ranking: candidates={len(stale)} filed={len(filed)} pending={len(pending)}")
        return pending
    except Exception as error:  # noqa: BLE001 - optional optimization; retain original live lookups
        notice(f"Factory inventory ranking unavailable: {type(error).__name__}; using individual lookups")
        return None


def priority_lanes(pulls):
    """Separate urgent work from ordinary backlog at an unreserved scheduling boundary.

    Preserve the effective-age fence: ordinary PRs older than the earliest
    urgent effective creation time retain precedence. Within each lane,
    current-base work wins. This never interrupts a live reserved head or
    an admitted integration group.
    """
    urgent = [priority_key(pr) for pr in pulls if PRIORITY in labels(pr)]
    if not urgent:
        return {pr["number"]: 0 for pr in pulls}
    first = min(urgent)
    return {pr["number"]: (1 if PRIORITY in labels(pr)
                            else 0 if priority_key(pr) < first else 2)
            for pr in pulls}


def priority_arrival_snapshot(listed):
    """Live-list scheduling hints only, never admission authority."""
    return {(p["number"], p["head"]["sha"], p["head"]["ref"]): p
            for p in candidates(listed)
            if PRIORITY in labels(p) and "queue:blocked" not in labels(p) and same_repo(p)}


def priority_arrival(reserved, listed, seen):
    """Yield only to a newly visible higher-ranked priority head.

    A priority already considered in this sweep cannot repeatedly preempt a
    reservation. Preserve the effective-age fence for older ordinary work.
    """
    if PRIORITY in labels(reserved):
        return None
    fresh = priority_arrival_snapshot(listed)
    contenders = [p for key, p in fresh.items()
                  if key not in seen and priority_key(p) < priority_key(reserved)]
    return min(contenders, key=priority_key, default=None)


def observe_batch_queue(listed):
    """Record priority demand from the batch's existing live listing."""
    global _batch_priority_waiting
    _batch_priority_waiting = bool(priority_arrival_snapshot(listed))
    ready = candidates(listed)
    trace("batch_queue_snapshot", candidates=len(listed), ready=len(ready),
          waiting=sum("queue:waiting" in labels(p) for p in ready),
          blocked=sum("queue:blocked" in labels(p) for p in ready),
          priority=_batch_priority_waiting)


def polling_seconds(priority):
    return PRIORITY_POLL_SECONDS if priority else POLL_SECONDS


def bounded_preparation_deadline(started, deadline, priority):
    """Shorten the original frozen reservation; never renew it."""
    return min(deadline, started + PRIORITY_PREPARE_SECONDS) if priority else deadline


def in_flight_first(pulls, observed_base=None):
    """Rank priority lanes before current-base investment at safe admission boundaries.

    Within a lane, retain the existing synchronization/CI preference and
    effective age ordering. Known red blocked heads remain last. Already
    reserved heads and active groups are reconciled separately.
    """
    base = main_sha() if observed_base is None else observed_base
    lanes = priority_lanes(pulls)
    ranked, stale = [], []
    for index, pr in enumerate(pulls):
        try:
            head, branch = pr["head"]["sha"], pr["head"]["ref"]
            if "queue:blocked" in labels(pr) and ci_state(ci_runs(head), head, branch) == "failed":
                # Only a still-red exact head is demoted. A repaired head (or a new
                # pending run) retains its ordinary effective priority automatically.
                ranked.append((2, index, pr))
                continue
            if not same_repo(pr):
                flight = False
            else:
                behind = ranking_behind_count(base, head)
                flight = behind == 0
                if not flight and publication_id(branch):
                    stale.append((index, pr))
                    continue
        except Exception:  # noqa: BLE001 - consider() reports the error for this PR
            flight = False
        ranked.append((0 if flight else 1, index, pr))
    pending = pending_sync_inventory(stale, base)
    for index, pr in stale:
        try:
            if pending is None:
                flight = pending_sync(pr, base)
            else:
                rid = sync_request_id(publication_id(pr["head"]["ref"]), pr["head"]["sha"], base)
                flight = rid in pending
        except Exception:  # noqa: BLE001 - consider() reports the error for this PR
            flight = False
        ranked.append((0 if flight else 1, index, pr))
    ordered = sorted(ranked, key=lambda item: (
        item[0] == 2, lanes[item[2]["number"]], item[0], item[1]))
    if any(PRIORITY in labels(pr) for pr in pulls):
        notice("Queue priority diagnostic v1: " + json.dumps({
            "base": base,
            "urgent": sum(PRIORITY in labels(pr) for pr in pulls),
            "agedOrdinary": sum(lanes[pr["number"]] == 0 for pr in pulls),
            "order": [pr["number"] for _, _, pr in ordered[:10]],
            "first": ordered[0][2]["number"] if ordered else None,
        }, sort_keys=True))
    return [pr for _, _, pr in ordered]


def rank_at_base(pulls, base):
    """Reuse a live base observation for scheduling only, never final admission."""
    return in_flight_first(pulls, observed_base=base)


def sweep(owner, owner_token, enabled, progress=None, prefiles=None, sync_blocked=None, cleanup_state=None):
    busy, failures, retry = None, 0, False
    listed = list(pages("/pulls?state=open&base=main"))
    ready = candidates(listed)
    trace("queue_snapshot", candidates=len(listed), ready=len(ready),
          waiting=sum("queue:waiting" in labels(p) for p in ready),
          blocked=sum("queue:blocked" in labels(p) for p in ready))
    try:
        # Keep open-label cleanup immediate. Closed labels are scanned at
        # worker start, on a bounded cadence, after a group merge, and at drain.
        scan_closed = (cleanup_state is None or not candidates(listed)
                       or monotonic() >= cleanup_state.get("next_closed", float("-inf")))
        clear_obsolete(listed, enabled, scan_closed=scan_closed)
        if scan_closed and cleanup_state is not None:
            cleanup_state["next_closed"] = monotonic() + CLOSED_LABEL_SCAN_SECONDS
    except Exception as error:  # noqa: BLE001 - label hygiene never stops the queue
        notice(f"label clean-up failed: {type(error).__name__}: {error}")
    # A continuous sweep stops after one reservation or merge. Rank the
    # current listing first and fetch details only for candidates actually
    # visited. The standalone/dry-run sweep retains its full refresh.
    fresh = []
    if progress is None:
        for item in candidates(listed):
            try:
                pr = api("GET", f"/pulls/{item['number']}")
            except Exception as error:  # noqa: BLE001
                failures += 1
                DECISIONS.append((item["number"], "error", f"{type(error).__name__}: {error}; retried next sweep"))
                continue
            if candidates([pr]):
                fresh.append(pr)
    else:
        fresh = listed
    ordered = in_flight_first(candidates(fresh))
    if progress is not None:
        progress["ordered"] = ordered
    for pr in ordered:
        number = pr["number"]
        try:
            if progress is not None:
                snapshot = pr
                pr = api("GET", f"/pulls/{number}")
                if not candidates([pr]):
                    continue
                # A changed priority, blocked state or exact source identity
                # invalidates the ranking; never act on the earlier snapshot.
                if (priority_key(pr) != priority_key(snapshot)
                        or (pr["head"]["sha"], pr["head"]["ref"], same_repo(pr)) !=
                        (snapshot["head"]["sha"], snapshot["head"]["ref"], same_repo(snapshot))
                        or ("queue:blocked" in labels(pr)) != ("queue:blocked" in labels(snapshot))):
                    notice(f"#{number}: changed since queue listing; re-rank on next sweep")
                    retry = True
                    break
            outcome = consider(pr, owner, owner_token, enabled, busy, prefiles, sync_blocked)
        except Exception as error:  # noqa: BLE001
            # Isolate one PR's failure; it never merges and the rest of the queue proceeds. It does not hold later
            # PRs either: a PR that fails every sweep must not stop the queue.
            failures += 1
            DECISIONS.append((number, "error", f"{type(error).__name__}: {error}; retried next sweep"))
            notice(f"#{number}: error {type(error).__name__}: {error}; retry next sweep")
            continue
        if outcome == "merged":
            # At most one merge per sweep; recompute main on the next sweep.
            if progress is not None:
                progress["merged"] = True
                progress["mergedNumber"] = number  # telemetry only
            else:
                request_followup(enabled)
            return 0
        if outcome == "busy" and not busy:
            busy = number
            if progress is not None:
                # The live worker now polls only this reserved head, rather than
                # repeatedly re-reading all PRs and their checks while CI runs.
                break
        retry = retry or outcome == "retry"
    if progress is not None:
        progress.update(busy=busy, retry=retry)
    elif busy or retry:
        request_followup(enabled)
    return 1 if failures else 0


def lookahead_stale_snapshot(base, item):
    """Negative-only prefilter for optional CI lookahead.

    The immutable base/head comparison already established during ranking
    can rule out a stale listed head without refreshing its PR. Never use a
    cached value to authorize a dispatch, approval or merge. A new head or
    main misses the old key; malformed/uncertain data takes the live path.
    """
    head = (item.get("head") or {}).get("sha")
    if not all(isinstance(value, str) and re.fullmatch(r"[0-9a-f]{40}", value)
               for value in (base, head)):
        return False
    key = ranking_cache_key(base, head)
    behind = ANCESTRY_CACHE.get(key)
    if type(behind) is not int or behind <= 0:
        return False
    ANCESTRY_CACHE.move_to_end(key)
    RANKING_CACHE_STATS["ancestryHits"] += 1
    return True


def prewarm_ci(reserved, ordered, attempted):
    """Start independent current-base validation, never merge or update a branch.

    The reserved head retains final-merge priority. Later PRs must still pass
    fresh ancestry and required-check gates or exact group validation.
    """
    if not CI_LOOKAHEAD:
        return
    base = main_sha()
    occupied = 0
    stale_skips = listing_skips = detail_reads = 0
    for item in ordered:
        if occupied >= CI_LOOKAHEAD:
            break
        if item["number"] == reserved:
            continue
        try:
            # The list may be stale. Use it only to omit optional work, never
            # to approve/dispatch. The next live listing and main SHA will
            # reconsider changed candidates. Ordinary admission is unchanged.
            if not candidates([item]) or not same_repo(item) or "queue:blocked" in labels(item):
                listing_skips += 1
                continue
            if lookahead_stale_snapshot(base, item):
                stale_skips += 1
                continue
            detail_reads += 1
            pr = api("GET", f"/pulls/{item['number']}")
            if (not candidates([pr]) or not same_repo(pr) or "queue:blocked" in labels(pr)
                    or pr["mergeable"] is not True):
                continue
            head, branch = pr["head"]["sha"], pr["head"]["ref"]
            # A positive scheduling hint is not authority to start CI.
            if api("GET", f"/compare/{base}...{head}?per_page=1")["behind_by"] != 0:
                continue
            state, runs, _ = ci_approval_state(pr, base, ci_runs(head))
            key = (pr["number"], head, base)
            if state == "pending" or (key in attempted and state in ("held", "missing")):
                occupied += 1
                continue
            if state not in ("held", "missing"):
                continue
            if state == "missing" and len([r for r in relevant_runs(runs, head, branch)
                                            if r["event"] == "workflow_dispatch"]) >= MAX_DISPATCHES:
                continue
            fresh = api("GET", f"/pulls/{pr['number']}")
            if (not candidates([fresh]) or not same_repo(fresh) or "queue:blocked" in labels(fresh)
                    or fresh["head"]["sha"] != head or fresh["head"]["ref"] != branch
                    or main_sha() != base):
                continue
            attempted.add(key)
            occupied += 1
            if state == "held":
                approve_held_ci(fresh, runs)
            else:
                dispatch_branch_ci(branch, head)
            notice(f"#{pr['number']}: overlapping {state} source CI with reserved #{reserved} on {base[:12]}")
        except Exception as error:  # noqa: BLE001 - optional preparation cannot block reserved work
            notice(f"#{item['number']}: CI lookahead deferred: {type(error).__name__}")
    notice("Queue lookahead diagnostic v1: " + json.dumps({
        "base": base, "reserved": reserved, "listed": len(ordered),
        "staleSnapshotSkips": stale_skips, "listingSkips": listing_skips,
        "candidateDetailReads": detail_reads, "occupiedSlots": occupied,
    }, sort_keys=True))
    return occupied


def prefile_next(head, ordered, prefiles):
    """Overlap one next Factory publication's sync with the current head's CI.

    The Factory still fetches actual main when executing the request. Never assume
    its answer applies to a future merge: compare the publication to main again
    before deciding CI or filing a replacement.
    """
    base = main_sha()
    sha, branch = head["head"]["sha"], head["head"]["ref"]
    if (api("GET", f"/compare/{base}...{sha}?per_page=1")["behind_by"] != 0
            or ci_state(ci_runs(sha), sha, branch) != "pending"):
        return
    for item in ordered:
        if item["number"] == head["number"] or not publication_id(item["head"]["ref"]):
            continue
        pr = api("GET", f"/pulls/{item['number']}")
        if (not candidates([pr]) or not same_repo(pr) or "queue:blocked" in labels(pr)
                or pr["mergeable"] is False):
            continue
        publication = publication_id(pr["head"]["ref"])
        if not publication:
            continue
        other_head = pr["head"]["sha"]
        if pr["number"] in prefiles:
            return
        if api("GET", f"/compare/{base}...{other_head}?per_page=1")["behind_by"] == 0:
            return
        if main_sha() != base:
            return
        rid = sync_request_id(publication, other_head, base)
        factory_sync(pr, publication, base, True)
        prefiles[pr["number"]] = (other_head, base, rid)
        notice(f"#{pr['number']}: pre-filed Factory sync while #{head['number']} runs CI on {base[:12]}")
        return


POLICY_PATHS = (".github/scripts/merge-queue.py", ".github/scripts/merge-queue-batch.py",
                ".github/scripts/ci-scope.py", ".github/scripts/merge-queue-recovery.py",
                ".github/scripts/merge-queue-git.py", ".github/scripts/merge-queue-reviewed-import.py",
                ".github/workflows/merge-queue.yml",
                "scripts/legalfactory/__init__.py", "scripts/legalfactory/navindex.py",
                "scripts/legalfactory/priority.py", "scripts/legalfactory/issueclosure.py",
                "scripts/legalfactory/issueclaims.py", "scripts/legalfactory/claims.py",
                "scripts/legalfactory/protocol.py", "scripts/legalfactory/defect_intake.py")


def policy_tree_matches(sha, paths, root, previous, verified, prefix=""):
    """Verify only trusted policy paths; reuse directories by immutable Git tree ID."""
    if not re.fullmatch(r"[0-9a-f]{40}", sha):
        return False
    if previous.get(prefix) == sha:
        return True
    tree = api("GET", f"/git/trees/{sha}")
    if tree.get("sha") != sha or tree.get("truncated") is not False:
        return False
    entries = {}
    for entry in tree["tree"]:
        name = entry["path"]
        if name in entries:
            return False
        entries[name] = entry
    groups = {}
    for path in paths:
        name, _, tail = path.partition("/")
        groups.setdefault(name, []).append(tail)
    for name, tails in groups.items():
        entry = entries.get(name, {})
        child = prefix + name
        identity = entry.get("sha", "")
        if tails == [""]:
            if entry.get("type") != "blob" or entry.get("mode") not in ("100644", "100755"):
                return False
            content = (root / child).read_bytes()
            local = hashlib.sha1(f"blob {len(content)}\0".encode() + content).hexdigest()
            if identity != local:
                return False
        elif (entry.get("type") != "tree" or entry.get("mode") != "040000" or
              not policy_tree_matches(identity, tails, root, previous, verified, child + "/")):
            return False
    verified[prefix] = sha
    return True


def policy_changed(verified, observed_base=None):
    """Yield to a fresh checkout after trusted queue implementation changes."""
    if os.environ.get("QUEUE_RELOAD") != "true":
        return False
    base = main_sha() if observed_base is None else observed_base
    if base == verified.get("base"):
        return False
    root = Path(__file__).resolve().parents[2]
    # The commit and nonrecursive tree objects are immutable. On ordinary
    # legal-data merges, unchanged policy directories need no further reads.
    commit = api("GET", f"/git/commits/{base}")
    previous = verified.get("trees", {})
    next_trees = dict(previous)
    if (commit.get("sha") != base or
            not policy_tree_matches(commit["tree"]["sha"], POLICY_PATHS, root, previous, next_trees)):
        notice("Trusted queue policy changed or could not be verified on main; yielding to a fresh worker")
        return True
    verified.update(base=base, trees=next_trees)
    return False


def reconcile(owner, owner_token, budget_seconds=RECONCILE_SECONDS):
    """Drain successive heads in one serialized job, bounded by the job and CI age limits.

    The single-sweep policy remains the source of every decision. A poll always
    re-reads the PR, its current main ancestry and exact-head CI before merging.
    No cached green check or speculative Factory result authorizes a merge.
    """
    deadline = monotonic() + budget_seconds
    prefiles = {}
    sync_blocked = set()
    cleanup_state = {}
    failures = 0
    verified_policy = {}
    preparation_deadline = None
    preparation_started = None
    ci_lookahead_attempted = set()
    stale_source_attempted = set()
    global _batch_priority_waiting
    _batch_priority_waiting = False
    batch = None
    if BATCH_SIZE >= 2 and owner_token:
        spec = importlib.util.spec_from_file_location(
            "merge_queue_batch", Path(__file__).with_name("merge-queue-batch.py"))
        batch = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(batch)
        try:
            phase_call("recovery_cleanup", recovery.cleanup, sys.modules[__name__], batch)
        except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
            recovery.diagnostic(notice, "CLEANUP_REFS", error)
    while monotonic() < deadline:
        if phase_call("policy_reload", policy_changed, verified_policy):
            request_followup(True)
            return failures
        if batch is not None:
            try:
                attempt_started = monotonic()
                _batch_priority_waiting = False
                allow_prepare = (BATCH_PREPARE_RESERVATION_SECONDS > 0 and
                                 (preparation_deadline is None or attempt_started < preparation_deadline))
                result = phase_call("batch_reconcile", batch.step, sys.modules[__name__], owner, owner_token,
                                    BATCH_SIZE, allow_prepare=allow_prepare)
            except Exception as error:  # noqa: BLE001 - never merge past an uncertain active group
                notice(f"Merge group reconciliation failed: {type(error).__name__}: {error}")
                request_followup(True)
                return 1
            if result == "merged":
                wake_prepared_pool()
                cleanup_state.clear()  # integration members may have closed with labels
                preparation_deadline = preparation_started = None
                continue
            if result == "preparing":
                if preparation_deadline is None:
                    allowance = batch.preparation_budget(sys.modules[__name__], BATCH_PREPARE_RESERVATION_SECONDS)
                    # Include preparation API time; repeated polls must not extend
                    # the reservation, even if the cohort or timing sample changes.
                    preparation_started = attempt_started
                    preparation_deadline = preparation_started + allowance
                    trace("reservation_acquired", phase="batch_preparation", durationSeconds=allowance)
                    notice(f"Adaptive batch preparation reservation: {allowance}s (cap {BATCH_PREPARE_RESERVATION_SECONDS}s)")
                shortened = bounded_preparation_deadline(preparation_started, preparation_deadline,
                                                         _batch_priority_waiting)
                if shortened < preparation_deadline:
                    notice(f"Priority demand shortened optional batch preparation to {PRIORITY_PREPARE_SECONDS}s")
                    preparation_deadline = shortened
                    trace("reservation_shortened", phase="batch_preparation", reason="PRIORITY_ARRIVAL",
                          durationSeconds=PRIORITY_PREPARE_SECONDS)
                remaining = preparation_deadline - monotonic()
                if remaining > 0:
                    phase_call("poll_wait", sleep, min(polling_seconds(_batch_priority_waiting),
                                                       remaining, max(0, deadline - monotonic())))
                    continue
                trace("reservation_released", phase="batch_preparation", reason="EXPIRED",
                      durationSeconds=int(max(0, monotonic() - preparation_started)))
                notice("Optional batch preparation reservation expired; ordinary queue may advance")
            if result == "busy":
                # An admitted integration remains exclusive even when urgent
                # work appears. Only the read-only polling cadence changes.
                phase_call("poll_wait", sleep, min(polling_seconds(_batch_priority_waiting),
                                                   max(0, deadline - monotonic())))
                continue
        progress = {}
        failures |= phase_call("ordinary_sweep", sweep, owner, owner_token, True, progress, prefiles,
                               sync_blocked, cleanup_state)
        if progress.get("merged"):
            if batch is not None and result == "fallback" and progress.get("mergedNumber"):
                notice(f"Batch fallback merged #{progress['mergedNumber']}")
            preparation_deadline = preparation_started = None
            continue  # main changed: recompute queue order immediately
        number = progress.get("busy")
        if not number and not progress.get("retry"):
            return failures
        if not number:
            urgent = bool(priority_arrival_snapshot(progress.get("ordered", ())))
            phase_call("poll_wait", sleep, min(polling_seconds(urgent), max(0, deadline - monotonic())))
            continue
        # Preserve the reservation unless a newly visible, higher-ranked priority
        # head warrants a fresh sweep. No existing CI or sync is cancelled.
        reservation_started = monotonic()
        trace("reservation_acquired", pr=number, phase="ordinary_head")
        seen_priority = priority_arrival_snapshot(progress["ordered"])
        reserved_priority = any(p["number"] == number and PRIORITY in labels(p)
                                for p in progress["ordered"])
        attempted = set()
        next_lookahead = float("-inf")
        while monotonic() < deadline:
            try:
                if SPECULATIVE_SYNC and phase_call("policy_reload", policy_changed, verified_policy):
                    request_followup(True)
                    return failures
                if CI_LOOKAHEAD and monotonic() >= next_lookahead:
                    try:
                        ordered = (progress["ordered"] if next_lookahead == float("-inf")
                                   else candidates(list(pages("/pulls?state=open&base=main"))))
                        if any(p["number"] != number for p in ordered):
                            occupied = phase_call("ci_lookahead", prewarm_ci, number, ordered, ci_lookahead_attempted)
                            # Use otherwise idle slots once per reservation. This
                            # cannot overtake the reserved head or mutate sources.
                            if (batch is not None and next_lookahead == float("-inf")
                                    and occupied == 0):
                                phase_call("stale_source_lookahead", batch.prewarm_stale_sources,
                                           sys.modules[__name__], number, ordered, owner,
                                           stale_source_attempted, min(CI_LOOKAHEAD, 2))
                    except Exception as error:  # noqa: BLE001 - optional preparation only
                        notice(f"CI lookahead scan deferred: {type(error).__name__}")
                    next_lookahead = monotonic() + CI_LOOKAHEAD_SECONDS
                # Without speculation, the only authoritative PR read needed
                # is the fresh one after sleeping. Do not fetch a snapshot
                # that will be discarded before any decision is made.
                if SPECULATIVE_SYNC:
                    pr = api("GET", f"/pulls/{number}")
                    if not candidates([pr]):
                        break
                    key = (pr["head"]["sha"], main_sha())
                    if key not in attempted:
                        try:
                            phase_call("speculative_sync", prefile_next, pr, progress["ordered"], prefiles)
                        except Exception as error:  # noqa: BLE001 - speculation cannot block the head
                            notice(f"#{number}: speculative Factory sync deferred: {type(error).__name__}: {error}")
                        # The head may still be updating or dispatching CI; try once CI is pending.
                        sha, branch = pr["head"]["sha"], pr["head"]["ref"]
                        if ci_state(ci_runs(sha), sha, branch) == "pending":
                            attempted.add(key)
                remaining = deadline - monotonic()
                if remaining <= 0:
                    break
                phase_call("poll_wait", sleep, min(polling_seconds(reserved_priority), remaining))
                if monotonic() >= deadline:
                    break
                fresh = api("GET", f"/pulls/{number}")
                if not candidates([fresh]):
                    break
                reserved_priority = PRIORITY in labels(fresh)
                if not reserved_priority:
                    try:
                        listed = list(pages("/pulls?state=open&base=main"))
                        urgent = priority_arrival(fresh, listed, seen_priority)
                        if urgent is not None:
                            trace("reservation_preempted", pr=number, urgentPr=urgent["number"],
                                  phase="ordinary_head", reason="PRIORITY_ARRIVAL")
                            notice(f"#{number}: yielding reservation to newly visible priority #{urgent['number']}; "
                                   "existing CI and Factory requests are left intact")
                            break
                        # Track changes in visibility without treating them as
                        # proof of mergeability or advancing main.
                        seen_priority = priority_arrival_snapshot(listed)
                    except Exception as error:  # noqa: BLE001 - optional arrival check
                        notice(f"Priority arrival check deferred: {type(error).__name__}")
                # Reload after waiting, against the same freshly observed
                # main used for ancestry. Never reuse a pre-sleep ref snapshot.
                observed_base = main_sha()
                if phase_call("policy_reload", policy_changed, verified_policy, observed_base=observed_base):
                    request_followup(True)
                    return failures
                try_batch = (lambda n, h, b: batch.step(sys.modules[__name__], owner, owner_token, BATCH_SIZE,
                                                        reserved=(n, h, b))) if batch is not None else None
                outcome = phase_call("reserved_head_poll", consider, fresh, owner, owner_token, True, None,
                                     prefiles, sync_blocked, try_batch=try_batch, observed_base=observed_base)
                if outcome == "merged":
                    preparation_deadline = preparation_started = None
                if outcome == "merged" and batch is not None and result == "fallback":
                    notice(f"Batch fallback merged #{number}")
                if outcome != "busy":
                    break
            except Exception as error:  # noqa: BLE001 - fail closed on this head, retry in a fresh sweep
                failures = 1
                notice(f"#{number}: poll failed: {type(error).__name__}: {error}")
                request_followup(True)
                return failures
        trace("reservation_released", pr=number, phase="ordinary_head",
              durationSeconds=int(max(0, monotonic() - reservation_started)))
        # Immediately start another candidate after merge/red/stuck CI; the next
        # sweep reads current main and every queue member afresh.
    request_followup(True)
    return failures


def request_followup(enabled):
    """Ask the workflow to wake the queue again soon. GitHub's schedule is best effort and
    CI runs started with the workflow token trigger no workflow_run, so work in flight
    (CI running, a Factory sync, a fresh merge) would otherwise wait for a late cron."""
    if enabled and os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
            output.write("followup=true\n")


if __name__ == "__main__":
    if sys.argv[1:] == ["--successor"]:
        sys.exit(0 if recovery.dispatch_successor(sys.modules[__name__], sleep) else 1)
    sys.exit(main(continuous=True))

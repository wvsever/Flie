"""Bounded infrastructure recovery for the serialized merge queue.

GitHub PRs, refs, runs and bot-authored source comments are the durable state.
No retry is allowed to substitute for a fresh exact-tree/review/check decision.
"""
import datetime
import io
import json
import re
import time
import urllib.error
import urllib.parse

MARKER = "<!-- flie-merge-queue:infra:v1 -->"
PENDING = {"queued", "pending", "requested", "waiting"}
COOLDOWN = datetime.timedelta(minutes=60)
GRACE = datetime.timedelta(hours=2)
TRANSIENT = {"API_RATE_LIMIT", "API_TRANSIENT", "NETWORK_TRANSIENT"}


def observed_stamp(value, observed):
    """Only use non-future, offset-aware timestamps from the observed API snapshot."""
    try:
        stamp = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
        if stamp.tzinfo is not None and stamp <= observed:
            return stamp
    except (AttributeError, TypeError, ValueError):
        pass
    return None


def attempt_anchor(run, observed):
    created = observed_stamp(run.get("created_at"), observed)
    if created is None:
        raise ValueError("CI run creation time missing or invalid")
    started = observed_stamp(run.get("run_started_at"), observed)
    # Approval and rerun can retain the original created_at. GitHub's
    # run_started_at is an attempt anchor, not proof of actual runner work.
    return max(created, started or created)


def ci_wait_decision(run, observed, queue_minutes, stuck_minutes, api):
    """Classify a reservation, not the validity of CI.

    A workflow can return to queued between dependent jobs. The short
    runner timeout must not be based on the age of completed validation.
    Read exact-attempt jobs only when a queued run exceeds the short limit.
    The existing absolute attempt timeout still bounds every decision.
    """
    anchor = attempt_anchor(run, observed)
    age = (observed - anchor).total_seconds()
    run_age = (observed - observed_stamp(run["created_at"], observed)).total_seconds()
    short = min(queue_minutes, stuck_minutes)
    result = {"attemptAgeSeconds": int(age), "runAgeSeconds": int(run_age),
              "limitMinutes": short, "ageSeconds": int(age)}

    def outcome(reason, expired=False, **evidence):
        return dict(result, reason=reason, expired=expired, **evidence)

    if age > stuck_minutes * 60:
        result["limitMinutes"] = stuck_minutes
        return outcome("CI_STUCK", True)
    if run["status"] not in PENDING:
        result["limitMinutes"] = stuck_minutes
        return outcome("CI_ACTIVE_STATUS")
    if age <= short * 60:
        return outcome("CI_INITIAL_RUNNER_GRACE", idleSeconds=int(age))

    # Never use jobs from a prior attempt to extend a new attempt's
    # reservation. A truncated/mismatched response is not evidence that
    # no work has begun, so retain the reservation within the hard bound.
    attempt = run.get("run_attempt") or 1
    try:
        answer = api("GET", f"/actions/runs/{run['id']}/attempts/{attempt}/jobs?per_page=100")
        jobs = answer["jobs"]
        count = answer.get("total_count", len(jobs))
        if not isinstance(jobs, list) or type(count) is not int or count != len(jobs) or count > 100:
            raise ValueError("incomplete job inventory")
        active = completed = 0
        progress = anchor
        incomplete = False
        for job in jobs:
            if (job.get("run_id", run["id"]) != run["id"]
                    or job.get("run_attempt", attempt) != attempt
                    or job.get("head_sha", run.get("head_sha")) != run.get("head_sha")):
                raise ValueError("job identity mismatch")
            status = job.get("status")
            if status == "completed" and job.get("conclusion") == "skipped":
                continue  # skipped matrix jobs are not runner progress
            started = observed_stamp(job.get("started_at"), observed)
            ended = observed_stamp(job.get("completed_at"), observed)
            if status == "in_progress":
                if started is not None and started >= anchor:
                    active += 1
                else:
                    incomplete = True
            elif status == "completed":
                if started is not None and ended is not None and anchor <= started <= ended:
                    completed += 1
                    progress = max(progress, ended)
                else:
                    incomplete = True
            elif status in PENDING:
                # A downstream job may only just have been created. Use its
                # actual creation time, never an updated_at that polling can renew.
                created = observed_stamp(job.get("created_at"), observed)
                if created is not None:
                    progress = max(progress, created)
            else:
                incomplete = True
    except (urllib.error.URLError, TimeoutError, ConnectionError, KeyError, TypeError,
            ValueError, AttributeError):
        return outcome("CI_RUNNER_EVIDENCE_UNKNOWN")

    evidence = {"jobCount": count, "activeJobs": active, "completedJobs": completed}
    if active:
        return outcome("CI_JOB_RUNNING", **evidence)
    if incomplete:
        return outcome("CI_RUNNER_EVIDENCE_UNKNOWN", **evidence)
    idle = (observed - progress).total_seconds()
    result["ageSeconds"] = int(idle)
    if idle > short * 60:
        return outcome("CI_RUNNER_WAIT_EXHAUSTED", True, idleSeconds=int(idle), **evidence)
    return outcome("CI_RECENT_JOB_PROGRESS", idleSeconds=int(idle), **evidence)


def operation(method, path):
    path = path.split("?")[0]
    if path == "/pulls" and method == "POST":
        return "CREATE_PR"
    if path == "/git/refs" and method == "POST":
        return "CREATE_REF"
    if path == "/git/commits" and method == "POST":
        return "CREATE_COMMIT"
    if path == "/git/trees" and method == "POST":
        return "CREATE_TREE"
    if path.endswith("/dispatches"):
        return "DISPATCH_WORKFLOW"
    if path.endswith("/rerun-failed-jobs"):
        return "RERUN_CI"
    if path.endswith("/approve"):
        return "APPROVE_CI"
    if path.endswith("/merge"):
        return "MERGE"
    if path.startswith("/git/refs/") and method == "DELETE":
        return "DELETE_REF"
    if path.startswith("/pulls/") and method == "PATCH":
        return "UPDATE_PR"
    return "API_READ" if method == "GET" else "API_WRITE"


def classify(error):
    """Read only bounded response text, preserving it for existing refusal/504 diagnostics."""
    if hasattr(error, "_queue_failure"):
        return error._queue_failure
    if isinstance(error, urllib.error.HTTPError):
        raw = error.read(8192) if error.fp else b""
        error.fp = io.BytesIO(raw)
        error.read = error.fp.read  # HTTPError caches its delegated read method
        detail = raw.decode(errors="replace").lower()
        headers = error.headers or {}
        request = headers.get("x-github-request-id", "")
        if not re.fullmatch(r"[A-Za-z0-9:.-]{1,100}", request):
            request = "unknown"
        retry_after = headers.get("Retry-After")
        if (error.code == 429 or (error.code == 403 and (
                headers.get("X-RateLimit-Remaining") == "0" or retry_after
                or "rate limit" in detail or "secondary rate" in detail))):
            reason = "API_RATE_LIMIT"
        elif "not permitted to create or approve pull requests" in detail:
            reason = "ACTIONS_PR_CREATION_DISABLED"
        elif "resource not accessible by integration" in detail:
            reason = "INTEGRATION_PERMISSION_DENIED"
        elif error.code in (401, 403):
            reason = "API_PERMISSION_DENIED"
        elif error.code in (408, 500, 502, 503, 504):
            reason = "API_TRANSIENT"
        else:
            reason = "UNCLASSIFIED_HTTP_ERROR"
        result = (reason, error.code, request)
    elif isinstance(error, (urllib.error.URLError, TimeoutError, ConnectionError)):
        result = ("NETWORK_TRANSIENT", 0, "unknown")
    else:
        result = ("UNCLASSIFIED_ERROR", 0, "unknown")
    error._queue_failure = result
    return result


def retry_delay(error, attempt, clock=time.time):
    reason, _, _ = classify(error)
    headers = getattr(error, "headers", None) or {}
    delay = 2 ** (attempt + 1)
    if reason == "API_RATE_LIMIT":
        # GitHub requires at least one minute for secondary limits without a header.
        delay = 60
        try:
            if headers.get("Retry-After") is not None:
                delay = max(1, int(headers["Retry-After"]))
            elif headers.get("X-RateLimit-Remaining") == "0":
                delay = max(1, int(headers["X-RateLimit-Reset"]) - int(clock()) + 1)
        except (ValueError, KeyError, TypeError):
            delay = 60
    return delay


def diagnostic(notice, stage, error):
    reason, status, request = classify(error)
    notice(f"Batch infrastructure failure: operation={stage} http={status} "
           f"reason={reason} request_id={request}")
    return reason


def call(invoke, method, path, notice, sleep=time.sleep):
    """Retry reads and content-addressed trees only; reconcile ambiguous mutable writes."""
    safe = method == "GET" or (method == "POST" and path == "/git/trees")
    # Production evidence: four consecutive workers exhausted the generic
    # 2s/4s read retries on the queue listing. Back off in the same serialized
    # worker instead of immediately launching another runner. Other reads
    # retain the existing small retry budget; mutable writes are never replayed.
    queue_listing = method == "GET" and path.startswith("/pulls?state=open&base=main")
    attempts = 5 if queue_listing else 3
    for attempt in range(attempts):
        try:
            return invoke()
        except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
            reason, status, _ = classify(error)
            if reason != "UNCLASSIFIED_HTTP_ERROR" or method != "GET":
                diagnostic(notice, operation(method, path), error)
            if not safe or reason not in TRANSIENT:
                raise
            if attempt == attempts - 1:
                if queue_listing and reason in {"API_TRANSIENT", "NETWORK_TRANSIENT"}:
                    notice("Queue listing infrastructure retries exhausted; cooldown 30s before yielding")
                    sleep(30)
                raise
            delay = retry_delay(error, attempt)
            if queue_listing and reason in {"API_TRANSIENT", "NETWORK_TRANSIENT"}:
                delay = max(delay, (2, 4, 15, 30)[attempt])
                try:
                    delay = max(delay, int((getattr(error, "headers", None) or {}).get("Retry-After", 0)))
                except (TypeError, ValueError):
                    pass
                notice(f"Queue listing transient failure; backoff {delay}s before live retry")
            # Never spend the worker's entire budget waiting for an API reset.
            if delay > 60:
                raise
            sleep(delay)


class InfrastructureFailure(RuntimeError):
    def __init__(self, stage, reason):
        self.stage, self.reason = stage, reason
        super().__init__(f"{stage}: {reason}")


def blocker(q, number, name):
    """Only queue-bot comments can suppress an exact group attempt; source PRs stay ready."""
    for comment in q.pages(f"/issues/{number}/comments"):
        if (comment.get("user") or {}).get("login") != "github-actions[bot]":
            continue
        raw = comment.get("body") or ""
        if not raw.startswith(MARKER + "\n"):
            continue
        try:
            data = json.loads(raw[len(MARKER) + 1:])
            if data["group"] == name and q.now() - q.parse_time(comment["created_at"]) < COOLDOWN:
                return True
        except (ValueError, TypeError, KeyError):
            continue
    return False


def record_blocker(q, number, name, stage, reason):
    q.notice(f"Group infrastructure deferred: operation={stage} reason={reason}; source PRs stay queued")
    if blocker(q, number, name):
        return
    q.api("POST", f"/issues/{number}/comments", {"body": MARKER + "\n" + json.dumps(
        {"group": name, "stage": stage, "reason": reason}, sort_keys=True)})


def recover_creation(q, batch, data, owner):
    """After ambiguous creation, adopt only a single exact verified active integration PR."""
    name = batch.branch(data)
    active = [p for p in batch.prior_groups(q, name) if p.get("state") == "open"]
    if not active:
        return "fallback"
    if len(active) != 1:
        raise InfrastructureFailure("CREATE_PR", "DUPLICATE_GROUP")
    pr = q.api("GET", f"/pulls/{active[0]['number']}")
    if not (batch.group_pr(pr, q) and batch.parse(pr) == data
            and pr["base"]["ref"] == "main" and pr["state"] == "open"
            and not pr["draft"] and q.main_sha() == data["base"]):
        raise InfrastructureFailure("CREATE_PR", "GROUP_IDENTITY_UNCERTAIN")
    tree = batch.expected_tree(q, data, owner)
    if not batch.commit_matches(q, pr["head"]["sha"], data, tree):
        raise InfrastructureFailure("CREATE_PR", "GROUP_TREE_UNCERTAIN")
    q.notice(f"Recovered interrupted integration PR #{pr['number']}; fresh combined CI still required")
    return "busy"


def cleanup(q, batch):
    """Delete only old verified queue refs with terminal sources and no live PR/run.

    The serialized queue owns this namespace. Never remove a current-base ref,
    a ref with any live source, or one whose identity or liveness is uncertain.
    """
    refs = q.api("GET", "/git/matching-refs/heads/" + batch.PREFIX)
    for item in refs:
        try:
            ref = item["ref"]
            name = ref.removeprefix("refs/heads/")
            if not re.fullmatch(re.escape(batch.PREFIX) + r"[0-9a-f]{32}", name):
                continue
            head = item["object"]["sha"]
            commit = q.api("GET", f"/git/commits/{head}")
            match = re.fullmatch(r"Flie merge group: (#\d+(?:, #\d+)+)", commit["message"])
            if not match or not commit.get("verification", {}).get("verified") or (
                    commit.get("author", {}).get("name") != batch.BOT):
                continue
            numbers = [int(n) for n in re.findall(r"#(\d+)", match[1])]
            parents = [p["sha"] for p in commit["parents"]]
            if len(parents) != len(numbers) + 1:
                continue
            data = batch.manifest(parents[0], [[n, h] for n, h in zip(numbers, parents[1:])])
            if batch.branch(data) != name or q.main_sha() == data["base"]:
                continue
            if q.now() - q.parse_time(commit["committer"]["date"]) < GRACE:
                continue
            if any(not q.api("GET", f"/pulls/{n}").get("merged_at") for n in numbers):
                continue
            owner = q.REPO.split("/")[0]
            head_query = urllib.parse.urlencode({"state": "open", "head": f"{owner}:{name}"})
            base_query = urllib.parse.urlencode({"state": "open", "base": name})
            run_query = urllib.parse.urlencode({"branch": name, "per_page": 100})
            def live():
                if list(q.pages("/pulls?" + head_query)) or list(q.pages("/pulls?" + base_query)):
                    return True
                runs = q.api("GET", "/actions/runs?" + run_query)
                return (runs["total_count"] > len(runs["workflow_runs"]) or
                        any(run["status"] != "completed" for run in runs["workflow_runs"]))
            if live():
                continue
            fresh = q.api("GET", "/git/ref/heads/" + name)
            if fresh["object"]["sha"] != head or q.main_sha() == data["base"] or live():
                continue
            q.api("DELETE", "/git/refs/heads/" + name)
            q.notice(f"Removed obsolete verified integration ref {name}")
        except (ValueError, KeyError, TypeError, urllib.error.URLError, TimeoutError, ConnectionError) as error:
            q.notice(f"Integration ref cleanup deferred: {type(error).__name__}")


def dispatch_successor(q, sleep=time.sleep):
    """Coalesce pending successors; resolve ambiguous dispatch before considering retry."""
    path = "/actions/workflows/merge-queue.yml"
    def pending():
        return any(run["status"] in PENDING for run in
                   q.api("GET", path + "/runs?per_page=100")["workflow_runs"])
    for attempt in range(3):
        if pending():
            return True
        try:
            q.api("POST", path + "/dispatches", {"ref": "main"})
            return True  # GitHub accepted the dispatch; never repeat an acknowledged write.
        except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
            if classify(error)[0] not in TRANSIENT:
                raise
            delay = retry_delay(error, attempt)
            if delay > 60:
                raise
            sleep(max(10, delay))
            if pending():
                return True
            # Only explicit rate-limit rejection is safe to retry. An ambiguous
            # timeout/5xx may still materialize, so let the periodic watchdog reconcile.
            if classify(error)[0] != "API_RATE_LIMIT" or attempt == 2:
                raise
    return False

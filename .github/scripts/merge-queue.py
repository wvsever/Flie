"""Reconcile Flie's durable, opt-in PR queue using only trusted main code."""
import base64
import datetime
import hashlib
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

READY = "queue:ready"
PRIORITY = "queue:priority"
CHECK = "Lint, test, build, smoke and browser tests"
STATES = {"queue:waiting", "queue:stale", "queue:blocked"}
REPO = os.environ.get("GITHUB_REPOSITORY", "")
ROOT = f"/repos/{REPO}"
PUBLISH_PREFIX = "legal-factory/publish/"
FACTORY_SESSION = "flie-merge-queue"
FACTORY_BRANCH = "legal-factory/requests/" + FACTORY_SESSION
FACTORY_RESPONSES = "legal-factory/responses"
FACTORY_WORKFLOW = "legal-factory-requests.yml"
FACTORY_RETRY_MINUTES = 15
REQUEST_ID = re.compile(r"fr-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\Z")


def api(method, path, body=None, token=None):
    data = None if body is None else json.dumps(body).encode()
    request = urllib.request.Request(
        os.environ.get("GITHUB_API_URL", "https://api.github.com") + ROOT + path,
        data=data, method=method, headers={
            "Authorization": "Bearer " + (token or os.environ["GH_TOKEN"]),
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
        })
    with urllib.request.urlopen(request, timeout=30) as response:
        raw = response.read()
        return json.loads(raw) if raw else None


def graphql(query, variables):
    request = urllib.request.Request(
        os.environ.get("GITHUB_GRAPHQL_URL", "https://api.github.com/graphql"),
        data=json.dumps({"query": query, "variables": variables}).encode(), method="POST", headers={
            "Authorization": "Bearer " + os.environ["GH_TOKEN"], "Accept": "application/json"})
    with urllib.request.urlopen(request, timeout=30) as response:
        answer = json.loads(response.read())
    if answer.get("errors") or not answer.get("data"):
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


def candidates(pulls):
    return sorted(
        (p for p in pulls if READY in labels(p) and not p["draft"]
         and p["state"] == "open" and p["base"]["ref"] == "main"),
        key=lambda p: (PRIORITY not in labels(p), p["created_at"], p["number"]))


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


def owner_merge_allowed(pr, owner, reviews):
    # No self-approval; still honor outstanding changes requested by any reviewer.
    decisions = {}
    for review in sorted(reviews, key=lambda x: (x.get("submitted_at") or "", x["id"])):
        user = (review.get("user") or {}).get("login", "").lower()
        if user and review["state"] in {"APPROVED", "CHANGES_REQUESTED", "DISMISSED"}:
            decisions[user] = review["state"]
    return owner_authored(pr, owner) and "CHANGES_REQUESTED" not in decisions.values()


def same_repo(pr):
    return ((pr["head"].get("repo") or {}).get("full_name") or "").lower() == REPO.lower()


def needs_factory(paths, branch):
    return branch.startswith("legal-factory/") or any(
        p.startswith(("docs/legal-knowledge/", "legal-sources/", "scripts/legal",
                      "scripts/test-legal", ".github/", "docs/adr/006"))
        or p == "AGENTS.md" for p in paths)


def ci_state(runs, head, branch):
    relevant = [r for r in runs if r["head_sha"] == head
                and r["head_branch"] == branch
                and r["event"] in {"pull_request", "workflow_dispatch"}]
    if not relevant:
        return "missing"
    # GitHub keeps expecting the required check while the latest pull_request run of the
    # head is held for approval, even when a dispatched run passed (#270, 14 Dec 2026).
    pull = [r for r in relevant if r["event"] == "pull_request"]
    if pull and max(pull, key=lambda r: (r["created_at"], r["id"])).get("conclusion") == "action_required":
        return "held"
    latest = max(relevant, key=lambda r: (r["created_at"], r["id"]))
    if latest.get("conclusion") == "action_required":
        return "held"
    if latest["status"] != "completed":
        return "pending"
    return "success" if latest["conclusion"] == "success" else "failed"


def ci_runs(head):
    return api("GET", f"/actions/workflows/ci.yml/runs?head_sha={head}&per_page=100")["workflow_runs"]


def notice(text):
    # Annotations are readable through the checks API, so a dry run's decisions can be
    # verified without access to Actions logs.
    print(f"::notice title=Flie merge queue::{text}")


def mark(pr, state, reason, enabled):
    number = pr["number"]
    notice(f"#{number}: {state} — {reason}")
    if not enabled:
        return
    existing = labels(pr)
    for old in sorted((existing & STATES) - {state}):
        api("DELETE", f"/issues/{number}/labels/{urllib.parse.quote(old, safe='')}")
    if state not in existing:
        api("POST", f"/issues/{number}/labels", {"labels": [state]})


def clear_state(pr, enabled):
    if enabled:
        for old in sorted(labels(pr) & STATES):
            api("DELETE", f"/issues/{pr['number']}/labels/{urllib.parse.quote(old, safe='')}")


def dispatch_ci(ref):
    api("POST", "/actions/workflows/ci.yml/dispatches", {"ref": ref})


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
    return any(api("GET", f"/actions/workflows/{FACTORY_WORKFLOW}/runs?status={s}&per_page=1")["total_count"]
               for s in ("queued", "in_progress"))


def factory_sync(pr, publication, base, enabled):
    """File or follow one publish.sync request through the existing Factory request workflow.
    Returns True while the sync is in flight, False once the Factory refused it."""
    head = pr["head"]["sha"]
    rid = sync_request_id(publication, head, base)
    stored = read_file(f"responses/{rid}.json", FACTORY_RESPONSES)
    if stored is not None:
        state, reason = factory_outcome(json.loads(stored))
        mark(pr, state, reason, enabled)
        return state != "queue:blocked"
    path = f"factory-requests/{rid}.json"
    filed = read_file(path, FACTORY_BRANCH)
    if filed is None:
        mark(pr, "queue:stale", f"Filing Factory publish.sync {rid}", enabled)
        if not enabled:
            return True
        try:
            api("GET", f"/git/ref/heads/{FACTORY_BRANCH}")
        except urllib.error.HTTPError as error:
            if error.code != 404:
                raise
            api("POST", "/git/refs", {"ref": f"refs/heads/{FACTORY_BRANCH}", "sha": base})
        now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        body = json.dumps(sync_request(publication, rid, base, now), indent=2).encode() + b"\n"
        api("PUT", f"/contents/{path}", {"message": f"Merge queue: publish.sync for {publication}",
                                         "content": base64.b64encode(body).decode(), "branch": FACTORY_BRANCH})
        # Pushes made with the workflow token start no workflow; dispatch the Factory sweep.
        api("POST", f"/actions/workflows/{FACTORY_WORKFLOW}/dispatches", {"ref": "main"})
        return True
    created = datetime.datetime.fromisoformat(json.loads(filed)["createdAt"].replace("Z", "+00:00"))
    age = datetime.datetime.now(datetime.timezone.utc) - created
    mark(pr, "queue:stale", f"Factory publish.sync {rid} pending", enabled)
    if enabled and age > datetime.timedelta(minutes=FACTORY_RETRY_MINUTES) and not factory_busy():
        # Recover a lost or failed Factory run; the request is answered once.
        api("POST", f"/actions/workflows/{FACTORY_WORKFLOW}/dispatches", {"ref": "main"})
    return True


def consider(pr, owner, owner_token, enabled, busy):
    """Decide one candidate. Returns 'merged', 'busy' (in flight; hold later syncs) or 'skip'."""
    number = pr["number"]
    if not same_repo(pr):
        mark(pr, "queue:blocked", "Fork PR requires manual maintainer handling", enabled)
        return "skip"
    head, branch = pr["head"]["sha"], pr["head"]["ref"]
    base = main_sha()
    comparison = api("GET", f"/compare/{base}...{head}?per_page=1")
    if comparison["behind_by"] != 0:
        files = list(pages(f"/pulls/{number}/files"))
        publication = publication_id(branch)
        if busy:
            mark(pr, "queue:stale", "Behind main; synchronized when it reaches the head of the queue", enabled)
            return "skip"
        if publication and len(files) == pr["changed_files"]:
            return "busy" if factory_sync(pr, publication, base, enabled) else "skip"
        if len(files) != pr["changed_files"] or needs_factory(
                [p for f in files for p in (f["filename"], f.get("previous_filename", f["filename"]))], branch):
            mark(pr, "queue:stale", "Factory or maintainer must synchronize and revalidate", enabled)
            return "skip"
        if pr["mergeable"] is True:
            mark(pr, "queue:stale", "Synchronizing ordinary branch; fresh CI (and approval for other authors) required",
                 enabled)
            if enabled:
                try:
                    api("PUT", f"/pulls/{number}/update-branch", {"expected_head_sha": head})
                except urllib.error.HTTPError as error:
                    # GitHub rejects a changed head; the next sweep reads the new one.
                    notice(f"#{number}: update-branch refused ({error.code}); retry next sweep")
            return "busy"
        mark(pr, "queue:blocked", "Conflict or mergeability unknown; synchronize manually", enabled)
        return "skip"
    if pr["mergeable"] is not True:
        mark(pr, "queue:waiting", "Mergeability not confirmed", enabled)
        return "skip"
    state = ci_state(ci_runs(head), head, branch)
    if state == "held":
        # Runs GitHub holds because a bot (the Factory or the queue) pushed the head. Same-
        # repository branches only (forks were refused above); approving grants nothing the
        # pusher lacks, and the merge-queue environment never reaches these runs.
        if not enabled:
            mark(pr, "queue:waiting", "CI held for approval; would approve the held runs", enabled)
            return "busy"
        try:
            for run in api("GET", f"/actions/runs?head_sha={head}&status=action_required&per_page=100")[
                    "workflow_runs"]:
                if run["head_sha"] == head and run["head_branch"] == branch and run["event"] == "pull_request":
                    api("POST", f"/actions/runs/{run['id']}/approve")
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
        mark(pr, "queue:waiting", "CI missing; dispatching CI on the branch head", enabled)
        if enabled:
            dispatch_ci(branch)
        return "busy"
    if state != "success":
        mark(pr, "queue:blocked" if state == "failed" else "queue:waiting", f"CI {state}", enabled)
        return "busy" if state == "pending" else "skip"
    threads = unresolved_threads(number)
    if threads:
        mark(pr, "queue:blocked", f"{threads} unresolved review conversation(s)", enabled)
        return "skip"
    reviews = list(pages(f"/pulls/{number}/reviews"))
    own = owner_authored(pr, owner)
    if own:
        if not owner_merge_allowed(pr, owner, reviews):
            mark(pr, "queue:blocked", "Outstanding changes requested", enabled)
            return "skip"
        if not owner_token:
            mark(pr, "queue:waiting", "Owner approval exempt; configure review-only merge App", enabled)
            return "skip"
        if pr["mergeable_state"] not in {"clean", "blocked"}:
            mark(pr, "queue:waiting", f"GitHub merge state {pr['mergeable_state']} not eligible", enabled)
            return "skip"
    else:
        if not owner_approved(reviews, owner, head):
            mark(pr, "queue:waiting", "Independent owner approval of this exact head required", enabled)
            return "skip"
        if pr["mergeable_state"] != "clean":
            mark(pr, "queue:waiting", "GitHub protection or review gate not clean", enabled)
            return "skip"
    fresh = api("GET", f"/pulls/{number}")
    if not candidates([fresh]) or fresh["head"]["sha"] != head or main_sha() != base:
        mark(pr, "queue:waiting", "Head, base or queue membership changed; retry next sweep", enabled)
        return "busy"
    if own and not owner_merge_allowed(fresh, owner, list(pages(f"/pulls/{number}/reviews"))):
        mark(fresh, "queue:blocked", "Review changed during reconciliation", enabled)
        return "skip"
    notice(f"#{number}: {'merging' if enabled else 'would merge'} {head[:12]} on {base[:12]}")
    if not enabled:
        return "merged"
    try:
        result = api("PUT", f"/pulls/{number}/merge", {"sha": head, "merge_method": "merge"},
                     token=owner_token if own else None)
    except urllib.error.HTTPError as error:
        # GitHub's rules are the final gate (CI, conversations, reviews). A refusal blocks
        # this PR only, never the rest of the queue.
        detail = error.read().decode(errors="replace")[:300]
        mark(pr, "queue:blocked", f"GitHub refused the merge ({error.code}): {detail}", enabled)
        return "skip"
    if not result.get("merged"):
        mark(pr, "queue:blocked", "GitHub did not merge", enabled)
        return "skip"
    clear_state(fresh, enabled)
    # Workflow-token merges do not trigger push workflows; App merges do. Reconciled next sweep.
    if not own:
        dispatch_ci("main")
    return "merged"


def main():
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
    if enabled and not ci_runs(main_sha()):
        dispatch_ci("main")
        request_followup(enabled)
    busy, failures = False, 0
    for item in candidates(pages("/pulls?state=open&base=main")):
        number = item["number"]
        try:
            pr = api("GET", f"/pulls/{number}")
            if not candidates([pr]):
                continue
            outcome = consider(pr, owner, owner_token, enabled, busy)
        except Exception as error:  # noqa: BLE001
            # Isolate one PR's failure; it never merges and the rest of the queue proceeds.
            failures += 1
            notice(f"#{number}: error {type(error).__name__}: {error}; retry next sweep")
            busy = True
            continue
        if outcome == "merged":
            # At most one merge per sweep; recompute main on the next sweep.
            request_followup(enabled)
            return 0
        busy = busy or outcome == "busy"
    if busy:
        request_followup(enabled)
    return 1 if failures else 0


def request_followup(enabled):
    """Ask the workflow to wake the queue again soon. GitHub's schedule is best effort and
    CI runs started with the workflow token trigger no workflow_run, so work in flight
    (CI running, a Factory sync, a fresh merge) would otherwise wait for a late cron."""
    if enabled and os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
            output.write("followup=true\n")


if __name__ == "__main__":
    sys.exit(main())

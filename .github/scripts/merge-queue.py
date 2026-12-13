"""Reconcile Flie's durable, opt-in PR queue using only trusted main code."""
import json
import os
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
    latest = max(relevant, key=lambda r: (r["created_at"], r["id"]))
    if latest.get("conclusion") == "action_required":
        return "held"
    if latest["status"] != "completed":
        return "pending"
    return "success" if latest["conclusion"] == "success" else "failed"


def ci_runs(head):
    return api("GET", f"/actions/workflows/ci.yml/runs?head_sha={head}&per_page=100")["workflow_runs"]


def mark(pr, state, reason, enabled):
    number = pr["number"]
    print(f"#{number}: {state} — {reason}")
    if not enabled:
        return
    existing = labels(pr)
    for old in sorted((existing & STATES) - {state}):
        api("DELETE", f"/issues/{number}/labels/{urllib.parse.quote(old, safe='')}")
    if state not in existing:
        api("POST", f"/issues/{number}/labels", {"labels": [state]})


def dispatch_ci(ref):
    api("POST", "/actions/workflows/ci.yml/dispatches", {"ref": ref})


def main_sha():
    return api("GET", "/git/ref/heads/main")["object"]["sha"]


def main():
    enabled = os.environ.get("QUEUE_ENABLED", "").lower() == "true"
    print("Queue writes enabled" if enabled else "Read-only dry run")
    rules = api("GET", "/rules/branches/main")
    if not protection_ok(rules):
        raise RuntimeError("Required strict CI and review rules are not active; refusing queue processing")
    owner = REPO.split("/")[0]
    owner_token = os.environ.get("OWNER_MERGE_TOKEN", "")
    if owner_token and not separate_review_rule(rules):
        raise RuntimeError("Owner merge App requires separate active review and CI rulesets")
    # Reconcile a missed post-merge CI dispatch as well as a lost scheduled wake-up.
    base = main_sha()
    if enabled and not ci_runs(base):
        dispatch_ci("main")
    for item in candidates(pages("/pulls?state=open&base=main")):
        number = item["number"]
        pr = api("GET", f"/pulls/{number}")
        if not candidates([pr]):
            continue
        if not same_repo(pr):
            mark(pr, "queue:blocked", "Fork PR requires manual maintainer handling", enabled)
            continue
        head, branch = pr["head"]["sha"], pr["head"]["ref"]
        base = main_sha()
        comparison = api("GET", f"/compare/{base}...{head}?per_page=1")
        if comparison["behind_by"] != 0:
            files = list(pages(f"/pulls/{number}/files"))
            if len(files) != pr["changed_files"] or needs_factory(
                    [p for f in files for p in (f["filename"], f.get("previous_filename", f["filename"]))],
                    branch):
                mark(pr, "queue:stale", "Factory or maintainer must synchronize and revalidate", enabled)
            elif pr["mergeable"] is True:
                mark(pr, "queue:stale", "Synchronize ordinary branch; new CI and approval required", enabled)
                # Repeated sweeps are safe: GitHub rejects a changed head.
                if enabled:
                    api("PUT", f"/pulls/{number}/update-branch", {"expected_head_sha": head})
            else:
                mark(pr, "queue:blocked", "Conflict or mergeability unknown; synchronize manually", enabled)
            continue
        if pr["mergeable"] is not True:
            mark(pr, "queue:waiting", "Mergeability not confirmed", enabled)
            continue
        state = ci_state(ci_runs(head), head, branch)
        if state in {"missing", "held"}:
            mark(pr, "queue:waiting", "CI not available; trigger normal CI or approved publication dispatch", enabled)
            # Never dispatch a candidate's workflow with a privileged token. CI after
            # an ordinary bot synchronization must be requested by the maintainer,
            # or run by the existing publication CI dispatcher.
            continue
        if state != "success":
            mark(pr, "queue:blocked" if state == "failed" else "queue:waiting",
                 f"CI {state}", enabled)
            continue
        reviews = list(pages(f"/pulls/{number}/reviews"))
        own = owner_authored(pr, owner)
        if own:
            if not owner_merge_allowed(pr, owner, reviews):
                mark(pr, "queue:blocked", "Outstanding changes requested", enabled)
                continue
            if not owner_token:
                mark(pr, "queue:waiting", "Owner approval exempt; configure review-only merge App", enabled)
                continue
            if pr["mergeable_state"] not in {"clean", "blocked"}:
                mark(pr, "queue:waiting", "GitHub merge state not eligible", enabled)
                continue
        else:
            if not owner_approved(reviews, owner, head):
                mark(pr, "queue:waiting", "Independent owner approval of this exact head required", enabled)
                continue
            if pr["mergeable_state"] != "clean":
                mark(pr, "queue:waiting", "GitHub protection or review gate not clean", enabled)
                continue
        fresh = api("GET", f"/pulls/{number}")
        if not candidates([fresh]) or fresh["head"]["sha"] != head or main_sha() != base:
            mark(pr, "queue:waiting", "Head, base or queue membership changed; retry next sweep", enabled)
            continue
        if own and not owner_merge_allowed(fresh, owner, list(pages(f"/pulls/{number}/reviews"))):
            mark(fresh, "queue:blocked", "Review changed during reconciliation", enabled)
            continue
        print(f"#{number}: {'merging' if enabled else 'would merge'} {head[:12]} on {base[:12]}")
        if enabled:
            result = api("PUT", f"/pulls/{number}/merge", {"sha": head, "merge_method": "merge"},
                         token=owner_token if own else None)
            if not result.get("merged"):
                raise RuntimeError(f"GitHub refused merge of #{number}")
            # GITHUB_TOKEN merges do not reliably trigger push workflows.
            if not own:
                dispatch_ci("main")
        # At most one merge per sweep; recompute main on the next sweep.
        return 0
    return 0


if __name__ == "__main__":
    sys.exit(main())

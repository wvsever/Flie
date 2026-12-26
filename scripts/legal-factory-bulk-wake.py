#!/usr/bin/env python3
"""Bounded, advisory wake-up for completed ordinary bulk review submissions.

This never grants claims, prepares publications, marks submissions or opens PRs.
Only the existing publication lane may authenticate and admit an actual batch.
"""
import argparse
import datetime
import hashlib
import importlib.util
import json
import os
import pathlib
import subprocess
import sys
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
RUN_TITLE = "Legal factory requests (bulk)"
MAX_MARKERLESS = 500
COOLDOWN_SECONDS = 60
# A follow-up also starts after a failed publish, so a persistent failure must not become a dispatch loop:
# after this many consecutive failed bulk runs inside the window, only the schedule (or a later success) restarts it.
FAILURE_STREAK = 3
FAILURE_WINDOW_SECONDS = 1800


def accepted_candidate(receipt, raw, sid):
    if (not isinstance(receipt, dict) or receipt.get("requestId") != sid
            or receipt.get("operation") != "submit.result" or receipt.get("status") != "OK"):
        return None
    summary = receipt.get("result")
    if (not isinstance(summary, dict) or summary.get("publicationMode") != "BULK_CANDIDATE"
            or summary.get("phase") not in {"INITIAL_REVIEW", "FINAL_REVIEW"}
            or summary.get("corrections") != []):
        return None
    files = receipt.get("files")
    if raw is None or not isinstance(files, list) or any(not isinstance(f, dict) for f in files):
        return None
    bound = [f for f in files if f.get("path") == f"submissions/{sid}/result.json"]
    if (len(bound) != 1 or bound[0].get("bytes") != len(raw)
            or bound[0].get("sha256") != hashlib.sha256(raw).hexdigest()):
        return None
    reviewed = json.loads(raw)
    if not isinstance(reviewed, dict):
        return None
    actor = reviewed.get("actor")
    if (not isinstance(actor, dict) or actor.get("role") != "REVIEWER"
            or not receipt.get("sessionId") or actor.get("sessionId") != receipt["sessionId"]
            or reviewed.get("phase") != summary["phase"]
            or reviewed.get("packageId") != summary.get("packageId")
            or reviewed.get("blocked") != []):
        return None
    assigned, items = reviewed.get("assigned"), reviewed.get("items")
    if (not isinstance(assigned, list) or not assigned or not isinstance(items, list)
            or any(not isinstance(p, str) or not p for p in assigned)
            or any(not isinstance(i, dict) or not isinstance(i.get("propositionId"), str) for i in items)):
        return None
    members = set(assigned)
    if len(members) != len(assigned) or len(items) != len(members) or {i["propositionId"] for i in items} != members:
        return None
    assessments = summary.get("assessments", [])
    if not isinstance(assessments, list):
        return None
    completed = (receipt.get("execution") or {}).get("completedAt")
    if not isinstance(completed, str):
        return None
    return completed, sid, members, 1 + len(assessments)


def current_candidates(candidates, results, state):
    """Leave out reviews without any current item: the planner refuses them, so they must not fill the hint.

    A partly outdated review is still published, unless quality assessments (more than one file) come with it."""
    kept = []
    for candidate in candidates:
        found = state(json.loads(results[candidate[1]]))
        if found == "MATCH" or (found == "PARTIAL" and candidate[3] == 1):
            kept.append(candidate)
    return kept


def hint_plan(candidates, target, maximum, max_files=280, max_submissions=50, now=None, max_age_seconds=None):
    """Mirror the planner's target and age triggers.

    Whole packages often stop just below a target that equals the maximum (99 of 100), so the target alone can
    stay out of reach while the planner would already publish by age.
    """
    picked, members, files = [], set(), 0
    for _, sid, ids, count in sorted(candidates, key=lambda c: (c[0], c[1])):
        if members & ids or len(members | ids) > maximum or files + count > max_files or len(picked) >= max_submissions:
            continue
        members.update(ids)
        files += count
        picked.append(sid)
        if len(members) >= target:
            break
    trigger = "TARGET_HINT" if len(members) >= target else "WAIT"
    if trigger == "WAIT" and picked and now is not None and max_age_seconds is not None:
        oldest = min(datetime.datetime.fromisoformat(c[0].replace("Z", "+00:00")) for c in candidates)
        if (now - oldest).total_seconds() >= max_age_seconds:
            trigger = "AGE_HINT"
    return {"ready": trigger != "WAIT", "trigger": trigger, "candidatePropositions": len(members),
            "candidateSubmissions": len(picked), "targetPropositions": target,
            "advisoryOnly": True}


def read_hint():
    from legalfactory.remotestore import Store
    spec = importlib.util.spec_from_file_location(
        "bulk_health", ROOT / "scripts/legal-factory-publication-health.py")
    health = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(health)
    settings = health.bulk_publication_settings()
    store = Store(ROOT, shallow_read_only=True)
    store.refresh()
    markerless = sorted(health.valid_ids(store.names("submissions")) -
                        health.valid_ids(store.names("publications")))
    report = {"ready": False, "advisoryOnly": True, "markerlessSubmissions": len(markerless)}
    if not markerless or len(markerless) > MAX_MARKERLESS:
        return dict(report, trigger="EMPTY" if not markerless else "INVENTORY_LIMIT")
    paths = {f"responses/{sid}.json" for sid in markerless}
    health.prefetch_blobs(store, (sha for path, sha in store.blobs("responses").items() if path in paths))
    receipts = {}
    for sid in markerless:
        receipt = json.loads(store.read(f"responses/{sid}.json") or b"null")
        if (isinstance(receipt, dict) and receipt.get("status") == "OK"
                and isinstance(receipt.get("result"), dict)
                and receipt["result"].get("publicationMode") == "BULK_CANDIDATE"):
            receipts[sid] = receipt
    paths = {f"submissions/{sid}/result.json" for sid in receipts}
    health.prefetch_blobs(store, (sha for path, sha in store.blobs("submissions").items() if path in paths))
    candidates, results = [], {}
    for sid, receipt in receipts.items():
        raw = store.read(f"submissions/{sid}/result.json")
        candidate = accepted_candidate(receipt, raw, sid)
        if candidate:
            candidates.append(candidate)
            results[sid] = raw
    accepted = len(candidates)
    candidates = current_candidates(candidates, results, digest_state(health, store, results.values()))
    report["outdatedSubmissions"] = accepted - len(candidates)
    report.update(hint_plan(candidates, settings["target"], settings["maximum"], health.BULK_MAX_FILES,
                            now=datetime.datetime.now(datetime.timezone.utc),
                            max_age_seconds=settings["max_age_seconds"]))
    return report


def digest_state(health, store, results):
    """Return the planner's own input digest check, bound to the checked-out main commit."""
    main = (health.exact_git_read(store, "rev-parse", "HEAD") or b"").decode().strip()
    directory = health.remote.queue.PROP_DIR
    wanted = set()
    for raw in results:
        result = json.loads(raw)
        wanted.update(item["propositionId"] for item in result["items"])
        wanted.update(target for target, _ in health.bound_dependencies(result))
    blobs = health.tree_blobs(store, main, {f"{directory}/{pid}.json" for pid in wanted})
    health.prefetch_blobs(store, blobs.values())
    digest = health.remote.queue.review_module().proposition_digest
    # One batch process: starting Git once per record would take longer than this advisory step may run.
    shas = sorted(set(blobs.values()))
    done = subprocess.run(["git", "cat-file", "--batch"], cwd=store.repo, env=health.git_env(), check=True,
                          input="".join(sha + "\n" for sha in shas).encode(), capture_output=True, timeout=60)
    contents, rest = {}, done.stdout
    for sha in shas:
        header, _, rest = rest.partition(b"\n")
        name, kind, size = header.split()  # a missing object has no size and ends the hint
        if name.decode() != sha or kind != b"blob":
            raise ValueError("unexpected object in batch")
        contents[sha], rest = rest[:int(size)], rest[int(size) + 1:]

    def main_read(path):
        return contents.get(blobs.get(path))
    return lambda result: health.input_digest_diagnostic(result, main_read, digest)["state"]


def dispatch_allowed(runs, now, current=None, current_failed=False):
    """Coalesce exact named bulk dispatches; schedule is the durable fallback.

    The run that asks for its own follow-up is not a competing dispatch. When the newest FAILURE_STREAK bulk runs
    (counting the asking run when its own publish failed) all failed within FAILURE_WINDOW_SECONDS, dispatch backs off.
    """
    if not isinstance(runs, list):
        raise ValueError("invalid run inventory")
    bulk = []
    for run in runs:
        if not isinstance(run, dict):
            raise ValueError("invalid run row")
        if run.get("display_title") != RUN_TITLE:
            continue
        if run.get("event") != "workflow_dispatch" or run.get("head_branch") != "main":
            continue
        if current is not None and str(run.get("id")) == current:
            continue
        status = run.get("status")
        if status != "completed":
            return False
        created = datetime.datetime.fromisoformat(run["created_at"].replace("Z", "+00:00"))
        if created.tzinfo is None or (now - created).total_seconds() < COOLDOWN_SECONDS:
            return False
        bulk.append((created, run.get("conclusion")))
    failures = [now] if current_failed else []
    for created, conclusion in sorted(bulk, key=lambda r: r[0], reverse=True):
        if len(failures) >= FAILURE_STREAK or conclusion != "failure":
            break
        failures.append(created)
    return not (len(failures) >= FAILURE_STREAK
                and (now - min(failures)).total_seconds() < FAILURE_WINDOW_SECONDS)


def api(method, path, body=None):
    request = urllib.request.Request(
        os.environ.get("GITHUB_API_URL", "https://api.github.com") + path,
        data=json.dumps(body).encode() if body is not None else None, method=method,
        headers={"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}",
                 "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"})
    with urllib.request.urlopen(request, timeout=30) as response:
        raw = response.read()
        return json.loads(raw) if raw else None


def dispatch():
    repo = os.environ["GITHUB_REPOSITORY"]
    workflow = f"/repos/{repo}/actions/workflows/legal-factory-requests.yml"
    query = urllib.parse.urlencode({"branch": "main", "event": "workflow_dispatch", "per_page": 50})
    rows = api("GET", f"{workflow}/runs?{query}")
    if not isinstance(rows, dict) or not dispatch_allowed(rows.get("workflow_runs"),
                                                            datetime.datetime.now(datetime.timezone.utc),
                                                            os.environ.get("GITHUB_RUN_ID"),
                                                            os.environ.get("BULK_CURRENT_FAILED") == "true"):
        print(json.dumps({"dispatched": False, "reason": "BULK_RUN_ACTIVE_COOLDOWN_OR_FAILURE_BACKOFF"}))
        return 0
    api("POST", f"{workflow}/dispatches", {"ref": "main", "inputs": {"mode": "bulk"}})
    print(json.dumps({"dispatched": True, "mode": "bulk"}))
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=("hint", "dispatch"))
    args = parser.parse_args()
    if args.mode == "dispatch":
        return dispatch()
    report = read_hint()
    print("Bulk wake hint: " + json.dumps(report, sort_keys=True), flush=True)
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
            out.write("ready=" + ("1" if report["ready"] else "0") + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())

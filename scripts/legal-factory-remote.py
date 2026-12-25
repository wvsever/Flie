#!/usr/bin/env python3
"""Remote execution interface of the legal review factory (ADR 0060): answer JSON requests committed to request
branches, against the latest main, and store the responses on the response branch.

  process --branch legal-factory/requests/<session> [--commit SHA]   answer the branch's unanswered requests
  sweep                                                              process every request branch, expire leases
  pending [--branch B] [--any]                                       count unanswered requests (of --lane)
  report [--hours H] [--sample-limit N]                               read-only request backlog and response health
  new-request --session S --operation OP [--parameters JSON]         print a request skeleton with a fresh ID
  check-request FILE --session S                                     check a request file locally
  operations                                                         list the operation allowlist

No model calls and no secrets: the workflow's own token pushes only the claims, response and publication branches."""
import argparse
import collections
import concurrent.futures
import datetime
import heapq
import importlib.util
import tempfile
import itertools
import json
import os
import pathlib
import re
import shlex
import subprocess
import sys
import threading
import time
import uuid

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import claims, context_telemetry, remote, resource_telemetry, scheduling  # noqa: E402
from legalfactory.remotestore import Store, git_env  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]


def git(*args, check=True):
    done = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, env=git_env())
    if check and done.returncode:
        raise SystemExit(f"git {args[0]} failed: {done.stderr.decode(errors='replace').strip()[:300]}")
    return done.stdout.decode(errors="replace")


# The formatter is `npx --yes prettier@...`: its first run installs prettier. Publication workers that install at the
# same time break each other's npx cache, so only the first successful run is exclusive; later runs are parallel.
_FORMATTER_INSTALL_LOCK = threading.Lock()
_FORMATTERS_INSTALLED = set()


def formatter_from_env():
    command = os.environ.get("LEGAL_FACTORY_FORMATTER")
    if not command:
        return None

    def run(paths, cwd):
        def write():
            subprocess.run([*shlex.split(command), "--write", *paths], cwd=cwd, check=True, capture_output=True)

        if command not in _FORMATTERS_INSTALLED:
            with _FORMATTER_INSTALL_LOCK:
                if command not in _FORMATTERS_INSTALLED:
                    write()
                    _FORMATTERS_INSTALLED.add(command)
                    return
        write()
    return run


def executor(args):
    remote_name = args.remote
    return remote.Executor(
        ROOT,
        lambda: claims.Ledger(None, backend=claims.GitBackend(ROOT, remote_name, remote.CLAIMS_BRANCH)),
        Store(ROOT, remote_name, remote.RESPONSE_BRANCH),
        remote=remote_name, main_ref=args.main, formatter=formatter_from_env(),
        repository=os.environ.get("GITHUB_REPOSITORY"),
        measure_resources=os.environ.get("GITHUB_ACTIONS") == "true",
        run_info={"runId": os.environ.get("GITHUB_RUN_ID"), "runAttempt": os.environ.get("GITHUB_RUN_ATTEMPT"),
                  "workflow": os.environ.get("GITHUB_WORKFLOW")})


def branch_problem(commit, main_ref):
    """None when the request commit differs from its merge base with main only under factory-requests/."""
    base = git("merge-base", main_ref, commit, check=False).strip()
    if not base:
        return f"the request branch shares no history with {main_ref}; create it from main"
    changed = [p for p in git("diff", "--name-only", "--no-renames", "-z", base, commit).split("\0") if p]
    other = [p for p in changed if not p.startswith(remote.REQUEST_DIR + "/")]
    if other:
        return (f"the request branch changes {len(other)} file(s) outside {remote.REQUEST_DIR}/ (first: {other[0]}); "
                "a request branch may only add request files")
    return None


def request_entries(commit):
    """[(path, blob id)] of the request files at commit, from the tree alone: in a blob-less clone, anything that
    needs a blob's content or size (`cat-file`, `ls-tree -l`) fetches it from the remote, one round trip each."""
    out = git("ls-tree", "-r", "-z", commit, "--", remote.REQUEST_DIR)
    rows = []
    for entry in (e for e in out.split("\0") if e):
        meta, path = entry.split("\t", 1)
        _, kind, blob = meta.split()
        if kind != "blob":
            continue
        if not remote.REQUEST_FILE.fullmatch(path):
            print(f"skip {path}: not {remote.REQUEST_DIR}/<requestId>.json", file=sys.stderr)
            continue
        rows.append((path, blob))
    return rows


def batched_request_sizes(entries):
    """Bound the metadata query; never retrieve payloads before validating the complete size inventory."""
    entries = iter(entries)
    while chunk := list(itertools.islice(entries, 64)):
        names = [blob.encode("ascii") for _, blob in chunk]
        result = subprocess.run(["git", "cat-file", "--batch-check=%(objectname) %(objecttype) %(objectsize)"],
                                input=b"\n".join(names) + b"\n", cwd=ROOT, capture_output=True,
                                env=git_env(), check=True)
        rows = result.stdout.splitlines()
        if len(rows) != len(chunk):
            raise claims.LedgerError("incomplete request blob size inventory; retry retrieval")
        sizes = []
        for expected, row in zip(names, rows):
            fields = row.split()
            if len(fields) != 3 or fields[0] != expected or fields[1] != b"blob" or not fields[2].isdigit():
                raise claims.LedgerError("invalid request blob size inventory; retry retrieval")
            sizes.append(int(fields[2]))
        for (path, blob), size in zip(chunk, sizes):
            yield path, blob, size


def request_rows(commit, answered=frozenset(), entries=None, *, batch_sizes=False):
    """Yield unanswered request blobs only; existence callers keep lazy per-blob metadata reads."""
    pending = ((path, blob) for path, blob in (request_entries(commit) if entries is None else entries)
               if path.rsplit("/", 1)[1][:-5] not in answered)
    sized = (batched_request_sizes(pending) if batch_sizes else
             ((path, blob, int(git("cat-file", "-s", blob).strip())) for path, blob in pending))
    for path, blob, size in sized:
        if size <= remote.MAX_REQUEST_BYTES:
            # Partial-clone blob retrieval can fail transiently. Do not turn
            # missing/truncated bytes into a permanent INVALID response.
            raw = subprocess.run(["git", "cat-file", "blob", blob], cwd=ROOT, capture_output=True,
                                 env=git_env(), check=True).stdout
            if len(raw) != size:
                raise claims.LedgerError(f"request blob {blob} length mismatch; retry retrieval")
        else:
            raw = b"x" * (remote.MAX_REQUEST_BYTES + 1)
        try:
            created = str(json.loads(raw).get("createdAt", ""))
        except (ValueError, AttributeError):
            created = ""
        yield created, path, raw


def requests_at(commit, answered=frozenset(), entries=None):
    """Unanswered requests at commit, oldest createdAt first. Answered IDs never fetch their blobs."""
    return sorted(request_rows(commit, answered, entries))


def lane_matches(kind, lane):
    return lane == "all" or (lane == "core" and kind != "publication") or kind == lane


def answered_ids(ex):
    """IDs of the requests that already have a response, from one tree read of the response branch."""
    return {name[:-5] for name in ex.store.names("responses") if name.endswith(".json")}


def request_dependencies(raw):
    """Only explicit protocol request references, not arbitrary IDs embedded in legal results."""
    try:
        p = json.loads(raw).get("parameters", {})
        if not isinstance(p, dict):
            return set()
        values = [p.get("queueRequestId"), p.get("publicationRequestId"), p.get("proposalRequestId"),
                  p.get("verificationSubmissionId"), p.get("verificationRequestId"),
                  p.get("preparedRequestId"), p.get("submissionRequestId")]
        if isinstance(p.get("submissionRequestIds"), list):
            values.extend(p["submissionRequestIds"])
        return {v for v in values if isinstance(v, str) and remote.REQUEST_ID.fullmatch(v)}
    except (ValueError, AttributeError):
        return set()


def dependency_order(rows):
    """Stable topological ordering with one dependency parse per row.
    Preserve the original first-ready-row ordering and cycle/refusal semantics,
    including duplicate IDs that can occur across request branches."""
    keys = [path.rsplit("/", 1)[1][:-5] for _, path, _ in rows]
    ids = set(keys)
    dependencies = [request_dependencies(raw) & ids for _, _, raw in rows]
    waiting = collections.defaultdict(list)
    for i, deps in enumerate(dependencies):
        for dep in deps:
            waiting[dep].append(i)
    outstanding = [len(deps) for deps in dependencies]
    ready = [i for i, count in enumerate(outstanding) if not count]
    heapq.heapify(ready)
    completed, emitted = set(), set()
    ordered = []
    while ready:
        i = heapq.heappop(ready)
        emitted.add(i)
        ordered.append(rows[i])
        rid = keys[i]
        if rid not in completed:
            completed.add(rid)
            for dependent in waiting.pop(rid, ()):
                outstanding[dependent] -= 1
                if not outstanding[dependent]:
                    heapq.heappush(ready, dependent)
    remaining = [row for i, row in enumerate(rows) if i not in emitted]
    return ordered + remaining, {keys[i] for i in range(len(rows)) if i not in emitted}



def profiled_answer(ex, raw, name, session, commit, problem, lane):
    """Observe the complete answer attempt, including durable storage, without changing its outcome."""
    if os.environ.get("GITHUB_ACTIONS") != "true":
        return ex.answer(raw, name, session, commit, problem, lane="all")
    started = time.monotonic()
    response = None
    outcome = "interrupted"
    try:
        response = ex.answer(raw, name, session, commit, problem, lane="all")
        outcome = "answered" if response is not None else "already_answered_or_skipped"
        return response
    finally:
        op = response.get("operation") if isinstance(response, dict) else None
        if outcome == "interrupted" and len(raw) <= remote.MAX_REQUEST_BYTES:
            # Only the existing operation allowlist may enter diagnostic
            # output. Never log request parameters, IDs or arbitrary strings.
            try:
                request = json.loads(raw)
                op = request.get("operation") if isinstance(request, dict) else None
            except (ValueError, TypeError):
                pass
        status = response.get("status") if isinstance(response, dict) else None
        row = {"operation": op if isinstance(op, str) and op in remote.OPERATIONS else "unknown",
               "lane": lane if lane in remote.LANES else "unknown",
               "outcome": outcome,
               "status": status if status in ("OK", "INVALID", "NOT_FOUND", "CONFLICT", "STALE",
                                              "FAILED", "ERROR") else None,
               "wallSeconds": round(max(0, time.monotonic() - started), 3)}
        if isinstance(response, dict):
            execution = response.get("execution") or {}
            start, end = timestamp(execution.get("startedAt")), timestamp(execution.get("completedAt"))
            row["executorSeconds"] = round(end - start, 3) if start is not None and end is not None and end >= start else None
        # Diagnostic output must never turn a durable response into a failed request.
        try:
            print("Factory answer timing v1: " + json.dumps(row, sort_keys=True), flush=True)
        except OSError:
            pass


def process_branch(ex, branch, commit, main_ref, lane="all", answered=None, statuses=None,
                   pending_rows=None, known_pending=None, global_cycles=None, deferred=None,
                   waiting_responses=None):
    if not branch.startswith(remote.REQUEST_PREFIX):
        raise SystemExit(f"{branch} is not a request branch ({remote.REQUEST_PREFIX}<session>)")
    session = branch[len(remote.REQUEST_PREFIX):]
    if not remote.SESSION.fullmatch(session):
        raise SystemExit(f"bad session in branch name {branch}")
    pending = (requests_at(commit, answered_ids(ex) if answered is None else answered)
               if pending_rows is None else pending_rows)
    pending, cycles = dependency_order(pending)
    cycles |= global_cycles or set()
    if lane == "read-only" and not cycles:
        pending = scheduling.prioritize_pinned_reads(pending, request_dependencies)
    rows_by_id = {path.rsplit("/", 1)[1][:-5]: raw for _, path, raw in pending}
    pending_ids = set(rows_by_id) | (known_pending or set())
    # Pull in only explicit local read prerequisites for the claim writer, not unrelated expensive reads.
    selected = {rid for rid, raw in rows_by_id.items() if remote.lane_of(raw) == lane}
    if lane == "serialized":
        frontier = list(selected)
        while frontier:
            for dep in request_dependencies(rows_by_id[frontier.pop()]):
                if dep in rows_by_id and dep not in selected and remote.lane_of(rows_by_id[dep]) == "read-only":
                    selected.add(dep)
                    frontier.append(dep)
    problem = branch_problem(commit, main_ref) if pending else None
    count = 0
    isolated_failures = 0
    for _, path, raw in pending:
        name = path.rsplit("/", 1)[1]
        kind = remote.lane_of(raw)
        if lane == "core" and kind == "publication":
            continue
        if lane not in ("all", "core") and name[:-5] not in selected:
            continue
        if kind == "publication":
            # Other lanes may have staged an immutable submission since this sweep's initial snapshot.
            ex.store.refresh()
        dependencies = request_dependencies(raw) & pending_ids
        if name[:-5] not in cycles and not problem and dependencies:
            paths = {remote.response_path(rid) for rid in dependencies}
            # Responses are immutable. An already observed complete dependency
            # set needs no additional fetch; a missing response gets one fresh
            # check before deferral. Publication already refreshed above.
            present = ex.store.existing_paths(paths)
            if present != paths and kind != "publication":
                ex.store.refresh()
                present = ex.store.existing_paths(paths)
            if present != paths:
                print(f"{name[:-5]}: deferred until its pending request dependencies are answered")
                if deferred is not None:
                    deferred.add(branch)
                if waiting_responses is not None:
                    waiting_responses[name[:-5]] = paths - present
                continue
        try:
            response = profiled_answer(ex, raw, name, session, commit, problem, lane)
        except (claims.PushRejected, claims.LedgerError, OSError, subprocess.SubprocessError) as error:
            # Response-store CAS exhaustion escapes Executor.answer directly,
            # as PushRejected (a ConflictError, not a LedgerError). It is an
            # interrupted write, not a durable semantic conflict.
            # Only the dedicated read lane may continue after an uncertain
            # attempt. Mutations and their local prerequisites retain their
            # original ordering. Cyclic inventories are not independent.
            if lane != "read-only" or kind != "read-only" or cycles:
                raise
            isolated_failures += 1
            reason = "response CAS contention" if isinstance(error, claims.PushRejected) else "infrastructure"
            print(f"{name[:-5]}: interrupted read ({reason}); original ID retained for recovery", file=sys.stderr)
            # A broad outage must not cause an unbounded series of failed
            # attempts. Re-establish the durable response view before any
            # further admission, including checks of explicit dependencies.
            if isolated_failures >= 3:
                raise
            ex.store.refresh()
            continue
        if response is None:
            continue
        count += 1
        if statuses is not None:
            statuses[response["status"]] += 1
        # A durable accepted review may wake the existing publication lane.
        # This is only a wake-up hint; never let output failure alter the response.
        if (lane == "serialized" and response["operation"] == "submit.result"
                and response["status"] == "OK"
                and (response.get("result") or {}).get("publicationMode") == "BULK_CANDIDATE"
                and os.environ.get("GITHUB_OUTPUT")):
            try:
                with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
                    out.write("bulk_candidate=1\n")
            except OSError:
                print("Bulk wake signal unavailable; scheduled recovery remains", file=sys.stderr)
        # Signal only after a durable allocation response. Refill runs in its own job.
        if (lane == "serialized" and response["operation"] == "claims.nextPrepared"
                and response["status"] == "OK"
                and (response.get("result") or {}).get("poolRefillSuggested") is True
                and os.environ.get("GITHUB_OUTPUT")):
            try:
                with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
                    out.write("pool_refill=1\n")
            except OSError:
                print("Prepared pool wake signal unavailable; recovery remains", file=sys.stderr)
        print(f"{response['requestId']} {response['operation']} -> {response['status']}"
              + (f" ({response['errors'][0]['code']})" if response["errors"] else ""))
    print(f"{branch}: {count} request(s) answered" + (f" in the {lane} lane" if lane != "all" else ""))
    if isolated_failures:
        # Keep the workflow visibly failed and stop warm draining. The
        # next scheduled sweep observes immutable successful responses and
        # resumes only the original unanswered IDs.
        raise claims.LedgerError(f"{isolated_failures} interrupted read request(s); recovery required")
    return count


def fetch_main(args):
    git("fetch", "--quiet", "--no-tags", args.remote, f"+refs/heads/{args.main}:refs/remotes/{args.remote}/{args.main}")
    return f"{args.remote}/{args.main}"


def request_heads(args):
    """Fetch all request refs in one transport call, pruning only this remote-tracking namespace.
    Read the fetched tips rather than a separate ls-remote snapshot that can race with the fetch.
    No local branch or remote branch is changed."""
    prefix = f"refs/remotes/{args.remote}/{remote.REQUEST_PREFIX}"
    git("fetch", "--quiet", "--no-tags", "--prune", args.remote,
        f"+refs/heads/{remote.REQUEST_PREFIX}*:{prefix}*")
    rows = git("for-each-ref", "--format=%(objectname) %(refname)", prefix).splitlines()
    return [(sha, remote.REQUEST_PREFIX + ref[len(prefix):])
            for sha, ref in (row.split(" ", 1) for row in rows) if ref.startswith(prefix)]


def fetch_request_tip(args, branch, *, shallow=False):
    """Fetch one exact branch in one remote round trip. A genuinely absent ref
    is empty; transport/permission failures must never masquerade as no work."""
    if not branch.startswith(remote.REQUEST_PREFIX) or not remote.SESSION.fullmatch(branch[len(remote.REQUEST_PREFIX):]):
        raise SystemExit("bad request branch")
    ref = f"refs/heads/{branch}"
    tracking = f"refs/remotes/{args.remote}/{branch}"
    depth = ["--depth=1"] if shallow else []
    done = subprocess.run(["git", "fetch", "--quiet", "--no-tags", "--no-write-fetch-head",
                           *depth, args.remote, f"+{ref}:{tracking}"], cwd=ROOT, capture_output=True, env=git_env())
    if done.returncode:
        err = done.stderr.decode(errors="replace")
        if f"couldn't find remote ref {ref}" in err:
            return None
        raise claims.LedgerError(f"request branch fetch failed: {err.strip()[:300]}")
    return git("rev-parse", tracking).strip()


def selected_heads(args):
    if not args.branch:
        return request_heads(args)
    tip = fetch_request_tip(args, args.branch, shallow=True) if getattr(args, "shallow_route", False) else fetch_request_tip(args, args.branch)
    return [(tip, args.branch)] if tip else []


def step_summary(title, report):
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
            out.write(f"\n### {title}\n\n```json\n")
            out.write(json.dumps(report, indent=2, sort_keys=True))
            out.write("\n```\n")


def cmd_process(args):
    # Only the fully prepared read-only worker may admit later branch tips.
    # A lightweight route must remain pinned to its classified commit.
    if args.drain_passes > 1 and (args.commit or args.lane != "read-only"):
        raise SystemExit("process --drain-passes requires read-only lane and no pinned commit")
    main_ref = fetch_main(args)
    tip = fetch_request_tip(args, args.branch)
    if tip is None:
        return 0
    commit = args.commit or tip
    ex = executor(args)
    started = time.monotonic()
    waiting = {}
    count = process_branch(ex, args.branch, commit, main_ref, args.lane, waiting_responses=waiting)
    passes, responses = 1, count
    readiness_rechecks = readiness_continuations = 0
    for _ in range(1, args.drain_passes):
        if time.monotonic() - started >= 120:
            break
        ready = False
        if not count:
            # No local progress: only a newly durable dependency can justify
            # another pass. Never poll an idle branch or retry a refusal.
            if not waiting:
                break
            readiness_rechecks += 1
            ready = bool(newly_ready_dependencies(ex, waiting))
            if not ready:
                break
        # The checked-out corpus stays immutable. Stop before admitting any
        # new request on a superseded main; later workflows recover it.
        if git("rev-parse", "HEAD").strip() != git("rev-parse", fetch_main(args)).strip():
            break
        tip = fetch_request_tip(args, args.branch)
        if tip is None:
            break
        if tip == commit:
            if not ready and waiting:
                readiness_rechecks += 1
                ready = bool(newly_ready_dependencies(ex, waiting))
            if not ready:
                break
            readiness_continuations += 1
        commit = tip
        ex.store.refresh()
        waiting = {}
        count = process_branch(ex, args.branch, commit, main_ref, args.lane, waiting_responses=waiting)
        passes += 1
        responses += count
    if args.drain_passes > 1:
        step_summary("Read-only branch drain", {"passes": passes, "responsesWritten": responses,
                                                "dependencyReadinessRechecks": readiness_rechecks,
                                                "dependencyReadyContinuations": readiness_continuations,
                                                "seconds": round(time.monotonic() - started, 2)})
    return 0


def independent_queue_syncs(branch, rows, known_pending, *, minimum=2):
    """Only independent, explicitly fenced, same-base queue syncs may overlap.

    Do not parallelize arbitrary sessions, mixed operations, dependent
    requests or duplicate targets. Each selected row still passes the full
    process_branch/Executor validation and atomic response/publication CAS.
    """
    if branch != remote.REQUEST_PREFIX + "flie-merge-queue" or len(rows) < minimum:
        return False
    bases, targets, ids = set(), set(), set()
    try:
        for _, path, raw in rows:
            request = json.loads(raw)
            p = request["parameters"]
            rid = request["requestId"]
            target = p["publicationRequestId"]
            base, head = p["expectedBase"], p["expectedHead"]
            if (request["operation"] != "publish.sync" or request["sessionId"] != "flie-merge-queue"
                    or request["baseCommit"] != base or not remote.REQUEST_ID.fullmatch(rid)
                    or path != f"{remote.REQUEST_DIR}/{rid}.json"
                    or not remote.REQUEST_ID.fullmatch(target)
                    or not remote.protocol.COMMIT.fullmatch(base)
                    or not remote.protocol.COMMIT.fullmatch(head)
                    or request_dependencies(raw) & known_pending
                    or target in targets or rid in ids):
                return False
            bases.add(base)
            targets.add(target)
            ids.add(rid)
    except (ValueError, KeyError, TypeError, AttributeError):
        return False
    return len(bases) == 1


def independent_bulk_prepares(branch, rows, known_pending, *, minimum=2):
    """Only the bulk planner's own batches of one run may overlap: ordinary publish.prepare requests of its
    session with pairwise disjoint submissions and no pending dependency. Each worker still runs the full
    Executor validation against the then current main, and atomic response/publication CAS arbitrates."""
    session = "flie-bulk-publication"
    if branch != remote.REQUEST_PREFIX + session or len(rows) < minimum:
        return False
    submissions, ids = set(), set()
    try:
        for _, path, raw in rows:
            request = json.loads(raw)
            rid = request["requestId"]
            members = request["parameters"]["submissionRequestIds"]
            if (request["operation"] != "publish.prepare" or request["sessionId"] != session
                    or not remote.REQUEST_ID.fullmatch(rid) or path != f"{remote.REQUEST_DIR}/{rid}.json"
                    or set(request["parameters"]) - {"submissionRequestIds", "title"}
                    or not isinstance(members, list) or not members
                    or not all(isinstance(m, str) and remote.REQUEST_ID.fullmatch(m) for m in members)
                    or len(set(members)) != len(members) or submissions & set(members)
                    or request_dependencies(raw) & known_pending or rid in ids):
                return False
            submissions.update(members)
            ids.add(rid)
    except (ValueError, KeyError, TypeError, AttributeError):
        return False
    return True


MAX_LIGHTWEIGHT_PROMOTIONS = 4


def prioritize_independent_claims(ex, visits, active, known_pending, global_rows):
    """Bounded scheduling hint for the single serialized writer.

    A single ordinary explicit reviewer acquisition or lease renewal may pass
    only a consecutive run of proven disjoint review-submission/completion
    branches. Keep other claims, unknown or mixed work, duplicate request IDs,
    pending dependencies and overlapping members in original order. This hint
    never authorizes a request: process_branch still performs every check.
    Every admitted branch is visited in this pass, with no extra arrivals
    admitted ahead of older work.
    """
    if len(visits) < 2:
        return visits, 0, 0
    all_ids = [path.rsplit("/", 1)[1][:-5] for _, path, _ in global_rows]
    if len(all_ids) != len(set(all_ids)):
        return visits, 0, 0

    def requests(branch):
        rows = [row for row in active[branch] if remote.lane_of(row[2]) == "serialized"]
        if not rows or any(request_dependencies(raw) & known_pending for _, _, raw in rows):
            return []
        try:
            return [remote.validate_request(raw, path.rsplit("/", 1)[1],
                                            branch[len(remote.REQUEST_PREFIX):])
                    for _, path, raw in rows]
        except (remote.Refusal, ValueError, TypeError, KeyError):
            return []

    parsed = {branch: requests(branch) for _, branch in visits}
    if not any(len(rs) == 1 and rs[0]["operation"] in ("claims.claim", "claims.renew")
               for rs in parsed.values()):
        return visits, 0, 0
    if not any(rs and all(r["operation"] in ("submit.result", "claims.complete") for r in rs)
               and any(r["operation"] == "submit.result" for r in rs) for rs in parsed.values()):
        return visits, 0, 0

    try:
        # One authoritative observation for scheduling only. Mutation handlers
        # and submissions independently reread and enforce the live fence.
        now = ex.now()
        ledger = ex.ledger_factory().load()
        live = {(c["session"], c["packageId"], c.get("fence")): c
                for c in ledger["claims"] if c["state"] in claims.ACTIVE
                and claims._parse(c["expiresAt"]) > now}
    except Exception:
        return visits, 0, 0

    def members(claim):
        if not claim:
            return None
        values = [m["id"] for m in claim["members"]]
        if not values or len(set(values)) != len(values) or any(
                not remote.protocol.PROP_ID.fullmatch(i) for i in values):
            return None
        return set(values)

    def heavy_members(rs):
        if (not rs or not any(r["operation"] == "submit.result" for r in rs)
                or any(r["operation"] not in ("submit.result", "claims.complete") for r in rs)):
            return None
        out, submitted = set(), set()
        for r in rs:
            p = r["parameters"]
            if r["operation"] == "submit.result":
                result = p["result"]
                # Improvement and specialized work are barriers, not guessed
                # independent. A normal review stages immutable findings only.
                if (result["phase"] not in remote.REVIEW_PHASES
                        or result["actor"]["sessionId"] != r["sessionId"]
                        or result.get("reviewPurpose") == "ADVERSARIAL" or p.get("propositions")):
                    return None
                package_id = result["packageId"]
            else:
                package_id = p["packageId"]
            key = (r["sessionId"], package_id, p["fence"])
            claim = live.get(key)
            ids = members(claim)
            if (not ids or claim["role"] != "REVIEWER"
                    or claim.get("adversarialBinding") or claim.get("exclusiveTemporal")
                    or claim.get("exclusiveSourceRecheck")
                    or claims._parse(claim["expiresAt"]) <= now + datetime.timedelta(seconds=30)):
                return None
            if r["operation"] == "submit.result":
                if set(result["assigned"]) != ids:
                    return None
                submitted.add(key)
            elif key not in submitted:
                return None
            out.update(ids)
        return out

    def cheap_members(rs):
        if len(rs) != 1:
            return None
        r = rs[0]
        p = r["parameters"]
        if r["operation"] == "claims.renew":
            return members(live.get((r["sessionId"], p["packageId"], p["fence"])))
        if r["operation"] != "claims.claim" or p.get("role") != "REVIEWER" or not p.get("queueRequestId"):
            return None
        earlier = ex.stored_response(p["queueRequestId"])
        if (not earlier or earlier.get("status") != "OK" or earlier.get("operation") != "packages.define"
                or earlier.get("sessionId") != r["sessionId"]):
            return None
        package = ex.find_package(r, p)
        if not package.get("scope", "").startswith("remote:"):
            return None
        return members(package)

    heavy = {}
    for branch, rs in parsed.items():
        try:
            heavy[branch] = heavy_members(rs)
        except Exception:
            heavy[branch] = None  # uncertain work is an ordering barrier
    ordered, promotions, bypassed = [], 0, 0
    for visit in visits:
        branch = visit[1]
        if promotions < MAX_LIGHTWEIGHT_PROMOTIONS and ordered and heavy.get(ordered[-1][1]):
            try:
                ids = cheap_members(parsed[branch])
            except Exception:
                ids = None
            if ids:
                pos = len(ordered)
                while pos and heavy.get(ordered[pos - 1][1]) and ids.isdisjoint(heavy[ordered[pos - 1][1]]):
                    pos -= 1
                if pos < len(ordered):
                    promotions += 1
                    bypassed += len(ordered) - pos
                    ordered.insert(pos, visit)
                    continue
        ordered.append(visit)
    return ordered, promotions, bypassed


LEASE_ONLY_OPERATIONS = frozenset({"issues.claim", "issues.renew", "issues.release", "issues.submit", "issues.status", "claims.renew", "claims.release", "claims.expire"})


def lease_only_request(raw):
    """Setup capability only: these handlers require no checked-out corpus.
    Unknown, oversized, malformed or explicitly dependent work needs the full
    worker. Authoritative request validation and the ledger still run normally."""
    try:
        if len(raw) > remote.MAX_REQUEST_BYTES:
            return False
        body = json.loads(raw)
        operation = body.get("operation")
        # Defect intake reads only pinned Git blobs, immutable responses and
        # GitHub issue metadata. Older request-branch workflow definitions
        # provide the dedicated token only to the full worker; never let those
        # definitions answer intake with an immutable missing-token refusal.
        metadata_intake = (operation == "defects.report"
                           and os.environ.get("GITHUB_ACTIONS") == "true"
                           and bool(os.environ.get("FACTORY_ISSUE_TOKEN")))
        return (isinstance(operation, str) and (operation in LEASE_ONLY_OPERATIONS or metadata_intake)
                and isinstance(body.get("parameters"), dict) and not request_dependencies(raw))
    except (ValueError, AttributeError, TypeError):
        return False


def lease_setup_result(required):
    print(f"Lease-only worker: full setup required={int(required)}", flush=True)
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
            out.write(f"full_setup_required={int(required)}\n")


ADAPTIVE_MAX_PASSES = 6
ADAPTIVE_MAX_SECONDS = 180
ADAPTIVE_BACKLOG_THRESHOLD = 4
ADAPTIVE_AGE_THRESHOLD = 60


def scheduling_backlog(rows, lane, now):
    """Count unique durable IDs in this lane, with bounded advisory age.
    Agent timestamps never authorize work or override request ordering."""
    ids, ages = set(), {}
    for created, path, raw in rows:
        if not lane_matches(remote.lane_of(raw), lane):
            continue
        rid = path.rsplit("/", 1)[1][:-5]
        ids.add(rid)
        at = timestamp(created)
        if at is not None and at <= now:
            ages[rid] = min(ages.get(rid, float("inf")), max(0, now - at))
    return len(ids), max(ages.values(), default=None), len(ids - ages.keys())


def adaptive_drain_budget(count, oldest, configured_passes):
    """Expand only a busy worker's next-pass budget; never poll an idle queue."""
    busy = count >= ADAPTIVE_BACKLOG_THRESHOLD or (
        count >= 2 and oldest is not None and oldest >= ADAPTIVE_AGE_THRESHOLD)
    return ((max(configured_passes, ADAPTIVE_MAX_PASSES), ADAPTIVE_MAX_SECONDS)
            if busy else (configured_passes, 120))


def available_cpus():
    try:
        count = len(os.sched_getaffinity(0))
    except (AttributeError, OSError):
        count = os.cpu_count()
    return max(1, count or 1)


def publication_capacity(configured, jobs, cpus):
    """Bound existing independent cohorts, leaving capacity for validation subprocesses.
    Never increase beyond configured concurrency or admit additional kinds of work."""
    return min(configured, max(1, jobs), max(1, cpus - 1))


def newly_ready_dependencies(ex, waiting_responses):
    """One fresh, batched readiness observation, not an idle polling loop.

    Only previously deferred requests whose entire missing response set is
    now durable and which have not themselves been answered can reopen a
    no-progress pass. This does not certify the dependency's success.
    """
    if not waiting_responses:
        return set()
    own = {rid: remote.response_path(rid) for rid in waiting_responses}
    paths = set(own.values()).union(*waiting_responses.values())
    ex.store.refresh()
    present = ex.store.existing_paths(paths)
    return {rid for rid, missing in waiting_responses.items()
            if own[rid] not in present and missing <= present}


def sweep_request_heads(args):
    heads = request_heads(args)
    if args.lane == "read-only":
        # The dedicated preparation job owns its durable request stream;
        # don't duplicate expensive package preparation in read recovery.
        heads = [(sha, branch) for sha, branch in heads
                 if branch != remote.REQUEST_PREFIX + remote.PREPARED_POOL_SESSION]
    return heads


def cmd_sweep(args):
    """Answer every request branch (the --first branch before the others) and requeue expired leases. Every run of
    the workflow is a sweep in one concurrency group, so a run that GitHub cancels while pending is covered by the
    run that replaced it. One failing branch does not stop the others; the exit status reports it."""
    if args.lane == "issue" and not remote.dedicated_issue_lane():
        raise SystemExit("issue lane requires FACTORY_DEDICATED_ISSUE_LANE=true")
    if args.lease_only and args.lane not in ("serialized", "core"):
        raise SystemExit("--lease-only requires the serialized or core lane")
    ex = executor(args)
    # Only the dedicated recovery sweep may reuse a full quality projection.
    # Branch-local readers and state-changing workers retain fresh execution.
    ex.quality_report_reuse_enabled = args.lane == "read-only"
    started = time.monotonic()
    failed = 0
    expired = 0

    def reap_leases():
        nonlocal expired, failed
        try:
            led = ex.ledger_factory()
            led.retrying(led.expire_stale)
            expired += len(led.last_expired)
        except Exception as error:
            failed += 1
            print(f"lease expiry not finished: {type(error).__name__}: {error}", file=sys.stderr)

    # Reap before fetching the corpus or enumerating requests, which may be
    # slow or fail. The sparse lease-only path holds the same exclusive writer
    # slot and needs no corpus for expiry, even if heavy work forces fallback.
    # Only the claim-writing lanes may mutate the ledger.
    if args.lane in ("serialized", "core", "all"):
        reap_leases()
    main_ref = fetch_main(args)
    heads = sweep_request_heads(args)
    skipped = 0
    statuses = collections.Counter()
    seen = {}
    deferred = set()
    cached_rows = {}
    passes = 0
    tree_reads = inactive_skips = other_lane_skips = visited = 0
    lightweight_promotions = expensive_bypasses = priority_sync_promotions = 0
    scheduling_seconds = inventory_seconds = processing_seconds = 0.0
    adaptive = args.adaptive and args.lane in ("serialized", "publication", "issue", "core")
    dependency_rechecks = dependency_continuations = 0
    planned_passes, planned_seconds = args.drain_passes, 120
    scheduling_history = []
    publication_admissions = []
    publication_history = {}
    peak_workers = 0
    cpus = available_cpus() if adaptive else None
    def worker_count(jobs):
        nonlocal peak_workers
        workers = (publication_capacity(args.publication_workers, jobs, cpus) if adaptive
                   else min(args.publication_workers, max(1, jobs)))
        peak_workers = max(peak_workers, workers)
        return workers
    for pass_number in range(ADAPTIVE_MAX_PASSES if adaptive else args.drain_passes):
        if pass_number:
            # Never keep a warm executor working against a known superseded corpus. Check the current
            # main before admitting another pass. A new workflow/recovery will pick up the remainder.
            if (pass_number >= planned_passes or time.monotonic() - started >= planned_seconds
                    or git("rev-parse", "HEAD").strip() != git("rev-parse", fetch_main(args)).strip()):
                break
            heads = sweep_request_heads(args)
        changed = [(sha, branch) for sha, branch in heads if seen.get(branch) != sha or branch in deferred]
        if not changed:
            break
        changed.sort(key=lambda row: (row[1] != args.first, row[1]))
        if pass_number:
            ex.store.refresh()
        answered = answered_ids(ex)
        # Read each changed tip once; keep only unanswered rows from warm snapshots. This lets a
        # publication depend on an accepted submission on another branch without an early NOT_FOUND.
        active = {}
        scan_errors = set()
        inventory_started = time.monotonic()
        # The fetched commits and their trees are immutable. Overlap only tree reads, not
        # partial-clone blob retrieval or any state-changing operation. Bound the worker count.
        new_tips = sorted({sha for sha, _ in heads if sha not in cached_rows})
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as inventory_pool:
            tree_futures = {sha: inventory_pool.submit(request_entries, sha) for sha in new_tips}
        tree_reads += len(tree_futures)
        for sha, branch in heads:
            try:
                if sha not in cached_rows:
                    cached_rows[sha] = requests_at(sha, answered, tree_futures[sha].result())
                rows = [row for row in cached_rows[sha] if row[1].rsplit("/", 1)[1][:-5] not in answered]
                if rows:
                    active[branch] = rows
            except SystemExit as error:
                scan_errors.add(branch)
                skipped += 1
                print(f"{branch}: skipped: {error}", file=sys.stderr)
            except Exception as error:
                scan_errors.add(branch)
                failed += 1
                print(f"{branch}: request scan failed: {error}", file=sys.stderr)
        global_rows = sorted(row for rows in active.values() for row in rows)
        if args.lease_only:
            # Decide on the exact inventory that will be executed, not the
            # earlier workflow's hint. No heavy request or read prerequisite
            # may enter the sparse worker, even on a later warm pass.
            if scan_errors or any(not lease_only_request(raw) for _, _, raw in global_rows
                                  if lane_matches(remote.lane_of(raw), args.lane)):
                lease_setup_result(True)
                return 0
        if adaptive:
            count, oldest, unknown = scheduling_backlog(global_rows, args.lane, time.time())
            planned_passes, planned_seconds = adaptive_drain_budget(count, oldest, args.drain_passes)
            scheduling_history.append({"pass": pass_number + 1, "pendingIds": count,
                                       "oldestAgeSeconds": round(oldest, 2) if oldest is not None else None,
                                       "unknownAgeIds": unknown, "passLimit": planned_passes,
                                       "secondsLimit": planned_seconds})
        known_pending = {path.rsplit("/", 1)[1][:-5] for _, path, _ in global_rows}
        _, cycles = dependency_order(global_rows)
        inventory_seconds += time.monotonic() - inventory_started
        processing_started = time.monotonic()
        passes += 1
        before = sum(statuses.values())
        deferred = set()
        waiting_responses = {}
        def visit(worker, sha, branch, rows=None):
            local_statuses = collections.Counter()
            local_deferred = set()
            local_waiting = {}
            try:
                process_branch(worker, branch, sha, main_ref, args.lane, answered, local_statuses,
                               active[branch] if rows is None else rows, known_pending, cycles, local_deferred,
                               local_waiting)
                return local_statuses, local_deferred, local_waiting, 0, 0
            except SystemExit as error:
                print(f"{branch}: skipped: {error}", file=sys.stderr)
                return local_statuses, local_deferred, local_waiting, 1, 0
            except Exception as error:
                print(f"{branch}: not finished, retried by the next run: {type(error).__name__}: {error}", file=sys.stderr)
                return local_statuses, local_deferred, local_waiting, 0, 1

        def collect(outcome):
            nonlocal skipped, failed
            counts, waiting, missing, skip_count, fail_count = outcome
            statuses.update(counts)
            deferred.update(waiting)
            for rid, paths in missing.items():
                waiting_responses.setdefault(rid, set()).update(paths)
            skipped += skip_count
            failed += fail_count

        parallel, sequential = [], []
        for sha, branch in changed:
            seen[branch] = sha
            if branch in scan_errors:
                continue
            if branch not in active:
                inactive_skips += 1
                continue
            lane_rows = [raw for _, _, raw in active[branch] if lane_matches(remote.lane_of(raw), args.lane)]
            if not lane_rows:
                other_lane_skips += 1
                continue
            visited += 1
            if args.lane == "publication":
                pub_rows = lane_rows
                # General publication branches keep their internal ordering.
                # The narrow fenced queue-sync cohort is handled separately below.
                if args.publication_workers > 1 and independent_bulk_prepares(branch, active[branch], known_pending):
                    sequential.append((sha, branch))  # its own bounded cohort, below
                    continue
                if args.publication_workers > 1 and all(json.loads(raw).get("operation") == "publish.prepare"
                                                        for raw in pub_rows):
                    parallel.append((sha, branch))
                    continue
            sequential.append((sha, branch))
        def visit_sequential(sha, branch):
            rows = active[branch]
            if (args.lane == "publication" and args.publication_workers > 1
                    and (independent_queue_syncs(branch, rows, known_pending)
                         or independent_bulk_prepares(branch, rows, known_pending))):
                # Separate executors and private response-store refs; the
                # shared response ref arbitrates each atomic push via CAS.
                # No other publication branch visit overlaps this cohort.
                workers = worker_count(len(rows))
                kind = "bulk preparations" if branch.endswith("/flie-bulk-publication") else "fenced queue syncs"
                print(f"Parallel {kind}: {len(rows)} requests, "
                      f"{workers} workers", flush=True)
                with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
                    # Construct private executors inside the bounded worker pool, not for
                    # the entire backlog before any response has been persisted.
                    def sync_row(row):
                        return visit(executor(args), sha, branch, [row])
                    futures = [pool.submit(sync_row, row) for row in rows]
                    for future in futures:
                        collect(future.result())
                ex.store.refresh()
            else:
                collect(visit(ex, sha, branch))
        # Honor an explicit merge-queue wake-up before starting the prepare pool.
        # Adaptive recovery without a trigger also has to unblock the queue when
        # its wake-up was lost or coalesced. Never overtake an explicit agent
        # trigger, or promote a mixed, dependent or ambiguous queue cohort.
        queue_branch = remote.REQUEST_PREFIX + "flie-merge-queue"
        if args.lane == "publication" and (args.first == queue_branch or (adaptive and not args.first)):
            for item in sequential:
                sha, branch = item
                if branch == queue_branch and independent_queue_syncs(
                        branch, active[branch], known_pending, minimum=1):
                    sequential.remove(item)
                    priority_sync_promotions += len(active[branch])
                    visit_sequential(sha, branch)
                    break
        if parallel:
            # Each worker has its own response store and pinned publication worktree.
            # Atomic branch+response commits arbitrate overlapping submission sets.
            def prepare_branch(item):
                sha, branch = item
                return visit(executor(args), sha, branch)
            workers = worker_count(len(parallel))
            if adaptive:
                workloads = [scheduling.classify(
                    [row for row in active[branch] if remote.lane_of(row[2]) == "publication"],
                    request_dependencies) for _, branch in parallel]
                ids = [path.rsplit("/", 1)[1][:-5] for _, path, _ in global_rows]
                # Dependency and duplicate-ID ambiguity is an ordering barrier.
                reorder = len(ids) == len(set(ids)) and not any(
                    request_dependencies(raw) & known_pending for _, _, raw in global_rows)
                preferred = next((i for i, (_, branch) in enumerate(parallel) if branch == args.first), None)
                publication_admissions.append(scheduling.run_publications(
                    parallel, workloads, workers, prepare_branch, collect, reorder=reorder,
                    preferred=preferred, history=publication_history))
            else:
                with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
                    futures = [pool.submit(prepare_branch, item) for item in parallel]
                    for future in futures:
                        collect(future.result())
            ex.store.refresh()
        if args.lane == "serialized":
            scheduling_started = time.monotonic()
            sequential, promoted, bypassed = prioritize_independent_claims(
                ex, sequential, active, known_pending, global_rows)
            lightweight_promotions += promoted
            expensive_bypasses += bypassed
            scheduling_seconds += time.monotonic() - scheduling_started
        for sha, branch in sequential:
            visit_sequential(sha, branch)
        processing_seconds += time.monotonic() - processing_started
        # No retry loop on failure. A pass with no local responses may still
        # have made progress in another lane: check only actual deferred
        # dependencies, once, and only if a further pass can be admitted.
        if failed or skipped:
            break
        if sum(statuses.values()) == before:
            if (not waiting_responses or pass_number + 1 >= planned_passes
                    or time.monotonic() - started >= planned_seconds):
                break
            dependency_rechecks += 1
            if not newly_ready_dependencies(ex, waiting_responses):
                break
            dependency_continuations += 1
    diagnostics = {"requestTreeReads": tree_reads, "inactiveBranchSkips": inactive_skips,
                   "otherLaneBranchSkips": other_lane_skips, "branchVisits": visited,
                   "lightweightClaimPromotions": lightweight_promotions,
                   "priorityQueueSyncPromotions": priority_sync_promotions,
                   "expensiveBranchBypasses": expensive_bypasses,
                   "claimSchedulingSeconds": round(scheduling_seconds, 2),
                   "inventorySeconds": round(inventory_seconds, 2),
                   "processingSeconds": round(processing_seconds, 2),
                   "dependencyReadinessRechecks": dependency_rechecks,
                   "dependencyReadyContinuations": dependency_continuations}
    if adaptive:
        diagnostics.update({"adaptiveScheduling": True, "availableCpus": cpus,
                            "peakPublicationWorkers": peak_workers,
                            "backlogAdmission": scheduling_history,
                            "publicationAdmission": publication_admissions})
    print("Factory sweep diagnostics: " + json.dumps(diagnostics, sort_keys=True))
    if args.lane in ("read-only", "publication", "issue"):
        print(f"{len(heads)} request branch(es) swept in the {args.lane} lane")
        step_summary("Factory sweep", {"lane": args.lane, "branches": len(seen), "passes": passes, "skippedBranches": skipped,
                                      **diagnostics, "failedBranches": failed, "responsesWritten": sum(statuses.values()),
                                      "responseStatuses": dict(statuses), "seconds": round(time.monotonic() - started, 2)})
        return 1 if failed else 0
    # A long sweep may have seen additional leases expire since its start.
    reap_leases()
    if args.lease_only and not failed and not skipped:
        lease_setup_result(False)
    print(f"{len(heads)} request branch(es) swept; {expired} expired lease(s) requeued")
    step_summary("Factory sweep", {"lane": args.lane, "branches": len(seen), "passes": passes, "skippedBranches": skipped,
                                  **diagnostics, "failures": failed, "responsesWritten": sum(statuses.values()),
                                  "responseStatuses": dict(statuses), "expiredLeases": expired,
                                  "seconds": round(time.monotonic() - started, 2)})
    return 1 if failed else 0


# Verified pre-#873 definitions used by runs 50498396867, 50514633779,
# 50515708129 and 50516118036. The empty output of a skipped lease_fast
# step could suppress full execution despite a positive preflight.
LEGACY_SETUP_GATE_BLOBS = frozenset({
    "26be47c5f2a48148e445197ee38f6a0d54cf220c",
    "667482d8c53e0b047d12a64478598151786eadea",
})


def legacy_setup_gate():
    """Detect the pushed workflow, not the trusted main checkout.

    A legacy job needs an explicit lease probe result to reach full setup.
    Reading the pinned workflow is advisory only; no request code is executed
    and the sparse sweep still refuses every non-lease operation.
    """
    if (os.environ.get("GITHUB_EVENT_NAME") != "push"
            or os.environ.get("GITHUB_WORKFLOW") != "Legal factory requests"):
        return False
    sha = os.environ.get("GITHUB_WORKFLOW_SHA") or os.environ.get("GITHUB_SHA", "")
    if not re.fullmatch(r"[a-f0-9]{40}", sha):
        return False
    path = ".github/workflows/legal-factory-requests.yml"
    obj = f"{sha}:{path}"
    blob = git("rev-parse", "--verify", obj, check=False).strip()
    if blob in LEGACY_SETUP_GATE_BLOBS:
        return True
    if not re.fullmatch(r"[a-f0-9]{40}", blob):
        return False
    # Other historical definitions may differ in unrelated jobs. Do not fetch
    # their blob when the current trusted definition is identical.
    if blob == git("rev-parse", "--verify", f"HEAD:{path}", check=False).strip():
        return False
    size = git("cat-file", "-s", obj, check=False).strip()
    if not size.isdigit() or int(size) > 100_000:
        return False
    definition = git("show", obj, check=False)
    return ("        id: lease_fast\n" in definition
            and "        id: full_setup\n" not in definition
            and "steps.lease_fast.outputs.full_setup_required != '0'" in definition
            and "steps.pending.outputs.lease_candidate == '1'" in definition
            and "--lane serialized sweep --adaptive --lease-only" in definition)


LEASE_PREFLIGHT_LOOKAHEAD = 8


def lease_preflight_hint(rows, limit=LEASE_PREFLIGHT_LOOKAHEAD):
    """Bound the extra lookahead when the first pending request is lease-only.

    One known heavy request is sufficient to bypass the redundant sparse
    sweep. An entirely lease-only prefix is merely a hint: the sparse worker
    must still independently validate the complete current inventory.
    """
    inspected = 0
    for raw in itertools.islice(rows, limit):
        inspected += 1
        if not lease_only_request(raw):
            return True, False, inspected
    return bool(inspected), bool(inspected), inspected


def source_only_read(raw):
    """Only handlers whose complete inputs are the source archive and index.

    A restricted setup never authorizes an operation or weakens evidence
    checks. Mixed, malformed or dependent requests keep full setup.
    """
    try:
        body = json.loads(raw) if len(raw) <= remote.MAX_REQUEST_BYTES else None
        return (isinstance(body, dict)
                and body.get("operation") in ("source.passages", "source.search")
                and isinstance(body.get("parameters"), dict)
                and not request_dependencies(raw))
    except (ValueError, TypeError, AttributeError):
        return False


def cmd_pending(args):
    """Print the number of unanswered requests of a lane over every request branch (or one), from tree reads and
    the new requests' blobs only; write pending=<n> and both lane counts to $GITHUB_OUTPUT when it is set.
    A push router can classify its branch in one scan, before either execution lane is queued."""
    if args.shallow_route and (not args.branch or args.any or args.capabilities or args.lane != "all"):
        raise SystemExit("--shallow-route requires exact all-lane counts on one branch in an isolated router")
    if args.capabilities and (not args.branch or args.any):
        raise SystemExit("--capabilities requires --branch and exact counts")
    if args.lease_candidate and (not args.any or args.lane != "serialized"):
        raise SystemExit("--lease-candidate requires --any and the serialized lane")
    # Classification uses request and response refs only. The actual executor
    # independently fetches main and checks branch cleanliness before execution.
    store = Store(ROOT, args.remote, remote.RESPONSE_BRANCH, shallow_read_only=args.shallow_route)
    answered = {name[:-5] for name in store.names("responses") if name.endswith(".json")}
    heads = (sweep_request_heads(args) if not args.branch and args.lane == "read-only"
             else selected_heads(args))
    if args.any:
        # A workflow gate only needs existence, not exact counts. A negative result still
        # requires scanning every head; the writer independently rechecks a fresh snapshot.
        heads.sort(key=lambda row: (row[1] != args.first, row[1]))
        rows = (raw for sha, _ in heads for _, _, raw in request_rows(sha, answered)
                if lane_matches(remote.lane_of(raw), args.lane))
        if args.lease_candidate:
            present, candidate, inspected = lease_preflight_hint(rows)
            pending = int(present)
            print("Lease preflight hint: " + json.dumps(
                {"inspected": inspected, "leaseCandidate": candidate,
                 "knownFullSetup": present and not candidate}, sort_keys=True), flush=True)
        else:
            pending = int(next(rows, None) is not None)
        print(f"Unanswered {args.lane} work present: {bool(pending)}")
        if os.environ.get("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
                out.write(f"pending={pending}\n")
                if args.lease_candidate:
                    if pending and not candidate and legacy_setup_gate():
                        # Force the existing exact-inventory sparse probe to
                        # emit full_setup_required=1 for heavy work. Modern
                        # workflows keep their normal no-extra-probe path.
                        print("Legacy workflow setup gate: requesting explicit lease probe", flush=True)
                        candidate = True
                    out.write(f"lease_candidate={int(candidate)}\n")
        return 0
    counts = {"read-only": 0, "serialized": 0, "publication": 0, "issue": 0}
    read_only_needs_evidence = False
    read_only_source_only = True
    for sha, _ in heads:
        # Exact routing needs counts, not createdAt order. Batch only size metadata;
        # the existence gate above deliberately retains lazy single-blob reads.
        for _, _, raw in request_rows(sha, answered, batch_sizes=True):
            lane = remote.lane_of(raw)
            counts[lane] += 1
            if lane == "read-only":
                if not remote.lightweight_read_only(raw):
                    read_only_needs_evidence = True
                if not source_only_read(raw):
                    read_only_source_only = False
    pending = (sum(counts.values()) if args.lane == "all" else
               counts["read-only"] + counts["serialized"] + counts["issue"] if args.lane == "core" else counts[args.lane])
    print(f"{pending} unanswered {args.lane} request(s) on {len(heads)} branch(es)")
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
            out.write(f"pending={pending}\nread_only={counts['read-only']}\nserialized={counts['serialized']}\n"
                      f"publication={counts['publication']}\n")
            if remote.dedicated_issue_lane():
                out.write(f"issue={counts['issue']}\n")
            if args.capabilities:
                out.write(f"read_only_needs_evidence={int(read_only_needs_evidence)}\n"
                          f"read_only_source_only={int(bool(counts['read-only']) and read_only_source_only)}\n"
                          f"request_commit={heads[0][0] if heads else ''}\n")
    return 0


def timestamp(value):
    """Parse an agent/executor timestamp without assuming a timezone for malformed input."""
    if not isinstance(value, str):
        return None
    try:
        dt = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
        return dt.timestamp() if dt.tzinfo is not None else None
    except (ValueError, OverflowError, OSError):
        return None


def percentiles(values):
    """Nearest-rank quantiles; None rather than a fictitious zero for an empty sample."""
    if not values:
        return {"samples": 0, "min": None, "mean": None, "p50": None, "p90": None, "p95": None, "p99": None, "max": None}
    values = sorted(values)
    return {"samples": len(values), "min": round(values[0], 2), "mean": round(sum(values) / len(values), 2),
            "p50": round(values[(len(values) * 50 + 99) // 100 - 1], 2),
            "p90": round(values[(len(values) * 90 + 99) // 100 - 1], 2),
            "p95": round(values[(len(values) * 95 + 99) // 100 - 1], 2),
            "p99": round(values[(len(values) * 99 + 99) // 100 - 1], 2), "max": round(values[-1], 2)}


def response_windows(log, answered, now, hours, statuses):
    """Partition durable response IDs into adjacent (start, end] UTC windows.

    Repeated response observations within the scan belong to their earliest observed commit;
    Git commit time is not an independent legal outcome or proof of agent execution time.
    """
    boundary = now - hours * 3600
    start = boundary - hours * 3600
    observed = {}
    duplicates = 0
    for line in log.splitlines():
        published, sep, subject = line.partition("\t")
        words = subject.split()
        if not (sep and published.isdigit() and start < int(published) <= now and len(words) == 3
                and words[0] == "respond" and words[1] in answered and words[2] in statuses):
            continue
        candidate = (int(published), words[2])
        if words[1] in observed:
            duplicates += 1
            observed[words[1]] = min(observed[words[1]], candidate)
        else:
            observed[words[1]] = candidate
    current = {key: value for key, value in observed.items() if value[0] > boundary}
    previous = {key: value for key, value in observed.items() if value[0] <= boundary}
    return current, previous, duplicates


def prefetch_report_sample(store, sample):
    """Hydrate only sampled receipts and their tree-bound request blobs.

    The report still reads and verifies the exact original bytes, including
    request size and SHA-256. A batch transport failure falls back to the
    existing individual reads so historical missing-data diagnostics retain
    their meaning. Do not retain all decoded response payloads in memory.
    """
    try:
        store.prefetch_paths([remote.response_path(rid) for rid, _ in sample],
                             purpose="executor-report-responses")
    except claims.LedgerError:
        pass
    identities = set()
    for request_id, (_, status) in sample:
        try:
            response = json.loads(store.read(remote.response_path(request_id)) or b"null")
            if response["requestId"] != request_id or response["status"] != status:
                continue
            commit = response["execution"].get("requestCommit")
            if not isinstance(commit, str) or not re.fullmatch(r"[a-f0-9]{40}", commit):
                continue
            path = f"{remote.REQUEST_DIR}/{request_id}.json"
            # ls-tree resolves the immutable identity without lazily reading
            # blob contents or sizes. Missing historical commits/paths remain
            # unavailable in the original sampling pass below.
            entries = git("--literal-pathspecs", "ls-tree", "-z", commit,
                          "--", path, check=False)
            for entry in entries.split("\0"):
                metadata, sep, name = entry.partition("\t")
                fields = metadata.split()
                if (sep and name == path and len(fields) == 3 and fields[1] == "blob"
                        and re.fullmatch(r"[a-f0-9]{40}", fields[2])):
                    identities.add(fields[2])
        except (ValueError, TypeError, KeyError, AttributeError):
            continue
    try:
        store.prefetch_blobs(identities, purpose="executor-report-requests")
    except claims.LedgerError:
        pass


def sample_response_window(args, store, responses, combined_context=None):
    """Apply identical bounded sampling to each response publication cohort."""
    durations, delays, queue_delays = [], [], []
    timelines = []

    def utc(epoch):
        return datetime.datetime.fromtimestamp(epoch, datetime.timezone.utc).isoformat()

    def safe_run_field(value):
        return str(value) if re.fullmatch(r"[0-9]{1,20}", str(value)) else None
    by_operation = collections.defaultdict(list)
    queue_by_operation = collections.defaultdict(list)
    persistence_by_operation = collections.defaultdict(list)
    operation_statuses = collections.defaultdict(collections.Counter)
    verified_outcomes = {}
    context = context_telemetry.ContextTelemetry()
    run_intervals = collections.defaultdict(list)
    resource_values = collections.defaultdict(lambda: collections.defaultdict(list))
    resource_observed = 0
    unavailable = 0
    mismatches = 0
    sample = sorted(responses.items(), key=lambda row: (-row[1][0], row[0]))[:args.sample_limit]
    prefetch_report_sample(store, sample)
    for request_id, (published, status) in sample:
        try:
            response = json.loads(store.read(remote.response_path(request_id)) or b"null")
            if response["requestId"] != request_id or response["status"] != status:
                mismatches += 1
                continue
            operation = response.get("operation")
            operation = operation if isinstance(operation, str) and operation in remote.OPERATIONS else "unknown"
            operation_statuses[operation][status] += 1
            execution = response["execution"]
            started, completed = timestamp(execution["startedAt"]), timestamp(execution["completedAt"])
            if started is not None and completed is not None and started <= completed:
                durations.append(completed - started)
                by_operation[operation].append(completed - started)
                run_id, attempt = execution.get("runId"), execution.get("runAttempt")
                if isinstance(run_id, str) and run_id.isdigit() and isinstance(attempt, str) and attempt.isdigit():
                    run_intervals[(run_id, attempt)].append((started, completed))
            commit = execution.get("requestCommit")
            if not isinstance(commit, str) or not re.fullmatch(r"[a-f0-9]{40}", commit):
                unavailable += 1
                continue
            obj = f"{commit}:{remote.REQUEST_DIR}/{request_id}.json"
            size = git("cat-file", "-s", obj, check=False).strip()
            if not size.isdigit() or int(size) > remote.MAX_REQUEST_BYTES:
                unavailable += 1
                continue
            done = subprocess.run(["git", "cat-file", "blob", obj], cwd=ROOT, capture_output=True, env=git_env())
            if done.returncode:
                unavailable += 1
                continue
            if remote.sha256(done.stdout) != response["requestSha256"]:
                mismatches += 1
                continue
            # Only digest-bound successful hosted reports may contribute legal snapshot counts.
            result = response.get("result")
            if status == "OK" and isinstance(result, dict) and operation not in verified_outcomes:
                if operation == "quality.report" and result.get("evidenceValidationPerformed") is True:
                    fields = ("currentlyUsableTemporalAttestations", "restoredTemporalAssessments",
                              "verifiedHistoryReconciliations", "justifiedHistoryDifferences")
                    values = result.get("summary", {})
                    if isinstance(values, dict):
                        verified_outcomes[operation] = {"requestId": request_id, "baseCommit": result.get("baseCommit"),
                            "responsePublishedAtEpoch": published, "counts": {k: values.get(k) for k in fields}}
                elif operation == "repair.report":
                    values = result.get("counts", {})
                    if isinstance(values, dict):
                        verified_outcomes[operation] = {"requestId": request_id, "baseCommit": result.get("baseCommit"),
                            "responsePublishedAtEpoch": published, "counts": {k: values.get(k) for k in
                            ("authenticatedCurrentRepairRecords", "authenticatedNotFreshnessChecked", "affectedCurrentAssessments")}}
            request = json.loads(done.stdout)
            # Resource observations require the same immutable request binding.
            measurements = resource_telemetry.observed_metrics(execution.get("resourceUsage"))
            if measurements:
                resource_observed += 1
                for metric, value in measurements.items():
                    # Milliseconds preserve short CPU samples with the report's
                    # existing two-decimal quantile rounding; RSS stays in bytes.
                    resource_values[operation][metric].append(
                        value / 1_000_000 if metric.endswith("Nanoseconds") else value)
            context.observe(request, response, published)
            if combined_context is not None:
                combined_context.observe(request, response, published)
            created = timestamp(request.get("createdAt"))
            if created is None or started is None or not created <= started <= published:
                unavailable += 1
                continue
            delays.append(published - created)
            queue_delays.append(started - created)
            queue_by_operation[operation].append(started - created)
            complete = completed is not None and started <= completed <= published
            if complete:
                persistence_by_operation[operation].append(published - completed)
            executor_commit = execution.get("executorCommit")
            timelines.append({
                "requestId": request_id, "operation": operation, "status": status,
                "requestCommit": commit,
                "executorCommit": executor_commit if isinstance(executor_commit, str)
                and re.fullmatch(r"[a-f0-9]{40}", executor_commit) else None,
                "runId": safe_run_field(execution.get("runId")),
                "runAttempt": safe_run_field(execution.get("runAttempt")),
                "createdAt": utc(created), "startedAt": utc(started),
                "completedAt": utc(completed) if complete else None,
                "publishedAt": utc(published),
                "queueSeconds": round(started - created, 2),
                "executionSeconds": round(completed - started, 2) if complete else None,
                "persistenceSeconds": round(published - completed, 2) if complete else None,
            })
        except (ValueError, TypeError, KeyError, AttributeError):
            unavailable += 1
    timelines.sort(key=lambda row: (-row["queueSeconds"], row["requestId"]))
    return {"latencySampleLimit": args.sample_limit, "latencySampleSize": len(sample),
            "latencyUnavailable": unavailable, "sampleBindingMismatches": mismatches,
            "executionSeconds": percentiles(durations), "responseSeconds": percentiles(delays),
            "queueDelaySeconds": percentiles(queue_delays),
            "executionSecondsByOperation": {op: percentiles(times) for op, times in sorted(by_operation.items())},
            "queueDelaySecondsByOperation": {op: percentiles(times) for op, times in sorted(queue_by_operation.items())},
            "responsePersistenceDelaySecondsByOperation": {op: percentiles(times) for op, times in sorted(persistence_by_operation.items())},
            "sampleResponseStatusesByOperation": {op: dict(sorted(counts.items())) for op, counts in sorted(operation_statuses.items())},
            "claimConflictResponsesInSample": operation_statuses.get("claims.claim", {}).get("CONFLICT", 0),
            "claimConflictInterpretation": "Semantic claim refusals; not CAS retries or measured contention time.",
            "processResourceObservations": {
                "scope": resource_telemetry.SCOPE,
                "sampledResponses": len(sample),
                "responsesWithMeasurements": resource_observed,
                "responsesWithoutMeasurements": len(sample) - resource_observed,
                "measurement": resource_telemetry.MEASUREMENT,
                "aggregation": "DISTRIBUTIONS_ONLY; overlapping process/child windows and lifetime peaks are not additive",
                "byOperation": {op: {
                    metric.replace("Nanoseconds", "Milliseconds"): percentiles(values)
                    for metric, values in sorted(metrics.items())}
                    for op, metrics in sorted(resource_values.items())},
            },
            "workerOccupancyProxy": {"sampledExecutionSeconds": round(sum(sum(b - a for a, b in spans)
                for spans in run_intervals.values()), 2), "distinctRunAttempts": len(run_intervals),
                "measurement": "SUM_OF_SAMPLED_HANDLER_WALL_SECONDS_NOT_CPU_OR_RUNNER_UTILIZATION"},
            "legalOutcomeSnapshots": verified_outcomes,
            "legislativeContextTelemetry": context.report(),
            "queueDelayTail": timelines[:20],
            "claimQueueDelayTail": [row for row in timelines if row["operation"] == "claims.claim"][:20],
            "queueDelayTailBasis": "digest-bound agent createdAt to executor start; correlate runId and requestCommit with Actions; not isolated runner wait"}


def health_report(args, now=None):
    """Non-atomic read-only snapshot of current durable IDs and recent response commits.
    Do not execute requests, mutate the ledger, or read every historical response blob.
    Request age uses agent-supplied createdAt; report invalid clocks and digest mismatches explicitly."""
    if now is None:
        now = time.time()
    heads = request_heads(args)
    store = Store(ROOT, args.remote, remote.RESPONSE_BRANCH)
    answered = {name[:-5] for name in store.names("responses")
                if remote.REQUEST_FILE.fullmatch(f"{remote.REQUEST_DIR}/{name}")}
    occurrences = collections.Counter()
    unanswered = {}
    unknown_age = 0
    for sha, branch in heads:
        entries = request_entries(sha)
        for path, _ in entries:
            occurrences[path.rsplit("/", 1)[1][:-5]] += 1
        for created, path, raw in requests_at(sha, answered, entries):
            request_id = path.rsplit("/", 1)[1][:-5]
            if request_id in unanswered:
                continue
            at = timestamp(created)
            age = round(now - at, 2) if at is not None and at <= now else None
            if age is None:
                unknown_age += 1
            unanswered[request_id] = {"requestId": request_id, "branch": branch,
                                      "lane": remote.lane_of(raw), "ageSeconds": age}
    counts = collections.Counter(row["lane"] for row in unanswered.values())
    aged = sorted((row for row in unanswered.values() if row["ageSeconds"] is not None),
                  key=lambda row: (-row["ageSeconds"], row["requestId"]))
    # The response branch is append-only. Every executor response commit has the subject
    # "respond <requestId> <status>". Count unique response IDs in the window from git metadata.
    since = now - args.hours * 3600
    previous_start = since - args.hours * 3600
    statuses = {"OK", "INVALID", "NOT_FOUND", "CONFLICT", "STALE", "FAILED", "ERROR"}
    log = git("log", f"--since-as-filter=@{int(previous_start)}", "--format=%ct%x09%s", store.tip) if store.tip else ""
    responses, previous, duplicate_observations = response_windows(log, answered, now, args.hours, statuses)
    previous_outcomes = collections.Counter(status for _, status in previous.values())
    outcomes = collections.Counter(status for _, status in responses.values())
    combined_context = context_telemetry.ContextTelemetry()
    current_sample = sample_response_window(args, store, responses, combined_context)
    previous_sample = sample_response_window(args, store, previous, combined_context)
    # One independent read of the authoritative ledger; never renew or expire
    # claims from the health reporter. Reporting remains useful if unavailable.
    try:
        ledger_commit, ledger_data = claims.GitBackend(ROOT, args.remote, remote.CLAIMS_BRANCH).fetch()
        live_context = context_telemetry.live_review_claims(ledger_data, now)
        live_context.update(ledgerCommit=ledger_commit, available=True)
    except (claims.LedgerError, ValueError, TypeError, KeyError, OSError):
        live_context = {"available": False, "reason": "LEDGER_SNAPSHOT_UNAVAILABLE",
                        "currentlyStoppedAgents": None}

    def utc(epoch):
        return datetime.datetime.fromtimestamp(epoch, datetime.timezone.utc).isoformat()

    return {"snapshotAt": utc(now), "reportingSchemaVersion": "1.7.0",
            "liveLegislativeContextExposure": live_context,
            "window": {"startExclusive": utc(since), "endInclusive": utc(now)},
            "previousWindow": {"startExclusive": utc(previous_start), "endInclusive": utc(since),
                               "recentResponses": len(previous) if store.tip else None,
                               "responsesPerHour": round(len(previous) / args.hours, 2) if store.tip else None,
                               "responseStatuses": {status: previous_outcomes[status] for status in sorted(statuses)}
                               if store.tip else None,
                               **previous_sample},
            "legislativeContextAcrossBothSampledWindows": combined_context.report(),
            "responseCountDelta": len(responses) - len(previous) if store.tip else None,
            "duplicateResponseObservationsInWindows": duplicate_observations,
            "provenance": {"responseCommit": store.tip, "requestBranchCount": len(heads),
                           "repositoryCommit": git("rev-parse", "HEAD").strip(),
                           "timestampSource": "response Git committer timestamp", "nonAtomicSnapshot": True,
                           "latencyTimestampSource": "executor timestamps and digest-bound agent createdAt",
                           "coverage": "retained durable response history; request latency uses equally bounded most-recent samples from each publication window"},
            "verifiedMaterialFindingClosure": {"count": None, "perHour": None,
                                               "reason": "NOT_MEASURED_BY_EXECUTOR_REPORT"},
            "windowHours": args.hours, "requestBranches": len(heads), "currentRequestIds": len(occurrences),
            "currentAnsweredIds": len(set(occurrences) & answered), "currentUnansweredIds": len(unanswered),
            "duplicateRequestIds": sorted(key for key, count in occurrences.items() if count > 1),
            "unansweredByLane": {lane: counts[lane] for lane in ("read-only", "serialized", "publication", "issue")
                                 if lane != "issue" or remote.dedicated_issue_lane()},
            "unansweredAgeSeconds": percentiles([row["ageSeconds"] for row in aged]),
            "unansweredUnknownAge": unknown_age,
            "unansweredOver15Minutes": sum(row["ageSeconds"] >= 900 for row in aged),
            "oldestUnanswered": aged[:20], "recentResponses": len(responses),
            "responsesPerHour": round(len(responses) / args.hours, 2),
            "responsesPerMinute": round(len(responses) / (args.hours * 60), 3),
            "responseStatuses": {status: outcomes[status] for status in sorted(statuses)},
            "executorErrorRate": round(outcomes["ERROR"] / len(responses), 6) if responses else None,
            "nonOkResponseRate": round((len(responses) - outcomes["OK"]) / len(responses), 6) if responses else None,
            "runnerSchedulingDelaySeconds": None,
            "actualResourceUtilization": None,
            "recoverySuccess": None,
            "unavailableMetricReason": "No whole-runner/job resource or recovery-attempt identity in durable response records; scoped process observations are reported separately.",
            **current_sample}


def cmd_report(args):
    if not 1 <= args.hours <= 168 or not 1 <= args.sample_limit <= 200:
        raise SystemExit("report --hours must be 1..168 and --sample-limit 1..200")
    report = health_report(args)
    print(json.dumps(report, indent=2, sort_keys=True))
    step_summary("Factory request health (read-only)", report)
    return 0


def persist_bulk_request(remote_name, branch, parent, request_id, raw, message_prefix="Bulk publication request"):
    return persist_bulk_requests(remote_name, branch, parent, [(request_id, raw)], message_prefix)


def persist_bulk_requests(remote_name, branch, parent, requests, message_prefix="Bulk publication request"):
    """Add every request file in one commit on top of parent and push it without force.

    Append-only: each request is its own new file, an existing path is refused, and a moved
    branch rejects the non-fast-forward push, so nothing on the branch is ever replaced.
    """
    if not requests or len({rid for rid, _ in requests}) != len(requests):
        raise ValueError("bulk requests must be a non-empty list of distinct request IDs")
    # Private index, no execution of code on the request branch, no force push.
    with tempfile.TemporaryDirectory() as tmp:
        env = git_env({"GIT_INDEX_FILE": str(pathlib.Path(tmp) / "index")})
        def plumbing(*command, data=None):
            return subprocess.run(["git", *command], cwd=ROOT, input=data, env=env,
                                  capture_output=True, check=True).stdout.decode().strip()
        plumbing("read-tree", parent)
        for request_id, raw in requests:
            path = f"{remote.REQUEST_DIR}/{request_id}.json"
            if plumbing("ls-files", "--", path):
                raise ValueError(f"{path} already exists on the bulk request branch")
            blob = plumbing("hash-object", "-w", "--stdin", data=raw)
            plumbing("update-index", "--add", "--cacheinfo", f"100644,{blob},{path}")
        tree = plumbing("write-tree")
        message = f"{message_prefix} {requests[0][0]}" if len(requests) == 1 else (
            f"{message_prefix}s ({len(requests)})\n\n" + "\n".join(rid for rid, _ in requests))
        commit = plumbing("commit-tree", tree, "-p", parent, "-m", message)
        plumbing("push", remote_name, f"{commit}:refs/heads/{branch}")
    return commit


def request_bulk_continuation(plan):
    """Ask the workflow for one more bulk run while eligible reviews remain.

    Only called after progress: an admitted batch, an unanswered request that this run's sweep answers, or a new main.
    The follow-up plans again from scratch, so a chain ends as soon as nothing more can be admitted.
    """
    # A residual plan that would itself trigger (the run stopped at its batch limit) is admissible work too.
    ready = plan.get("trigger") in {"TARGET_REACHED", "SUBMISSION_LIMIT", "AGE_LIMIT", "SPLIT_RETRY"} and bool(
        plan.get("submissionRequestIds"))
    if (ready or plan.get("deferredSubmissions") or plan.get("overlappingSubmissions")) and os.environ.get(
            "GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
            out.write("bulk_more=1\n")


BULK_REPLAN_ATTEMPTS = 2
# The planner step has a five-minute limit and one staged inventory takes about two minutes: start another
# attempt only while one more of the same length still fits.
BULK_PLAN_BUDGET_SECONDS = 270


def load_publication_health():
    spec = importlib.util.spec_from_file_location(
        "publication_health", ROOT / "scripts/legal-factory-publication-health.py")
    health = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(health)
    return health


def planner_code_changed(main_ref):
    """Whether main changed the Factory code that this checkout runs (scripts/ or the workflows)."""
    done = subprocess.run(["git", "diff", "--quiet", "HEAD", main_ref, "--", "scripts", ".github"],
                          cwd=ROOT, env=git_env(), capture_output=True)
    return done.returncode != 0


def cmd_bulk_plan(args):
    """Persist up to health.BULK_MAX_BATCHES_PER_RUN ordinary publish.prepare requests before the publication sweep.

    The workflow owns the publication concurrency group. The request branch is
    append-only; pending requests are recovered before further admission. All
    batches of a run are planned from one snapshot of main and written in one
    commit; a run superseded while planning plans again on the new snapshot.
    """
    if args.lane != "publication":
        raise SystemExit("bulk-plan requires the publication lane")
    health = load_publication_health()
    branch = remote.REQUEST_PREFIX + health.BULK_SESSION
    main_ref = fetch_main(args)
    main = git("rev-parse", main_ref).strip()
    if main != git("rev-parse", "HEAD").strip():
        step_summary("Bulk publication admission", {"trigger": "MAIN_ADVANCED"})
        request_bulk_continuation({"deferredSubmissions": ["not planned"]})
        return 0
    ex = executor(args)
    settings = health.bulk_publication_settings()
    started = time.monotonic()
    attempts = 0
    while True:
        attempt_started = time.monotonic()
        attempts += 1
        ex.store.refresh()
        tip = fetch_request_tip(args, branch)
        if tip:
            if branch_problem(tip, main_ref):
                raise claims.LedgerError("bulk request branch is not clean")
            answered = answered_ids(ex)
            if any(path.rsplit("/", 1)[1][:-5] not in answered
                   for path, _ in request_entries(tip)):
                step_summary("Bulk publication admission", {"trigger": "UNANSWERED_BULK_REQUEST"})
                request_bulk_continuation({"deferredSubmissions": ["not planned"]})
                return 0
        markerless = sorted(health.valid_ids(ex.store.names("submissions"))
                            - health.valid_ids(ex.store.names("publications")))
        if not markerless or len(markerless) > 500:
            step_summary("Bulk publication admission", {"trigger": "EMPTY" if not markerless else "INVENTORY_LIMIT",
                                                         "markerlessSubmissions": len(markerless)})
            return 0
        receipt_paths = {remote.response_path(rid) for rid in markerless}
        ids = set(markerless)
        health.prefetch_blobs(ex.store, (sha for path, sha in ex.store.blobs("responses").items()
                                         if path in receipt_paths))
        health.prefetch_blobs(ex.store, (sha for path, sha in ex.store.blobs("submissions").items()
                                         if path.split("/")[1] in ids))
        # Digest checks bind to this exact main commit; each attempt re-reads it.
        report = health.staged_report(ex.store, ROOT, args.remote, main, markerless)
        report["sampleComplete"] = report["classified"] == len(markerless)
        plans, residual = health.review_publication_plans(report, ex.now(), **settings)
        residual["markerlessSubmissions"] = len(markerless)
        for plan in plans:
            print("Bulk publication plan: " + json.dumps(plan, sort_keys=True), flush=True)
        if not plans:
            print("Bulk publication plan: " + json.dumps(residual, sort_keys=True), flush=True)
            step_summary("Bulk publication admission", residual)
            return 0
        # Something moved while this run planned. Plan again on the new snapshot: on a busy main the reviews
        # would otherwise wait for the next wake-up although complete batches were ready.
        current = remote.remote_branch_tip(ex, args.main)
        superseded = current != main
        if not superseded:
            ex.store.refresh()
            superseded = (any(ex.store.exists(f"publications/{rid}")
                              for plan in plans for rid in plan["submissionRequestIds"])
                          or fetch_request_tip(args, branch) != tip)
        if not superseded:
            break
        elapsed = time.monotonic() - started
        if (attempts > BULK_REPLAN_ATTEMPTS
                or elapsed + (time.monotonic() - attempt_started) > BULK_PLAN_BUDGET_SECONDS):
            step_summary("Bulk publication admission", {"trigger": "SUPERSEDED_WHILE_PLANNING",
                                                         "attempts": attempts})
            request_bulk_continuation({"deferredSubmissions": ["not planned"]})
            return 0
        main_ref = fetch_main(args)
        if current != main and planner_code_changed(main_ref):
            # This run's checked-out planner must not judge a main whose Factory code differs from it;
            # a fresh run with the new code plans instead.
            step_summary("Bulk publication admission", {"trigger": "MAIN_ADVANCED", "attempts": attempts})
            request_bulk_continuation({"deferredSubmissions": ["not planned"]})
            return 0
        print(f"Bulk publication plan superseded while planning; planning again ({attempts})", flush=True)
        main = git("rev-parse", main_ref).strip()
    requests = []
    for plan in plans:
        request_id = f"fr-{uuid.uuid4()}"
        request = {"schemaVersion": remote.SCHEMA_VERSION, "requestId": request_id,
                   "sessionId": health.BULK_SESSION, "operation": "publish.prepare",
                   "parameters": {"submissionRequestIds": plan["submissionRequestIds"],
                                  "title": f"Legal factory: bulk review ({plan['propositionCount']} propositions)"},
                   "baseCommit": main, "createdAt": remote.stamp(ex.now())}
        raw = remote.pretty(request)
        remote.validate_request(raw, request_id + ".json", health.BULK_SESSION)
        requests.append((request_id, raw))
        plan.update(requestId=request_id, durableRequest=True)
    commit = persist_bulk_requests(args.remote, branch, tip or main, requests)
    for plan in plans:
        plan["requestCommit"] = commit
    step_summary("Bulk publication admission", {
        "trigger": plans[0]["trigger"], "batches": plans, "requestCommit": commit, "durableRequest": True,
        "planningAttempts": attempts, "remaining": residual})
    request_bulk_continuation(residual)
    return 0



def cmd_pool_refill(args):
    """Durably execute bounded seed and refill phases on trusted main."""
    if args.lane != "read-only":
        raise SystemExit("pool-refill requires the read-only lane")
    main_ref = fetch_main(args)
    main = git("rev-parse", main_ref).strip()
    if main != git("rev-parse", "HEAD").strip():
        step_summary("Prepared review pool", {"trigger": "MAIN_ADVANCED"})
        return 0
    ex = executor(args)
    ex.store.refresh()
    branch = remote.REQUEST_PREFIX + remote.PREPARED_POOL_SESSION
    tip = fetch_request_tip(args, branch)
    if tip:
        if branch_problem(tip, main_ref):
            raise claims.LedgerError("prepared pool request branch is not clean")
        answered = answered_ids(ex)
        if any(path.rsplit("/", 1)[1][:-5] not in answered for path, _ in request_entries(tip)):
            process_branch(ex, branch, tip, main_ref, "read-only")
            step_summary("Prepared review pool", {"trigger": "RECOVERED_PENDING_REFILL"})
            return 0
    if remote.remote_branch_tip(ex, args.main) != main or fetch_request_tip(args, branch) != tip:
        return 0
    data = ex.ledger_factory().load()
    now = ex.now()
    target = remote.pool_target(data, now)
    low_water = remote.pool_low_water(data, now, target)
    reviewers, acquisitions = remote.pool_demand(data, now)
    manifest = remote.pool_current(ex, main)
    available = len(remote.pool_available(ex, manifest, data))
    admission = {"targetPackages": target, "availablePackages": available,
                 "baseCommit": main, "lowWaterPackages": low_water,
                 "recentReviewers": reviewers, "hourlyAcquisitions": acquisitions}
    # Main advances and scheduled recovery re-prepare the whole inventory, which
    # competes with review requests for the repository's hosted runners. Without
    # any live or trailing-hour LR7-C reviewer there is nobody to consume it; a
    # first consumer receives POOL_EMPTY, whose demand wake runs without this gate.
    if args.require_demand and reviewers == 0 and acquisitions == 0:
        step_summary("Prepared review pool", dict(admission, trigger="NO_RECENT_DEMAND"))
        print("Factory prepared pool admission v1: " + json.dumps(
            dict(admission, trigger="NO_RECENT_DEMAND"), sort_keys=True), flush=True)
        return 0
    # Recheck after queued wake-ups: avoid repeated preparation on a healthy
    # inventory. A current, fully evaluated empty corpus also needs no busy loop.
    if args.if_low and manifest and manifest["baseCommit"] == main:
        if available >= low_water:
            step_summary("Prepared review pool", dict(admission, trigger="ABOVE_LOW_WATER"))
            print("Factory prepared pool admission v1: " + json.dumps(
                dict(admission, trigger="ABOVE_LOW_WATER"), sort_keys=True), flush=True)
            return 0
        if manifest.get("eligiblePropositions") == 0:
            previous = ex.stored_response(manifest["requestId"])
            completed = (previous or {}).get("execution", {}).get("completedAt")
            if completed and ex.now() - claims._parse(completed) < datetime.timedelta(minutes=5):
                step_summary("Prepared review pool", dict(admission, trigger="EMPTY_COOLDOWN"))
                return 0
    print("Factory prepared pool admission v1: " + json.dumps(
        dict(admission, trigger="REFILL"), sort_keys=True), flush=True)
    # Publish a small cold-start seed first, then grow it independently.
    # Each phase is an ordinary immutable request with its own bounded budget.
    targets = (4, target) if available == 0 and target > 4 else (target,)
    for index, phase_target in enumerate(targets):
        if remote.remote_branch_tip(ex, args.main) != main or fetch_request_tip(args, branch) != tip:
            step_summary("Prepared review pool", dict(admission, trigger="MAIN_OR_REQUEST_ADVANCED"))
            return 0
        ex.store.refresh()
        request_id = f"fr-{uuid.uuid4()}"
        request = {"schemaVersion": remote.SCHEMA_VERSION, "requestId": request_id,
                   "sessionId": remote.PREPARED_POOL_SESSION, "operation": "queue.preparePool",
                   "parameters": {"target": phase_target},
                   "baseCommit": main, "createdAt": remote.stamp(ex.now())}
        raw = remote.pretty(request)
        remote.validate_request(raw, request_id + ".json", remote.PREPARED_POOL_SESSION)
        tip = persist_bulk_request(args.remote, branch, tip or main, request_id, raw,
                                   message_prefix="Prepared review pool request")
        process_branch(ex, branch, tip, main_ref, "read-only")
        receipt = ex.stored_response(request_id)
        if receipt is None:
            raise claims.LedgerError("prepared pool refill remains unanswered")
        report = receipt.get("result", {})
        step_summary("Prepared review pool", {"requestId": request_id, "status": receipt["status"],
                                              "phase": index + 1, "adaptiveTarget": target,
                                              **{k: v for k, v in report.items() if k not in {"entries", "skipped"}}})
        if receipt["status"] != "OK":
            return 0 if receipt["status"] == "STALE" else 1
        # A fully exhausted or entirely failed seed must not immediately retry
        # the same work. Demand or recovery can revisit it later.
        if (not report.get("preparedPropositions")
                or report["eligiblePropositions"] <= report["preparedPropositions"]):
            break
    return 0


def cmd_new_request(args):
    try:
        parameters = json.loads(args.parameters)
    except ValueError as error:
        raise SystemExit(f"--parameters must be JSON: {error}")
    base = args.base_commit or git("rev-parse", "HEAD").strip()
    request = {"schemaVersion": remote.SCHEMA_VERSION, "requestId": f"fr-{uuid.uuid4()}", "sessionId": args.session,
               "operation": args.operation, "parameters": parameters, "baseCommit": base,
               "createdAt": datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat()
               .replace("+00:00", "Z")}
    if args.family:
        request["actor"] = {"family": args.family}
    print(json.dumps(request, ensure_ascii=False, indent=2))
    return 0


def cmd_check_request(args):
    path = pathlib.Path(args.file)
    try:
        request = remote.validate_request(path.read_bytes(), path.name, args.session)
    except remote.Refusal as refusal:
        print(f"{refusal.status} {refusal.code}: {refusal.message}")
        return 1
    print(f"ok: {request['operation']} {request['requestId']}")
    return 0


def cmd_operations(args):
    for name, (_, description) in remote.OPERATIONS.items():
        print(f"{name:24} {description}")
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--remote", default="origin")
    parser.add_argument("--main", default="main", help="branch the corpus and publications are based on")
    parser.add_argument("--lane", default="all", choices=remote.LANES,
                        help="answer only read-only or only serialized (state-changing) operations")
    sub = parser.add_subparsers(dest="command", required=True)
    s = sub.add_parser("process")
    s.add_argument("--branch", required=True)
    s.add_argument("--commit", help="request commit (default: the branch tip)")
    s.add_argument("--drain-passes", type=int, choices=(1, 2, 3), default=1,
                   help="fully prepared read-only worker: admit changed branch tips while main is unchanged")
    s.set_defaults(fn=cmd_process)
    s = sub.add_parser("sweep")
    s.add_argument("--first", help="request branch to answer before the others (the branch that was pushed)")
    s.add_argument("--adaptive", action="store_true",
                   help="bounded backlog-aware draining and publication worker capacity")
    s.add_argument("--lease-only", action="store_true",
                   help="serialized/core sparse fast path; report full_setup_required if any selected work needs full setup")
    s.add_argument("--publication-workers", type=int, choices=(1, 2, 3, 4), default=1,
                   help="maximum parallel prepare workers across request branches; sync stays sequential")
    s.add_argument("--drain-passes", type=int, choices=(1, 2, 3), default=1,
                   help="maximum passes; later passes inspect changed tips only, while main is unchanged")
    s.set_defaults(fn=cmd_sweep)
    s = sub.add_parser("pending")
    s.add_argument("--branch", help="one request branch (default: all)")
    s.add_argument("--any", action="store_true", help="existence only: pending=0 or 1, no exact lane counts")
    s.add_argument("--lease-candidate", action="store_true", help="hint whether first serialized work is lease-only")
    s.add_argument("--shallow-route", action="store_true",
                   help="isolated read-only router: fetch current request and response trees without history")
    s.add_argument("--capabilities", action="store_true", help="include setup requirements and pinned branch tip")
    s.add_argument("--first", help="prefer this branch for the existence check")
    s.set_defaults(fn=cmd_pending)
    s = sub.add_parser("report")
    s.add_argument("--hours", type=int, default=6)
    s.add_argument("--sample-limit", type=int, default=100)
    s.set_defaults(fn=cmd_report)
    s = sub.add_parser("bulk-plan")
    s.set_defaults(fn=cmd_bulk_plan)
    s = sub.add_parser("pool-refill")
    s.add_argument("--if-low", action="store_true", help="skip a healthy current pool on demand wake-up")
    s.add_argument("--require-demand", action="store_true",
                   help="skip refill without live or trailing-hour LR7-C reviewer demand (main advance, schedule)")
    s.set_defaults(fn=cmd_pool_refill)
    s = sub.add_parser("new-request")
    s.add_argument("--session", required=True)
    s.add_argument("--operation", required=True, choices=sorted(remote.OPERATIONS))
    s.add_argument("--parameters", default="{}")
    s.add_argument("--base-commit")
    s.add_argument("--family")
    s.set_defaults(fn=cmd_new_request)
    s = sub.add_parser("check-request")
    s.add_argument("file")
    s.add_argument("--session", required=True)
    s.set_defaults(fn=cmd_check_request)
    s = sub.add_parser("operations")
    s.set_defaults(fn=cmd_operations)
    args = parser.parse_args(argv)
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]*", args.remote) or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_./-]*",
                                                                                       args.main):
        raise SystemExit("bad --remote or --main")
    return args.fn(args)


if __name__ == "__main__":
    sys.exit(main())

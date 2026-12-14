#!/usr/bin/env python3
"""Remote execution interface of the legal review factory (ADR 0060): answer JSON requests committed to request
branches, against the latest main, and store the responses on the response branch.

  process --branch legal-factory/requests/<session> [--commit SHA]   answer the branch's unanswered requests
  sweep                                                              process every request branch, expire leases
  pending [--branch B]                                               count unanswered requests (of --lane)
  new-request --session S --operation OP [--parameters JSON]         print a request skeleton with a fresh ID
  check-request FILE --session S                                     check a request file locally
  operations                                                         list the operation allowlist

No model calls and no secrets: the workflow's own token pushes only the claims, response and publication branches."""
import argparse
import datetime
import json
import os
import pathlib
import re
import shlex
import subprocess
import sys
import uuid

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import claims, remote  # noqa: E402
from legalfactory.remotestore import Store, git_env  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]


def git(*args, check=True):
    done = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, env=git_env())
    if check and done.returncode:
        raise SystemExit(f"git {args[0]} failed: {done.stderr.decode(errors='replace').strip()[:300]}")
    return done.stdout.decode(errors="replace")


def formatter_from_env():
    command = os.environ.get("LEGAL_FACTORY_FORMATTER")
    if not command:
        return None

    def run(paths, cwd):
        subprocess.run([*shlex.split(command), "--write", *paths], cwd=cwd, check=True, capture_output=True)
    return run


def executor(args):
    remote_name = args.remote
    return remote.Executor(
        ROOT,
        lambda: claims.Ledger(None, backend=claims.GitBackend(ROOT, remote_name, remote.CLAIMS_BRANCH)),
        Store(ROOT, remote_name, remote.RESPONSE_BRANCH),
        remote=remote_name, main_ref=args.main, formatter=formatter_from_env(),
        repository=os.environ.get("GITHUB_REPOSITORY"),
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


def requests_at(commit, answered=frozenset()):
    """Unanswered requests at commit, oldest createdAt first: [(createdAt, path, raw)]. A request whose response
    exists (answered: request IDs) is skipped before its blob is touched, so a sweep costs one tree read per branch
    plus one blob per new request, however many requests the branch has accumulated."""
    rows = []
    for path, blob in request_entries(commit):
        if path.rsplit("/", 1)[1][:-5] in answered:
            continue
        size = int(git("cat-file", "-s", blob).strip())
        raw = (subprocess.run(["git", "cat-file", "blob", blob], cwd=ROOT, capture_output=True, env=git_env()).stdout
               if size <= remote.MAX_REQUEST_BYTES else b"x" * (remote.MAX_REQUEST_BYTES + 1))
        try:
            created = str(json.loads(raw).get("createdAt", ""))
        except (ValueError, AttributeError):
            created = ""
        rows.append((created, path, raw))
    return sorted(rows)


def answered_ids(ex):
    """IDs of the requests that already have a response, from one tree read of the response branch."""
    return {name[:-5] for name in ex.store.names("responses") if name.endswith(".json")}


def process_branch(ex, branch, commit, main_ref, lane="all", answered=None):
    if not branch.startswith(remote.REQUEST_PREFIX):
        raise SystemExit(f"{branch} is not a request branch ({remote.REQUEST_PREFIX}<session>)")
    session = branch[len(remote.REQUEST_PREFIX):]
    if not remote.SESSION.fullmatch(session):
        raise SystemExit(f"bad session in branch name {branch}")
    pending = requests_at(commit, answered_ids(ex) if answered is None else answered)
    if lane == "serialized" and any(remote.lane_of(raw) == "serialized" for _, _, raw in pending):
        # A state-changing request may name an earlier read-only request of the same branch (queueRequestId of a
        # queue.build, packages.define or improvement.plan). Answer the branch's requests in createdAt order in one
        # pass, as before the lanes existed, so it never runs before the response it reads; a read-only request the
        # read-only job answers first is skipped here (write-once).
        lane = "all"
    problem = branch_problem(commit, main_ref) if pending else None
    count = 0
    for _, path, raw in pending:
        name = path.rsplit("/", 1)[1]
        response = ex.answer(raw, name, session, commit, problem, lane=lane)
        if response is None:
            continue
        count += 1
        print(f"{response['requestId']} {response['operation']} -> {response['status']}"
              + (f" ({response['errors'][0]['code']})" if response["errors"] else ""))
    print(f"{branch}: {count} request(s) answered" + (f" in the {lane} lane" if lane != "all" else ""))
    return count


def fetch_main(args):
    git("fetch", "--quiet", "--no-tags", args.remote, f"+refs/heads/{args.main}:refs/remotes/{args.remote}/{args.main}")
    return f"{args.remote}/{args.main}"


def cmd_process(args):
    main_ref = fetch_main(args)
    git("fetch", "--quiet", "--no-tags", args.remote, f"+refs/heads/{args.branch}:refs/remotes/{args.remote}/{args.branch}")
    commit = args.commit or git("rev-parse", f"{args.remote}/{args.branch}").strip()
    process_branch(executor(args), args.branch, commit, main_ref, args.lane)
    return 0


def cmd_sweep(args):
    """Answer every request branch (the --first branch before the others) and requeue expired leases. Every run of
    the workflow is a sweep in one concurrency group, so a run that GitHub cancels while pending is covered by the
    run that replaced it. One failing branch does not stop the others; the exit status reports it."""
    main_ref = fetch_main(args)
    ex = executor(args)
    heads = [line.split() for line in
             git("ls-remote", "--heads", args.remote, f"refs/heads/{remote.REQUEST_PREFIX}*").splitlines()]
    first = f"refs/heads/{args.first}" if args.first else None
    heads.sort(key=lambda row: (row[1] != first, row[1]))
    failed = 0
    answered = answered_ids(ex)
    for sha, ref in heads:
        branch = ref[len("refs/heads/"):]
        try:
            git("fetch", "--quiet", "--no-tags", args.remote, f"+{ref}:refs/remotes/{args.remote}/{branch}")
            process_branch(ex, branch, sha, main_ref, args.lane, answered)
        except SystemExit as error:
            print(f"{branch}: skipped: {error}", file=sys.stderr)
        except Exception as error:  # infrastructure: leave its requests unanswered for the next run
            failed += 1
            print(f"{branch}: not finished, retried by the next run: {type(error).__name__}: {error}", file=sys.stderr)
    expired = 0
    if args.lane == "read-only":
        print(f"{len(heads)} request branch(es) swept in the read-only lane")
        return 1 if failed else 0
    try:
        led = ex.ledger_factory()
        led.retrying(led.expire_stale)
        expired = len(led.last_expired)
    except Exception as error:
        failed += 1
        print(f"lease expiry not finished: {type(error).__name__}: {error}", file=sys.stderr)
    print(f"{len(heads)} request branch(es) swept; {expired} expired lease(s) requeued")
    return 1 if failed else 0


def cmd_pending(args):
    """Print the number of unanswered requests of a lane over every request branch (or one), from tree reads and
    the new requests' blobs only; write pending=<n> and both lane counts to $GITHUB_OUTPUT when it is set.
    A push router can classify its branch in one scan, before either execution lane is queued."""
    fetch_main(args)
    store = Store(ROOT, args.remote, remote.RESPONSE_BRANCH)
    answered = {name[:-5] for name in store.names("responses") if name.endswith(".json")}
    pattern = f"refs/heads/{args.branch}" if args.branch else f"refs/heads/{remote.REQUEST_PREFIX}*"
    heads = [line.split() for line in git("ls-remote", "--heads", args.remote, pattern).splitlines()]
    counts = {"read-only": 0, "serialized": 0}
    for sha, ref in heads:
        branch = ref[len("refs/heads/"):]
        git("fetch", "--quiet", "--no-tags", args.remote, f"+{ref}:refs/remotes/{args.remote}/{branch}")
        for _, _, raw in requests_at(sha, answered):
            counts[remote.lane_of(raw)] += 1
    pending = sum(counts.values()) if args.lane == "all" else counts[args.lane]
    print(f"{pending} unanswered {args.lane} request(s) on {len(heads)} branch(es)")
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
            out.write(f"pending={pending}\nread_only={counts['read-only']}\nserialized={counts['serialized']}\n")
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
    s.set_defaults(fn=cmd_process)
    s = sub.add_parser("sweep")
    s.add_argument("--first", help="request branch to answer before the others (the branch that was pushed)")
    s.set_defaults(fn=cmd_sweep)
    s = sub.add_parser("pending")
    s.add_argument("--branch", help="one request branch (default: all)")
    s.set_defaults(fn=cmd_pending)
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

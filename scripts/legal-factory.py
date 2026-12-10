#!/usr/bin/env python3
"""Legal review factory: queue, claims, result validation, metrics and impact (ADR 0058). Read-only on the corpus.

Thin command line over scripts/legalfactory/. No model calls and no network."""
import argparse
import json
import pathlib
import sys
import time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import claims, metrics, protocol, queue, record, results  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
DEFAULT_LEDGER = "docs/legal-knowledge/review/claims.json"


def graph_module():
    try:
        from legalfactory import graph
    except ImportError:
        return None
    return graph


def graph_state(raw):
    """(graph_ok {id: bool}, summary or None). Unknown when graph.py is absent."""
    graph = graph_module()
    if graph is None:
        return None, None
    checked = graph.check_graph(raw)
    bad = {e["id"] for e in checked["errors"]}
    return {i: False for i in bad}, {"errors": len(checked["errors"]), "warnings": len(checked["warnings"]),
                                     "dependencyCycles": len(checked["dependencyCycles"]),
                                     "recordsWithErrors": len(bad)}


def full_snapshot(root):
    snap = queue.snapshot(root, with_commit=True)
    ok, summary = graph_state(snap["raw"])
    if ok:  # re-evaluate readiness with the graph verdicts
        snap = queue.snapshot(root, graph_ok=ok, with_commit=True)
    return snap, summary


def load_package(path, package_id):
    data = json.loads(pathlib.Path(path).read_bytes())
    for p in data.get("packages", [data]):
        if p.get("packageId") == package_id:
            return p
    sys.exit(f"package {package_id} not found in {path}")


def ledger(args):
    if args.ledger_git:  # shared authoritative ledger on a git branch, REMOTE:BRANCH
        remote, _, branch = args.ledger_git.rpartition(":")
        return claims.Ledger(None, backend=claims.GitBackend(args.ledger_repo or ROOT, remote or "origin",
                                                             branch or "legal-factory/claims"))
    return claims.Ledger(ROOT / args.ledger if not pathlib.Path(args.ledger).is_absolute() else args.ledger)


def run_op(args, operation, led):
    """Without --base-revision a lost shared-ledger race is retried a bounded number of times; with it, it is reported."""
    return operation() if args.base_revision is not None else led.retrying(operation)


def cmd_queue(args):
    snap, _ = full_snapshot(ROOT)
    if args.check:
        ok, message = queue.check(snap, pathlib.Path(args.check).read_bytes())
        print(message)
        return 0 if ok else 1
    result = queue.build_queue(snap, args.scope, args.size, args.max_size, include_rejected=args.include_rejected)
    raw = queue.dump(result)
    if args.output:
        pathlib.Path(args.output).write_bytes(raw)
    c = result["snapshot"]["counts"]
    print(f"{c['queued']} queued in {c['packages']} packages; {c['ready']} factory-ready; "
          f"{result['snapshot']['propositions']} propositions")
    return 0


def cmd_claim(args):
    led = ledger(args)
    package = load_package(args.queue, args.package)
    revision = run_op(args, lambda: led.claim(package, args.session, args.role, args.ttl, args.base_revision,
                                              args.base_commit), led)
    print(f"claimed; ledger revision {revision}; fence {led.last_fence}")
    return 0


def cmd_heartbeat(args):
    led = ledger(args)
    print(f"ledger revision {run_op(args, lambda: led.heartbeat(args.package, args.session, args.ttl, args.base_revision, args.fence), led)}")
    return 0


def cmd_release(args):
    led = ledger(args)
    print(f"ledger revision {run_op(args, lambda: led.release(args.package, args.session, args.reason, args.base_revision, args.fence), led)}")
    return 0


def cmd_complete(args):
    snap = queue.snapshot(ROOT)
    current = {i: r["digest"] for i, r in snap["records"].items()}
    try:
        led = ledger(args)
        revision = run_op(args, lambda: led.complete(args.package, args.session, current, args.blocked,
                                                     args.base_revision, fence=args.fence), led)
    except claims.StaleError as error:
        print(f"STALE: {error}", file=sys.stderr)
        return 2
    print(f"completed; ledger revision {revision}")
    return 0


def cmd_expire(args):
    led = ledger(args)
    revision = run_op(args, lambda: led.expire_stale(args.base_revision), led)
    for row in led.last_expired:
        print(f"requeued {row['packageId']} (session {row['session']}, fence {row['fence']})")
    print(f"ledger revision {revision}")
    return 0


def cmd_status(args):
    status = ledger(args).status()
    for kind in ("live", "expired", "stale"):
        for row in status[kind]:
            print(f"{kind}: {row['packageId']} {row['role']} {row['session']} {row['state']} "
                  f"fence {row['fence']} until {row['expiresAt']}")
    print(f"{len(status['live'])} live, {len(status['expired'])} expired, {len(status['stale'])} stale")
    return 0


def cmd_guard(args):
    from legalfactory import guard
    start = time.monotonic()
    try:
        problems, checked = guard.run(ROOT, args.base, args.worktree)
    except guard.GuardError as error:
        print(f"guard: {error}", file=sys.stderr)
        return 1
    for problem in problems:
        print(f"guard: {problem}")
    print(f"guard: {'FAILED, ' + str(len(problems)) + ' problem(s)' if problems else 'ok'}; {checked} changed file(s) "
          f"checked in {time.monotonic() - start:.1f}s")
    return 1 if problems else 0


def cmd_validate(args):
    directory = pathlib.Path(args.results) if args.results else ROOT / queue.RESULTS
    entries, errors = results.load_results(directory)
    problems = [f"{e['file']}: {e['error']}" for e in errors]
    problems += results.reconcile(entries)["errors"]
    if args.package:
        data = json.loads(pathlib.Path(args.package).read_bytes())
        for manifest in data.get("packages", [data]):
            rec = results.reconcile(entries, manifest)
            problems += [e for e in rec["errors"] if e not in problems]  # duplicates were reported above
            for s in rec["stale"]:
                print(f"stale: {s['file']} reviewed {s['id']} at {s['reviewed'][:12]}, now {s['current'][:12]}")
    print(f"{len(entries)} valid result file(s), {len(errors)} invalid")
    for p in problems:
        print(f"error: {p}")
    return 1 if problems else 0


def cmd_metrics(args):
    snap, summary = full_snapshot(ROOT)
    graph = graph_module()
    duplicates = len(graph.duplicate_candidates(snap["raw"])) if graph and hasattr(graph, "duplicate_candidates") else None
    report = metrics.build_metrics(snap, results.plain(snap["results"]), summary, duplicates, args.as_of)
    if args.output:
        out = pathlib.Path(args.output)
        out.mkdir(parents=True, exist_ok=True)
        (out / "metrics.json").write_bytes(metrics.dumps(report))
        (out / "metrics.md").write_text(metrics.markdown(report), encoding="utf-8")
    o = report["overall"]
    print(f"{o['total']} propositions; {o['factoryReady']} factory-ready; {o['finalDigestReviewed']} reviewed on the "
          f"current digest; graph {report['graph'] if isinstance(report['graph'], str) else 'checked'}")
    return 0


def cmd_impact(args):
    graph = graph_module()
    if graph is None:
        sys.exit("scripts/legalfactory/graph.py is not available")
    snap = queue.snapshot(ROOT)
    for row in graph.impact(snap["raw"], args.ids):
        print(json.dumps(row, sort_keys=True))
    return 0


def cmd_record(args):
    directory = pathlib.Path(args.results).resolve()
    if directory != (ROOT / queue.RESULTS).resolve():
        sys.exit(f"record: result files are referenced by repository path; --results must be {queue.RESULTS}")
    snap, _ = full_snapshot(ROOT)
    validator, topics = record.default_validator(ROOT)
    try:
        summary = record.run(ROOT, snap, topics, validator, args.ids, args.report, args.dry_run,
                             prefer_family=args.prefer_family)
    except record.RecordError as error:
        print(f"record: {error}", file=sys.stderr)
        return 1
    print(json.dumps(summary, ensure_ascii=False, sort_keys=True, indent=1))
    return 0


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="command", required=True)

    def add(name, fn, **kw):
        s = sub.add_parser(name, **kw)
        s.set_defaults(fn=fn)
        return s

    def claim_args(s, session=True):
        s.add_argument("--ledger", default=DEFAULT_LEDGER)
        s.add_argument("--ledger-git", metavar="REMOTE:BRANCH",
                       help="shared ledger on a git branch instead of --ledger, for example origin:legal-factory/claims")
        s.add_argument("--ledger-repo", help="repository whose remote holds the ledger branch (default: this one)")
        s.add_argument("--base-revision", type=int, default=None, help="compare-and-set on the ledger revision")
        if session:
            s.add_argument("--session", required=True)
            s.add_argument("--fence", type=int, default=None, help="token printed by claim; refuses a holder whose claim was replaced")

    s = add("queue", cmd_queue, help="build deterministic review packages")
    s.add_argument("--scope", default="all")
    s.add_argument("--size", type=int, default=20)
    s.add_argument("--max-size", type=int, default=25)
    s.add_argument("--include-rejected", action="store_true", help="also queue formally REJECTED records")
    s.add_argument("--output")
    s.add_argument("--check", help="rebuild and compare with this queue file byte for byte")
    s = add("claim", cmd_claim)
    claim_args(s)
    s.add_argument("--queue", required=True, help="queue file")
    s.add_argument("--package", required=True)
    s.add_argument("--role", required=True, choices=claims.ROLES)
    s.add_argument("--ttl", type=int, default=3600, help="lease seconds")
    s.add_argument("--base-commit")
    s = add("heartbeat", cmd_heartbeat, aliases=["renew"], help=f"renew a lease (at most {claims.MAX_TTL} seconds)")
    claim_args(s)
    s.add_argument("--package", required=True)
    s.add_argument("--ttl", type=int)
    s = add("release", cmd_release)
    claim_args(s)
    s.add_argument("--package", required=True)
    s.add_argument("--reason", default="released")
    s = add("complete", cmd_complete, help="complete a claim; refuses with STALE if a digest changed")
    claim_args(s)
    s.add_argument("--package", required=True)
    s.add_argument("--blocked", nargs="*", default=[])
    s = add("expire", cmd_expire, help="requeue expired leases")
    claim_args(s, session=False)
    s = add("status", cmd_status, help="live, expired and stale claims")
    claim_args(s, session=False)
    s = add("guard", cmd_guard, help="fail on changes that rewrite review history or overwrite a newer revision")
    s.add_argument("--base", required=True, help="git ref to compare with, for example origin/main")
    s.add_argument("--worktree", action="store_true", help="compare the merge base with the working tree, not HEAD")
    s = add("validate", cmd_validate)
    s.add_argument("--results")
    s.add_argument("--package", help="queue or package file to reconcile results against")
    s = add("record", cmd_record, help="transcribe factory-ready results into review and secondOpinions")
    s.add_argument("--results", required=True, help=f"must be {queue.RESULTS}")
    s.add_argument("--ids", nargs="+", metavar="ID")
    s.add_argument("--report", help="docs/legal-knowledge/research-results/<name>.md (needed for second opinions)")
    s.add_argument("--prefer-family", choices=protocol.REVIEWER_FAMILIES,
                   help="take the formal reviewer from this family when it has a qualifying PASS")
    s.add_argument("--dry-run", action="store_true")
    s = add("metrics", cmd_metrics)
    s.add_argument("--output")
    s.add_argument("--as-of")
    s = add("impact", cmd_impact)
    s.add_argument("ids", nargs="+")
    args = p.parse_args(argv)
    try:
        return args.fn(args)
    except claims.ConflictError as error:
        print(f"conflict: {error}", file=sys.stderr)
        return 3
    except claims.LedgerError as error:
        print(f"ledger: {error}", file=sys.stderr)
        return 4
    except ValueError as error:
        print(f"invalid: {error}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())

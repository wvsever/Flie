#!/usr/bin/env python3
"""Legal review factory: queue, claims, result validation, metrics and impact (ADR 0058). Read-only on the corpus.

Thin command line over scripts/legalfactory/. No model calls and no network."""
import argparse
import json
import pathlib
import sys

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
    """(graph_ok {id: bool for every record}, summary or None). (None, None) when graph.py is absent: not validated."""
    return queue.validate_graph(raw)


def full_snapshot(root, evidence=True):
    """Snapshot with explicit graph and, unless `evidence` is False, evidence verdicts. A verdict that was not
    computed leaves the record NOT_VALIDATED and so never factory-ready."""
    snap = queue.snapshot(root, with_commit=True)
    ok, summary = graph_state(snap["raw"])
    evidence_ok = (queue.validate_evidence(root, snap["raw"], snap["sources"], snap["digestFn"]) if evidence else None)
    return queue.revalidate(snap, ok, evidence_ok), summary


def snapshot_for(args):
    return full_snapshot(ROOT, not getattr(args, "skip_evidence_validation", False))


def load_package(path, package_id):
    data = json.loads(pathlib.Path(path).read_bytes())
    for p in data.get("packages", [data]):
        if p.get("packageId") == package_id:
            return p
    sys.exit(f"package {package_id} not found in {path}")


def ledger(args):
    return claims.Ledger(ROOT / args.ledger if not pathlib.Path(args.ledger).is_absolute() else args.ledger)


def cmd_queue(args):
    snap, _ = snapshot_for(args)
    if args.check:
        ok, message = queue.check(snap, pathlib.Path(args.check).read_bytes())
        print(message)
        return 0 if ok else 1
    result = queue.build_queue(snap, args.scope, args.size, args.max_size, args.protocol_version,
                               include_rejected=args.include_rejected)
    raw = queue.dump(result)
    if args.output:
        pathlib.Path(args.output).write_bytes(raw)
    c = result["snapshot"]["counts"]
    print(f"{c['queued']} queued in {c['packages']} packages; {c['ready']} factory-ready; "
          f"{result['snapshot']['propositions']} propositions")
    return 0


def cmd_claim(args):
    revision = ledger(args).claim(load_package(args.queue, args.package), args.session, args.role, args.ttl,
                                  args.base_revision, args.base_commit)
    print(f"claimed; ledger revision {revision}")
    return 0


def cmd_heartbeat(args):
    print(f"ledger revision {ledger(args).heartbeat(args.package, args.session, args.ttl, args.base_revision)}")
    return 0


def cmd_release(args):
    print(f"ledger revision {ledger(args).release(args.package, args.session, args.reason, args.base_revision)}")
    return 0


def cmd_complete(args):
    snap = queue.snapshot(ROOT)
    current = {i: r["digest"] for i, r in snap["records"].items()}
    try:
        revision = ledger(args).complete(args.package, args.session, current, args.blocked, args.base_revision)
    except claims.StaleError as error:
        print(f"STALE: {error}", file=sys.stderr)
        return 2
    print(f"completed; ledger revision {revision}")
    return 0


def cmd_expire(args):
    print(f"ledger revision {ledger(args).expire_stale(args.base_revision)}")
    return 0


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
    snap, summary = snapshot_for(args)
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
    snap, _ = snapshot_for(args)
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
        s.add_argument("--base-revision", type=int, default=None, help="compare-and-set on the ledger revision")
        if session:
            s.add_argument("--session", required=True)

    s = add("queue", cmd_queue, help="build deterministic review packages")
    s.add_argument("--scope", default="all")
    s.add_argument("--size", type=int, default=20)
    s.add_argument("--max-size", type=int, default=25)
    s.add_argument("--include-rejected", action="store_true", help="also queue formally REJECTED records")
    s.add_argument("--output")
    s.add_argument("--check", help="rebuild and compare with this queue file byte for byte")
    s.add_argument("--protocol-version", default=protocol.CURRENT_PROTOCOL_VERSION, choices=protocol.SUPPORTED_VERSIONS)
    s.add_argument("--skip-evidence-validation", action="store_true",
                   help="do not run the per-proposition validator; records are then NOT_VALIDATED and none is ready")
    s = add("claim", cmd_claim)
    claim_args(s)
    s.add_argument("--queue", required=True, help="queue file")
    s.add_argument("--package", required=True)
    s.add_argument("--role", required=True, choices=claims.ROLES)
    s.add_argument("--ttl", type=int, default=3600, help="lease seconds")
    s.add_argument("--base-commit")
    s = add("heartbeat", cmd_heartbeat)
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
    s.add_argument("--skip-evidence-validation", action="store_true",
                   help="do not run the per-proposition validator; records are then NOT_VALIDATED and none is ready")
    s = add("metrics", cmd_metrics)
    s.add_argument("--output")
    s.add_argument("--as-of")
    s.add_argument("--skip-evidence-validation", action="store_true",
                   help="do not run the per-proposition validator; records are then NOT_VALIDATED and none is ready")
    s = add("impact", cmd_impact)
    s.add_argument("ids", nargs="+")
    args = p.parse_args(argv)
    try:
        return args.fn(args)
    except claims.ConflictError as error:
        print(f"conflict: {error}", file=sys.stderr)
        return 3


if __name__ == "__main__":
    sys.exit(main())

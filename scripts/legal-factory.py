#!/usr/bin/env python3
"""Legal review factory: queue, claims, result validation, metrics and impact (ADR 0058). Read-only on the corpus.

Thin command line over scripts/legalfactory/. No model calls and no network."""
import argparse
import hashlib
import json
import os
import pathlib
import sys
import time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import claims, coverage, metrics, navindex, protocol, queue, record, results, runs  # noqa: E402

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
    if args.ledger_git:  # shared authoritative ledger on a git branch, REMOTE:BRANCH
        remote, _, branch = args.ledger_git.rpartition(":")
        return claims.Ledger(None, backend=claims.GitBackend(args.ledger_repo or ROOT, remote or "origin",
                                                             branch or "legal-factory/claims"))
    return claims.Ledger(ROOT / args.ledger if not pathlib.Path(args.ledger).is_absolute() else args.ledger)


def run_op(args, operation, led):
    """Without --base-revision a lost shared-ledger race is retried a bounded number of times; with it, it is reported."""
    return operation() if args.base_revision is not None else led.retrying(operation)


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


# Owner decision of 23 December 2026: restore one accepted review that #1273 left out by mistake. Two of its passes rely
# on a proposition that has changed; readiness ignores those passes, but it has to see the two objections in the file.
# Bound to the exact path, content and defect, so every other result keeps the complete freshness check.
RESTORED_RESULTS = {
    "docs/legal-knowledge/review/results/"
    "lp-ee7b1b2176e7371a48840bce-INITIAL_REVIEW-claude-20261223-b39-rv1.json":
        "c5602e7e6cbbe2887307359c82df856163e94fd38238e0e932ed5c1cc4b3c672",
}


def restored_result_blocker(root, blocker):
    """Whether this is the known changed dependency of an exact restored result."""
    path = blocker.get("resultPath")
    return (blocker.get("code") == "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED" and path in RESTORED_RESULTS
            and hashlib.sha256((root / path).read_bytes()).hexdigest() == RESTORED_RESULTS[path])


def cmd_guard(args):
    from legalfactory import guard
    start = time.monotonic()
    try:
        problems, checked = guard.run(ROOT, args.base, args.worktree)
        if not args.worktree:
            # Required CI validates the checked-out exact merge tree. Remote
            # publication worktrees have already run this gate before checks.
            from legalfactory import quality
            merge_base = guard._git(ROOT, "merge-base", args.base, "HEAD").decode().strip()
            added = [path for status, path in guard.changed_files(ROOT, merge_base, False)
                     if status == "A" and path.endswith(".json")]
            assessments = [path for path in added if path.startswith(quality.ASSESSMENTS + "/")]
            results = [path for path in added if path.startswith(queue.RESULTS + "/")]
            blockers = quality.fresh_publication_blockers(ROOT, assessments, results)
            problems += ["(f) " + json.dumps(blocker, sort_keys=True) for blocker in blockers
                         if not restored_result_blocker(ROOT, blocker)]
    except (guard.GuardError, OSError, ValueError, KeyError) as error:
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


def register_summary(graph, raw):
    checked = graph.check_register(raw, graph.load_register(ROOT))
    if checked["stats"] == "unknown":
        return None, checked
    return {"errors": len(checked["errors"]), "warnings": len(checked["warnings"])}, checked


def cmd_metrics(args):
    snap, summary = snapshot_for(args)
    graph = graph_module()
    duplicates = len(graph.similarity_candidates(snap["raw"])["pairs"]) if graph else None
    register = register_summary(graph, snap["raw"])[0] if graph else None
    run_list, run_errors = runs.load_runs(ROOT / runs.RUNS_DIR)
    plain = results.plain(snap["results"])
    cov = coverage.build_coverage(ROOT, snap["raw"], plain, {i: r["digest"] for i, r in snap["records"].items()},
                                  args.as_of)
    report = metrics.build_metrics(snap, plain, summary, duplicates, args.as_of,
                                   runs=run_list if run_list else None, passage_coverage=cov, register=register)
    if run_errors:
        report["cost"]["invalidRunRecords"] = len(run_errors)
    if args.output:
        out = pathlib.Path(args.output)
        out.mkdir(parents=True, exist_ok=True)
        (out / "metrics.json").write_bytes(metrics.dumps(report))
        (out / "metrics.md").write_text(metrics.markdown(report), encoding="utf-8")
    o = report["overall"]
    print(f"{o['total']} propositions; {o['factoryReady']} factory-ready; {o['finalDigestReviewed']} reviewed on the "
          f"current digest; graph {report['graph'] if isinstance(report['graph'], str) else 'checked'}")
    return 0


def cmd_graph(args):
    graph = graph_module()
    raw = queue.snapshot(ROOT)["raw"]
    checked = graph.check_graph(raw)
    summary, register = register_summary(graph, raw)
    report = {"relationships": checked, "register": register}
    if args.output:
        pathlib.Path(args.output).write_text(json.dumps(report, ensure_ascii=False, sort_keys=True, indent=1) + "\n",
                                             encoding="utf-8")
    errors = checked["errors"] + register["errors"]
    warnings = checked["warnings"] + register["warnings"]
    for kind, rows in (("error", errors), ("warning", warnings)):
        for row in rows[:args.limit]:
            print(f"{kind}: {row['id']} {row['code']}: {row['message']}")
        if len(rows) > args.limit:
            print(f"... {len(rows) - args.limit} more {kind}(s); see --output")
    print(f"{checked['stats']['records']} records, {checked['stats']['edges']} edges: {len(errors)} error(s), "
          f"{len(warnings)} warning(s), {len(checked['dependencyCycles'])} dependency cycle(s), "
          f"{checked['stats']['unresolvedDependencies']} unresolved dependenc(ies); register "
          f"{'unknown' if summary is None else summary}")
    return 1 if errors else 0


def cmd_duplicates(args):
    graph = graph_module()
    found = graph.similarity_candidates(queue.snapshot(ROOT)["raw"], args.threshold)
    if args.output:
        pathlib.Path(args.output).write_text(json.dumps(found, ensure_ascii=False, sort_keys=True, indent=1) + "\n",
                                             encoding="utf-8")
    for row in found["pairs"][:args.limit]:
        print(f"{row['textScore']:.3f} passages {row['passageOverlap']:.3f} {row['ids'][0]} {row['ids'][1]}")
    print(f"{len(found['pairs'])} advisory candidate pair(s); {found['skippedBuckets']} oversized passage bucket(s) skipped; "
          "nothing is merged")
    return 0


def cmd_coverage(args):
    snap = queue.snapshot(ROOT)
    report = coverage.build_coverage(ROOT, snap["raw"], results.plain(snap["results"]),
                                     {i: r["digest"] for i, r in snap["records"].items()}, args.as_of)
    if args.output:
        out = pathlib.Path(args.output)
        out.mkdir(parents=True, exist_ok=True)
        (out / "coverage-report.json").write_bytes(coverage.dumps(report))
        (out / "coverage-report.md").write_text(coverage.markdown(report), encoding="utf-8")
    p = report["passages"]
    print("passages unknown" if p == "unknown" else
          f"{p['total']} passages: " + ", ".join(f"{c} {p[c]}" for c in coverage.CLASSES))
    return 0


def cmd_runs(args):
    directory = pathlib.Path(args.dir) if args.dir else ROOT / runs.RUNS_DIR
    run_list, errors = runs.load_runs(directory)
    for e in errors:
        print(f"error: {e['file']}: {e['error']}")
    print(f"{len(run_list)} valid run record(s), {len(errors)} invalid")
    return 1 if errors else 0


def cmd_run_log(args):
    """Append one run to the run log from the usage report the platform produced (input, output, cache read and cache
    write tokens are copied from it, never typed or estimated)."""
    text = sys.stdin.read() if args.usage == "-" else pathlib.Path(args.usage).read_text(encoding="utf-8")
    record = runs.record_from_usage(text, runId=args.run_id, packageId=args.package, role=args.role,
                                    family=args.family, model=args.model, slot=args.slot, sessionId=args.session,
                                    variant=args.variant, records=args.records, startedAt=args.started_at,
                                    completedAt=args.completed_at)
    log = pathlib.Path(args.log) if args.log else ROOT / runs.RUNS_DIR / f"lr5-{time.strftime('%Y-%m-%d', time.gmtime())}.jsonl"
    if args.dry_run:
        print(json.dumps(record, separators=(",", ":")))
        return 0
    runs.append_run(log, record)
    split = ", ".join(f"{k} {record[k]}" for k in ("inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens")
                      if k in record) or "split unknown (the report carries only a total)"
    print(f"logged {record['runId']} in {log.name}: totalTokens {record.get('totalTokens', 'unknown')}; {split}")
    return 0


PRECHECKS = (("EVIDENCE", ["scripts/legal-review.py", "check", "--blind"]),
             ("GRAPH", ["scripts/legal-factory.py", "graph"]))


def precheck_entries(run=None, commit=None):
    """Run the two corpus checks a reviewer result records (kinds EVIDENCE and GRAPH) once, and return the check
    entries to copy into each result of the wave. Each entry holds what the command actually returned: PASS on exit
    status 0, FAIL otherwise. `run(argv) -> exit status` is injectable for tests."""
    import subprocess
    run = run or (lambda argv: subprocess.run([sys.executable] + argv, cwd=ROOT, stdout=subprocess.DEVNULL,
                                              stderr=subprocess.DEVNULL).returncode)
    if commit is None:
        commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    entries = []
    for kind, argv in PRECHECKS:
        started = time.monotonic()
        status = run(argv)
        entries.append({"command": "python3 " + " ".join(argv), "result": "PASS" if status == 0 else "FAIL",
                        "kind": kind, "seconds": round(time.monotonic() - started, 1),
                        "detail": f"run once by the orchestrator at {commit or 'an unknown commit'} for the wave"})
    return entries


def cmd_precheck(args):
    entries = precheck_entries()
    raw = json.dumps(entries, ensure_ascii=False, indent=1) + "\n"
    if args.output:
        pathlib.Path(args.output).write_text(raw, encoding="utf-8")
    print(raw, end="")
    return 0 if all(e["result"] == "PASS" for e in entries) else 1


def cmd_navindex(args):
    files = navindex.build(ROOT)
    if args.check:
        ok, problems = navindex.check(ROOT, files)
        for problem in problems:
            print(f"navindex: {problem}")
        print("navigation index is current" if ok else "navigation index is stale: run `legal-factory.py navindex`")
        return 0 if ok else 1
    navindex.write(ROOT, files)
    print(f"wrote {len(files)} file(s): " + ", ".join(f"{k} ({len(v)} bytes)" for k, v in sorted(files.items())))
    return 0


def cmd_impact(args):
    graph = graph_module()
    if graph is None:
        sys.exit("scripts/legalfactory/graph.py is not available")
    snap = queue.snapshot(ROOT)
    sources = list(args.sources or [])
    if args.drift:
        drifted = graph.drift(snap["raw"], {k: v["sha256"] for k, v in snap["sources"].items()})
        sources += sorted(drifted)
        print(f"drift: {len(drifted)} source(s) whose archived hash differs from the evidence")
    if sources:
        rows = graph.source_impact(snap["raw"], sources)
        for row in rows:
            print(json.dumps(row, sort_keys=True))
        print(f"{sum(1 for r in rows if r['direct'])} direct, {sum(1 for r in rows if not r['direct'])} dependent "
              f"proposition(s) need renewed review")
    if args.ids:
        for row in graph.impact(snap["raw"], args.ids):
            print(json.dumps(row, sort_keys=True))
    elif not sources and not args.drift:
        sys.exit("impact: give proposition IDs, --sources ID... or --drift")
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


def cmd_improvement_plan(args):
    from legalfactory import improvement
    package = load_package(args.queue, args.package)
    snap = snapshot_for(args)[0]
    plan = improvement.plan(snap, package, args.follow_up)
    data = json.dumps(plan, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        pathlib.Path(args.output).write_text(data, encoding="utf-8")
    else:
        print(data, end="")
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

    def cmd_rejection_inventory(args):
        from legalfactory import rejection_inventory
        return rejection_inventory.run(ROOT, args.output)

    s = add("rejection-inventory", cmd_rejection_inventory, help="LR7-A read-only rejection inventory")
    s.add_argument("--output", required=True, help="directory outside the repository")
    def cmd_quality_assessment(args):
        from legalfactory import quality
        # The LR7 CI job requests counts only on its evidence-validated projection.
        include_counts = args.validate_evidence and os.environ.get("LR7_CI_RETRIEVAL_COUNTS") == "true"
        return quality.run(ROOT, args.output, args.as_of, args.ledger, args.ledger_at, args.validate_evidence,
                           retrieval_counts=include_counts)

    s = add("quality-assessment", cmd_quality_assessment, help="LR7-B read-only assessment quality projection")
    s.add_argument("--output", required=True, help="directory outside the repository")
    s.add_argument("--as-of", required=True, help="explicit ISO date")
    s.add_argument("--ledger", help="optional read-only claims ledger snapshot")
    s.add_argument("--ledger-at", help="explicit ledger observation timestamp")
    s.add_argument("--validate-evidence", action="store_true", help="run full evidence validation with external cache")

    def cmd_source_coverage(args):
        from legalfactory import sourcecoverage, quality
        output = pathlib.Path(args.output).resolve()
        quality.require(not output.is_relative_to(ROOT), "output must be outside repository")
        output.mkdir(parents=True, exist_ok=True)
        report = json.loads(pathlib.Path(args.projection).read_bytes())
        quality.require(report["baseCommit"] == queue.base_commit(ROOT), "projection must bind to current checkout")
        result = sourcecoverage.build(ROOT, report, cache_dir=output / "passage-cache")
        for name, data in sourcecoverage.files(result).items():
            (output / name).write_bytes(data)
        print(sourcecoverage.markdown(result))
        return 0

    s = add("source-coverage", cmd_source_coverage, help="Known legal source and dependency coverage")
    s.add_argument("--projection", required=True, help="LR7 quality-projection.json from current checkout")
    s.add_argument("--output", required=True, help="directory outside repository")

    def cmd_source_rechecks(args):
        import datetime
        from legalfactory import improvement, quality, source_recheck
        output = pathlib.Path(args.output).resolve()
        quality.require(not output.is_relative_to(ROOT), "output must be outside repository")
        projection = json.loads(pathlib.Path(args.projection).read_bytes())
        inventory = json.loads(pathlib.Path(args.inventory).read_bytes())
        quality.require(projection["evidenceValidationPerformed"], "use evidence-validated LR7 projection")
        rows = {r["propositionId"]: r for r in projection["records"]}
        verdict = {"PASS": True, "FAIL": False, "NOT_VALIDATED": None}
        snap = queue.snapshot(ROOT, with_commit=True,
                              graph_ok={i: verdict[r["graphValidation"]] for i, r in rows.items()},
                              evidence_ok={i: verdict[r["evidenceValidation"]] for i, r in rows.items()})
        quality.require(projection["baseCommit"] == snap["baseCommit"] == inventory["baseCommit"],
                        "reports must bind to current checkout")
        quality.require(projection["sourceRegistryDigest"] == snap["sourcesDigest"]
                        and projection["corpusDigest"] == queue.sha(sorted(
                            (i, r["digest"]) for i, r in snap["records"].items()))
                        and {i: r["propositionDigest"] for i, r in rows.items()} ==
                        {i: r["digest"] for i, r in snap["records"].items()},
                        "report digests must match current corpus and registry")
        now = datetime.datetime.fromisoformat(projection["asOf"]).replace(tzinfo=datetime.timezone.utc)
        plan = improvement.plan_from_reports(ROOT, snap, None, None, projection, inventory,
                                             {"claims": []}, now)
        data = source_recheck.discovery(plan)
        # CI is a reproducible snapshot, not the live claim authority. Never emit
        # a claimable response or hide this distinction.
        data["advisoryOnly"] = True
        data["claimLedgerProvided"] = False
        data["candidatePackages"] = data.pop("recheckPackages")
        data["remediationCandidates"] = improvement.remediation_candidates(plan, snap["records"])
        data["planningPackages"] = improvement.discovery_planning_packages(data["remediationCandidates"], plan["asOf"])
        output.mkdir(parents=True, exist_ok=True)
        (output / "source-rechecks.json").write_bytes(queue.dump(data))
        print(f"Source rechecks (advisory): {len(data['items'])} affected records, "
              f"{len(data['candidatePackages'])} candidate packages; "
              f"{len(data['remediationCandidates'])} material correction candidates; "
              "refresh remediation.discover against the live ledger before planning or claiming.")
        return 0

    s = add("source-rechecks", cmd_source_rechecks, help="Advisory LR7 source-triggered reassessment discovery")
    s.add_argument("--projection", required=True, help="evidence-validated LR7 quality projection")
    s.add_argument("--inventory", required=True, help="LR7 rejection inventory from the same checkout")
    s.add_argument("--output", required=True, help="directory outside repository")

    def cmd_retrieve(args):
        from legalfactory import retrieval
        meta, rows = retrieval.build(ROOT, args.as_of, not args.skip_evidence_validation)
        if args.domain not in meta["domains"]:
            sys.exit(f"unknown domain {args.domain}; registered: {', '.join(sorted(meta['domains']))}")
        committed = tuple(meta["committedDomains"])
        if args.counts:
            print(retrieval.dumps(dict(meta, **retrieval.counts(rows, args.as_of, args.domain, committed))).decode(), end="")
            return 0
        if args.navigate:
            found = retrieval.neighbours(rows, args.navigate)
            if found is None:
                sys.exit(f"unknown proposition {args.navigate}")
            print(retrieval.dumps(found).decode(), end="")
            return 0
        where = dict(w.split("=", 1) for w in args.where or [])
        found = retrieval.query(rows, args.as_of, args.domain, tuple(args.mode or retrieval.DEFAULT_MODES), args.text,
                                args.actor, args.authority, args.jurisdiction, args.priority, args.register,
                                args.source, where, args.id, args.limit, committed)
        for r in found:
            print(json.dumps(r if args.full else retrieval.compact(r), ensure_ascii=False, sort_keys=True))
        print(f"{len(found)} result(s) at {args.as_of} for {args.domain}; modes {args.mode or list(retrieval.DEFAULT_MODES)}. "
              + retrieval.NOTICE, file=sys.stderr)
        return 0

    s = add("retrieve", cmd_retrieve, help="LR7-E query propositions by domain, mode, date, actor, authority and quality")
    s.add_argument("--as-of", required=True, help="explicit ISO query date")
    s.add_argument("--domain", default="construction")
    s.add_argument("--mode", nargs="+", choices=("ACTIONABLE", "CONTEXTUAL", "HISTORICAL", "RESTRICTED", "EXCLUDED"),
                   help="default ACTIONABLE CONTEXTUAL HISTORICAL; RESTRICTED and EXCLUDED only when asked")
    s.add_argument("--text", help="every word must occur in the title, actor or action")
    s.add_argument("--actor")
    s.add_argument("--authority", help="authority type of the record or of a cited source (LEGISLATION, GUIDANCE, ...)")
    s.add_argument("--jurisdiction")
    s.add_argument("--priority", nargs="+")
    s.add_argument("--register", nargs="+")
    s.add_argument("--source", help="a source ID cited as evidence")
    s.add_argument("--where", nargs="+", metavar="KEY=VALUE", help="dimension or domain, e.g. correctness=CORRECT construction=DIRECT")
    s.add_argument("--id", nargs="+")
    s.add_argument("--limit", type=int, default=50)
    s.add_argument("--navigate", metavar="ID", help="relationships, successors and evidence pointers of one record")
    s.add_argument("--counts", action="store_true", help="mode counts with denominator and restriction reasons")
    s.add_argument("--full", action="store_true", help="print full rows")
    s.add_argument("--skip-evidence-validation", action="store_true",
                   help="faster, but then no record is factory-ready, so nothing is ACTIONABLE or HISTORICAL")

    def cmd_scenario_audit(args):
        from legalfactory import retrieval, scenario_audit
        meta, rows = retrieval.build(ROOT, args.as_of)
        if args.sample:
            print(retrieval.dumps(scenario_audit.sample(rows, args.priority, args.seed, args.sample)).decode(), end="")
            return 0
        folder = ROOT / "docs/legal-knowledge/review/lr7-g"
        audit = json.loads((folder / (args.audit or "audit-2026-12-23.json")).read_bytes())
        scenarios = json.loads((folder / "scenarios.json").read_bytes())
        found = scenario_audit.report(meta, rows, audit, scenarios)
        print(retrieval.dumps(found).decode(), end="")
        return 0 if found["safe"] else 1

    s = add("scenario-audit", cmd_scenario_audit, help="LR7-G audit sample, defect rates and retrieval scenarios")
    s.add_argument("--as-of", required=True, help="explicit ISO date of the corpus projection")
    s.add_argument("--sample", type=int, help="draw a new sample of this size instead of reporting")
    s.add_argument("--priority", default="P0", choices=("P0", "P1", "P2", "P3", "UNKNOWN"))
    s.add_argument("--seed", default="lr7-g", help="text that fixes the sample")
    s.add_argument("--audit", help="audit file name in docs/legal-knowledge/review/lr7-g/")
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
    s = add("improvement-plan", cmd_improvement_plan, help="route a pinned review package without editing clean records")
    s.add_argument("--queue", required=True, help="queue or package file")
    s.add_argument("--package", required=True)
    s.add_argument("--follow-up", nargs="*", default=[], metavar="ID", help="explicit follow-up IDs in the package")
    s.add_argument("--output")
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
    s.add_argument("--skip-evidence-validation", action="store_true",
                   help="do not run the per-proposition validator; records are then NOT_VALIDATED and none is ready")
    s = add("metrics", cmd_metrics)
    s.add_argument("--output")
    s.add_argument("--as-of")
    s.add_argument("--skip-evidence-validation", action="store_true",
                   help="do not run the per-proposition validator; records are then NOT_VALIDATED and none is ready")
    s = add("impact", cmd_impact, help="records affected by changed propositions or changed sources")
    s.add_argument("ids", nargs="*", help="changed proposition IDs")
    s.add_argument("--sources", nargs="+", metavar="ID", help="changed source IDs")
    s.add_argument("--drift", action="store_true", help="derive changed sources from evidence hashes vs sources.jsonl")
    s = add("graph", cmd_graph, help="check relationships and the regulatory register; exit 1 on errors")
    s.add_argument("--output")
    s.add_argument("--limit", type=int, default=20, help="rows printed per kind")
    s = add("duplicates", cmd_duplicates, help="advisory duplicate candidates by text similarity; never merges")
    s.add_argument("--threshold", type=float, default=0.5)
    s.add_argument("--output")
    s.add_argument("--limit", type=int, default=20)
    s = add("coverage", cmd_coverage, help="source passage coverage, independent of proposition review")
    s.add_argument("--output")
    s.add_argument("--as-of")
    s = add("runs", cmd_runs, help="validate the orchestration run log")
    s.add_argument("--dir")
    s = add("run-log", cmd_run_log, help="append one agent run to the run log from its usage report")
    s.add_argument("--usage", required=True, help="usage report file, or - for stdin: a <usage> block, a Claude Code "
                                                  "--output-format json result, an API message or a transcript")
    s.add_argument("--run-id", required=True)
    s.add_argument("--package", required=True, help="lp-... package ID")
    s.add_argument("--role", required=True, choices=runs.ROLES)
    s.add_argument("--family", required=True, choices=protocol.FAMILIES)
    s.add_argument("--model", help="model ID; taken from the report when it names exactly one")
    s.add_argument("--slot", help="place in the wave, such as A, B, FIX or FIN-A")
    s.add_argument("--session", help="session ID of the result file the run produced")
    s.add_argument("--variant")
    s.add_argument("--records", type=int, help="propositions handed to the run")
    s.add_argument("--started-at")
    s.add_argument("--completed-at")
    s.add_argument("--log", help="run log file (default: review/runs/lr5-<UTC date>.jsonl)")
    s.add_argument("--dry-run", action="store_true", help="print the record instead of appending it")
    s = add("precheck", cmd_precheck, help="run the evidence and graph checks once for a review wave and write the "
                                          "check entries reviewers copy (LR5 cost trial)")
    s.add_argument("--output")
    s = add("navindex", cmd_navindex, help="regenerate the proposition navigation index; --check fails if stale")
    s.add_argument("--check", action="store_true")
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

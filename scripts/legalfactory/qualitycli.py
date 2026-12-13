"""Command-line handlers for LR7 (inventory, assessments, quality report, retrieval). Registered by legal-factory.py.

Read-only on propositions and review results. `assess-finalise` writes one new append-only assessment file;
`inventory`, `quality` and `retrieval-index` write generated reports. No model calls and no network."""
import collections
import datetime
import json
import pathlib
import sys

from . import graph as graph_mod, inventory, policy as policy_mod, protocol, quality, queue, results as results_mod

QUALITY_DIR = "docs/legal-knowledge/review/quality"


def _today():
    return datetime.date.today().isoformat()


def context(root, as_of, evidence=True, snap=None):
    """Snapshot with graph and evidence verdicts, results, assessments, domains and the projection. `snap`: an
    already revalidated snapshot (the remote executor's own), used as given."""
    if snap is None:
        snap = queue.snapshot(root, with_commit=True)
        graph_ok, _ = queue.validate_graph(snap["raw"])
        evidence_ok = queue.validate_evidence(root, snap["raw"], snap["sources"], snap["digestFn"]) if evidence else None
        snap = queue.revalidate(snap, graph_ok, evidence_ok)
    plain = results_mod.plain(snap["results"])
    domains = quality.load_domains(root)
    entries, errors = quality.load_assessments(root, domains)
    dup = graph_mod.similarity_candidates(snap["raw"])["pairs"]
    dup_ids = frozenset(i for pair in dup for i in pair["ids"])
    projection = quality.project_corpus(snap, plain, entries, as_of, domains, duplicate_ids=dup_ids)
    return {"snap": snap, "results": plain, "domains": domains, "entries": entries, "errors": errors,
            "projection": projection, "asOf": as_of}


def cmd_inventory(root, args):
    ctx = context(root, args.as_of or _today(), evidence=not args.skip_evidence_validation)
    inv = inventory.build(ctx["snap"], ctx["projection"], ctx["snap"]["baseCommit"])
    out = pathlib.Path(root) / (args.output or inventory.OUTPUT)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(inventory.dumps(inv))
    print(json.dumps(inv["counts"], sort_keys=True))
    return 0


def cmd_assess_template(root, args):
    snap = queue.snapshot(root)
    items = []
    for pid in args.ids:
        if pid not in snap["records"]:
            sys.exit(f"unknown proposition {pid}")
        rec = snap["records"][pid]
        deps = {r["target"]: snap["records"][r["target"]]["digest"] for r in rec["relationships"]
                if r["type"] in protocol.DEPENDENCY_TYPES and r["target"] in snap["records"]}
        item = {"propositionId": pid, "propositionSha256": rec["digest"], "digestVersion": protocol.DIGEST_VERSION,
                "dependencyDigests": deps, "dimensions": {}, "remediation": "NONE", "passages": [], "findings": []}
        if rec["status"] == "REJECTED":
            item["rejection"] = {"category": "UNKNOWN", "rationale": ""}
        items.append(item)
    data = {"schemaVersion": quality.ASSESSMENT_VERSION, "items": items}
    raw = json.dumps(data, ensure_ascii=False, indent=1) + "\n"
    if args.output:
        pathlib.Path(args.output).write_text(raw, encoding="utf-8")
    else:
        print(raw, end="")
    return 0


def cmd_assess_finalise(root, args):
    """Bind a draft to the current digests, check independence and write docs/.../assessments/<id>.json."""
    root = pathlib.Path(root)
    draft = json.loads(pathlib.Path(args.draft).read_bytes())
    snap = queue.snapshot(root, with_commit=True)
    plain = results_mod.plain(snap["results"])
    problems = []
    for item in draft.get("items", []):
        pid = item.get("propositionId")
        rec = snap["records"].get(pid)
        if rec is None:
            problems.append(f"{pid}: unknown proposition")
            continue
        if item.get("propositionSha256") != rec["digest"]:
            problems.append(f"{pid}: digest changed since the template (stale); assess the current revision")
        for t, d in item.get("dependencyDigests", {}).items():
            if snap["records"].get(t, {}).get("digest") != d:
                problems.append(f"{pid}: dependency {t} changed")
        if args.session in protocol.writers(plain, pid, rec["digest"]):
            problems.append(f"{pid}: session {args.session} wrote this revision and cannot assess it")
    record = {
        "schemaVersion": quality.ASSESSMENT_VERSION, "assessmentId": "",
        "assessor": {"family": args.family, "sessionId": args.session},
        "baseCommit": snap["baseCommit"], "asOf": args.as_of or _today(),
        "policyVersion": policy_mod.current()["policyVersion"],
        "startedAt": args.started_at, "completedAt": args.completed_at
        or datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "items": draft.get("items", []),
    }
    if draft.get("notes"):
        record["notes"] = draft["notes"]
    record = quality.finalise(record)
    try:
        quality.validate_assessment(record, quality.load_domains(root))
    except quality.AssessmentError as error:
        problems.append(str(error))
    if problems:
        for p in problems:
            print(f"assess-finalise: {p}", file=sys.stderr)
        return 1
    out = root / quality.ASSESSMENTS / f"{record['assessmentId']}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"wrote {out.relative_to(root)} ({len(record['items'])} item(s))")
    return 0


def report(ctx):
    """Deterministic quality metrics with explicit denominators and unknowns."""
    snap, proj = ctx["snap"], ctx["projection"]
    records = snap["records"]
    active = [p for p in sorted(records) if records[p]["lifecycle"] == "ACTIVE"]
    dims = {}
    for name in quality.DIMENSIONS:
        c = collections.Counter(proj[p]["dimensions"][name]["value"] for p in active)
        basis = collections.Counter(proj[p]["dimensions"][name]["basis"] for p in active)
        dims[name] = {"denominator": len(active), "values": dict(sorted(c.items())), "basis": dict(sorted(basis.items()))}
    rel = {d: dict(sorted(collections.Counter(proj[p]["productRelevance"][d]["value"] for p in active).items()))
           for d in ctx["domains"]}
    modes = collections.Counter(proj[p]["mode"] for p in sorted(records))
    by_prio_mode = collections.defaultdict(collections.Counter)
    for p in sorted(records):
        by_prio_mode[records[p]["gatePriority"]][proj[p]["mode"]] += 1
    rejected = [p for p in records if records[p]["status"] == "REJECTED"]
    verified = [p for p in rejected if (proj[p]["rejection"] or {}).get("verified")]
    suggestion = {r["id"]: r["suggestion"]["category"] for r in inventory.build(snap)["records"]}
    ready = [p for p in records if records[p]["ready"]]
    ready_open = [p for p in ready if proj[p]["openMaterialFindings"] or proj[p]["assessmentMaterialFindings"]]
    ready_stale = [p for p in ready if proj[p]["reviewStatus"] == "STALE"]
    ready_evidence = [p for p in ready if records[p]["structural"] != "PASS"]
    reasons = collections.Counter()
    for p in records:
        if proj[p]["mode"] == "RESTRICTED":
            for r in proj[p]["modeReasons"]:
                reasons[r.split(":")[0].split(" (")[0]] += 1
    p0p1 = [p for p in rejected if records[p]["gatePriority"] in ("P0", "P1")]
    return {
        "reportVersion": "1.0.0", "asOf": ctx["asOf"], "baseCommit": snap["baseCommit"],
        "propositions": len(records), "active": len(active),
        "dimensions": dims, "productRelevance": rel,
        "reviewStatus": dict(sorted(collections.Counter(proj[p]["reviewStatus"] for p in records).items())),
        "retrievalModes": dict(sorted(modes.items())),
        "retrievalModesByPriority": {k: dict(sorted(v.items())) for k, v in sorted(by_prio_mode.items())},
        "restrictedReasons": dict(reasons.most_common()),
        "rejected": {
            "total": len(rejected), "verifiedClassification": len(verified),
            "suggestedOnly": len(rejected) - len(verified),
            "unknownReason": sum(1 for p in rejected if p not in verified and suggestion.get(p) == "UNKNOWN"),
            "verifiedCategories": dict(sorted(collections.Counter(proj[p]["rejection"]["category"] for p in verified).items())),
            "verifiedLegalDefects": sum(1 for p in verified if proj[p]["rejection"]["legalDefect"]),
            "p0p1": len(p0p1), "p0p1Verified": sum(1 for p in p0p1 if p in verified),
            "accountedFor": len(rejected),  # every rejected ID has a verified or a suggested (possibly UNKNOWN) class
        },
        "factoryReady": {
            "total": len(ready), "withOpenMaterialFindings": len(ready_open), "staleReviews": len(ready_stale),
            "evidenceNotPassing": len(ready_evidence),
        },
        "assessments": {"files": len(ctx["entries"]), "invalidFiles": len(ctx["errors"]),
                        "records": sum(1 for p in records if proj[p]["assessments"]),
                        "stale": sum(1 for p in records if proj[p]["staleAssessments"] and not proj[p]["assessments"]),
                        "conflicts": sum(1 for p in records if proj[p]["conflicts"]),
                        "assessmentMaterialFindings": sum(proj[p]["assessmentMaterialFindings"] for p in records)},
        "note": "Raw proposition count and reduced rejection count are not performance targets. Correctness coverage "
                "is not measured accuracy; see the LR7 audit reports for residual defect rates.",
    }


def markdown(rep):
    lines = ["# LR7 quality report", "",
             f"Generated by `python3 scripts/legal-factory.py quality`; as of {rep['asOf']}, base commit "
             f"`{rep['baseCommit']}`. Do not edit by hand. {rep['note']}", "",
             f"Propositions: {rep['propositions']} ({rep['active']} active). Denominator for dimensions: active records.", "",
             "## Dimensions", "", "| Dimension | Values | Basis |", "|---|---|---|"]
    for name, d in rep["dimensions"].items():
        lines.append(f"| {name} | " + ", ".join(f"{k} {v}" for k, v in d["values"].items()) + " | "
                     + ", ".join(f"{k} {v}" for k, v in d["basis"].items()) + " |")
    lines += ["", "## Product relevance (active records)", "", "| Domain | Values |", "|---|---|"]
    for dom, v in rep["productRelevance"].items():
        lines.append(f"| {dom} | " + ", ".join(f"{k} {n}" for k, n in v.items()) + " |")
    lines += ["", "## Retrieval modes", "", "| Priority | " + " | ".join(quality.RETRIEVAL_MODES) + " |",
              "|---|" + "---:|" * len(quality.RETRIEVAL_MODES)]
    for prio, v in rep["retrievalModesByPriority"].items():
        lines.append(f"| {prio} | " + " | ".join(str(v.get(m, 0)) for m in quality.RETRIEVAL_MODES) + " |")
    lines.append("| all | " + " | ".join(str(rep["retrievalModes"].get(m, 0)) for m in quality.RETRIEVAL_MODES) + " |")
    lines += ["", "Restricted reasons (a record may have several): " + "; ".join(
        f"{k} {v}" for k, v in rep["restrictedReasons"].items()) + ".", "",
              "## Review status", "", ", ".join(f"{k} {v}" for k, v in rep["reviewStatus"].items()) + ".", "",
              "## Rejected records", ""]
    r = rep["rejected"]
    lines += [f"- Total {r['total']}, all accounted for: {r['verifiedClassification']} with a verified classification, "
              f"{r['suggestedOnly']} with a triage suggestion only ({r['unknownReason']} UNKNOWN).",
              f"- P0/P1: {r['p0p1']}, of which {r['p0p1Verified']} independently verified.",
              "- Verified categories: " + (", ".join(f"{k} {v}" for k, v in r["verifiedCategories"].items()) or "none")
              + f"; verified legal defects {r['verifiedLegalDefects']}.", "",
              "## Factory-ready gates", ""]
    f = rep["factoryReady"]
    lines += [f"- Factory-ready: {f['total']}; with open material findings {f['withOpenMaterialFindings']}; stale reviews "
              f"{f['staleReviews']}; evidence not passing {f['evidenceNotPassing']}.", "",
              "## Assessments", ""]
    a = rep["assessments"]
    lines += [f"- Files {a['files']} (invalid {a['invalidFiles']}); records assessed {a['records']}; only stale {a['stale']}; "
              f"records with conflicts {a['conflicts']}; material findings in assessments {a['assessmentMaterialFindings']}.", ""]
    return "\n".join(lines)


def cmd_quality(root, args):
    ctx = context(root, args.as_of or _today(), evidence=not args.skip_evidence_validation)
    rep = report(ctx)
    for e in ctx["errors"]:
        print(f"invalid assessment {e['file']}: {e['error']}", file=sys.stderr)
    if args.output_dir:
        out = pathlib.Path(root) / args.output_dir
        out.mkdir(parents=True, exist_ok=True)
        (out / "quality-report.json").write_text(json.dumps(rep, ensure_ascii=False, sort_keys=True, indent=1) + "\n",
                                                 encoding="utf-8")
        (out / "quality-report.md").write_text(markdown(rep) + "\n", encoding="utf-8")
    print(json.dumps({k: rep[k] for k in ("retrievalModes", "rejected", "factoryReady", "assessments")}, sort_keys=True))
    return 1 if ctx["errors"] else 0


def register(add):
    """Add the LR7 subcommands to legal-factory.py's parser. `add(name, fn, **kw)` returns the subparser."""
    root = pathlib.Path(__file__).resolve().parents[2]

    def bind(fn):
        return lambda args: fn(root, args)

    s = add("inventory", bind(cmd_inventory), help="LR7-A read-only inventory of REJECTED records with triage suggestions")
    s.add_argument("--output")
    s.add_argument("--as-of")
    s.add_argument("--skip-evidence-validation", action="store_true")
    s = add("assess-template", bind(cmd_assess_template), help="skeleton assessment items bound to current digests")
    s.add_argument("--ids", nargs="+", required=True)
    s.add_argument("--output")
    s = add("assess-finalise", bind(cmd_assess_finalise), help="validate a draft and write an append-only assessment")
    s.add_argument("draft")
    s.add_argument("--family", required=True, choices=protocol.FAMILIES)
    s.add_argument("--session", required=True)
    s.add_argument("--started-at", required=True, help="RFC 3339 time the assessment started")
    s.add_argument("--completed-at")
    s.add_argument("--as-of")
    s = add("quality", bind(cmd_quality), help="LR7 quality projection metrics; exit 1 on invalid assessments")
    s.add_argument("--as-of")
    s.add_argument("--output-dir", help=f"write quality-report.json and .md (for example {QUALITY_DIR})")
    s.add_argument("--skip-evidence-validation", action="store_true")
    from . import retrieval
    retrieval.register(add, bind)

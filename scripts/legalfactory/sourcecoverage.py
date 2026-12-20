"""Read-only coverage of known legal dependencies, not of the entire body of Belgian law."""
import collections
import hashlib
import json
import pathlib
import re
import subprocess
from urllib.parse import urlsplit, parse_qs

from . import coverage, graph, protocol, quality, queue, rejection_inventory

PRIMARY = {"LEGISLATION", "CAO", "CASE_LAW"}
AUTHORITATIVE = {"VERIFIED", "FUTURE_EFFECTIVE", "SUPERSEDED"}
REVIEWED = {"YIELDED_CLAIMS", "NO_RELEVANT_CLAIM", "CONTEXT_ONLY", "DUPLICATE"}
RELEVANT = {"DIRECT", "CONDITIONAL", "INDIRECT"}
NOTICE = ("Measured coverage of registered sources, recorded propositions and known dependencies only. "
          "The universe of applicable Belgian and European legislation has not been established; "
          "completeness is UNKNOWN. A downloaded or indexed text is not proof of legal force.")


def metric(yes, no, unknown, denominator):
    total = yes + no + unknown
    return {"count": yes, "notCovered": no, "unknown": unknown, "denominator": total,
            "denominatorDefinition": denominator, "percentage": round(100 * yes / total, 2) if total else None}


def states(values, denominator):
    c = collections.Counter(values)
    return metric(c[True], c[False], c[None], denominator)


def instrument(row):
    """Only explicit publisher identifiers; never deduplicate titles or infer identity from file names."""
    if row.get("authority") not in {"LEGISLATION", "CAO"}:
        return None
    u = urlsplit(row.get("url") or "")
    host, path = u.hostname or "", u.path
    if host in {"www.ejustice.just.fgov.be", "ejustice.just.fgov.be"}:
        m = re.search(r"/eli/[^/]+/\d{4}/\d{2}/\d{2}/(\d{4}[A-Za-z0-9]\d{5})(?:/|$)", path)
        if m:
            return "BE:NUMAC:" + m[1].upper()
    if host in {"eur-lex.europa.eu", "publications.europa.eu"}:
        candidates = [parse_qs(u.query).get("uri", [""])[0], path.rsplit("/", 1)[-1]]
        for candidate in candidates:
            m = re.fullmatch(r"(?:CELEX:)?(3\d{4}[RLD]\d{4})(?:/.*)?", candidate, re.I)
            if m:
                return "EU:CELEX:" + m[1].upper()
            m = re.fullmatch(r"(?:CELEX:)?0(\d{4}[RLD]\d{4})-\d{8}", candidate, re.I)
            if m:
                return "EU:CELEX:3" + m[1].upper()
    return None


def manifest(root):
    # The same authoritative register used by legal-index.py; no network.
    return json.loads(subprocess.check_output(["node", "scripts/legal-sources.ts", "manifest"], cwd=root))


def cached_passages(root, sid, expected, reviewed, cache_dir):
    path = root / coverage.PASSAGES / (sid + ".jsonl")
    if not path.is_file():
        return 0, 0
    data = path.read_bytes()
    key = hashlib.sha256(data + b"\0" + json.dumps(sorted(reviewed)).encode() + b"\0coverage-v1").hexdigest()
    cached = cache_dir / (key + ".json") if cache_dir else None
    if cached and cached.is_file():
        try:
            n, r = json.loads(cached.read_text())
            if type(n) is int and type(r) is int and 0 <= r <= n and n == expected:
                return n, r
        except (ValueError, OSError, TypeError):
            pass
    ids = {json.loads(line)["id"] for line in data.splitlines() if line.strip()}
    value = len(ids), len(ids & reviewed)
    if cached:
        cached.write_text(json.dumps(value))
    return value


def add_reviewed_passages(observed, snapshot, register, reviewed):
    """Bind observations once per review result, before intersecting actual passage IDs."""
    if not reviewed:
        return
    for sid, digest in snapshot.items():
        if digest and digest == register.get(sid, {}).get("sha256"):
            observed[sid].update(reviewed)


def build(root, projection, *, source_manifest=None, raw=None, entries=None, cache_dir=None):
    root = pathlib.Path(root)
    if cache_dir:
        cache_dir = pathlib.Path(cache_dir)
        cache_dir.mkdir(parents=True, exist_ok=True)
    register = {r["id"]: r for r in coverage.read_registry(root) or []}
    listed = {r["id"]: r for r in (manifest(root) if source_manifest is None else source_manifest)}
    raw = raw if raw is not None else {p.stem: json.loads(p.read_bytes())
                                        for p in (root / queue.PROP_DIR).glob("lk-*.json")}
    rows = {r["propositionId"]: r for r in projection["records"]}
    digests = {pid: r["propositionDigest"] for pid, r in rows.items()}
    if set(raw) != set(rows):
        raise ValueError("coverage input must match the LR7 proposition cohort")
    if projection.get("corpusDigest") and (projection["corpusDigest"] != queue.sha(sorted(digests.items())) or
            any(queue.review_module().proposition_digest(raw[pid]) != digest for pid, digest in digests.items())):
        raise ValueError("projection corpus binding mismatch")
    if entries is None:
        entries, errors = rejection_inventory._load_results(root)
    else:
        errors = []
    observed = collections.defaultdict(set)
    unresolved = collections.defaultdict(lambda: {"propositions": set(), "materialFindings": set()})
    blocked, conflicts = set(), set()
    for name, result in entries:
        if result["completedAt"][:10] > projection["asOf"] or result["phase"] == "IMPROVEMENT":
            continue
        snapshot = {s["sourceId"]: s["sourceSha256"] for s in result.get("sourceSnapshot", [])}
        reviewed_passages = set()
        for item in result["items"]:
            pid = item["propositionId"]
            if pid not in digests or item["inputSha256"] != digests[pid]:
                continue
            reviewed_passages.update(p["passageId"] for p in item["passages"] if p["outcome"] in REVIEWED)
            for label in item.get("unreadSources", []):
                blocked.add(pid)
                key = ("sourceId", label) if label in listed else ("unresolvedName", label)
                unresolved[key]["propositions"].add(pid)
            for f in item["findings"]:
                if f["resolution"] != "OPEN" or f["severity"] not in protocol.BLOCKING:
                    continue
                if f.get("missingSource"):
                    blocked.add(pid)
                    key = ("sourceId", f["missingSource"]) if f["missingSource"] in listed else ("unresolvedName", f["missingSource"])
                    unresolved[key]["propositions"].add(pid)
                    unresolved[key]["materialFindings"].add((name, pid, f["id"]))
        # Later intersect with actual current passage IDs of each bound source.
        add_reviewed_passages(observed, snapshot, register, reviewed_passages)
    sources = {}
    instruments = collections.defaultdict(list)
    for sid, row in sorted(listed.items()):
        index = register.get(sid)
        file = row.get("file")
        downloaded = bool(file and row.get("sha256") and (root / "legal-sources" / file).is_file())
        matching = bool(downloaded and index and index.get("sha256") == row.get("sha256"))
        n, reviewed = cached_passages(root, sid, index.get("passages") if index else None,
                                      observed[sid] if matching else set(), cache_dir)
        indexed = bool(matching and n and n == index.get("passages"))
        complete_index = indexed and index.get("extraction") == "EXTRACTED"
        ident = instrument(row)
        if ident and row.get("status") in AUTHORITATIVE:
            instruments[ident].append(sid)
        sources[sid] = {"downloaded": downloaded, "indexed": indexed, "completeIndex": complete_index,
                        "passages": n if indexed else 0, "reviewedPassages": reviewed if indexed else 0,
                        "authority": row.get("authority"), "status": row.get("status"), "instrumentId": ident}
    edges = collections.defaultdict(set)
    reverse = collections.defaultdict(set)
    for pid, p in raw.items():
        for edge in p.get("relationships", []):
            typ, target = edge["type"], edge["target"]
            if typ in graph.DEPENDENCY:
                edges[typ].add((pid, target))
                reverse[target].add(pid)
                if typ in {"EXCEPTION_TO", "DEFINES", "AMENDS", "IMPLEMENTS"}:
                    reverse[pid].add(target)
    missing_links = set()
    unresolved_refs = collections.defaultdict(set)
    evidence_refs = set()
    primary = {}
    for pid, p in raw.items():
        for ref in p.get("unresolvedReferences", []):
            typ, label = ref["type"], ref["citation"]
            if typ in graph.DEPENDENCY:
                unresolved_refs[typ].add((pid, ref.get("sourceId", ""), label))
                key = ("sourceId", ref["sourceId"]) if ref.get("sourceId") else ("unresolvedName", label)
                unresolved[key]["propositions"].add(pid)
        ev = p.get("evidence", [])
        valid_primary = False
        for e in ev:
            sid, sha = e["sourceId"], e["sourceSha256"]
            evidence_refs.add((pid, sid, sha))
            s = sources.get(sid)
            if not s or not s["indexed"] or register.get(sid, {}).get("sha256") != sha:
                missing_links.add((pid, sid, sha))
                unresolved[("sourceId", sid)]["propositions"].add(pid)
            if (s and s["indexed"] and s["authority"] in PRIMARY and s["status"] in AUTHORITATIVE
                    and register.get(sid, {}).get("sha256") == sha):
                valid_primary = True
        r = rows[pid]
        primary[pid] = (True if valid_primary and r["evidenceValidation"] == "PASS"
                        and r["dimensions"]["evidenceCompleteness"] == "COMPLETE"
                        else False if r["evidenceValidation"] == "FAIL" or
                        r["dimensions"]["evidenceCompleteness"] in {"MISSING", "PARTIAL", "CONTRADICTORY"}
                        else None)
        if r["dimensions"]["evidenceCompleteness"] == "CONTRADICTORY" or any(
                c["dimension"] in {"evidenceCompleteness", "legalForce"} and c.get("reason") == "DISAGREEMENT" for c in r["conflicts"]):
            conflicts.add(pid)
    all_edges = set().union(*edges.values()) if edges else set()
    relevant = {pid for pid, r in rows.items() if r["productRelevance"].get("construction") in RELEVANT}
    def edge_coverage(pairs, gaps):
        outcomes = [False if b not in raw else True if rows[b]["graphValidation"] == "PASS" else None
                    for a, b in pairs]
        return states(outcomes + [False] * len(gaps),
                      "Recorded proposition relationship pairs plus explicit unresolved references; not undiscovered instruments")
    def force(pid):
        return True if rows[pid]["dimensions"]["legalForce"] != "UNKNOWN" else None
    def temporal(pid):
        r = rows[pid]
        # Same-day validity alone is not evidence of an interval.
        if any(quality.assessment_current(a, projection["asOf"]) and a["asOf"] != projection["asOf"]
               for a in r["assessments"]):
            return True
        return None
    def cohort(ids):
        return {"propositions": len(ids),
                "primaryEvidence": states((primary[p] for p in ids), "Propositions in this cohort"),
                "verifiedLegalForce": states((force(p) for p in ids), "Propositions in this cohort"),
                "crossDateTemporalValidity": states((temporal(p) for p in ids), "Propositions in this cohort"),
                "blockedByMissingOrUnreadSources": len(set(ids) & blocked)}
    for (kind, label), item in unresolved.items():
        todo = list(item["propositions"])
        seen = set(todo)
        while todo:
            for pid in reverse[todo.pop()] - seen:
                if pid in raw:
                    seen.add(pid)
                    todo.append(pid)
        item["potentiallyAffected"] = seen
    ranking = [{"identityKind": k, "source": s, "directPropositionIds": sorted(v["propositions"]),
                "potentiallyAffectedPropositionIds": sorted(v["potentiallyAffected"]),
                "constructionPropositions": len(v["potentiallyAffected"] & relevant),
                "materialFindings": len(v["materialFindings"])}
               for (k, s), v in unresolved.items()]
    ranking.sort(key=lambda r: (-r["constructionPropositions"], -r["materialFindings"],
                                -len(r["potentiallyAffectedPropositionIds"]), r["identityKind"], r["source"]))
    legislation = [s for s in sources.values() if s["authority"] in {"LEGISLATION", "CAO"}]
    reviewed_count = sum(s["reviewedPassages"] for s in sources.values())
    passages = sum(s["passages"] for s in sources.values())
    return {"version": "1.0.0", "notice": NOTICE, "confirmedCompleteness": "UNKNOWN",
            "asOf": projection["asOf"], "baseCommit": projection.get("baseCommit"),
            "corpusDigest": projection.get("corpusDigest"), "sourceRegistryDigest": projection.get("sourceRegistryDigest"),
            "evidenceValidationPerformed": projection.get("evidenceValidationPerformed"),
            "uniqueAuthoritativeInstruments": {"confirmedIdentifierCount": len(instruments),
                "identifiers": dict(sorted(instruments.items())),
                "registeredLegislationAndCAOSourceRows": len(legislation),
                "identityCoverage": states((True if s["instrumentId"] and s["status"] in AUTHORITATIVE else None
                                            for s in legislation), "Registered legislation and CAO source rows")},
            "metrics": {
                "downloaded": states((s["downloaded"] for s in sources.values()), "Registered source rows"),
                "indexed": states((s["indexed"] for s in sources.values()), "Registered source rows"),
                "indexedOfDownloaded": states((s["indexed"] for s in sources.values() if s["downloaded"]), "Downloaded source rows"),
                "fullyReviewedSources": states((s["reviewedPassages"] == s["passages"] if s["completeIndex"] else None
                                                for s in sources.values()), "Registered source rows"),
                "passageReview": metric(reviewed_count, passages - reviewed_count, 0, "Indexed passages with matching source digest"),
                "primaryEvidence": cohort(rows)["primaryEvidence"],
                "propositionDependencies": edge_coverage(all_edges, set().union(*unresolved_refs.values()) if unresolved_refs else set()),
                "sourceDependencyBindings": metric(len(evidence_refs)-len(missing_links), len(missing_links), 0,
                                                   "Distinct proposition/source/version evidence bindings"),
                "knownAmendmentLinks": edge_coverage(edges["AMENDS"], unresolved_refs["AMENDS"]),
                "knownImplementingLinks": edge_coverage(edges["IMPLEMENTS"], unresolved_refs["IMPLEMENTS"]),
                "verifiedLegalForce": cohort(rows)["verifiedLegalForce"],
                "crossDateTemporalValidity": cohort(rows)["crossDateTemporalValidity"],
                "missingSourceBindings": metric(len(missing_links), len(evidence_refs)-len(missing_links), 0,
                                                "Distinct proposition/source/version evidence bindings"),
                "sourceConflictPropositions": metric(len(conflicts), 0, len(rows)-len(conflicts), "All recorded propositions; absence of a conflict is not verified"),
                "sourceBlockedPropositions": metric(len(blocked), 0, len(rows)-len(blocked), "All recorded propositions; absence of a blocker is not verified"),
            },
            "amendmentChainCompleteness": "UNKNOWN", "implementingLegislationCompleteness": "UNKNOWN",
            "missingPropositionTargets": sorted({b for a,b in all_edges if b not in raw}),
            "unresolvedReferences": {k: [list(v) for v in sorted(values)] for k, values in sorted(unresolved_refs.items())},
            "missingSourceBindings": [list(x) for x in sorted(missing_links)],
            "sourceBlockedPropositionIds": sorted(blocked), "conflictPropositionIds": sorted(conflicts),
            "construction": cohort(relevant),
            "constructionRelevanceCoverage": states((None if r["productRelevance"].get("construction", "UNKNOWN") == "UNKNOWN" else True for r in rows.values()), "All recorded propositions"),
            "constructionRelevanceUnknown": sum(r["productRelevance"].get("construction", "UNKNOWN") == "UNKNOWN" for r in rows.values()),
            "historical": cohort({p for p,r in rows.items() if r["lifecycle"] == "HISTORICAL" or
                                    r["dimensions"]["legalForce"] in {"REPEALED", "EXPIRED", "ANNULLED"}}),
            "futureSectors": {d: cohort({p for p,r in rows.items() if r["productRelevance"].get(d) in RELEVANT})
                              for d, status in projection["domains"].items() if status == "CANDIDATE"},
            "priorities": ranking, "sources": sources,
            "diagnostics": {"invalidResultFiles": len(errors), "unregisteredIndexRows": sorted(set(register)-set(listed))}}


def markdown(report):
    lines = ["# Legal source coverage", "", report["notice"], "",
             "As of: " + report["asOf"], "",
             "Confirmed distinct authoritative instrument identifiers: " + str(report["uniqueAuthoritativeInstruments"]["confirmedIdentifierCount"]),
             "", "| Indicator | Count | Denominator | Unknown | Coverage | Population |",
             "|---|---:|---:|---:|---:|---|"]
    for key, m in report["metrics"].items():
        pct = "UNKNOWN" if m["percentage"] is None else str(m["percentage"]) + "%"
        lines.append(f"| {key} | {m['count']} | {m['denominator']} | {m['unknown']} | {pct} | {m['denominatorDefinition']} |")
    lines += ["", "## Highest-impact known source blockers", "",
              "| Source | Direct propositions | Potential construction impact | Material findings |",
              "|---|---:|---:|---:|"]
    for p in report["priorities"][:30]:
        label = p["source"].replace("|", "&#124;").replace("\n", " ")
        lines.append(f"| {label} | {len(p['directPropositionIds'])} | {p['constructionPropositions']} | {p['materialFindings']} |")
    lines += ["", "Potential impact is a review priority, not a guarantee of unblocking. "
              "Amendment-chain and implementing-instrument completeness remain UNKNOWN.", "",
              "## Cohorts", "", "| Cohort | Propositions | Primary evidence | Verified force | Cross-date validity |",
              "|---|---:|---:|---:|---:|"]
    for label, c in [("construction", report["construction"]), ("historical", report["historical"]), *report["futureSectors"].items()]:
        lines.append(f"| {label} | {c['propositions']} | {c['primaryEvidence']['count']} | {c['verifiedLegalForce']['count']} | {c['crossDateTemporalValidity']['count']} |")
    return "\n".join(lines) + "\n"


def files(report):
    return {"legal-source-coverage.json": coverage.dumps(report),
            "legal-source-coverage.md": markdown(report).encode("utf-8")}

"""Independent, append-only reconciliation of exact same-phase review histories.

A record explains historical disagreement; it never replaces a review, assessment,
finding, temporal attestation, or retrieval decision. Only authenticated Factory
publications with fresh exact bindings count in reconciliation diagnostics.
"""
import hashlib
import json
import pathlib
import re

from . import policy, protocol, queue

DIRECTORY = "docs/legal-knowledge/review/history-reconciliations"
ID = re.compile(r"hr-[0-9a-f]{64}")
PHASES = {"INITIAL_REVIEW", "FINAL_REVIEW"}
OUTCOMES = {"JUSTIFIED_DIFFERENCE", "VERIFIED_RECONCILIATION", "UNRESOLVED"}
DIMENSIONS = {"TEMPORAL_APPLICABILITY", "ACTOR", "JURISDICTION", "SCOPE",
              "LEGISLATIVE_VERSION", "EVIDENCE_AVAILABILITY", "REVIEW_PHASE",
              "LEGAL_INTERPRETATION", "MATERIALITY", "REMEDIATION_STRATEGY"}
VERSION = "1.0.0"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def record_id(record):
    return "hr-" + queue.sha(record)


def selectors(value, name="targets"):
    require(isinstance(value, list) and 1 <= len(value) <= 10, f"{name}: select 1 to 10 propositions")
    require(all(isinstance(x, dict) and set(x) == {"propositionId", "phase"}
                and isinstance(x["propositionId"], str) and protocol.PROP_ID.fullmatch(x["propositionId"])
                and x["phase"] in PHASES for x in value), f"{name}: invalid proposition or review phase")
    require(len({x["propositionId"] for x in value}) == len(value), "duplicate proposition in package")
    return sorted(value, key=lambda x: x["propositionId"])


def targets(root, snap, selected, session=None):
    """Pin all current-digest same-phase results, their exact sidecars and live dependencies.

    Historical source snapshots remain inside the bound result/assessment digests.
    Current source bindings are a separate inventory, never substituted into history.
    """
    from . import quality
    root = pathlib.Path(root)
    raw = snap["raw"]
    digests = {pid: rec["digest"] for pid, rec in snap["records"].items()}
    wanted = {(x["propositionId"], x["phase"]) for x in selected}
    by_key = {key: [] for key in wanted}
    indexed = {f"{queue.RESULTS}/{name}": r for name, r in snap["results"]}
    policies = policy.load(root / quality.REVIEW / "policy")
    current = policy.current(policies)
    incoming = quality.dependency_incoming(raw)
    registry = queue.read_sources(root)
    for ref, result in indexed.items():
        for item in result["items"]:
            pid = item["propositionId"]
            key = (pid, result["phase"])
            if key in wanted and item["inputSha256"] == digests.get(pid):
                version = protocol.result_policy(result)
                require(version in policies, f"{ref}: unknown original policy")
                by_key[key].append((ref, result, item))
    selected_refs = {(pid, ref) for (pid, _), group in by_key.items() for ref, _, _ in group}
    sidecars = {}
    for path in sorted((root / quality.ASSESSMENTS).glob("*.json")):
        try:
            a = json.loads(path.read_bytes())
        except (ValueError, OSError):
            continue  # invalid unrelated history remains visible in quality diagnostics
        if not isinstance(a, dict):
            continue
        key = (a.get("propositionId"), a.get("resultReference"))
        if key not in selected_refs:
            continue
        pid, ref = key
        if a.get("propositionDigest") != digests[pid]:
            continue
        require(not path.is_symlink() and path.stem == quality.assessment_id(a)
                and a.get("resultSha256") == queue.sha(indexed[ref])
                and a.get("reviewerSession") == indexed[ref]["actor"]["sessionId"]
                and a.get("policyVersion") in policies, f"{path.name}: invalid assessment provenance")
        sidecars.setdefault(key, []).append({
            "assessmentId": path.stem, "assessmentSha256": queue.sha(a),
            "resultReference": ref, "policySha256": queue.sha(policies[a["policyVersion"]]),
        })
    output = []
    for pid, phase in sorted(wanted):
        group = sorted(by_key[(pid, phase)], key=lambda x: x[0])
        require(pid in raw and len({i["disposition"] for _, _, i in group}) > 1,
                f"{pid}: no current-digest same-phase disposition disagreement")
        original_sessions = {r["actor"]["sessionId"] for _, r, _ in group}
        require(session is None or (session not in original_sessions and
                session not in protocol.writers(indexed.values(), pid, digests[pid])),
                f"{pid}: reconciliation reviewer is not independent")
        extras = {dep for _, _, item in group for dep in item.get("dependencyDigests", {})}
        deps = quality.dependencies(raw, digests, pid, extras, incoming=incoming)
        source_hashes = {}
        for ident in (pid, *deps):
            for evidence in raw.get(ident, {}).get("evidence", []):
                source_hashes.setdefault(evidence["sourceId"], set()).add(evidence.get("sourceSha256"))
        sources = {}
        for sid, expected in sorted(source_hashes.items()):
            src = registry.get(sid, {})
            h = src.get("sha256")
            sources[sid] = h if (h and protocol.SHA.fullmatch(h) and expected == {h}
                                 and src.get("status") == "VERIFIED") else None
        output.append({
            "propositionId": pid, "propositionDigest": digests[pid], "digestVersion": protocol.DIGEST_VERSION,
            "phase": phase, "policyVersion": current["policyVersion"], "policySha256": queue.sha(current),
            "dependencyDigests": deps, "sourceDigests": sources,
            "results": [{"reference": ref, "resultSha256": queue.sha(r), "itemSha256": queue.sha(item),
                         "reviewerSession": r["actor"]["sessionId"], "disposition": item["disposition"],
                         "completedAt": r["completedAt"],
                         "policySha256": queue.sha(policies[protocol.result_policy(r)])}
                        for ref, r, item in group],
            "assessments": sorted([a for ref, _, _ in group for a in sidecars.get((pid, ref), [])],
                                  key=lambda a: a["assessmentId"]),
        })
    return output


def nonblank(value):
    return isinstance(value, str) and 0 < len(value.strip()) <= 20000


def validate_shape(record):
    fields = {"schemaVersion", "target", "packageId", "fence", "reviewerSession", "reviewerFamily",
              "reviewedOn", "outcome", "differenceDimensions", "scope", "conclusion", "comparisons",
              "evidence", "blockers"}
    require(isinstance(record, dict) and set(record) == fields and record["schemaVersion"] == VERSION,
            "invalid reconciliation contract")
    t = record["target"]
    target_fields = {"propositionId", "propositionDigest", "digestVersion", "phase", "policyVersion",
                     "policySha256", "dependencyDigests", "sourceDigests", "results", "assessments"}
    require(isinstance(t, dict) and set(t) == target_fields, "invalid target")
    require(isinstance(t["propositionId"], str) and protocol.PROP_ID.fullmatch(t["propositionId"])
            and isinstance(t["propositionDigest"], str) and protocol.SHA.fullmatch(t["propositionDigest"])
            and t["digestVersion"] == protocol.DIGEST_VERSION and t["phase"] in PHASES,
            "invalid proposition or phase binding")
    require(isinstance(t["results"], list) and len(t["results"]) >= 2
            and all(isinstance(r, dict) and set(r) == {"reference", "resultSha256", "itemSha256",
                    "reviewerSession", "disposition", "policySha256", "completedAt"} for r in t["results"]),
            "invalid original result bindings")
    refs = {r["reference"] for r in t["results"]}
    require(len(refs) == len(t["results"]) and len({r["disposition"] for r in t["results"]}) > 1,
            "target must bind distinct disagreeing results")
    require(isinstance(t["assessments"], list) and isinstance(t["dependencyDigests"], dict)
            and isinstance(t["sourceDigests"], dict), "invalid assessment, source or dependency bindings")
    require(isinstance(record["packageId"], str) and protocol.PACKAGE.fullmatch(record["packageId"])
            and type(record["fence"]) is int and record["fence"] > 0
            and nonblank(record["reviewerSession"]) and nonblank(record["reviewerFamily"]), "invalid reviewer fence")
    require(isinstance(record["reviewedOn"], str), "missing review date")
    from . import quality
    reviewed = quality.day(record["reviewedOn"])
    require(all(reviewed >= protocol._instant(r["completedAt"]).date() for r in t["results"]),
            "reconciliation predates an original review")
    require(record["outcome"] in OUTCOMES and nonblank(record["scope"]) and nonblank(record["conclusion"]),
            "invalid outcome or missing legal reasoning")
    dims = record["differenceDimensions"]
    require(isinstance(dims, list) and dims and len(set(dims)) == len(dims) and set(dims) <= DIMENSIONS,
            "identify explicit disagreement dimensions")
    comparisons = record["comparisons"]
    require(isinstance(comparisons, dict) and set(comparisons) == refs
            and all(nonblank(v) for v in comparisons.values()), "explain every original result")
    blockers = record["blockers"]
    require(isinstance(blockers, list) and all(nonblank(x) for x in blockers), "invalid blockers")
    evidence = record["evidence"]
    require(isinstance(evidence, list) and len(evidence) <= 100 and all(isinstance(e, dict)
            and set(e) == {"sourceId", "sourceSha256", "versionId", "passageId", "passageSha256", "provision"}
            and all(isinstance(v, str) for v in e.values()) and nonblank(e["provision"])
            for e in evidence), "invalid exact evidence bindings")
    require(len({e["passageId"] for e in evidence}) == len(evidence), "duplicate evidence passage")
    if record["outcome"] == "UNRESOLVED":
        require(blockers, "unresolved reconciliation must retain blockers")
    else:
        require(evidence and not blockers, "verified reconciliation requires evidence and no reconciliation blockers")
        require(all(t["dependencyDigests"].values()) and all(t["sourceDigests"].values()),
                "incomplete current dependency or source bindings")


def validate_records(root, snap, records, as_of, *, index=None):
    """Revalidate exact history and evidence on the pinned checkout. No legal inference.

    index: passage rows already read from this same checkout (see passage_rows), or None to read them.
    """
    from . import quality
    root = pathlib.Path(root)
    for r in records:
        validate_shape(r)
    selected = [{"propositionId": r["target"]["propositionId"], "phase": r["target"]["phase"]} for r in records]
    expected = {(t["propositionId"], t["phase"]): t for t in targets(root, snap, selected)}
    current = policy.current(policy.load(root / quality.REVIEW / "policy"))
    indexed = [r for _, r in snap["results"]]
    evidence = [e for r in records for e in r["evidence"]]
    bindings = evidence_bindings(root, [dict(passageId=e["passageId"], provision=e["provision"])
                                       for e in evidence], index=index) if evidence else {}
    for r in records:
        t = r["target"]
        pid, digest = t["propositionId"], t["propositionDigest"]
        require(t == expected[(pid, t["phase"])], "history, policy, source or dependency binding changed")
        session = r["reviewerSession"]
        require(session not in {x["reviewerSession"] for x in t["results"]}
                and session not in protocol.writers(indexed, pid, digest)
                and r["reviewerFamily"] in current["qualifyingFamilies"], "reviewer is not independent or qualified")
        require(quality.day(r["reviewedOn"]) <= quality.day(as_of), "review date in the future")
        relevant = False
        for e in r["evidence"]:
            expected_evidence = dict(bindings[e["passageId"]], provision=e["provision"])
            require(e == expected_evidence, "authoritative passage, version or digest not verified")
            relevant |= e["sourceId"] in t["sourceDigests"]
        if r["outcome"] != "UNRESOLVED":
            require(relevant, "verified reconciliation must cite at least one bound proposition/dependency source")


def passage_rows(root, records):
    """Read the cited passages of many records in one pass over the passage files."""
    from . import quality
    rows = {e["passageId"]: None for r in records for e in r["evidence"]}
    if rows:
        quality.index_passages(pathlib.Path(root), rows)
    return rows


def evidence_bindings(root, requested, *, index=None):
    """Prepare exact authoritative passage/byte bindings, not a legal conclusion.

    A caller still reads the actual passage/context and independently reasons
    about applicability. The same binding calculation is used at submission.
    """
    from . import quality
    root = pathlib.Path(root)
    passages = {e["passageId"]: None for e in requested}
    if not passages:
        return {}
    registry = queue.read_sources(root)
    if index is None:
        quality.index_passages(root, passages)
    else:
        passages = {pid: index.get(pid) for pid in passages}
    sources = {}
    for line in (root / queue.SOURCES).read_text(encoding="utf-8").splitlines():
        if line.strip():
            row = json.loads(line)
            sources[row["id"]] = row
    archive_hashes, bindings = {}, {}
    for e in requested:
        pid = e["passageId"]
        if pid in bindings:
            continue
        row = passages[pid]
        require(isinstance(row, dict), f"{pid}: passage missing")
        sid = row.get("source")
        binding = {"passageId": pid, "sourceId": sid, "sourceSha256": row.get("sourceSha256"),
                   "versionId": row.get("versionId"), "provision": e["provision"],
                   "passageSha256": queue.sha(row)}
        require(quality.exact_temporal_evidence(binding, registry, passages),
                f"{pid}: authoritative passage or version unverified")
        name = sources[sid].get("file")
        require(isinstance(name, str) and pathlib.PurePosixPath(name).name == name,
                f"{sid}: invalid archive file identity")
        path = root / "legal-sources" / name
        require(path.is_file() and not path.is_symlink(), f"{sid}: source archive missing")
        if sid not in archive_hashes:
            with path.open("rb") as stream:
                archive_hashes[sid] = hashlib.file_digest(stream, "sha256").hexdigest()
        require(archive_hashes[sid] == binding["sourceSha256"], f"{sid}: source archive digest mismatch")
        bindings[pid] = binding
    return bindings


def report(root, snap, as_of, authenticate=None):
    """Count only fresh authenticated outcomes. Conflicting records are never voted on.

    Offline reports retain structural inventory but do not claim verified closure.
    """
    entries, invalid, authenticated = [], [], []
    groups = {}
    for path in sorted((pathlib.Path(root) / DIRECTORY).glob("*.json")):
        try:
            r = json.loads(path.read_bytes())
            validate_shape(r)
            require(not path.is_symlink() and path.stem == record_id(r), "record identity mismatch")
        except (ValueError, KeyError, TypeError, OSError) as exc:
            invalid.append({"id": path.stem, "reason": str(exc)})
            continue
        row = {"id": path.stem, "propositionId": r["target"]["propositionId"],
               "phase": r["target"]["phase"], "targetSha256": queue.sha(r["target"]),
               "outcome": r["outcome"], "authenticated": False, "current": False}
        entries.append(row)
        if authenticate is None or not authenticate(path, r):
            continue
        row["authenticated"] = True
        authenticated.append((row, r))
    try:
        # Every record cites passages of this one checkout; reading all passage files per record takes seconds.
        index = passage_rows(root, [r for _, r in authenticated])
    except (ValueError, KeyError, TypeError, OSError):
        index = None  # let each record report its own blocker
    for row, r in authenticated:
        try:
            validate_records(root, snap, [r], as_of, index=index)
        except (ValueError, KeyError, TypeError, OSError) as exc:
            row["blocker"] = str(exc)
            continue
        row["current"] = True
        groups.setdefault(row["targetSha256"], []).append(r)
    counts = {"publishedReconciliationRecords": len(entries) + len(invalid),
              "invalidReconciliationRecords": len(invalid),
              "reconciliationAuthenticationNotPerformedRecords": len(entries) if authenticate is None else 0,
              "reconciliationAuthenticationFailedRecords": sum(not x["authenticated"] for x in entries) if authenticate is not None else 0,
              "authenticatedReconciliationRecords": sum(x["authenticated"] for x in entries),
              "authenticatedNoncurrentReconciliationRecords": sum(x["authenticated"] and not x["current"] for x in entries),
              "authenticatedCurrentReconciliationRecords": sum(x["current"] for x in entries),
              "justifiedHistoryDifferences": 0, "verifiedHistoryReconciliations": 0,
              "unresolvedHistoryReconciliations": 0, "disputedHistoryReconciliations": 0}
    for records in groups.values():
        judgments = {(r["outcome"], r["conclusion"]) for r in records}
        if len(judgments) != 1:
            counts["disputedHistoryReconciliations"] += 1
            counts["unresolvedHistoryReconciliations"] += 1
        else:
            outcome = records[0]["outcome"]
            counts[{"JUSTIFIED_DIFFERENCE": "justifiedHistoryDifferences",
                    "VERIFIED_RECONCILIATION": "verifiedHistoryReconciliations",
                    "UNRESOLVED": "unresolvedHistoryReconciliations"}[outcome]] += 1
    return {"entries": entries, "invalid": invalid, "counts": counts,
            "publicationAuthenticationPerformed": authenticate is not None}

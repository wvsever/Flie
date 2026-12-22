"""Read-only amendment impact between two pinned corpus snapshots.

Mechanical text and dependency evidence is not semantic legal equivalence.
Never modifies assessments or grants reuse, acceptance or retrieval eligibility.
"""
import argparse
import collections
import json
import pathlib
import re

from . import quality, queue, source_dependencies as sd

REGISTRY = "docs/legal-knowledge/generated/sources.jsonl"
MUTATIONS = {"AMENDS", "REPLACES", "REPEALS", "IMPLEMENTS", "COMMENCEMENT",
             "APPLICATION", "TRANSITIONAL", "EXCEPTION", "DEFINITION",
             "DELEGATED_ACT", "IMPLEMENTING_ACT"}


def registry(root):
    rows = [json.loads(line) for line in (root / REGISTRY).read_text(encoding="utf-8").splitlines()
            if line.strip()]
    result = {r["id"]: r for r in rows}
    if len(result) != len(rows):
        raise ValueError("duplicate source ID")
    return result


def source_signature(row):
    if row is None:
        return None
    return tuple(row.get(k) for k in ("sha256", "authority", "status", "file", "title",
                                      "extraction", "passages"))


def changed_sources(before, after):
    return {sid for sid in before.keys() | after.keys()
            if source_signature(before.get(sid)) != source_signature(after.get(sid))}


def verified_digest(row):
    return (row is not None and row.get("status") == "VERIFIED"
            and row.get("authority") in sd.AUTHORITIES
            and bool(re.fullmatch(r"[a-f0-9]{64}", row.get("sha256") or "")))


def archive_catalog(root, source):
    """Regenerate passage identities from hash-checked archived bytes.

    Group the entire exact article, including all paragraphs and versions.
    No fuzzy locator matching, no equality claim based only on quoted fragments.
    """
    if not verified_digest(source) or source.get("extraction") != "EXTRACTED":
        return None
    try:
        blocks, _, state = sd.idx.load_source(root, source)
        if state != "EXTRACTED":
            return None
        rows = sd.idx.passages(source, blocks)
        path = root / "docs/legal-knowledge/generated/passages" / (source["id"] + ".jsonl")
        indexed = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines()]
        expected = [{k: v for k, v in row.items() if k not in sd.idx.PASSAGE_DROPPED}
                    for row in rows]
        if indexed != expected or len(rows) != source.get("passages"):
            return None
        by_passage, groups = {}, collections.defaultdict(list)
        for row in rows:
            article = row["article"]
            if not article:
                continue
            by_passage[row["id"]] = article
            groups[article].append({
                "paragraph": row["paragraph"], "versionId": row["versionId"],
                "versionStart": row["versionStart"], "versionEnd": row["versionEnd"],
                "kind": row["kind"],
                "text": [b.text for b in blocks[row["firstBlock"] - 1:row["lastBlock"]]],
            })
        return {"passages": by_passage,
                "articles": {key: queue.sha(value) for key, value in groups.items()}}
    except (OSError, ValueError, TypeError, KeyError):
        return None


def provision_changes(old, new, passages):
    """Return exact indexed article comparison, not a legal continuity decision."""
    if old is None or new is None:
        return [], ["ARCHIVE_OR_INDEX_UNVERIFIED"]
    if not passages:
        return [], ["NO_BOUND_PROVISION_LOCATOR"]
    rows, unknown = [], set()
    for passage in sorted(passages):
        article = old["passages"].get(passage)
        if not article or article not in old["articles"]:
            unknown.add("OLD_PROVISION_LOCATOR_UNKNOWN")
            continue
        before = old["articles"][article]
        after = new["articles"].get(article)
        if after is None:
            unknown.add("PROVISION_REMOVED_OR_RENUMBERED")
        rows.append({"passageId": passage, "article": article, "beforeSha256": before,
                     "afterSha256": after,
                     "status": ("LOCATOR_MISSING" if after is None else
                                "IDENTICAL_INDEXED_ARTICLE" if before == after else
                                "INDEXED_ARTICLE_CHANGED")})
    return rows, sorted(unknown)


def dependency_impact(reports, changed):
    """Conservative source-level candidate closure across both versions.

    An amendment may target an unchanged archived instrument. Any incoming
    uncertain target candidates are included, never resolved by guesswork.
    """
    reverse = collections.defaultdict(set)
    signals = collections.defaultdict(set)
    unscoped = set()
    # Re-resolution of a reference (e.g. acquisition of an alternate version)
    # can change its target without changing the source bytes.
    signatures = collections.defaultdict(set)
    appearances = collections.Counter()
    for report in reports:
        for edge in report["edges"]:
            appearances[edge["id"]] += 1
            signatures[edge["id"]].add(sd.encode(edge["target"]))
    revised = {key for key, values in signatures.items()
               if len(values) > 1 or appearances[key] != len(reports)}
    for report in reports:
        for diagnostic in report["diagnostics"]:
            if diagnostic.get("sourceId") in changed and diagnostic["code"] in {
                    "SOURCE_SCAN_FAILED", "SOURCE_NOT_ARCHIVED", "MANUAL_REVIEW",
                    "EXTRACTED_WITH_GAPS", "NO_COPY"}:
                unscoped.add(diagnostic["sourceId"])
        for edge in report["edges"]:
            origin = edge["from"]["sourceId"]
            target = edge["target"]
            targets = set(target["candidateSourceIds"])
            if target.get("sourceId"):
                targets.add(target["sourceId"])
            for sid in targets - {origin}:
                reverse[sid].add(origin)
            if (origin not in changed and edge["id"] not in revised) or edge["relationship"] not in MUTATIONS:
                continue
            if not targets and edge.get("targetKey") != "self":
                unscoped.add(origin)
            for sid in targets:
                signals[sid].add(edge["id"])
    todo = collections.deque(sorted(changed | signals.keys()))
    reached = set(todo)
    while todo:
        sid = todo.popleft()
        for dependent in sorted(reverse[sid] - reached):
            reached.add(dependent)
            todo.append(dependent)
    return reached, signals, unscoped


def bound_passages(assessment, raw, original, passage_sources):
    """Use only the original reviewed passages and exact-digest proposition evidence."""
    out = collections.defaultdict(set)
    missing = False
    pid = assessment["propositionId"]
    bindings = {**assessment["dependencyDigests"], pid: assessment["propositionDigest"]}
    digest = queue.review_module().proposition_digest
    for ident, expected in bindings.items():
        p = raw.get(ident)
        if p is None or not expected or digest(p) != expected:
            missing = True
            continue
        for e in p.get("evidence", []):
            sid = e["sourceId"]
            if (e.get("sourceSha256") == assessment["sourceDigests"].get(sid)
                    and e.get("passageId") and passage_sources.get(e["passageId"]) == sid):
                out[sid].add(e["passageId"])
            else:
                missing = True
    items = [i for i in original.get("items", []) if i["propositionId"] == pid
             and i["inputSha256"] == assessment["propositionDigest"]]
    if len(items) != 1:
        return out, True
    snapshots = {s["sourceId"]: s["sourceSha256"] for s in original.get("sourceSnapshot", [])}
    for p in items[0].get("passages", []):
        passage = p["passageId"]
        sid = passage_sources.get(passage)
        if (sid and snapshots.get(sid) and
                snapshots[sid] == assessment["sourceDigests"].get(sid)):
            out[sid].add(passage)
        else:
            missing = True
    return out, missing


def classify(assessment, current_digest, current_dependencies, before, after,
             changed, reached, signals, unscoped, passages, catalog, missing=False):
    """Classify recorded impact. All unresolved drift remains fail-closed."""
    reasons, comparisons = set(), []
    affected = False
    pid = assessment["propositionId"]
    if current_digest != assessment["propositionDigest"]:
        reasons.add("PROPOSITION_DIGEST_CHANGED_OR_MISSING")
    if (assessment["dependencyDigests"] != current_dependencies
            or any(not h for h in current_dependencies.values())):
        reasons.add("DEPENDENCY_DIGEST_CHANGED_OR_MISSING")
    if missing:
        reasons.add("ORIGINAL_EVIDENCE_BINDING_INCOMPLETE")
    if unscoped:
        reasons.add("UNSCOPED_CHANGED_LEGISLATIVE_SOURCE")
    bound = assessment["sourceDigests"]
    if not bound:
        reasons.add("NO_SOURCE_BINDINGS")
    for sid, digest in sorted(bound.items()):
        old, new = before.get(sid), after.get(sid)
        if not digest or not old or old.get("sha256") != digest:
            reasons.add("BASELINE_SOURCE_BINDING_MISMATCH")
            if not digest or not new or new.get("sha256") != digest or sid in changed:
                reasons.add("SOURCE_VERSION_CHANGED_OR_MISSING")
            continue
        if not new or new.get("sha256") != digest or sid in changed:
            reasons.add("SOURCE_VERSION_CHANGED_OR_MISSING")
            if verified_digest(old) and verified_digest(new):
                rows, unknown = provision_changes(catalog("before", sid), catalog("after", sid),
                                                  passages.get(sid, set()))
                comparisons.extend(dict(r, sourceId=sid, beforeSourceSha256=digest,
                                        afterSourceSha256=new["sha256"]) for r in rows)
                reasons.update(unknown)
                affected |= any(r["status"] == "INDEXED_ARTICLE_CHANGED" for r in rows)
            else:
                reasons.add("AUTHORITATIVE_VERSION_UNVERIFIED")
        if sid in reached and sid not in changed:
            reasons.add("LEGISLATIVE_DEPENDENCY_IMPACT_CANDIDATE")
        if sid in signals:
            reasons.add("INBOUND_AMENDMENT_OR_APPLICABILITY_CANDIDATE")
    status = ("BOUND_PROVISION_CHANGED" if affected else
              "IMPACT_UNCERTAIN" if reasons else "UNCHANGED_BOUND_INPUTS")
    return {"assessmentId": assessment["id"], "propositionId": pid, "status": status,
            "reasons": sorted(reasons), "provisionComparisons": comparisons,
            "candidateEdgeIds": sorted({edge for sid in bound for edge in signals.get(sid, ())}),
            "requiresImpactReview": status != "UNCHANGED_BOUND_INPUTS",
            "semanticEquivalenceEstablished": False, "authorizesReuse": False}


def summarize(entries):
    counts = collections.Counter(e["status"] for e in entries)
    impacted = [e for e in entries if e["requiresImpactReview"]]
    drift = [e for e in entries if "SOURCE_VERSION_CHANGED_OR_MISSING" in e["reasons"]]
    return {"assessments": len(entries),
            "distinctPropositions": len({e["propositionId"] for e in entries}),
            "boundProvisionChangedAssessments": counts["BOUND_PROVISION_CHANGED"],
            "uncertainAssessments": counts["IMPACT_UNCERTAIN"],
            "unchangedBoundInputAssessments": counts["UNCHANGED_BOUND_INPUTS"],
            "requiresImpactReviewAssessments": len(impacted),
            "requiresImpactReviewPropositions": len({e["propositionId"] for e in impacted}),
            "sourceDriftAssessments": len(drift),
            "sourceDriftWithDetectedProvisionChange": sum(
                e["status"] == "BOUND_PROVISION_CHANGED" for e in drift),
            "semanticReuseAuthorizedAssessments": 0}


def build(before_root, after_root, as_of):
    before_root, after_root = pathlib.Path(before_root), pathlib.Path(after_root)
    before, after = registry(before_root), registry(after_root)
    changed = changed_sources(before, after)
    # Both scans are needed: removal of a historical dependency must not hide it.
    reports = [sd.discover(root) for root in (before_root, after_root)]
    reached, signals, unscoped = dependency_impact(reports, changed)
    baseline = quality.build(before_root, as_of)
    old, new = queue.snapshot(before_root), queue.snapshot(after_root)
    old_passages = quality.index_passages(before_root)
    original_results = {f"{queue.RESULTS}/{name}": result
                        for name, result in quality.rejection_inventory._load_results(before_root)[0]}
    digests = {pid: new["digestFn"](p) for pid, p in new["raw"].items()}
    incoming = quality.dependency_incoming(new["raw"])
    cache = {}

    def catalog(side, sid):
        key = (side, sid)
        if key not in cache:
            root, sources = (before_root, before) if side == "before" else (after_root, after)
            cache[key] = archive_catalog(root, sources.get(sid))
        return cache[key]

    # Keep both versions of candidate relationships, including the precise
    # target locator and the authoritative passage identity, for review.
    edges_by_id = collections.defaultdict(dict)
    for report in reports:
        for edge in report["edges"]:
            if edge["relationship"] in MUTATIONS:
                edges_by_id[edge["id"]][sd.encode(edge)] = edge
    entries = []
    for row in baseline["records"]:
        pid = row["propositionId"]
        for a in row["assessments"]:
            assessment = dict(a, propositionId=pid)
            result = original_results.get(a["resultReference"], {})
            passages, missing = bound_passages(assessment, old["raw"], result, old_passages)
            original = json.loads((before_root / quality.ASSESSMENTS / (a["id"] + ".json")).read_bytes())
            item = next(i for i in result["items"] if i["propositionId"] == pid
                        and i["inputSha256"] == a["propositionDigest"])
            canonical = original["dimensions"].get("uniqueness", {}).get("canonicalId")
            extra = ([canonical] if canonical else []) + list(item.get("dependencyDigests", {}))
            current = quality.dependencies(new["raw"], digests, pid, extra, incoming=incoming)
            entry = classify(assessment, digests.get(pid), current, before, after,
                             changed, reached, signals, unscoped, passages, catalog, missing)
            entry["candidateRelationships"] = [
                {"edgeId": edge_id, "relationship": edge["relationship"],
                 "from": edge["from"], "target": edge["target"],
                 "mentionedDates": edge["mentionedDates"]}
                for edge_id in entry["candidateEdgeIds"]
                for _, edge in sorted(edges_by_id[edge_id].items())]
            entries.append(entry)
    entries.sort(key=lambda e: (e["propositionId"], e["assessmentId"]))
    return {"schemaVersion": "1.0.0", "purpose": "AMENDMENT_IMPACT_DIAGNOSTICS_ONLY",
            "asOf": as_of, "beforeCommit": queue.base_commit(before_root),
            "afterCommit": queue.base_commit(after_root),
            "beforeRegistrySha256": sd.digest((before_root / REGISTRY).read_bytes()),
            "afterRegistrySha256": sd.digest((after_root / REGISTRY).read_bytes()),
            "changedSourceIds": sorted(changed), "candidateImpactedSourceIds": sorted(reached),
            "unscopedChangedSourceIds": sorted(unscoped),
            "invalidBaselineAssessmentsExcluded": baseline["summary"]["invalidAssessments"],
            "counts": summarize(entries), "entries": entries,
            "note": "Scope is structurally validated baseline assessments and recorded sources. "
                    "Unchanged bound inputs are not verified legal continuity; changed sources "
                    "cannot be reused without independently verified semantic equivalence."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--before", type=pathlib.Path, required=True)
    parser.add_argument("--after", type=pathlib.Path, required=True)
    parser.add_argument("--as-of", required=True)
    parser.add_argument("--output", type=pathlib.Path, required=True)
    args = parser.parse_args()
    args.output.write_text(json.dumps(build(args.before, args.after, args.as_of),
                                     sort_keys=True, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()

"""Exact source/passage bindings for authoritative retrieval output."""
import json
import pathlib

from . import quality, queue


def bind(result, proposition, registry, indexed):
    """Return exact indexed references or reasons; never infer a missing version.

    Empty versionId is the existing explicit archive-snapshot representation,
    distinct from a publisher version or a missing identifier.
    """
    refs = set(result["evidence"])
    by_pointer = {}
    for e in proposition.get("evidence", []):
        pointer = f"{e.get('sourceId')}#{e.get('passageId')}"
        if pointer in refs:
            by_pointer.setdefault(pointer, []).append(e)
    reasons, bindings = [], []
    for pointer in sorted(refs):
        candidates = by_pointer.get(pointer, [])
        for e in candidates:
            if not quality.exact_temporal_evidence(e, registry, indexed):
                reasons.append("PASSAGE_BINDING_UNVERIFIED:" + pointer)
                continue
            row = indexed[e["passageId"]]
            bindings.append({
                "evidenceId": e["id"], "sourceId": e["sourceId"],
                "sourceSha256": e["sourceSha256"], "passageId": e["passageId"],
                "versionId": e["versionId"], "passageSha256": queue.sha(row),
                "authority": row["authority"],
                "bindingKind": ("INDEXED_ARCHIVE_SNAPSHOT" if e["versionId"] == ""
                                else "INDEXED_PUBLISHER_VERSION"),
            })
        if not candidates:
            reasons.append("PASSAGE_BINDING_MISSING:" + pointer)
    if not bindings:
        reasons.append("EXACT_AUTHORITATIVE_PASSAGE_REQUIRED")
    return sorted(bindings, key=lambda x: (x["sourceId"], x["passageId"], x["evidenceId"])), sorted(set(reasons))


def attach(root, results, registry):
    """Enrich provisional successes in one indexed passage scan, fail closed.

    The caller must supply a freshly evidence-validated projection and results
    produced by the strict eligibility gate. Non-authoritative rows are untouched.
    """
    root = pathlib.Path(root)
    candidates = [r for r in results if r["authoritative"]]
    if not candidates:
        return results
    propositions = {}
    indexed = {}
    digest = queue.review_module().proposition_digest
    for result in candidates:
        pid = result["id"]
        proposition = json.loads((root / queue.PROP_DIR / f"{pid}.json").read_bytes())
        quality.require(proposition["id"] == pid and digest(proposition) == result["digest"],
                        "proposition changed during trusted retrieval")
        propositions[pid] = proposition
        for e in proposition.get("evidence", []):
            if f"{e.get('sourceId')}#{e.get('passageId')}" in result["evidence"] and e.get("passageId"):
                indexed[e["passageId"]] = None
    quality.index_passages(root, indexed)
    for result in candidates:
        bindings, reasons = bind(result, propositions[result["id"]], registry, indexed)
        if reasons:
            result.update(authoritative=False, classification="INSUFFICIENT_VERIFICATION",
                          eligibilityReasons=reasons)
            for key in ("title", "applicabilityScope", "evidence", "assessments", "regulatoryIds"):
                result.pop(key, None)
        else:
            result["passageBindings"] = bindings
    return results

"""Immutable operational legal-research bundles. No rule generation or runtime approval."""
import argparse
import collections
import datetime
import hashlib
import json
import pathlib
import re
import subprocess
import time

from . import applicability, quality, retrieval, trusted_retrieval

SCHEMA = "flie-legal-distribution-v2"
PAGE_SIZE = 20
MAX_OBJECT_BYTES = 131072
MAX_PAGES = 512
DIGEST = re.compile(r"[0-9a-f]{64}")
ID = re.compile(r"lk-[0-9a-f-]{36}")
KIND = re.compile(r"[a-z_]{1,40}")


def encode(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False).encode("utf-8")


def sha(data):
    return hashlib.sha256(data).hexdigest()


def _put(objects, value):
    data = encode(value)
    if len(data) > MAX_OBJECT_BYTES:
        raise ValueError("distribution object exceeds byte budget")
    digest = sha(data)
    objects[digest] = data
    return digest


def _bundle(meta, rows, trusted, approved=None):
    """Internal projection adapter. Only called with fresh evidence-validated retrieval output."""
    as_of = meta["asOf"]
    if datetime.date.fromisoformat(as_of).isoformat() != as_of:
        raise ValueError("noncanonical date")
    if (meta["evidenceValidationPerformed"] is not True
            or "construction" not in meta["committedDomains"]
            or not re.fullmatch(r"[0-9a-f]{40}", meta["baseCommit"] or "")
            or not all(DIGEST.fullmatch(meta[k]) for k in ("corpusDigest", "sourceRegistryDigest"))):
        raise ValueError("unverified projection provenance")
    objects, groups, seen = {}, collections.defaultdict(list), set()
    approved = approved or {}
    withheld = 0
    counts = dict.fromkeys(retrieval.MODES, 0)
    for row in sorted(rows, key=lambda r: r["id"]):
        pid, digest, kind = row["id"], row["digest"], row["kind"]
        if pid in seen or not ID.fullmatch(pid) or not DIGEST.fullmatch(digest):
            raise ValueError("invalid or duplicate proposition identity")
        seen.add(pid)
        mode, reasons, force, basis = retrieval.mode(row, as_of, "construction", tuple(meta["committedDomains"]))
        counts[mode] += 1
        # The operational surface deliberately does not distribute restricted, contextual,
        # historical or excluded propositions. Their research remains in the Factory.
        if mode != "ACTIONABLE":
            continue
        verified = trusted.get(pid)
        if not verified or verified.get("authoritative") is not True:
            withheld += 1
            continue
        if verified["digest"] != digest or verified["asOf"] != as_of:
            raise ValueError("trusted eligibility binding mismatch")
        if not KIND.fullmatch(kind) or not verified["evidence"]:
            raise ValueError("actionable record lacks kind or evidence")
        summary = {k: row[k] for k in ("id", "digest", "kind", "title", "actor", "jurisdiction")}
        detail = dict(summary, action=row["action"], sourceReferences=sorted(set(verified["evidence"])),
                      applicabilityScope=row["applicabilityScope"], eligibilityReasons=reasons,
                      legalForce=force, legalForceBasis=basis, applicability="UNKNOWN",
                      unresolvedInformation=["SCENARIO_APPLICABILITY_NOT_EVALUATED",
                                             "DIGEST_BOUND_EXECUTABLE_RULE_NOT_AVAILABLE"])
        # A compact provenance object is loaded only with the detail, never the index.
        detail["verifiedScope"] = verified["applicabilityScope"]
        detail["assessmentProvenance"] = verified["assessments"]
        mapping = approved.get(pid)
        if mapping is not None:
            if mapping["provenance"]["propositionDigest"] != digest:
                raise ValueError("approved mapping binding mismatch")
            detail["approvedEvaluation"] = mapping
            detail["unresolvedInformation"] = ["SCENARIO_FACTS_REQUIRED"]
        groups[kind].append(dict(summary, detailDigest=_put(objects, detail)))
    partitions = []
    for kind, entries in sorted(groups.items()):
        pages = [_put(objects, entries[i:i + PAGE_SIZE]) for i in range(0, len(entries), PAGE_SIZE)]
        partitions.append({"kind": kind, "pages": pages})
    if sum(len(p["pages"]) for p in partitions) > MAX_PAGES:
        raise ValueError("manifest page budget exceeded")
    manifest = dict(schema=SCHEMA, domain="construction", asOf=as_of, baseCommit=meta["baseCommit"],
                    corpusDigest=meta["corpusDigest"], sourceRegistryDigest=meta["sourceRegistryDigest"],
                    policyVersion=meta["policyVersion"], retrievalVersion=meta["retrievalVersion"],
                    counts=counts, withheldActionable=withheld, partitions=partitions,
                    trustedRetrievalVersion=trusted_retrieval.VERSION, applicabilityVersion=applicability.VERSION,
                    notice="Research candidates only; not a scenario decision or compliance certification.")
    version = _put(objects, manifest)
    return version, objects


def _git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], text=True).strip()


def build(root, as_of):
    """Read only a clean pinned checkout, never accept a caller-supplied eligibility report."""
    root = pathlib.Path(root).resolve()
    head = _git(root, "rev-parse", "HEAD")
    if _git(root, "status", "--porcelain", "--untracked-files=all"):
        raise ValueError("distribution requires a clean checkout")
    cache = root / retrieval.EVIDENCE_CACHE
    cache.parent.mkdir(parents=True, exist_ok=True)
    report = quality.build(root, as_of, evidence_cache=cache)
    version, objects = from_fresh_report(root, report)
    if report["baseCommit"] != head or _git(root, "rev-parse", "HEAD") != head or _git(
            root, "status", "--porcelain", "--untracked-files=all"):
        raise ValueError("checkout changed during projection")
    return version, objects


def from_fresh_report(root, report):
    """Internal use only, in the same process that ran evidence-validating quality.build."""
    root = pathlib.Path(root).resolve()
    if report["baseCommit"] != _git(root, "rev-parse", "HEAD") or _git(
            root, "status", "--porcelain", "--untracked-files=all"):
        raise ValueError("distribution requires a clean pinned checkout")
    as_of = report["asOf"]
    if (report["invalidAssessments"] or report["invalidResults"] or report["temporalAttestations"]["invalid"]
            or report["historyReconciliations"]["invalid"]):
        raise ValueError("distribution requires a verified projection")
    meta, rows = retrieval._from_fresh_report(root, report)
    trusted = trusted_retrieval.distribution_eligibility(root, report, rows)
    approved = {}
    for rule_id in sorted(applicability.APPROVED_RULES):
        prepared = applicability.prepare(root, rule_id, as_of, (report, meta, rows))
        if "mapping" not in prepared:
            continue
        pid = prepared["provenance"]["propositionId"]
        if pid not in trusted:
            continue
        if pid in approved:
            raise ValueError("ambiguous approved mapping for proposition")
        approved[pid] = prepared
    return _bundle(meta, rows, trusted, approved)


def measure(root, report):
    """Read-only size/context proxy and workload resource envelope for hosted LR7 CI."""
    start = time.perf_counter()
    version, objects = from_fresh_report(root, report)
    manifest = json.loads(objects[version])
    pages = [p for part in manifest["partitions"] for p in part["pages"]]
    detail_ids = [r["detailDigest"] for page in pages for r in json.loads(objects[page])]
    detail_bytes = [len(objects[key]) for key in detail_ids]
    corpus_bytes = sum(p.stat().st_size for p in (pathlib.Path(root) / "docs/legal-knowledge/propositions").glob("lk-*.json"))
    return {"status": "MEASURED", "baseCommit": report["baseCommit"], "asOf": report["asOf"],
            "version": version, "researchModeCounts": manifest["counts"],
            "withheldActionable": manifest["withheldActionable"],
            "eligibleExportCandidates": len(detail_ids), "approvedMappings": sum(
                "approvedEvaluation" in json.loads(objects[key]) for key in detail_ids),
            "objects": len(objects), "bundleBytes": sum(map(len, objects.values())),
            "propositionJsonBytes": corpus_bytes, "manifestBytes": len(objects[version]),
            "maximumPageBytes": max((len(objects[key]) for key in pages), default=0),
            "maximumDetailBytes": max(detail_bytes, default=0),
            "buildMilliseconds": round((time.perf_counter() - start) * 1000),
            "contextMetric": "UTF8_BYTES_NOT_MODEL_TOKENS",
            "modelTokens": None, "productionRequests": None, "edgeCpuMilliseconds": None}


def write_objects(directory, objects):
    """Content-addressed files; reuse identical bytes, refuse existing corrupt objects."""
    directory = pathlib.Path(directory)
    directory.mkdir(parents=True, exist_ok=True)
    created = reused = new_bytes = 0
    for digest, data in sorted(objects.items()):
        if sha(data) != digest:
            raise ValueError("object digest mismatch")
        path = directory / digest
        try:
            with path.open("xb") as stream:
                stream.write(data)
            created += 1
            new_bytes += len(data)
        except FileExistsError:
            if path.read_bytes() != data:
                raise ValueError("existing object digest mismatch")
            reused += 1
    return {"createdObjects": created, "reusedObjects": reused, "bundleBytes": sum(map(len, objects.values())),
            "newObjectBytes": new_bytes}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", required=True)
    parser.add_argument("--as-of", required=True)
    parser.add_argument("--output", required=True, help="Object directory outside the checkout")
    args = parser.parse_args()
    root, output = pathlib.Path(args.root).resolve(), pathlib.Path(args.output).resolve()
    if output.is_relative_to(root):
        parser.error("output must be outside the checkout")
    start = time.perf_counter()
    version, objects = build(root, args.as_of)
    metrics = write_objects(output, objects)
    print(json.dumps(dict(metrics, version=version, buildMilliseconds=round((time.perf_counter() - start) * 1000),
                          manifestBytes=len(objects[version])), sort_keys=True))


if __name__ == "__main__":
    main()

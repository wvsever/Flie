"""Read-only, pinned temporal projection regression diagnostics (ADR 0061).

Run from a fresh, clean worktree (Python 3.11+ and pdftotext). Use an
external output path. To compare engine versions, copy this diagnostic file
outside both checkouts and run it against each independently pinned worktree.
The tracked input manifest deliberately errs on the side of non-comparability.

Example (repeat capture with explicit dates or different pinned roots):
  python3 scripts/legalfactory/temporal_regression.py capture --root . \\
      --as-of 2026-12-19 --output /tmp/temporal-baseline.json
  python3 scripts/legalfactory/temporal_regression.py capture --root . \\
      --as-of 2026-12-26 --output /tmp/temporal-day7.json
  python3 scripts/legalfactory/temporal_regression.py compare \\
      --baseline /tmp/temporal-baseline.json --target /tmp/temporal-day7.json
Supply additional --target captures for the 1, 30 and 90 day endpoints.
A hypothetical projection or a reuse-window candidate is not verified future
legal applicability. A historical reconstruction is not an observed past run.
Endpoint retention does not prove uninterrupted validity between endpoints.
The program never writes corpus, attestation or review data; captures are
diagnostics, not signed legal attestations.
"""
import argparse
import collections
import datetime as dt
import hashlib
import json
import pathlib
import subprocess
import sys
import tempfile

VERSION = "1.0.0"
HORIZONS = (1, 7, 30, 90)
DRIFT = frozenset({
    "PROPOSITION_DIGEST_CHANGED", "DEPENDENCY_DIGEST_CHANGED_OR_MISSING",
    "SOURCE_DIGEST_CHANGED_OR_MISSING", "POLICY_CHANGED",
    "SOURCE_OR_DEPENDENCY_BINDING_UNKNOWN", "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED",
    "DEPENDENCY_UNKNOWN", "PASSAGE_MISSING", "SOURCE_UNKNOWN",
})
BOUNDARY = "LEGAL_TRANSITION_CROSSED"
EXPIRY = "TEMPORAL_ATTESTATION_EXPIRED"
METADATA = frozenset({
    "TEMPORAL_COVERAGE_UNKNOWN", "TEMPORAL_VERIFICATION_UNKNOWN",
    "TEMPORAL_EVIDENCE_UNVERIFIED", "TEMPORAL_SOURCE_CONFLICT",
    "TRANSITIONAL_PROVISIONS_REQUIRE_REASSESSMENT", "MISSING_TEMPORAL_METADATA",
})
CORPUS_PATHS = ("docs/legal-knowledge", "legal-sources", "contracts",
                "docs/legal-sources.md", ":(glob)docs/regulations*.md")
ENGINE_PATHS = ("scripts",)


def day(value):
    parsed = dt.date.fromisoformat(value)
    if parsed.isoformat() != value:
        raise ValueError("expected canonical ISO date")
    return parsed


def digest(value):
    encoded = json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    return hashlib.sha256(encoded.encode("utf-8")).hexdigest()


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], timeout=120)


def clean(root):
    if (git(root, "status", "--porcelain", "--untracked-files=all")
            or git(root, "ls-files", "--others", "--ignored", "--exclude-standard",
                   "--", *CORPUS_PATHS, *ENGINE_PATHS)):
        # Python bytecode under scripts is ignored and not an engine input.
        # Avoid creating it in capture (see main).
        raise ValueError("capture requires a clean checkout without ignored input files")


def manifest(root, paths):
    entries = {}
    for entry in git(root, "ls-tree", "-r", "-z", "HEAD", "--", *paths).split(b"\0"):
        if not entry:
            continue
        metadata, name = entry.split(b"\t", 1)
        mode, kind, oid = metadata.decode().split()
        if kind != "blob" or mode not in ("100644", "100755"):
            raise ValueError("unsupported corpus or engine tree entry")
        relative = name.decode("utf-8")
        path = root / relative
        if path.is_symlink() or not path.is_file():
            raise ValueError(f"missing or unsupported checkout input: {relative}")
        # Bind both the committed identity and the actual bytes read by the
        # engine, including differences caused by checkout filters.
        with path.open("rb") as stream:
            worktree_digest = hashlib.file_digest(stream, "sha256").hexdigest()
        entries[relative] = mode + ":" + oid + ":" + worktree_digest
    if not entries:
        raise ValueError("empty input manifest")
    return entries


def snapshot(report, corpus, engine, captured_on, attestation_dates):
    as_of = report["asOf"]
    day(as_of)
    day(captured_on)
    if not report["evidenceValidationPerformed"] or report["ledgerProvided"]:
        raise ValueError("require evidence-validated, ledger-free projection")
    rows = {}
    for record in report["records"]:
        for assessment in record["assessments"]:
            ident = assessment["id"]
            if ident in rows:
                raise ValueError("duplicate assessment ID")
            temporal = assessment.get("temporalValidity") or {}
            reasons = set(assessment["staleReasons"]) | set(temporal.get("reasons", []))
            if (not {"reasons", "boundaries", "evidenceBoundReuseInterval"} <= temporal.keys()
                    or temporal.get("evaluatedAsOf") != as_of
                    or temporal.get("status") not in ("VALID", "REASSESS")):
                reasons.add("MISSING_TEMPORAL_METADATA")
            if temporal.get("status") == "REASSESS" and not reasons:
                reasons.add("MISSING_TEMPORAL_METADATA")
            current = not reasons and temporal.get("status") == "VALID"
            window = temporal.get("evidenceBoundReuseInterval") if current else None
            if window is not None:
                if not (day(window["from"]) <= day(as_of)
                        and (window["until"] is None or day(as_of) < day(window["until"]))):
                    raise ValueError("reuse interval excludes its own projection date")
            rows[ident] = {
                "propositionId": record["propositionId"],
                "current": current, "reasons": sorted(reasons),
                "window": window, "boundaries": temporal.get("boundaries", []),
                "bindingDigest": digest({k: assessment[k] for k in (
                    "propositionDigest", "sourceDigests", "dependencyDigests",
                    "policyVersion", "resultSha256")}),
            }
    attestations = {}
    for entry in report["temporalAttestations"]["entries"]:
        ident = entry["id"]
        if ident in attestations:
            raise ValueError("duplicate attestation ID")
        attestations[ident] = {
            "assessmentId": entry["assessmentId"],
            "verifiedThrough": attestation_dates.get(ident),
            "reasons": sorted(entry["reasons"]),
        }
    payload = {
        "schemaVersion": VERSION, "baseCommit": report["baseCommit"],
        "asOf": as_of, "capturedOn": captured_on,
        "corpusManifest": corpus, "engineManifest": engine,
        "corpusDigest": digest(corpus), "engineDigest": digest(engine),
        "assessmentRows": rows, "attestationRows": attestations,
        "invalidAssessments": report["invalidAssessments"],
        "invalidResults": report["invalidResults"],
        "invalidAttestations": report["temporalAttestations"]["invalid"],
    }
    return {**payload, "snapshotDigest": digest(payload)}


def verify(s):
    if (s["schemaVersion"] != VERSION
            or s["snapshotDigest"] != digest({k: v for k, v in s.items() if k != "snapshotDigest"})
            or s["corpusDigest"] != digest(s["corpusManifest"])
            or s["engineDigest"] != digest(s["engineManifest"])):
        raise ValueError("snapshot digest or schema mismatch")
    day(s["asOf"])
    day(s["capturedOn"])


def observation(s):
    if day(s["asOf"]) > day(s["capturedOn"]):
        return "HYPOTHETICAL_FUTURE"
    if s["asOf"] == s["capturedOn"]:
        return "SAME_DAY_ENGINE_OBSERVATION"
    return "HISTORICAL_RECONSTRUCTION"


def changed_paths(a, b):
    return sorted(k for k in a.keys() | b.keys() if a.get(k) != b.get(k))


def current_ids(s):
    return {k for k, row in s["assessmentRows"].items() if row["current"]}


def propositions(s, ids):
    return {s["assessmentRows"][k]["propositionId"] for k in ids}


def invalid(s):
    return any(s[k] for k in ("invalidAssessments", "invalidResults", "invalidAttestations"))


def compare(before, after, mass_count=10, mass_fraction=0.2):
    verify(before)
    verify(after)
    if day(after["asOf"]) < day(before["asOf"]):
        raise ValueError("projection dates must be nondecreasing")
    if mass_count < 1 or not 0 < mass_fraction <= 1:
        raise ValueError("invalid mass invalidation thresholds")
    same_corpus = before["corpusDigest"] == after["corpusDigest"]
    same_engine = before["engineDigest"] == after["engineDigest"]
    comparable = same_corpus and not invalid(before) and not invalid(after)
    old, new = before["assessmentRows"], after["assessmentRows"]
    baseline, target = current_ids(before), current_ids(after)
    losses = baseline - target
    changes = []
    expired = set()
    expired_assessments = set()
    for ident, att in after["attestationRows"].items():
        previous = before["attestationRows"].get(ident)
        if (previous and previous["assessmentId"] == att["assessmentId"]
                and previous["verifiedThrough"] == att["verifiedThrough"]
                and att["verifiedThrough"] is not None
                and day(before["asOf"]) <= day(att["verifiedThrough"]) < day(after["asOf"])
                and EXPIRY not in previous["reasons"] and EXPIRY in att["reasons"]):
            expired.add(ident)
            expired_assessments.add(att["assessmentId"])
    for ident in sorted(losses):
        a, b = old[ident], new.get(ident)
        reasons = set(b["reasons"]) if b else set()
        crossed = [x for x in a["boundaries"]
                   if day(before["asOf"]) < day(x["date"]) <= day(after["asOf"])]
        window = a["window"]
        # The prior engine must have explicitly bounded reuse at this date.
        # An arbitrary date field or an unverified transition alone is not proof.
        bounded = window is not None and window["until"] is not None and (
            day(before["asOf"]) < day(window["until"]) <= day(after["asOf"]))
        if b is None:
            category = "ASSESSMENT_MISSING"
        elif a["bindingDigest"] != b["bindingDigest"] or reasons & DRIFT:
            category = "EVIDENCE_OR_BINDING_DRIFT_REPORTED"
        elif not same_corpus:
            category = "CORPUS_CHANGED_CAUSE_UNDETERMINED"
        elif same_engine and ident in expired_assessments and reasons == {EXPIRY}:
            category = "ATTESTATION_EXPIRY_REPORTED"
        elif (same_engine and bounded and any(x["date"] == window["until"] for x in crossed)
              and reasons == {BOUNDARY}):
            category = "EXPECTED_RECORDED_LEGAL_BOUNDARY"
        elif reasons & METADATA:
            category = "MISSING_OR_UNVERIFIED_METADATA"
        else:
            category = "UNEXPLAINED_INVALIDATION"
        changes.append({"assessmentId": ident, "propositionId": a["propositionId"],
                        "category": category, "reasons": sorted(reasons),
                        "crossedRecordedBoundaries": crossed})
    counts = dict(sorted(collections.Counter(x["category"] for x in changes).items()))
    unexplained = sum(x["category"] not in (
        "EXPECTED_RECORDED_LEGAL_BOUNDARY", "ATTESTATION_EXPIRY_REPORTED")
        for x in changes)
    fraction = unexplained / len(baseline) if baseline else None
    bp, tp = propositions(before, baseline), propositions(after, target)
    shared = old.keys() & new.keys()
    reason_changes = []
    for ident in sorted(shared):
        previous, current = set(old[ident]["reasons"]), set(new[ident]["reasons"])
        binding_changed = old[ident]["bindingDigest"] != new[ident]["bindingDigest"]
        if previous != current or binding_changed:
            reason_changes.append({"assessmentId": ident, "added": sorted(current - previous),
                                   "removed": sorted(previous - current),
                                   "bindingChanged": binding_changed})
    return {
        "before": before["snapshotDigest"], "after": after["snapshotDigest"],
        "beforeAsOf": before["asOf"], "afterAsOf": after["asOf"],
        "beforeObservation": observation(before),
        "afterObservation": observation(after), "sameCorpus": same_corpus,
        "sameEngine": same_engine, "comparable": comparable,
        "changedCorpusPaths": changed_paths(before["corpusManifest"], after["corpusManifest"]),
        "changedEnginePaths": changed_paths(before["engineManifest"], after["engineManifest"]),
        "invalidInputDiagnostics": {"before": invalid(before), "after": invalid(after)},
        "baselineCurrentAssessments": len(baseline), "targetCurrentAssessments": len(target),
        "retainedAssessments": len(baseline & target), "lostAssessments": len(losses),
        "newlyCurrentAssessments": len(target - baseline),
        "baselineCurrentPropositions": len(bp), "targetCurrentPropositions": len(tp),
        "retainedPropositions": len(bp & tp), "lostPropositions": len(bp - tp),
        "newlyCurrentPropositions": len(tp - bp),
        "lossCategories": counts, "lossDetails": changes,
        "newAssessmentIds": sorted(new.keys() - old.keys()),
        "missingAssessmentIds": sorted(old.keys() - new.keys()),
        "reasonTransitions": reason_changes,
        "newEvidenceDriftAssessmentIds": [x["assessmentId"] for x in reason_changes
                                          if x["bindingChanged"] or set(x["added"]) & DRIFT],
        "newMissingMetadataAssessmentIds": [x["assessmentId"] for x in reason_changes
                                             if set(x["added"]) & METADATA],
        "unexplainedOrUnverifiedLosses": unexplained, "lossFraction": fraction,
        "massInvalidation": ("NOT_COMPARABLE" if not comparable else
                             "NO_BASELINE" if fraction is None else
                             "INVESTIGATE" if unexplained >= mass_count and fraction >= mass_fraction
                             else "BELOW_THRESHOLD"),
        "thresholds": {"minimumAssessments": mass_count, "minimumFraction": mass_fraction},
        "missingMetadataAssessments": sorted(k for k, v in new.items()
                                             if set(v["reasons"]) & METADATA),
        "newlyExpiredAttestationIds": sorted(expired),
        "attestationExpiryReasonChanges": sorted(
            k for k, v in after["attestationRows"].items()
            if EXPIRY in v["reasons"] and k in before["attestationRows"]
            and EXPIRY not in before["attestationRows"][k]["reasons"]),
    }


def persistence(baseline, comparisons):
    verify(baseline)
    valid = current_ids(baseline)
    base_date = day(baseline["asOf"])
    by_date = collections.defaultdict(list)
    for s in comparisons:
        verify(s)
        by_date[s["asOf"]].append(s)
    rows = []
    for days in HORIZONS:
        date = base_date + dt.timedelta(days=days)
        date_text = date.isoformat()
        candidates = set()
        for ident in valid:
            window = baseline["assessmentRows"][ident]["window"]
            if window and (window["until"] is None or date < day(window["until"])):
                candidates.add(ident)
        matches = [s for s in by_date[date_text]
                   if s["corpusDigest"] == baseline["corpusDigest"]
                   and s["engineDigest"] == baseline["engineDigest"]]
        endpoints = []
        for s in sorted(matches, key=lambda x: x["snapshotDigest"]):
            comparable = not invalid(baseline) and not invalid(s)
            retained = valid & current_ids(s)
            endpoints.append({
                "snapshotDigest": s["snapshotDigest"], "observation": observation(s),
                "comparable": comparable,
                "retainedAssessments": len(retained) if comparable else None,
                "retainedPropositions": len(propositions(baseline, retained)) if comparable else None,
                "assessmentRetentionFraction": len(retained) / len(valid) if comparable and valid else None,
            })
        rows.append({
            "days": days, "asOf": date_text, "baselineObservation": observation(baseline),
            "baselineAssessments": len(valid),
            "baselinePropositions": len(propositions(baseline, valid)),
            "conditionalWindowCandidates": len(candidates) if not invalid(baseline) else None,
            "conditionalWindowPropositions": len(propositions(baseline, candidates)) if not invalid(baseline) else None,
            "windowCandidateFraction": len(candidates) / len(valid) if valid and not invalid(baseline) else None,
            "baselineAttestationsExpiringBeforeDate": sorted(
                k for k, v in baseline["attestationRows"].items()
                if v["verifiedThrough"] is not None
                and base_date <= day(v["verifiedThrough"]) < date),
            "endpointProjections": endpoints,
        })
    return rows


def capture(root, as_of):
    root = pathlib.Path(root).resolve()
    sys.dont_write_bytecode = True
    captured_on = dt.datetime.now(dt.timezone.utc).date().isoformat()
    clean(root)
    commit = git(root, "rev-parse", "HEAD").decode().strip()
    corpus = manifest(root, CORPUS_PATHS)
    engine = manifest(root, ENGINE_PATHS)
    engine["@python"] = sys.version
    try:
        version = subprocess.run(["pdftotext", "-v"], capture_output=True, check=True, timeout=10)
        engine["@pdftotext"] = (version.stdout + version.stderr).decode("utf-8").strip()
    except (OSError, subprocess.SubprocessError):
        engine["@pdftotext"] = "UNAVAILABLE"
    # Import the engine from the pinned checkout, not from the diagnostic tool's checkout.
    sys.path.insert(0, str(root / "scripts"))
    from legalfactory import quality, temporal_attestation

    with tempfile.TemporaryDirectory(prefix="flie-temporal-regression-") as directory:
        report = quality.build(root, as_of, evidence_cache=pathlib.Path(directory) / "evidence-cache.json")
    if report["baseCommit"] != commit:
        raise ValueError("projection commit changed during capture")
    sidecars, _ = temporal_attestation.read_sidecars(root)
    dates = {path.stem: att.get("verifiedThrough") for path, att in sidecars}
    clean(root)
    if git(root, "rev-parse", "HEAD").decode().strip() != commit:
        raise ValueError("checkout changed during capture")
    if dt.datetime.now(dt.timezone.utc).date().isoformat() != captured_on:
        raise ValueError("capture crossed UTC midnight; repeat on one observation date")
    return snapshot(report, corpus, engine, captured_on, dates)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    s = sub.add_parser("capture", help="evaluate an explicit date on a clean pinned checkout")
    s.add_argument("--root", type=pathlib.Path, required=True)
    s.add_argument("--as-of", required=True)
    s.add_argument("--output", type=pathlib.Path, required=True)
    s = sub.add_parser("compare", help="compare captures and calculate conditional horizon coverage")
    s.add_argument("--baseline", type=pathlib.Path, required=True)
    s.add_argument("--target", type=pathlib.Path, action="append", required=True)
    s.add_argument("--mass-count", type=int, default=10)
    s.add_argument("--mass-fraction", type=float, default=0.2)
    args = parser.parse_args(argv)
    sys.dont_write_bytecode = True
    if args.command == "capture":
        day(args.as_of)
        if args.output.resolve().is_relative_to(args.root.resolve()):
            parser.error("output must be outside the repository")
        result = capture(args.root, args.as_of)
        with args.output.open("x", encoding="utf-8") as stream:
            json.dump(result, stream, indent=2, sort_keys=True)
            stream.write("\n")
        return int(invalid(result))
    baseline = json.loads(args.baseline.read_bytes())
    targets = sorted((json.loads(p.read_bytes()) for p in args.target),
                     key=lambda s: (s["asOf"], s["snapshotDigest"]))
    comparisons = [compare(baseline, s, args.mass_count, args.mass_fraction) for s in targets]
    successive = [compare(a, b, args.mass_count, args.mass_fraction)
                  for a, b in zip(targets, targets[1:]) if a["asOf"] < b["asOf"]]
    print(json.dumps({
        "schemaVersion": VERSION, "purpose": "DIAGNOSTICS_ONLY",
        "verifiedFutureApplicability": False,
        "persistenceMeaning": "Endpoint retention is not continuous or future legal applicability.",
        "comparisons": comparisons, "successiveComparisons": successive,
        "persistence": persistence(baseline, targets),
    }, indent=2, sort_keys=True))
    return int(any(c["massInvalidation"] == "INVESTIGATE" or not c["comparable"] for c in comparisons + successive))


if __name__ == "__main__":
    sys.exit(main())

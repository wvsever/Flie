"""Read-only chronological LR7 lifecycle audit; never grants review or retrieval readiness."""
import argparse
import collections
import datetime
import json
import pathlib

from . import protocol, quality, queue, rejection_inventory

STAGES = ("CLASSIFICATION", "REASSESSMENT", "REMEDIATION", "INDEPENDENT_ACCEPTANCE")


def instant(value):
    return protocol._when(value, "lifecycle completion").astimezone(datetime.timezone.utc)


def counts(values):
    return dict(sorted(collections.Counter(values).items()))


def audit(projection, history, anchor):
    """Use only protocol-validated result history and the validated quality projection.

    Event identity is proposition, exact result reference/digest and explicit stage.
    Repeated sidecars are not additional lifecycle events. Dates describe recorded
    review completion, not publication time or historical validity transitions.
    """
    if projection["invalidResults"] or projection["invalidAssessments"]:
        raise ValueError("invalid lifecycle inputs")
    if not projection["evidenceValidationPerformed"]:
        raise ValueError("lifecycle audit requires evidence-validated projection")
    as_of = datetime.date.fromisoformat(projection["asOf"])
    cutoff = instant(anchor)
    rows = projection["records"]
    ids = {r["propositionId"] for r in rows}
    if len(ids) != len(rows):
        raise ValueError("duplicate projection proposition")
    seen_assessments = set()
    records = []
    for row in sorted(rows, key=lambda r: r["propositionId"]):
        pid, digest = row["propositionId"], row["propositionDigest"]
        native = [h for h in history.get(pid, []) if "item" in h]
        by_ref = {h["reference"]: h for h in native}
        if len(by_ref) != len(native):
            raise ValueError("duplicate result item for " + pid)
        groups = collections.defaultdict(list)
        legacy = []
        for a in row["assessments"]:
            aid = a["id"]
            if aid in seen_assessments:
                raise ValueError("duplicate assessment ID: " + aid)
            seen_assessments.add(aid)
            ref = a["resultReference"]
            h = by_ref.get(ref)
            if (h is None or h["actor"]["role"] != "REVIEWER"
                    or h["phase"] == "IMPROVEMENT"
                    or h["resultSha256"] != a["resultSha256"]
                    or h["item"]["inputSha256"] != a["propositionDigest"]):
                raise ValueError("assessment/result binding mismatch: " + aid)
            if a.get("lifecycleStage") is None:
                legacy.append(aid)
            elif a["lifecycleStage"] in quality.LIFECYCLE_STAGES:
                groups[ref].append(a)
            else:
                raise ValueError("unknown explicit lifecycle stage: " + aid)

        events, ambiguous, excluded = [], [], []
        def event(h, stage, input_digest, output_digest, assessment_ids=(), current_ids=()):
            return {"stage": stage, "resultReference": h["reference"], "resultSha256": h["resultSha256"],
                    "completedAt": instant(h["completedAt"]).isoformat(),
                    "inputDigest": input_digest, "outputDigest": output_digest,
                    "currentRevision": output_digest == digest,
                    "assessmentIds": sorted(assessment_ids), "currentAssessmentIds": sorted(current_ids)}

        def add(e):
            when = instant(e["completedAt"])
            if when > cutoff or when.date() > as_of:
                excluded.append(e)
            else:
                events.append(e)

        for ref, linked in sorted(groups.items()):
            stages = {a["lifecycleStage"] for a in linked}
            if len(stages) != 1:
                ambiguous.append({"resultReference": ref, "stages": sorted(stages),
                                  "assessmentIds": sorted(a["id"] for a in linked)})
                continue
            h = by_ref[ref]
            stage = next(iter(stages))
            inp = h["item"]["inputSha256"]
            add(event(h, stage, inp, inp, [a["id"] for a in linked],
                      [a["id"] for a in linked if quality.assessment_current(a, projection["asOf"])]))

        for h in native:
            i = h["item"]
            if (h["phase"] == "IMPROVEMENT" and h["actor"]["role"] == "IMPROVER"
                    and h.get("remediationClaim") and i.get("findingMappings")
                    and i.get("outputSha256") and i["inputSha256"] != i["outputSha256"]):
                add(event(h, "REMEDIATION", i["inputSha256"], i["outputSha256"]))

        order = lambda e: (e["completedAt"], e["stage"], e["resultReference"])
        events.sort(key=order)
        excluded.sort(key=order)
        for e in events:
            stage = e["stage"]
            prior_stage = {"REASSESSMENT": "CLASSIFICATION", "REMEDIATION": "REASSESSMENT",
                           "INDEPENDENT_ACCEPTANCE": "REMEDIATION"}.get(stage)
            if prior_stage is None:
                e["predecessorStatus"] = "NOT_REQUIRED"
                e["predecessorResultReferences"] = []
                continue
            candidates = [p for p in events if p["stage"] == prior_stage
                          and p["outputDigest"] == e["inputDigest"]]
            before = [p for p in candidates if instant(p["completedAt"]) < instant(e["completedAt"])]
            # Identity comparison is for independence, never session-name attribution.
            if stage == "INDEPENDENT_ACCEPTANCE":
                reviewer = by_ref[e["resultReference"]]["actor"]["sessionId"]
                before = [p for p in before if by_ref[p["resultReference"]]["actor"]["sessionId"] != reviewer]
            e["predecessorResultReferences"] = sorted(p["resultReference"] for p in before)
            e["predecessorStatus"] = (
                "OBSERVED" if before else
                "ORDER_OR_INDEPENDENCE_UNVERIFIED" if candidates else "NO_EXPLICIT_MATCHING_PREDECESSOR")
        if events or ambiguous or excluded or legacy:
            records.append({"propositionId": pid, "priority": row["priority"], "currentDigest": digest,
                            "legacyAssessmentIds": sorted(legacy), "ambiguousResults": ambiguous,
                            "events": events, "excludedAfterCutoff": excluded})

    def summary(selected, population):
        pairs = [(r, e) for r in selected for e in r["events"]]
        return {
            "population": population,
            "legacyAssessmentPropositions": sum(bool(r["legacyAssessmentIds"]) for r in selected),
            "ambiguousPropositions": sum(bool(r["ambiguousResults"]) for r in selected),
            "excludedAfterCutoffEvents": sum(len(r["excludedAfterCutoff"]) for r in selected),
            "stages": {s: {
                "distinctPropositions": len({r["propositionId"] for r, e in pairs if e["stage"] == s}),
                "distinctCurrentRevisions": len({r["propositionId"] for r, e in pairs
                                                if e["stage"] == s and e["currentRevision"]}),
                "events": sum(e["stage"] == s for _, e in pairs),
                "predecessorStatus": counts(e["predecessorStatus"] for _, e in pairs if e["stage"] == s),
            } for s in STAGES},
        }
    priorities = counts(r["priority"] for r in rows)
    return {"schemaVersion": "1.0.0", "baseCommit": projection["baseCommit"],
            "asOf": projection["asOf"], "anchor": cutoff.isoformat(),
            "policyVersion": projection["policyVersion"],
            "corpusDigest": projection["corpusDigest"], "sourceRegistryDigest": projection["sourceRegistryDigest"],
            "formalAcceptance": "NOT_ATTESTED", "dispatchAuthorized": False,
            "notice": ("Explicit chronological observations only; matching digest and earlier completion do not prove "
                       "legal completion, review causality, current validity, or permission to act. "
                       "Missing predecessors are unknown attribution, not proof work never occurred."),
            "summary": summary(records, len(rows)),
            "byPriority": {p: summary([r for r in records if r["priority"] == p], n)
                           for p, n in priorities.items()},
            "records": records}


def markdown(report):
    s = report["summary"]
    lines = ["# Explicit LR7 lifecycle ordering audit", "", report["notice"], "",
             f"Commit: {report['baseCommit']} · as of {report['asOf']}",
             f"Corpus denominator: {s['population']}",
             f"Untagged historical assessment propositions: {s['legacyAssessmentPropositions']}",
             f"Ambiguous stage propositions: {s['ambiguousPropositions']}",
             f"Events excluded after report cutoff: {s['excludedAfterCutoffEvents']}", "",
             "| Stage | Distinct propositions | Current revision | Events | Missing explicit predecessor | Order/independence unverified |",
             "|---|---:|---:|---:|---:|---:|"]
    for stage, c in s["stages"].items():
        statuses = c["predecessorStatus"]
        lines.append(f"| {stage} | {c['distinctPropositions']} | {c['distinctCurrentRevisions']} | {c['events']} | "
                     f"{statuses.get('NO_EXPLICIT_MATCHING_PREDECESSOR', 0)} | "
                     f"{statuses.get('ORDER_OR_INDEPENDENCE_UNVERIFIED', 0)} |")
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--projection", type=pathlib.Path, required=True)
    parser.add_argument("--anchor", required=True)
    parser.add_argument("--output", type=pathlib.Path, required=True)
    args = parser.parse_args()
    root = pathlib.Path(__file__).resolve().parents[2]
    output = args.output.resolve()
    if output.is_relative_to(root):
        raise ValueError("output must be outside repository")
    projection = json.loads(args.projection.read_bytes())
    if projection["baseCommit"] != queue.base_commit(root):
        raise ValueError("projection does not match checkout")
    entries, errors = rejection_inventory._load_results(root)
    if errors:
        raise ValueError("invalid native result history")
    report = audit(projection, rejection_inventory._index_results(entries), args.anchor)
    output.mkdir(parents=True, exist_ok=True)
    (output / "lifecycle-order.json").write_text(rejection_inventory.stable(report), encoding="utf-8")
    (output / "lifecycle-order.md").write_text(markdown(report), encoding="utf-8")


if __name__ == "__main__":
    main()

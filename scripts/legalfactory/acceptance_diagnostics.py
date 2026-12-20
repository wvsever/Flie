"""Hosted acceptance probes against public entry points, never a legal oracle."""
import pathlib

from . import applicability, quality, retrieval, trusted_retrieval


def public_admission_probe(root, as_of):
    # An unregistered rule must never produce a legal action, even with facts.
    # Do not populate or mock the approved catalog for this integration probe.
    rule_id = "acceptance-negative-control"
    while rule_id in applicability.APPROVED_RULES:
        rule_id += "-absent"
    facts = {"actor": "employer", "jurisdiction": "BE", "activity": "construction"}
    first = applicability.evaluate(root, rule_id, facts, as_of)
    second = applicability.evaluate(root, rule_id, facts, as_of)
    ok = (first == second and first.get("state") == "UNKNOWN"
          and first.get("compliance") == "UNKNOWN"
          and first.get("reason") == "NO_INDEPENDENTLY_APPROVED_MAPPING"
          and not {"action", "deadline", "provenance"} & first.keys())
    return {"status": "PASS" if ok else "FAIL", "approvedRuleCount": len(applicability.APPROVED_RULES),
            "engineVersion": applicability.VERSION, "absentRuleProbe": first,
            "reproducible": first == second, "semanticCasesEvaluated": 0}


def live_corpus_probe(root, as_of):
    """Use a fresh evidence-validating Factory projection, not a supplied verdict.

    Missing scenario is a universal negative control under the exact-scope
    contract. The count is a retrieval safety measurement, not legal precision.
    """
    root = pathlib.Path(root)
    cache = root / retrieval.EVIDENCE_CACHE
    cache.parent.mkdir(parents=True, exist_ok=True)
    try:
        report = quality.build(root, as_of, evidence_cache=cache)
        if report.get("evidenceValidationPerformed") is not True:
            return {"status": "UNAVAILABLE", "reason": "EVIDENCE_VALIDATION_NOT_PERFORMED"}
        limit = max(len(report["records"]), 1)
        params = dict(domain="construction", actor="", jurisdiction="", facts=[], limit=limit)
        meta, rows = trusted_retrieval.query(root, report, **params)
        diag_meta, diagnostics = trusted_retrieval.query(root, report, **params, diagnostics=True)
        bad = sorted(r["id"] for r in diagnostics if r.get("authoritative") is not False
                     or {"title", "evidence", "assessments", "applicabilityScope"} & r.keys())
        missing_scope = sum("EXACT_ASSESSED_SCENARIO_REQUIRED" in r.get("eligibilityReasons", [])
                            for r in diagnostics)
        matched = meta["matchedCandidates"]
        complete = (matched == diag_meta["matchedCandidates"] == len(diagnostics)
                    == len(report["records"]) and matched > 0
                    and len({r["id"] for r in diagnostics}) == matched)
        passed = complete and not rows and not bad and missing_scope == matched
        return {"status": "PASS" if passed else "FAIL", "asOf": as_of,
                "baseCommit": meta["baseCommit"], "corpusDigest": meta["corpusDigest"],
                "sourceRegistryDigest": meta["sourceRegistryDigest"], "policyVersion": meta["policyVersion"],
                "trustedRetrievalVersion": meta["trustedRetrievalVersion"],
                "matchedCandidates": matched, "diagnosticRecords": len(diagnostics),
                "defaultReturned": len(rows), "unsafeDiagnosticIds": bad,
                "missingScenarioWithheld": missing_scope, "completePopulation": complete,
                "classifications": diag_meta["classifications"],
                "notice": "Negative control only; no positive legal outcomes or precision inferred."}
    except (ValueError, KeyError, TypeError, OSError, AttributeError) as exc:
        return {"status": "UNAVAILABLE", "reason": type(exc).__name__, "detail": str(exc)[:500]}

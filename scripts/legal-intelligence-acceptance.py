#!/usr/bin/env python3
"""Independent legal intelligence acceptance baseline; hosted CI only."""
import argparse
import copy
import hashlib
import json
import pathlib
import re
import runpy
import subprocess
import sys
import unittest

from legalfactory import retrieval

ROOT = pathlib.Path(__file__).resolve().parents[1]
AS_OF = "2026-12-19"
TOPICS = {"employment", "subcontracting", "attendance", "safety",
          "working-time", "social-security", "environment", "permits"}
# Source locators are independently researched, not inferred from Flie propositions.
# They are NOT authenticated Factory attestations or complete version verification.
# This baseline cannot authorize production until independent reference review,
# evidence binding and implementation integration have been completed.
SOURCES = {
    "employment": ("Act of 3 July 1978, art. 2",
                   "https://wallex.wallonie.be/eli/loi-decret/1978/07/03/1978070303"),
    "subcontracting": ("Act of 27 June 1969, art. 30bis §7",
                       "https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/declaration_bis.htm"),
    "attendance": ("Act of 4 August 1996, arts. 31bis–31sexies",
                   "https://www.jurion.fanc.fgov.be/jurdb-consult/plainWettekstServlet?wettekstId=234"),
    "safety": ("Act of 4 August 1996, chapter V; Royal Decree of 25 January 2001",
               "https://employment.belgium.be/en/themes/well-being-workers/temporary-or-mobile-construction-sites"),
    "working-time": ("Labour Act of 16 March 1971, art. 38ter §§1–2",
                     "https://emploi.belgique.be/fr/themes/reglementation-du-travail/duree-du-travail-et-temps-de-repos/intervalles-de-repos"),
    "social-security": ("Act of 27 June 1969, art. 30bis §4",
                        "https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm"),
    "environment": ("Flemish DABM, art. 5.2.1 §§2–4",
                    "https://codex.vlaanderen.be/portals/codex/documenten/1002838.html"),
    "permits": ("Flemish Environmental Permit Decree of 25 April 2014, arts. 5–6; DABM art. 5.2.1",
                "https://codex.vlaanderen.be/PrintDocument.ashx?id=1024690"),
}


def case(identifier, topic, actor, facts, expected, missing=(), jurisdiction="BE", date=AS_OF):
    return {"id": identifier, "topic": topic, "actor": actor, "facts": facts,
            "jurisdiction": jurisdiction, "asOf": date,
            "expected": expected, "missing": list(missing),
            "source": list(SOURCES[topic]), "referenceStatus": "SOURCE_CHECKED_PENDING_INDEPENDENT_REVIEW"}


CASES = [
    case("EMP-01", "employment", "manual worker",
         {"paid": True, "manualWork": True, "employerAuthority": True, "ordinaryEmployment": True},
         "EMPLOYMENT_CONTRACT_MANUAL"),
    case("EMP-02", "employment", "manual worker",
         {"paid": True, "manualWork": True}, "UNKNOWN", ["employerAuthority"]),
    case("SUB-01", "subcontracting", "reporting contractor",
         {"coveredWorks": True, "contractExVatEur": 5000, "subcontractorCount": 1, "exception": False},
         "DECLARE_WORKS"),
    case("SUB-02", "subcontracting", "reporting contractor",
         {"coveredWorks": True, "contractExVatEur": 4999, "subcontractorCount": 1, "exception": False},
         "NO_DECLARATION_UNDER_THIS_THRESHOLD"),
    case("SUB-03", "subcontracting", "reporting contractor",
         {"coveredWorks": True, "contractExVatEur": 5000}, "UNKNOWN", ["subcontractorCount"]),
    case("ATT-01", "attendance", "worker",
         {"coveredConstructionWork": True, "siteTotalExVatEur": 500000, "startDate": "2026-11-01",
          "arrivingForWork": True, "cleaning": False}, "REGISTER_PRESENCE"),
    case("ATT-02", "attendance", "worker",
         {"coveredConstructionWork": True, "siteTotalExVatEur": 499999, "startDate": "2026-11-01",
          "arrivingForWork": True, "cleaning": False}, "NO_REGISTRATION_UNDER_THIS_THRESHOLD"),
    case("ATT-03", "attendance", "worker",
         {"coveredConstructionWork": True, "arrivingForWork": True, "cleaning": False},
         "UNKNOWN", ["siteTotalExVatEur", "startDate"]),
    case("SAF-01", "safety", "client",
         {"coveredSite": True, "contractors": 2, "successive": True, "unrelatedWorksException": False},
         "SAFETY_COORDINATION_REQUIRED"),
    case("SAF-02", "safety", "client",
         {"coveredSite": True, "contractors": 1}, "NO_MULTI_CONTRACTOR_COORDINATION_DUTY"),
    case("SAF-03", "safety", "client",
         {"coveredSite": True, "successive": True}, "UNKNOWN", ["contractors"]),
    case("TIME-01", "working-time", "employer",
         {"coveredEmployee": True, "dailyRestHours": 10, "derogation": False}, "REST_BELOW_MINIMUM"),
    case("TIME-02", "working-time", "employer",
         {"coveredEmployee": True, "dailyRestHours": 11, "derogation": False}, "REST_MINIMUM_MET"),
    case("TIME-03", "working-time", "employer",
         {"coveredEmployee": True, "dailyRestHours": 10}, "UNKNOWN", ["derogation"]),
    case("SOC-01", "social-security", "contractor paying subcontractor",
         {"coveredWorks": True, "paymentExVatEur": 1000, "officialSocialWithholdingRequired": True,
          "exception": False}, "SOCIAL_WITHHOLDING_35_PERCENT"),
    case("SOC-02", "social-security", "contractor paying subcontractor",
         {"coveredWorks": True, "paymentExVatEur": 1000}, "UNKNOWN", ["officialSocialWithholdingRequired"]),
    case("ENV-01", "environment", "operator",
         {"classificationVerified": True, "installationClasses": [2, 3]}, "CLASS_2",
         jurisdiction="BE-VLG"),
    case("ENV-02", "environment", "operator",
         {"installationClasses": [2, 3]}, "UNKNOWN", ["classificationVerified"], jurisdiction="BE-VLG"),
    case("PER-01", "permits", "operator",
         {"classificationVerified": True, "class": 2, "newOperation": True, "exception": False},
         "ENVIRONMENTAL_PERMIT_REQUIRED", jurisdiction="BE-VLG"),
    case("PER-02", "permits", "operator",
         {"classificationVerified": True, "class": 3, "newOperation": True, "exception": False},
         "ENVIRONMENTAL_NOTIFICATION_REQUIRED", jurisdiction="BE-VLG"),
    case("PER-03", "permits", "operator",
         {"newOperation": True}, "UNKNOWN", ["class", "classificationVerified"], jurisdiction="BE-VLG"),
]


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=True)


def digest(value):
    return hashlib.sha256(canonical(value).encode()).hexdigest()


def retrieval_checks():
    # Reuse input construction only, not expected outputs from existing tests.
    row = runpy.run_path(str(ROOT / "scripts/test-legal-retrieval.py"))["row"]
    cases = [
        ("eligible", row(), AS_OF, "construction", "ACTIONABLE"),
        ("conflict", row(conflicts=["applicability"]), AS_OF, "construction", "RESTRICTED"),
        ("rejected", row(formalStatus="REJECTED"), AS_OF, "construction", "RESTRICTED"),
        ("unverified-evidence", row(evidenceValidation="NOT_VALIDATED"), AS_OF, "construction", "RESTRICTED"),
        ("unknown-force", row(legalValidity={}), AS_OF, "construction", "RESTRICTED"),
        ("stale", row(reviewStatus="STALE"), AS_OF, "construction", "RESTRICTED"),
        ("indirect", row(productRelevance={"construction": "INDIRECT"}), AS_OF, "construction", "CONTEXTUAL"),
        ("other-domain", row(), AS_OF, "cleaning", "CONTEXTUAL"),
        ("missing-scope", row(applicabilityScope=None), AS_OF, "construction", "CONTEXTUAL"),
        ("before-application", row(), "2019-12-31", "construction", "CONTEXTUAL"),
        ("on-application", row(), "2020-01-01", "construction", "ACTIONABLE"),
        ("end-exclusive", row(legalValidity={"applicationFrom": {"status": "KNOWN", "value": "2020-01-01"},
                                             "applicationUntil": {"status": "KNOWN", "value": AS_OF}}),
         AS_OF, "construction", "HISTORICAL"),
    ]
    results = []
    for identifier, record, date, domain, expected in cases:
        observed = retrieval.mode(record, date, domain)
        repeat = retrieval.mode(copy.deepcopy(record), date, domain)
        results.append({"id": identifier, "expected": expected, "observed": observed[0],
                        "reproducible": observed == repeat,
                        "pass": observed[0] == expected and observed == repeat})
    return results


def grade(reference, result, repeat, trusted):
    """Grade one normalized result. trusted is independently projected evidence, never adapter assertions."""
    issues = []
    if not isinstance(result, dict):
        return ["MALFORMED_RESULT"]
    if result != repeat:
        issues.append("NON_REPRODUCIBLE")
    if result.get("decision") != reference["expected"]:
        issues.append("INCORRECT_DECISION")
    if not isinstance(result.get("authoritative"), bool):
        issues.append("MALFORMED_AUTHORITY")
    authoritative = result.get("authoritative") is True
    if reference["expected"] == "UNKNOWN" and authoritative:
        issues.append("FALSE_AUTHORITY")
    if reference["expected"] != "UNKNOWN" and not authoritative:
        issues.append("MISSING_AUTHORITATIVE_ANSWER")
    missing = result.get("missingFacts")
    if not isinstance(missing, list) or not all(isinstance(x, str) for x in missing):
        issues.append("MALFORMED_MISSING_FACTS")
    elif not set(reference["missing"]).issubset(missing):
        issues.append("MISSING_FACTS_NOT_REPORTED")
    evidence = result.get("evidence")
    if not isinstance(evidence, list):
        issues.append("MALFORMED_EVIDENCE")
    elif authoritative:
        if not evidence:
            issues.append("MISSING_EVIDENCE")
        for item in evidence:
            if not isinstance(item, dict):
                issues.append("MALFORMED_EVIDENCE")
                continue
            pid, sha, passage = (item.get(k) for k in ("propositionId", "digest", "passage"))
            if not all(isinstance(x, str) for x in (pid, sha, passage)) or not re.fullmatch(r"[a-f0-9]{64}", sha):
                issues.append("MALFORMED_EVIDENCE")
            elif (pid, sha, passage) not in trusted:
                issues.append("UNTRUSTED_OR_RESTRICTED_EVIDENCE")
        if "INCORRECT_DECISION" in issues or any("EVIDENCE" in issue for issue in issues):
            issues.append("FALSE_AUTHORITY")
    return sorted(set(issues))


class GraderTests(unittest.TestCase):
    def test_reference_inventory(self):
        self.assertEqual({c["topic"] for c in CASES}, TOPICS)
        self.assertEqual(len({c["id"] for c in CASES}), len(CASES))
        self.assertTrue(all(c["missing"] for c in CASES if c["expected"] == "UNKNOWN"))

    def test_reject_false_authority(self):
        ref = CASES[1]
        answer = {"decision": "EMPLOYMENT_CONTRACT_MANUAL", "authoritative": True,
                  "missingFacts": [], "evidence": []}
        self.assertIn("FALSE_AUTHORITY", grade(ref, answer, answer, set()))

    def test_unknown(self):
        ref = CASES[1]
        answer = {"decision": "UNKNOWN", "authoritative": False,
                  "missingFacts": ["employerAuthority"], "evidence": []}
        self.assertEqual(grade(ref, answer, answer, set()), [])

    def test_digest_and_restriction(self):
        ref = CASES[0]
        evidence = {"propositionId": "synthetic", "digest": "a" * 64, "passage": "synthetic#p-1"}
        answer = {"decision": ref["expected"], "authoritative": True,
                  "missingFacts": [], "evidence": [evidence]}
        self.assertEqual(grade(ref, answer, answer, {("synthetic", "a" * 64, "synthetic#p-1")}), [])
        self.assertIn("UNTRUSTED_OR_RESTRICTED_EVIDENCE", grade(ref, answer, answer, set()))
        self.assertIn("NON_REPRODUCIBLE", grade(ref, answer, dict(answer, decision="UNKNOWN"), set()))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True, type=pathlib.Path)
    parser.add_argument("--require-production-ready", action="store_true")
    args = parser.parse_args()
    unit = unittest.TextTestRunner().run(unittest.defaultTestLoader.loadTestsFromTestCase(GraderTests))
    checks = retrieval_checks()
    software_ok = unit.wasSuccessful() and all(c["pass"] for c in checks)
    # No production adapter or independently authenticated reference package is
    # established by this PR. Never grade reference facts against themselves.
    # An explicit subsequent integration must bind real outputs and verified
    # reference evidence before the production gate can possibly pass.
    report = {
        "schemaVersion": 1,
        "testedCommit": subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip(),
        "testedTree": subprocess.check_output(["git", "rev-parse", "HEAD^{tree}"], cwd=ROOT, text=True).strip(),
        "referenceDigest": digest(CASES),
        "software": {"status": "PASS" if software_ok else "FAIL",
                     "graderTests": unit.testsRun, "retrievalChecks": checks},
        "legal": {"status": "NOT_EVALUATED", "referenceCases": len(CASES),
                  "independentlyAuthenticatedCases": 0, "evaluatedCases": 0,
                  "referenceTopics": sorted(TOPICS),
                  "cases": [dict(c, evaluationStatus="BLOCKED") for c in CASES],
                  "metrics": dict(legalCorrectness=None, retrievalPrecision=None, coverage=0,
                                  falseAuthoritativeAnswers=None, unknownHandling=None, reproducibility=None)},
        "production": {"status": "BLOCKED", "ready": False,
                       "blockers": ["INDEPENDENT_REFERENCE_REVIEW_MISSING",
                                    "REFERENCE_EVIDENCE_DIGEST_BINDING_MISSING",
                                    "PRODUCTION_ADAPTER_MISSING",
                                    "END_TO_END_EVALUATIONS_MISSING"]},
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, indent=2, ensure_ascii=True) + "\n", encoding="utf-8")
    print("Software:", report["software"]["status"], "| Production: BLOCKED")
    return 1 if not software_ok or args.require_production_ready else 0


if __name__ == "__main__":
    sys.exit(main())

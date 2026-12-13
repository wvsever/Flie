#!/usr/bin/env python3
"""LR7-B compatibility, provenance, independent dimensions and fail-closed projection."""
import copy
import json
import pathlib
import unittest

from legalfactory import quality as q, queue, protocol, rejection_inventory as inventory

ROOT = pathlib.Path(__file__).resolve().parents[1]
PID = "lk-00000001-0000-4000-8000-000000000000"
DEP = "lk-00000002-0000-4000-8000-000000000000"
SHA = "a"*64
OTHER = "b"*64
REF = "docs/legal-knowledge/review/results/example.json"
DATE = "2026-12-13"


def dim(value, refs=None, missing=None):
    return {"value":value, "rationale":"Synthetic fixture only", "reviewedScope":"Example actor and facts",
            "evidenceRefs":["e1"] if refs is None else refs, "missingSources":missing or []}


class QualityTests(unittest.TestCase):
    def setUp(self):
        self.schema, self.domains = q.load_contract(ROOT)
        self.raw = {PID:{"id":PID, "evidence":[{"id":"e1","sourceId":"s","sourceSha256":SHA}],
                         "relationships":[{"type":"DEPENDS_ON","target":DEP}]},
                    DEP:{"id":DEP,"evidence":[]}}
        self.digests = {PID:SHA,DEP:OTHER}
        self.registry = {"s":{"sha256":SHA}}
        self.policies = {"2.1.0":{"policyVersion":"2.1.0","qualifyingFamilies":["GPT-6.2"]}}
        self.result = {"actor":{"role":"REVIEWER","sessionId":"reviewer-1","family":"GPT-6.2"},
                       "phase":"FINAL_REVIEW","protocolVersion":"1.1.0","policyVersion":"2.1.0",
                       "completedAt":"2026-12-13T10:00:00Z",
                       "items":[{"propositionId":PID,"inputSha256":SHA,"disposition":"REJECT",
                                 "passages":[],"findings":[{"id":"f1","code":"RELEVANCE","severity":"MAJOR","resolution":"OPEN"}]}]}
        self.a = {"schemaVersion":"1.0.0","propositionId":PID,"propositionDigest":SHA,"digestVersion":"2",
                  "dependencyDigests":{DEP:OTHER},"sourceDigests":{"s":SHA},"policyVersion":"2.1.0","asOf":DATE,
                  "reviewerSession":"reviewer-1","resultReference":REF,"resultSha256":queue.sha(self.result),
                  "provenance":"INDEPENDENT_SEMANTIC","dimensions":{"correctness":dim("CORRECT")},
                  "productRelevance":{"construction":dim("IRRELEVANT")},
                  "findingSubcodes":[{"findingId":"f1","subcode":"OUTSIDE_PRODUCT_SCOPE"}]}

    def validate(self):
        self.a["resultSha256"] = queue.sha(self.result)
        return q.validate_assessment(self.a,self.schema,self.domains,self.raw,self.digests,self.registry,
                                     {REF:self.result},self.policies,{},writers=set())

    def project(self,*assessments):
        return q.project(PID,[{"id":str(i),"assessment":a,"staleReasons":[]} for i,a in enumerate(assessments)],
                         self.domains,DATE)

    def test_scope_independent_of_correctness(self):
        self.assertEqual(self.validate(),[])
        p=self.project(self.a)
        self.assertEqual(p["dimensions"]["correctness"],"CORRECT")
        self.assertEqual(p["productRelevance"]["construction"],"IRRELEVANT")
        self.assertEqual(p["productRelevance"]["cleaning"],"UNKNOWN")

    def test_no_assessment_is_unknown(self):
        p=self.project()
        self.assertEqual(p["dimensions"],q.UNKNOWN)
        self.assertEqual(set(p["productRelevance"].values()),{"UNKNOWN"})
        self.assertNotIn("factoryReady",p)

    def test_simultaneous_findings(self):
        self.result["items"][0]["findings"] += [
            {"id":"f2","code":"EXCEPTIONS","severity":"MAJOR","resolution":"OPEN"},
            {"id":"f3","code":"COVERAGE","severity":"MAJOR","resolution":"OPEN"}]
        self.a["findingSubcodes"] += [{"findingId":"f2","subcode":"MISSING_EXCEPTION"},
                                      {"findingId":"f3","subcode":"MISSING_DEFINITION"}]
        with self.assertRaisesRegex(ValueError,"unresolved material"):
            self.validate()
        self.a["dimensions"]["correctness"]=dim("PARTIALLY_CORRECT")
        self.a["dimensions"]["contextCompleteness"]=dim("PARTIAL")
        self.assertEqual(self.validate(),[])

    def test_missing_context(self):
        self.a["dimensions"]["contextCompleteness"]=dim("COMPLETE",missing=["definition not read"])
        with self.assertRaises(ValueError):
            self.validate()
        self.a["dimensions"]["contextCompleteness"]=dim("UNKNOWN",refs=[],missing=["definition not read"])
        self.assertEqual(self.validate(),[])

    def test_conflict_order_independence(self):
        a=copy.deepcopy(self.a)
        a["dimensions"]["correctness"]=dim("INCORRECT")
        p=self.project(self.a,a)
        self.assertEqual(p["dimensions"]["correctness"],"DISPUTED")
        self.assertEqual(p["dimensions"],self.project(a,self.a)["dimensions"])
        self.assertTrue(p["conflicts"])

    def test_unknown_does_not_override_or_become_complete(self):
        a=copy.deepcopy(self.a)
        a["dimensions"]["correctness"]=dim("UNVERIFIED",refs=[],missing=["source"])
        self.assertEqual(self.project(self.a,a)["dimensions"]["correctness"],"UNVERIFIED")

    def test_stale_dependency(self):
        self.digests[DEP]="c"*64
        reasons=self.validate()
        self.assertIn("DEPENDENCY_DIGEST_CHANGED_OR_MISSING",reasons)
        p=q.project(PID,[{"id":"1","assessment":self.a,"staleReasons":reasons}],self.domains,DATE)
        self.assertEqual(p["dimensions"]["correctness"],"UNVERIFIED")

    def test_unknown_dependency(self):
        del self.digests[DEP]
        self.a["dependencyDigests"][DEP]=None
        self.assertIn("DEPENDENCY_UNKNOWN",self.validate())

    def test_stale_proposition_and_source(self):
        self.digests[PID]="c"*64
        self.registry["s"]["sha256"]="d"*64
        reasons=self.validate()
        self.assertIn("PROPOSITION_DIGEST_CHANGED",reasons)
        self.assertIn("SOURCE_UNKNOWN",reasons)

    def test_invalid_transition_or_field(self):
        self.a["dimensions"]["reviewStatus"]=dim("PASSED")
        with self.assertRaises(ValueError):
            self.validate()
        del self.a["dimensions"]["reviewStatus"]
        self.a["schemaVersion"]="2.0.0"
        with self.assertRaises(ValueError):
            self.validate()

    def test_invalid_subcode(self):
        self.a["findingSubcodes"][0]["subcode"]="INCORRECT_INTERPRETATION"
        with self.assertRaises(ValueError):
            self.validate()

    def test_reviewer_binding(self):
        self.a["reviewerSession"]="another"
        with self.assertRaises(ValueError):
            self.validate()

    def test_old_as_of_not_reused(self):
        self.a["asOf"]="2026-12-12"
        self.assertEqual(self.project(self.a)["dimensions"]["correctness"],"UNVERIFIED")

    def test_legacy_digest_unchanged(self):
        p={"id":"test","schemaVersion":"1.1.0","title":"test","evidence":[]}
        d=queue.review_module().proposition_digest(p)
        self.assertEqual(d,queue.review_module().proposition_digest({**p,"schemaVersion":"1.2.0","review":{"decision":"REJECTED"}}))
        self.assertEqual(q.UNKNOWN["correctness"],"UNVERIFIED")
        self.assertEqual(set(q.DIMENSIONS),set(inventory.DIMENSIONS))

    def test_review_status_not_promoted(self):
        r={"formalStatus":"REJECTED","sourceDrift":[],"stale":False,"lifecycle":"ACTIVE",
           "factoryReady":True,"structural":"PASS","graph":"PASS"}
        self.assertEqual(q.review_status(r,[]),"FAILED")
        r.update(formalStatus="PROPOSED",factoryReady=False,structural="NOT_VALIDATED")
        self.assertEqual(q.review_status(r,[]),"PENDING")

    def test_schema_enums_match_runtime(self):
        for k, values in q.DIMENSIONS.items():
            self.assertEqual(values,self.schema["properties"]["dimensions"]["properties"][k]["properties"]["value"]["enum"])
        self.assertEqual(set(q.SUBCODES),set(self.schema["properties"]["findingSubcodes"]["items"]["properties"]["subcode"]["enum"]))


if __name__ == "__main__":
    unittest.main()

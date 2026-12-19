#!/usr/bin/env python3
"""Synthetic provision timeline and review attachment regression tests."""
import unittest

class ProvisionTimelineTests(unittest.TestCase):
    def setUp(self):
        from legalfactory import provision_timeline as t
        self.t = t
        self.source = {"sha256": "a"*64, "authority": "LEGISLATION", "status": "VERIFIED"}
        self.registry = {"a": self.source}
        self.row = {"source": "a", "sourceSha256": "a"*64, "id": "p-example",
                    "article": "Art. 7", "locator": "line 7", "versionId": "",
                    "authority": "LEGISLATION", "status": "VERIFIED", "text": "Synthetic"}
        self.snapshots = {"p-example": self.row}
        self.ref = t.binding(self.row)
        self.scope = {"level": "PROVISION", "instrumentId": "a", "target": self.ref,
                      "actor": None, "conditions": None}
        self.event = {"kind": "APPLICATION", "date": "2027-01-01", "until": None,
                      "evidence": [self.ref], "related": None, "uncertainty": None,
                      "rationale": "Synthetic fixture only"}
        self.timeline = {"schemaVersion": t.VERSION, "scope": self.scope,
                         "events": [self.event]}

    def project(self, scope=None):
        return self.t.project(self.timeline, self.scope if scope is None else scope,
                              self.registry, self.snapshots, "2026-12-31", "2027-01-01")

    def test_exact_boundary_and_no_approval(self):
        result = self.project()
        self.assertEqual(result["crossedBoundaries"], ["2027-01-01"])
        self.assertEqual(result["legalApplicability"], "UNKNOWN")
        self.assertFalse(result["assessmentReuseAuthorized"])
        same = self.t.project(self.timeline, self.scope, self.registry, self.snapshots,
                              "2027-01-01", "2027-01-01")
        self.assertEqual(same["crossedBoundaries"], [])

    def test_no_scope_inheritance(self):
        for scope in (dict(self.scope, level="INSTRUMENT"),
                      dict(self.scope, level="ACTOR", actor="employer", conditions="example facts")):
            result = self.project(scope)
            self.assertFalse(result["exactScope"])
            self.assertEqual(result["events"], [])
            self.assertIn("SCOPE_EQUIVALENCE_UNVERIFIED", result["reasons"])

    def test_tampered_snapshot_and_version(self):
        for key, value in (("text", "modified"), ("versionId", "new"), ("article", "Art. 8"),
                           ("sourceSha256", "b"*64), ("status", "UNKNOWN")):
            old = self.row[key]
            self.row[key] = value
            with self.assertRaises(ValueError):
                self.project()
            self.row[key] = old

    def test_missing_and_unverified_sources(self):
        self.source["status"] = "UNKNOWN"
        with self.assertRaises(ValueError):
            self.project()
        self.source["status"] = "VERIFIED"
        self.snapshots.clear()
        with self.assertRaises(ValueError):
            self.project()

    def test_all_event_kinds_order_and_conflicts(self):
        events = [dict(self.event, kind=k, related=self.ref if k in {"AMENDMENT", "IMPLEMENTING"} else None,
                       until="2027-02-01" if k in {"SUSPENSION", "TRANSITIONAL"} else None)
                  for k in sorted(self.t.KINDS)]
        events.append(dict(self.event, date="2027-02-01"))
        self.timeline["events"] = events
        first = self.project()
        self.timeline["events"] = list(reversed(events))
        self.assertEqual(first, self.project())
        self.assertIn("CONFLICTING_BOUNDARY_CANDIDATES", first["reasons"])

    def test_unknown_and_malformed_dates(self):
        self.event.update(date=None, uncertainty="Missing authoritative date")
        self.assertIn("UNRESOLVED_EVENT", self.project()["reasons"])
        self.event["uncertainty"] = None
        with self.assertRaises(ValueError):
            self.project()
        self.event["date"] = "2027-02-30"
        with self.assertRaises(ValueError):
            self.project()

    def test_transition_and_implementing_reference(self):
        self.event.update(kind="TRANSITIONAL", until=None)
        with self.assertRaises(ValueError):
            self.project()
        self.event["uncertainty"] = "End unknown"
        self.assertIn("UNRESOLVED_EVENT", self.project()["reasons"])
        self.event.update(kind="IMPLEMENTING", uncertainty=None)
        with self.assertRaises(ValueError):
            self.project()
        self.event["related"] = self.ref
        self.assertFalse(self.project()["assessmentReuseAuthorized"])

    def test_duplicates_and_empty_evidence(self):
        self.timeline["events"].append(dict(self.event))
        with self.assertRaises(ValueError):
            self.project()
        self.timeline["events"].pop()
        self.event["evidence"] = []
        with self.assertRaises(ValueError):
            self.project()

    def manifest(self):
        from legalfactory import queue
        raw = {k: v for k, v in self.row.items() if k not in
               {"source", "sourceSha256", "authority", "status"}}
        evidence = {"sourceId": "a", "sourceSha256": "a"*64, "versionId": "",
                    "passageId": "p-example"}
        a = {"assessmentId": "qa-example", "assessmentSha256": "b"*64,
             "propositionId": "lk-example", "propositionDigest": "c"*64,
             "dependencyDigests": {"lk-dependency": "d"*64},
             "records": {"lk-example": {"digest": "c"*64, "recordPresent": True,
                                        "evidence": [evidence]},
                         "lk-dependency": {"digest": "d"*64, "recordPresent": True, "evidence": []}},
             "sourceDigests": {"a": "a"*64}, "preparationBlockers": []}
        manifest = {"purpose": "EVIDENCE_LEADS_ONLY", "semanticApproval": False,
                    "packageId": "package-example", "baseCommit": "e"*40,
                    "requestedAsOf": "2027-01-01", "sourcesDigest": queue.sha(sorted([k, v["sha256"]] for k, v in self.registry.items())),
                    "sources": self.registry, "assessments": [a],
                    "passages": {"p-example": {**evidence, "indexedRowSha256": queue.sha(raw),
                                               "metadataConsistent": True,
                                               "authoritativeVerifiedCandidate": True}}}
        return {**manifest, "manifestSha256": queue.sha(manifest)}, {"p-example": ("a", raw)}

    def test_catalog_order_and_competition(self):
        import copy
        alternative = copy.deepcopy(self.timeline)
        alternative["events"][0]["date"] = "2027-02-01"
        a = self.t.catalog([self.timeline, alternative, self.timeline], self.registry, self.snapshots)
        b = self.t.catalog([alternative, self.timeline], self.registry, self.snapshots)
        self.assertEqual(a, b)
        self.assertEqual(len(a["timelines"]), 2)
        self.assertEqual(len(a["competingScopes"]), 1)
        self.event["date"] = "2027-03-01"
        self.assertNotIn("2027-03-01", str(a))

    def test_review_attachment_exact_match_and_dependency_gap(self):
        manifest, raw = self.manifest()
        attachment = self.t.review_attachment(manifest, [self.timeline], self.registry, raw)
        records = {r["propositionId"]: r for r in attachment["assessments"][0]["records"]}
        self.assertEqual(len(records["lk-example"]["timelineIds"]), 1)
        self.assertEqual(records["lk-dependency"]["blockers"], ["NO_RECORDED_EVIDENCE"])
        self.assertFalse(attachment["assessmentReuseAuthorized"])
        self.assertEqual(attachment, self.t.review_attachment(manifest, [self.timeline, self.timeline],
                                                              self.registry, raw))

    def test_manifest_digest_and_raw_index_tamper(self):
        manifest, raw = self.manifest()
        manifest["packageId"] = "tampered"
        with self.assertRaises(ValueError):
            self.t.review_attachment(manifest, [self.timeline], self.registry, raw)
        manifest, raw = self.manifest()
        raw["p-example"][1]["text"] = "tampered"
        result = self.t.review_attachment(manifest, [], self.registry, raw)
        record = next(r for r in result["assessments"][0]["records"] if r["propositionId"] == "lk-example")
        self.assertIn("PASSAGE_BINDING_UNVERIFIED", record["blockers"])
        self.assertFalse(record["timelineIds"])

    def test_actor_and_instrument_scope_not_inherited(self):
        import copy
        manifest, raw = self.manifest()
        actor = copy.deepcopy(self.timeline)
        actor["scope"].update(level="ACTOR", actor="employer", conditions="specific facts")
        instrument = copy.deepcopy(self.timeline)
        instrument["scope"]["level"] = "INSTRUMENT"
        result = self.t.review_attachment(manifest, [actor, instrument], self.registry, raw)
        record = next(r for r in result["assessments"][0]["records"] if r["propositionId"] == "lk-example")
        self.assertEqual(len(record["timelineIds"]), 1)
        self.assertIn("ACTOR_SCOPE_EQUIVALENCE_UNVERIFIED", record["blockers"])
        self.assertEqual(record["applicability"], "UNKNOWN")

    def test_registry_drift_rejects_attachment(self):
        manifest, raw = self.manifest()
        self.source["sha256"] = "f"*64
        with self.assertRaises(ValueError):
            self.t.review_attachment(manifest, [], self.registry, raw)


if __name__ == "__main__":
    unittest.main()

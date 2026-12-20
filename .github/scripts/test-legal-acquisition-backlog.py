import importlib.util
import pathlib
import tempfile
import unittest
import hashlib
import json
import subprocess
import sys

spec = importlib.util.spec_from_file_location("backlog", pathlib.Path(__file__).with_name("legal-acquisition-backlog.py"))
b = importlib.util.module_from_spec(spec)
spec.loader.exec_module(b)
review_spec = importlib.util.spec_from_file_location("review_queue", pathlib.Path(__file__).with_name("legal-acquisition-review-queue.py"))
review_queue = importlib.util.module_from_spec(review_spec)
review_spec.loader.exec_module(review_queue)


class BacklogTests(unittest.TestCase):
    def row(self, url, id_="test", **kw):
        return dict(id=id_, url=url, mode="fetch", authority="LEGISLATION", **kw)

    def test_discover_dated_manifests(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            docs = root / "docs"
            docs.mkdir()
            for name in ("legal-acquisition-2026-12-16.json", "legal-acquisition-retry-2026-12-07.json", "legal-acquisition-backlog.json", "legal-acquisition-2026-12-16.json.bak"):
                (docs / name).write_text("{}")
            self.assertEqual([p.name for p in b.manifest_paths(root)], ["legal-acquisition-2026-12-16.json", "legal-acquisition-retry-2026-12-07.json"])

    def test_requested_source_prioritized_without_bypassing_backoff(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            a = self.row("https://example.invalid/one", "one")
            c = self.row("https://example.invalid/two", "two")
            rows, batch = b.build(root, [], [a, c], {}, set(), {"one": {"p1"}}, set(), {},
                                  "2026-12-19", 1, requested=["two"])
            self.assertEqual(batch[0]["id"], "two")
            key = next(r["key"] for r in rows if r["sourceIds"] == ["two"])
            rows, batch = b.build(root, [], [a, c], {}, set(), {"one": {"p1"}}, set(),
                                  {key: {"nextAttempt": "2026-12-20", "outcome": "NOT_DOWNLOADED"}},
                                  "2026-12-19", 1, requested=["two"])
            self.assertEqual(batch[0]["id"], "one")
            self.assertEqual(next(r["status"] for r in rows if r["sourceIds"] == ["two"]), "RETRY_DEFERRED")

    def test_equivalent_original(self):
        a = self.row("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024L0869")
        c = self.row("https://publications.europa.eu/resource/celex/32024L0869?language=eng", "other")
        self.assertEqual(b.identity(a), b.identity(c))
        c["url"] = c["url"].replace("eng", "nld")
        self.assertNotEqual(b.identity(a), b.identity(c))
        c["url"] = "https://publications.europa.eu/resource/celex/02024L0869-20261201?language=eng"
        self.assertNotEqual(b.identity(a), b.identity(c))

    def test_belgian_versions(self):
        a = self.row("https://www.ejustice.just.fgov.be/eli/wet/2023/01/01/2023001234/justel")
        c = self.row(a["url"].replace("justel", "staatsblad"))
        self.assertNotEqual(b.identity(a), b.identity(c))

    def test_archive_and_priority(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "legal-sources").mkdir()
            (root / "legal-sources/test.html").write_bytes(b"sample")
            digest = hashlib.sha256(b"sample").hexdigest()
            a = self.row("https://publications.europa.eu/resource/celex/32024L0869")
            r = dict(a, file="test.html", sha256=digest, status="VERIFIED")
            c = self.row("https://publications.europa.eu/resource/celex/32024L0870", "missing")
            rows, batch = b.build(root, [r], [a,c], {}, set(), {"missing":{"p1","p2"}}, set(), {}, "2026-12-15", 10)
            self.assertEqual(rows[0]["sourceIds"], ["missing"])
            self.assertEqual(len(batch), 1)
            self.assertEqual(rows[1]["status"], "SOURCE_NOT_INDEXED")
            (root / "legal-sources/test.html").write_bytes(b"bad")
            self.assertEqual(b.archive_state(root,r,{},set()), "ARCHIVE_INVALID")

    def test_identity_hints_and_priority(self):
        a = self.row("https://www.ejustice.just.fgov.be/eli/besluit/2026/04/03/2026003125/justel", "heritage")
        c = self.row("https://publications.europa.eu/resource/celex/32024R2865?language=nld", "clp")
        self.assertEqual(b.match_labels(["NUMAC 2026003125", "Regulation (EU) 2024/2865"], [a,c]), {"heritage","clp"})
        self.assertFalse(b.match_labels(["NUMAC 20260031250", "unidentified act"], [a,c]))
        consolidated = self.row("https://publications.europa.eu/resource/celex/02024R2865-20261201?language=nld")
        self.assertEqual(b.instrument_keys(consolidated), {("CELEX","32024R2865")})
        impact = {"heritage":{"p1":{"priority":"P1","activeRejected":True,"historicalConstructionLead":True}},
                  "clp":{"p2":{"priority":"P2","historicalConstructionLead":True},
                         "p3":{"priority":"P2","historicalConstructionLead":True}}}
        rows, _ = b.build(pathlib.Path("."), [], [a,c], {}, set(), {"heritage":{"p1"},"clp":{"p2","p3"}},
                          set(), {}, "2026-12-16", 10, impact)
        self.assertEqual(rows[0]["sourceIds"], ["heritage"])
        self.assertEqual(rows[0]["historicalP0P1ConstructionLeadCount"], 1)

    def test_coverage_leads_deduplicate_and_preserve_unknown_relevance(self):
        a = self.row("https://www.ejustice.just.fgov.be/eli/besluit/2026/04/03/2026003125/justel", "heritage")
        pid = "lk-11111111-1111-4111-8111-111111111111"
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            props = root / "docs/legal-knowledge/propositions"
            props.mkdir(parents=True)
            (props / (pid+".json")).write_text(json.dumps({"priority":{"level":"P0"},"review":{"decision":"REJECTED"}}))
            path = root / "coverage.json"
            row = {"source":"NUMAC 2026003125","materialFindings":2,"directPropositionIds":[pid]}
            path.write_text(json.dumps({"version":"1.0.0","sourceRegistryDigest":"a","priorities":[row,row]}))
            impact = {}
            self.assertEqual(b.load_coverage(path, root, [a], impact, "b")["status"], "STALE_REGISTRY")
            self.assertFalse(impact)
            self.assertEqual(b.load_coverage(path, root, [a], impact, "a")["distinctMatchedPropositions"], 1)
            self.assertTrue(impact["heritage"][pid]["activeRejected"])
            self.assertFalse(impact["heritage"][pid]["historicalConstructionLead"])

    def test_native_dependency_hints_are_digest_bound(self):
        a = self.row("https://publications.europa.eu/resource/celex/32024R2865?language=nld", "clp")
        edge = {"basis":"EXPLICIT","confidence":"MEDIUM","materiality":"POTENTIALLY_MATERIAL",
                "relationship":"AMENDS","targetKey":"eu-regulation:2024/2865",
                "target":{"sourceId":None,"resolution":"TARGET_NOT_IN_REGISTRY"}}
        with tempfile.TemporaryDirectory() as d:
            path = pathlib.Path(d) / "dependencies.json"
            path.write_text(json.dumps({"schemaVersion":"1.0.0","registrySha256":"a","edges":[edge]}))
            self.assertEqual(b.load_dependencies(path, {}, [a], "a"), ([], {"clp"}))
            self.assertFalse(b.load_dependencies(path, {}, [a], "b")[1])
            edge["basis"] = "INFERRED_OR_UNCERTAIN"
            path.write_text(json.dumps({"schemaVersion":"1.0.0","registrySha256":"a","edges":[edge]}))
            self.assertFalse(b.load_dependencies(path, {}, [a], "a")[1])

    def test_reused_id_different_manifestation_requires_review(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "legal-sources").mkdir()
            (root / "legal-sources/test.html").write_bytes(b"sample")
            archived = self.row("https://publications.europa.eu/resource/celex/32024R2865?language=nld",
                                file="test.html", sha256=hashlib.sha256(b"sample").hexdigest(), status="VERIFIED")
            candidate = self.row("https://publications.europa.eu/resource/celex/32024R2865?language=eng")
            rows, batch = b.build(root, [archived], [candidate], {}, set(), {}, set(), {}, "2026-12-16", 10)
            self.assertEqual(rows[0]["status"], "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW")
            self.assertEqual(rows[0]["otherManifestations"][0]["sha256"], archived["sha256"])
            self.assertEqual(rows[0]["otherManifestations"][0]["url"], archived["url"])
            self.assertNotEqual(rows[0]["otherManifestations"][0]["identity"], rows[0]["identity"])
            self.assertFalse(batch)

    def test_attempts_distinguish_temporary_transport_and_manual_failures(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            batch = root / "batch.json"
            report = root / "report.json"
            output = root / "attempts.json"
            batch.write_text(json.dumps({"sources":[{"id":s,"backlogKey":s,"url":"https://example.org/"+s}
                                                    for s in ["challenge","truncated","wrong-language"]]}))
            report.write_text(json.dumps({"results":[
                {"id":"challenge","outcome":"REJECTED","reason":"access challenge or error page","httpStatus":200},
                {"id":"truncated","outcome":"REJECTED","reason":"PDF end marker missing"},
                {"id":"wrong-language","outcome":"REJECTED","reason":"official journal language mismatch"}]}))
            subprocess.run([sys.executable,str(pathlib.Path(__file__).with_name("legal-acquisition-attempts.py")),
                            str(root/"previous.json"),str(batch),str(report),str(output)],check=True)
            data = json.loads(output.read_text())
            self.assertTrue(data["challenge"]["retryable"])
            self.assertTrue(data["truncated"]["retryable"])
            self.assertTrue(data["wrong-language"]["permanent"])

    def test_retry_and_manual(self):
        self.assertEqual(b.failure_state({"k":{"nextAttempt":"2026-12-16"}}, "k", "2026-12-15"), "RETRY_DEFERRED")
        self.assertEqual(b.failure_state({"k":{"permanent":True}}, "k", "2026-12-15"), "MANUAL_FAILURE_REVIEW")
        a = self.row("https://example.org/a")
        a["mode"] = "manual"
        rows, batch = b.build(pathlib.Path("."), [], [a], {}, set(), {}, set(), {}, "2026-12-15", 10)
        self.assertEqual(rows[0]["status"], "MANUAL_REVIEW")
        self.assertFalse(batch)

    def test_alternate_location_after_failure(self):
        a = self.row("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024L0869")
        c = self.row("https://publications.europa.eu/resource/celex/32024L0869?language=eng")
        rows, _ = b.build(pathlib.Path("."), [], [a,c], {}, set(), {}, set(), {}, "2026-12-15", 10)
        state = {rows[0]["key"]: {"permanent":True, "failedLocations":[c["url"]]}}
        _, batch = b.build(pathlib.Path("."), [], [a,c], {}, set(), {}, set(), state, "2026-12-15", 10)
        self.assertEqual(batch[0]["url"], a["url"])

    def test_review_is_separate_from_index(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "legal-sources").mkdir()
            (root / "legal-sources/test.html").write_bytes(b"sample")
            digest = hashlib.sha256(b"sample").hexdigest()
            row = self.row("https://example.org/a", file="test.html", sha256=digest)
            index = {"test":{"sha256":digest,"extraction":"EXTRACTED","passages":1}}
            self.assertEqual(b.archive_state(root,row,index,set()), "SOURCE_NOT_REVIEWED")
            self.assertEqual(b.archive_state(root,row,index,{("test",digest)}), "ARCHIVED_INDEXED_REVIEW_REFERENCED")

    def test_federal_budget_preserves_capacity_for_other_publishers(self):
        rows = [self.row("https://www.ejustice.just.fgov.be/eli/wet/2023/01/01/20230012%02d/moniteur" % i, "be-%d" % i) for i in range(10)]
        rows += [self.row("https://publications.europa.eu/resource/celex/32024L%04d" % i, "eu-%d" % i) for i in range(10)]
        previous = {str(i):{"url":rows[i]["url"], "lastAttemptDay":"2026-12-15",
                            "outcome":"NOT_DOWNLOADED"} for i in range(4)}
        findings = {row["id"]:{"p"} for row in rows[:10]}
        report, batch = b.build(pathlib.Path("."), [], rows, {}, set(), findings, set(), previous, "2026-12-16", 20)
        self.assertEqual(sum(r["id"].startswith("be-") for r in batch), 3)
        self.assertEqual(sum(r["id"].startswith("eu-") for r in batch), 10)
        self.assertEqual(sum(r["status"] == "PUBLISHER_BUDGET_DEFERRED" for r in report), 7)
        self.assertEqual(b.federal_budget(previous, "2027-01-01"), 6)

    def test_deferred_request_does_not_consume_attempt(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            previous = root / "previous.json"
            batch = root / "batch.json"
            report = root / "report.json"
            output = root / "attempts.json"
            original = {"k":{"attempts":2,"nextAttempt":"2026-12-16"}}
            previous.write_text(json.dumps(original))
            batch.write_text(json.dumps({"sources":[{"id":"test","backlogKey":"k","url":"https://example.org/a"}]}))
            report.write_text(json.dumps({"results":[{"id":"test","outcome":"PUBLISHER_DEFERRED"}]}))
            subprocess.run([sys.executable,str(pathlib.Path(__file__).with_name("legal-acquisition-attempts.py")),
                            str(previous),str(batch),str(report),str(output)],check=True)
            self.assertEqual(json.loads(output.read_text()), original)

    def test_candidate_review_handoff_persists_until_archive(self):
        row = {"key":"k","identity":["EU"],"sourceIds":["test"],"status":"CANDIDATE_AWAITING_REVIEW",
               "constructionFindingCount":2,"propositionIds":["p1","p2"]}
        artifact = {"sourceId":"test","sha256":"a"*64,"runId":"123","expectedExpiryDay":"2026-12-22"}
        state = {"k":{"outcome":"DOWNLOADED_UNREVIEWED","sha256":"a"*64,"candidateArtifact":artifact,
                      "nextAttempt":"2026-12-22"}}
        self.assertEqual(b.failure_state(state,"k","2026-12-16"),"CANDIDATE_AWAITING_REVIEW")
        result = review_queue.project({"rows":[row]}, state, "2026-12-16")
        self.assertEqual(result["items"][0]["status"],"AWAITING_INDEPENDENT_SOURCE_REVIEW")
        self.assertEqual(result["items"][0]["legalForce"],"UNVERIFIED")
        self.assertEqual(review_queue.project({"rows":[row]},state,"2026-12-22")["items"][0]["status"],
                         "REVIEW_ARTIFACT_EXPECTED_EXPIRED")
        row["status"] = "SOURCE_NOT_INDEXED"
        self.assertFalse(review_queue.project({"rows":[row]},state,"2026-12-16")["items"])

    def test_handoff_routes_archived_alternative_and_preserves_historical_leads(self):
        digest = "a" * 64
        url = "https://example.org/candidate"
        candidate = {"id": "test", "url": url, "title": "Synthetic", "authority": "LEGISLATION"}
        row = {"key": "k", "identity": ["EU"], "sourceIds": ["test"],
               "status": "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW",
               "otherManifestations": [{"id": "test", "state": "SOURCE_NOT_REVIEWED", "sha256": "b" * 64}],
               "candidates": [candidate], "constructionFindingCount": 0, "propositionIds": [],
               "historicalAffectedPropositionIds": ["p1"], "historicalP0P1ConstructionLeadIds": ["p1"]}
        state = {"k": {"outcome": "DOWNLOADED_UNREVIEWED", "sha256": digest, "url": url,
                       "candidateArtifact": {"sourceId": "test", "sha256": digest, "runId": "123",
                                             "expectedExpiryDay": "2026-12-23"}}}
        result = review_queue.project({"rows": [row]}, state, "2026-12-16")
        item = result["items"][0]
        self.assertEqual(result["counts"], {"ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW": 1})
        self.assertEqual(result["artifactCounts"], {"AWAITING_INDEPENDENT_SOURCE_REVIEW": 1})
        self.assertEqual(item["candidate"], candidate)
        self.assertEqual(item["archiveAlternatives"], row["otherManifestations"])
        self.assertEqual(item["historicalAffectedPropositionIds"], ["p1"])
        self.assertFalse(item["archiveApprovalGranted"])
        self.assertEqual(item["legalForce"], "UNVERIFIED")
        row["status"] = "CANDIDATE_AWAITING_REVIEW"
        row["otherManifestations"] = []
        self.assertEqual(review_queue.project({"rows": [row]}, state, "2026-12-16")["counts"],
                         {"AWAITING_INDEPENDENT_SOURCE_REVIEW": 1})

    def test_published_review_routes_exact_bytes_to_import_preflight(self):
        import copy
        digest = "a" * 64
        url = "https://example.invalid/act"
        candidate = {"id":"test","title":"Synthetic act","url":url,"authority":"LEGISLATION"}
        row = {"key":"k","identity":["EU"],"sourceIds":["test"],"status":"CANDIDATE_AWAITING_REVIEW",
               "candidates":[candidate],"constructionFindingCount":0,"propositionIds":[]}
        artifact = {"sourceId":"test","sha256":digest,"bytes":100,"runId":"123","artifactId":"456",
                    "artifactName":"legal-source-candidates","expectedExpiryDay":"2026-12-22"}
        state = {"k":{"outcome":"DOWNLOADED_UNREVIEWED","sha256":digest,"url":url,"candidateArtifact":artifact}}
        source = dict(candidate, rawSha256=digest, rawBytes=100, status="VERIFIED", format="html",
                      language="nl", version="original", legalForce="UNVERIFIED",
                      review={"reviewer":"synthetic-test","decision":"APPROVE_ARCHIVE",
                              "notes":"Synthetic fixture only.","reviewedSha256":digest,
                              "checks":{k:"PASS" for k in ("identity","version","language","completeness",
                                                         "provenance","copyright","privacy","archiveSafety")}})
        manifest = {"schemaVersion":"1.0.0","runId":"123","artifactId":"456",
                    "artifactName":"legal-source-candidates","sources":[source]}
        def item(day="2026-12-17", m=manifest):
            return review_queue.project({"rows":[row]}, state, day, [("reviewed.json",m)])["items"][0]
        routed = item()
        self.assertEqual(routed["status"], "REVIEWED_IMPORT_PENDING_VALIDATION")
        self.assertEqual(routed["publishedReviewManifests"][0]["sha256"], digest)
        self.assertFalse(routed["archiveApprovalGranted"])
        self.assertEqual(routed["legalForce"], "UNVERIFIED")
        for field, value in (("rawSha256","b"*64),("rawBytes",101),("url",url+"-other"),
                             ("legalForce","IN_FORCE"),("authority","CAO")):
            mismatch = copy.deepcopy(manifest)
            mismatch["sources"][0][field] = value
            self.assertEqual(item(m=mismatch)["status"], "AWAITING_INDEPENDENT_SOURCE_REVIEW")
        mismatch = copy.deepcopy(manifest)
        mismatch["runId"] = "999"
        self.assertFalse(item(m=mismatch)["publishedReviewManifests"])
        mismatch = copy.deepcopy(manifest)
        mismatch["artifactId"] = "999"
        self.assertFalse(item(m=mismatch)["publishedReviewManifests"])
        mismatch = copy.deepcopy(manifest)
        mismatch["sources"][0]["review"]["checks"]["privacy"] = "UNKNOWN"
        self.assertFalse(item(m=mismatch)["publishedReviewManifests"])
        self.assertEqual(item("2026-12-22")["status"], "REVIEW_ARTIFACT_EXPECTED_EXPIRED")
        row["status"] = "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW"
        self.assertEqual(item()["status"], "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW")
        row["status"] = "REGISTRY_WAIT_OR_RESTRICTED"
        self.assertNotEqual(item()["status"], "REVIEWED_IMPORT_PENDING_VALIDATION")
        row["status"] = "SOURCE_NOT_INDEXED"
        self.assertFalse(review_queue.project({"rows":[row]}, state, "2026-12-17",
                                              [("reviewed.json",manifest)])["items"])

    def test_review_manifest_discovery_ignores_legacy_and_reports_invalid(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            docs = root / "docs"
            docs.mkdir()
            (docs / "legal-acquisition-reviewed-2026-12-07.json").write_text(json.dumps({"sources":[]}))
            (docs / "legal-acquisition-reviewed-2026-12-16.json").write_text(json.dumps({"schemaVersion":"1.0.0","sources":[]}))
            (docs / "legal-acquisition-reviewed-invalid.json").write_text("{")
            records, diagnostics = review_queue.reviewed_manifests(root)
            self.assertEqual([name for name, _ in records], ["legal-acquisition-reviewed-2026-12-16.json"])
            self.assertEqual({r["status"] for r in diagnostics},
                             {"LEGACY_OR_UNSUPPORTED_REVIEW_SCHEMA","INVALID_REVIEW_MANIFEST"})

    def test_candidate_digest_checked_before_recording_artifact(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            script = pathlib.Path(__file__).with_name("legal-acquisition-attempts.py")
            batch, report, output = root/"batch.json",root/"report.json",root/"attempts.json"
            batch.write_text(json.dumps({"sources":[{"id":"test","backlogKey":"k","url":"https://example.org/a"}]}))
            raw = b"candidate"
            (root/"test.html").write_bytes(raw)
            result = {"id":"test","outcome":"DOWNLOADED_UNREVIEWED","file":"test.html","bytes":len(raw),
                      "sha256":hashlib.sha256(raw).hexdigest()}
            report.write_text(json.dumps({"results":[result]}))
            command = [sys.executable,str(script),str(root/"previous.json"),str(batch),str(report),str(output)]
            subprocess.run(command,check=True)
            data = json.loads(output.read_text())
            self.assertEqual(data["k"]["candidateArtifact"]["sha256"],result["sha256"])
            self.assertEqual(data["k"]["candidateArtifact"]["validation"],"TRANSPORT_ONLY_UNREVIEWED")
            (root/"test.html").write_bytes(b"corrupted")
            self.assertNotEqual(subprocess.run(command,capture_output=True).returncode,0)


if __name__ == "__main__":
    subprocess.run([sys.executable, str(pathlib.Path(__file__).with_name("test-legal-acquisition-review-recovery.py"))], check=True)
    unittest.main()

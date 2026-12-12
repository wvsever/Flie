#!/usr/bin/env python3
"""Synthetic-fixture tests: register and graph detectors, similarity, source impact, navigation index, passage
coverage, the orchestration run log and unknown-versus-zero metrics. No corpus reads, no network."""
import importlib.util
import json
import pathlib
import sys
import tempfile
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import coverage, graph, metrics, navindex, queue, results, runs  # noqa: E402

_spec = importlib.util.spec_from_file_location("tlf", HERE / "test-legal-factory.py")
tlf = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(tlf)
_gspec = importlib.util.spec_from_file_location("tlfg", HERE / "test-legal-factory-graph.py")
gt = importlib.util.module_from_spec(_gspec)
_gspec.loader.exec_module(gt)
_fspec = importlib.util.spec_from_file_location("legal_factory_cli", HERE / "legal-factory.py")
FACTORY = importlib.util.module_from_spec(_fspec)
_fspec.loader.exec_module(FACTORY)
_pspec = importlib.util.spec_from_file_location("legal_review_package", HERE / "legal-review-package.py")
PACKAGE = importlib.util.module_from_spec(_pspec)
_pspec.loader.exec_module(PACKAGE)
pid, tprop, item, result, package_for = tlf.pid, tlf.prop, tlf.item, tlf.result, tlf.package_for


def prop(n, *args, reg=None, **kw):
    """Graph-test record builder, optionally with a register link."""
    p = gt.prop(n, *args, **kw)
    if reg:
        p["regulatoryIds"] = [reg]
    return p

REG_A = "REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"  # P0
REG_B = "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"  # P2
REG_X = "REG-00000000-0000-0000-0000-000000000000"


def world(*ps):
    return {p["id"]: p for p in ps}


def codes(rows):
    return sorted(r["code"] for r in rows)


def register(index=(REG_A, REG_B), details=(REG_A, REG_B), text=""):
    idx = "# Index\n\n| ID | Short |\n|---|---|\n" + "".join(
        f"| [{r}](regulations-details.md#{r.lower()}) | name |\n" for r in index)
    det = "".join(f"## {r}\n\nbody {text if r == REG_A else ''}\n\n" for r in details)
    return graph.parse_register(idx, det)


class GraphDetectors(unittest.TestCase):
    def test_reciprocal_conflicts_edge_is_a_duplicate(self):
        r = graph.check_graph(world(prop(1, [("CONFLICTS_WITH", 2)]), prop(2, [("CONFLICTS_WITH", 1)])))
        self.assertEqual(codes(r["errors"]), ["DUPLICATE_EDGE"])
        one = graph.check_graph(world(prop(1, [("CONFLICTS_WITH", 2)]), prop(2)))
        self.assertEqual(one["errors"], [])

    def test_reciprocal_other_edge_is_a_warning(self):
        r = graph.check_graph(world(prop(1, [("DEFINES", 2)]), prop(2, [("DEFINES", 1)])))
        self.assertEqual(r["errors"], [])
        self.assertEqual(codes(r["warnings"]), ["DEPENDENCY_CYCLE", "RECIPROCAL_EDGE"])  # a loop is reported as well
        self.assertEqual(graph.check_graph(world(prop(1, [("DEFINES", 2)]), prop(2)))["warnings"], [])

    def test_dependency_on_inactive_record(self):
        w = world(prop(1, [("DEPENDS_ON", 2)]), prop(2, lifecycle="HISTORICAL"),
                  prop(3, [("DEPENDS_ON", 4)]), prop(4, lifecycle="SUPERSEDED", successors=[5]),
                  prop(5, [("SUPERSEDES", 4)]))
        r = graph.check_graph(w)
        self.assertEqual(r["errors"], [])
        self.assertEqual(codes(r["warnings"]), ["DEPENDENCY_ON_INACTIVE"] * 2)
        by_id = {row["id"]: row for row in r["unresolvedDependencies"]}
        self.assertEqual(by_id[pid(1)]["successorIds"], [])
        self.assertEqual(by_id[pid(3)]["successorIds"], [pid(5)])
        active = graph.check_graph(world(prop(1, [("DEPENDS_ON", 2)]), prop(2)))
        self.assertEqual((active["warnings"], active["unresolvedDependencies"]), ([], []))

    def test_unresolved_references_are_listed_with_citation(self):
        p = prop(1)
        p["unresolvedReferences"] = [{"type": "DEPENDS_ON", "citation": "art. 5", "evidenceIds": ["e1"]}]
        r = graph.check_graph(world(p))
        self.assertEqual(r["unresolvedDependencies"], [{"id": pid(1), "type": "DEPENDS_ON", "citation": "art. 5",
                                                        "sourceId": None}])

    def test_every_edge_type_is_accepted_by_the_checker(self):
        for etype in graph.EDGE_TYPES:
            if etype in graph.REPLACEMENT:
                continue
            r = graph.check_graph(world(prop(1, [(etype, 2)]), prop(2)))
            self.assertEqual(r["errors"], [], etype)

    def test_replacement_target_still_active_and_successor_without_edge(self):
        r = graph.check_graph(world(prop(1), prop(2, [("MERGED_FROM", 1)])))
        self.assertEqual(codes(r["errors"]), ["LIFECYCLE_MISMATCH"])
        r = graph.check_graph(world(prop(1, lifecycle="MERGED", successors=[2]), prop(2)))
        self.assertEqual(codes(r["errors"]), ["LIFECYCLE_MISMATCH"])


class RegisterChecks(unittest.TestCase):
    def test_clean_register(self):
        p = prop(1, reg=REG_A)
        self.assertEqual(graph.check_register(world(p), register())["errors"], [])

    def test_regulatory_id_without_heading(self):
        r = graph.check_register(world(prop(1, reg=REG_X)), register())
        self.assertEqual(codes(r["errors"]), ["REGISTER_ID_UNKNOWN"])

    def test_index_and_details_must_match(self):
        r = graph.check_register({}, register(index=(REG_A, REG_B, REG_X), details=(REG_A, REG_B)))
        self.assertEqual(codes(r["errors"]), ["REGISTER_NO_DETAILS"])
        r = graph.check_register({}, register(index=(REG_A,), details=(REG_A, REG_B)))
        self.assertEqual(codes(r["errors"]), ["REGISTER_NO_INDEX"])

    def test_review_register_must_be_a_regulatory_id(self):
        p = prop(1, reg=REG_A)
        p["review"] = {"decision": "RESEARCH_REVIEWED", "registerId": REG_B}
        self.assertEqual(codes(graph.check_register(world(p), register())["errors"]), ["REVIEW_REGISTER_MISMATCH"])
        p["review"]["registerId"] = REG_A
        self.assertEqual(graph.check_register(world(p), register())["errors"], [])

    def test_register_naming_a_replaced_or_unknown_proposition(self):
        old = prop(1, lifecycle="SPLIT", successors=[2, 3])
        text = f"see {pid(1)} and {pid(9)}"
        r = graph.check_register(world(old, prop(2, [("SPLIT_FROM", 1)]), prop(3, [("SPLIT_FROM", 1)])),
                                 register(text=text))
        self.assertEqual(r["errors"], [])
        self.assertEqual(codes(r["warnings"]), ["REGISTER_NAMES_REPLACED", "REGISTER_NAMES_UNKNOWN"])
        clean = graph.check_register(world(prop(1)), register(text=pid(1)))
        self.assertEqual(clean["warnings"], [])

    def test_missing_register_is_unknown_not_clean(self):
        self.assertEqual(graph.check_register(world(prop(1)), None)["stats"], "unknown")


class Similarity(unittest.TestCase):
    def two(self, text_a, text_b, passage_a="p1", passage_b="p1"):
        a, b = prop(1), prop(2)
        a["title"], b["title"] = text_a, text_b
        a["action"], b["action"] = {"text": ""}, {"text": ""}
        a["evidence"][0]["passageId"], b["evidence"][0]["passageId"] = passage_a, passage_b
        return graph.similarity_candidates(world(a, b))

    def test_near_duplicate_on_same_passage_is_a_candidate(self):
        r = self.two("the employer must declare the work site before work starts",
                     "the employer must declare the work site before the work starts")
        self.assertEqual(len(r["pairs"]), 1)
        self.assertGreaterEqual(r["pairs"][0]["textScore"], 0.5)
        self.assertEqual(r["pairs"][0]["passageOverlap"], 1.0)

    def test_similar_text_on_different_passages_is_not_compared(self):
        r = self.two("the employer must declare the work site", "the employer must declare the work site",
                     "p1", "p2")
        self.assertEqual(r["pairs"], [])

    def test_different_text_on_same_passage_is_not_a_candidate(self):
        r = self.two("the employer must declare the work site", "a worker may refuse unsafe tasks always")
        self.assertEqual(r["pairs"], [])

    def test_linked_records_are_not_suggested_and_nothing_is_merged(self):
        a, b = prop(1, [("DEPENDS_ON", 2)]), prop(2)
        a["title"] = b["title"] = "same words here for both records"
        w = world(a, b)
        self.assertEqual(graph.similarity_candidates(w)["pairs"], [])
        self.assertNotIn("lifecycle", a)

    def test_oversized_bucket_is_skipped_and_counted(self):
        ps = [prop(n) for n in range(1, graph.SIMILARITY_BUCKET_LIMIT + 3)]
        r = graph.similarity_candidates(world(*ps))
        self.assertEqual((r["pairs"], r["skippedBuckets"]), ([], 1))


class SourceImpact(unittest.TestCase):
    def test_direct_and_transitive(self):
        w = world(prop(1, sources=("s1",)), prop(2, [("DEPENDS_ON", 1)], sources=("s2",)),
                  prop(3, [("EXCEPTION_TO", 2)], sources=("s3",)), prop(4, [("IMPLEMENTS", 3)], sources=("s4",)),
                  prop(5, sources=("s5",)))
        rows = graph.source_impact(w, ["s1"])
        self.assertEqual([(r["id"], r["depth"], r["direct"]) for r in rows],
                         [(pid(1), 0, True), (pid(2), 1, False), (pid(3), 2, False), (pid(4), 3, False)])
        self.assertEqual(rows[0]["sources"], ["s1"])
        self.assertEqual(rows[3]["via"][0], ("IMPLEMENTS", pid(4), pid(3)))
        self.assertEqual(rows, graph.source_impact(w, ["s1"]))
        self.assertEqual(graph.source_impact(w, ["s5"]), [dict(id=pid(5), depth=0, direct=True, sources=["s5"],
                                                                via=[], lifecycle="ACTIVE")])
        self.assertEqual(graph.source_impact(w, ["unknown-source"]), [])

    def test_drift_from_registry_hashes(self):
        p = prop(1)
        p["evidence"][0]["sourceSha256"] = "a" * 64
        q = prop(2, sources=("s2",))
        q["evidence"][0]["sourceSha256"] = "b" * 64
        found = graph.drift(world(p, q), {"s1": "a" * 64, "s2": "c" * 64})
        self.assertEqual(sorted(found), ["s2"])
        self.assertEqual(found["s2"]["ids"], [pid(2)])
        self.assertEqual(sorted(graph.drift(world(q), {})), ["s2"])  # unregistered source
        self.assertEqual(graph.drift(world(p), {"s1": "a" * 64}), {})


def titled(n, title, reg=REG_A, **kw):
    p = prop(n, reg=reg, **kw)
    p["title"] = title
    return p


class NavIndex(unittest.TestCase):
    def corpus(self, d, props):
        root = pathlib.Path(d)
        (root / "docs").mkdir()
        (root / "docs/regulations.md").write_text(
            f"| ID | Short |\n|---|---|\n| [{REG_A}](regulations-details.md#x) | Attendance |\n")
        return root

    def test_deterministic_grouped_and_checked(self):
        props = world(titled(2, "Second | claim [x]"), titled(1, "First claim"), titled(3, "Soil rule", REG_B),
                      titled(4, "Old", lifecycle="HISTORICAL"))
        with tempfile.TemporaryDirectory() as d:
            root = self.corpus(d, props)
            files = navindex.build(root, props)
            self.assertEqual(files, navindex.build(root, dict(reversed(list(props.items())))))
            text = files[navindex.README].decode()
            self.assertLess(text.index("## P0"), text.index("## P2"))
            self.assertIn("Attendance (3)", text)
            self.assertIn(f"[{pid(1)}]({pid(1)}.json) | First claim | PROPOSED | ACTIVE |", text)
            self.assertIn("Second / claim (x)", text)
            self.assertIn("| HISTORICAL |", text)
            ok, problems = navindex.check(root, files)
            self.assertEqual((ok, len(problems)), (False, 1))  # not written yet
            navindex.write(root, files)
            self.assertEqual(navindex.check(root, files), (True, []))
            (root / navindex.README).write_bytes(files[navindex.README] + b"x")
            self.assertFalse(navindex.check(root, files)[0])

    def test_status_comes_from_the_record_and_long_titles_are_cut(self):
        p = titled(1, "word " * 60)
        p["review"] = {"decision": "REJECTED"}
        with tempfile.TemporaryDirectory() as d:
            text = navindex.build(self.corpus(d, {}), world(p))[navindex.README].decode()
        row = next(line for line in text.splitlines() if line.startswith(f"| [{pid(1)}]"))
        self.assertIn("REJECTED", row)
        self.assertIn("…", row)
        self.assertLess(len(row), 260)

    def test_split_into_priority_pages_when_too_large(self):
        props = world(titled(1, "A"), titled(2, "B", REG_B))
        old = navindex.MAX_BYTES
        navindex.MAX_BYTES = 10
        try:
            with tempfile.TemporaryDirectory() as d:
                root = self.corpus(d, props)
                files = navindex.build(root, props)
                self.assertEqual(sorted(files), [navindex.README, f"{navindex.NAV_DIR}/P0.md", f"{navindex.NAV_DIR}/P2.md"])
                self.assertIn("../../propositions/" + pid(1) + ".json", files[f"{navindex.NAV_DIR}/P0.md"].decode())
                navindex.write(root, files)
                self.assertTrue(navindex.check(root, files)[0])
                stale = root / navindex.NAV_DIR / "P3.md"
                stale.write_text("old")
                self.assertFalse(navindex.check(root, files)[0])
        finally:
            navindex.MAX_BYTES = old


class PassageCoverage(unittest.TestCase):
    def build(self, d, props, result_list=(), rows=None, passages=None, digests=None, as_of=None):
        root = pathlib.Path(d)
        gen = root / "docs/legal-knowledge/generated"
        (gen / "passages").mkdir(parents=True)
        rows = rows or [{"id": "src-a", "extraction": "EXTRACTED", "status": "VERIFIED", "passages": 5}]
        (gen / "sources.jsonl").write_text("".join(json.dumps(r) + "\n" for r in rows))
        for sid, ps in (passages or {"src-a": [(f"p-{n:024x}", "text-range", "") for n in range(1, 6)]}).items():
            (gen / "passages" / f"{sid}.jsonl").write_text(
                "".join(json.dumps({"id": i, "kind": k, "versionEnd": v}) + "\n" for i, k, v in ps))
        return coverage.build_coverage(root, props, list(result_list), digests, as_of)

    def passage(self, n):
        return f"p-{n:024x}"

    def test_classification(self):
        cited = tprop(1)
        cited["evidence"][0]["passageId"] = self.passage(1)
        dig = {pid(1): "d" * 64}

        def res(outcome, n):
            it = item(1, dig[pid(1)])
            it["passages"] = [{"passageId": self.passage(n), "outcome": outcome}]
            return result(package_for(n), "INITIAL_REVIEW", "Fable", f"fable-{n}-session", [it])

        rs = [res("YIELDED_CLAIMS", 2), res("NO_RELEVANT_CLAIM", 3), res("DUPLICATE", 4), res("BLOCKED", 5)]
        with tempfile.TemporaryDirectory() as d:
            report = self.build(d, {pid(1): cited}, rs, digests=dig)
        p = report["passages"]
        self.assertEqual((p["total"], p["WITH_PROPOSITIONS"], p["NO_RELEVANT_CLAIM"], p["DUPLICATE_HISTORICAL"],
                          p["BLOCKED"], p["UNREVIEWED"]), (5, 2, 1, 1, 1, 0))
        self.assertEqual(p["reviewedFraction"], 1.0)
        self.assertEqual(report["consistency"], [])

    def test_unreviewed_and_precedence(self):
        cited = tprop(1)
        cited["evidence"][0]["passageId"] = self.passage(1)
        it = item(1, "d" * 64, outcome="DUPLICATE")
        it["passages"] = [{"passageId": self.passage(1), "outcome": "DUPLICATE"}]
        with tempfile.TemporaryDirectory() as d:
            report = self.build(d, {pid(1): cited}, [result(package_for(1), "INITIAL_REVIEW", "Fable", "fable-1-session", [it])])
        self.assertEqual(report["passages"]["WITH_PROPOSITIONS"], 1)  # cited evidence beats DUPLICATE
        self.assertEqual(report["passages"]["UNREVIEWED"], 4)
        self.assertEqual(report["sourcesWithUnreviewed"], 1)

    def test_historical_source_and_ended_version(self):
        rows = [{"id": "old", "extraction": "EXTRACTED", "status": "SUPERSEDED", "passages": 1},
                {"id": "src-a", "extraction": "EXTRACTED", "status": "VERIFIED", "passages": 2}]
        passages = {"old": [(self.passage(1), "text-range", "")],
                    "src-a": [(self.passage(2), "text-range", "2020-01-01"), (self.passage(3), "text-range", "")]}
        with tempfile.TemporaryDirectory() as d:
            with_date = self.build(d, {}, rows=rows, passages=passages, as_of="2026-12-10")
        self.assertEqual(with_date["passages"]["DUPLICATE_HISTORICAL"], 2)
        with tempfile.TemporaryDirectory() as d:
            without = self.build(d, {}, rows=rows, passages=passages)  # no clock: only the registry status counts
        self.assertEqual(without["passages"]["DUPLICATE_HISTORICAL"], 1)

    def test_missing_sources_extraction_failures_and_interpretations(self):
        p = tprop(1, source="ghost")
        p["evidence"][0]["passageId"] = self.passage(1)
        finding = {"id": "f1", "code": "EVIDENCE", "severity": "MAJOR", "path": "/a", "explanation": "x",
                   "resolution": "OPEN", "missingSource": "decree X"}
        it = item(1, "d" * 64, "NEEDS_HUMAN", [finding])
        it["unreadSources"] = ["circular Y (not archived)"]
        stale = item(2, "e" * 64, "CONFLICT")
        rs = [result(package_for(1), "FINAL_REVIEW", "Opus", "opus-1-session", [it, stale])]
        rows = [{"id": "src-a", "extraction": "NO_COPY", "status": "NOT_PUBLICLY_AVAILABLE", "passages": 0},
                {"id": "b", "extraction": "MANUAL_REVIEW", "status": "VERIFIED", "passages": 0},
                {"id": "c", "extraction": "EXTRACTED_WITH_GAPS", "status": "VERIFIED", "passages": 0}]
        with tempfile.TemporaryDirectory() as d:
            report = self.build(d, {pid(1): p}, rs, rows=rows, passages={"src-a": [], "b": [], "c": []},
                                digests={pid(1): "d" * 64, pid(2): "f" * 64})
        ms = report["missingSources"]
        self.assertEqual([m["text"] for m in ms["namedInResults"]], ["circular Y (not archived)", "decree X"])
        self.assertEqual(ms["registeredWithoutArchivedCopy"], ["src-a"])
        self.assertEqual(ms["citedButNotRegistered"], [{"sourceId": "ghost", "propositions": 1}])
        self.assertEqual({k: v["count"] for k, v in report["extractionFailures"].items()},
                         {"NO_COPY": 1, "MANUAL_REVIEW": 1, "EXTRACTED_WITH_GAPS": 1})
        ui = report["unresolvedInterpretations"]  # the CONFLICT was recorded on a superseded digest
        self.assertEqual((ui["NEEDS_HUMAN"], ui["CONFLICT"], ui["propositions"]), ([pid(1)], [], 1))
        self.assertEqual(coverage.unresolved_interpretations(rs, None), "unknown")

    def test_registry_mismatch_is_reported_and_missing_registry_is_unknown(self):
        rows = [{"id": "src-a", "extraction": "EXTRACTED", "status": "VERIFIED", "passages": 9}]
        with tempfile.TemporaryDirectory() as d:
            report = self.build(d, {}, rows=rows)
        self.assertEqual(len(report["consistency"]), 1)
        with tempfile.TemporaryDirectory() as d:
            self.assertEqual(coverage.build_coverage(d, {}, [])["passages"], "unknown")
            self.assertIn("unknown", coverage.markdown(coverage.build_coverage(d, {}, [])))

    def test_deterministic(self):
        with tempfile.TemporaryDirectory() as d:
            report = self.build(d, {})
        self.assertEqual(coverage.dumps(report), coverage.dumps(report))
        self.assertEqual(coverage.markdown(report), coverage.markdown(report))


def run(n, **kw):
    r = {"runId": f"run-{n:04d}", "packageId": package_for(kw.pop("package", 1)), "role": "REVIEWER",
         "family": "Fable", "model": "model-x", "source": "orchestrator"}
    r.update(kw)
    return r


class RunLog(unittest.TestCase):
    def test_valid_record_and_defaults(self):
        full = run(1, sessionId="fable-1-session", startedAt="2026-12-10T10:00:00Z", completedAt="2026-12-10T10:05:00Z",
                   inputTokens=10, outputTokens=5, cacheReadTokens=100, cacheWriteTokens=20, totalTokens=135,
                   toolUses=4, durationMs=300000)
        self.assertIs(runs.validate_run(full), full)
        runs.validate_run(run(2))  # measurements are optional
        runs.validate_run(run(3, family="GPT-6.2", role="IMPROVER"))  # no GPT gate review

    def test_invalid_records(self):
        bad = [run(1, source="estimate"), run(1, inputTokens=-1), run(1, inputTokens=1.5), run(1, inputTokens=True),
               run(1, role="AUDITOR"), run(1, family="GPT"), run(1, family="GPT-6.2"), run(1, extra=1), run(1, packageId="lp-1"),
               run(1, startedAt="yesterday"), run(1, inputTokens=10, outputTokens=5, cacheReadTokens=1,
                                                   cacheWriteTokens=1, totalTokens=5), {"runId": "run-0001"}]
        for record in bad:
            with self.assertRaises(runs.RunError, msg=str(record)):
                runs.validate_run(record)

    def test_load_reports_errors_and_duplicates(self):
        with tempfile.TemporaryDirectory() as d:
            (pathlib.Path(d) / "a.jsonl").write_text(
                json.dumps(run(1)) + "\n\n" + json.dumps(run(1)) + "\nnot json\n" + json.dumps(run(2, durationMs=-5)) + "\n")
            loaded, errors = runs.load_runs(d)
        self.assertEqual([r["runId"] for r in loaded], ["run-0001"])
        self.assertEqual(len(errors), 3)
        self.assertEqual(runs.load_runs(pathlib.Path("/nonexistent-dir")), ([], []))

    def test_summary_unknown_is_not_zero(self):
        self.assertEqual(runs.summarize(None), "unknown")
        s = runs.summarize([run(1), run(2, inputTokens=7)])
        self.assertEqual(s["overall"]["inputTokens"], 7)
        self.assertEqual(s["overall"]["inputTokensRecorded"], 1)
        self.assertEqual(s["overall"]["outputTokens"], "unknown")
        self.assertEqual(s["overall"]["wallSeconds"], "unknown")
        self.assertEqual(s["overall"]["totalTokens"], "unknown")  # no total and not all parts: unknown
        self.assertFalse(s["allRunsHaveTotalTokens"])
        s = runs.summarize([run(1, inputTokens=1, outputTokens=2, cacheReadTokens=3, cacheWriteTokens=4, durationMs=2000),
                            run(2, totalTokens=10, durationMs=500, family="Opus", package=2)])
        self.assertEqual(s["overall"]["totalTokens"], 20)
        self.assertEqual(s["overall"]["wallSeconds"], 2.5)
        self.assertTrue(s["allRunsHaveTotalTokens"])
        self.assertEqual(sorted(s["byFamily"]), ["Fable", "Opus"])
        self.assertEqual(len(s["byPackage"]), 2)


    def test_variant_and_records(self):
        runs.validate_run(run(1, variant="lean-1", records=20))
        for bad in (run(1, variant="Lean"), run(1, variant="standard"), run(1, variant=""), run(1, records=0),
                    run(1, records=True), run(1, records=2.5)):
            with self.assertRaises(runs.RunError, msg=str(bad)):
                runs.validate_run(bad)
        s = runs.summarize([run(1, totalTokens=200, records=10), run(2, totalTokens=300, records=20, variant="lean-1"),
                            run(3, totalTokens=100, variant="lean-1"), run(4, totalTokens=90, records=3, role="IMPROVER")])
        self.assertEqual(sorted(s["byVariant"]), ["lean-1", "standard"])
        self.assertEqual(s["byVariant"]["standard"]["REVIEWER"]["tokensPerRecord"], 20)
        self.assertEqual(s["byVariant"]["standard"]["IMPROVER"]["tokensPerRecord"], 30)
        lean = s["byVariant"]["lean-1"]["REVIEWER"]
        self.assertEqual((lean["tokensPerRecord"], lean["recordsRecorded"], lean["totalTokens"]), (15, 1, 400))
        self.assertEqual(runs.summarize([run(1, totalTokens=5)])["byVariant"]["standard"]["REVIEWER"]["tokensPerRecord"],
                         "unknown")


class RunLogFromUsage(unittest.TestCase):
    IDS = {"runId": "run-0009", "packageId": package_for(1), "role": "REVIEWER", "family": "Opus", "slot": "A"}

    def test_agent_usage_block_gives_only_the_total(self):
        r = runs.record_from_usage("done\n<usage>subagent_tokens: 36760\ntool_uses: 3\nduration_ms: 4527</usage>",
                                   model="claude-opus-5-5", **self.IDS)
        self.assertEqual((r["totalTokens"], r["toolUses"], r["durationMs"], r["slot"]), (36760, 3, 4527, "A"))
        self.assertNotIn("inputTokens", r)  # the split stays unknown, never zero
        r = runs.record_from_usage("<usage>total_tokens: 5\n</usage>", model="m", **self.IDS)
        self.assertEqual(r["totalTokens"], 5)
        with self.assertRaises(runs.RunError):
            runs.record_from_usage("<usage>tool_uses: 3</usage>", model="m", **self.IDS)

    def test_cli_result_uses_model_usage_including_subagents(self):
        report = {"type": "result", "duration_ms": 900, "usage": {"input_tokens": 1, "output_tokens": 1,
                  "cache_read_input_tokens": 1, "cache_creation_input_tokens": 1},
                  "modelUsage": {"claude-opus-5-5": {"inputTokens": 10, "outputTokens": 20, "cacheReadInputTokens": 300,
                                                     "cacheCreationInputTokens": 40, "costUSD": 1.5}}}
        r = runs.record_from_usage(json.dumps(report), **self.IDS)
        self.assertEqual({k: r[k] for k in ("model", "inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens",
                                            "totalTokens", "durationMs", "source")},
                         {"model": "claude-opus-5-5", "inputTokens": 10, "outputTokens": 20, "cacheReadTokens": 300,
                          "cacheWriteTokens": 40, "totalTokens": 370, "durationMs": 900, "source": "orchestrator"})
        report["modelUsage"]["claude-haiku-5-5"] = dict(report["modelUsage"]["claude-opus-5-5"])
        with self.assertRaises(runs.RunError):  # two models: the caller must say which one the run was
            runs.record_from_usage(json.dumps(report), **self.IDS)
        self.assertEqual(runs.record_from_usage(json.dumps(report), model="claude-opus-5-5", **self.IDS)["totalTokens"], 740)
        with self.assertRaises(runs.RunError):
            runs.record_from_usage(json.dumps(report), model="claude-sonnet-5-5", **self.IDS)

    def test_api_message_and_missing_part(self):
        usage = {"input_tokens": 3, "output_tokens": 4, "cache_read_input_tokens": 5, "cache_creation_input_tokens": 6}
        r = runs.record_from_usage(json.dumps({"model": "m-1", "usage": usage}), **self.IDS)
        self.assertEqual((r["model"], r["totalTokens"]), ("m-1", 18))
        del usage["cache_creation_input_tokens"]
        with self.assertRaises(runs.RunError):
            runs.record_from_usage(json.dumps({"model": "m-1", "usage": usage}), **self.IDS)

    def test_transcript_counts_each_message_once(self):
        def line(mid, out, tools=0):
            content = [{"type": "tool_use", "id": f"t{i}"} for i in range(tools)]
            return json.dumps({"type": "assistant", "message": {"id": mid, "role": "assistant", "model": "m-2",
                               "content": content, "usage": {"input_tokens": 2, "output_tokens": out,
                                                             "cache_read_input_tokens": 100,
                                                             "cache_creation_input_tokens": 10}}})
        text = "\n".join([json.dumps({"type": "user", "message": {"role": "user", "content": "x"}}),
                          line("a", 1), line("a", 7, tools=1), line("b", 3, tools=2)])
        r = runs.record_from_usage(text, **self.IDS)
        self.assertEqual((r["inputTokens"], r["outputTokens"], r["cacheReadTokens"], r["cacheWriteTokens"],
                          r["totalTokens"], r["toolUses"], r["model"]), (4, 10, 200, 20, 234, 3, "m-2"))
        with self.assertRaises(runs.RunError):
            runs.record_from_usage("not a report", model="m", **self.IDS)

    def test_append_refuses_duplicates_and_keeps_lines(self):
        with tempfile.TemporaryDirectory() as d:
            log = pathlib.Path(d) / "lr5.jsonl"
            log.write_text(json.dumps(run(1)))  # no trailing newline
            record = runs.record_from_usage("<usage>total_tokens: 9</usage>", model="m", **self.IDS)
            runs.append_run(log, record)
            loaded, errors = runs.load_runs(d)
            self.assertEqual(([r["runId"] for r in loaded], errors), (["run-0001", "run-0009"], []))
            with self.assertRaises(runs.RunError):
                runs.append_run(log, record)

    def test_slot(self):
        runs.validate_run(run(1, slot="FIN-A"))
        for bad in ("", "a b", "-A", "X" * 17, 1):
            with self.assertRaises(runs.RunError):
                runs.validate_run(run(1, slot=bad))
        s = runs.summarize([run(1, slot="A", totalTokens=5), run(2, slot="B", totalTokens=7), run(3, totalTokens=1)])
        self.assertEqual({k: v["totalTokens"] for k, v in s["bySlot"].items()}, {"A": 5, "B": 7})


class Precheck(unittest.TestCase):
    def test_entries_record_what_the_commands_returned(self):
        calls = []

        def fake(argv):
            calls.append(argv)
            return 0 if "graph" in argv else 1

        entries = FACTORY.precheck_entries(run=fake, commit="c" * 40)
        self.assertEqual([e["kind"] for e in entries], ["EVIDENCE", "GRAPH"])
        self.assertEqual([e["result"] for e in entries], ["FAIL", "PASS"])
        self.assertIn("--blind", entries[0]["command"])
        self.assertIn("c" * 40, entries[1]["detail"])
        self.assertEqual(len(calls), 2)


class BundleHelpers(unittest.TestCase):
    def test_lean_drops_empty_values_and_hashes_only(self):
        value = {"a": "", "b": [], "c": {}, "d": None, "e": 0, "f": False, "evidence": [
            {"id": "e1", "sourceSha256": "x" * 64, "versionId": "", "quote": "q"}], "g": {"h": ""}}
        self.assertEqual(PACKAGE.lean_value(value), {"e": 0, "f": False, "evidence": [{"id": "e1", "quote": "q"}]})

    def test_with_findings_keeps_only_flagged_ids_at_current_digest(self):
        a, b, c = (f"lk-{n}" for n in "abc")
        digests = {a: "1" * 64, b: "2" * 64, c: "3" * 64}
        result = {"phase": "INITIAL_REVIEW", "items": [
            {"propositionId": a, "inputSha256": "1" * 64, "findings": [{"severity": "MINOR"}]},
            {"propositionId": b, "inputSha256": "9" * 64, "findings": [{"severity": "MAJOR"}]},
            {"propositionId": c, "inputSha256": "3" * 64, "findings": []}], "blocked": []}
        with tempfile.TemporaryDirectory() as d:
            path = pathlib.Path(d) / "r.json"
            path.write_text(json.dumps(result))
            self.assertEqual(PACKAGE.select_with_findings([a, b, c], [path], digests), ([a], [b, c]))
            path.write_text(json.dumps(dict(result, phase="IMPROVEMENT")))
            with self.assertRaises(SystemExit):
                PACKAGE.select_with_findings([a], [path], digests)


class MetricsExtras(unittest.TestCase):
    def make(self, d, props, result_list=()):
        tlf.corpus(d, props, result_list=result_list)
        s = queue.snapshot(d, digest_fn=tlf.digest_of)
        return s, results.plain(s["results"])

    def test_cost_unknown_without_run_log_and_never_zero(self):
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, [tprop(1)])
            m = metrics.build_metrics(s, rs)
        cost = m["cost"]
        self.assertEqual(cost["runLog"], "unknown")
        self.assertEqual((cost["throughput"], cost["readyPerMillionTokens"], cost["materialDefectsPerMillionTokens"]),
                         ("unknown",) * 3)
        self.assertEqual(m["passageCoverage"], "unknown")
        self.assertEqual(m["register"], "unknown")
        # the snapshot now states every readiness field explicitly; nothing is validated here, so nothing passes
        self.assertEqual(m["readinessFields"], {"structural": {"NOT_VALIDATED": 1}, "graph": {"NOT_VALIDATED": 1},
                                                "applicability": {"UNVERIFIED": 1}, "gatePolicy": {"none": 1}})
        self.assertEqual(m["overall"]["audits"], {"audited": 0, "withMaterialFindings": 0})  # auditSelected is explicit
        self.assertIn("unknown: no run log", metrics.markdown(m))

    def test_cost_from_runs_with_missing_totals(self):
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, [tprop(1)])
            m = metrics.build_metrics(s, rs, runs=[run(1, inputTokens=5)])
        self.assertEqual(m["cost"]["readyPerMillionTokens"], "unknown")
        self.assertEqual(m["cost"]["throughput"]["propositionsPerWallHour"], "unknown")
        self.assertEqual(m["cost"]["runLog"]["overall"]["inputTokens"], 5)

    def test_per_million_tokens_over_logged_packages(self):
        p1, p2 = tprop(1), tprop(2)
        with tempfile.TemporaryDirectory() as d:
            tlf.corpus(d, [p1, p2])
            dig = {i: r["digest"] for i, r in queue.snapshot(d, digest_fn=tlf.digest_of)["records"].items()}
        major = {"id": "f1", "code": "SCOPE", "severity": "MAJOR", "path": "/a", "explanation": "x",
                 "resolution": "RESOLVED"}
        pkg = package_for(1)
        rs = [result(pkg, "INITIAL_REVIEW", "Fable", "fable-1-session", [item(1, dig[pid(1)], findings=[major]),
                                                                          item(2, dig[pid(2)])]),
              result(pkg, "FINAL_REVIEW", "Opus", "opus-1-session", [item(1, dig[pid(1)]), item(2, dig[pid(2)])]),
              result(pkg, "FINAL_REVIEW", "Fable", "fable-2-session", [item(1, dig[pid(1)]), item(2, dig[pid(2)])])]
        log = [run(1, totalTokens=1_000_000, durationMs=1_800_000), run(2, totalTokens=1_000_000, durationMs=1_800_000)]
        with tempfile.TemporaryDirectory() as d:
            s, plain = self.make(d, [p1, p2], rs)
            m = metrics.build_metrics(s, plain, runs=log)
        self.assertEqual(m["overall"]["materialDefects"], {"detected": 1, "resolved": 1, "open": 0, "bounded": 0,
                                                           "dismissed": 0})
        self.assertEqual(m["overall"]["reviewerAgreement"], {"comparable": 2, "agree": 2, "disagree": 0})
        cost = m["cost"]
        self.assertEqual(cost["materialDefectsInLoggedPackages"], 1)
        self.assertEqual(cost["materialDefectsPerMillionTokens"], 0.5)
        self.assertEqual(cost["throughput"]["propositionsPerWallHour"], 2.0)
        self.assertEqual(metrics.markdown(m), metrics.markdown(m))

    def test_reviewer_disagreement_needs_same_digest_and_separate_sessions(self):
        p1 = tprop(1)
        with tempfile.TemporaryDirectory() as d:
            tlf.corpus(d, [p1])
            digest = queue.snapshot(d, digest_fn=tlf.digest_of)["records"][pid(1)]["digest"]
        a = result(package_for(1), "INITIAL_REVIEW", "Fable", "fable-1-session", [item(1, digest, "PASS")])
        b = result(package_for(1), "INITIAL_REVIEW", "Opus", "opus-1-session", [item(1, digest, "CORRECT")])
        c = result(package_for(1), "FINAL_REVIEW", "Opus", "opus-2-session", [item(1, "0" * 64, "PASS")])
        with tempfile.TemporaryDirectory() as d:
            s, plain = self.make(d, [p1], [a, b, c])
            m = metrics.build_metrics(s, plain)
        self.assertEqual(m["overall"]["reviewerAgreement"], {"comparable": 1, "agree": 0, "disagree": 1})
        with tempfile.TemporaryDirectory() as d:
            s, plain = self.make(d, [p1], [a])
            self.assertEqual(metrics.build_metrics(s, plain)["overall"]["reviewerAgreement"]["comparable"], 0)

    def test_audits_and_optional_readiness_fields_when_present(self):
        p1, p2 = tprop(1), tprop(2)
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, [p1, p2])
            s["records"][pid(1)]["auditSelected"] = True
            s["records"][pid(2)]["auditSelected"] = False
            s["records"][pid(1)]["structural"] = "PASS"
            del s["records"][pid(2)]["structural"]
            for r in s["records"].values():
                r.pop("gatePolicy", None)
            m = metrics.build_metrics(s, rs)
        self.assertEqual(m["overall"]["audits"], {"audited": 1, "withMaterialFindings": 0})
        self.assertEqual(m["readinessFields"]["structural"], {"PASS": 1, "unknown": 1})
        self.assertEqual(m["readinessFields"]["gatePolicy"], "unknown")

    def test_improvements_counted_by_disposition(self):
        p1 = tprop(1)
        with tempfile.TemporaryDirectory() as d:
            tlf.corpus(d, [p1])
            digest = queue.snapshot(d, digest_fn=tlf.digest_of)["records"][pid(1)]["digest"]
        imp = item(1, digest, "CORRECT")
        imp["outputSha256"] = digest
        with tempfile.TemporaryDirectory() as d:
            s, plain = self.make(d, [p1], [result(package_for(1), "IMPROVEMENT", "Sonnet", "sonnet-1-session", [imp])])
            m = metrics.build_metrics(s, plain)
        self.assertEqual(m["overall"]["improvements"], {"CORRECT": 1})


if __name__ == "__main__":
    unittest.main()

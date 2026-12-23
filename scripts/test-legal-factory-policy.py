#!/usr/bin/env python3
"""Synthetic tests of the versioned review policy, protocol 1.1.0 results and the explicit-validation readiness
(ADR 0058 amendment). No corpus, no network."""
import copy
import hashlib
import json
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import policy, protocol, queue, record, results, start_dates  # noqa: E402

PID = "lk-11111111-1111-4111-8111-111111111111"
OTHER = "lk-22222222-2222-4222-8222-222222222222"
DEP = "lk-33333333-3333-4333-8333-333333333333"
D1, D2, DEP1, DEP2 = "a" * 64, "b" * 64, "c" * 64, "d" * 64
PASSAGE = "p-" + "e" * 24
CHECKS = [{"command": "legal-review validate", "result": "PASS", "kind": "EVIDENCE"},
          {"command": "legal-factory graph", "result": "PASS", "kind": "GRAPH"}]
POLICIES = policy.load()
V2 = POLICIES["2.0.0"]
V21 = POLICIES["2.1.0"]


def pid_n(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def make(family="Opus", session="run-opus-1", phase="INITIAL_REVIEW", pid=PID, digest=D1, blind=False,
         applicability="CONFIRMED", deps=None, policy_version="2.0.0", at="2026-12-10T11:00:00Z", disposition="PASS",
         findings=(), output=None, change=None, version="1.1.0", checks=CHECKS, notes=None):
    item = {"propositionId": pid, "inputSha256": digest, "digestVersion": "2", "disposition": disposition,
            "findings": list(findings), "passages": [{"passageId": PASSAGE, "outcome": "YIELDED_CLAIMS"}]}
    role = "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER"
    if output:
        item["outputSha256"] = output
    if change:
        item["changeKind"] = change
    if notes is not None:
        item["notes"] = notes
    if version == "1.1.0" and role == "REVIEWER" and disposition == "PASS":
        att = {"propositionSha256": digest, "policyVersion": policy_version, "evidenceRead": True,
               "contextRead": True, "applicability": applicability, "blind": blind}
        if applicability != "NOT_CHECKED":
            att["applicabilityBasis"] = "the article applies to employers of the construction sector"
        item["attestation"] = att
    if deps:
        item["dependencyDigests"] = dict(deps)
    r = {"schemaVersion": version, "protocolVersion": version, "packageId": "lp-" + "d" * 24, "phase": phase,
         "actor": {"role": role, "family": family, "sessionId": session}, "baseCommit": "e" * 40,
         "startedAt": "2026-12-10T00:00:00Z", "completedAt": at, "assigned": [pid], "items": [item], "blocked": [],
         "checks": list(checks) if version == "1.1.0" else []}
    if version == "1.1.0":
        r["policyVersion"] = policy_version
    return protocol.validate_result(r)


def legacy(family, session, **kw):
    return make(family, session, version="1.0.0", **kw)


def finding(**extra):
    f = {"id": "f1", "code": "LOGIC", "severity": "MAJOR", "path": "/action/text", "explanation": "synthetic",
         "resolution": "OPEN", "evidenceIds": ["e1"]}
    f.update(extra)
    return f


def ev(priority, rs, **kw):
    kw.setdefault("graph_ok", True)
    kw.setdefault("evidence_ok", True)
    return protocol.evaluate(PID, D1, priority, rs, **kw)


def selected_ids(priority, want, count=1):
    """Synthetic IDs that the 2.0.0 audit does (want=True) or does not select for `priority`."""
    out, n = [], 0
    while len(out) < count:
        n += 1
        if policy.audit_selected(V2, priority, pid_n(n)) == want:
            out.append(pid_n(n))
    return out


class PolicyFiles(unittest.TestCase):
    def test_loads_and_current_is_highest(self):
        self.assertEqual(set(POLICIES), {"1.0.0", "2.0.0", "2.1.0"})
        self.assertEqual(policy.current(POLICIES)["policyVersion"], "2.1.0")
        self.assertEqual(policy.honoured(POLICIES, "2.1.0"), ["2.0.0", "1.0.0"])
        self.assertEqual(policy.honoured(POLICIES, "2.0.0"), ["1.0.0"])
        self.assertEqual(policy.accepted(POLICIES, "2.0.0"), ["2.0.0", "1.0.0"])
        self.assertEqual(policy.honoured(POLICIES, "1.0.0"), [])

    def test_current_is_semver_not_alphabetical(self):
        a, b = copy.deepcopy(V2), copy.deepcopy(V2)
        a["policyVersion"], b["policyVersion"] = "9.0.0", "10.0.0"
        a["honours"] = b["honours"] = []
        self.assertEqual(policy.current({"9.0.0": a, "10.0.0": b})["policyVersion"], "10.0.0")

    def test_validation_rejects_bad_policies(self):
        def bad(change):
            p = copy.deepcopy(V2)
            change(p)
            with self.assertRaises(policy.PolicyError):
                policy.validate_policy(p)

        bad(lambda p: p["tiers"].pop("P3"))
        bad(lambda p: p["tiers"]["P0"]["requirements"].clear())
        bad(lambda p: p["tiers"]["P0"]["requirements"][0].update(sessions=0))
        bad(lambda p: p["tiers"]["P0"]["requirements"][0].update(families=["Haiku"]))
        bad(lambda p: p["tiers"]["P2"]["audit"].update(rate=1.5))
        bad(lambda p: p["tiers"]["P2"]["audit"].update(seed=""))
        bad(lambda p: p.update(honours=["2.0.0"]))
        bad(lambda p: p.update(policyVersion="two"))
        bad(lambda p: p.update(qualifyingFamilies=["Gemini"]))
        bad(lambda p: p.update(extra=1))

    def test_unknown_honoured_policy_fails_load(self):
        with tempfile.TemporaryDirectory() as d:
            p = copy.deepcopy(V2)
            (pathlib.Path(d) / "review-policy-2.0.0.json").write_text(json.dumps(p))
            with self.assertRaises(policy.PolicyError):
                policy.load(d)


class Audit(unittest.TestCase):
    def test_selection_is_the_documented_hash(self):
        for n in range(1, 60):
            pid = pid_n(n)
            fraction = int(hashlib.sha256(f"lr5-audit-2.0.0:{pid}".encode()).hexdigest(), 16) / 2 ** 256
            self.assertEqual(policy.audit_selected(V2, "P2", pid), fraction < 0.10)
            self.assertEqual(policy.audit_selected(V2, "P3", pid), fraction < 0.05)

    def test_deterministic_and_close_to_rate(self):
        first = [policy.audit_selected(V2, "P2", pid_n(n)) for n in range(1, 3001)]
        self.assertEqual(first, [policy.audit_selected(V2, "P2", pid_n(n)) for n in range(1, 3001)])
        self.assertTrue(0.07 < sum(first) / len(first) < 0.13)

    def test_tiers_without_audit_never_select(self):
        for tier in ("P0", "P1", "UNKNOWN"):
            self.assertFalse(any(policy.audit_selected(V2, tier, pid_n(n)) for n in range(1, 300)))
        self.assertFalse(policy.audit_selected(POLICIES["1.0.0"], "P2", pid_n(1)))


def passes(*specs):
    return [{"session": s, "family": f, "blind": b, "policyVersion": "2.0.0"} for s, f, b in specs]


class Gate(unittest.TestCase):
    def test_p0_needs_two_distinct_blind_opus_sessions(self):
        met, _ = policy.gate(V2, "P0", PID, passes(("a", "Opus", True), ("b", "Opus", True)))
        self.assertTrue(met)
        met, why = policy.gate(V2, "P0", PID, passes(("a", "Opus", True), ("a", "Opus", True)))
        self.assertFalse(met)
        self.assertIn("blind", why[0])
        self.assertFalse(policy.gate(V2, "P0", PID, passes(("a", "Opus", True), ("b", "Opus", False)))[0])
        self.assertFalse(policy.gate(V2, "P0", PID, passes(("a", "Opus", True), ("b", "Sonnet", True)))[0])

    def test_one_session_fills_one_slot_whatever_the_order(self):
        # P1: [Sonnet or Opus] and [Opus]. Opus A and Sonnet B only meet it when A takes the Opus slot.
        for order in (("A", "B"), ("B", "A")):
            rows = {"A": ("A", "Opus", False), "B": ("B", "Sonnet", False)}
            self.assertTrue(policy.gate(V2, "P1", PID, passes(*(rows[k] for k in order)))[0])
        self.assertFalse(policy.gate(V2, "P1", PID, passes(("A", "Opus", False)))[0])
        self.assertFalse(policy.gate(V2, "P1", PID, passes(("A", "Sonnet", False), ("B", "Sonnet", False)))[0])
        self.assertTrue(policy.gate(V2, "P1", PID, passes(("A", "Opus", False), ("B", "Opus", False)))[0])

    def test_two_sessions_of_one_family_are_not_two_families(self):
        p1 = POLICIES["1.0.0"]
        met, _ = policy.gate(p1, "P0", PID, [{"session": "a", "family": "Opus", "blind": False},
                                             {"session": "b", "family": "Opus", "blind": False}])
        self.assertFalse(met)

    def test_non_qualifying_family_and_unaccepted_version_do_not_count(self):
        p1 = POLICIES["1.0.0"]
        self.assertFalse(policy.gate(p1, "P2", PID, [{"session": "a", "family": "Sonnet", "blind": False}])[0])
        rows = [{"session": "a", "family": "Opus", "blind": False, "policyVersion": "1.0.0"}]
        self.assertFalse(policy.gate(V2, "P3", PID, rows, ["2.0.0"])[0])

    def test_audit_adds_an_opus_session(self):
        chosen, plain = selected_ids("P2", True)[0], selected_ids("P2", False)[0]
        one = passes(("a", "Sonnet", False))
        self.assertFalse(policy.gate(V2, "P2", chosen, one)[0])
        self.assertTrue(policy.gate(V2, "P2", plain, one)[0])
        self.assertTrue(policy.gate(V2, "P2", chosen, one + passes(("b", "Opus", False)))[0])
        self.assertFalse(policy.gate(V2, "P2", chosen, passes(("a", "Opus", False)))[0])  # one session, two slots


class Readiness(unittest.TestCase):
    def test_p0_two_distinct_blind_opus_sessions(self):
        rs = [make("Opus", "run-opus-1", blind=True), make("Opus", "run-opus-2", blind=True)]
        out = ev("P0", rs)
        self.assertTrue(out["ready"], out["reasons"])
        self.assertEqual(out["gatePolicy"], "2.1.0")
        self.assertEqual(out["applicability"], "VERIFIED")

    def test_p0_same_session_twice_or_not_blind_fails(self):
        twice = [make("Opus", "run-opus-1", blind=True), make("Opus", "run-opus-1", blind=True, at="2026-12-10T12:00:00Z")]
        self.assertFalse(ev("P0", twice)["ready"])
        self.assertFalse(ev("P0", [make("Opus", "run-opus-1", blind=True), make("Opus", "run-opus-2")])["ready"])
        self.assertIn("blind", " ".join(ev("P0", [make("Opus", "run-opus-1", blind=True)])["reasons"]))

    def test_legacy_fable_and_opus_gate_is_honoured_on_the_unchanged_digest(self):
        rs = [legacy("Fable", "run-fable-1"), legacy("Opus", "run-opus-1")]
        out = ev("P0", rs)
        self.assertTrue(out["ready"], out["reasons"])
        self.assertEqual(out["gatePolicy"], "1.0.0")
        changed = protocol.evaluate(PID, D2, "P0", rs, graph_ok=True, evidence_ok=True)
        self.assertFalse(changed["ready"])
        self.assertTrue(changed["reasons"][0].startswith("needs an independent"))

    def test_legacy_gate_is_not_met_by_one_family(self):
        self.assertFalse(ev("P0", [legacy("Opus", "run-opus-1")])["ready"])
        self.assertTrue(ev("P1", [legacy("Fable", "run-fable-1")])["ready"])

    def test_p1_sonnet_and_opus(self):
        self.assertTrue(ev("P1", [make("Sonnet", "run-sonnet-1"), make("Opus", "run-opus-1")])["ready"])
        self.assertFalse(ev("P1", [make("Sonnet", "run-sonnet-1"), make("Sonnet", "run-sonnet-2")])["ready"])
        self.assertFalse(ev("P1", [make("Sonnet", "run-sonnet-1")])["ready"])

    def test_p2_audit_selected_or_not(self):
        chosen, plain = selected_ids("P2", True)[0], selected_ids("P2", False)[0]
        sonnet = lambda pid: make("Sonnet", "run-sonnet-1", pid=pid)  # noqa: E731
        a = protocol.evaluate(chosen, D1, "P2", [sonnet(chosen)], graph_ok=True, evidence_ok=True)
        b = protocol.evaluate(plain, D1, "P2", [sonnet(plain)], graph_ok=True, evidence_ok=True)
        self.assertTrue(a["auditSelected"])
        self.assertFalse(a["ready"])
        self.assertIn("audit", " ".join(a["reasons"]))
        self.assertFalse(b["auditSelected"])
        self.assertTrue(b["ready"])
        both = [sonnet(chosen), make("Opus", "run-opus-1", pid=chosen)]
        self.assertTrue(protocol.evaluate(chosen, D1, "P2", both, graph_ok=True, evidence_ok=True)["ready"])

    def test_sonnet_review_does_not_make_a_stale_digest_ready(self):
        out = protocol.evaluate(PID, D2, "P2", [make("Sonnet", "run-sonnet-1")], graph_ok=True, evidence_ok=True)
        self.assertFalse(out["ready"])

    def test_author_and_last_editor_are_excluded(self):
        edit = make("Sonnet", "run-edit-1", phase="IMPROVEMENT", digest=D1, output=D2, change="SUBSTANTIVE",
                    disposition="CORRECT", checks=[])
        own = make("Opus", "run-edit-1", digest=D2)
        other = make("Opus", "run-opus-2", digest=D2)
        at = lambda rs: protocol.evaluate(PID, D2, "P2", rs, graph_ok=True, evidence_ok=True)  # noqa: E731
        out = at([edit, own])
        self.assertFalse(out["ready"])
        self.assertTrue(any("own revision" in r for r in out["reasons"]))
        self.assertTrue(at([edit, own, other])["ready"])
        author = protocol.evaluate(PID, D1, "P2", [make("Opus", "run-author-1")], graph_ok=True, evidence_ok=True,
                                   authors={"run-author-1"})
        self.assertFalse(author["ready"])

    def test_open_material_finding_and_clearing(self):
        bad = make("Opus", "run-opus-1", disposition="CORRECT", findings=[finding()])
        self.assertFalse(ev("P2", [make("Sonnet", "run-sonnet-1"), bad])["ready"])
        later = make("Opus", "run-opus-1", at="2026-12-10T12:00:00Z")
        self.assertTrue(ev("P2", [make("Sonnet", "run-sonnet-1"), bad, later])["ready"])
        other = make("Opus", "run-opus-2", at="2026-12-10T12:00:00Z")
        self.assertFalse(ev("P2", [make("Sonnet", "run-sonnet-1"), bad, other])["ready"])

    def test_missing_validation_is_never_ready(self):
        rs = [make("Sonnet", "run-sonnet-1")]
        out = protocol.evaluate(PID, D1, "P3", rs)
        self.assertFalse(out["ready"])
        self.assertIn("evidence not validated", out["reasons"])
        self.assertIn("graph not validated", out["reasons"])
        self.assertIn("graph not validated", protocol.evaluate(PID, D1, "P3", rs, evidence_ok=True)["reasons"])
        self.assertIn("evidence not validated", protocol.evaluate(PID, D1, "P3", rs, graph_ok=True)["reasons"])
        self.assertIn("graph check failed", protocol.evaluate(PID, D1, "P3", rs, graph_ok=False,
                                                              evidence_ok=True)["reasons"])

    def test_package_readiness_without_verdicts_is_not_ready(self):
        props = {PID: {"digest": D1, "priority": "P3", "relationships": []}}
        rs = [make("Sonnet", "run-sonnet-1")]
        self.assertFalse(results.package_readiness(props, rs)[PID]["ready"])
        self.assertFalse(results.package_readiness(props, rs, {PID: True}, {})[PID]["ready"])
        self.assertTrue(results.package_readiness(props, rs, {PID: True}, {PID: True})[PID]["ready"])
        self.assertFalse(results.package_readiness(props, rs, {PID: True}, {PID: False})[PID]["ready"])


class Dependencies(unittest.TestCase):
    RELS = [{"type": "DEPENDS_ON", "target": DEP}]

    def at(self, rs, digests=None, rels=None, priority="P3"):
        return protocol.evaluate(PID, D1, priority, rs, graph_ok=True, evidence_ok=True,
                                 relationships=self.RELS if rels is None else rels,
                                 digests={DEP: DEP1} if digests is None else digests)

    def test_bound_current_digest_is_ready(self):
        self.assertTrue(self.at([make("Sonnet", "run-sonnet-1", deps={DEP: DEP1})])["ready"])

    def test_changed_dependency_withdraws_readiness(self):
        out = self.at([make("Sonnet", "run-sonnet-1", deps={DEP: DEP1})], digests={DEP: DEP2})
        self.assertFalse(out["ready"])
        self.assertTrue(any(f"stale: dependency {DEP} changed" in r for r in out["reasons"]), out["reasons"])

    def test_unbound_dependency_is_reported(self):
        out = self.at([make("Sonnet", "run-sonnet-1")])
        self.assertFalse(out["ready"])
        self.assertTrue(any("dependency digests not bound" in r for r in out["reasons"]))

    def test_all_three_edge_types_bind_and_others_do_not(self):
        for kind in ("EXCEPTION_TO", "DEFINES"):
            self.assertFalse(self.at([make("Sonnet", "run-sonnet-1")], rels=[{"type": kind, "target": DEP}])["ready"])
        self.assertTrue(self.at([make("Sonnet", "run-sonnet-1")], rels=[{"type": "SEE_ALSO", "target": DEP}])["ready"])

    def test_legacy_gate_warns_and_does_not_block(self):
        out = self.at([legacy("Opus", "run-opus-1")], priority="P1")
        self.assertTrue(out["ready"], out["reasons"])
        self.assertEqual(out["gatePolicy"], "1.0.0")
        self.assertIn("dependencies not bound (legacy)", out["warnings"])


class Validation(unittest.TestCase):
    def reject(self, mutate, fragment=None, **kw):
        r = copy.deepcopy(make(**kw))
        mutate(r)
        with self.assertRaises(protocol.ProtocolError) as ctx:
            protocol.validate_result(r)
        if fragment:
            self.assertIn(fragment, str(ctx.exception))

    def test_valid_1_1_0_and_1_0_0(self):
        make()
        legacy("Fable", "run-fable-1")
        make("Sonnet", "run-sonnet-1")

    def test_attestation_digest_mismatch_rejected(self):
        self.reject(lambda r: r["items"][0]["attestation"].update(propositionSha256=D2), "different digest")

    def test_attestation_policy_mismatch_rejected(self):
        self.reject(lambda r: r["items"][0]["attestation"].update(policyVersion="1.0.0"), "policyVersion")

    def test_pass_needs_attestation_and_reads(self):
        self.reject(lambda r: r["items"][0].pop("attestation"), "attestation")
        self.reject(lambda r: r["items"][0]["attestation"].update(evidenceRead=False), "read")
        self.reject(lambda r: r["items"][0]["attestation"].update(contextRead=False), "read")
        self.reject(lambda r: r["items"][0]["attestation"].pop("blind"), "blind")
        self.reject(lambda r: r["items"][0]["attestation"].update(applicability="MAYBE"), "applicability")
        self.reject(lambda r: r["items"][0]["attestation"].pop("applicabilityBasis"), "applicabilityBasis")
        make(applicability="NOT_CHECKED")

    def test_blind_allowed_in_initial_and_final_reviews(self):
        make(phase="FINAL_REVIEW", blind=True)
        make(phase="INITIAL_REVIEW", blind=True)

    def test_policy_decides_who_may_review(self):
        make("Sonnet", "run-sonnet-1")
        with self.assertRaises(protocol.ProtocolError):
            make("Sonnet", "run-sonnet-1", policy_version="1.0.0")
        with self.assertRaises(protocol.ProtocolError):
            make("Haiku", "run-haiku-1")
        self.reject(lambda r: r.update(policyVersion="9.9.9"), "policyVersion")
        self.reject(lambda r: r.pop("policyVersion"), "policyVersion")
        with self.assertRaises(protocol.ProtocolError):
            legacy("Sonnet", "run-sonnet-1")  # 1.0.0 stays Fable or Opus

    def test_pass_needs_evidence_and_graph_checks(self):
        for kind in ("EVIDENCE", "GRAPH"):
            with self.assertRaises(protocol.ProtocolError):
                make(checks=[c for c in CHECKS if c["kind"] != kind])
        with self.assertRaises(protocol.ProtocolError):
            make(checks=[dict(c, result="NOT_RUN") for c in CHECKS])
        make(disposition="CORRECT", findings=[finding()], checks=[])  # no PASS item, no check needed

    def test_1_0_0_rejects_new_fields(self):
        r = copy.deepcopy(legacy("Opus", "run-opus-1"))
        r["policyVersion"] = "1.0.0"
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(r)

    def test_improvement_resolution_needs_evidence(self):
        def improver(**extra):
            f = finding(resolution="RESOLVED", **extra)
            return make("Sonnet", "run-imp-1", phase="IMPROVEMENT", disposition="CORRECT", findings=[f],
                        output=D2, change="SUBSTANTIVE", checks=[])

        with self.assertRaises(protocol.ProtocolError):
            improver()
        with self.assertRaises(protocol.ProtocolError):
            improver(resolutionNote="fixed")
        with self.assertRaises(protocol.ProtocolError):
            improver(resolutionNote="fixed", resolutionEvidence=[])
        with self.assertRaises(protocol.ProtocolError):
            improver(resolutionNote="fixed", resolutionEvidence=["source"])
        with self.assertRaises(protocol.ProtocolError):
            improver(resolutionNote=" ", resolutionEvidence=["e1"])
        improver(resolutionNote="the quoted line says 50%", resolutionEvidence=["e1", PASSAGE])
        for state in ("BOUNDED", "DISMISSED"):
            with self.assertRaises(protocol.ProtocolError):
                make("Sonnet", "run-imp-1", phase="IMPROVEMENT", disposition="CORRECT",
                     findings=[finding(resolution=state)], output=D2, change="SUBSTANTIVE", checks=[])
        # minor findings and open ones need no resolution evidence
        make("Sonnet", "run-imp-1", phase="IMPROVEMENT", disposition="CORRECT",
             findings=[finding(severity="MINOR", resolution="RESOLVED")], output=D2, change="NON_MATERIAL", checks=[])

    def test_edit_needs_a_change_kind(self):
        with self.assertRaises(protocol.ProtocolError):
            make("Sonnet", "run-imp-1", phase="IMPROVEMENT", disposition="CORRECT", output=D2, checks=[])
        with self.assertRaises(protocol.ProtocolError):
            make("Sonnet", "run-imp-1", phase="IMPROVEMENT", disposition="CORRECT", output=D2, change="BIG", checks=[])
        make("Sonnet", "run-imp-1", phase="IMPROVEMENT", disposition="CORRECT", output=D2, change="STALE_LIMITATION",
             checks=[])
        make("Sonnet", "run-imp-1", phase="IMPROVEMENT", disposition="CORRECT", output=D1, checks=[])  # unchanged
        self.reject(lambda r: r["items"][0].update(changeKind="NON_MATERIAL"), "classifies")

    def test_check_kind_and_dependency_digest_shapes(self):
        self.reject(lambda r: r["checks"][0].update(kind="MAGIC"), "kind")
        self.reject(lambda r: r["items"][0].update(dependencyDigests={"x": D1}), "dependencyDigests")
        self.reject(lambda r: r["items"][0].update(dependencyDigests={DEP: "short"}), "dependencyDigests")

    def test_existing_result_files_still_validate(self):
        root = pathlib.Path(__file__).resolve().parents[1] / queue.RESULTS
        entries, errors = results.load_results(root)
        self.assertEqual(errors, [])
        self.assertTrue(all(r["protocolVersion"] in protocol.SUPPORTED_VERSIONS for _, r in entries))
        self.assertTrue(entries)


class SnapshotValidation(unittest.TestCase):
    """The queue snapshot never turns a missing validation into success."""

    def corpus(self, root, source_hash="f" * 64, cited_hash="f" * 64):
        pdir = pathlib.Path(root) / queue.PROP_DIR
        pdir.mkdir(parents=True)
        (pathlib.Path(root) / queue.SOURCES).parent.mkdir(parents=True)
        (pathlib.Path(root) / queue.SOURCES).write_text(
            json.dumps({"id": "src-1", "sha256": source_hash, "authority": "LAW"}) + "\n")
        prop = {"id": PID, "schemaVersion": "1.2.0", "claim": "x",
                "evidence": [{"sourceId": "src-1", "sourceSha256": cited_hash}]}
        (pdir / f"{PID}.json").write_text(json.dumps(prop))
        rdir = pathlib.Path(root) / queue.RESULTS
        rdir.mkdir(parents=True)
        return prop

    def digest(self, p):
        return D1

    def snapshot(self, root, **kw):
        for session in ("run-opus-1", "run-opus-2"):  # two blind Opus sessions meet every tier of policy 2.0.0
            r = make("Opus", session, blind=True)
            (pathlib.Path(root) / queue.RESULTS / results.RESULT_NAME.format(
                package=r["packageId"], phase=r["phase"], session=session)).write_text(json.dumps(r))
        return queue.snapshot(root, digest_fn=self.digest, **kw)

    def test_no_verdict_is_not_validated_and_not_ready(self):
        with tempfile.TemporaryDirectory() as d:
            self.corpus(d)
            rec = self.snapshot(d)["records"][PID]
            self.assertEqual((rec["structural"], rec["graph"]), ("NOT_VALIDATED", "NOT_VALIDATED"))
            self.assertFalse(rec["ready"])
            self.assertFalse(rec["factoryReady"])
            self.assertIn("evidence not validated", rec["reasons"])

    def test_explicit_pass_makes_it_ready_with_the_distinct_fields(self):
        with tempfile.TemporaryDirectory() as d:
            self.corpus(d)
            rec = self.snapshot(d, graph_ok={PID: True}, evidence_ok={PID: True})["records"][PID]
            self.assertTrue(rec["ready"], rec["reasons"])
            self.assertEqual((rec["structural"], rec["graph"], rec["formalStatus"]), ("PASS", "PASS", "PROPOSED"))
            self.assertEqual((rec["applicability"], rec["gatePolicy"], rec["auditSelected"]),
                             ("VERIFIED", "2.1.0", policy.audit_selected(policy.current(), rec["gatePriority"], PID)))

    def test_source_drift_fails_even_if_the_caller_says_pass(self):
        with tempfile.TemporaryDirectory() as d:
            self.corpus(d, source_hash="9" * 64)
            rec = self.snapshot(d, graph_ok={PID: True}, evidence_ok={PID: True})["records"][PID]
            self.assertEqual(rec["structural"], "FAIL")
            self.assertFalse(rec["ready"])

    def test_graph_failure_blocks(self):
        with tempfile.TemporaryDirectory() as d:
            self.corpus(d)
            rec = self.snapshot(d, graph_ok={PID: False}, evidence_ok={PID: True})["records"][PID]
            self.assertEqual(rec["graph"], "FAIL")
            self.assertFalse(rec["ready"])

    def test_validate_evidence_runs_the_validator_once_and_caches_passes(self):
        calls = []

        def validator(proposition, exists):
            calls.append(proposition["id"])

        with tempfile.TemporaryDirectory() as d:
            prop = self.corpus(d)
            snap = queue.snapshot(d, digest_fn=self.digest)
            args = (d, snap["raw"], snap["sources"], self.digest)
            self.assertEqual(queue.validate_evidence(*args, validator=validator), {PID: True})
            self.assertEqual(queue.validate_evidence(*args, validator=validator), {PID: True})
            self.assertEqual(calls, [PID])  # second run came from the cache
            self.assertTrue((pathlib.Path(d) / queue.EVIDENCE_CACHE).is_file())
            snap["raw"][PID] = dict(prop, claim="changed")  # a changed record is validated again
            queue.validate_evidence(*args[:1], snap["raw"], *args[2:], validator=validator)
            self.assertEqual(calls, [PID, PID])

    def test_failing_validator_is_a_failure_and_is_not_cached(self):
        def validator(proposition, exists):
            raise ValueError("evidence quote not found")

        with tempfile.TemporaryDirectory() as d:
            self.corpus(d)
            snap = queue.snapshot(d, digest_fn=self.digest)
            args = (d, snap["raw"], snap["sources"], self.digest)
            self.assertEqual(queue.validate_evidence(*args, validator=validator), {PID: False})
            self.assertEqual(queue.validate_evidence(*args, validator=lambda p, e: None), {PID: True})

    def test_graph_validation_marks_records_with_errors(self):
        a, b = pid_n(1), pid_n(2)
        raw = {a: {"id": a, "evidence": [], "relationships": [{"type": "DEPENDS_ON", "target": pid_n(99)}]},
               b: {"id": b, "evidence": [], "relationships": []}}
        verdicts, summary = queue.validate_graph(raw)
        self.assertEqual(verdicts, {a: False, b: True})
        self.assertEqual(summary["recordsWithErrors"], 1)


class FormalRecord(unittest.TestCase):
    def entries(self, *rs):
        return [(f"f{n}.json", r) for n, r in enumerate(rs)]

    def test_sonnet_pass_is_never_transcribed(self):
        es = self.entries(make("Sonnet", "run-sonnet-1"), make("Opus", "run-opus-1"))
        got = record.passing(es, PID, D1)
        self.assertEqual([p["family"] for p in got], ["Opus"])

    def test_formal_review_needs_structured_applicability(self):
        yes, no = make("Opus", "run-opus-1"), make("Opus", "run-opus-2", applicability="NOT_CHECKED")
        self.assertTrue(record.applicability_confirmed(yes["items"][0]))
        self.assertFalse(record.applicability_confirmed(no["items"][0]))
        # free text does not confirm a 1.1.0 result, but still does a legacy 1.0.0 one
        text = make("Opus", "run-opus-3", applicability="NOT_CHECKED", notes="Applicability checked: yes")
        self.assertFalse(record.applicability_confirmed(text["items"][0]))
        old = legacy("Opus", "run-opus-4", notes="Applicability checked: yes")
        self.assertTrue(record.applicability_confirmed(old["items"][0]))
        self.assertFalse(record.applicability_confirmed(legacy("Opus", "run-opus-5", notes="looks fine")["items"][0]))




class GPT62Policy(unittest.TestCase):
    def gpt(self, session="run-gpt62-1", **kw):
        return make("GPT-6.2", session, policy_version="2.1.0", **kw)

    def test_new_family_is_valid_only_under_authorizing_policy(self):
        self.gpt()
        with self.assertRaises(protocol.ProtocolError):
            make("GPT-6.2", "run-gpt62-1", policy_version="2.0.0")
        with self.assertRaises(protocol.ProtocolError):
            legacy("GPT-6.2", "run-gpt62-1")
        # main already authorizes GPT-6.2 as an improver under the earlier policy.
        make("GPT-6.2", "run-gpt62-1", policy_version="2.0.0",
             phase="IMPROVEMENT", disposition="CORRECT", output=D2, change="SUBSTANTIVE", checks=[])

    def test_p0_two_opus_slots_unchanged(self):
        opus = make("Opus", "run-opus-1", blind=True)
        self.assertFalse(ev("P0", [opus, self.gpt(blind=True)])["ready"])
        self.assertTrue(ev("P0", [opus, make("Opus", "run-opus-2", blind=True), self.gpt(blind=True)])["ready"])

    def test_p1_and_unknown_require_separate_opus(self):
        gpt = self.gpt()
        for tier in ("P1", "UNKNOWN"):
            self.assertFalse(ev(tier, [gpt])["ready"])
            self.assertFalse(ev(tier, [gpt, self.gpt("run-gpt62-2")])["ready"])
            self.assertFalse(ev(tier, [gpt, make("Opus", "run-gpt62-1")])["ready"])
            self.assertTrue(ev(tier, [gpt, make("Opus", "run-opus-1")])["ready"])

    def test_lower_tiers_keep_same_audit_sample_and_opus_requirement(self):
        for tier in ("P2", "P3"):
            chosen, plain = selected_ids(tier, True)[0], selected_ids(tier, False)[0]
            self.assertTrue(policy.audit_selected(V21, tier, chosen))
            self.assertFalse(policy.audit_selected(V21, tier, plain))
            for n in range(1, 100):
                self.assertEqual(policy.audit_selected(V21, tier, pid_n(n)), policy.audit_selected(V2, tier, pid_n(n)))
            def evaluate(pid, rs):
                return protocol.evaluate(pid, D1, tier, rs, graph_ok=True, evidence_ok=True)
            self.assertTrue(evaluate(plain, [self.gpt(pid=plain)])["ready"])
            self.assertFalse(evaluate(chosen, [self.gpt(pid=chosen)])["ready"])
            self.assertTrue(evaluate(chosen, [self.gpt(pid=chosen), make("Opus", "run-opus-1", pid=chosen)])["ready"])

    def test_formal_review_and_own_revision_exclusion(self):
        edit = self.gpt(phase="IMPROVEMENT", disposition="CORRECT", output=D2, change="SUBSTANTIVE", checks=[])
        own = self.gpt(digest=D2)
        other = self.gpt("run-gpt62-2", digest=D2)
        self.assertEqual([x["family"] for x in record.passing([("review.json", other)], PID, D2)], ["GPT-6.2"])
        self.assertEqual(record.passing([("edit.json", edit), ("own.json", own)], PID, D2), [])
        self.assertFalse(protocol.evaluate(PID, D2, "P1", [edit, own, make("Opus", "run-opus-1", digest=D2)],
                                           graph_ok=True, evidence_ok=True)["ready"])
        self.assertTrue(protocol.evaluate(PID, D2, "P1", [edit, other, make("Opus", "run-opus-1", digest=D2)],
                                          graph_ok=True, evidence_ok=True)["ready"])

    def test_open_gpt_finding_blocks_even_two_opus_passes(self):
        bad = self.gpt(disposition="CORRECT", findings=[finding()], checks=[])
        rs = [bad, make("Opus", "run-opus-1", blind=True), make("Opus", "run-opus-2", blind=True)]
        self.assertFalse(ev("P0", rs)["ready"])

    def test_gpt_dependency_and_validation_gates_remain(self):
        rels = [{"type": "DEPENDS_ON", "target": DEP}]
        passes_ = [self.gpt(), make("Opus", "run-opus-1", deps={DEP: DEP1})]
        self.assertFalse(ev("P1", passes_, relationships=rels, digests={DEP: DEP1})["ready"])
        bound = [self.gpt(deps={DEP: DEP1}), passes_[1]]
        self.assertTrue(ev("P1", bound, relationships=rels, digests={DEP: DEP1})["ready"])
        self.assertFalse(ev("P1", bound, relationships=rels, digests={DEP: DEP2})["ready"])
        self.assertFalse(ev("P1", bound, evidence_ok=None)["ready"])
        self.assertFalse(ev("P1", bound, graph_ok=None)["ready"])


class PairwiseBlindness(unittest.TestCase):
    """A session cannot have seen a conclusion written after it finished (ADR 0058 amendment)."""

    def setUp(self):
        import datetime
        self.policy = policy.current(policy.load())
        self.t0 = datetime.datetime(2026, 1, 1, tzinfo=datetime.timezone.utc)
        self.t1 = self.t0 + datetime.timedelta(hours=1)
        self.pid = "lk-00000000-0000-4000-8000-000000000000"

    def p(self, session, blind, when):
        return {"session": session, "family": "Opus", "blind": blind, "policyVersion": "2.0.0", "when": when}

    def test_earlier_unattested_session_pairs_with_a_later_blind_one(self):
        self.assertTrue(policy.gate(self.policy, "P0", self.pid, [self.p("a", False, self.t0), self.p("b", True, self.t1)])[0])

    def test_later_unattested_session_does_not_count(self):
        self.assertFalse(policy.gate(self.policy, "P0", self.pid, [self.p("a", True, self.t0), self.p("b", False, self.t1)])[0])

    def test_two_unattested_sessions_do_not_count(self):
        self.assertFalse(policy.gate(self.policy, "P0", self.pid, [self.p("a", False, self.t0), self.p("b", False, self.t1)])[0])


class FutureTimes(unittest.TestCase):
    def test_future_completion_is_rejected(self):
        import datetime
        now = datetime.datetime(2026, 12, 10, 12, 0, tzinfo=datetime.timezone.utc)
        r = {"startedAt": "2026-12-10T11:00:00Z", "completedAt": "2026-12-10T12:30:00Z"}
        self.assertTrue(results._future(r, now))
        r["completedAt"] = "2026-12-10T12:05:00Z"
        self.assertFalse(results._future(r, now))


def full_gate(digest=D1, **kw):
    return [make("Opus", "run-opus-1", blind=True, digest=digest, **kw),
            make("Opus", "run-opus-2", blind=True, digest=digest, **kw)]


class StartDates(unittest.TestCase):
    """ADR 0058, start-date amendment: a sourced start date added to a fully reviewed text needs one separate review."""

    def edit(self, session="run-dates-1", findings=()):
        return legacy("Opus", session, phase="IMPROVEMENT", disposition="CORRECT", output=D2, findings=findings,
                      at="2026-12-10T12:00:00Z")

    def at(self, rs, priority="P0", **kw):
        kw.setdefault("undated", {PID: D1})
        return protocol.evaluate(PID, D2, priority, rs, graph_ok=kw.pop("graph_ok", True), evidence_ok=True, **kw)

    def check(self, session="run-check-1", family="Opus", **kw):
        return make(family, session, phase="FINAL_REVIEW", digest=D2, at="2026-12-10T13:00:00Z", **kw)

    def test_one_separate_opus_check_is_enough(self):
        out = self.at([*full_gate(), self.edit(), self.check()])
        self.assertTrue(out["ready"], out["reasons"])
        self.assertEqual(out["gatePolicy"], "2.1.0")
        self.assertIn("start date added after the full review and checked by one separate session", out["warnings"])

    def test_without_the_check_or_the_unchanged_text_it_is_not_ready(self):
        self.assertFalse(self.at([*full_gate(), self.edit()])["ready"])
        self.assertFalse(self.at([*full_gate(), self.edit(), self.check()], undated={})["ready"])
        self.assertFalse(self.at([*full_gate(), self.edit(), self.check()], undated={PID: "f" * 64})["ready"])

    def test_the_earlier_text_must_have_met_its_full_gate(self):
        self.assertFalse(self.at([full_gate()[0], self.edit(), self.check()])["ready"])
        objection = make("Opus", "run-opus-3", disposition="CORRECT", findings=[finding()], at="2026-12-10T11:30:00Z")
        self.assertFalse(self.at([*full_gate(), objection, self.edit(), self.check()])["ready"])

    def test_writer_earlier_reviewer_and_other_families_do_not_count(self):
        for kw in ({"session": "run-dates-1"}, {"session": "run-opus-1"}, {"family": "Sonnet"}):
            with self.subTest(kw):
                self.assertFalse(self.at([*full_gate(), self.edit(), self.check(**kw)])["ready"])

    def test_objections_on_the_dated_revision_still_block(self):
        wrong = self.check("run-check-2", disposition="CORRECT", findings=[finding(code="TIME")])
        self.assertFalse(self.at([*full_gate(), self.edit(), self.check(), wrong])["ready"])
        self.assertFalse(self.at([*full_gate(), self.edit(findings=[finding()]), self.check()])["ready"])
        self.assertFalse(self.at([*full_gate(), self.edit(), self.check()], graph_ok=False)["ready"])

    def test_a_dependency_that_only_gained_a_start_date_stays_bound(self):
        edges = [{"type": "DEPENDS_ON", "target": OTHER}]
        rs = full_gate(deps={OTHER: D1})
        ready = lambda undated: protocol.evaluate(PID, D1, "P0", rs, graph_ok=True, evidence_ok=True,  # noqa: E731
                                                  relationships=edges, digests={OTHER: D2}, undated=undated)["ready"]
        self.assertTrue(ready({OTHER: D1}))
        self.assertFalse(ready({}))
        self.assertFalse(ready({OTHER: "f" * 64}))

    def test_only_a_sourced_start_date_is_recognized(self):
        claim = lambda *ids: {"text": "synthetic", "evidenceIds": list(ids)}  # noqa: E731
        reviewed = {"id": PID, "title": "synthetic", "action": claim("e1"),
                    "evidence": [{"id": "e1", "quote": "a"}]}
        start = {"status": "KNOWN", "value": "2026-01-01", "evidenceIds": ["e1", "e2"]}
        dated = dict(reviewed, evidence=[*reviewed["evidence"], {"id": "e2", "quote": "b"}],
                     legalValidity={"applicationFrom": start, "applicationUntil": {"status": "OPEN_ENDED"},
                                    "verifiedOn": "2026-12-23"})
        self.assertEqual(start_dates.without_start_date(dated), reviewed)
        self.assertNotEqual(start_dates.without_start_date(dict(dated, title="changed")), reviewed)
        extra = dict(dated, evidence=[*dated["evidence"], {"id": "e3", "quote": "not cited by the date"}])
        self.assertNotEqual(start_dates.without_start_date(extra), reviewed)
        self.assertIsNone(start_dates.without_start_date(reviewed))
        for change in ({"applicationUntil": dict(start)}, {"repeal": dict(start)}, {"transitional": [claim("e1")]},
                       {"intervals": []}, {"applicationFrom": {"status": "UNKNOWN"}}):
            with self.subTest(change):
                validity = {**dated["legalValidity"], **change}
                self.assertIsNone(start_dates.without_start_date(dict(dated, legalValidity=validity)))


if __name__ == "__main__":
    unittest.main()

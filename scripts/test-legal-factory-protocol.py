#!/usr/bin/env python3
"""LR1-B: synthetic fixtures for the review protocol and the factory readiness gate (review-protocol.md, Acceptance)."""
import copy
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from legalfactory import protocol  # noqa: E402

PID = "lk-11111111-1111-4111-8111-111111111111"
OTHER = "lk-22222222-2222-4222-8222-222222222222"
D1, D2 = "a" * 64, "b" * 64
PASSAGE = "p-" + "c" * 24


def result(family="Opus", session="run-reviewer-1", phase="INITIAL_REVIEW", disposition="PASS", findings=(),
           digest=D1, pid=PID, output=None, blocked=(), successors=(), at="2026-12-10T11:00:00Z"):
    item = {"propositionId": pid, "inputSha256": digest, "digestVersion": "2", "disposition": disposition,
            "findings": list(findings), "passages": [{"passageId": PASSAGE, "outcome": "YIELDED_CLAIMS"}]}
    if output:
        item["outputSha256"] = output
    if successors:
        item["successorIds"] = list(successors)
    r = {"schemaVersion": "1.0.0", "protocolVersion": "1.0.0", "packageId": "lp-" + "d" * 24, "phase": phase,
         "actor": {"role": "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER", "family": family, "sessionId": session},
         "baseCommit": "e" * 40, "startedAt": "2026-12-10T00:00:00Z", "completedAt": at,
         "assigned": [pid] + [b["propositionId"] for b in blocked], "items": [item], "blocked": list(blocked),
         "checks": []}
    return protocol.validate_result(r)


def finding(code, severity="MAJOR", resolution="OPEN", **extra):
    f = {"id": "f1", "code": code, "severity": severity, "path": "/action/text", "explanation": f"synthetic {code}",
         "resolution": resolution, "evidenceIds": ["e1"]}
    f.update(extra)
    return f


class Defects(unittest.TestCase):
    """Each semantic defect named by the protocol, recorded as a finding, keeps the record out of the gate."""

    CASES = {
        "wrong actor (client instead of contractor)": ("ACTOR", "CRITICAL"),
        "50% read as 'up to 50%'": ("QUANTITY", "CRITICAL"),
        "inclusive boundary read as exclusive (EUR 30,000 or more vs above EUR 30,000)": ("QUANTITY", "MAJOR"),
        "alternative conditions misread as cumulative": ("LOGIC", "MAJOR"),
        "omitted cross-referenced exception": ("EXCEPTIONS", "MAJOR"),
        "stale source version or date": ("CURRENCY", "MAJOR"),
        "guidance presented as binding law": ("AUTHORITY", "MAJOR"),
    }

    def test_each_defect_blocks_readiness(self):
        for name, (code, severity) in self.CASES.items():
            with self.subTest(name):
                r = result(disposition="CORRECT", findings=[finding(code, severity, proposedCorrection=name)])
                ready, reasons, _ = protocol.readiness(PID, D1, "P1", [r])
                self.assertFalse(ready)
                self.assertTrue(any("CORRECT" in x for x in reasons))

    def test_adversarial_purpose_cannot_supply_ordinary_quorum_or_clear_ordinary_objection(self):
        ordinary = result(session="run-ordinary")
        targeted = result(session="run-targeted")
        targeted["reviewPurpose"] = "ADVERSARIAL"
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(targeted)  # legacy protocol cannot assert the new purpose
        targeted.update(schemaVersion="1.1.0", protocolVersion="1.1.0", policyVersion="2.1.0")
        targeted["items"][0]["attestation"] = {
            "propositionSha256": D1, "policyVersion": "2.1.0", "evidenceRead": True,
            "contextRead": True, "applicability": "NOT_CHECKED", "blind": True}
        # Protocol 1.1.0 PASS fixtures require both typed validation checks.
        for kind in ("EVIDENCE", "GRAPH"):
            with self.assertRaisesRegex(protocol.ProtocolError, kind):
                protocol.validate_result(targeted)
            targeted["checks"].append({"command": f"synthetic {kind.lower()} check", "kind": kind, "result": "PASS"})
        protocol.validate_result(targeted)
        self.assertEqual(protocol.readiness(PID, D1, "P0", [ordinary, targeted])[0],
                         protocol.readiness(PID, D1, "P0", [ordinary])[0])
        self.assertFalse(protocol.readiness(PID, D1, "P0", [targeted])[0])
        targeted["phase"] = "FINAL_REVIEW"
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(targeted)

    def test_pass_with_open_material_finding_is_invalid(self):
        for severity in ("CRITICAL", "MAJOR"):
            with self.assertRaises(protocol.ProtocolError):
                result(findings=[finding("LOGIC", severity)])

    def test_pass_with_minor_or_resolved_finding_is_valid(self):
        r = result(findings=[finding("TIME", "MINOR"), dict(finding("ACTOR"), id="f2", resolution="BOUNDED")])
        self.assertTrue(protocol.readiness(PID, D1, "P1", [r])[0])

    def test_material_evidence_finding_needs_evidence_or_missing_source(self):
        f = finding("EVIDENCE")
        del f["evidenceIds"]
        with self.assertRaises(protocol.ProtocolError):
            result(disposition="CORRECT", findings=[f])
        result(disposition="CORRECT", findings=[dict(f, missingSource="annex II not archived")])


class Independence(unittest.TestCase):
    def test_same_session_self_review_after_edit(self):
        edit = result(family="Sonnet", session="run-editor", phase="IMPROVEMENT", disposition="CORRECT",
                      digest=D1, output=D2)
        own = result(family="Opus", session="run-editor", digest=D2)
        ready, reasons, _ = protocol.readiness(PID, D2, "P1", [edit, own])
        self.assertFalse(ready)
        self.assertIn("reviewed its own revision", " ".join(reasons))
        other = result(family="Opus", session="run-reviewer-2", digest=D2)
        self.assertTrue(protocol.readiness(PID, D2, "P1", [edit, own, other])[0])  # self-review ignored, not counted

    def test_known_author_cannot_review(self):
        r = result(session="run-author")
        self.assertFalse(protocol.readiness(PID, D1, "P2", [r], authors={"run-author"})[0])

    def test_only_fable_or_opus_review(self):
        with self.assertRaises(protocol.ProtocolError):
            result(family="Sonnet")

    def test_gpt_improver_is_not_a_qualifying_reviewer(self):
        edit = result(family="GPT-6.2", session="run-gpt-improver", phase="IMPROVEMENT",
                      disposition="CORRECT", digest=D1, output=D2)
        self.assertFalse(protocol.readiness(PID, D2, "P1", [edit])[0])
        with self.assertRaises(protocol.ProtocolError):
            result(family="GPT-6.2", digest=D2)

    def test_improver_role_required_for_improvement(self):
        r = copy.deepcopy(result(family="Sonnet", phase="IMPROVEMENT", disposition="CORRECT", output=D2))
        r["actor"]["role"] = "REVIEWER"
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(r)


class RevisionBinding(unittest.TestCase):
    def test_stale_digest_does_not_count(self):
        old = result(digest=D1)
        ready, reasons, _ = protocol.readiness(PID, D2, "P1", [old])
        self.assertFalse(ready)

    def test_p0_needs_both_families_on_identical_digest(self):
        opus = result(family="Opus", session="run-opus", digest=D2)
        fable_old = result(family="Fable", session="run-fable", digest=D1)
        self.assertFalse(protocol.readiness(PID, D2, "P0", [opus, fable_old])[0])
        fable = result(family="Fable", session="run-fable-2", digest=D2)
        ready, reasons, families = protocol.readiness(PID, D2, "P0", [opus, fable_old, fable])
        self.assertTrue(ready, reasons)
        self.assertEqual(families, ["Fable", "Opus"])

    def test_p0_disagreement_blocks(self):
        opus = result(family="Opus", session="run-opus", digest=D1)
        fable = result(family="Fable", session="run-fable", digest=D1, disposition="NEEDS_HUMAN")
        ready, reasons, _ = protocol.readiness(PID, D1, "P0", [opus, fable])
        self.assertFalse(ready)
        self.assertIn("NEEDS_HUMAN", " ".join(reasons))

    def test_blocked_item_is_accounted_and_blocks(self):
        r = result(blocked=[{"propositionId": OTHER, "reason": "source not archived", "inputSha256": D1}])
        self.assertFalse(protocol.readiness(OTHER, D1, "P1", [r])[0])
        self.assertTrue(protocol.readiness(PID, D1, "P1", [r])[0])

    def test_every_assigned_item_appears_once(self):
        r = copy.deepcopy(result())
        r["assigned"].append(OTHER)
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(r)
        r["assigned"] = [PID]
        r["items"].append(copy.deepcopy(r["items"][0]))
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(r)

    def test_other_gates(self):
        r = result()
        self.assertFalse(protocol.readiness(PID, D1, "P1", [r], lifecycle="SUPERSEDED")[0])
        self.assertFalse(protocol.readiness(PID, D1, "P1", [r], graph_ok=False)[0])
        self.assertFalse(protocol.readiness(PID, D1, "P1", [r], evidence_ok=False)[0])

    def test_pass_must_name_read_passages(self):
        r = copy.deepcopy(result())
        r["items"][0]["passages"] = []
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(r)


SUCCESSOR = "lk-33333333-3333-4333-8333-333333333333"
D3 = "f" * 64


class IndependenceAndObjections(unittest.TestCase):
    def test_improver_cannot_pass_its_own_successor(self):  # H1
        split = result(family="Sonnet", session="run-improver", phase="IMPROVEMENT", disposition="SPLIT", pid=OTHER,
                       digest=D1, output=D2, successors=[PID])
        own = result(family="Opus", session="run-improver", digest=D2, pid=PID)
        ready, reasons, _ = protocol.readiness(PID, D2, "P1", [split, own])
        self.assertFalse(ready)
        self.assertIn("own revision", " ".join(reasons))
        other = result(family="Fable", session="run-independent", digest=D2, pid=PID)
        self.assertTrue(protocol.readiness(PID, D2, "P1", [split, own, other])[0])

    def test_every_writer_of_the_digest_is_excluded_whatever_the_time(self):  # H1, L1
        first = result(family="Sonnet", session="run-imp-a", phase="IMPROVEMENT", disposition="CORRECT", digest=D1,
                       output=D2, at="2026-12-10T10:00:00+02:00")  # 08:00Z, but sorts after "09:30:00Z" as text
        second = result(family="Sonnet", session="run-imp-b", phase="IMPROVEMENT", disposition="CORRECT", digest=D3,
                        output=D2, at="2026-12-10T09:30:00Z")
        for session in ("run-imp-a", "run-imp-b"):
            own = result(family="Opus", session=session, digest=D2)
            self.assertFalse(protocol.readiness(PID, D2, "P1", [first, second, own])[0], session)
        self.assertEqual(protocol.last_editor([first, second], PID, D2), "run-imp-b")
        self.assertTrue(protocol.readiness(PID, D2, "P1", [first, second, result(session="run-third", digest=D2)])[0])

    def test_open_improver_finding_on_current_digest_is_an_objection(self):  # M3
        edit = result(family="Sonnet", session="run-imp", phase="IMPROVEMENT", disposition="CORRECT", digest=D1,
                      output=D2, findings=[finding("SCOPE")])
        review = result(session="run-rev", digest=D2)
        ready, reasons, _ = protocol.readiness(PID, D2, "P1", [edit, review])
        self.assertFalse(ready)
        self.assertIn("open material", " ".join(reasons))
        resolved = result(family="Sonnet", session="run-imp", phase="IMPROVEMENT", disposition="CORRECT", digest=D1,
                          output=D2, findings=[finding("SCOPE", resolution="RESOLVED")])
        self.assertTrue(protocol.readiness(PID, D2, "P1", [resolved, review])[0])

    def test_blocked_entry_of_an_improvement_blocks(self):  # M3
        edit = result(family="Sonnet", session="run-imp", phase="IMPROVEMENT", disposition="CORRECT", digest=D1,
                      output=D2, blocked=[{"propositionId": OTHER, "reason": "source missing", "inputSha256": D2}])
        review = result(session="run-rev", digest=D2, pid=OTHER)
        self.assertFalse(protocol.readiness(OTHER, D2, "P1", [edit, review])[0])

    def test_non_pass_is_cleared_only_by_a_later_pass_of_the_same_session(self):  # L3
        no = result(session="run-rev", disposition="NEEDS_HUMAN", at="2026-12-10T09:00:00Z")
        yes_later = result(session="run-rev", phase="FINAL_REVIEW", at="2026-12-10T10:00:00+00:00")
        self.assertTrue(protocol.readiness(PID, D1, "P1", [no, yes_later])[0])
        self.assertTrue(protocol.readiness(PID, D1, "P1", [yes_later, no])[0])  # order of the list is irrelevant
        yes_earlier = result(session="run-rev", at="2026-12-10T08:00:00Z")
        no_later = result(session="run-rev", phase="FINAL_REVIEW", disposition="NEEDS_HUMAN", at="2026-12-10T09:00:00Z")
        self.assertFalse(protocol.readiness(PID, D1, "P1", [yes_earlier, no_later])[0])
        other = result(session="run-other", phase="FINAL_REVIEW", family="Fable", at="2026-12-10T10:00:00Z")
        self.assertFalse(protocol.readiness(PID, D1, "P1", [no, other])[0])  # another session cannot clear it
        offset = result(session="run-rev", phase="FINAL_REVIEW", at="2026-12-10T10:00:00+02:00")  # 08:00Z: earlier
        self.assertFalse(protocol.readiness(PID, D1, "P1", [no, offset])[0])


class MalformedResults(unittest.TestCase):
    def base(self):
        return copy.deepcopy(result(blocked=[{"propositionId": OTHER, "reason": "x", "inputSha256": D1}]))

    def test_valid_with_every_optional_field(self):
        r = self.base()
        r["effort"] = {"wallSeconds": 1.5, "tokens": 10, "toolCalls": 2}
        r["sourceSnapshot"] = [{"sourceId": "s1", "sourceSha256": D1}]
        r["notes"] = ""
        r["checks"] = [{"command": "c", "result": "PASS", "seconds": 0, "detail": ""}]
        r["items"][0]["unreadSources"] = ["s2: not archived"]
        r["items"][0]["notes"] = "n"
        r["items"][0]["passages"][0]["note"] = "n"
        protocol.validate_result(r)

    def test_finding_mapping_accepts_real_finding_ids_and_rejects_others(self):
        r = result(phase="IMPROVEMENT", disposition="CORRECT", output=D2, session="run-improver",
                   findings=[finding("SCOPE")])
        r.update(schemaVersion="1.1.0", protocolVersion="1.1.0", policyVersion="2.1.0",
                 remediationClaim={"fence": 1, "findingTargetsSha256": D1})
        r["items"][0].update(digestVersion="2", changeKind="SUBSTANTIVE")
        mapping = {"observationId": "lf-" + D1, "originResultReference": "docs/r.json", "originResultSha256": D1,
                   "originFindingId": "f1", "originFindingSha256": D1, "improvementFindingId": "f1"}
        for ident in ("f1", "f9", "f10", "f123"):
            r["items"][0]["findingMappings"] = [dict(mapping, originFindingId=ident)]
            protocol.validate_result(r)
        for ident in ("f0", "f01", "f", "f1\\", "f1\\d", "x1", "f1 ", 1, None):
            r["items"][0]["findingMappings"] = [dict(mapping, originFindingId=ident)]
            with self.assertRaisesRegex(protocol.ProtocolError, "invalid finding mapping"):
                protocol.validate_result(r)

    def test_malformed_input_raises_protocol_error_only(self):  # M4
        def at(*path, value):
            def mutate(r):
                node = r
                for key in path[:-1]:
                    node = node[key]
                node[path[-1]] = value
            return mutate

        mutations = [
            at("blocked", 0, "propositionId", value="x"), at("blocked", 0, "propositionId", value=[1]),
            at("blocked", 0, "inputSha256", value="zz"), at("blocked", 0, "reason", value=5),
            at("assigned", 0, value="x"), at("assigned", 0, value=[1]),
            at("effort", value={"tokens": -1}), at("effort", value={"tokens": 1.5}), at("effort", value={"tokens": True}),
            at("effort", value={"wallSeconds": "1"}), at("effort", value={"other": 1}), at("effort", value=[]),
            at("startedAt", value="2026-12-10 00:00:00Z"), at("completedAt", value="2026-12-10"),
            at("completedAt", value=5), at("notes", value=5),
            at("sourceSnapshot", value=[1]), at("sourceSnapshot", value=[{"sourceId": "s"}]),
            at("sourceSnapshot", value=[{"sourceId": "s", "sourceSha256": "z"}]), at("sourceSnapshot", value=5),
            at("items", 0, "notes", value=5), at("items", 0, "unreadSources", value=[5]),
            at("items", 0, "unreadSources", value="x"), at("items", 0, "successorIds", value="x"),
            at("items", 0, "registerLinks", value=5), at("items", 0, "findings", value=5),
            at("items", 0, "findings", value=[5]), at("items", 0, "passages", value=[5]),
            at("items", 0, "passages", 0, "note", value=5), at("items", 0, value=None), at("items", value=5),
            at("blocked", value=[1]), at("blocked", value=5), at("checks", value=[1]), at("checks", value=5),
            at("checks", value=[{"command": "c", "result": "PASS", "seconds": -1}]),
            at("checks", value=[{"command": "c", "result": "PASS", "seconds": True}]),
            at("checks", value=[{"command": "c", "result": "PASS", "detail": 5}]),
            at("checks", value=[{"command": "", "result": "PASS"}]),
            at("actor", value=5), at("actor", "assignedBy", value="x"), at("actor", "sessionId", value=[1]),
            at("phase", value=[1]), at("packageId", value=[1]), at("baseCommit", value=[1]),
        ]
        for n, mutate in enumerate(mutations):
            r = self.base()
            mutate(r)
            with self.assertRaises(protocol.ProtocolError, msg=f"mutation {n}"):
                protocol.validate_result(r)
        for key, value in (("missingSource", 5), ("proposedCorrection", 5), ("missingSource", ""),
                           ("evidenceIds", [[1]]), ("evidenceIds", "e1")):
            r = self.base()
            r["items"][0]["findings"] = [finding("SCOPE", severity="MINOR", **{key: value})]
            with self.assertRaises(protocol.ProtocolError, msg=key):
                protocol.validate_result(r)
        for bad in (None, 5, [], "x"):
            with self.assertRaises(protocol.ProtocolError):
                protocol.validate_result(bad)


if __name__ == "__main__":
    unittest.main()

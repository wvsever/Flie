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
           digest=D1, pid=PID, output=None, blocked=()):
    item = {"propositionId": pid, "inputSha256": digest, "digestVersion": "2", "disposition": disposition,
            "findings": list(findings), "passages": [{"passageId": PASSAGE, "outcome": "YIELDED_CLAIMS"}]}
    if output:
        item["outputSha256"] = output
    r = {"schemaVersion": "1.0.0", "protocolVersion": "1.0.0", "packageId": "lp-" + "d" * 24, "phase": phase,
         "actor": {"role": "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER", "family": family, "sessionId": session},
         "baseCommit": "e" * 40, "startedAt": "2026-12-10T10:00:00Z", "completedAt": "2026-12-10T11:00:00Z",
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


if __name__ == "__main__":
    unittest.main()

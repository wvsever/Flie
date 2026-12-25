#!/usr/bin/env python3
"""Tests of the remote execution interface of the legal review factory (ADR 0060).

A bare repository stands for GitHub; clones of it stand for the Actions runners of concurrent workflow runs. The
claim ledger, the response branch and publication branches are real git branches of that bare repository. Synthetic
propositions only; no network, no model, no corpus reads."""
import argparse
import base64
import concurrent.futures
import copy
import datetime
import hashlib
import importlib.util
import itertools
import json
import os
import shutil
import pathlib
import subprocess
import sys
import tempfile
import threading
import time
import unittest
import uuid
from unittest import mock

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import claims, contextview, guard, protocol, quality, queue, remote, resource_telemetry, scheduling  # noqa: E402
from legalfactory.remotestore import Store  # noqa: E402

REG0 = "REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"  # P0
DIGEST = queue.review_module().proposition_digest
SESSION_A, SESSION_B = "chatgpt-a1", "claude-b1"


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def prop(n, claim=None):
    return {"id": pid(n), "regulatoryIds": [REG0], "kind": "obligation", "title": claim or f"claim {n}",
            "evidence": [{"id": "e1", "sourceId": "src-a", "sourceSha256": "h" * 64,
                          "passageId": "p-" + f"{n:024x}"}], "review": None}


def git(cwd, *args):
    done = subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.invalid", *args], cwd=cwd,
                          capture_output=True, text=True)
    if done.returncode:
        raise AssertionError(f"git {args} failed: {done.stderr}")
    return done.stdout.strip()


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2) + "\n")


class Clock:
    def __init__(self):
        self.t = datetime.datetime(2026, 12, 12, 9, 0, tzinfo=datetime.timezone.utc)

    def __call__(self):
        return self.t

    def advance(self, seconds):
        self.t += datetime.timedelta(seconds=seconds)


class FakeTools:
    """Stands in for the repository scripts that need the real archive."""

    def __init__(self):
        self.calls, self.fail = [], set()

    def run(self, script, *args, cwd=None):
        self.calls.append((script,) + args)
        if script in self.fail:
            return {"exitCode": 1, "stdout": "", "stderr": f"{script} failed", "seconds": 0.0}
        if script == "legal-context.py" and "--propositions" in args:
            end = args.index("--output-dir")
            out = pathlib.Path(args[end + 1])
            for pid in args[args.index("--propositions") + 1:end]:
                (out / (pid + ".md")).write_text(f"# Legal context: {pid}\n", encoding="utf-8")
        if script == "legal-index.py" and "--passages" in args:
            ids = args[args.index("--passages") + 1:args.index("--source")]
            out = pathlib.Path(args[args.index("--output-dir") + 1])
            for passage in ids:
                (out / (passage + ".txt")).write_text(f"exact range {passage}\n", encoding="utf-8")
        if script == "legal-review-package.py":
            out = pathlib.Path(args[args.index("--output") + 1])
            out.write_text("# bundle\n" + " ".join(args[args.index("--ids") + 1:args.index("--output")]) + "\n")
            if "--index-output" in args:
                pathlib.Path(args[args.index("--index-output") + 1]).write_text(json.dumps({
                    "sha256": hashlib.sha256(out.read_bytes()).hexdigest(), "bytes": len(out.read_bytes())}))
        return {"exitCode": 0, "stdout": f"{script} {' '.join(args)}\n", "stderr": "", "seconds": 0.0}


def item(n, digest, disposition="PASS", findings=()):
    return {"propositionId": pid(n), "inputSha256": digest, "digestVersion": protocol.DIGEST_VERSION,
            "disposition": disposition, "findings": list(findings),
            "passages": [{"passageId": "p-" + f"{n:024x}", "outcome": "YIELDED_CLAIMS"}]}


def result(package, phase, session, items, family="Opus"):
    role = "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER"
    return {"schemaVersion": "1.0.0", "protocolVersion": "1.0.0", "packageId": package, "phase": phase,
            "actor": {"role": role, "family": family, "sessionId": session}, "baseCommit": "a" * 40,
            "startedAt": "2026-12-12T08:00:00Z", "completedAt": "2026-12-12T08:30:00Z",
            "assigned": [i["propositionId"] for i in items], "items": items, "blocked": [], "checks": []}


class ContextTelemetryTests(unittest.TestCase):
    def setUp(self):
        from legalfactory import context_telemetry
        self.telemetry = context_telemetry.ContextTelemetry()

    def allocation(self, rid, at, states, digest="a" * 64, session=SESSION_A, ref=None, replayed=False):
        request = {"requestId": rid, "sessionId": session, "operation": "claims.nextPrepared"}
        response = dict(request, status="OK", result={
            "replayed": replayed, "leaseUsable": True,
            "claim": {"session": session, "role": "REVIEWER", "packageId": "p",
                      "members": [{"id": pid(1), "digest": digest}, {"id": pid(2), "digest": digest}]},
            "preparedReview": {"packageId": "p", "requestId": ref or rid, "states": states}})
        self.telemetry.observe(request, response, at)

    def submission(self, rid, at, *, blocked=False, digest="a" * 64, reason=None,
                   session=SESSION_A, status="OK", request_matches=True):
        row = {"propositionId": pid(1)}
        if digest is not None:
            row["inputSha256"] = digest
        if blocked:
            row["reason"] = reason or "LEGISLATIVE_CONTEXT_INCOMPLETE: missing article 5 definition"
        submitted = {"phase": "INITIAL_REVIEW", "packageId": "p",
                     "actor": {"role": "REVIEWER", "sessionId": session},
                     "items": [] if blocked else [row], "blocked": [row] if blocked else []}
        request = {"requestId": rid, "sessionId": session, "operation": "submit.result",
                   "parameters": {"result": submitted}}
        response = dict(request, status=status, result={"phase": "INITIAL_REVIEW", "packageId": "p",
                                                        "reviewerSession": session})
        if not request_matches:
            response["requestId"] = "different"
        self.telemetry.observe(request, response, at)

    def test_warning_is_not_blocker_and_replays_do_not_count(self):
        self.allocation("a", 1, ["CONTEXT_INCOMPLETE", "SOURCE_MISSING"])
        self.allocation("a", 1, ["CONTEXT_INCOMPLETE", "SOURCE_MISSING"])
        self.allocation("replay", 2, ["CONTEXT_INCOMPLETE"], replayed=True)
        self.allocation("b", 3, ["READY_FOR_REVIEW"])
        report = self.telemetry.report()
        self.assertEqual(report["preparedReviewerAllocationsObserved"], 2)
        self.assertEqual(report["allocationsWithContextWarnings"], 1)
        self.assertEqual(report["distinctMemberDigestsInWarningPackages"], 2)
        self.assertEqual(report["memberDigestSetsWithLaterReadyPreparation"], 1)
        self.assertEqual(report["reportedContextBlockedItems"], 0)
        self.assertIsNone(report["currentlyStoppedAgents"])

    def test_exact_digest_and_later_accepted_review_required(self):
        self.submission("block", 10, blocked=True)
        self.submission("stale", 11, digest="b" * 64)
        self.submission("equal-time", 10)
        self.submission("failed", 12, status="STALE")
        self.submission("unbound-response", 12, request_matches=False)
        self.assertEqual(self.telemetry.report()["contextBlockedMemberDigestsWithLaterAcceptedReview"], 0)
        self.submission("recovered", 13, session=SESSION_B)
        report = self.telemetry.report()
        self.assertEqual(report["contextBlockedMemberDigestsWithLaterAcceptedReview"], 1)
        self.assertEqual(report["contextBlockedMemberDigestsWithoutLaterObservedReview"], 0)
        self.assertEqual(report["acceptedReviewedItems"], 3)
        self.assertEqual(report["reportedContextBlockedItems"], 1)
        self.assertEqual(report["contextBlockedItemFraction"], .25)
        self.submission("blocked-again", 14, blocked=True)
        self.assertEqual(self.telemetry.report()["contextBlockedMemberDigestsWithLaterAcceptedReview"], 0)

    def test_unbound_and_unclassified_blockers_are_not_invented_recovery(self):
        self.submission("unbound", 1, blocked=True, digest=None)
        self.submission("legacy", 2, blocked=True, reason="insufficient context")
        self.submission("review", 3)
        report = self.telemetry.report()
        self.assertEqual(report["reportedContextBlockedItems"], 1)
        self.assertEqual(report["reportedContextBlockedItemsWithoutDigest"], 1)
        self.assertEqual(report["otherOrUnclassifiedBlockedItems"], 1)
        self.assertEqual(report["distinctContextBlockedMemberDigests"], 0)
        self.assertEqual(report["distinctSessionsReportingContextBlockers"], 1)
        self.assertIsNone(report["actualReviewSecondsLost"])

    def test_same_preparation_reference_or_changed_members_is_not_recovery(self):
        self.allocation("warn", 1, ["CONTEXT_INCOMPLETE"], ref="original")
        self.allocation("same", 2, ["READY_FOR_REVIEW"], ref="original")
        self.allocation("changed", 3, ["READY_FOR_REVIEW"], digest="b" * 64)
        self.assertEqual(self.telemetry.report()["memberDigestSetsWithLaterReadyPreparation"], 0)


    def test_live_context_lease_snapshot_does_not_infer_agent_activity(self):
        from legalfactory import context_telemetry
        now = datetime.datetime(2026, 12, 21, 10, tzinfo=datetime.timezone.utc).timestamp()
        base = {"state": "CLAIMED", "role": "REVIEWER", "exclusiveLR7C": True,
                "session": SESSION_A, "members": [{"id": pid(1), "digest": "a" * 64}],
                "heartbeatAt": "2026-12-21T09:00:00Z", "expiresAt": "2026-12-21T11:00:00Z",
                "preparedPool": {"states": ["CONTEXT_INCOMPLETE", "INDEPENDENCE_BLOCKED"]}}
        data = {"revision": 42, "claims": [
            base, dict(base, session=SESSION_B, state="REVIEWING", preparedPool=None),
            dict(base, expiresAt="2026-12-21T09:30:00Z"),
            dict(base, exclusiveLR7C=False), dict(base, state="COMPLETE")]}
        report = context_telemetry.live_review_claims(data, now)
        self.assertEqual(report["ledgerRevision"], 42)
        self.assertEqual(report["liveExclusiveLR7CReviewerClaims"], 2)
        self.assertEqual(report["liveClaimsWithPreparationContextWarnings"], 1)
        self.assertEqual(report["liveClaimsWithUnknownPreparationState"], 1)
        self.assertEqual(report["liveClaimsWithIndependenceWarnings"], 1)
        self.assertEqual(report["liveClaimsWithoutLeaseActivityFor30Minutes"], 2)
        self.assertEqual(report["liveWarningClaimsWithoutLeaseActivityFor30Minutes"], 1)
        self.assertEqual(report["expiredButNotTransitionedReviewerClaims"], 1)
        self.assertEqual(report["oldestLeaseActivityAgeSeconds"], 3600)
        self.assertIsNone(report["currentlyStoppedAgents"])

    def test_context_prefetch_prioritizes_direct_scope_and_distributes_across_members(self):
        from legalfactory import review_preparation
        p = lambda n: "p-" + f"{n:024x}"
        files = {
            "context/a.md": ("## Other archived texts that cite the target article\n"
                             f"Why: cites art. 1. Passages: {p(9)}.\n"
                             "## Additional context omitted by collection limits\n"
                             f"- Context omitted: scope: x Art. 2 ({p(2)}): definitions.\n"
                             f"- Context omitted: scope: x Art. 3 ({p(3)}): scope.\n"
                             f"- Context omitted: scope: x Art. 4 ({p(4)}): scope.\n").encode(),
            "context/b.md": ("## Same instrument: articles the target cites\n"
                             f"Why: article cited by the target. Passages: {p(5)}.\n").encode(),
        }
        selected, omitted = review_preparation.passage_leads([], {}, files, limit=2)
        self.assertEqual(selected, [p(2), p(5)])
        self.assertEqual(set(selected + omitted), {p(2), p(3), p(4), p(5), p(9)})
        diag = review_preparation.diagnostics([], {}, files, [], omitted, [{"result": "PASS"}])
        self.assertEqual(diag["contextLocatorCountsByPriority"]["directContext"], 4)
        self.assertEqual(diag["omittedContextLocatorCountsByPriority"]["directContext"], 2)
        self.assertTrue(diag["prefetchBudgetLimited"])
        self.assertIn("CONTEXT_INCOMPLETE", diag["states"])


class DefectIntakeTests(unittest.TestCase):
    class API:
        def __init__(self):
            self.issues = []
            self.comments = {}
            self.writes = []
            self.fail_inventory = False

        def pages(self, path, query):
            from legalfactory import defect_intake
            if self.fail_inventory:
                raise defect_intake.IntakeError("ISSUE_INVENTORY_LIMIT")
            yield from self.issues if path == "/issues" else self.comments.get(path, [])

        def call(self, path, payload):
            self.writes.append((path, payload))
            if path == "/issues":
                row = dict(payload, number=123, state="open")
                self.issues.append(row)
                return row
            self.comments.setdefault(path, []).append(dict(
                payload, user={"id": 41898282, "login": "github-actions[bot]"}))
            return payload

    def setUp(self):
        from legalfactory import defect_intake
        self.intake = defect_intake
        self.api = self.API()
        self.params = {"component": "bundle.review", "defectKey": "target-article-omitted",
                       "title": "Target article omitted from review context",
                       "expected": "Assigned article present", "actual": "Assigned article missing",
                       "reproduction": "Request prepared bundle", "impact": "Review delayed"}
        self.evidence = [{"requestId": "fr-1", "operation": "bundle.review",
                          "status": "OK", "executorCommit": "a" * 40}]

    def test_create_deduplicate_and_append_distinct_observation(self):
        created = self.intake.intake(self.api, self.params, self.evidence)
        self.assertEqual(created["outcome"], "CREATED")
        self.assertEqual(created["issue"]["number"], 123)
        self.assertEqual(len(self.api.writes), 1)
        self.assertEqual(self.intake.intake(self.api, self.params, self.evidence)["outcome"], "ALREADY_REPORTED")
        self.api.issues[0]["state"] = "closed"
        next_evidence = [dict(self.evidence[0], requestId="fr-2")]
        result = self.intake.intake(self.api, self.params, next_evidence)
        self.assertEqual(result["outcome"], "EVIDENCE_ADDED")
        self.assertEqual(result["issue"]["state"], "closed")
        self.assertEqual(self.intake.intake(self.api, self.params, next_evidence)["outcome"], "ALREADY_REPORTED")
        self.assertEqual(len(self.api.writes), 2)
        self.assertFalse(result["legalApproval"])

    def test_possible_duplicates_require_explicit_resolution_and_ignore_pull_requests(self):
        self.api.issues = [{"number": 7, "title": self.params["title"], "state": "open", "body": ""},
                           {"number": 8, "title": self.params["title"], "state": "open", "pull_request": {}}]
        found = self.intake.intake(self.api, dict(self.params, action="FIND"), self.evidence)
        self.assertEqual(found["outcome"], "FOUND")
        self.assertEqual([x["number"] for x in found["possibleMatches"]], [7])
        self.assertEqual(self.intake.intake(self.api, self.params, self.evidence)["outcome"], "POSSIBLE_DUPLICATE")
        self.assertFalse(self.api.writes)
        result = self.intake.intake(self.api, dict(self.params, existingIssueNumber=7), self.evidence)
        self.assertEqual(result["outcome"], "EVIDENCE_ADDED")
        self.assertEqual(self.api.writes[0][0], "/issues/7/comments")
        self.assertTrue(result["aliasRecorded"])
        # Explicit association is durable even if the original issue is renamed.
        self.api.issues[0]["title"] = "Renamed legacy defect"
        result = self.intake.intake(self.api, dict(self.params, distinctFrom=[7]), self.evidence)
        self.assertEqual(result["outcome"], "ALREADY_REPORTED")
        self.assertEqual(result["issue"]["number"], 7)
        self.assertEqual(len(self.api.writes), 1)
        result = self.intake.intake(self.api, self.params, [dict(self.evidence[0], requestId="fr-2")])
        self.assertEqual(result["outcome"], "EVIDENCE_ADDED")
        self.assertEqual(result["issue"]["number"], 7)

    def test_differentiating_candidates_before_alias_allows_distinct_issue(self):
        self.api.issues = [{"number": 7, "title": self.params["title"], "state": "open", "body": ""}]
        result = self.intake.intake(self.api, dict(self.params, distinctFrom=[7]), self.evidence)
        self.assertEqual(result["outcome"], "CREATED")

    def test_root_cause_synonyms_and_overlapping_diagnostics_are_candidates(self):
        params = dict(self.params, component="issues.submit", defectKey="dedicated-lane-no-queue-admission",
                      title="Dedicated issue lane does not automatically admit accepted issue submissions",
                      expected="After a fenced issue submission is accepted the hosted worker attempts queue admission",
                      actual="The dedicated issue job omits QUEUE_ENABLED and has issues read not write")
        candidate = dict(params, defectKey="worker-missing-admission",
                         title="Independent issue request worker cannot automatically admit accepted PRs",
                         expected="After a fenced submission the independent worker performs queue admission",
                         actual="The execute issues job omits QUEUE_ENABLED and has issues read not write")
        body = "<!-- flie-factory-defect:v1:" + "a" * 64 + " -->\n" + self.intake.observation_text(
            candidate, [], "b" * 64)
        self.api.issues = [{"number": 7, "title": candidate["title"], "state": "open",
                           "body": body}]
        result = self.intake.intake(self.api, params, self.evidence)
        self.assertEqual(result["outcome"], "POSSIBLE_DUPLICATE")
        self.assertEqual([x["number"] for x in result["possibleMatches"]], [7])
        self.assertFalse(self.api.writes)

    def test_untrusted_comment_cannot_establish_alias(self):
        self.api.issues = [{"number": 7, "title": "Unrelated issue", "state": "open", "body": ""}]
        key = self.intake.fingerprint(self.params["component"], self.params["defectKey"])
        self.api.comments["/issues/7/comments"] = [
            {"body": "<!-- flie-factory-defect-alias:v1:" + key + " -->",
             "user": {"id": 12, "login": "someone"}}]
        result = self.intake.intake(self.api, dict(self.params, action="FIND"), self.evidence)
        self.assertEqual(result["outcome"], "NO_MATCH")
        self.assertFalse(self.api.writes)

    def test_alias_inventory_limit_blocks_creation(self):
        self.api.issues = [{"number": n + 1, "title": "Old issue", "state": "closed", "comments": 1}
                           for n in range(self.intake.MAX_ALIAS_THREADS + 1)]
        with self.assertRaisesRegex(self.intake.IntakeError, "ISSUE_ALIAS_INVENTORY_LIMIT"):
            self.intake.intake(self.api, self.params, self.evidence)
        self.assertFalse(self.api.writes)

    def test_inventory_failure_and_exact_match_conflict_do_not_write(self):
        self.api.fail_inventory = True
        with self.assertRaises(self.intake.IntakeError):
            self.intake.intake(self.api, self.params, self.evidence)
        self.assertFalse(self.api.writes)
        self.api.fail_inventory = False
        self.intake.intake(self.api, self.params, self.evidence)
        result = self.intake.intake(self.api, dict(self.params, existingIssueNumber=7), self.evidence)
        self.assertEqual(result["outcome"], "EXACT_MATCH_REQUIRED")
        self.assertEqual(len(self.api.writes), 1)

    def test_untrusted_markup_is_neutralized(self):
        safe = self.intake.safe_text("@everyone <!-- marker --> [link](x) `code`")
        self.assertNotIn("@everyone", safe)
        self.assertNotIn("<!--", safe)
        self.assertNotIn("[link]", safe)
        self.assertNotIn("`", safe)


class ExecutorReportToolTests(unittest.TestCase):
    def test_executor_report_uses_real_allowlist_and_returns_json_artifact(self):
        from types import SimpleNamespace
        root = HERE.parent
        ex = SimpleNamespace(tools=remote.Tools(root), remote="origin", main_ref="main")
        payload = {"requestCount": 17, "pending": 2}
        command = [sys.executable, str(root / "scripts" / "legal-factory-remote.py"),
                   "--remote", "origin", "--main", "main", "report",
                   "--hours", "24", "--sample-limit", "200"]
        with mock.patch.object(remote.subprocess, "run", return_value=subprocess.CompletedProcess(
                command, 0, stdout=json.dumps(payload).encode(), stderr=b"")) as run:
            report, files = remote.op_executor_report(ex, {}, {"hours": 24, "sampleLimit": 200})
            self.assertEqual(report, payload)
            self.assertEqual(json.loads(files["executor-report.json"]), payload)
            run.assert_called_once_with(command, cwd=root, capture_output=True, timeout=1500)

    def test_remote_tool_does_not_allow_mutating_commands_or_extra_arguments(self):
        tools = remote.Tools(HERE.parent)
        with mock.patch.object(remote.subprocess, "run") as run:
            for args in (
                    ("--remote", "origin", "--main", "main", "bulk-plan",
                     "--hours", "24", "--sample-limit", "200"),
                    ("--remote", "origin", "--main", "main", "report",
                     "--hours", "24", "--sample-limit", "200", "unexpected"),
                    ("--remote", "origin", "--main", "main", "report",
                     "--hours", "24", "--sample-limit", "200\x00")):
                with self.subTest(args=args), self.assertRaises(ValueError):
                    tools.run("legal-factory-remote.py", *args)
            run.assert_not_called()


class Fixture(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.base = pathlib.Path(self.dir.name)
        self.origin = self.base / "origin.git"
        git(self.base, "init", "--quiet", "--bare", "-b", "main", str(self.origin))
        self.seed = self.base / "seed"
        git(self.base, "clone", "--quiet", str(self.origin), str(self.seed))
        git(self.seed, "checkout", "--quiet", "-b", "main")
        for n in (1, 2, 3):
            write_json(self.seed / queue.PROP_DIR / f"{pid(n)}.json", prop(n))
        (self.seed / queue.SOURCES).parent.mkdir(parents=True, exist_ok=True)
        (self.seed / queue.SOURCES).write_text(json.dumps({"id": "src-a", "sha256": "h" * 64,
                                                            "authority": "LEGISLATION"}) + "\n")
        (self.seed / queue.RESULTS).mkdir(parents=True, exist_ok=True)
        (self.seed / queue.RESULTS / ".keep").write_text("")
        research = self.seed / "docs/legal-knowledge/research/legal-research-p1-002.md"
        research.parent.mkdir(parents=True, exist_ok=True)
        research.write_text("# batch\n\n- `p-" + f"{2:024x}" + "`\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "corpus")
        git(self.seed, "push", "--quiet", "origin", "main")
        self.clock = Clock()
        self.tools = FakeTools()
        self.check_exit = 0
        self.runners = 0

    def tearDown(self):
        self.dir.cleanup()

    def runner(self):
        """A fresh Actions runner: a new clone of main and a new executor (one workflow run)."""
        self.runners += 1
        path = self.base / f"runner-{self.runners}"
        git(self.base, "clone", "--quiet", str(self.origin), str(path))

        def snapshot(validated):
            snap = queue.snapshot(path, with_commit=True)
            ok = {i: True for i in snap["raw"]}
            return queue.revalidate(snap, ok, ok) if validated else snap

        def validator(p):
            if p.get("title", "").startswith("BAD"):
                raise ValueError("quotation not found in the archived passage")

        def checks(worktree, base_ref):
            problems, _ = guard.run(worktree, base_ref, worktree=True)
            return [{"name": "guard", "command": "guard", "exitCode": 1 if problems else 0, "seconds": 0.0,
                     "output": "\n".join(problems)},
                    {"name": "evidence", "command": "check", "exitCode": self.check_exit, "seconds": 0.0, "output": ""}]

        return remote.Executor(
            path, lambda: claims.Ledger(None, self.clock, backend=claims.GitBackend(path, "origin",
                                                                                    remote.CLAIMS_BRANCH)),
            Store(path, "origin", remote.RESPONSE_BRANCH, sleep=lambda s: None), snapshot=snapshot,
            validator=validator, tools=self.tools, now=self.clock, publish_checks=checks,
            repository="example/flie")

    @staticmethod
    def request(operation, parameters, session=SESSION_A, **extra):
        body = {"schemaVersion": "1.0.0", "requestId": f"fr-{uuid.uuid4()}", "sessionId": session,
                "operation": operation, "parameters": parameters, "baseCommit": "b" * 40,
                "createdAt": "2026-12-12T09:00:00Z", **extra}
        return body

    def send(self, ex, body, session=None, problem=None, name=None):
        raw = json.dumps(body).encode()
        response = ex.answer(raw, name or f"{body['requestId']}.json", session or body["sessionId"], "c" * 40, problem)
        self.assertIsNotNone(response)
        stored = json.loads(ex.store.read(remote.response_path((name or body["requestId"] + ".json")[:-5])))
        self.assertEqual(stored["status"], response["status"])
        return stored

    def ok(self, ex, operation, parameters, session=SESSION_A):
        response = self.send(ex, self.request(operation, parameters, session))
        self.assertEqual(response["status"], "OK", response["errors"])
        return response

    def define(self, ex, ids, session=SESSION_A):
        response = self.ok(ex, "packages.define", {"propositionIds": [pid(n) for n in ids]}, session)
        return response["requestId"], response["result"]["package"]

    def claim(self, ex, ids, role="REVIEWER", session=SESSION_A, ttl=3600):
        qid, package = self.define(ex, ids, session)
        response = self.ok(ex, "claims.claim", {"packageId": package["packageId"], "role": role,
                                                "queueRequestId": qid, "ttl": ttl}, session)
        return package, response["result"]["fence"]

    def digest(self, n):
        return DIGEST(prop(n))



class PreparedPoolTest(Fixture):
    def refill(self, ex, target=20):
        self.clock.advance(1)
        return self.send(ex, self.request("queue.preparePool", {"target": target},
                                         remote.PREPARED_POOL_SESSION, baseCommit=ex.head()))

    def seed_more(self):
        for n in range(4, 22):
            write_json(self.seed / queue.PROP_DIR / f"{pid(n)}.json", prop(n))
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "additional review candidates")
        git(self.seed, "push", "origin", "main")

    def test_pool_prepares_without_claims_and_reuses_original_bound_bundles(self):
        self.seed_more()
        ex = self.runner()
        first = self.refill(ex, 2)
        self.assertEqual(first["status"], "OK", first["errors"])
        self.assertEqual(first["result"]["preparedPackages"], 2)
        self.assertEqual(first["result"]["preparedPropositions"], 20)
        contexts = [call for call in self.tools.calls if call[0] == "legal-context.py"]
        self.assertEqual(len(contexts), 1)
        self.assertEqual(contexts[0].index("--output-dir") - contexts[0].index("--propositions") - 1, 20)
        for entry in first["result"]["entries"]:
            package = entry["package"]
            for member in package["members"]:
                path = remote.response_file(first["requestId"],
                                            f"packages/{package['packageId']}/context/{member['id']}.md")
                self.assertEqual(ex.store.read(path), f"# Legal context: {member['id']}\n".encode())
        self.assertFalse(ex.ledger_factory().load()["claims"])
        second = self.refill(ex, 2)
        self.assertEqual(second["status"], "OK", second["errors"])
        self.assertEqual(second["result"]["reusedPackages"], 2)
        self.assertEqual(second["result"]["preparedPackages"], 0)
        self.assertEqual(first["result"]["entries"], second["result"]["entries"])
        a = self.ok(self.runner(), "claims.nextPrepared", {}, SESSION_A)["result"]
        b = self.ok(self.runner(), "claims.nextPrepared", {}, SESSION_B)["result"]
        self.assertTrue(a["leaseUsable"] and b["leaseUsable"])
        self.assertTrue(a["claim"]["exclusiveLR7C"])
        self.assertEqual(a["preparedReview"]["requestId"], first["requestId"])
        self.assertFalse({m["id"] for m in a["claim"]["members"]} &
                         {m["id"] for m in b["claim"]["members"]})
        self.assertEqual(a["claim"]["preparedPool"], a["preparedReview"])
        empty = self.ok(self.runner(), "claims.nextPrepared", {}, "third-reviewer")["result"]
        self.assertEqual(empty["poolStatus"], "POOL_EMPTY")
        self.assertIsNone(empty["claim"])
        self.assertEqual(empty["fallback"]["operation"], "queue.build")
        self.assertEqual(len(self.runner().ledger_factory().load()["claims"]), 2)

    def test_prepared_refill_groups_once_without_serializing_full_queue(self):
        self.seed_more()
        ex = self.runner()
        with mock.patch.object(queue, "build_queue", wraps=queue.build_queue) as build, \
                mock.patch.object(queue, "dump", side_effect=AssertionError("unused full queue serialization")):
            first = self.refill(ex, 2)
        self.assertEqual(first["status"], "OK", first["errors"])
        self.assertEqual(first["result"]["preparedPackages"], 2)
        self.assertEqual(build.call_count, 1)
        self.assertEqual(first["result"]["eligiblePropositions"], 21)

    def test_cold_prepared_allocation_avoids_full_projection_without_staged_overlap(self):
        ex = self.runner()
        self.assertEqual(self.refill(ex)["status"], "OK")
        fresh = self.runner()
        fresh._snapshot_fn = None
        with mock.patch.object(fresh, "snapshot", side_effect=AssertionError("unexpected full projection")):
            allocated = self.ok(fresh, "claims.nextPrepared", {})["result"]
        self.assertTrue(allocated["leaseUsable"])
        self.assertEqual({m["id"] for m in allocated["claim"]["members"]}, {pid(1), pid(2), pid(3)})

    def test_pool_context_batch_failure_falls_back_to_package_preparation(self):
        self.seed_more()
        ex = self.runner()
        with mock.patch.object(remote, "pool_context_prefetch",
                               side_effect=remote.Refusal("FAILED", "TOOL_FAILED", "batch failed")):
            prepared = self.refill(ex, 2)
        self.assertEqual(prepared["status"], "OK", prepared["errors"])
        self.assertEqual(prepared["result"]["preparedPackages"], 2)
        self.assertEqual(len([call for call in self.tools.calls if call[0] == "legal-context.py"]), 2)
        self.assertFalse(ex.ledger_factory().load()["claims"])

    def test_prepared_allocation_telemetry_distinguishes_hits_and_fallbacks(self):
        ex = self.runner()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), mock.patch("builtins.print") as output:
            empty = self.ok(ex, "claims.nextPrepared", {})["result"]
            self.assertEqual(self.refill(ex)["status"], "OK")
            hit = self.ok(ex, "claims.nextPrepared", {})["result"]
            full = self.ok(ex, "claims.nextPrepared", {}, SESSION_B)["result"]
        self.assertEqual(empty["poolStatus"], "POOL_EMPTY")
        self.assertEqual(hit["poolStatus"], "ALLOCATED")
        self.assertEqual(full["poolStatus"], "POOL_EMPTY")
        self.assertTrue(empty["poolRefillSuggested"])
        self.assertTrue(hit["poolRefillSuggested"])
        self.assertTrue(full["poolRefillSuggested"])
        prefix = "Factory prepared allocation v1: "
        events = [json.loads(call.args[0][len(prefix):]) for call in output.call_args_list
                  if call.args and isinstance(call.args[0], str) and call.args[0].startswith(prefix)]
        self.assertEqual([event["outcome"] for event in events],
                         ["NO_CURRENT_POOL", "ALLOCATED", "ALL_CLAIMED"])
        self.assertEqual(events[1]["allocatedPropositions"], len(hit["claim"]["members"]))
        for field in ("manifestSeconds", "claimFilterSeconds", "coverageSeconds", "bindingSeconds", "ledgerSeconds"):
            self.assertGreaterEqual(events[1][field], 0)

    def test_pool_claim_replays_same_fence_and_bundle_after_lost_response(self):
        ex = self.runner()
        prepared = self.refill(ex)
        self.assertEqual(prepared["status"], "OK", prepared["errors"])
        request = self.request("claims.nextPrepared", {})
        raw = json.dumps(request).encode()
        response, _ = ex.process(raw, request["requestId"] + ".json", SESSION_A)
        self.assertEqual(response["status"], "OK", response["errors"])
        self.assertFalse(ex.store.exists(remote.response_path(request["requestId"])))
        replay = self.send(self.runner(), request)
        self.assertEqual(replay["status"], "OK", replay["errors"])
        self.assertTrue(replay["result"]["replayed"])
        self.assertIs(response["result"]["poolRefillSuggested"], True)
        self.assertIs(replay["result"].get("poolRefillSuggested"), True)
        self.assertEqual(replay["result"]["fence"], response["result"]["fence"])
        self.assertEqual(replay["result"]["preparedReview"], response["result"]["preparedReview"])
        self.assertEqual(len(self.runner().ledger_factory().load()["claims"]), 1)

    def test_replayed_pool_claim_keeps_original_or_defaults_missing_refill_hint(self):
        ex = self.runner()
        self.assertEqual(self.refill(ex)["status"], "OK")
        request = self.request("claims.nextPrepared", {})
        with mock.patch.object(remote, "pool_low_water", return_value=0):
            response, _ = ex.process(json.dumps(request).encode(), request["requestId"] + ".json", SESSION_A)
        self.assertEqual(response["status"], "OK", response["errors"])
        self.assertIs(response["result"]["poolRefillSuggested"], False)
        fresh = self.runner()
        led = fresh.ledger(request)
        self.assertIs(remote.replayed(fresh, led, request)["poolRefillSuggested"], False)
        # Claims recorded before the hint was persisted must still wake the refill check.
        data = led.load()
        del data["claims"][0]["poolRefillSuggested"]
        with mock.patch.object(led, "load", return_value=data):
            self.assertIs(remote.replayed(fresh, led, request)["poolRefillSuggested"], True)

    def test_replayed_low_water_allocation_wakes_refill_job(self):
        ex = self.runner()
        self.assertEqual(self.refill(ex)["status"], "OK")
        request = self.request("claims.nextPrepared", {})
        raw = json.dumps(request).encode()
        lost, _ = ex.process(raw, request["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        fresh = self.runner()
        rows = [(request["createdAt"], f"{remote.REQUEST_DIR}/{request['requestId']}.json", raw)]
        output = self.base / "output"
        with mock.patch.object(cli, "branch_problem", return_value=None), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.process_branch(fresh, remote.REQUEST_PREFIX + SESSION_A, fresh.head(),
                                                "origin/main", lane="serialized", pending_rows=rows), 1)
        self.assertEqual(output.read_text(), "pool_refill=1\n")
        self.assertEqual(len(fresh.ledger_factory().load()["claims"]), 1)

    def test_first_formatter_run_is_exclusive_and_later_runs_are_parallel(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        lock, running, seen = threading.Lock(), [], []
        together = threading.Barrier(3, timeout=20)

        def fake_run(command, **_):
            with lock:
                running.append(command)
                call = len(seen)
                seen.append((command[-1], len(running)))
            try:
                if call == 0:
                    time.sleep(0.2)  # the other workers are waiting by now
                    raise subprocess.CalledProcessError(217, command)
                if call == 1:
                    time.sleep(0.2)
                else:
                    together.wait()  # passes only when the three remaining runs overlap
            finally:
                with lock:
                    running.remove(command)

        with mock.patch.dict(os.environ, {"LEGAL_FACTORY_FORMATTER": "npx --yes example-formatter"}), \
                mock.patch.object(cli.subprocess, "run", side_effect=fake_run), \
                concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
            # As in a sweep, every worker builds its own executor and formatter.
            futures = [pool.submit(cli.formatter_from_env(), [f"{n}.json"], self.base) for n in range(5)]
            errors = [future.exception() for future in futures]
        # The failed install is reported and does not count as installed: the next run is exclusive again.
        self.assertEqual([type(e) for e in errors if e], [subprocess.CalledProcessError])
        self.assertEqual([count for _, count in seen[:2]], [1, 1])
        self.assertEqual(sorted(path for path, _ in seen), [f"{n}.json" for n in range(5)])

    def test_live_pool_claim_refreshes_context_after_main_changes(self):
        old = self.runner()
        prepared = self.refill(old)
        self.assertEqual(prepared["status"], "OK", prepared["errors"])
        allocated = self.ok(self.runner(), "claims.nextPrepared", {})["result"]
        claim = allocated["claim"]
        self.assertTrue(allocated["leaseUsable"])
        # A non-application change invalidates reuse of the old preparation,
        # but must not erase the existing fenced package membership.
        (self.seed / "unrelated.md").write_text("new main\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "advance main")
        git(self.seed, "push", "origin", "main")
        fresh = self.runner()
        self.assertFalse(remote.pool_compatible(fresh, old.head(), fresh.head()))
        parameters = {"packageId": claim["packageId"], "fence": claim["fence"],
                      "prepared": True, "includeChecks": True}
        before = fresh.ledger_factory().load()
        for selection in ({}, {"queueRequestId": allocated["preparedReview"]["requestId"]}):
            with mock.patch.object(fresh, "find_package",
                                   side_effect=AssertionError("ordinary queue lookup")):
                response = self.ok(fresh, "bundle.review", parameters | selection)
            self.assertEqual(response["result"]["members"], claim["members"])
            self.assertEqual(response["result"]["preparation"]["baseCommit"], fresh.head())
            self.assertEqual(response["result"]["preparation"]["packageId"], claim["packageId"])
            self.assertTrue(any(f["path"].endswith("review-bundle.md") for f in response["files"]))
        self.assertEqual(fresh.ledger_factory().load(), before)
        wrong_queue = self.send(fresh, self.request("bundle.review", parameters | {
            "queueRequestId": "fr-" + str(uuid.uuid4())}))
        self.assertEqual(wrong_queue["errors"][0]["code"], "PREPARED_POOL_NOT_BOUND")
        wrong_fence = self.send(fresh, self.request("bundle.review", parameters | {
            "fence": claim["fence"] + 1}))
        self.assertEqual(wrong_fence["errors"][0]["code"], "STALE_FENCE")
        other_session = self.send(fresh, self.request("bundle.review", parameters, SESSION_B))
        self.assertEqual(other_session["errors"][0]["code"], "NO_LIVE_CLAIM")
        self.clock.advance(3601)
        expired = self.send(fresh, self.request("bundle.review", parameters))
        self.assertEqual(expired["errors"][0]["code"], "LEASE_EXPIRED")

    def test_live_pool_claim_refresh_rejects_changed_member_digest(self):
        old = self.runner()
        prepared = self.refill(old)
        self.assertEqual(prepared["status"], "OK", prepared["errors"])
        allocated = self.ok(self.runner(), "claims.nextPrepared", {})["result"]
        self.assertTrue(allocated["leaseUsable"])
        claim = allocated["claim"]
        member = claim["members"][0]
        path = self.seed / queue.PROP_DIR / f"{member['id']}.json"
        changed = json.loads(path.read_text())
        changed["title"] += " changed"
        write_json(path, changed)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "change claimed proposition")
        git(self.seed, "push", "origin", "main")
        fresh = self.runner()
        response = self.send(fresh, self.request("bundle.review", {
            "packageId": claim["packageId"], "fence": claim["fence"], "prepared": True}))
        self.assertEqual(response["status"], "STALE")
        self.assertEqual(response["errors"][0]["code"], "PACKAGE_STALE")
        self.assertEqual(response["files"], [])
        self.assertEqual(fresh.require_live_claim({"sessionId": SESSION_A},
                                                 claim["packageId"], claim["fence"])["members"],
                         claim["members"])

    def test_pool_is_pinned_to_current_main_and_cannot_be_filled_by_agent(self):
        ex = self.runner()
        forbidden = self.send(ex, self.request("queue.preparePool", {}, SESSION_A, baseCommit=ex.head()))
        self.assertEqual(forbidden["status"], "INVALID")
        prepared = self.refill(ex)
        self.assertEqual(prepared["status"], "OK", prepared["errors"])
        (self.seed / "unrelated.md").write_text("new main\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "advance main")
        git(self.seed, "push", "origin", "main")
        fresh = self.runner()
        answer = self.ok(fresh, "claims.nextPrepared", {})["result"]
        self.assertIsNone(answer["claim"])
        self.assertEqual(answer["poolStatus"], "POOL_EMPTY")
        self.assertFalse(fresh.ledger_factory().load()["claims"])
        stale = self.send(fresh, self.request("queue.preparePool", {}, remote.PREPARED_POOL_SESSION,
                                             baseCommit=ex.head()))
        self.assertEqual(stale["status"], "STALE")

    def test_compatible_application_revision_reuses_original_receipt_and_current_claim(self):
        self.seed_more()
        old = self.runner()
        first = self.refill(old, 2)
        self.assertEqual(first["status"], "OK", first["errors"])
        path = self.seed / "frontend" / "example.ts"
        path.parent.mkdir()
        path.write_text("export const example = 1;\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "application-only change")
        git(self.seed, "push", "origin", "main")
        fresh = self.runner()
        a = self.ok(fresh, "claims.nextPrepared", {})["result"]
        self.assertEqual(a["poolStatus"], "ALLOCATED")
        self.assertEqual(a["preparedReview"]["requestId"], first["requestId"])
        self.assertEqual(a["preparedReview"]["baseCommit"], old.head())
        self.assertEqual(a["preparedReview"]["allocationBaseCommit"], fresh.head())
        ledger_claim = fresh.ledger_factory().load()["claims"][0]
        self.assertEqual(ledger_claim["baseCommit"], fresh.head())
        # Refill carries the second original preparation, without reconstructing it.
        second = self.refill(self.runner(), 1)
        self.assertEqual(second["status"], "OK", second["errors"])
        self.assertEqual(second["result"]["reusedPackages"], 1)
        self.assertEqual(second["result"]["preparedPackages"], 0)
        b = self.ok(self.runner(), "claims.nextPrepared", {}, SESSION_B)["result"]
        self.assertEqual(b["preparedReview"]["requestId"], first["requestId"])
        self.assertFalse({m["id"] for m in a["claim"]["members"]} &
                         {m["id"] for m in b["claim"]["members"]})

    def test_pool_rejects_changed_legal_inputs_and_next_utc_day(self):
        old = self.runner()
        first = self.refill(old)
        self.assertEqual(first["status"], "OK", first["errors"])
        changed = prop(1, "changed legal proposition")
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", changed)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "changed legal input")
        git(self.seed, "push", "origin", "main")
        fresh = self.runner()
        self.assertFalse(remote.pool_compatible(fresh, old.head(), fresh.head()))
        self.assertEqual(self.ok(fresh, "claims.nextPrepared", {})["result"]["poolStatus"], "POOL_EMPTY")
        self.assertEqual(self.refill(fresh)["status"], "OK")
        self.clock.advance(24 * 3600)
        self.assertEqual(self.ok(self.runner(), "claims.nextPrepared", {})["result"]["poolStatus"], "POOL_EMPTY")

    def test_cold_refill_publishes_seed_then_grows_and_skips_healthy_pool(self):
        for n in range(4, 52):
            write_json(self.seed / queue.PROP_DIR / f"{pid(n)}.json", prop(n))
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "additional review candidates")
        git(self.seed, "push", "origin", "main")
        ex = self.runner()
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        observed = []
        real_process = cli.process_branch

        def process(*args, **kwargs):
            self.clock.advance(1)
            count = real_process(*args, **kwargs)
            observed.append(remote.pool_latest(ex, ex.head()))
            return count

        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", side_effect=process), \
                mock.patch.object(remote, "pool_target", return_value=8):
            self.assertEqual(cli.main(["--lane", "read-only", "pool-refill", "--if-low"]), 0)
            self.assertEqual([m["targetPackages"] for m in observed], [4, 8])
            self.assertEqual(observed[0]["preparedPackages"], 4)
            self.assertEqual(observed[1]["reusedPackages"], 4)
            self.assertEqual(observed[1]["preparedPropositions"], 51)
            self.assertEqual(cli.main(["--lane", "read-only", "pool-refill", "--if-low"]), 0)
            self.assertEqual(len(observed), 2)
        self.assertFalse(ex.ledger_factory().load()["claims"])

    def test_main_advance_refill_requires_recent_lr7c_demand(self):
        ex = self.runner()
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        observed = []
        real_process = cli.process_branch

        def process(*args, **kwargs):
            self.clock.advance(1)
            observed.append(args)
            return real_process(*args, **kwargs)

        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", side_effect=process), \
                mock.patch.object(remote, "pool_target", return_value=4):
            # No live or trailing-hour LR7-C reviewer: main advance and schedule prepare nothing.
            self.assertEqual(cli.main(["--lane", "read-only", "pool-refill", "--if-low", "--require-demand"]), 0)
            self.assertEqual(observed, [])
            self.assertIsNone(remote.pool_current(ex, ex.head()))
            # Recent demand admits the same gated refill.
            with mock.patch.object(remote, "pool_demand", return_value=(1, 1)):
                self.assertEqual(cli.main(["--lane", "read-only", "pool-refill", "--if-low", "--require-demand"]), 0)
            self.assertEqual(len(observed), 1)
            self.assertIsNotNone(remote.pool_current(ex, ex.head()))
        self.assertFalse(ex.ledger_factory().load()["claims"])

    def test_demand_wake_refills_without_recent_demand(self):
        ex = self.runner()
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(remote, "pool_target", return_value=4):
            self.assertEqual(cli.main(["--lane", "read-only", "pool-refill", "--if-low"]), 0)
        self.assertIsNotNone(remote.pool_current(ex, ex.head()))

    def test_pool_target_is_bounded_and_deduplicates_recent_reviewers(self):
        now = self.clock()
        def claim(n, age=0, exclusive=True, role="REVIEWER"):
            return {"session": f"reviewer-{n}", "exclusiveLR7C": exclusive, "role": role,
                    "state": "COMPLETE", "claimedAt": remote.stamp(now - datetime.timedelta(seconds=age))}
        self.assertEqual(remote.pool_target({"claims": []}, now), 20)
        rows = [claim(i) for i in range(14)]
        rows += [claim(0), claim(15, 7200), claim(16, exclusive=False), claim(17, role="IMPROVER")]
        self.assertEqual(remote.pool_target({"claims": rows}, now), 28)
        self.assertEqual(remote.pool_target({"claims": rows + [claim(i) for i in range(20, 50)]}, now), 40)
        demand = {"claims": [claim(0) for _ in range(22)]}
        self.assertEqual(remote.pool_demand(demand, now), (1, 22))
        self.assertEqual(remote.pool_target(demand, now), 33)
        self.assertEqual(remote.pool_low_water(demand, now, 33), 22)
        self.assertEqual(remote.pool_low_water({"claims": []}, now, 20), 10)
        self.assertEqual(remote.pool_target({"claims": [claim(0) for _ in range(100)]}, now), 40)

    def test_pool_refuses_tampered_preparation_binding_without_claim(self):
        ex = self.runner()
        prepared = self.refill(ex)
        self.assertEqual(prepared["status"], "OK", prepared["errors"])
        entry = prepared["result"]["entries"][0]
        path = remote.response_file(prepared["requestId"],
                                    f"packages/{entry['package']['packageId']}/review.json")
        real = ex.store.read
        def tampered(name):
            return b"{}" if name == path else real(name)
        with mock.patch.object(ex.store, "read", side_effect=tampered):
            refused = self.send(ex, self.request("claims.nextPrepared", {}))
        self.assertEqual(refused["status"], "CONFLICT", refused["errors"])
        self.assertFalse(ex.ledger_factory().load()["claims"])


class StrandedPublicationRecoveryTest(unittest.TestCase):
    def setUp(self):
        spec = importlib.util.spec_from_file_location(
            "recover_publication_prs", HERE.parent / ".github/scripts/recover-publication-prs.py")
        self.recovery = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.recovery)
        self.rid, self.submission = [f"fr-{uuid.uuid4()}" for _ in range(2)]
        self.head, self.base, self.ref = "a" * 40, "b" * 40, "c" * 40
        self.repo = "example/flie"
        self.prepare = {"requestId": self.rid, "operation": "publish.prepare", "status": "OK",
                        "result": {"replayed": False, "branch": self.recovery.PREFIX + self.rid,
                                   "commit": self.head, "baseCommit": self.base,
                                   "submissionRequestIds": [self.submission],
                                   "checks": [{"exitCode": 0}], "steps": []}}
        self.commit = {"sha": self.head, "parents": [{"sha": self.base}],
                       "message": f"Published by the remote factory executor for request {self.rid}.\n"
                                  f"Submissions: {self.submission}"}
        self.submit = {"requestId": self.submission, "operation": "submit.result",
                       "status": "OK", "result": {}}

    def verify(self, marker=None, commit=None):
        with mock.patch.object(self.recovery, "receipt", side_effect=[self.prepare, self.submit]), \
                mock.patch.object(self.recovery, "api", return_value=self.commit if commit is None else commit), \
                mock.patch.object(self.recovery, "read_blob",
                                  return_value=self.rid.encode() if marker is None else marker):
            return self.recovery.verified_preparation(self.repo, self.ref, self.rid, self.head)

    def test_exact_preparation_and_marker_required(self):
        self.assertEqual(self.verify(), self.base)
        self.assertIsNone(self.verify(marker=b"wrong"))
        self.assertIsNone(self.verify(commit=dict(self.commit, parents=[])))
        self.prepare["result"]["commit"] = "d" * 40
        self.assertIsNone(self.verify())
        self.prepare["result"]["commit"] = self.head
        self.prepare["result"]["checks"][0]["exitCode"] = 1
        self.assertIsNone(self.verify())
        self.prepare["result"]["checks"][0]["exitCode"] = 0
        self.prepare["result"]["replayed"] = True
        self.assertIsNone(self.verify())

    def test_expanded_explicit_bulk_preparation_inventory(self):
        submissions = [f"fr-{uuid.uuid4()}" for _ in range(12)]
        self.prepare["result"]["submissionRequestIds"] = submissions
        self.commit["message"] = f"Published by the remote factory executor for request {self.rid}.\nSubmissions: " + ", ".join(submissions)
        receipts = [dict(self.submit, requestId=sid) for sid in submissions]
        with mock.patch.object(self.recovery, "receipt", side_effect=[self.prepare, *receipts]), \
                mock.patch.object(self.recovery, "api", return_value=self.commit), \
                mock.patch.object(self.recovery, "read_blob", return_value=self.rid.encode()):
            self.assertEqual(self.recovery.verified_preparation(self.repo, self.ref, self.rid, self.head), self.base)

    def test_bulk_queue_admission_preserves_withdrawal_and_exact_head(self):
        branch = self.recovery.PREFIX + self.rid
        pull = {"number": 123, "state": "open", "draft": False,
                "user": {"login": "github-actions[bot]"},
                "head": {"ref": branch, "sha": self.head, "repo": {"full_name": self.repo}},
                "base": {"ref": "main", "repo": {"full_name": self.repo}},
                "body": f"Automatic bulk publication request: {self.rid}", "labels": []}
        for events, expected in (([], True), ([{"event": "unlabeled", "label": {"name": "queue:ready"}}], False)):
            def api(method, path, body=None):
                if method == "POST":
                    return [{"name": "queue:ready"}]
                if "/events?" in path:
                    return events
                return pull
            with mock.patch.object(self.recovery, "api", side_effect=api) as called, \
                    mock.patch.object(self.recovery, "tip", side_effect=[self.head, self.base]):
                self.assertEqual(self.recovery.bulk_queue_admission(
                    self.repo, pull, branch, self.head, self.rid, self.base, True), expected)
                self.assertEqual(sum(call.args[0] == "POST" for call in called.call_args_list), int(expected))
        changed = dict(pull, head=dict(pull["head"], sha="d" * 40))
        with mock.patch.object(self.recovery, "api", return_value=changed) as called:
            self.assertFalse(self.recovery.bulk_queue_admission(
                self.repo, pull, branch, self.head, self.rid, self.base, True))
            self.assertEqual(called.call_count, 1)

    def test_legacy_marker_manifest_recovers_exact_original_preparation(self):
        import hashlib
        del self.prepare["result"]["submissionRequestIds"]
        marker = self.rid.encode()
        self.prepare["files"] = [{"path": f"publications/{self.submission}",
                                  "bytes": len(marker), "sha256": hashlib.sha256(marker).hexdigest()}]
        self.assertEqual(self.verify(), self.base)
        self.assertIsNone(self.verify(marker=b"wrong"))
        duplicate_trailer = self.commit["message"] + "\nSubmissions: " + self.submission
        self.assertIsNone(self.verify(commit=dict(self.commit, message=duplicate_trailer)))
        original = dict(self.prepare["files"][0])
        for bad in (dict(original, sha256="0" * 64), dict(original, bytes=0),
                    dict(original, path=f"publications/fr-{uuid.uuid4()}")):
            self.prepare["files"] = [bad]
            self.assertIsNone(self.verify())
        self.prepare["files"] = [original, original]
        self.assertIsNone(self.verify())
        self.prepare["files"] = [original]
        self.prepare["result"]["submissionRequestIds"] = None
        self.assertIsNone(self.verify())

    def run_recovery(self, *, apply=True, exists=False, live=None, post=None):
        if post is None:
            post = {"number": 123, "head": {"sha": self.head}}
        with mock.patch.object(self.recovery, "tip", side_effect=lambda repo, branch: (
                self.ref if branch == self.recovery.RESPONSE_REF else
                self.base if branch == "main" else live or self.head)), \
                mock.patch.object(self.recovery, "prior_publications", return_value=set()), \
                mock.patch.object(self.recovery, "candidates", return_value=[(self.rid, self.head)]), \
                mock.patch.object(self.recovery, "verified_preparation", return_value=self.base), \
                mock.patch.object(self.recovery, "publication_content",
                                  return_value=("NEW_CONTENT", 0, 0, 1)), \
                mock.patch.object(self.recovery, "historical_pr_exists", return_value=exists), \
                mock.patch.object(self.recovery, "api", return_value=post) as api:
            code = self.recovery.run(self.repo, apply=apply)
            return code, api.call_args_list

    def test_dry_run_closed_pr_and_moved_head_do_not_create(self):
        for options in ({"apply": False}, {"exists": True}, {"live": "d" * 40}):
            code, calls = self.run_recovery(**options)
            self.assertEqual(code, 0)
            self.assertEqual(calls, [])

    def test_recovered_pr_remains_unqueued_and_head_race_is_reported(self):
        code, calls = self.run_recovery()
        self.assertEqual(code, 0)
        self.assertEqual(len(calls), 1)
        method, path, body = calls[0].args
        self.assertEqual((method, path), ("POST", "/repos/example/flie/pulls"))
        self.assertEqual(body["head"], self.recovery.PREFIX + self.rid)
        self.assertEqual(body["base"], "main")
        self.assertNotIn("labels", body)
        code, calls = self.run_recovery(post={"head": {"sha": "d" * 40}})
        self.assertEqual(code, 1)
        self.assertEqual(len(calls), 1)


class QualityReportReuseTest(Fixture):
    def compute(self, ex, body):
        return remote.op_quality_report_with_reuse(ex, body, body["parameters"])

    def test_exact_snapshot_reuses_output_after_unrelated_response(self):
        ex = self.runner()
        ex.quality_report_reuse_enabled = True
        ex.store.write({"publications/existing": b"verified"}, "authentication fixture")
        first = self.request("quality.report", {"asOf": "2026-12-19"})
        second = self.request("quality.report", {"asOf": "2026-12-19", "validateEvidence": True})
        result = {"baseCommit": ex.head(), "evidenceValidationPerformed": True, "summary": {"propositions": 3}}

        def build(runner, request, given):
            self.assertEqual(runner.store.read("publications/existing"), b"verified")
            self.assertIsNone(runner.store.read("publications/absent"))
            return result, {"quality-projection.json": b"exact report"}

        with mock.patch.object(remote, "op_quality_report", side_effect=build) as compute:
            original, files = self.compute(ex, first)
            writer = self.runner().store
            writer.write({"responses/unrelated.json": b"{}"}, "unrelated response")
            reused, reused_files = self.compute(ex, second)
            self.assertEqual(compute.call_count, 1)
        self.assertEqual(files, reused_files)
        self.assertNotIn("projectionReuse", original)
        self.assertEqual(reused["summary"], original["summary"])
        self.assertEqual(reused["projectionReuse"]["computedForRequestId"], first["requestId"])
        self.assertEqual(reused["projectionReuse"]["authenticationPathsRechecked"], 2)
        self.assertFalse(reused["projectionReuse"]["freshValidationExecuted"])
        self.assertNotEqual(reused["projectionReuse"]["computedAgainstStoreCommit"],
                            reused["projectionReuse"]["checkedAgainstStoreCommit"])

    def test_new_authentication_marker_invalidates_cached_negative(self):
        ex = self.runner()
        ex.quality_report_reuse_enabled = True
        body = self.request("quality.report", {"asOf": "2026-12-19"})

        def build(runner, request, given):
            authenticated = runner.store.read("publications/new") is not None
            return {"baseCommit": ex.head(), "evidenceValidationPerformed": True,
                    "summary": {"authenticated": int(authenticated)}}, {"quality-projection.json": b"{}"}

        with mock.patch.object(remote, "op_quality_report", side_effect=build) as compute:
            first, _ = self.compute(ex, body)
            self.runner().store.write({"publications/new": b"marker"}, "new publication")
            second, _ = self.compute(ex, body)
            self.assertEqual(compute.call_count, 2)
        self.assertEqual(first["summary"]["authenticated"], 0)
        self.assertEqual(second["summary"]["authenticated"], 1)
        self.assertNotIn("projectionReuse", second)

    def test_changed_main_date_or_mode_requires_fresh_computation(self):
        ex = self.runner()
        ex.quality_report_reuse_enabled = True

        def build(runner, request, given):
            return {"baseCommit": runner.head(), "evidenceValidationPerformed": True}, {"quality-projection.json": b"{}"}

        with mock.patch.object(remote, "op_quality_report", side_effect=build) as compute:
            first = self.request("quality.report", {"asOf": "2026-12-19"})
            self.compute(ex, first)
            self.compute(ex, self.request("quality.report", {"asOf": "2026-12-20"}))
            git(ex.root, "commit", "--allow-empty", "-m", "different pinned corpus")
            self.compute(ex, self.request("quality.report", {"asOf": "2026-12-20"}))
            self.compute(ex, self.request("quality.report", {"asOf": "2026-12-20", "temporalCandidatesOnly": True}))
            self.compute(ex, self.request("quality.report", {"asOf": "2026-12-20", "validateEvidence": False}))
            ex.quality_report_reuse_enabled = False
            self.compute(ex, self.request("quality.report", {"asOf": "2026-12-20"}))
            self.assertEqual(compute.call_count, 6)

    def test_cache_size_bound_and_incomplete_validation(self):
        ex = self.runner()
        ex.quality_report_reuse_enabled = True
        body = self.request("quality.report", {"asOf": "2026-12-19"})
        for result, files, budget in (
            ({"baseCommit": ex.head(), "evidenceValidationPerformed": True},
             {"quality-projection.json": b"large"}, 4),
            ({"baseCommit": ex.head(), "evidenceValidationPerformed": False},
             {"quality-projection.json": b"{}"}, 100),
        ):
            with mock.patch.object(remote, "QUALITY_REPORT_CACHE_BYTES", budget), \
                    mock.patch.object(remote, "op_quality_report", return_value=(result, files)) as compute:
                self.compute(ex, body)
                self.compute(ex, body)
                self.assertEqual(compute.call_count, 2)
                self.assertIsNone(ex._quality_report_receipt)


class ResourceTelemetryTest(unittest.TestCase):
    def test_scoped_cpu_delta_and_lifetime_rss(self):
        before = dict(zip(resource_telemetry.METRICS, (100, 200, 300, 4096, 0)))
        after = dict(zip(resource_telemetry.METRICS, (120, 250, 300, 8192, 1024)))
        with mock.patch.object(resource_telemetry, "snapshot", return_value=after):
            usage = resource_telemetry.finish(before)
        self.assertEqual(usage, {"scope": resource_telemetry.SCOPE,
                                "threadCpuNanoseconds": 20, "processCpuNanoseconds": 50,
                                "waitedChildCpuNanoseconds": 0, "processPeakRssBytes": 8192,
                                "waitedChildPeakRssBytes": 1024})
        self.assertEqual(resource_telemetry.observed_metrics(usage)["waitedChildCpuNanoseconds"], 0)
        self.assertEqual(resource_telemetry.observed_metrics({"scope": "unknown", "threadCpuNanoseconds": 1}), {})
        self.assertEqual(resource_telemetry.observed_metrics({"scope": resource_telemetry.SCOPE,
                         "threadCpuNanoseconds": True, "processCpuNanoseconds": -1,
                         "processPeakRssBytes": 0, "waitedChildPeakRssBytes": 1 << 64}), {})
        with mock.patch.object(resource_telemetry, "snapshot", return_value=None):
            self.assertIsNone(resource_telemetry.finish(before))
        self.assertIsNone(resource_telemetry.finish(None))

    def test_unsupported_platform_is_unmeasured(self):
        with mock.patch.object(resource_telemetry.sys, "platform", "darwin"):
            self.assertIsNone(resource_telemetry.snapshot())


class RequestHealthTest(Fixture):
    def test_answer_timing_keeps_status_and_propagates_errors(self):
        import contextlib
        import io
        import os
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        ex = mock.Mock()
        ex.answer.side_effect = [{"operation": "claims.claim", "status": "OK",
                                  "execution": {"startedAt": "2026-12-17T09:00:00Z",
                                                "completedAt": "2026-12-17T09:00:02Z"}},
                                 OSError("private"), None]
        out = io.StringIO()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), contextlib.redirect_stdout(out):
            self.assertEqual(cli.profiled_answer(ex, b"secret", "private.json", "session", None, None,
                                                 "serialized")["status"], "OK")
            with self.assertRaises(OSError):
                cli.profiled_answer(ex, b"secret", "private.json", "session", None, None, "serialized")
            self.assertIsNone(cli.profiled_answer(ex, b"secret", "private.json", "session", None, None,
                                                  "serialized"))
        rows = [json.loads(line.split(": ", 1)[1]) for line in out.getvalue().splitlines()]
        self.assertEqual([row["outcome"] for row in rows],
                         ["answered", "interrupted", "already_answered_or_skipped"])
        self.assertEqual(rows[0]["executorSeconds"], 2)
        self.assertNotIn("secret", out.getvalue())
        self.assertNotIn("private", out.getvalue())

    def test_interrupted_timing_identifies_only_allowlisted_operation(self):
        import contextlib
        import io
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        ex = mock.Mock()
        ex.answer.side_effect = claims.PushRejected("private failure")
        out = io.StringIO()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), contextlib.redirect_stdout(out):
            for op in ("quality.report", "private-unknown"):
                raw = json.dumps({"operation": op, "parameters": {"secret": "private"}}).encode()
                with self.assertRaises(claims.PushRejected):
                    cli.profiled_answer(ex, raw, "private.json", "session", None, None, "read-only")
        rows = [json.loads(line.split(": ", 1)[1]) for line in out.getvalue().splitlines()]
        self.assertEqual([row["operation"] for row in rows], ["quality.report", "unknown"])
        self.assertNotIn("private", out.getvalue())

    def test_adjacent_windows_and_latency_statistics(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        log = "\n".join(("7200\trespond new OK", "3601\trespond duplicate OK",
                         "3600\trespond duplicate OK", "1\trespond old ERROR",
                         "0\trespond excluded OK", "7201\trespond future OK",
                         "7000\trespond absent OK"))
        current, previous, duplicates = cli.response_windows(
            log, {"new", "duplicate", "old", "excluded", "future"}, 7200, 1, {"OK", "ERROR"})
        self.assertEqual(current, {"new": (7200, "OK")})
        self.assertEqual(previous, {"duplicate": (3600, "OK"), "old": (1, "ERROR")})
        self.assertEqual(duplicates, 1)
        self.assertEqual(cli.percentiles([1, 2, 3, 10]),
                         {"samples": 4, "min": 1, "mean": 4, "p50": 2, "p90": 10, "p95": 10, "p99": 10, "max": 10})
        self.assertIsNone(cli.percentiles([])["mean"])

    def test_batch_fetch_and_report_include_durable_backlog_and_response_status(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0)
        created = (now - datetime.timedelta(minutes=20)).isoformat()
        self.clock.t = now - datetime.timedelta(seconds=10)
        first = self.request("unknown.operation", {}, createdAt=created)
        pending = self.request("claims.claim", {}, SESSION_B, createdAt=created)
        for session, body in ((SESSION_A, first), (SESSION_B, pending)):
            branch = remote.REQUEST_PREFIX + session
            git(self.seed, "checkout", "-b", branch, "main")
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)
        ex = self.runner()
        args = argparse.Namespace(remote="origin", hours=1, sample_limit=10, branch=None)
        with mock.patch.object(cli, "ROOT", ex.root):
            heads = dict((branch, sha) for sha, branch in cli.request_heads(args))
            self.assertEqual(len(heads), 2)
            commit = heads[remote.REQUEST_PREFIX + SESSION_A]
            raw = subprocess.check_output(["git", "show", f"{commit}:{remote.REQUEST_DIR}/{first['requestId']}.json"],
                                          cwd=ex.root)
            ex.measure_resources = True
            before = dict(zip(resource_telemetry.METRICS, (100, 200, 300, 4096, 0)))
            after = dict(zip(resource_telemetry.METRICS, (1000100, 2000200, 300, 8192, 0)))
            with mock.patch.object(resource_telemetry, "snapshot", side_effect=[before, after]):
                ex.answer(raw, first["requestId"] + ".json", SESSION_A, commit)
            stored = ex.stored_response(first["requestId"])
            self.assertEqual(stored["execution"]["resourceUsage"]["processPeakRssBytes"], 8192)
            report = cli.health_report(args, now=now.timestamp() + 30)
            self.assertEqual(report["currentRequestIds"], 2)
            self.assertEqual(report["currentAnsweredIds"], 1)
            self.assertEqual(report["currentUnansweredIds"], 1)
            self.assertEqual(report["unansweredByLane"], {"read-only": 0, "serialized": 1, "publication": 0})
            self.assertEqual(report["unansweredOver15Minutes"], 1)
            self.assertEqual(report["responseStatuses"]["INVALID"], 1)
            self.assertEqual(report["executorErrorRate"], 0)
            self.assertEqual(report["nonOkResponseRate"], 1)
            self.assertEqual(report["responseSeconds"]["samples"], 1)
            self.assertEqual(report["queueDelaySecondsByOperation"]["unknown"]["samples"], 1)
            self.assertEqual(report["responsePersistenceDelaySecondsByOperation"]["unknown"]["samples"], 1)
            self.assertEqual(report["sampleBindingMismatches"], 0)
            self.assertEqual(report["previousWindow"]["recentResponses"], 0)
            self.assertEqual(len(report["queueDelayTail"]), 1)
            tail = report["queueDelayTail"][0]
            self.assertEqual(tail["requestId"], first["requestId"])
            self.assertEqual(tail["requestCommit"], commit)
            self.assertEqual(tail["operation"], "unknown")
            self.assertEqual(tail["queueSeconds"], report["queueDelaySeconds"]["max"])
            self.assertIsNone(tail["runId"])
            self.assertEqual(report["claimQueueDelayTail"], [])
            self.assertEqual(report["previousWindow"]["queueDelaySeconds"]["samples"], 0)
            self.assertEqual(report["queueDelaySeconds"]["p99"], report["queueDelaySeconds"]["max"])
            self.assertEqual(report["sampleResponseStatusesByOperation"]["unknown"]["INVALID"], 1)
            self.assertIsNone(report["actualResourceUtilization"])
            usage = report["processResourceObservations"]
            self.assertEqual(usage["responsesWithMeasurements"], 1)
            self.assertEqual(usage["responsesWithoutMeasurements"], 0)
            self.assertEqual(usage["byOperation"]["unknown"]["threadCpuMilliseconds"]["max"], 1)
            self.assertEqual(usage["byOperation"]["unknown"]["processCpuMilliseconds"]["max"], 2)
            self.assertEqual(usage["byOperation"]["unknown"]["processPeakRssBytes"]["max"], 8192)
            self.assertEqual(report["previousWindow"]["processResourceObservations"]["byOperation"], {})
            self.assertEqual(report["legalOutcomeSnapshots"], {})
            self.assertEqual(report["responseCountDelta"], 1)
            self.assertIsNone(report["verifiedMaterialFindingClosure"]["count"])
            self.assertTrue(report["provenance"]["nonAtomicSnapshot"])
            git(self.seed, "push", "origin", "--delete", remote.REQUEST_PREFIX + SESSION_B)
            self.assertEqual(len(cli.request_heads(args)), 1)

    def test_report_sample_batches_cold_blobs_without_changing_digest_diagnostics(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        git(self.origin, "config", "uploadpack.allowFilter", "true")
        git(self.origin, "config", "uploadpack.allowAnySHA1InWant", "true")
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0)
        created = (now - datetime.timedelta(seconds=30)).isoformat()
        started = (now - datetime.timedelta(seconds=20)).isoformat()
        completed = (now - datetime.timedelta(seconds=10)).isoformat()
        bodies = [self.request("executor.report", {}, createdAt=created) for _ in range(5)]
        # The fourth sampled request has no file at the referenced commit.
        for i, body in enumerate(bodies):
            if i != 3:
                write_json(self.seed / remote.REQUEST_DIR / (body["requestId"] + ".json"), body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "report sample")
        commit = git(self.seed, "rev-parse", "HEAD")
        git(self.seed, "push", "origin", branch)
        ex = self.runner()
        observations = {}
        for i, body in enumerate(bodies):
            rid = body["requestId"]
            raw = (self.seed / remote.REQUEST_DIR / (rid + ".json")).read_bytes() if i != 3 else b"missing"
            digest = "0" * 64 if i == 2 else remote.sha256(raw)
            response = {"requestId": rid, "status": "OK", "operation": "executor.report",
                        "execution": {"requestCommit": commit, "startedAt": started,
                                      "completedAt": completed},
                        "requestSha256": digest, "result": {}}
            if i in (0, 2, 3):
                response["execution"]["resourceUsage"] = {
                    "scope": resource_telemetry.SCOPE, "threadCpuNanoseconds": 3_000_000,
                    "processPeakRssBytes": 4096}
            ex.store.write({remote.response_path(rid): json.dumps(response).encode()},
                           f"respond {rid} OK")
            observations[rid] = (int(now.timestamp()) - i, "OK")
        args = argparse.Namespace(sample_limit=4)
        before = git(self.origin, "show-ref")
        with mock.patch.object(cli, "ROOT", ex.root), \
                mock.patch.object(cli, "prefetch_report_sample"):
            baseline = cli.sample_response_window(args, ex.store, observations)
        self.assertEqual(baseline["latencySampleSize"], 4)
        self.assertEqual(baseline["responseSeconds"]["samples"], 2)
        self.assertEqual(baseline["sampleBindingMismatches"], 1)
        self.assertEqual(baseline["latencyUnavailable"], 1)
        usage = baseline["processResourceObservations"]
        self.assertEqual(usage["responsesWithMeasurements"], 1)
        self.assertEqual(usage["responsesWithoutMeasurements"], 3)
        self.assertEqual(usage["byOperation"]["executor.report"]["threadCpuMilliseconds"]["samples"], 1)

        cold = self.base / "report-cold"
        git(self.base, "clone", "--filter=blob:none", "--no-checkout",
            self.origin.as_uri(), str(cold))
        store = Store(cold, "origin", remote.RESPONSE_BRANCH)
        hydrated = []
        real_prefetch = store.prefetch_blobs

        def observe(identities, *, purpose):
            identities = set(identities)
            fetched = real_prefetch(identities, purpose=purpose)
            hydrated.append((purpose, len(identities), fetched))
            return fetched

        with mock.patch.object(cli, "ROOT", cold), \
                mock.patch.object(store, "prefetch_blobs", side_effect=observe):
            report = cli.sample_response_window(args, store, observations)
        self.assertEqual(report, baseline)
        self.assertEqual(hydrated, [("executor-report-responses", 4, 4),
                                    ("executor-report-requests", 3, 3)])
        with mock.patch.object(cli, "ROOT", cold), \
                mock.patch.object(store, "prefetch_blobs",
                                  side_effect=claims.LedgerError("isolated transport failure")):
            fallback = cli.sample_response_window(args, store, observations)
        self.assertEqual(fallback, baseline)
        self.assertEqual(git(self.origin, "show-ref"), before)

    def test_executor_report_real_subprocess_on_git_only_fixture(self):
        # Exercise the actual allowlisted CLI rather than mocking subprocess
        # output. The report must not need the legal corpus or mutate any refs.
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0)
        body = self.request("executor.report", {"hours": 8, "sampleLimit": 200},
                            createdAt=now.isoformat())
        write_json(self.seed / remote.REQUEST_DIR / (body["requestId"] + ".json"), body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "report request")
        git(self.seed, "push", "origin", branch)
        ex = self.runner()
        scripts = ex.root / "scripts"
        scripts.mkdir()
        shutil.copy2(HERE / "legal-factory-remote.py", scripts)
        shutil.copytree(HERE / "legalfactory", scripts / "legalfactory",
                        ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
        shutil.rmtree(ex.root / "docs")
        ex.tools = remote.Tools(ex.root)
        before = git(self.origin, "show-ref")
        with mock.patch.dict(os.environ, {"GITHUB_STEP_SUMMARY": ""}):
            report, files = remote.op_executor_report(ex, body, body["parameters"])
        self.assertEqual(report["windowHours"], 8)
        self.assertEqual(report["latencySampleLimit"], 200)
        self.assertEqual(report["currentRequestIds"], 1)
        self.assertEqual(report["currentAnsweredIds"], 0)
        self.assertEqual(report["currentUnansweredIds"], 1)
        self.assertEqual(report["unansweredByLane"]["read-only"], 1)
        self.assertEqual(report["oldestUnanswered"][0]["requestId"], body["requestId"])
        self.assertEqual(json.loads(files["executor-report.json"]), report)
        self.assertEqual(git(self.origin, "show-ref"), before)

    def test_request_workflow_refresh_preserves_exact_requests_and_concurrent_appends(self):
        spec = importlib.util.spec_from_file_location("request_refresh", HERE / "legal-factory-refresh-requests.py")
        refresh = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(refresh)
        workflow = self.seed / refresh.WORKFLOW
        workflow.parent.mkdir(parents=True, exist_ok=True)
        workflow.write_text("old workflow\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "old trusted workflow")
        git(self.seed, "push", "origin", "main")
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        body = self.request("claims.renew", {})
        path = remote.REQUEST_DIR + "/" + body["requestId"] + ".json"
        write_json(self.seed / path, body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "agent request")
        tip = git(self.seed, "rev-parse", "HEAD")
        git(self.seed, "push", "origin", branch)
        git(self.seed, "checkout", "main")
        workflow.write_text("new trusted workflow\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "new trusted workflow")
        main = git(self.seed, "rev-parse", "HEAD")
        git(self.seed, "push", "origin", "main")
        ex = self.runner()
        git(ex.root, "fetch", "origin", branch)
        outcome, prepared = refresh.prepare_refresh(ex.root, main, tip)
        self.assertEqual(outcome, "PREPARED")
        self.assertEqual(git(ex.root, "rev-list", "--parents", "-n", "1", prepared).split(),
                         [prepared, tip, main])
        self.assertEqual(git(ex.root, "rev-parse", prepared + ":" + remote.REQUEST_DIR),
                         git(ex.root, "rev-parse", tip + ":" + remote.REQUEST_DIR))
        self.assertEqual(git(ex.root, "diff", "--name-only", main, prepared), path)
        self.assertEqual(refresh.remote_tip(ex.root, "origin", branch), tip)
        # Another agent append wins; the stale refresh never overwrites it.
        git(self.seed, "checkout", branch)
        second = self.request("claims.release", {})
        write_json(self.seed / remote.REQUEST_DIR / (second["requestId"] + ".json"), second)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "concurrent request")
        newer = git(self.seed, "rev-parse", "HEAD")
        git(self.seed, "push", "origin", branch)
        self.assertEqual(refresh.push_refresh(ex.root, "origin", "main", main, branch, tip, prepared),
                         "REQUEST_ADVANCED")
        self.assertEqual(refresh.remote_tip(ex.root, "origin", branch), newer)
        git(ex.root, "fetch", "origin", branch)
        outcome, prepared = refresh.prepare_refresh(ex.root, main, newer)
        self.assertEqual(outcome, "PREPARED")
        self.assertEqual(refresh.push_refresh(ex.root, "origin", "main", main, branch, newer, prepared),
                         "REFRESHED")
        self.assertEqual(refresh.prepare_refresh(ex.root, main, prepared), ("CURRENT", None))
        self.assertEqual(git(ex.root, "rev-parse", prepared + ":" + remote.REQUEST_DIR),
                         git(ex.root, "rev-parse", newer + ":" + remote.REQUEST_DIR))
        # Never normalize an agent branch with an unrelated workflow edit.
        git(self.seed, "checkout", "-b", remote.REQUEST_PREFIX + SESSION_B, tip)
        workflow.write_text("untrusted workflow\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "untrusted change")
        dirty = git(self.seed, "rev-parse", "HEAD")
        git(self.seed, "push", "origin", remote.REQUEST_PREFIX + SESSION_B)
        git(ex.root, "fetch", "origin", remote.REQUEST_PREFIX + SESSION_B)
        self.assertEqual(refresh.prepare_refresh(ex.root, main, dirty), ("UNSAFE_REQUEST_DELTA", None))
        now = datetime.datetime.now(datetime.timezone.utc)
        self.assertEqual(refresh.live_sessions({"claims": [
            {"session": SESSION_A, "state": "CLAIMED", "expiresAt": (now + datetime.timedelta(hours=1)).isoformat()},
            {"session": SESSION_B, "state": "CLAIMED", "expiresAt": (now - datetime.timedelta(hours=1)).isoformat()}
        ]}, now), {SESSION_A})


class ReadFailureIsolationTest(Fixture):
    def execute_rows(self, ex, bodies, lane="read-only"):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        rows = [(body["createdAt"], f"{remote.REQUEST_DIR}/{body['requestId']}.json",
                 json.dumps(body).encode()) for body in bodies]
        with mock.patch.object(cli, "branch_problem", return_value=None):
            return cli.process_branch(ex, remote.REQUEST_PREFIX + SESSION_A, git(ex.root, "rev-parse", "HEAD"),
                                      "origin/main", lane=lane, pending_rows=rows)

    def test_interrupted_read_does_not_block_independent_read_or_answer_dependency(self):
        ex = self.runner()
        first = self.request("validate.digests", {"propositionIds": [pid(1)]})
        dependent = self.request("validate.digests", {"propositionIds": [pid(2)],
                                                       "queueRequestId": first["requestId"]})
        independent = self.request("validate.digests", {"propositionIds": [pid(3)]})
        original = ex.answer
        attempts = []

        def interrupted(raw, name, *args, **kwargs):
            attempts.append(name[:-5])
            if name == first["requestId"] + ".json":
                raise claims.LedgerError("injected infrastructure failure")
            return original(raw, name, *args, **kwargs)

        with mock.patch.object(ex, "answer", side_effect=interrupted):
            with self.assertRaisesRegex(claims.LedgerError, "1 interrupted read"):
                self.execute_rows(ex, [first, dependent, independent])
        self.assertEqual(attempts, [first["requestId"], independent["requestId"]])
        self.assertFalse(ex.store.exists(remote.response_path(first["requestId"])))
        self.assertFalse(ex.store.exists(remote.response_path(dependent["requestId"])))
        durable = ex.store.read(remote.response_path(independent["requestId"]))
        self.assertEqual(json.loads(durable)["status"], "OK")

        recovered = self.runner()
        self.assertEqual(self.execute_rows(recovered, [first, dependent]), 2)
        self.assertEqual(json.loads(recovered.store.read(remote.response_path(first["requestId"])))["status"], "OK")
        self.assertEqual(json.loads(recovered.store.read(remote.response_path(dependent["requestId"])))["status"],
                         "INVALID")
        self.assertEqual(recovered.store.read(remote.response_path(independent["requestId"])), durable)

    def test_response_cas_exhaustion_isolates_read_and_preserves_original_id(self):
        ex = self.runner()
        first = self.request("validate.digests", {"propositionIds": [pid(1)]})
        dependent = self.request("validate.digests", {"propositionIds": [pid(2)],
                                                       "queueRequestId": first["requestId"]})
        independent = self.request("validate.digests", {"propositionIds": [pid(3)]})
        original = ex.store.write
        writes = []

        def contend(files, message, *args, **kwargs):
            writes.append(message)
            if remote.response_path(first["requestId"]) in files:
                raise claims.PushRejected("the response branch kept changing while this write ran")
            return original(files, message, *args, **kwargs)

        with mock.patch.object(ex.store, "write", side_effect=contend):
            with self.assertRaisesRegex(claims.LedgerError, "1 interrupted read"):
                self.execute_rows(ex, [first, dependent, independent])
        self.assertEqual(len(writes), 2)
        self.assertFalse(ex.store.exists(remote.response_path(first["requestId"])))
        self.assertFalse(ex.store.exists(remote.response_path(dependent["requestId"])))
        path = remote.response_path(independent["requestId"])
        durable = ex.store.read(path)
        self.assertEqual(json.loads(durable)["status"], "OK")

        recovered = self.runner()
        self.assertEqual(self.execute_rows(recovered, [first, dependent, independent]), 2)
        self.assertEqual(json.loads(recovered.store.read(remote.response_path(first["requestId"])))["status"], "OK")
        self.assertEqual(recovered.store.read(path), durable)

    def test_response_cas_exhaustion_stops_after_three_reads_and_at_mutation_barrier(self):
        ex = self.runner()
        reads = [self.request("validate.digests", {"propositionIds": [pid(1)]}) for _ in range(5)]
        mutations = [self.request("claims.expire", {}) for _ in range(2)]
        with mock.patch.object(ex, "answer", side_effect=claims.PushRejected("CAS exhausted")) as answer:
            with self.assertRaises(claims.PushRejected):
                self.execute_rows(ex, reads)
            self.assertEqual(answer.call_count, 3)
            answer.reset_mock()
            with self.assertRaises(claims.PushRejected):
                self.execute_rows(ex, mutations, lane="serialized")
            self.assertEqual(answer.call_count, 1)
        for body in reads + mutations:
            self.assertFalse(ex.store.exists(remote.response_path(body["requestId"])))

    def test_lost_acknowledgement_uses_durable_response_for_dependency(self):
        ex = self.runner()
        first = self.request("validate.digests", {"propositionIds": [pid(1)]})
        dependent = self.request("validate.digests", {"propositionIds": [pid(2)],
                                                       "queueRequestId": first["requestId"]})
        original = ex.answer

        def lost_ack(raw, name, *args, **kwargs):
            response = original(raw, name, *args, **kwargs)
            if name == first["requestId"] + ".json":
                raise OSError("injected interruption after persistence")
            return response

        with mock.patch.object(ex, "answer", side_effect=lost_ack):
            with self.assertRaisesRegex(claims.LedgerError, "1 interrupted read"):
                self.execute_rows(ex, [first, dependent])
        self.assertEqual(json.loads(ex.store.read(remote.response_path(first["requestId"])))["status"], "OK")
        self.assertEqual(json.loads(ex.store.read(remote.response_path(dependent["requestId"])))["status"],
                         "INVALID")
        self.assertEqual(self.execute_rows(self.runner(), [first, dependent]), 0)

    def test_read_failure_budget_and_mutation_barrier(self):
        ex = self.runner()
        reads = [self.request("validate.digests", {"propositionIds": [pid(1)]}) for _ in range(5)]
        with mock.patch.object(ex, "answer", side_effect=claims.LedgerError("injected")) as answer:
            with self.assertRaises(claims.LedgerError):
                self.execute_rows(ex, reads)
            self.assertEqual(answer.call_count, 3)
        mutations = [self.request("claims.expire", {}) for _ in range(2)]
        with mock.patch.object(ex, "answer", side_effect=claims.LedgerError("injected")) as answer:
            with self.assertRaises(claims.LedgerError):
                self.execute_rows(ex, mutations, lane="serialized")
            self.assertEqual(answer.call_count, 1)
        for body in reads + mutations:
            self.assertFalse(ex.store.exists(remote.response_path(body["requestId"])))


class PublicationCheckpointTest(unittest.TestCase):
    def test_expanded_publication_inventory_and_advisory_batch(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        ids = [f"fr-{uuid.uuid4()}" for _ in range(51)]
        self.assertEqual(health.inventory_ids(ids[:50]), sorted(ids[:50]))
        self.assertIsNone(health.inventory_ids(ids))
        self.assertIsNone(health.inventory_ids([ids[0], ids[0]]))
        check = remote.id_list(remote.REQUEST_ID, "request IDs", high=remote.MAX_PUBLICATION_SUBMISSIONS)
        self.assertEqual(check(ids[:50], "submissionRequestIds"), ids[:50])
        with self.assertRaises(remote.Refusal):
            check(ids, "submissionRequestIds")
        now = datetime.datetime(2026, 12, 20, 12, tzinfo=datetime.timezone.utc)
        rows = [{"state": "NO_PREPARE_REQUEST_OBSERVED", "submissionRequestId": ids[i],
                 "acceptedAt": remote.stamp(now - datetime.timedelta(seconds=100-i)),
                 "reviewFileCount": 11,
                 "reviewPropositionIds": [pid(n) for n in range(i*10, (i+1)*10)]}
                for i in range(12)]
        staged = {"sampleComplete": True, "preparationInventoryCompleteForRetainedTips": True,
                  "rows": rows}
        plan = health.review_publication_plan(staged, now)
        self.assertEqual(plan["trigger"], "TARGET_REACHED")
        self.assertEqual(plan["propositionCount"], 100)
        self.assertEqual(plan["submissionRequestIds"], ids[:10])
        self.assertEqual(plan["deferredSubmissions"], ids[10:12])
        self.assertEqual(health.bulk_publication_settings({}),
                         {"target": 100, "maximum": 100, "max_age_seconds": 3600})
        settings = health.bulk_publication_settings({
            "FLIE_FACTORY_BULK_TARGET_PROPOSITIONS": "120",
            "FLIE_FACTORY_BULK_MAX_PROPOSITIONS": "150",
            "FLIE_FACTORY_BULK_MAX_AGE_SECONDS": "900"})
        larger = health.review_publication_plan(staged, now, **settings)
        self.assertEqual(larger["propositionCount"], 120)
        self.assertEqual(larger["submissionRequestIds"], ids[:12])
        for env in (
                {"FLIE_FACTORY_BULK_MAX_PROPOSITIONS": "201"},
                {"FLIE_FACTORY_BULK_MAX_PROPOSITIONS": "99"},
                {"FLIE_FACTORY_BULK_TARGET_PROPOSITIONS": "101"},
                {"FLIE_FACTORY_BULK_TARGET_PROPOSITIONS": "-1"},
                {"FLIE_FACTORY_BULK_MAX_AGE_SECONDS": "0"},
                {"FLIE_FACTORY_BULK_MAX_AGE_SECONDS": "not-a-number"}):
            with self.assertRaises(ValueError):
                health.bulk_publication_settings(env)
        self.assertTrue(plan["advisoryOnly"])
        rows[1]["reviewPropositionIds"] = rows[0]["reviewPropositionIds"]
        rows[2]["state"] = "PREPARE_REQUEST_UNANSWERED"
        plan = health.review_publication_plan(staged, now)
        self.assertEqual(plan["propositionCount"], 100)
        self.assertEqual(plan["overlappingSubmissions"], [ids[1]])
        self.assertNotIn(ids[2], plan["submissionRequestIds"])
        # The independent A/B reviews of one package share a batch when their files differ.
        for i, row in enumerate(rows):
            row["reviewTargetPaths"] = [f"results/r{i}.json"]
        plan = health.review_publication_plan(staged, now)
        self.assertEqual(plan["overlappingSubmissions"], [])
        self.assertEqual(plan["submissionRequestIds"][:2], ids[:2])
        self.assertEqual(plan["propositionCount"], 100)
        rows[1]["reviewTargetPaths"] = rows[0]["reviewTargetPaths"]
        self.assertEqual(health.review_publication_plan(staged, now)["overlappingSubmissions"], [ids[1]])
        rows[1]["reviewTargetPaths"] = ["results/r1.json"]
        for row in rows[3:]:  # every submission counts against the publication record budget
            row["reviewPropositionIds"] = rows[0]["reviewPropositionIds"]
        with mock.patch.object(health.remote, "MAX_EXPANDED_PUBLICATION_RECORDS", 50):
            budget = health.review_publication_plan(staged, now)
        self.assertEqual(budget["submissionRequestIds"], [ids[0], ids[1], ids[3], ids[4], ids[5]])
        self.assertEqual(budget["propositionCount"], 10)
        self.assertEqual(budget["deferredSubmissions"], ids[6:12])
        for i, row in enumerate(rows):
            row["reviewPropositionIds"] = [pid(n) for n in range(i*10, (i+1)*10)]
            row.pop("reviewTargetPaths")
        rows[1]["reviewPropositionIds"] = rows[0]["reviewPropositionIds"]
        staged["rows"] = rows[:1]
        self.assertEqual(health.review_publication_plan(staged, now)["trigger"], "WAIT")
        self.assertEqual(health.review_publication_plan(
            staged, now + datetime.timedelta(seconds=900))["trigger"], "WAIT")
        self.assertEqual(health.review_publication_plan(
            staged, now + datetime.timedelta(seconds=3600))["trigger"], "AGE_LIMIT")
        staged["sampleComplete"] = False
        plan = health.review_publication_plan(staged, now)
        self.assertEqual(plan["trigger"], "INVENTORY_INCOMPLETE")
        self.assertEqual(plan["submissionRequestIds"], [])
        staged["sampleComplete"] = True
        staged["rows"] = rows[:4]
        for row in staged["rows"]:
            row["state"] = "PREPARE_NON_OK_RECORDED"
            row["preparations"] = [{"requestId": ids[50], "sessionId": health.BULK_SESSION,
                                    "submissionCount": 4, "status": "FAILED",
                                    "errors": ["PUBLICATION_CHECKS_FAILED"]}]
        split = health.review_publication_plan(staged, now)
        self.assertEqual(split["trigger"], "SPLIT_RETRY")
        self.assertEqual(len(split["submissionRequestIds"]), 2)
        for row in staged["rows"]:  # one outdated review must not quarantine the rest of its batch
            row["preparations"][0].update(status="STALE", errors=["PUBLICATION_EVIDENCE_BINDING_INVALID"])
        self.assertEqual(health.review_publication_plan(staged, now)["trigger"], "SPLIT_RETRY")
        # Oldest first: enough new reviews for a full batch do not keep an older retry waiting, and the reverse.
        for shift, trigger in ((0, "SPLIT_RETRY"), (-1000, "TARGET_REACHED")):
            fresh = [{"state": "NO_PREPARE_REQUEST_OBSERVED", "submissionRequestId": ids[i],
                      "acceptedAt": remote.stamp(now - datetime.timedelta(seconds=50 - shift)),
                      "reviewFileCount": 1, "reviewPropositionIds": [pid(n) for n in range(i*10, (i+1)*10)]}
                     for i in range(20, 31)]
            mixed = health.review_publication_plan(dict(staged, rows=staged["rows"] + fresh), now)
            self.assertEqual(mixed["trigger"], trigger)
            self.assertEqual(bool(set(mixed["submissionRequestIds"]) & set(ids[:4])), trigger == "SPLIT_RETRY")
            # Every waiting review is named, so the workflow asks for the next run.
            self.assertEqual({rid for key in ("submissionRequestIds", "deferredSubmissions", "overlappingSubmissions")
                              for rid in mixed[key]}, set(ids[:4]) | set(ids[20:31]))
        for row in staged["rows"]:
            row["preparations"][0]["submissionCount"] = 1
        self.assertEqual(health.review_publication_plan(staged, now)["trigger"], "WAIT")
        self.assertEqual(len(health.review_publication_plan(staged, now)["quarantinedSubmissions"]), 4)

    def load_health(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        return health

    def test_one_run_plans_several_disjoint_batches_and_leftovers_wait_for_age(self):
        health = self.load_health()
        now = datetime.datetime(2026, 12, 20, 12, tzinfo=datetime.timezone.utc)
        ids = [f"fr-{uuid.uuid4()}" for _ in range(50)]
        rows = [{"state": "NO_PREPARE_REQUEST_OBSERVED", "submissionRequestId": ids[i],
                 "acceptedAt": remote.stamp(now - datetime.timedelta(seconds=100 - i)),
                 "reviewFileCount": 11, "reviewTargetPaths": [f"results/r{i}.json"],
                 "reviewPropositionIds": [pid(n) for n in range(i * 10, (i + 1) * 10)]}
                for i in range(35)]
        staged = {"sampleComplete": True, "preparationInventoryCompleteForRetainedTips": True, "rows": rows}
        plans, residual = health.review_publication_plans(staged, now)
        # The first batch is exactly the single plan, so the health report keeps its meaning.
        self.assertEqual(plans[0], health.review_publication_plan(staged, now))
        self.assertEqual([p["submissionRequestIds"] for p in plans], [ids[0:10], ids[10:20], ids[20:30]])
        self.assertEqual({p["trigger"] for p in plans}, {"TARGET_REACHED"})
        # Five young leftovers (50 propositions) do not trigger by themselves.
        self.assertEqual((residual["trigger"], residual["submissionRequestIds"]), ("WAIT", ids[30:35]))
        self.assertEqual(residual["deferredSubmissions"], [])
        later = now + datetime.timedelta(seconds=3600)
        plans, residual = health.review_publication_plans(staged, later)
        self.assertEqual([p["trigger"] for p in plans], ["TARGET_REACHED"] * 3 + ["AGE_LIMIT"])
        self.assertEqual(residual["submissionRequestIds"], [])
        # The per-run cap holds and names everything left for the continuation run.
        rows.extend({**rows[0], "submissionRequestId": ids[i],
                     "acceptedAt": remote.stamp(now - datetime.timedelta(seconds=100 - i)),
                     "reviewTargetPaths": [f"results/r{i}.json"],
                     "reviewPropositionIds": [pid(n) for n in range(i * 10, (i + 1) * 10)]} for i in range(35, 50))
        plans, residual = health.review_publication_plans(staged, now)
        self.assertEqual(len(plans), health.BULK_MAX_BATCHES_PER_RUN)
        self.assertEqual(residual["trigger"], "TARGET_REACHED")
        self.assertEqual(residual["submissionRequestIds"] + residual["deferredSubmissions"], ids[40:50])
        self.assertEqual(health.review_publication_plans(staged, now, batches=1)[0],
                         [health.review_publication_plan(staged, now)])
        # A later batch obeys the overlap rule against every earlier batch of the run.
        rows[15]["reviewPropositionIds"] = rows[0]["reviewPropositionIds"]
        rows[15]["reviewTargetPaths"] = rows[0]["reviewTargetPaths"]
        plans, residual = health.review_publication_plans(staged, now)
        self.assertNotIn(ids[15], {rid for p in plans for rid in p["submissionRequestIds"]})
        self.assertEqual(residual["overlappingSubmissions"], [ids[15]])
        rows[15]["reviewTargetPaths"] = ["results/r15.json"]  # an independent review with its own file may follow
        plans, _ = health.review_publication_plans(staged, now)
        self.assertIn(ids[15], plans[0]["submissionRequestIds"])  # it adds no proposition to the first batch
        for picked in itertools.combinations([set(p["submissionRequestIds"]) for p in plans], 2):
            self.assertEqual(set.intersection(*picked), set())
        staged["sampleComplete"] = False
        self.assertEqual(health.review_publication_plans(staged, now)[0], [])

    def test_lost_publication_race_returns_unpublished_submissions_to_the_candidates(self):
        health = self.load_health()
        now = datetime.datetime(2026, 12, 20, 12, tzinfo=datetime.timezone.utc)
        ids = [f"fr-{uuid.uuid4()}" for _ in range(20)]
        def rows(errors, session=health.BULK_SESSION, status="CONFLICT", attempts=1):
            return {"sampleComplete": True, "preparationInventoryCompleteForRetainedTips": True, "rows": [
                {"state": "PREPARE_NON_OK_RECORDED", "submissionRequestId": ids[i],
                 "acceptedAt": remote.stamp(now - datetime.timedelta(seconds=100 - i)), "reviewFileCount": 1,
                 "reviewPropositionIds": [pid(n) for n in range(i * 10, (i + 1) * 10)],
                 "preparations": [{"requestId": ids[10 + k], "sessionId": session, "submissionCount": 10,
                                   "status": status, "errors": errors} for k in range(attempts)]}
                for i in range(10)]}
        for code in ("ALREADY_STORED", "ALREADY_PUBLISHED"):
            plan = health.review_publication_plan(rows([code]), now)
            self.assertEqual((plan["trigger"], plan["quarantinedSubmissions"]), ("TARGET_REACHED", []))
            self.assertEqual(plan["submissionRequestIds"], ids[:10])
            self.assertNotIn("splitParentRequestId", plan)
        self.assertEqual(health.review_publication_plan(
            rows(["ALREADY_STORED"], attempts=2), now)["trigger"], "TARGET_REACHED")
        # Ambiguous, manual, unknown and recurring failures stay quarantined exactly as before.
        for staged in (rows(["ALREADY_STORED"], session=SESSION_A), rows(["ALREADY_STORED", "UNKNOWN"]),
                       rows(["ALREADY_STORED"], status="FAILED"), rows(["UNKNOWN"]),
                       rows(["ALREADY_STORED"], attempts=health.BULK_RACE_RETRY_LIMIT)):
            plan = health.review_publication_plan(staged, now)
            self.assertEqual((plan["trigger"], plan["quarantinedSubmissions"]), ("WAIT", ids[:10]))
        # A race next to a deterministic refusal leaves that refusal's split retry in charge.
        staged = rows(["ALREADY_STORED"])
        for row in staged["rows"]:
            row["preparations"].append({"requestId": ids[19], "sessionId": health.BULK_SESSION,
                                        "submissionCount": 4, "status": "FAILED",
                                        "errors": ["PUBLICATION_CHECKS_FAILED"]})
        plan = health.review_publication_plan(staged, now)
        self.assertEqual((plan["trigger"], plan["splitParentRequestId"]), ("SPLIT_RETRY", ids[19]))
        self.assertEqual(len(plan["submissionRequestIds"]), 2)

    def test_staged_recovery_triage_is_conservative_and_never_authorizes_publication(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        row = {"operation": "submit.result", "state": "NO_PREPARE_REQUEST_OBSERVED",
               "preparationInventoryComplete": True, "stagedBytesVerified": True,
               "originalRequestVerified": True, "reviewOnlyInventory": "REVIEW_ONLY",
               "claimState": "QUEUED", "claimRole": "REVIEWER", "claimLiveNow": False,
               "laterClaimFences": [], "mainPaths": {"path": "ABSENT"},
               "inputDigestCheck": {"state": "MATCH"}, "publicationEligibility": "NOT_EVALUATED"}
        self.assertEqual(health.staged_recovery_triage(row),
                         {"state": "CANDIDATE_FOR_PREPARE_CHECKS", "blockers": []})
        for changes, blocker in (
                ({"inputDigestCheck": {"state": "CHANGED"}}, "INPUT_DIGEST_CHANGED"),
                ({"inputDigestCheck": {"state": "DEPENDENCY_CHANGED"}}, "REVIEW_DEPENDENCY_CHANGED"),
                ({"inputDigestCheck": {}}, "INPUT_DIGEST_UNVERIFIED"),
                ({"claimLiveNow": True}, "CLAIM_RECONCILIATION_REQUIRED"),
                ({"laterClaimFences": [4]}, "CLAIM_RECONCILIATION_REQUIRED"),
                ({"reviewOnlyInventory": "CORRECTION_BEARING"}, "CORRECTION_BEARING"),
                ({"mainPaths": {"path": "EXACT_BYTES"}}, "MAIN_PATH_RECONCILIATION_REQUIRED"),
                ({"preparationInventoryComplete": False}, "PREPARATION_HISTORY_INCOMPLETE"),
                ({"state": "PREPARE_REQUEST_UNANSWERED"}, "PREPARE_REQUEST_UNANSWERED"),
                ({"state": "PREPARE_NON_OK_RECORDED"}, "PREPARE_NON_OK_RECORDED"),
                ({"originalRequestVerified": False}, "ACCEPTED_SUBMISSION_BINDING_UNVERIFIED"),
                ({"operation": "submit.temporal"}, "SPECIALIZED_SUBMISSION_REQUIRES_PROTOCOL")):
            candidate = dict(row, **changes)
            observed = health.staged_recovery_triage(candidate)
            self.assertEqual(observed["state"], "REQUIRES_RECONCILIATION")
            self.assertIn(blocker, observed["blockers"])
            self.assertEqual(candidate["publicationEligibility"], "NOT_EVALUATED")

    def test_review_only_inventory_requires_exact_payloads_and_original_actor(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        rid, package = f"fr-{uuid.uuid4()}", "lp-" + "a" * 24
        prefix = f"submissions/{rid}/"
        assessment = "qa-" + "b" * 64
        receipt = {"requestId": rid, "sessionId": SESSION_A,
                   "result": {"packageId": package, "phase": "INITIAL_REVIEW",
                              "assessments": [assessment], "corrections": []}}
        staged = {"packageId": package, "phase": "INITIAL_REVIEW",
                  "actor": {"role": "REVIEWER", "sessionId": SESSION_A}, "items": [{}]}
        payloads = {prefix + "result.json", prefix + f"assessments/{assessment}.json"}
        def check(value=staged, paths=payloads):
            return health.review_only_inventory(receipt, paths, json.dumps(value).encode())
        self.assertEqual(check(), "REVIEW_ONLY")
        self.assertEqual(check(paths={prefix + "result.json"}), "INVALID_ARTIFACT_INVENTORY")
        self.assertEqual(check(paths=payloads | {prefix + "unexpected.json"}), "INVALID_ARTIFACT_INVENTORY")
        self.assertEqual(check(dict(staged, actor={"role": "REVIEWER", "sessionId": SESSION_B})),
                         "REVIEW_BINDING_UNVERIFIED")
        receipt["result"]["corrections"] = [pid(1)]
        self.assertEqual(check(), "CORRECTION_BEARING")

    def test_merged_tree_reconciliation_distinguishes_exact_paths_divergence_and_unknown(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        store = mock.Mock()
        main, merge, other = "a" * 40, "b" * 40, "c" * 40
        path = "docs/legal-knowledge/review/results/example.json"
        ids = [f"fr-{uuid.uuid4()}" for _ in range(5)]
        publications = [{"publicationRequestId": rid, "state": "MERGED_PR_RECORDED",
                         "mergedPullRequests": [i]} for i, rid in enumerate(ids)]
        pulls = [{"number": i, "merge_commit_sha": commit}
                 for i, commit in enumerate([merge, merge, merge, other, None])]
        old, new = "100644 blob " + "d" * 40, "100644 blob " + "e" * 40
        with mock.patch.object(health, "exact_git_read", return_value=f"{main}\n{merge}\n".encode()), \
                mock.patch.object(health, "prepared_path_inventory",
                                  side_effect=[(({path}, {path: old}), None),
                                               (({path}, {path: new}), None),
                                               (None, "PREPARED_OBJECT_UNAVAILABLE")]), \
                mock.patch.object(health, "exact_tree_entries",
                                  side_effect=[{path: old}, {path: old}, {path: old}]):
            result = health.merged_tree_reconciliation(store, publications, pulls, main)
        self.assertEqual([row["state"] for row in result["rows"]],
                         ["PREPARED_PATHS_PRESENT_AT_MERGE_AND_MAIN",
                          "PREPARED_PATHS_DIFFER_AT_MERGE", "PREPARED_OBJECT_UNAVAILABLE",
                          "MERGE_NOT_IN_PINNED_MAIN", "MERGE_PROVENANCE_UNKNOWN"])
        self.assertEqual(result["rows"][1]["mergeDifferencePaths"], [path])
        with mock.patch.object(health, "exact_git_read", return_value=f"{main}\n{merge}\n".encode()), \
                mock.patch.object(health, "prepared_path_inventory", return_value=(({path}, {path: old}), None)), \
                mock.patch.object(health, "exact_tree_entries", side_effect=[{path: new}, {path: old}]):
            result = health.merged_tree_reconciliation(store, publications[:1], pulls, main)
        self.assertEqual(result["rows"][0]["state"], "PREPARED_PATHS_PRESENT_AT_MERGE_MAIN_DIVERGED")
        self.assertEqual(result["rows"][0]["mainDifferencePaths"], [path])
        with mock.patch.object(health, "exact_git_read", return_value=None):
            result = health.merged_tree_reconciliation(store, publications[:1], pulls, main)
        self.assertEqual(result["rows"][0]["state"], "MERGE_PROVENANCE_UNKNOWN")

    def test_historical_content_distinguishes_attribution_from_exact_tree(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        store = mock.Mock()
        rid, sid, other = (f"fr-{uuid.uuid4()}" for _ in range(3))
        base, prepared, merged, main = ("a" * 40, "b" * 40, "c" * 40, "d" * 40)
        path = remote.queue.RESULTS + "/example.json"
        entry = "100644 blob " + "e" * 40
        row = {"publicationRequestId": rid, "state": "PREPARED_PR_CLOSED_WITHOUT_MERGE",
               "preparedCommit": prepared, "submissionRequestIds": [sid], "markerMismatches": []}
        store.read.return_value = json.dumps({"result": {"baseCommit": base}}).encode()
        pulls = [{"number": 123, "merged_at": "2026-12-20T00:00:00Z",
                  "base": {"ref": "main"}, "merge_commit_sha": merged}]
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)

        def run(owner, submissions, ancestor=None, main_entry=entry,
                publication_state="PREPARED_PR_CLOSED_WITHOUT_MERGE", observed_pulls=None):
            message = f"{merged}\n{base}\n" + owner + "\n" + submissions
            def git_read(_store, *args):
                if "log" in args:
                    return (merged + "\n").encode()
                if args[0] == "show":
                    return message.encode()
                if args[0] == "merge-base":
                    return ancestor.encode() if ancestor else None
                raise AssertionError(args)
            def tree(_store, commit, _paths):
                return {} if commit == base else {path: main_entry if commit == main else entry}
            with mock.patch.object(health, "prepared_path_inventory", return_value=(({path}, {path: entry}), None)), \
                    mock.patch.object(health, "exact_tree_entries", side_effect=tree), \
                    mock.patch.object(health, "exact_git_read", side_effect=git_read), \
                    mock.patch.object(health, "original_claim_observation",
                                      return_value={"state": "EXPIRED_FENCE"}):
                return health.historical_content_reconciliation(
                    store, [{**row, "state": publication_state}],
                    pulls if observed_pulls is None else observed_pulls, main, [], now)["rows"][0]

        exact = run(f"Published by the remote factory executor for request {rid}.", f"Submissions: {sid}")
        self.assertEqual(exact["state"], "EXACT_CONTENT_IN_MAIN")
        self.assertEqual(exact["attribution"], "EXACT_COMMIT_TRAILERS")
        self.assertEqual(exact["mergedPullRequests"], [123])
        self.assertEqual(exact["claims"], [{"state": "EXPIRED_FENCE"}])
        self.assertEqual(exact["recoveryDisposition"], "DO_NOT_REPUBLISH_IDENTICAL_CONTENT")
        self.assertEqual(run(f"Published by the remote factory executor for request {other}.",
                             f"Submissions: {other}")["attribution"], "DIFFERENT_OR_AMBIGUOUS_TRAILERS")
        self.assertEqual(run("", "")["attribution"], "EXACT_CONTENT_ONLY")
        self.assertEqual(run("", "", ancestor=prepared)["attribution"], "ORIGINAL_PREPARED_COMMIT_ANCESTRY")
        self.assertEqual(run("", "", main_entry="100644 blob " + "f" * 40)["state"],
                         "PARTIAL_OR_ABSENT_IN_MAIN")
        # A capped PR inventory must not suppress independent exact-tree diagnostics
        # or turn the absence of an observed PR into proof of non-publication.
        incomplete = run("", "", publication_state="PR_INVENTORY_INCOMPLETE", observed_pulls=[])
        self.assertEqual(incomplete["publicationState"], "PR_INVENTORY_INCOMPLETE")
        self.assertEqual(incomplete["state"], "EXACT_CONTENT_IN_MAIN")
        self.assertEqual(incomplete["mergedPullRequests"], [])
        self.assertEqual(incomplete["attribution"], "EXACT_CONTENT_ONLY")
        self.assertEqual(incomplete["recoveryDisposition"], "DO_NOT_REPUBLISH_IDENTICAL_CONTENT")
        self.assertEqual(run("", "", main_entry="100644 blob " + "f" * 40,
                             publication_state="PR_INVENTORY_INCOMPLETE", observed_pulls=[])["state"],
                         "PARTIAL_OR_ABSENT_IN_MAIN")

    def test_historical_claim_observation_never_completes_expired_fence(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        sid = f"fr-{uuid.uuid4()}"
        package = "lp-" + "a" * 24
        result = {"packageId": package, "actor": {"sessionId": SESSION_A, "role": "REVIEWER"}}
        raw = json.dumps({"requestId": sid, "operation": "submit.result", "sessionId": SESSION_A,
                          "parameters": {"fence": 63, "result": result}}).encode()
        staged = json.dumps(result).encode()
        path = f"submissions/{sid}/result.json"
        receipt = {"requestId": sid, "operation": "submit.result", "sessionId": SESSION_A, "status": "OK",
                   "requestSha256": hashlib.sha256(raw).hexdigest(),
                   "execution": {"requestCommit": "b" * 40}, "result": {"packageId": package},
                   "files": [{"path": path, "bytes": len(staged), "sha256": hashlib.sha256(staged).hexdigest()}]}
        store = mock.Mock()
        store.read.side_effect = {remote.response_path(sid): json.dumps(receipt).encode(), path: staged}.get
        claim = {"packageId": package, "session": SESSION_A, "fence": 63, "role": "REVIEWER",
                 "state": "QUEUED", "completion": None, "expiresAt": None,
                 "history": [{"actor": "ledger", "to": "QUEUED", "reason": "lease expired"}]}
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        with mock.patch.object(health, "exact_git_read", return_value=raw):
            row = health.original_claim_observation(store, sid, [claim], now)
            self.assertEqual(row["state"], "EXPIRED_FENCE")
            self.assertEqual(row["completionTransition"], "NO_SUPPORTED_EXPIRED_FENCE_COMPLETION")
            self.assertIsNone(row["completion"])
            self.assertEqual(health.original_claim_observation(store, sid, [{**claim, "fence": 64}], now)["state"],
                             "CLAIM_BINDING_UNKNOWN")
        self.assertEqual(claim["state"], "QUEUED")
        self.assertTrue(all(call[0] == "read" for call in store.method_calls))

    def test_prepared_path_inventory_rejects_receipt_path_omission(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        rid, sid = f"fr-{uuid.uuid4()}", f"fr-{uuid.uuid4()}"
        commit, base = "a" * 40, "b" * 40
        path = "docs/legal-knowledge/review/results/example.json"
        store = mock.Mock()
        store.read.return_value = json.dumps({
            "requestId": rid, "operation": "publish.prepare", "status": "OK",
            "result": {"branch": remote.PUBLISH_PREFIX + rid, "commit": commit,
                       "baseCommit": base, "changedFiles": [path]}}).encode()
        row = {"publicationRequestId": rid, "preparedCommit": commit, "submissionRequestIds": [sid]}
        metadata = (f"{commit}\n{base}\nPublished by the remote factory executor for request {rid}.\n"
                    f"Submissions: {sid}\n").encode()
        with mock.patch.object(health, "exact_git_read",
                               side_effect=[metadata, (path + "\0unexpected.json\0").encode()]):
            self.assertEqual(health.prepared_path_inventory(store, row),
                             (None, "PREPARED_PATH_INVENTORY_MISMATCH"))
        with mock.patch.object(health, "exact_git_read",
                               side_effect=[metadata, (path + "\0").encode()]), \
                mock.patch.object(health, "exact_tree_entries", return_value={path: "100644 blob " + "d" * 40}):
            inventory, issue = health.prepared_path_inventory(store, row)
        self.assertIsNone(issue)
        self.assertEqual(inventory[0], {path})

    def test_reconciles_checkpoints_without_mutating_the_store(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        ids = [f"fr-{uuid.uuid4()}" for _ in range(10)]
        staged, prepared, merged, broken, orphan, s1, s2, s3, missing, s4 = ids
        sha = "a" * 40
        receipts = {}
        for rid, submission in ((prepared, s1), (merged, s2), (broken, s3), (orphan, s4)):
            receipts[remote.response_path(rid)] = json.dumps({
                "requestId": rid, "operation": "publish.prepare", "status": "OK",
                "result": {"branch": remote.PUBLISH_PREFIX + rid, "commit": sha,
                           "submissionRequestIds": [submission]}}).encode()
        receipts.update({f"publications/{s1}": prepared.encode(),
                         f"publications/{s2}": merged.encode(),
                         f"publications/{s3}": broken.encode(),
                         f"publications/{s4}": orphan.encode()})
        store = mock.Mock()
        store.tip = sha
        store.names.side_effect = lambda name: (
            {staged, s1, s2, s4} if name == "submissions" else {s1, s2, s3, s4})
        store.read.side_effect = receipts.get
        pulls = [{"number": 12, "state": "closed", "merged_at": "2026-12-19T14:00:00Z",
                  "head": {"ref": remote.PUBLISH_PREFIX + merged, "sha": sha,
                           "repo": {"full_name": "example/flie"}}}]
        heads = {prepared: sha, broken: sha, missing: sha}
        result = health.reconcile(store, heads, pulls, True, "example/flie")
        states = {row["publicationRequestId"]: row["state"] for row in result["publications"]}
        self.assertEqual(states, {prepared: "PREPARED_WITHOUT_PR", merged: "MERGED_PR_RECORDED",
                                  broken: "SUBMISSION_CHECKPOINT_MISMATCH",
                                  missing: "PREPARE_RECEIPT_MISSING_OR_INVALID",
                                  orphan: "PREPARED_BRANCH_MISSING"})
        self.assertEqual(result["stagedWithoutMarkerCount"], 1)
        self.assertEqual(result["stagedWithoutMarkerSample"], [staged])
        self.assertEqual(result["markerWithoutSubmissionCount"], 1)
        self.assertTrue(result["markerOwnerSampleComplete"])
        incomplete = health.reconcile(store, heads, [], False, "example/flie", marker_limit=0)
        self.assertFalse(incomplete["markerOwnerSampleComplete"])
        self.assertEqual({row["publicationRequestId"]: row["state"] for row in incomplete["publications"]}[prepared],
                         "PR_INVENTORY_INCOMPLETE")
        self.assertTrue(all(call[0] in ("names", "read") for call in store.method_calls))

    def test_prefetch_deduplicates_and_fetches_only_missing_tree_blobs(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        a, b = "a" * 40, "b" * 40
        store = mock.Mock()
        store.repo = HERE
        store.remote = "origin"
        before = mock.Mock(stdout=f"{a} blob\n{b} missing\n".encode())
        after = mock.Mock(stdout=f"{a} blob\n{b} blob\n".encode())
        with mock.patch.object(health.subprocess, "run", side_effect=[before, mock.Mock(), after]) as run:
            self.assertEqual(health.prefetch_blobs(store, [b, a, b]), 1)
            self.assertEqual(run.call_count, 3)
            self.assertEqual(run.call_args_list[0].kwargs["input"], f"{a}\n{b}\n".encode())
            self.assertEqual(run.call_args_list[0].kwargs["env"]["GIT_NO_LAZY_FETCH"], "1")
            self.assertEqual(run.call_args_list[1].kwargs["input"], f"{b}\n".encode())
            self.assertIn("--stdin", run.call_args_list[1].args[0])
        with mock.patch.object(health.subprocess, "run", side_effect=[before, mock.Mock(), before]):
            with self.assertRaisesRegex(ValueError, "remain unavailable"):
                health.prefetch_blobs(store, [a, b])
        with self.assertRaisesRegex(ValueError, "invalid blob identity"):
            health.prefetch_blobs(store, ["--upload-pack=invalid"])

    def test_legacy_inventory_requires_manifest_markers_and_exact_prepared_tree(self):
        import hashlib
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        rid, sid, extra = [f"fr-{uuid.uuid4()}" for _ in range(3)]
        sha, parent, tree = "a" * 40, "b" * 40, "c" * 40
        stage = f"submissions/{sid}/result.json"
        target = "docs/legal-knowledge/review/results/result.json"
        raw = b'{"items": []}'

        def binding(path, data):
            return {"path": path, "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}

        receipt = {"schemaVersion": "1.0.0", "requestId": rid, "operation": "publish.prepare",
                   "status": "OK", "files": [binding(f"publications/{sid}", rid.encode())],
                   "result": {"branch": remote.PUBLISH_PREFIX + rid, "commit": sha, "baseCommit": parent}}
        records = {remote.response_path(rid): json.dumps(receipt).encode(),
                   f"publications/{sid}": rid.encode(), stage: raw,
                   remote.response_path(sid): json.dumps({
                       "requestId": sid, "operation": "submit.result", "status": "OK",
                       "result": {"resultFile": "result.json"}, "files": [binding(stage, raw)]}).encode()}
        store = mock.Mock()
        store.tip = sha
        store.names.side_effect = lambda name: {sid} if name == "submissions" else {
            path.split("/")[1] for path in records if path.startswith("publications/")}
        store.read.side_effect = records.get
        message = (f"{sha}\n{parent}\n{tree}\nTitle\n\n"
                   f"Published by the remote factory executor for request {rid}.\nSubmissions: {sid}\n").encode()

        def run(commit_metadata=message, payload=b'{ "items" : [] }'):
            def read(_store, *args):
                if args == ("show", "-s", "--format=%H%n%P%n%T%n%B", sha):
                    return commit_metadata
                if args == ("show", f"{tree}:{target}"):
                    return payload
                return None
            with mock.patch.object(health, "exact_git_read", side_effect=read):
                report = health.reconcile(store, {rid: "d" * 40}, [], True, "example/flie")
            return report["publications"][0]

        complete = run()
        self.assertEqual(complete["submissionInventory"]["status"], "VERIFIED_RECONSTRUCTED")
        self.assertEqual(complete["submissionRequestIds"], [sid])
        self.assertEqual(complete["state"], "PREPARED_WITHOUT_PR")
        self.assertEqual(complete["submissionInventory"]["preparedTree"], tree)
        # A synchronized live head never substitutes for the original tree.
        self.assertEqual(run(commit_metadata=None)["submissionInventory"]["status"], "PARTIAL")
        self.assertEqual(run(payload=None)["submissionInventory"]["status"], "PARTIAL")
        self.assertEqual(run(payload=b'{"items": [1]}')["submissionInventory"]["status"], "CONTRADICTORY")
        wrong = message.replace(f"Submissions: {sid}".encode(), f"Submissions: {extra}".encode())
        self.assertEqual(run(commit_metadata=wrong)["submissionInventory"]["status"], "CONTRADICTORY")
        del records[f"publications/{sid}"]
        missing = run()
        self.assertEqual(missing["submissionInventory"]["status"], "PARTIAL")
        self.assertIsNone(missing["submissionRequestIds"])
        self.assertEqual(missing["state"], "PREPARE_SUBMISSION_INVENTORY_UNKNOWN")
        records[f"publications/{sid}"] = rid.encode()
        records[f"publications/{extra}"] = rid.encode()
        self.assertEqual(run()["submissionInventory"]["status"], "CONTRADICTORY")
        del records[f"publications/{extra}"]
        receipt["result"]["submissionRequestIds"] = []
        records[remote.response_path(rid)] = json.dumps(receipt).encode()
        self.assertEqual(run()["submissionInventory"]["status"], "CONTRADICTORY")
        del receipt["result"]["submissionRequestIds"]
        del receipt["files"]
        records[remote.response_path(rid)] = json.dumps(receipt).encode()
        self.assertEqual(run()["submissionInventory"]["status"], "PARTIAL")

    def test_preparation_status_recognizes_bound_branch_rejection(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        rid, sha = f"fr-{uuid.uuid4()}", "a" * 64
        receipt = {"requestId": rid, "requestSha256": sha, "operation": None, "status": "INVALID",
                   "errors": [{"code": "REQUEST_BRANCH_NOT_CLEAN"}]}
        self.assertEqual(health.preparation_status(json.dumps(receipt).encode(), rid, sha), "INVALID")
        self.assertEqual(health.preparation_status(json.dumps(receipt).encode(), rid, "b" * 64),
                         "RECEIPT_BINDING_MISMATCH")
        receipt["errors"] = [{"code": "OTHER"}]
        self.assertEqual(health.preparation_status(json.dumps(receipt).encode(), rid, sha),
                         "RECEIPT_BINDING_MISMATCH")
        self.assertEqual(health.preparation_status(b"not json", rid, sha), "RECEIPT_BINDING_MISMATCH")
        self.assertEqual(health.preparation_status(None, rid, sha), "UNANSWERED")

    def test_staged_input_digest_diagnostic_distinguishes_stale_and_unknown(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        proposal = prop(1)
        result = {"items": [{"propositionId": pid(1), "inputSha256": DIGEST(proposal),
                             "digestVersion": protocol.DIGEST_VERSION}]}
        self.assertEqual(health.input_digest_diagnostic(
            result, lambda _: json.dumps(proposal).encode(), DIGEST)["state"], "MATCH")
        self.assertEqual(health.input_digest_diagnostic(
            result, lambda _: json.dumps(prop(1, "changed")).encode(), DIGEST)["state"], "CHANGED")
        self.assertEqual(health.input_digest_diagnostic(result, lambda _: None, DIGEST)["state"], "UNVERIFIED")
        # A review also goes stale when a record it depends on changes: publish.prepare refuses the whole batch.
        dependency = prop(2)
        result["items"][0]["dependencyDigests"] = {pid(2): DIGEST(dependency)}

        def state(current, **fields):
            found = health.input_digest_diagnostic(
                dict(result, **fields), lambda path: json.dumps(
                    proposal if pid(1) in path else current).encode() if current or pid(1) in path else None, DIGEST)
            return found["state"], found.get("changedDependencies")
        self.assertEqual(state(dependency), ("MATCH", None))
        self.assertEqual(state(prop(2, "changed")), ("DEPENDENCY_CHANGED", [pid(2)]))
        self.assertEqual(state(None), ("DEPENDENCY_CHANGED", [pid(2)]))
        self.assertEqual(state(None, protocolVersion="1.0.0"), ("MATCH", None))
        # A review that still holds a current item is published for that item.
        mixed = dict(result, phase="FINAL_REVIEW", items=[
            dict(item(1, DIGEST(proposal))), dict(item(3, DIGEST(prop(3))))])

        def partial(third, **fields):
            return health.input_digest_diagnostic(dict(mixed, **fields), lambda path: json.dumps(
                proposal if pid(1) in path else third).encode(), DIGEST)["state"]
        self.assertEqual(partial(prop(3)), "MATCH")
        self.assertEqual(partial(prop(3, "changed")), "PARTIAL")
        self.assertEqual(partial(prop(3, "changed"), phase="IMPROVEMENT"), "CHANGED")
        self.assertEqual(partial(prop(3, "changed"), reviewPurpose="ADVERSARIAL"), "CHANGED")
        spec = importlib.util.spec_from_file_location("bulk_wake", HERE / "legal-factory-bulk-wake.py")
        wake = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(wake)
        candidates = [("t", name, {pid(1)}, files) for name, files in (("plain", 1), ("assessed", 2))]
        for found, kept in (("MATCH", ["plain", "assessed"]), ("PARTIAL", ["plain"]), ("CHANGED", [])):
            self.assertEqual([c[1] for c in wake.current_candidates(
                candidates, {"plain": b"{}", "assessed": b"{}"}, lambda _: found)], kept)

    def test_staged_diagnostic_binds_bytes_and_original_fence_without_authorizing_recovery(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        rid = f"fr-{uuid.uuid4()}"
        package = "lp-" + "a" * 24
        name = package + "-INITIAL_REVIEW-chatgpt-a1.json"
        path = f"submissions/{rid}/result.json"
        blob = b'{"test": true}'
        request = json.dumps({"requestId": rid, "sessionId": SESSION_A, "operation": "submit.result",
                              "parameters": {"fence": 3}}).encode()
        receipt = {"requestId": rid, "sessionId": SESSION_A, "operation": "submit.result", "status": "OK",
                   "requestSha256": hashlib.sha256(request).hexdigest(), "execution": {"requestCommit": "a" * 40},
                   "result": {"packageId": package, "resultFile": name},
                   "files": [{"path": path, "bytes": len(blob), "sha256": hashlib.sha256(blob).hexdigest()}]}
        store = mock.Mock()
        store.read.side_effect = lambda p: blob if p == path else json.dumps(receipt).encode()
        store.list.return_value = [path]
        ledger = [{"packageId": package, "session": SESSION_A, "fence": 3, "state": "COMPLETE", "role": "REVIEWER"},
                  {"packageId": package, "session": SESSION_B, "fence": 4, "state": "CLAIMED", "role": "REVIEWER"}]
        def run(main=None, history=None, complete=True, raw=request):
            return health.staged_diagnostic(store, rid, ledger, lambda *_: raw, lambda _: main,
                                             history or [], complete, Clock()())
        row = run()
        self.assertEqual(row["state"], "NO_PREPARE_REQUEST_OBSERVED")
        self.assertEqual(row["publicationEligibility"], "NOT_EVALUATED")
        self.assertEqual(row["fence"], 3)
        self.assertEqual(row["laterClaimFences"], [4])
        # A live claim of another session holds this review back, earlier or later (blindness).
        self.assertEqual(row["otherLiveClaimFences"], [4])
        ledger[1].update(state="COMPLETE")
        self.assertEqual(run()["otherLiveClaimFences"], [])
        ledger[1] = {"packageId": package, "session": SESSION_B, "fence": 2, "state": "CLAIMED",
                     "role": "REVIEWER", "expiresAt": "2999-01-01T00:00:00Z"}
        self.assertEqual(run()["otherLiveClaimFences"], [2])
        self.assertNotIn("reviewPropositionIds", run())
        ledger[1].update(expiresAt="2000-01-01T00:00:00Z")
        self.assertEqual(run()["otherLiveClaimFences"], [])
        ledger[1] = {"packageId": package, "session": SESSION_B, "fence": 4, "state": "CLAIMED", "role": "REVIEWER"}
        self.assertEqual(run(main=blob)["state"], "MAIN_PATH_OCCUPIED")
        self.assertEqual(run(history=[{"status": "UNANSWERED"}])["state"], "PREPARE_REQUEST_UNANSWERED")
        self.assertEqual(run(history=[{"status": "OK"}])["state"], "PREPARE_OK_WITHOUT_MARKER")
        self.assertEqual(run(complete=False)["state"], "PREPARATION_INVENTORY_INCOMPLETE")
        self.assertEqual(run(raw=b"{}")["state"], "ORIGINAL_REQUEST_UNAVAILABLE_OR_MISMATCH")
        receipt["files"][0]["sha256"] = "0" * 64
        self.assertEqual(run()["state"], "STAGED_BYTES_MISMATCH")

    def test_open_pr_head_mismatch_is_not_successful_reconciliation(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        rid, submission = [f"fr-{uuid.uuid4()}" for _ in range(2)]
        sha = "a" * 40
        store = mock.Mock()
        store.tip = sha
        store.names.return_value = {submission}
        store.read.side_effect = {
            f"publications/{submission}": rid.encode(),
            remote.response_path(rid): json.dumps({
                "requestId": rid, "operation": "publish.prepare", "status": "OK",
                "result": {"branch": remote.PUBLISH_PREFIX + rid, "commit": sha,
                           "submissionRequestIds": [submission]}}).encode()}.get
        pull = {"number": 42, "state": "open", "head": {
            "ref": remote.PUBLISH_PREFIX + rid, "sha": "b" * 40, "repo": {"full_name": "example/flie"}}}
        report = health.reconcile(store, {rid: sha}, [pull], True, "example/flie")
        self.assertEqual(report["publications"][0]["state"], "OPEN_PR_HEAD_MISMATCH")
        pull["head"]["sha"] = sha
        report = health.reconcile(store, {rid: sha}, [pull], True, "example/flie")
        self.assertEqual(report["publications"][0]["state"], "OPEN_PR_AT_OBSERVED_HEAD")


class ClaimSchedulingTest(Fixture):
    def schedule(self, ex, rows_by_session):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        active = {remote.REQUEST_PREFIX + session:
                  [("", f"{remote.REQUEST_DIR}/{body['requestId']}.json", json.dumps(body).encode())
                   for body in bodies] for session, bodies in rows_by_session}
        visits = [("a" * 40, branch) for branch in active]
        rows = [row for group in active.values() for row in group]
        pending = {path.rsplit("/", 1)[1][:-5] for _, path, _ in rows}
        order, promotions, bypassed = cli.prioritize_independent_claims(ex, visits, active, pending, rows)
        return [branch[len(remote.REQUEST_PREFIX):] for _, branch in order], promotions, bypassed

    def test_disjoint_explicit_claim_overtakes_review_submission_and_completion(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        qid, candidate = self.define(ex, [2], SESSION_B)
        submit = self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1))])})
        complete = self.request("claims.complete", {"packageId": package["packageId"], "fence": fence})
        claim = self.request("claims.claim", {"packageId": candidate["packageId"], "role": "REVIEWER",
                                               "queueRequestId": qid}, SESSION_B)
        self.assertEqual(self.schedule(ex, [(SESSION_A, [submit, complete]), (SESSION_B, [claim])]),
                         ([SESSION_B, SESSION_A], 1, 1))
        self.assertEqual(self.send(ex, claim)["status"], "OK")
        self.assertEqual(self.send(ex, submit)["status"], "OK")
        self.assertEqual(self.send(ex, complete)["status"], "OK")

    def test_overlap_pending_dependency_and_unknown_work_keep_original_order(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        qid, overlapping = self.define(ex, [1], SESSION_B)
        submit = self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1))])})
        claim = self.request("claims.claim", {"packageId": overlapping["packageId"], "role": "REVIEWER",
                                               "queueRequestId": qid}, SESSION_B)
        self.assertEqual(self.schedule(ex, [(SESSION_A, [submit]), (SESSION_B, [claim])]),
                         ([SESSION_A, SESSION_B], 0, 0))
        _, disjoint = self.define(ex, [2], SESSION_B)
        pending = self.request("packages.define", {"propositionIds": [pid(2)]}, SESSION_B)
        dependent = self.request("claims.claim", {"packageId": disjoint["packageId"], "role": "REVIEWER",
                                                  "queueRequestId": pending["requestId"]}, SESSION_B)
        self.assertEqual(self.schedule(ex, [(SESSION_A, [submit]), (SESSION_B, [pending, dependent])]),
                         ([SESSION_A, SESSION_B], 0, 0))
        other = self.request("claims.release", {"packageId": package["packageId"], "fence": fence})
        self.assertEqual(self.schedule(ex, [(SESSION_A, [submit, other]), (SESSION_B, [claim])]),
                         ([SESSION_A, SESSION_B], 0, 0))

    def test_disjoint_renewal_is_promoted_but_near_expiry_submission_is_not(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], ttl=60)
        other, other_fence = self.claim(ex, [2], session=SESSION_B)
        submit = self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1))])})
        renew = self.request("claims.renew", {"packageId": other["packageId"], "fence": other_fence}, SESSION_B)
        work = [(SESSION_A, [submit]), (SESSION_B, [renew])]
        self.assertEqual(self.schedule(ex, work), ([SESSION_B, SESSION_A], 1, 1))
        self.clock.advance(35)
        self.assertEqual(self.schedule(ex, work), ([SESSION_A, SESSION_B], 0, 0))

    def test_scheduling_read_failure_falls_back_to_original_order(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        qid, candidate = self.define(ex, [2], SESSION_B)
        submit = self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1))])})
        claim = self.request("claims.claim", {"packageId": candidate["packageId"], "role": "REVIEWER",
                                               "queueRequestId": qid}, SESSION_B)
        with mock.patch.object(ex, "ledger_factory", side_effect=claims.LedgerError("transport unavailable")):
            self.assertEqual(self.schedule(ex, [(SESSION_A, [submit]), (SESSION_B, [claim])]),
                             ([SESSION_A, SESSION_B], 0, 0))


class LeaseOnlySchedulingTest(Fixture):
    def cli(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        return cli

    def push(self, body, branch, create=False):
        if create:
            git(self.seed, "checkout", "-b", branch, "main")
        write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "request")
        git(self.seed, "push", "origin", branch)


    def test_issue_lane_routes_and_sweeps_without_legal_ledger_or_corpus(self):
        cli = self.cli()
        ex = self.runner()
        branch = remote.REQUEST_PREFIX + SESSION_A
        issue_request = self.request("issues.status", {"issue": 123})
        legal_request = self.request("claims.expire", {})
        self.push(issue_request, branch, create=True)
        self.push(legal_request, branch)
        output = self.base / "issue-route-output"
        issue_raw = json.dumps(issue_request).encode()
        with mock.patch.dict(os.environ, {"FACTORY_DEDICATED_ISSUE_LANE": ""}):
            self.assertEqual(remote.lane_of(issue_raw), "serialized")
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(ex, "ledger_factory", side_effect=AssertionError("legal ledger touched")), \
                mock.patch.object(ex, "snapshot", side_effect=AssertionError("corpus loaded")), \
                mock.patch.dict(os.environ, {"FACTORY_DEDICATED_ISSUE_LANE": "true", "GITHUB_OUTPUT": str(output)}):
            self.assertEqual(remote.lane_of(issue_raw), "issue")
            self.assertEqual(remote.lane_of(json.dumps(legal_request).encode()), "serialized")
            self.assertEqual(cli.main(["pending", "--branch", branch]), 0)
            self.assertEqual(output.read_text(), "pending=2\nread_only=0\nserialized=1\npublication=0\nissue=1\n")
            self.assertEqual(cli.main(["--lane", "issue", "sweep", "--adaptive"]), 0)
            self.assertIsNotNone(ex.store.read(remote.response_path(issue_request["requestId"])))
            response = json.loads(ex.store.read(remote.response_path(issue_request["requestId"])))
            self.assertEqual(response["status"], "OK")
            self.assertIsNone(ex.store.read(remote.response_path(legal_request["requestId"])))

    def test_remote_issue_correction_persists_exact_new_head_across_fresh_workers(self):
        # Exercise the actual request parser, remote executor, dedicated issue
        # operation and Git-backed ledger/response store, not just transition().
        from legalfactory import issueclaims, issueclosure
        old, new = "a" * 40, "b" * 40
        pr = {"number": 99, "state": "open", "head": {
            "ref": "legal-factory/fix/issue-12-1", "repo": {"full_name": "example/flie"}, "sha": old},
            "base": {"ref": "main", "repo": {"full_name": "example/flie"}}, "body": "Refs #12"}

        def get(path, query=None):
            if path == "issues/12":
                return {"number": 12, "state": "open"}
            if path == "pulls/99":
                return copy.deepcopy(pr)
            if path == "pulls/99/commits":
                return [{"commit": {"message": "Improve verified regression"}}]
            if path == f"compare/{old}...{new}":
                return {"status": "ahead", "behind_by": 0, "merge_base_commit": {"sha": old}}
            self.fail(path)

        real_ledger = issueclaims.IssueLedger
        def ledger_factory(backend, now, base):
            return real_ledger(backend, now, get, "example/flie", base)

        with mock.patch.object(issueclaims, "IssueLedger", side_effect=ledger_factory), \
                mock.patch.object(remote.issueadmission, "after_submit") as admission:
            claim = self.ok(self.runner(), "issues.claim", {"issue": 12, "ttl": 60})
            self.assertTrue(claim["result"]["leaseUsable"])
            initial = {"issue": 12, "fence": 1, "pullRequest": 99,
                       "headSha": old, "resolution": "PARTIAL"}
            first = self.ok(self.runner(), "issues.submit", initial)
            self.clock.advance(61)
            pr["head"]["sha"] = new
            correction = dict(initial, headSha=new, previousHeadSha=old)
            second = self.ok(self.runner(), "issues.submit", correction)
            current = self.ok(self.runner(), "issues.status", {"issue": 12})
            self.assertEqual(second["result"]["claim"], current["result"]["claim"])
            self.assertEqual(current["result"]["claim"]["headSha"], new)
            self.assertEqual(current["result"]["claim"]["previousHeadSha"], old)
            self.assertEqual(current["result"]["github"]["closureStatus"], "AWAITING_MERGE")
            self.assertFalse(current["result"]["leaseUsable"])
            # A distinct request carrying the superseded previous head must
            # not overwrite the receipt or trigger admission a second time.
            stale = self.send(self.runner(), self.request("issues.submit", correction))
            self.assertEqual(stale["status"], "CONFLICT")
            latest = self.ok(self.runner(), "issues.status", {"issue": 12})
            self.assertEqual(latest["result"]["claim"], second["result"]["claim"])
            self.assertEqual(admission.call_count, 2)
            accepted = admission.call_args.args[1]()
            self.assertEqual(list(issueclosure.submitted_rows(accepted)), [second["result"]["claim"]])
            self.assertEqual(accepted["issueReceipts"][first["requestId"]]["result"]["claim"]["headSha"], old)
            self.assertEqual(accepted["issueReceipts"][second["requestId"]]["result"]["claim"]["headSha"], new)

    def test_dedicated_issue_lane_classification_is_exact_and_legacy_safe(self):
        for flag, lane in (("true", "issue"), ("", "serialized")):
            with mock.patch.dict(os.environ, {"FACTORY_DEDICATED_ISSUE_LANE": flag}):
                for operation in remote.ISSUE_OPERATIONS:
                    self.assertEqual(remote.lane_of(json.dumps({"operation": operation}).encode()), lane)
                self.assertEqual(remote.lane_of(b'{"operation":"defects.report"}'), "serialized")
                self.assertEqual(remote.lane_of(b'{"operation":"claims.claim"}'), "serialized")
                self.assertEqual(remote.lane_of(b'{"operation":"publish.prepare"}'), "publication")
                self.assertEqual(remote.lane_of(b'{"operation":"issues.notAnOperation"}'), "read-only")

    def test_renewal_uses_sparse_worker_and_does_not_load_corpus(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        branch = remote.REQUEST_PREFIX + SESSION_A
        renew = self.request("claims.renew", {"packageId": package["packageId"], "fence": fence})
        self.push(renew, branch, create=True)
        cli = self.cli()
        output = self.base / "output"
        git(ex.root, "sparse-checkout", "set", "scripts")
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(ex, "snapshot", side_effect=AssertionError("corpus not available")), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["--lane", "serialized", "pending", "--any",
                                       "--lease-candidate", "--first", branch]), 0)
            self.assertEqual(output.read_text(), "pending=1\nlease_candidate=1\n")
            output.write_text("")
            self.assertEqual(cli.main(["--lane", "serialized", "sweep", "--lease-only"]), 0)
            self.assertEqual(output.read_text(), "full_setup_required=0\n")
        response = json.loads(ex.store.read(remote.response_path(renew["requestId"])))
        self.assertEqual(response["status"], "OK")

    def test_metadata_defect_intake_uses_sparse_writer_and_preserves_legacy_fallback(self):
        ex = self.runner()
        branch = remote.REQUEST_PREFIX + SESSION_A
        prior = self.request("claims.expire", {})
        self.push(prior, branch, create=True)
        cli = self.cli()
        output = self.base / "output"
        git(ex.root, "sparse-checkout", "set", "scripts")
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(ex, "snapshot", side_effect=AssertionError("corpus not available")), \
                mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true", "FACTORY_ISSUE_TOKEN": "",
                                             "GITHUB_OUTPUT": str(output)}), \
                mock.patch.object(remote.defect_intake, "GitHub"), \
                mock.patch.object(remote.defect_intake, "intake", return_value={"outcome": "CREATED"}) as intake:
            sweep = ["--lane", "serialized", "sweep", "--lease-only"]
            pending = ["--lane", "serialized", "pending", "--any", "--lease-candidate", "--first", branch]
            self.assertEqual(cli.main(sweep), 0)
            self.assertEqual(json.loads(ex.store.read(remote.response_path(prior["requestId"])))["status"], "OK")
            report = self.request("defects.report", {
                "component": "workflow", "defectKey": "synthetic-setup-overhead",
                "title": "Synthetic setup overhead", "expected": "Sparse worker", "actual": "Full setup",
                "reproduction": "Inspect isolated worker", "impact": "Delayed response",
                "evidenceRequestIds": [prior["requestId"]]})
            self.push(report, branch)
            raw = json.dumps(report).encode()
            self.assertEqual(remote.lane_of(raw), "serialized")
            self.assertFalse(cli.lease_only_request(raw))
            output.write_text("")
            with mock.patch.object(cli, "legacy_setup_gate", return_value=False):
                self.assertEqual(cli.main(pending), 0)
            self.assertEqual(output.read_text(), "pending=1\nlease_candidate=0\n")
            output.write_text("")
            self.assertEqual(cli.main(sweep), 0)
            self.assertEqual(output.read_text(), "full_setup_required=1\n")
            self.assertFalse(ex.store.exists(remote.response_path(report["requestId"])))
            intake.assert_not_called()
            # New definitions expose the already-authorized issue token in
            # both preflight and the serialized sparse step, not a new lane.
            with mock.patch.dict(os.environ, {"FACTORY_ISSUE_TOKEN": "synthetic"}):
                self.assertTrue(cli.lease_only_request(raw))
                output.write_text("")
                self.assertEqual(cli.main(pending), 0)
                self.assertEqual(output.read_text(), "pending=1\nlease_candidate=1\n")
                output.write_text("")
                self.assertEqual(cli.main(sweep), 0)
                self.assertEqual(output.read_text(), "full_setup_required=0\n")
                receipt = json.loads(ex.store.read(remote.response_path(report["requestId"])))
                self.assertEqual(receipt["status"], "OK", receipt["errors"])
                intake.assert_called_once()
                self.assertEqual(intake.call_args.args[2][0]["status"], "OK")
                # Mixed work still falls back before executing any request.
                another = self.request("defects.report", report["parameters"])
                self.push(another, branch)
                heavy = self.request("claims.claim", {}, SESSION_B)
                self.push(heavy, remote.REQUEST_PREFIX + SESSION_B, create=True)
                output.write_text("")
                self.assertEqual(cli.main(sweep), 0)
                self.assertEqual(output.read_text(), "full_setup_required=1\n")
                self.assertFalse(ex.store.exists(remote.response_path(another["requestId"])))
                self.assertFalse(ex.store.exists(remote.response_path(heavy["requestId"])))
                intake.assert_called_once()
            with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "false", "FACTORY_ISSUE_TOKEN": "synthetic"}):
                self.assertFalse(cli.lease_only_request(raw))

    def test_legacy_setup_gate_recognizes_exact_historical_workflow(self):
        cli = self.cli()
        env = {"GITHUB_EVENT_NAME": "push", "GITHUB_WORKFLOW": "Legal factory requests",
               "GITHUB_WORKFLOW_SHA": "a" * 40}
        with mock.patch.dict(os.environ, env), mock.patch.object(cli, "git",
                return_value="26be47c5f2a48148e445197ee38f6a0d54cf220c\n") as lookup:
            self.assertTrue(cli.legacy_setup_gate())
            lookup.assert_called_once_with("rev-parse", "--verify",
                                           "a" * 40 + ":.github/workflows/legal-factory-requests.yml", check=False)
        with mock.patch.dict(os.environ, env), mock.patch.object(cli, "git",
                return_value="e2555210ce831c0c16e072c88ee4c0fb2a0159a2\n"):
            self.assertFalse(cli.legacy_setup_gate())
        with mock.patch.dict(os.environ, {**env, "GITHUB_EVENT_NAME": "schedule"}), \
                mock.patch.object(cli, "git") as lookup:
            self.assertFalse(cli.legacy_setup_gate())
            lookup.assert_not_called()

    def test_legacy_heavy_preflight_forces_safe_probe_and_keeps_request_unanswered(self):
        ex = self.runner()
        qid, candidate = self.define(ex, [1])
        branch = remote.REQUEST_PREFIX + SESSION_A
        request = self.request("claims.claim", {"packageId": candidate["packageId"],
                               "role": "REVIEWER", "queueRequestId": qid})
        self.push(request, branch, create=True)
        cli = self.cli()
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            argv = ["--lane", "serialized", "pending", "--any", "--lease-candidate", "--first", branch]
            with mock.patch.object(cli, "legacy_setup_gate", return_value=False):
                self.assertEqual(cli.main(argv), 0)
                self.assertEqual(output.read_text(), "pending=1\nlease_candidate=0\n")
            output.write_text("")
            with mock.patch.object(cli, "legacy_setup_gate", return_value=True):
                self.assertEqual(cli.main(argv), 0)
                self.assertEqual(output.read_text(), "pending=1\nlease_candidate=1\n")
            output.write_text("")
            with mock.patch.object(ex, "snapshot", side_effect=AssertionError("heavy request admitted sparsely")):
                self.assertEqual(cli.main(["--lane", "serialized", "sweep", "--lease-only"]), 0)
            self.assertEqual(output.read_text(), "full_setup_required=1\n")
        self.assertFalse(ex.store.exists(remote.response_path(request["requestId"])))

    def test_mixed_lease_preflight_bypasses_redundant_sparse_sweep(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        qid, candidate = self.define(ex, [2], SESSION_B)
        first = remote.REQUEST_PREFIX + SESSION_A
        self.push(self.request("claims.renew", {"packageId": package["packageId"], "fence": fence}),
                  first, create=True)
        heavy = self.request("claims.claim", {"packageId": candidate["packageId"],
                             "role": "REVIEWER", "queueRequestId": qid}, SESSION_B)
        self.push(heavy, remote.REQUEST_PREFIX + SESSION_B, create=True)
        cli = self.cli()
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            argv = ["--lane", "serialized", "pending", "--any", "--lease-candidate", "--first", first]
            with mock.patch.object(cli, "legacy_setup_gate", return_value=False):
                self.assertEqual(cli.main(argv), 0)
                self.assertEqual(output.read_text(), "pending=1\nlease_candidate=0\n")
            output.write_text("")
            with mock.patch.object(cli, "legacy_setup_gate", return_value=True):
                self.assertEqual(cli.main(argv), 0)
                self.assertEqual(output.read_text(), "pending=1\nlease_candidate=1\n")
        # A bounded lease prefix is not proof of sparse eligibility.
        renew = json.dumps({"operation": "claims.renew", "parameters": {}}).encode()
        full = json.dumps({"operation": "claims.claim", "parameters": {}}).encode()
        self.assertEqual(cli.lease_preflight_hint(iter([])), (False, False, 0))
        self.assertEqual(cli.lease_preflight_hint(iter([renew, full])), (True, False, 2))
        self.assertEqual(cli.lease_preflight_hint(iter([renew] * 8 + [full])), (True, True, 8))
        self.assertFalse(ex.store.exists(remote.response_path(heavy["requestId"])))

    def test_idle_core_recovery_reaps_without_corpus(self):
        ex = self.runner()
        _, expired_fence = self.claim(ex, [1], ttl=60)
        _, live_fence = self.claim(ex, [2], ttl=3600)
        self.clock.advance(61)
        cli = self.cli()
        output = self.base / "output"
        git(ex.root, "sparse-checkout", "set", "scripts")
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(ex, "snapshot", side_effect=AssertionError("corpus not available")), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["--lane", "core", "sweep", "--adaptive", "--lease-only"]), 0)
            self.assertEqual(output.read_text(), "full_setup_required=0\n")
        by_fence = {claim["fence"]: claim for claim in ex.ledger_factory().load()["claims"]}
        self.assertEqual(by_fence[expired_fence]["state"], "QUEUED")
        self.assertEqual(by_fence[live_fence]["state"], "CLAIMED")

    def test_core_recovery_falls_back_for_read_work(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        branch = remote.REQUEST_PREFIX + SESSION_A
        renew = self.request("claims.renew", {"packageId": package["packageId"], "fence": fence})
        read = self.request("metrics.report", {})
        self.push(renew, branch, create=True)
        self.push(read, branch)
        cli = self.cli()
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch") as process, \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["--lane", "core", "sweep", "--lease-only"]), 0)
            self.assertEqual(output.read_text(), "full_setup_required=1\n")
            process.assert_not_called()
        for body in (renew, read):
            self.assertFalse(ex.store.exists(remote.response_path(body["requestId"])))

    def test_split_recovery_renews_lease_while_read_executor_is_blocked(self):
        from concurrent.futures import ThreadPoolExecutor

        writer = self.runner()
        package, fence = self.claim(writer, [1])
        reader = self.runner()
        branch = remote.REQUEST_PREFIX + SESSION_A
        renew = self.request("claims.renew", {"packageId": package["packageId"], "fence": fence})
        read = self.request("validate.digests", {"propositionIds": [pid(1)]})
        self.push(renew, branch, create=True)
        self.push(read, branch)
        writer_cli, reader_cli = self.cli(), self.cli()
        entered, release = threading.Event(), threading.Event()
        original_process = reader.process

        def blocked_read(*args, **kwargs):
            entered.set()
            if not release.wait(20):
                raise AssertionError("independent read held up the claim writer")
            return original_process(*args, **kwargs)

        with mock.patch.object(reader_cli, "ROOT", reader.root), \
                mock.patch.object(reader_cli, "executor", return_value=reader), \
                mock.patch.object(reader, "process", side_effect=blocked_read), \
                mock.patch.object(reader_cli, "step_summary"), \
                mock.patch.object(writer_cli, "ROOT", writer.root), \
                mock.patch.object(writer_cli, "executor", return_value=writer), \
                mock.patch.object(writer_cli, "step_summary"), \
                mock.patch.object(writer, "snapshot", side_effect=AssertionError("unnecessary corpus load")), \
                ThreadPoolExecutor(max_workers=1) as pool:
            future = pool.submit(reader_cli.main, ["--lane", "read-only", "sweep"])
            try:
                self.assertTrue(entered.wait(20), "read never entered execution")
                self.assertEqual(writer_cli.main(["--lane", "serialized", "sweep", "--lease-only"]), 0)
                response = json.loads(writer.store.read(remote.response_path(renew["requestId"])))
                self.assertEqual(response["status"], "OK")
                self.assertFalse(writer.store.exists(remote.response_path(read["requestId"])))
                self.assertFalse(future.done())
            finally:
                release.set()
            self.assertEqual(future.result(timeout=20), 0)
        writer.store.refresh()
        self.assertEqual(json.loads(writer.store.read(remote.response_path(read["requestId"])))["status"], "OK")
        self.assertEqual(json.loads(writer.store.read(remote.response_path(renew["requestId"])))["status"], "OK")

    def test_core_recovery_ignores_publication_only_work(self):
        ex = self.runner()
        publication = self.request("publish.prepare", {})
        self.push(publication, remote.REQUEST_PREFIX + SESSION_A, create=True)
        cli = self.cli()
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch") as process, \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["--lane", "core", "sweep", "--lease-only"]), 0)
            self.assertEqual(output.read_text(), "full_setup_required=0\n")
            process.assert_not_called()
        self.assertFalse(ex.store.exists(remote.response_path(publication["requestId"])))

    def test_heavy_work_falls_back_before_sparse_execution(self):
        ex = self.runner()
        _, expired_fence = self.claim(ex, [1], ttl=60)
        _, live_fence = self.claim(ex, [2], ttl=3600)
        self.clock.advance(61)
        branch = remote.REQUEST_PREFIX + SESSION_A
        heavy = self.request("claims.claim", {})
        self.push(heavy, branch, create=True)
        cli = self.cli()
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch") as process, \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["--lane", "serialized", "sweep", "--lease-only"]), 0)
            process.assert_not_called()
            self.assertEqual(output.read_text(), "full_setup_required=1\n")
        self.assertFalse(ex.store.exists(remote.response_path(heavy["requestId"])))
        by_fence = {claim["fence"]: claim for claim in ex.ledger_factory().load()["claims"]}
        self.assertEqual(by_fence[expired_fence]["state"], "QUEUED")
        self.assertIsNone(by_fence[expired_fence]["expiresAt"])
        self.assertEqual(by_fence[live_fence]["state"], "CLAIMED")

    def test_sparse_expiry_survives_failed_request_inventory(self):
        ex = self.runner()
        _, fence = self.claim(ex, [1], ttl=60)
        self.clock.advance(61)
        cli = self.cli()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "request_heads", side_effect=RuntimeError("remote unavailable")), \
                mock.patch.object(ex, "snapshot", side_effect=AssertionError("corpus not available")):
            with self.assertRaisesRegex(RuntimeError, "remote unavailable"):
                cli.main(["--lane", "serialized", "sweep", "--lease-only"])
        by_fence = {claim["fence"]: claim for claim in ex.ledger_factory().load()["claims"]}
        self.assertEqual(by_fence[fence]["state"], "QUEUED")
        self.assertIsNone(by_fence[fence]["expiresAt"])

    def test_heavy_arrival_on_later_pass_falls_back_without_repeating_lease(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        branch = remote.REQUEST_PREFIX + SESSION_A
        renew = self.request("claims.renew", {"packageId": package["packageId"], "fence": fence})
        heavy = self.request("claims.claim", {})
        self.push(renew, branch, create=True)
        cli = self.cli()
        output = self.base / "output"
        process = cli.process_branch
        visits = []
        def arriving(*args, **kwargs):
            count = process(*args, **kwargs)
            visits.append(args[2])
            self.push(heavy, branch)
            return count
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", side_effect=arriving), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["--lane", "serialized", "sweep", "--lease-only", "--drain-passes", "3"]), 0)
            self.assertEqual(output.read_text(), "full_setup_required=1\n")
        self.assertEqual(len(visits), 1)
        self.assertTrue(ex.store.exists(remote.response_path(renew["requestId"])))
        self.assertFalse(ex.store.exists(remote.response_path(heavy["requestId"])))


class AdaptiveSchedulingTest(Fixture):
    def cli(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        return cli

    def test_budget_is_bounded_and_idle_work_is_not_extended(self):
        cli = self.cli()
        self.assertEqual(cli.adaptive_drain_budget(0, None, 3), (3, 120))
        self.assertEqual(cli.adaptive_drain_budget(1, 9999, 3), (3, 120))
        self.assertEqual(cli.adaptive_drain_budget(3, 59, 3), (3, 120))
        self.assertEqual(cli.adaptive_drain_budget(2, 60, 3), (6, 180))
        self.assertEqual(cli.adaptive_drain_budget(4, None, 3), (6, 180))
        self.assertEqual(cli.adaptive_drain_budget(10000, 100000, 1), (6, 180))

    def test_backlog_counts_unique_ids_in_lane_and_reports_unknown_age(self):
        cli = self.cli()
        now = cli.timestamp("2026-12-12T09:05:00Z")
        a = self.request("claims.renew", {})
        b = self.request("claims.release", {})
        c = self.request("publish.prepare", {})
        def row(body, created):
            return created, f"{remote.REQUEST_DIR}/{body['requestId']}.json", json.dumps(body).encode()
        rows = [row(a, a["createdAt"]), row(a, a["createdAt"]), row(b, "2099-01-01T00:00:00Z"),
                row(c, c["createdAt"])]
        self.assertEqual(cli.scheduling_backlog(rows, "serialized", now), (2, 300, 1))
        self.assertEqual(cli.scheduling_backlog(rows, "publication", now), (1, 300, 0))

    def test_publication_capacity_respects_cohort_cpu_and_configuration(self):
        cli = self.cli()
        self.assertEqual(cli.publication_capacity(4, 20, 2), 1)
        self.assertEqual(cli.publication_capacity(4, 20, 4), 3)
        self.assertEqual(cli.publication_capacity(4, 20, 8), 4)
        self.assertEqual(cli.publication_capacity(4, 2, 8), 2)
        self.assertEqual(cli.publication_capacity(1, 20, 8), 1)

    def test_adaptive_no_progress_does_not_poll_or_repeat_requests(self):
        cli = self.cli()
        ex = self.runner()
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        for _ in range(4):
            body = self.request("claims.renew", {})
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "requests")
        git(self.seed, "push", "origin", branch)
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch") as process, \
                mock.patch.object(cli, "request_heads", wraps=cli.request_heads) as scans, \
                mock.patch.object(cli, "step_summary") as summary:
            self.assertEqual(cli.main(["--lane", "serialized", "sweep", "--adaptive", "--drain-passes", "3"]), 0)
            self.assertEqual(process.call_count, 1)
            self.assertEqual(scans.call_count, 1)
            self.assertEqual(summary.call_args.args[1]["backlogAdmission"][0]["passLimit"], 6)
            self.assertEqual(summary.call_args.args[1]["responsesWritten"], 0)


class WorkloadAdmissionTest(unittest.TestCase):
    def workload(self, weight, seconds):
        return scheduling.Workload("publish.prepare", weight, 0, "publication", weight, seconds)

    def test_capacity_fairness_and_priority_simulation(self):
        jobs = [self.workload(3, 100)] + [self.workload(1, 1)] * 8
        admission = scheduling.Admission(jobs, 4)
        self.assertEqual(admission.pick(2), 1)
        self.assertEqual(admission.pick(2), 2)
        # Starvation prevention: reserve capacity rather than bypass again.
        self.assertIsNone(admission.pick(2))
        self.assertEqual(admission.pick(0), 0)
        self.assertEqual(admission.pick(3), 3)
        self.assertEqual(admission.bypasses[0], scheduling.MAX_BYPASSES)
        priority = scheduling.Admission(jobs, 4, preferred=0)
        self.assertIsNone(priority.pick(2))
        self.assertEqual(priority.pick(0), 0)
        ordered = scheduling.Admission(jobs, 4, reorder=False)
        self.assertEqual(ordered.pick(0), 0)

    def test_duration_history_changes_admission_without_changing_weights(self):
        jobs = [self.workload(3, 100), self.workload(1, 1)]
        history = {}
        admission = scheduling.Admission(jobs, 4, history=history)
        admission.observe(0, 0.1)
        self.assertEqual(admission.pick(0), 0)
        self.assertEqual(admission.weight(0), 3)
        admission.observe(0, 4.1)
        self.assertAlmostEqual(history[jobs[0].key], 1.1)

    def test_classification_and_dependency_barriers(self):
        def row(op, params=None, rid=None):
            return ("", "factory-requests/" + (rid or str(uuid.uuid4())) + ".json",
                    json.dumps({"operation": op, "parameters": params or {}}).encode())
        def deps(raw):
            return set(json.loads(raw).get("parameters", {}).get("submissionRequestIds", []))
        heavy = row("validate.proposition")
        cheap = row("validate.digests")
        self.assertEqual(scheduling.prioritize_pinned_reads([heavy, cheap], deps), [cheap, heavy])
        mutation = row("source.acquire")
        self.assertEqual(scheduling.prioritize_pinned_reads([heavy, mutation, cheap], deps),
                         [heavy, mutation, cheap])
        dependent = row("validate.digests", {"submissionRequestIds": ["pending"]})
        self.assertEqual(scheduling.prioritize_pinned_reads([heavy, dependent], deps), [heavy, dependent])
        duplicate = ("", heavy[1], cheap[2])
        self.assertEqual(scheduling.prioritize_pinned_reads([heavy, duplicate], deps), [heavy, duplicate])
        publish = row("publish.prepare", {"submissionRequestIds": list(map(str, range(10)))})
        estimate = scheduling.classify([publish], deps)
        self.assertEqual((estimate.weight, estimate.dependencies, estimate.contention), (3, 10, "publication"))
        self.assertEqual(scheduling.classify([row("unrecognized")], deps).contention, "unknown")

    def test_bounded_pool_reports_all_completions(self):
        workloads = [self.workload(3, 100), self.workload(1, 1), self.workload(3, 100)]
        collected = []
        report = scheduling.run_publications(list(range(3)), workloads, 2, lambda i: i,
                                             collected.append, reorder=True)
        self.assertEqual(sorted(collected), [0, 1, 2])
        self.assertEqual(report["completedJobs"], 3)
        self.assertLessEqual(report["peakWorkers"], 2)
        self.assertLessEqual(report["peakCostWeight"], 4)
        self.assertGreaterEqual(report["maxQueueSeconds"], report["meanQueueSeconds"])

    def test_deterministic_mixed_cost_simulation(self):
        # Same arrival snapshot and simulated service times, capacity 4.
        jobs = [self.workload(3, 20)] + [self.workload(1, 1)] * 6
        def simulate(reorder):
            admission = scheduling.Admission(jobs, 4, reorder=reorder)
            now = 0
            active = []
            starts = {}
            while admission.pending or active:
                while len(active) < 2:
                    i = admission.pick(sum(admission.weight(j) for _, j in active))
                    if i is None:
                        break
                    starts[i] = now
                    active.append((now + jobs[i].seconds, i))
                now = min(end for end, _ in active)
                active = [(end, i) for end, i in active if end > now]
            return starts, now
        fifo, _ = simulate(False)
        adaptive, total = simulate(True)
        self.assertLess(sum(adaptive[i] for i in range(1, 7)), sum(fifo[i] for i in range(1, 7)))
        self.assertLessEqual(adaptive[0], 2)
        self.assertGreaterEqual(total, 20)


class WarmSweepTest(Fixture):
    def test_dependency_order_parses_once_and_preserves_duplicate_and_cycle_order(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        def row(rid, deps):
            return ("", f"{remote.REQUEST_DIR}/{rid}.json",
                    json.dumps({"parameters": {"submissionRequestIds": deps}}).encode())
        a, b, c, d, e = ["fr-" + str(uuid.uuid4()) for _ in range(5)]
        rows = [row(a, [b]), row(c, []), row(b, []), row(b, [c]), row(d, [e]), row(e, [d])]
        with mock.patch.object(cli, "request_dependencies", wraps=cli.request_dependencies) as parse:
            ordered, cycles = cli.dependency_order(rows)
        self.assertEqual(parse.call_count, len(rows))
        self.assertEqual(ordered, [rows[1], rows[2], rows[0], rows[3], rows[4], rows[5]])
        self.assertEqual(cycles, {d, e})

    def test_read_only_branch_drain_answers_arrival_and_reuses_executor(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        first = self.request("packages.define", {"propositionIds": [pid(1)]})
        later = self.request("bundle.review", {"propositionIds": [pid(2)]})
        def push(body):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)
        push(first)
        ex = self.runner()
        process = cli.process_branch
        visits = []
        def arriving(*args, **kwargs):
            count = process(*args, **kwargs)
            visits.append(args[2])
            if len(visits) == 1:
                push(later)
            return count
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex) as factory, \
                mock.patch.object(cli, "process_branch", side_effect=arriving):
            self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch, "--drain-passes", "3"]), 0)
            self.assertEqual(factory.call_count, 1)
        self.assertEqual(len(visits), 2)
        for body in (first, later):
            self.assertTrue(ex.store.exists(remote.response_path(body["requestId"])))

    def test_read_only_drain_revisits_unchanged_tip_after_durable_dependency(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        dependency = self.request("claims.expire", {})
        # A deliberately invalid read must still wait for its explicit dependency,
        # then be refused by the normal request handler, not by the scheduler.
        read = self.request("validate.digests", {"propositionIds": [pid(1)],
                                                "queueRequestId": dependency["requestId"]})
        for body in (dependency, read):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "dependent read")
        git(self.seed, "push", "origin", branch)
        ex, other = self.runner(), self.runner()
        original = cli.process_branch
        visits = []
        def arriving(*args, **kwargs):
            count = original(*args, **kwargs)
            visits.append(args[2])
            if len(visits) == 1:
                self.assertEqual(count, 0)
                self.send(other, dependency)
            return count
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", side_effect=arriving), \
                mock.patch.object(cli, "step_summary") as summary:
            self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch, "--drain-passes", "3"]), 0)
            report = summary.call_args.args[1]
            self.assertEqual(report["dependencyReadinessRechecks"], 1)
            self.assertEqual(report["dependencyReadyContinuations"], 1)
            self.assertEqual(report["responsesWritten"], 1)
        self.assertEqual(len(visits), 2)
        self.assertEqual(visits[0], visits[1])
        self.assertEqual(json.loads(ex.store.read(remote.response_path(read["requestId"])))["status"], "INVALID")

    def test_read_only_drain_does_not_poll_unready_dependency(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        dependency = self.request("claims.expire", {})
        read = self.request("validate.digests", {"propositionIds": [pid(1)],
                                                "queueRequestId": dependency["requestId"]})
        for body in (dependency, read):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "dependent read")
        git(self.seed, "push", "origin", branch)
        ex = self.runner()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", wraps=cli.process_branch) as visits, \
                mock.patch.object(cli, "step_summary") as summary:
            self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch, "--drain-passes", "3"]), 0)
            self.assertEqual(visits.call_count, 1)
            self.assertEqual(summary.call_args.args[1]["dependencyReadinessRechecks"], 1)
            self.assertEqual(summary.call_args.args[1]["dependencyReadyContinuations"], 0)
        self.assertFalse(ex.store.exists(remote.response_path(read["requestId"])))

    def test_pinned_or_state_changing_worker_cannot_drain_new_tips(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        for lane, extra in (("read-only", ["--commit", "a" * 40]), ("serialized", [])):
            with self.assertRaisesRegex(SystemExit, "requires read-only lane and no pinned commit"):
                cli.main(["--lane", lane, "process", "--branch", branch, "--drain-passes", "3", *extra])

    def test_expired_leases_reaped_even_if_request_enumeration_fails(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        ex = self.runner()
        _, expired_fence = self.claim(ex, [1], ttl=60)
        _, live_fence = self.claim(ex, [2], ttl=3600)
        self.clock.advance(61)
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "request_heads", side_effect=RuntimeError("remote unavailable")):
            with self.assertRaisesRegex(RuntimeError, "remote unavailable"):
                cli.main(["--lane", "serialized", "sweep"])
        ledger = ex.ledger_factory().load()
        by_fence = {claim["fence"]: claim for claim in ledger["claims"]}
        self.assertEqual(by_fence[expired_fence]["state"], "QUEUED")
        self.assertEqual(by_fence[live_fence]["state"], "CLAIMED")
        self.assertIsNone(by_fence[expired_fence]["expiresAt"])

    def test_read_only_and_publication_sweeps_do_not_reap_claims(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        ex = self.runner()
        self.claim(ex, [1], ttl=60)
        self.clock.advance(61)
        before = ex.ledger_factory().load()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex):
            for lane in ("read-only", "publication"):
                self.assertEqual(cli.main(["--lane", lane, "sweep"]), 0)
        self.assertEqual(ex.ledger_factory().load(), before)

    def test_failed_or_truncated_request_blob_is_not_invalid_payload(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        body = self.request("claims.status", {})
        raw = json.dumps(body).encode()
        entries = [(f"{remote.REQUEST_DIR}/{body['requestId']}.json", "a" * 40)]
        error = subprocess.CalledProcessError(1, ["git", "cat-file"], stderr=b"transport failed")
        with mock.patch.object(cli, "git", return_value=str(len(raw))), \
                mock.patch.object(cli.subprocess, "run", side_effect=error):
            with self.assertRaises(subprocess.CalledProcessError):
                cli.requests_at("HEAD", entries=entries)
        with mock.patch.object(cli, "git", return_value=str(len(raw))), \
                mock.patch.object(cli.subprocess, "run", return_value=mock.Mock(stdout=raw[:-1])):
            with self.assertRaisesRegex(claims.LedgerError, "length mismatch"):
                cli.requests_at("HEAD", entries=entries)
        with mock.patch.object(cli, "git", return_value=str(len(raw))), \
                mock.patch.object(cli.subprocess, "run", return_value=mock.Mock(stdout=raw)) as read:
            self.assertEqual(cli.requests_at("HEAD", entries=entries)[0][2], raw)
            self.assertTrue(read.call_args.kwargs["check"])

    def test_exact_routing_batches_metadata_but_skips_answered_and_oversized_payloads(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        raw = b'{"createdAt":"2026-12-19T09:00:00Z"}'

        def blob(data):
            return subprocess.run(["git", "hash-object", "-w", "--stdin"], input=data,
                                  cwd=self.seed, capture_output=True, check=True).stdout.decode().strip()

        small, large, answered_blob = blob(raw), blob(b"z" * 100), blob(b"already answered")
        answered = f"fr-{uuid.uuid4()}"
        entries = [(f"{remote.REQUEST_DIR}/{answered}.json", answered_blob),
                   (f"{remote.REQUEST_DIR}/fr-{uuid.uuid4()}.json", small)]
        entries.extend((f"{remote.REQUEST_DIR}/fr-{uuid.uuid4()}.json", large) for _ in range(64))
        with mock.patch.object(cli, "ROOT", self.seed), mock.patch.object(remote, "MAX_REQUEST_BYTES", 64), \
                mock.patch.object(cli.subprocess, "run", wraps=subprocess.run) as calls:
            rows = list(cli.request_rows("HEAD", {answered}, entries, batch_sizes=True))
        self.assertEqual(len(rows), 65)
        self.assertEqual(rows[0][2], raw)
        self.assertTrue(all(row[2] == b"x" * 65 for row in rows[1:]))
        self.assertEqual([row[1] for row in rows], [path for path, _ in entries[1:]])
        metadata = [call for call in calls.call_args_list if "--batch-check=" in " ".join(call.args[0])]
        self.assertEqual([len(call.kwargs["input"].splitlines()) for call in metadata], [64, 1])
        self.assertNotIn(answered_blob.encode(), b"".join(call.kwargs["input"] for call in metadata))
        reads = [call for call in calls.call_args_list if call.args[0][:3] == ["git", "cat-file", "blob"]]
        self.assertEqual([call.args[0][3] for call in reads], [small])

    def test_batched_metadata_refuses_missing_reordered_truncated_or_nonblob_inventory(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        a, b = "a" * 40, "b" * 40
        entries = [("a", a), ("b", b)]
        for output in (b"", f"{a} blob 1\n{b} missing\n".encode(),
                       f"{b} blob 1\n{a} blob 2\n".encode(),
                       f"{a} blob 1\n{b} tree 2\n".encode(),
                       f"{a} blob 1\n{b} blob -1\n".encode()):
            with self.subTest(output=output), \
                    mock.patch.object(cli.subprocess, "run", return_value=mock.Mock(stdout=output)) as call:
                with self.assertRaisesRegex(claims.LedgerError, "request blob size inventory"):
                    next(cli.batched_request_sizes(entries))
                self.assertEqual(call.call_count, 1)
        with mock.patch.object(cli.subprocess, "run",
                               side_effect=subprocess.CalledProcessError(1, ["git", "cat-file"])):
            with self.assertRaises(subprocess.CalledProcessError):
                list(cli.batched_request_sizes(entries))
        with mock.patch.object(cli.subprocess, "run") as call:
            self.assertEqual(list(cli.batched_request_sizes([])), [])
            call.assert_not_called()

    def test_second_pass_answers_arrival_on_changed_branch_without_new_worker(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch)
        first = self.request("claims.claim", {})
        later = self.request("claims.claim", {})

        def push(body):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)

        push(first)
        ex = self.runner()
        process = cli.process_branch
        visits = []

        def arriving(*args, **kwargs):
            count = process(*args, **kwargs)
            visits.append(args[2])
            if len(visits) == 1:
                push(later)
            return count

        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", side_effect=arriving):
            self.assertEqual(cli.main(["--lane", "serialized", "sweep", "--drain-passes", "3"]), 0)
        self.assertEqual(len(visits), 2)
        self.assertNotEqual(visits[0], visits[1])
        for body in (first, later):
            response = json.loads(ex.store.read(remote.response_path(body["requestId"])))
            self.assertEqual(response["status"], "INVALID")

    def test_changed_main_stops_warm_pass(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch)
        first = self.request("claims.claim", {})
        write_json(self.seed / remote.REQUEST_DIR / f"{first['requestId']}.json", first)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "request")
        git(self.seed, "push", "origin", branch)
        ex = self.runner()
        process = cli.process_branch
        visits = []

        def arriving(*args, **kwargs):
            count = process(*args, **kwargs)
            visits.append(args[2])
            git(self.seed, "checkout", "main")
            git(self.seed, "commit", "--allow-empty", "-m", "new main")
            git(self.seed, "push", "origin", "main")
            return count

        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", side_effect=arriving), \
                mock.patch.object(cli, "request_heads", wraps=cli.request_heads) as scans:
            self.assertEqual(cli.main(["--lane", "serialized", "sweep", "--drain-passes", "3"]), 0)
            self.assertEqual(scans.call_count, 1)
        self.assertEqual(len(visits), 1)


class PendingLaneRoutingTest(Fixture):
    def test_isolated_shallow_router_matches_full_counts_without_writing(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        ex = self.runner()
        answered = self.request("claims.status", {})
        self.send(ex, answered)
        self.send(ex, self.request("claims.status", {}))
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        for body in (answered, self.request("claims.renew", {}), self.request("publish.prepare", {}),
                     self.request("validate.digests", {"propositionIds": [pid(1)]})):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
        git(self.seed, "push", "origin", branch)
        checkout = self.base / "router"
        git(self.base, "clone", "--quiet", "--depth=1", "--branch", "main", self.origin.as_uri(), str(checkout))
        output = self.base / "routing-output"
        args = ["pending", "--branch", branch]
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(args), 0)
        expected = output.read_text()
        output.unlink()
        with mock.patch.object(cli, "ROOT", checkout), mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(args + ["--shallow-route"]), 0)
            for extra in (["--any"], ["--capabilities"]):
                with self.assertRaisesRegex(SystemExit, "isolated router"):
                    cli.main(args + ["--shallow-route", *extra])
        self.assertEqual(output.read_text(), expected)
        self.assertEqual(expected, "pending=3\nread_only=1\nserialized=1\npublication=1\n")
        shallow = Store(checkout, "origin", remote.RESPONSE_BRANCH, shallow_read_only=True)
        self.assertEqual(len(shallow.names("responses")), 2)
        with self.assertRaisesRegex(claims.LedgerError, "cannot write"):
            shallow.write({"responses/new.json": b"{}"}, "must not write")
        self.assertEqual(git(checkout, "rev-parse", "--is-shallow-repository"), "true")
        self.assertEqual(len(ex.store.names("responses")), 2)

    def test_preflight_fetches_no_main_and_missing_ref_is_not_transport_failure(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        ex = self.runner()
        branch = remote.REQUEST_PREFIX + SESSION_A
        args = argparse.Namespace(remote="origin")
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "fetch_main") as main:
            self.assertEqual(cli.main(["pending", "--branch", branch]), 0)
            main.assert_not_called()
            self.assertIsNone(cli.fetch_request_tip(args, branch))
        failed = mock.Mock(returncode=1, stderr=b"transport unavailable")
        with mock.patch.object(cli.subprocess, "run", return_value=failed):
            with self.assertRaisesRegex(claims.LedgerError, "transport unavailable"):
                cli.fetch_request_tip(args, branch)

    def test_lightweight_route_pins_tip_and_later_heavy_request_remains_pending(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        light = self.request("claims.status", {})
        heavy = self.request("packages.define", {"propositionIds": [pid(1)]})
        def push(body):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)
        push(light)
        ex = self.runner()
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["pending", "--branch", branch, "--capabilities"]), 0)
            fields = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual(fields["read_only_needs_evidence"], "0")
            push(heavy)
            self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch,
                                       "--commit", fields["request_commit"]]), 0)
            self.assertTrue(ex.store.exists(remote.response_path(light["requestId"])))
            self.assertFalse(ex.store.exists(remote.response_path(heavy["requestId"])))
            output.write_text("")
            self.assertEqual(cli.main(["pending", "--branch", branch, "--capabilities"]), 0)
            fields = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual(fields["read_only_needs_evidence"], "1")
            self.assertEqual(fields["read_only"], "1")
            self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch]), 0)
            self.assertTrue(ex.store.exists(remote.response_path(heavy["requestId"])))

    def test_executor_report_lightweight_route_preserves_pinned_tip_and_mixed_setup(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        report = self.request("executor.report", {"hours": 1, "sampleLimit": 5})
        heavy = self.request("packages.define", {"propositionIds": [pid(1)]})
        def push(body):
            write_json(self.seed / remote.REQUEST_DIR / (body["requestId"] + ".json"), body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)
        push(report)
        ex = self.runner()
        output = self.base / "report-route-output"
        argv = ["pending", "--branch", branch, "--capabilities"]
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(argv), 0)
            light = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual(light["read_only"], "1")
            self.assertEqual(light["read_only_needs_evidence"], "0")
            self.assertEqual(light["read_only_source_only"], "0")
            push(heavy)
            output.write_text("")
            self.assertEqual(cli.main(argv), 0)
            mixed = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual(mixed["read_only"], "2")
            self.assertEqual(mixed["read_only_needs_evidence"], "1")
            self.assertEqual(mixed["read_only_source_only"], "0")
            self.assertNotEqual(light["request_commit"], mixed["request_commit"])
            payload = {"requestCount": 17, "pending": 2}
            with mock.patch.object(ex, "snapshot", side_effect=AssertionError("report loaded corpus")), \
                    mock.patch.object(ex.tools, "run", return_value={
                        "exitCode": 0, "stdout": json.dumps(payload), "stderr": "", "seconds": 0.0}) as run:
                self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch,
                                           "--commit", light["request_commit"]]), 0)
                run.assert_called_once_with("legal-factory-remote.py", "--remote", ex.remote,
                                            "--main", ex.main_ref, "report",
                                            "--hours", "1", "--sample-limit", "5")
            response = json.loads(ex.store.read(remote.response_path(report["requestId"])))
            self.assertEqual(response["status"], "OK", response["errors"])
            self.assertEqual(response["result"], payload)
            self.assertFalse(ex.store.exists(remote.response_path(heavy["requestId"])))
            output.write_text("")
            self.assertEqual(cli.main(argv), 0)
            remaining = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual(remaining["read_only"], "1")
            self.assertEqual(remaining["read_only_needs_evidence"], "1")
        self.assertFalse(remote.lightweight_read_only(b"not-json"))
        self.assertFalse(remote.lightweight_read_only(b"null"))
        self.assertFalse(remote.lightweight_read_only(json.dumps(heavy).encode()))
        # Keep the optimized route explicitly read-only, including default
        # report parameters; the capability is not execution authorization.
        for parameters in ({}, {"hours": 168, "sampleLimit": 200}):
            raw = json.dumps(self.request("executor.report", parameters)).encode()
            self.assertTrue(remote.lightweight_read_only(raw))
            self.assertEqual(remote.lane_of(raw), "read-only")
            self.assertFalse(cli.source_only_read(raw))
        self.assertFalse(remote.lightweight_read_only(
            json.dumps({"operation": "executor.report", "padding": "x" * remote.MAX_REQUEST_BYTES}).encode()))

    def test_source_acquire_runs_on_the_workflows_light_checkout_with_the_same_admission(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        workflow = (HERE.parent / ".github/workflows/legal-factory-requests.yml").read_text(encoding="utf-8")
        light = next(line for line in workflow.splitlines()
                     if "git sparse-checkout set" in line and "legal-knowledge/propositions" in line).split()[1:]
        def row(ident, url):
            return {"id": ident, "url": url, "mode": "fetch", "authority": "LEGISLATION"}
        write_json(self.seed / "docs/legal-acquisition-2026-12-19.json",
                   {"sources": [row("act-a", "https://example.invalid/a"), row("act-b", "https://example.invalid/b")]})
        write_json(self.seed / "docs/legal-acquisition-retry-2026-12-20.json",
                   {"sources": [row("act-b", "https://example.invalid/b-other")]})
        (self.seed / "legal-sources").mkdir(exist_ok=True)
        (self.seed / "legal-sources/heavy.txt").write_text("archive")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "manifests")
        git(self.seed, "push", "origin", "main")
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        approved = self.request("source.acquire", {"sourceIds": ["act-a"]})
        ambiguous = self.request("source.acquire", {"sourceIds": ["act-b"]})
        for body in (approved, ambiguous):
            write_json(self.seed / remote.REQUEST_DIR / (body["requestId"] + ".json"), body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "requests")
        git(self.seed, "push", "origin", branch)
        ex = self.runner()
        full = remote.acquisition.approved_bindings(ex.root)
        output = self.base / "acquire-route-output"
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(ex, "snapshot", side_effect=AssertionError("acquisition intent loaded corpus")), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["pending", "--branch", branch, "--capabilities"]), 0)
            fields = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual((fields["read_only"], fields["read_only_needs_evidence"]), ("2", "0"))
            git(ex.root, *light)
            self.assertFalse((ex.root / "legal-sources").exists())
            self.assertEqual(remote.acquisition.approved_bindings(ex.root), full)
            self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch,
                                       "--commit", fields["request_commit"]]), 0)
        accepted = json.loads(ex.store.read(remote.response_path(approved["requestId"])))
        self.assertEqual((accepted["status"], accepted["result"]["state"]), ("OK", "QUEUED"), accepted["errors"])
        stored = json.loads(ex.store.read(remote.acquisition.intent_path(approved["requestId"])))
        self.assertEqual(stored["sourceBindings"], {"act-a": full["act-a"]})
        refused = json.loads(ex.store.read(remote.response_path(ambiguous["requestId"])))
        self.assertEqual(refused["errors"][0]["code"], "SOURCE_NOT_FETCH_APPROVED")
        self.assertIsNone(ex.store.read(remote.acquisition.intent_path(ambiguous["requestId"])))
        # A checkout without the manifests must not call an approved source unapproved.
        git(ex.root, "sparse-checkout", "set", "scripts")
        with self.assertRaises(remote.Refusal) as caught:
            remote.op_source_acquire(ex, approved, approved["parameters"])
        self.assertEqual(caught.exception.code, "ACQUISITION_MANIFESTS_NOT_CHECKED_OUT")

    def test_source_only_route_pins_tip_and_preserves_full_evidence_requirements(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch, "main")
        search = self.request("source.search", {"query": "workplace"})
        passage = self.request("source.passages", {"passageIds": ["p-" + f"{1:024x}"]})
        heavy = self.request("packages.define", {"propositionIds": [pid(1)]})
        def push(body):
            write_json(self.seed / remote.REQUEST_DIR / (body["requestId"] + ".json"), body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)
        push(search)
        push(passage)
        ex = self.runner()
        output = self.base / "source-only-output"
        shard = ex.root / remote.PASSAGES / "src-a.jsonl"
        shard.parent.mkdir(parents=True, exist_ok=True)
        shard.write_text(json.dumps({"id": "p-" + f"{1:024x}"}) + "\n")
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            argv = ["pending", "--branch", branch, "--capabilities"]
            self.assertEqual(cli.main(argv), 0)
            fields = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual(fields["read_only_needs_evidence"], "1")
            self.assertEqual(fields["read_only_source_only"], "1")
            self.assertEqual(fields["read_only"], "2")
            push(heavy)
            output.write_text("")
            self.assertEqual(cli.main(argv), 0)
            mixed = dict(line.split("=", 1) for line in output.read_text().splitlines())
            self.assertEqual(mixed["read_only_source_only"], "0")
            with mock.patch.object(ex, "snapshot", side_effect=AssertionError("source-only operation loaded corpus")):
                self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch,
                                           "--commit", fields["request_commit"]]), 0)
            for request in (search, passage):
                self.assertEqual(json.loads(ex.store.read(remote.response_path(request["requestId"])))["status"], "OK")
            self.assertFalse(ex.store.exists(remote.response_path(heavy["requestId"])))
        self.assertFalse(cli.source_only_read(b"null"))
        self.assertFalse(cli.source_only_read(b"not-json"))
        self.assertFalse(cli.source_only_read(json.dumps(heavy).encode()))
        self.assertFalse(cli.source_only_read(json.dumps(self.request("source.context", {})).encode()))

    def test_package_definition_requires_evidence_setup(self):
        ex = self.runner()
        body = self.request("packages.define", {"propositionIds": [pid(1)]})
        self.assertFalse(remote.lightweight_read_only(json.dumps(body).encode()))
        shard = ex.root / "docs/legal-knowledge/generated/passages/src-a.jsonl"
        shard.parent.mkdir(parents=True, exist_ok=True)
        shard.write_text(json.dumps({"id": "p-" + f"{1:024x}", "status": "VERIFIED"}) + "\n")
        response = self.send(ex, body)
        self.assertEqual(response["status"], "OK", response["errors"])
        self.assertEqual(response["result"]["evidenceBindingBlockers"], [])
        shard.unlink()
        response = self.ok(ex, "packages.define", {"propositionIds": [pid(1)]})
        self.assertEqual(
            [x["code"] for x in response["result"]["evidenceBindingBlockers"]],
            ["PASSAGE_MISSING_FROM_SOURCE"])

    def test_serialized_full_setup_gate(self):
        # A skipped lease fast path has no output. It must not suppress a
        # detected ordinary claim. Only explicit no-work or a successful
        # lease-only drain can suppress full setup.
        gate = HERE / "legal-factory-full-setup.sh"
        output = self.base / "setup-output"
        cases = [
            ("push", "", "1", "skipped", "", "1"),
            ("push", "", "0", "skipped", "", "0"),
            ("push", "", "", "skipped", "", "1"),
            ("push", "", "1", "success", "0", "0"),
            ("push", "", "1", "success", "1", "1"),
            ("push", "", "1", "success", "", "1"),
            ("push", "", "1", "failure", "0", "1"),
            ("schedule", "", "", "success", "0", "0"),
            ("schedule", "", "", "success", "1", "1"),
            ("workflow_dispatch", "serialized", "1", "skipped", "", "1"),
            ("workflow_dispatch", "serialized", "0", "skipped", "", "0"),
            ("workflow_dispatch", "recovery", "", "skipped", "", "1"),
        ]
        for event, mode, pending, outcome, lease_required, expected in cases:
            with self.subTest(event=event, mode=mode, pending=pending,
                              outcome=outcome, lease_required=lease_required):
                output.write_text("")
                env = dict(os.environ, EVENT=event, MODE=mode, PENDING=pending,
                           LEASE_OUTCOME=outcome, LEASE_REQUIRED=lease_required,
                           GITHUB_OUTPUT=str(output))
                subprocess.run(["bash", str(gate)], env=env, check=True, capture_output=True)
                self.assertEqual(output.read_text(), f"required={expected}\n")

    def test_existence_gate_prioritizes_trigger_and_preserves_exact_pending(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        first = self.request("metrics.report", {}, SESSION_A)
        mutation = self.request("claims.claim", {}, SESSION_B)
        branches = [(SESSION_A, first), (SESSION_B, mutation)]
        for session, body in branches:
            branch = remote.REQUEST_PREFIX + session
            git(self.seed, "checkout", "-b", branch, "main")
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)
        ex = self.runner()
        output = self.base / "output"
        preferred = remote.REQUEST_PREFIX + SESSION_B
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}), \
                mock.patch.object(cli, "request_entries", wraps=cli.request_entries) as scans:
            self.assertEqual(cli.main(["--lane", "serialized", "pending", "--any", "--first", preferred]), 0)
            self.assertEqual(output.read_text(), "pending=1\n")
            self.assertEqual(scans.call_count, 1)
            scans.reset_mock()
            output.write_text("")
            self.assertEqual(cli.main(["--lane", "publication", "pending", "--any", "--first", preferred]), 0)
            self.assertEqual(output.read_text(), "pending=0\n")
            self.assertEqual(scans.call_count, 2)
            output.write_text("")
            self.assertEqual(cli.main(["pending"]), 0)
            self.assertEqual(output.read_text(), "pending=2\nread_only=1\nserialized=1\npublication=0\n")

    def test_sweep_visits_only_branches_with_work_for_lane(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        ex = self.runner()
        answered = self.request("unknown.operation", {}, SESSION_A)
        self.send(ex, answered)
        mutation = self.request("claims.claim", {}, SESSION_B)
        unrelated_session = "unrelated-session"
        read = self.request("metrics.report", {}, unrelated_session)
        for session, body in ((SESSION_A, answered), (SESSION_B, mutation), (unrelated_session, read)):
            branch = remote.REQUEST_PREFIX + session
            git(self.seed, "checkout", "-b", branch, "main")
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request")
            git(self.seed, "push", "origin", branch)
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", wraps=cli.process_branch) as visits, \
                mock.patch.object(cli, "step_summary") as summary:
            self.assertEqual(cli.main(["--lane", "serialized", "sweep"]), 0)
            self.assertEqual(visits.call_count, 1)
            self.assertEqual(visits.call_args.args[1], remote.REQUEST_PREFIX + SESSION_B)
            report = summary.call_args.args[1]
            self.assertEqual(report["inactiveBranchSkips"], 1)
            self.assertEqual(report["otherLaneBranchSkips"], 1)
            self.assertEqual(report["branchVisits"], 1)
            self.assertEqual(report["responsesWritten"], 1)
        self.assertTrue(ex.store.exists(remote.response_path(mutation["requestId"])))
        self.assertFalse(ex.store.exists(remote.response_path(read["requestId"])))

    def test_coalesced_worker_reads_latest_tip_and_preserves_earlier_request_ids(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch)
        first = self.request("unknown.operation", {})
        second = self.request("unknown.operation", {})
        mutation = self.request("claims.claim", {})
        for batch in ((first,), (second, mutation)):
            for body in batch:
                write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "request batch")
            git(self.seed, "push", "origin", branch)
        # One worker, representing a newer push replacing an older pending job, must answer both reads.
        ex = self.runner()
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", self.seed), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            self.assertEqual(cli.main(["pending", "--branch", branch]), 0)
            self.assertEqual(output.read_text(), "pending=3\nread_only=2\nserialized=1\npublication=0\n")
            self.assertEqual(cli.main(["--lane", "read-only", "process", "--branch", branch]), 0)
            output.write_text("")
            self.assertEqual(cli.main(["pending", "--branch", branch]), 0)
            self.assertEqual(output.read_text(), "pending=1\nread_only=0\nserialized=1\npublication=0\n")
        for body in (first, second):
            response = json.loads(ex.store.read(remote.response_path(body["requestId"])))
            self.assertEqual(response["requestId"], body["requestId"])
            self.assertEqual(response["status"], "INVALID")

    def test_one_scan_counts_both_lanes_and_ignores_answered_requests(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        answered = self.request("unknown.operation", {})
        self.send(self.runner(), answered)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch)
        for body in (answered, self.request("metrics.report", {}), self.request("claims.claim", {})):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "mixed requests")
        git(self.seed, "push", "origin", branch)
        output = self.base / "output"
        with mock.patch.object(cli, "ROOT", self.seed), mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            for lane, expected in (("all", 2), ("read-only", 1), ("serialized", 1)):
                output.write_text("")
                self.assertEqual(cli.main(["--lane", lane, "pending", "--branch", branch]), 0)
                self.assertEqual(output.read_text(), f"pending={expected}\nread_only=1\nserialized=1\npublication=0\n")

            # A read-only-only push should not queue a serialized job; an empty branch queues neither.
            for session, bodies, expected in ((SESSION_B, [self.request("metrics.report", {}, SESSION_B)],
                                                "pending=1\nread_only=1\nserialized=0\npublication=0\n"),
                                               ("empty-session", [], "pending=0\nread_only=0\nserialized=0\npublication=0\n")):
                other = remote.REQUEST_PREFIX + session
                git(self.seed, "checkout", "-b", other, "main")
                for body in bodies:
                    write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
                git(self.seed, "add", "-A")
                git(self.seed, "commit", "--allow-empty", "-m", "route requests")
                git(self.seed, "push", "origin", other)
                output.write_text("")
                self.assertEqual(cli.main(["pending", "--branch", other]), 0)
                self.assertEqual(output.read_text(), expected)


class PublicationLaneTest(Fixture):
    def test_bulk_request_is_append_only_and_recoverable(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        session = "flie-bulk-publication"
        branch = remote.REQUEST_PREFIX + session
        main = git(self.seed, "rev-parse", "HEAD")
        first = self.request("publish.prepare", {"submissionRequestIds": [f"fr-{uuid.uuid4()}"]},
                             session, baseCommit=main)
        second = self.request("publish.prepare", {"submissionRequestIds": [f"fr-{uuid.uuid4()}"]},
                              session, baseCommit=main)
        first_raw, second_raw = remote.pretty(first), remote.pretty(second)
        with mock.patch.object(cli, "ROOT", self.seed):
            head = cli.persist_bulk_request("origin", branch, main, first["requestId"], first_raw)
            next_head = cli.persist_bulk_request("origin", branch, head, second["requestId"], second_raw)
            self.assertEqual(cli.branch_problem(next_head, main), None)
            self.assertEqual(set(p for p, _ in cli.request_entries(next_head)),
                             {f"{remote.REQUEST_DIR}/{body['requestId']}.json" for body in (first, second)})
            self.assertEqual(git(self.seed, "show", f"{next_head}:{remote.REQUEST_DIR}/{first['requestId']}.json"),
                             first_raw.decode().strip())
            with self.assertRaises(subprocess.CalledProcessError):
                cli.persist_bulk_request("origin", branch, main, first["requestId"], first_raw)
            self.assertEqual(git(self.seed, "ls-remote", "--heads", "origin", branch).split()[0], next_head)

    def load_cli(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        return cli

    def test_several_bulk_requests_are_appended_in_one_commit(self):
        cli = self.load_cli()
        session = "flie-bulk-publication"
        branch = remote.REQUEST_PREFIX + session
        main = git(self.seed, "rev-parse", "HEAD")
        bodies = [self.request("publish.prepare", {"submissionRequestIds": [f"fr-{uuid.uuid4()}"]},
                               session, baseCommit=main) for _ in range(3)]
        rows = [(body["requestId"], remote.pretty(body)) for body in bodies]
        with mock.patch.object(cli, "ROOT", self.seed):
            with self.assertRaises(ValueError):
                cli.persist_bulk_requests("origin", branch, main, [rows[0], rows[0]])
            head = cli.persist_bulk_requests("origin", branch, main, rows[:2])
            self.assertEqual(git(self.seed, "rev-parse", f"{head}^"), main)
            self.assertEqual(cli.branch_problem(head, main), None)
            self.assertEqual({p for p, _ in cli.request_entries(head)},
                             {f"{remote.REQUEST_DIR}/{rid}.json" for rid, _ in rows[:2]})
            with self.assertRaises(ValueError):  # append-only: a stored request is never replaced
                cli.persist_bulk_requests("origin", branch, head, [rows[2], rows[0]])
            with self.assertRaises(subprocess.CalledProcessError):  # nor is the branch rewound
                cli.persist_bulk_requests("origin", branch, main, rows[2:])
            self.assertEqual(git(self.seed, "ls-remote", "--heads", "origin", branch).split()[0], head)

    def test_only_disjoint_bulk_batches_of_the_planner_can_overlap(self):
        cli = self.load_cli()
        session = "flie-bulk-publication"
        branch = remote.REQUEST_PREFIX + session
        def row(members, operation="publish.prepare", sender=session, **extra):
            rid = "fr-" + str(uuid.uuid4())
            body = {"operation": operation, "requestId": rid, "sessionId": sender, "baseCommit": "a" * 40,
                    "parameters": {"submissionRequestIds": members, "title": "bulk", **extra}}
            return ("", f"{remote.REQUEST_DIR}/{rid}.json", json.dumps(body).encode())
        a, b, c = (["fr-" + str(uuid.uuid4())] for _ in range(3))
        self.assertTrue(cli.independent_bulk_prepares(branch, [row(a), row(b), row(c)], set()))
        self.assertFalse(cli.independent_bulk_prepares(branch, [row(a)], set()))
        self.assertFalse(cli.independent_bulk_prepares(branch, [row(a), row(a + b)], set()))
        self.assertFalse(cli.independent_bulk_prepares(branch, [row(a), row(b, record=True)], set()))
        self.assertFalse(cli.independent_bulk_prepares(branch, [row(a), row(b, "publish.sync")], set()))
        self.assertFalse(cli.independent_bulk_prepares(branch, [row(a), row(b, sender=SESSION_A)], set()))
        self.assertFalse(cli.independent_bulk_prepares(remote.REQUEST_PREFIX + SESSION_A, [row(a), row(b)], set()))
        self.assertFalse(cli.independent_bulk_prepares(branch, [row(a), row(b)], set(b)))

    def test_bulk_plan_plans_again_when_superseded_and_writes_every_batch_once(self):
        cli = self.load_cli()
        health = cli.load_publication_health()
        now = datetime.datetime(2026, 12, 20, 12, tzinfo=datetime.timezone.utc)
        submissions = [f"fr-{uuid.uuid4()}" for _ in range(25)]
        old_main, new_main, newest = "a" * 40, "b" * 40, "c" * 40
        report = {"sampleComplete": True, "preparationInventoryCompleteForRetainedTips": True,
                  "classified": len(submissions), "rows": [
                      {"state": "NO_PREPARE_REQUEST_OBSERVED", "submissionRequestId": rid,
                       "acceptedAt": remote.stamp(now - datetime.timedelta(seconds=100 - i)),
                       "reviewFileCount": 1, "reviewTargetPaths": [f"results/r{i}.json"],
                       "reviewPropositionIds": [pid(n) for n in range(i * 10, (i + 1) * 10)]}
                      for i, rid in enumerate(submissions)]}
        store = mock.Mock()
        store.names.side_effect = lambda kind: submissions if kind == "submissions" else []
        store.blobs.return_value = {}
        store.exists.return_value = False
        ex = mock.Mock(store=store)
        ex.now.return_value = now
        args = argparse.Namespace(lane="publication", remote="origin", main="main")

        def run(mains, tips, code_changed=False):
            commits = iter(mains)
            current = {"main": next(commits)}
            def fake_git(*command, **_):
                self.assertEqual(command[0], "rev-parse")
                return (old_main if command[1] == "HEAD" else current["main"]) + "\n"
            def fetch_main(_):
                return "origin/main"
            def branch_tip(_, ref):
                current["main"] = next(commits, current["main"])
                return current["main"]
            summaries = []
            with mock.patch.object(cli, "load_publication_health", return_value=health), \
                    mock.patch.object(cli, "fetch_main", side_effect=fetch_main), \
                    mock.patch.object(cli, "git", side_effect=fake_git), \
                    mock.patch.object(cli, "executor", return_value=ex), \
                    mock.patch.object(cli, "fetch_request_tip", side_effect=tips), \
                    mock.patch.object(cli.remote, "remote_branch_tip", side_effect=branch_tip), \
                    mock.patch.object(cli, "persist_bulk_requests", return_value="d" * 40) as persist, \
                    mock.patch.object(cli, "planner_code_changed", return_value=code_changed), \
                    mock.patch.object(cli, "step_summary", side_effect=lambda _, r: summaries.append(r)), \
                    mock.patch.object(health, "prefetch_blobs"), \
                    mock.patch.object(health, "staged_report", return_value=report) as staged, \
                    mock.patch.dict(os.environ, {}, clear=False):
                os.environ.pop("GITHUB_OUTPUT", None)
                self.assertEqual(cli.cmd_bulk_plan(args), 0)
            return persist, staged, summaries

        # Main advances once while planning: plan again, bound to the new main, and admit both batches.
        persist, staged, summaries = run([old_main, new_main, new_main], lambda *_: None)
        self.assertEqual([c.args[3] for c in staged.call_args_list], [old_main, new_main])
        persist.assert_called_once()
        _, branch, parent, requests = persist.call_args.args
        self.assertEqual((branch, parent), (remote.REQUEST_PREFIX + health.BULK_SESSION, new_main))
        bodies = [json.loads(raw) for _, raw in requests]
        self.assertEqual([b["parameters"]["submissionRequestIds"] for b in bodies],
                         [submissions[:10], submissions[10:20]])
        self.assertEqual({b["baseCommit"] for b in bodies}, {new_main})
        self.assertEqual(len({b["requestId"] for b in bodies}), 2)
        self.assertEqual((summaries[-1]["planningAttempts"], len(summaries[-1]["batches"])), (2, 2))
        self.assertEqual(summaries[-1]["remaining"]["submissionRequestIds"], submissions[20:])
        # Still moving after the extra attempts: the run gives up as before and writes nothing.
        persist, staged, summaries = run([old_main, new_main, newest, old_main, new_main, newest], lambda *_: None)
        persist.assert_not_called()
        self.assertEqual(staged.call_count, 1 + cli.BULK_REPLAN_ATTEMPTS)
        self.assertEqual(summaries[-1]["trigger"], "SUPERSEDED_WHILE_PLANNING")
        # A new main that changed the Factory code is left to a fresh run with that code.
        persist, staged, summaries = run([old_main, new_main, new_main], lambda *_: None, code_changed=True)
        persist.assert_not_called()
        self.assertEqual((staged.call_count, summaries[-1]["trigger"]), (1, "MAIN_ADVANCED"))
        # A publication marker that appears meanwhile is superseding too.
        markers = iter([True])
        store.exists.side_effect = lambda _: next(markers, False)
        persist, staged, summaries = run([old_main], lambda *_: None)
        self.assertEqual(staged.call_count, 2)
        persist.assert_called_once()

    def test_bulk_continuation_also_follows_a_ready_residual_batch(self):
        cli = self.load_cli()
        with tempfile.TemporaryDirectory() as folder:
            output = pathlib.Path(folder) / "out"
            output.touch()
            with mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
                cli.request_bulk_continuation({"trigger": "WAIT", "submissionRequestIds": ["x"]})
                self.assertEqual(output.read_text(), "")
                # The run stopped at its batch limit with a complete batch left: continue.
                cli.request_bulk_continuation({"trigger": "TARGET_REACHED", "submissionRequestIds": ["x"],
                                               "deferredSubmissions": [], "overlappingSubmissions": []})
                self.assertEqual(output.read_text(), "bulk_more=1\n")

    def test_only_disjoint_fenced_queue_syncs_can_overlap(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        base, head, other = ("a" * 40, "b" * 40, "c" * 40)
        session = "flie-merge-queue"
        branch = remote.REQUEST_PREFIX + session
        def row(target, expected_base=base, expected_head=head):
            rid = "fr-" + str(uuid.uuid4())
            body = {"operation": "publish.sync", "requestId": rid, "sessionId": session,
                    "baseCommit": expected_base, "parameters": {"publicationRequestId": target,
                    "expectedBase": expected_base, "expectedHead": expected_head}}
            return ("", f"{remote.REQUEST_DIR}/{rid}.json", json.dumps(body).encode())
        a, b = ("fr-" + str(uuid.uuid4()) for _ in range(2))
        first, second = row(a), row(b, expected_head=other)
        self.assertTrue(cli.independent_queue_syncs(branch, [first, second], set()))
        self.assertFalse(cli.independent_queue_syncs(branch, [first], set()))
        self.assertTrue(cli.independent_queue_syncs(branch, [first], set(), minimum=1))
        self.assertFalse(cli.independent_queue_syncs(branch, [first], {a}, minimum=1))
        self.assertFalse(cli.independent_queue_syncs(branch, [first, row(a)], set()))
        self.assertFalse(cli.independent_queue_syncs(branch, [first, row(b, other)], set()))
        self.assertFalse(cli.independent_queue_syncs(branch, [first, second], {b}))
        self.assertFalse(cli.independent_queue_syncs(remote.REQUEST_PREFIX + SESSION_A, [first, second], set()))
        self.assertFalse(cli.independent_queue_syncs(branch, [first, second, ("", "bad", b"{}")], set()))
        value = json.loads(second[2])
        value["parameters"].pop("expectedHead")
        self.assertFalse(cli.independent_queue_syncs(branch, [first, (*second[:2], json.dumps(value).encode())], set()))

    def test_explicit_queue_wake_visits_fenced_sync_before_parallel_prepare(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        session = "flie-merge-queue"
        queue_branch = remote.REQUEST_PREFIX + session
        prepare_branch = remote.REQUEST_PREFIX + SESSION_A
        base = "b" * 40
        sync = self.request("publish.sync", {"publicationRequestId": f"fr-{uuid.uuid4()}",
                                              "expectedBase": base, "expectedHead": "c" * 40}, session)
        prepare = self.request("publish.prepare", {})
        for branch, body in ((queue_branch, sync), (prepare_branch, prepare)):
            git(self.seed, "checkout", "-b", branch, "main")
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "publication request")
            git(self.seed, "push", "origin", branch)
        ex = self.runner()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch") as visits, mock.patch.object(cli, "step_summary") as summary:
            args = ["--lane", "publication", "sweep", "--publication-workers", "3"]
            self.assertEqual(cli.main(args), 0)
            self.assertEqual([call.args[1] for call in visits.call_args_list], [prepare_branch, queue_branch])
            self.assertEqual(summary.call_args.args[1]["priorityQueueSyncPromotions"], 0)
            visits.reset_mock()
            self.assertEqual(cli.main(args + ["--first", queue_branch]), 0)
            self.assertEqual([call.args[1] for call in visits.call_args_list], [queue_branch, prepare_branch])
            self.assertEqual(summary.call_args.args[1]["priorityQueueSyncPromotions"], 1)
            visits.reset_mock()
            # A scheduled/manual adaptive recovery repairs a lost queue wake-up.
            self.assertEqual(cli.main(args + ["--adaptive"]), 0)
            self.assertEqual([call.args[1] for call in visits.call_args_list], [queue_branch, prepare_branch])
            self.assertEqual(summary.call_args.args[1]["priorityQueueSyncPromotions"], 1)
            visits.reset_mock()
            # An explicit agent trigger is not displaced by recovery priority.
            self.assertEqual(cli.main(args + ["--adaptive", "--first", prepare_branch]), 0)
            self.assertEqual([call.args[1] for call in visits.call_args_list], [prepare_branch, queue_branch])
            self.assertEqual(summary.call_args.args[1]["priorityQueueSyncPromotions"], 0)

    def test_independent_claim_completes_while_publication_is_validating(self):
        from concurrent.futures import ThreadPoolExecutor

        publisher = self.runner()
        package, fence = self.claim(publisher, [1])
        submitted = self.ok(publisher, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1))])})
        claimant = self.runner()
        qid, other = self.define(claimant, [2], SESSION_B)
        validating = threading.Event()
        release = threading.Event()
        original_checks = publisher.publish_checks

        def blocked_checks(worktree, base_ref):
            validating.set()
            if not release.wait(20):
                raise AssertionError("independent claim did not unblock publication")
            return original_checks(worktree, base_ref)

        publisher.publish_checks = blocked_checks
        with ThreadPoolExecutor(max_workers=1) as pool:
            publication = pool.submit(self.ok, publisher, "publish.prepare",
                                      {"submissionRequestIds": [submitted["requestId"]]})
            try:
                self.assertTrue(validating.wait(20), "publication never entered validation")
                response = self.ok(claimant, "claims.claim", {"packageId": other["packageId"],
                                   "role": "REVIEWER", "queueRequestId": qid}, SESSION_B)
                self.assertGreater(response["result"]["fence"], fence)
                self.assertFalse(publication.done())
            finally:
                release.set()
            self.assertEqual(publication.result(timeout=20)["status"], "OK")

    def test_publications_are_not_executed_by_claim_writer(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch)
        publish = self.request("publish.prepare", {})
        claim = self.request("claims.claim", {})
        read = self.request("metrics.report", {})
        for body in (publish, claim, read):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "mixed publication and claim")
        git(self.seed, "push", "origin", branch)
        ex = self.runner()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex):
            self.assertEqual(cli.main(["--lane", "serialized", "sweep"]), 0)
            self.assertTrue(ex.store.exists(remote.response_path(claim["requestId"])))
            self.assertFalse(ex.store.exists(remote.response_path(publish["requestId"])))
            self.assertFalse(ex.store.exists(remote.response_path(read["requestId"])))
            self.assertEqual(cli.main(["--lane", "publication", "sweep"]), 0)
            self.assertTrue(ex.store.exists(remote.response_path(publish["requestId"])))

    def test_cross_branch_publication_dependency_is_deferred(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        submit = self.request("submit.result", {}, SESSION_A)
        publish = self.request("publish.prepare", {"submissionRequestIds": [submit["requestId"]]}, SESSION_B)
        for body in (submit, publish):
            git(self.seed, "checkout", "-b", remote.REQUEST_PREFIX + body["sessionId"], "main")
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "cross-branch dependency")
            git(self.seed, "push", "origin", remote.REQUEST_PREFIX + body["sessionId"])
        ex = self.runner()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex):
            self.assertEqual(cli.main(["--lane", "publication", "sweep"]), 0)
            self.assertFalse(ex.store.exists(remote.response_path(publish["requestId"])))
            self.assertEqual(cli.main(["--lane", "serialized", "sweep"]), 0)
            self.assertEqual(cli.main(["--lane", "publication", "sweep"]), 0)
            self.assertEqual(json.loads(ex.store.read(remote.response_path(publish["requestId"])))["status"],
                             "NOT_FOUND")

    def test_deferred_publication_continues_when_other_lane_answers_during_pass(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        submit = self.request("submit.result", {}, SESSION_A)
        publish = self.request("publish.prepare", {"submissionRequestIds": [submit["requestId"]]}, SESSION_B)
        for body in (submit, publish):
            branch = remote.REQUEST_PREFIX + body["sessionId"]
            git(self.seed, "checkout", "-b", branch, "main")
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "dependent publication")
            git(self.seed, "push", "origin", branch)
        ex, other = self.runner(), self.runner()
        original = cli.process_branch
        visits = []
        def arriving(*args, **kwargs):
            count = original(*args, **kwargs)
            visits.append(args[2])
            if len(visits) == 1:
                self.assertEqual(count, 0)
                self.send(other, submit)
            return count
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "process_branch", side_effect=arriving), \
                mock.patch.object(cli, "step_summary") as summary:
            self.assertEqual(cli.main(["--lane", "publication", "sweep", "--drain-passes", "3"]), 0)
            report = summary.call_args.args[1]
            self.assertEqual(report["dependencyReadinessRechecks"], 1)
            self.assertEqual(report["dependencyReadyContinuations"], 1)
            self.assertEqual(report["responsesWritten"], 1)
        self.assertEqual(visits[0], visits[1])
        self.assertEqual(len(visits), 2)
        self.assertEqual(json.loads(ex.store.read(remote.response_path(publish["requestId"])))["status"],
                         "NOT_FOUND")  # failed prerequisite is not authorization

    def test_deferred_publication_does_not_poll_when_dependency_stays_missing(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        submit = self.request("submit.result", {}, SESSION_A)
        publish = self.request("publish.prepare", {"submissionRequestIds": [submit["requestId"]]}, SESSION_B)
        for body in (submit, publish):
            branch = remote.REQUEST_PREFIX + body["sessionId"]
            git(self.seed, "checkout", "-b", branch, "main")
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
            git(self.seed, "add", "-A")
            git(self.seed, "commit", "-m", "dependent publication")
            git(self.seed, "push", "origin", branch)
        ex = self.runner()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex), \
                mock.patch.object(cli, "request_heads", wraps=cli.request_heads) as scans, \
                mock.patch.object(cli, "step_summary") as summary:
            self.assertEqual(cli.main(["--lane", "publication", "sweep", "--drain-passes", "3"]), 0)
            self.assertEqual(scans.call_count, 1)
            self.assertEqual(summary.call_args.args[1]["dependencyReadinessRechecks"], 1)
            self.assertEqual(summary.call_args.args[1]["dependencyReadyContinuations"], 0)
        self.assertFalse(ex.store.exists(remote.response_path(publish["requestId"])))

    def test_publication_waits_for_durable_submission_response(self):
        spec = importlib.util.spec_from_file_location("factory_remote_cli", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        branch = remote.REQUEST_PREFIX + SESSION_A
        git(self.seed, "checkout", "-b", branch)
        submit = self.request("submit.result", {})
        publish = self.request("publish.prepare", {"submissionRequestIds": [submit["requestId"]]})
        for body in (publish, submit):
            write_json(self.seed / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "dependent publication")
        git(self.seed, "push", "origin", branch)
        ex = self.runner()
        with mock.patch.object(cli, "ROOT", ex.root), mock.patch.object(cli, "executor", return_value=ex):
            self.assertEqual(cli.main(["--lane", "publication", "sweep"]), 0)
            self.assertFalse(ex.store.exists(remote.response_path(publish["requestId"])))
            self.assertEqual(cli.main(["--lane", "serialized", "sweep"]), 0)
            self.assertTrue(ex.store.exists(remote.response_path(submit["requestId"])))
            self.assertEqual(cli.main(["--lane", "publication", "sweep"]), 0)
            response = json.loads(ex.store.read(remote.response_path(publish["requestId"])))
            self.assertEqual(response["status"], "NOT_FOUND")


class RequestValidationTest(Fixture):
    def test_invalid_requests_are_answered_not_executed(self):
        ex = self.runner()
        cases = [
            (self.request("shell.run", {"command": "rm -rf /"}), None, "UNKNOWN_OPERATION"),
            ({**self.request("queue.build", {}), "schemaVersion": "9.0.0"}, None, "UNSUPPORTED_SCHEMA"),
            (self.request("queue.build", {}, session="someone-else"), SESSION_A, "SESSION_MISMATCH"),
            ({**self.request("queue.build", {}), "extra": 1}, None, "MALFORMED_REQUEST"),
            (self.request("queue.build", {"size": "20"}), None, "INVALID_PARAMETER"),
            (self.request("queue.build", {"scope": "P0;rm"}), None, "INVALID_PARAMETER"),
            (self.request("claims.claim", {"packageId": "lp-x", "role": "REVIEWER"}), None, "INVALID_PARAMETER"),
            (self.request("source.search", {"query": "a\nb"}), None, "INVALID_PARAMETER"),
        ]
        for body, session, code in cases:
            response = self.send(ex, body, session=session)
            self.assertEqual(response["status"], "INVALID", body)
            self.assertEqual(response["errors"][0]["code"], code, body)
        self.assertEqual(self.tools.calls, [])

    def test_file_name_must_match_and_size_is_bounded(self):
        ex = self.runner()
        body = self.request("queue.build", {})
        other = f"fr-{uuid.uuid4()}.json"
        response = self.send(ex, body, name=other)
        self.assertEqual(response["errors"][0]["code"], "MALFORMED_REQUEST")
        with self.assertRaises(remote.Refusal):
            remote.validate_request(b" " * (remote.MAX_REQUEST_BYTES + 1), "x.json", SESSION_A)

    def test_dirty_request_branch_is_refused(self):
        ex = self.runner()
        response = self.send(ex, self.request("queue.build", {}), problem="the request branch changes 1 file(s)")
        self.assertEqual(response["errors"][0]["code"], "REQUEST_BRANCH_NOT_CLEAN")

    def test_cli_detects_changes_outside_the_request_directory(self):
        spec = importlib.util.spec_from_file_location("lfr", HERE / "legal-factory-remote.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        work = self.base / "session"
        git(self.base, "clone", "--quiet", str(self.origin), str(work))
        git(work, "checkout", "--quiet", "-b", "legal-factory/requests/" + SESSION_A)
        body = self.request("queue.build", {})
        write_json(work / remote.REQUEST_DIR / f"{body['requestId']}.json", body)
        git(work, "add", "-A")
        git(work, "commit", "--quiet", "-m", "request")
        cli.ROOT = work
        self.assertIsNone(cli.branch_problem("HEAD", "origin/main"))
        (work / ".github").mkdir()
        (work / ".github/evil.yml").write_text("x")
        git(work, "add", "-A")
        git(work, "commit", "--quiet", "-m", "workflow")
        self.assertIn(".github/evil.yml", cli.branch_problem("HEAD", "origin/main"))
        self.assertEqual([p for _, p, _ in cli.requests_at("HEAD")],
                         [f"{remote.REQUEST_DIR}/{body['requestId']}.json"])

    def test_defect_reporting_binds_own_request_at_pinned_commit_and_is_serialized(self):
        ex = self.runner()
        prior = self.request("bundle.review", {"propositionIds": [pid(1)]})
        path = ex.root / remote.REQUEST_DIR / (prior["requestId"] + ".json")
        write_json(path, prior)
        git(ex.root, "add", "-A")
        git(ex.root, "commit", "-m", "synthetic request evidence")
        commit = ex.head()
        report = self.request("defects.report", {
            "component": "bundle.review", "defectKey": "target-context-omitted",
            "title": "Target context omitted", "expected": "Target present", "actual": "Target missing",
            "reproduction": "Prepare a bundle", "impact": "Review blocked",
            "evidenceRequestIds": [prior["requestId"]]})
        raw = json.dumps(report).encode()
        self.assertEqual(remote.lane_of(raw), "serialized")
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true", "FACTORY_ISSUE_TOKEN": "synthetic"}), \
                mock.patch.object(remote.defect_intake, "GitHub"), \
                mock.patch.object(remote.defect_intake, "intake", return_value={"outcome": "CREATED"}) as intake:
            response, _ = ex.process(raw, report["requestId"] + ".json", SESSION_A, commit)
            self.assertEqual(response["status"], "OK", response["errors"])
            self.assertEqual(intake.call_args.args[2][0]["status"], "RESPONSE_NOT_OBSERVED")
            changed = dict(report, sessionId=SESSION_B)
            bad, _ = ex.process(json.dumps(changed).encode(), report["requestId"] + ".json", SESSION_B, commit)
            self.assertEqual(bad["status"], "INVALID")
            self.assertEqual(intake.call_count, 1)
            bad, _ = ex.process(raw, report["requestId"] + ".json", SESSION_A, "a" * 40)
            self.assertEqual(bad["status"], "INVALID")
            self.assertEqual(intake.call_count, 1)

    def test_documented_schema_matches_the_allowlist(self):
        schema = json.loads((HERE.parent / "docs/legal-knowledge/review/remote/request.schema.json").read_text())
        self.assertEqual(set(schema["properties"]["operation"]["enum"]), set(remote.OPERATIONS))
        documented = {rule["if"]["properties"]["operation"]["const"] for rule in schema["allOf"]}
        self.assertEqual(documented, set(remote.OPERATIONS))
        response = json.loads((HERE.parent / "docs/legal-knowledge/review/remote/response.schema.json").read_text())
        self.assertEqual(response["properties"]["status"]["enum"], list(remote.STATUSES))

    def test_adversarial_request_parameters_are_documented(self):
        schema = json.loads((HERE.parent / "docs/legal-knowledge/review/remote/request.schema.json").read_text())
        contracts = {rule["if"]["properties"]["operation"]["const"]:
                     rule["then"]["properties"]["parameters"] for rule in schema["allOf"]}
        discovery = contracts["packages.find"]
        self.assertFalse(discovery["additionalProperties"])
        for flag in ("adversarialCandidates", "adversarialPackages", "pendingFinalReview"):
            self.assertEqual(discovery["properties"][flag], {"type": "boolean"})
            self.assertNotIn(flag, discovery["required"])
        bundle = contracts["bundle.review"]
        self.assertFalse(bundle["additionalProperties"])
        self.assertEqual(bundle["properties"]["fence"], {"type": "integer", "minimum": 1})
        self.assertNotIn("fence", bundle["required"])  # ordinary bundles remain claim-free

    def test_request_schema_index_is_exact_and_current(self):
        folder = HERE.parent / "docs/legal-knowledge/review/remote"
        schema = json.loads((folder / "request.schema.json").read_text(encoding="utf-8"))
        rendered = contextview.render_request_index(schema)
        self.assertEqual((folder / "request-schema-index.md").read_text(encoding="utf-8"), rendered)
        lines = rendered.splitlines()
        envelope = json.loads(lines[6])
        self.assertEqual(envelope, {k: v for k, v in schema.items() if k != "allOf"})
        parameters = {rule["if"]["properties"]["operation"]["const"]:
                      rule["then"]["properties"]["parameters"] for rule in schema["allOf"]}
        for entry in lines[7].removeprefix("operation line map: ").split(" | "):
            operation, number = entry.split("=")
            self.assertEqual(json.loads(lines[int(number) - 1]),
                             {"operation": operation, "parameters": parameters[operation]})

    def test_large_response_has_atomic_bounded_navigation_view(self):
        ex = self.runner()
        body = self.request("queue.build", {})
        raw = json.dumps(body).encode()
        # Exercise the actual write-once store, not only the view formatter.
        payload = {"packages": [{"id": str(i), "detail": "synthetic " * 100} for i in range(40)],
                   "matchedPropositions": 40}
        with mock.patch.dict(remote.OPERATIONS, {"queue.build": (lambda *args: (payload, {}), "test")}):
            response = ex.answer(raw, body["requestId"] + ".json", SESSION_A)
        canonical = ex.store.read(remote.response_path(body["requestId"]))
        sidecar = ex.store.read(contextview.response_summary_path(body["requestId"]))
        self.assertEqual(json.loads(canonical), response)
        self.assertEqual(response["result"], payload)
        self.assertEqual(response["files"], [])
        self.assertLessEqual(len(sidecar), contextview.SUMMARY_LIMIT)
        view = json.loads(sidecar)
        self.assertEqual(view["canonical"]["sha256"], remote.sha256(canonical))
        self.assertEqual(view["canonical"]["bytes"], len(canonical))
        self.assertEqual(view["resultCounts"]["packages"], 40)
        lines = canonical.decode().split("\n")
        start, end = view["resultRanges"]["packages"]
        fragment = "\n".join(lines[start - 1:end]).rstrip(",")
        self.assertEqual(json.loads("{" + fragment + "}")["packages"], payload["packages"])
        start, end = view["responseRanges"]["status"]
        self.assertEqual(json.loads("{" + "\n".join(lines[start - 1:end]).rstrip(",") + "}")["status"], "OK")
        self.assertNotIn("synthetic", sidecar.decode())
        self.assertIsNone(ex.answer(raw, body["requestId"] + ".json", SESSION_A))
        self.assertEqual(ex.store.read(contextview.response_summary_path(body["requestId"])), sidecar)

    def test_small_response_does_not_duplicate_storage(self):
        ex = self.runner()
        body = self.request("queue.build", {})
        self.send(ex, body)
        canonical = ex.store.read(remote.response_path(body["requestId"]))
        self.assertLessEqual(len(canonical), contextview.FULL_RESPONSE_THRESHOLD)
        self.assertFalse(ex.store.exists(contextview.response_summary_path(body["requestId"])))

    def test_large_failure_is_not_mistaken_for_approval(self):
        response = {
            "requestId": "fr-test", "requestSha256": "a" * 64, "operation": "validate.proposition",
            "status": "FAILED", "execution": {"executorCommit": "b" * 40},
            "result": {"allValid": False, "diagnostics": ["material failure"] * 1000},
            "files": [], "errors": [{"code": "FAILED_CHECK", "message": "failure"}],
        }
        canonical = remote.dumps(response)
        view = json.loads(contextview.response_summary(response, canonical))
        self.assertEqual(view["status"], "FAILED")
        self.assertEqual(view["selectedScalars"]["allValid"], False)
        self.assertEqual(view["errorCodePreview"], ["FAILED_CHECK"])
        self.assertIn("required canonical fields", view["notice"])

    def test_discarded_response_distinguishes_handler_race_from_admission_skip(self):
        import contextlib
        import io
        for changed in (False, True):
            with self.subTest(changed=changed):
                loser, winner = self.runner(), self.runner()
                body = self.request("packages.define", {"propositionIds": [pid(1)]})
                competing = {**body, "parameters": {"propositionIds": [pid(2)]}} if changed else body
                raw = json.dumps(body).encode()
                name = body["requestId"] + ".json"
                real_process = loser.process

                def race(*args, **kwargs):
                    result = real_process(*args, **kwargs)
                    self.send(winner, competing)
                    return result

                out = io.StringIO()
                with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), \
                        contextlib.redirect_stderr(out), mock.patch.object(loser, "process", side_effect=race) as run:
                    self.assertIsNone(loser.answer(raw, name, SESSION_A))
                    self.assertIsNone(loser.answer(raw, name, SESSION_A))
                    self.assertEqual(run.call_count, 1)
                rows = [json.loads(line.split(": ", 1)[1]) for line in out.getvalue().splitlines()
                        if line.startswith("Factory discarded response v1: ")]
                self.assertEqual(len(rows), 1)
                self.assertEqual(rows[0]["operation"], "packages.define")
                self.assertTrue(rows[0]["handlerDispatched"])
                self.assertEqual(rows[0]["sameRequestDigest"], not changed)
                self.assertGreaterEqual(rows[0]["processSeconds"], 0)
                self.assertNotIn(body["requestId"], out.getvalue())
                self.assertEqual(loser.store.read(remote.response_path(body["requestId"])),
                                 winner.store.read(remote.response_path(body["requestId"])))

    def test_request_is_answered_once(self):
        ex = self.runner()
        body = self.request("queue.build", {})
        first = self.send(ex, body)
        self.assertEqual(first["status"], "OK")
        self.assertIsNone(ex.answer(json.dumps(body).encode(), f"{body['requestId']}.json", SESSION_A))
        self.assertIsNone(self.runner().answer(json.dumps(body).encode(), f"{body['requestId']}.json", SESSION_A))
        queue_file = json.loads(ex.store.read(remote.response_file(body["requestId"], "queue.json")))
        self.assertEqual(queue_file["snapshot"]["counts"]["queued"], 3)
        self.assertEqual(first["files"][0]["path"], remote.response_file(body["requestId"], "queue.json"))


class ClaimTest(Fixture):
    def test_ledger_transaction_refuses_rewind_or_deletion_of_observed_parent(self):
        # Both production ledgers share this backend. Disrupt only the fixture.
        for change in ("rewind", "delete"):
            with self.subTest(change=change):
                branch = f"synthetic-ledger-{change}"
                ref = f"refs/heads/{branch}"
                backend = claims.GitBackend(self.seed, "origin", branch)

                def append(data):
                    data["revision"] += 1
                    return True, None

                backend.transaction(append, "initial synthetic ledger")
                earlier = git(self.origin, "rev-parse", ref)
                backend.transaction(append, "advance synthetic ledger")
                observed = git(self.origin, "rev-parse", ref)

                def disrupted(data):
                    self.assertEqual(data["revision"], 2)
                    if change == "rewind":
                        git(self.origin, "update-ref", ref, earlier, observed)
                    else:
                        git(self.origin, "update-ref", "-d", ref, observed)
                    return append(data)

                # A destructive change is a storage failure, not retryable CAS
                # contention: replay from a reset ledger could reuse fences.
                with self.assertRaises(claims.LedgerError):
                    backend.transaction(disrupted, "stale synthetic transaction")
                with self.assertRaises(claims.LedgerError):
                    backend.transaction(append, "attempt after history loss")
                if change == "rewind":
                    self.assertEqual(git(self.origin, "rev-parse", ref), earlier)
                else:
                    self.assertEqual(git(self.seed, "ls-remote", "--heads", "origin", ref), "")

    def test_ledger_exact_cas_preserves_concurrent_winner_and_retries_forward(self):
        for initialize in (True, False):
            with self.subTest(initialize=initialize):
                branch = f"synthetic-ledger-race-{initialize}"
                ref = f"refs/heads/{branch}"
                backend = claims.GitBackend(self.seed, "origin", branch)
                winner = claims.GitBackend(self.seed, "origin", branch)

                def append(label):
                    def apply(data):
                        data.setdefault("syntheticReceipts", []).append(label)
                        data["revision"] += 1
                        return True, None
                    return apply

                expected = []
                if not initialize:
                    backend.transaction(append("initial"), "initial ledger")
                    expected.append("initial")

                def race(data):
                    winner.transaction(append("winner"), "concurrent winner")
                    return append("loser")(data)

                with self.assertRaises(claims.PushRejected):
                    backend.transaction(race, "concurrent loser")
                expected.append("winner")
                winning_tip = git(self.origin, "rev-parse", ref)
                self.assertEqual(backend.read()["syntheticReceipts"], expected)
                self.assertEqual(git(self.origin, "rev-parse", ref), winning_tip)
                backend.transaction(append("retried"), "retry on winning history")
                self.assertEqual(backend.read()["syntheticReceipts"], expected + ["retried"])
                self.assertEqual(backend.read()["revision"], len(expected) + 1)
                self.assertEqual(git(self.origin, "rev-parse", f"{ref}^"), winning_tip)

    def test_lr7c_queue_excludes_live_claims_and_enforces_exclusivity_on_old_queue(self):
        ex = self.runner()
        parameters = {"scope": "all", "size": 1, "maxSize": 10, "includeRejected": True}
        before = self.ok(ex, "queue.build", parameters)
        data = ex.stored_json(before["requestId"], "queue.json")
        package = data["packages"][0]
        n = next(n for n in (1, 2, 3) if package["members"][0]["id"] == pid(n))
        # An older ordinary claim is not revoked, and the same proposition is
        # omitted from new allocation even if its package has a different ID.
        ordinary, fence = self.claim(ex, [n], session=SESSION_B)
        blocked = self.send(ex, self.request("claims.claim", {
            "packageId": package["packageId"], "queueRequestId": before["requestId"], "role": "REVIEWER"}))
        self.assertEqual(blocked["status"], "CONFLICT")
        after = self.ok(ex, "queue.build", parameters)
        self.assertEqual(after["result"]["allocation"]["activeExcluded"], 1)
        self.assertNotIn(pid(n), {m["id"] for k in ex.stored_json(after["requestId"], "queue.json")["packages"]
                                  for m in k["members"]})
        self.ok(ex, "claims.release", {"packageId": ordinary["packageId"], "fence": fence}, SESSION_B)
        claimed = self.ok(ex, "claims.claim", {"packageId": package["packageId"],
                            "queueRequestId": before["requestId"], "role": "REVIEWER"})
        self.assertTrue(claimed["result"]["claim"]["exclusiveLR7C"])
        qid, normal = self.define(ex, [n], SESSION_B)
        overlap = self.send(ex, self.request("claims.claim", {"packageId": normal["packageId"],
                            "queueRequestId": qid, "role": "REVIEWER"}, SESSION_B))
        self.assertEqual(overlap["status"], "CONFLICT")

    def test_explicit_package_claim_and_digest_lookup_skip_full_projection(self):
        ex = self.runner()
        expected = ex.snapshot(False)
        ex._snapshots.clear()
        ex._snapshot_fn = None
        with mock.patch.object(ex, "snapshot", side_effect=AssertionError("full projection not needed")), \
                mock.patch.object(queue.review_module(), "read", wraps=queue.review_module().read) as read:
            qid, package = self.define(ex, [1, 2])
            self.assertEqual(package["baseCommit"], expected["baseCommit"])
            self.assertEqual(package["members"], [
                {"id": pid(n), "digest": expected["records"][pid(n)]["digest"]} for n in (1, 2)])
            claimed = self.ok(ex, "claims.claim", {"packageId": package["packageId"],
                              "role": "REVIEWER", "queueRequestId": qid})
            self.assertTrue(claimed["result"]["leaseUsable"])
            digests = self.ok(ex, "validate.digests", {"propositionIds": [pid(1), pid(99)]})["result"]
            self.assertEqual(digests["digests"], {pid(1): expected["records"][pid(1)]["digest"], pid(99): None})
            self.assertEqual(read.call_count, 2)

    def test_explicit_claim_rejects_stale_digest_on_new_executor(self):
        ex = self.runner()
        qid, package = self.define(ex, [1])
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", prop(1, "Changed legal wording"))
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-m", "change proposition")
        git(self.seed, "push", "origin", "main")
        fresh = self.runner()
        fresh._snapshot_fn = None
        with mock.patch.object(fresh, "snapshot", side_effect=AssertionError("full projection not needed")):
            refused = self.send(fresh, self.request("claims.claim", {"packageId": package["packageId"],
                              "role": "REVIEWER", "queueRequestId": qid}))
        self.assertEqual((refused["status"], refused["errors"][0]["code"]), ("STALE", "PACKAGE_STALE"))
        self.assertEqual(fresh.ledger_factory().load()["claims"], [])

    def test_targeted_digest_lookup_fails_closed_for_misnamed_record(self):
        ex = self.runner()
        ex._snapshot_fn = None
        write_json(ex.root / queue.PROP_DIR / f"{pid(1)}.json", prop(2))
        with self.assertRaisesRegex(claims.LedgerError, "misnamed proposition"):
            ex.member_digests([pid(1)])

    def test_sparse_preflight_then_materialize_pinned_corpus(self):
        ex = self.runner()
        head = git(ex.root, "rev-parse", "HEAD")
        git(ex.root, "sparse-checkout", "set", "scripts")
        self.assertFalse((ex.root / queue.PROP_DIR / f"{pid(1)}.json").exists())
        git(ex.root, "sparse-checkout", "set", "scripts", queue.PROP_DIR)
        self.assertTrue((ex.root / queue.PROP_DIR / f"{pid(1)}.json").is_file())
        self.assertFalse((ex.root / queue.SOURCES).exists())
        git(ex.root, "sparse-checkout", "disable")
        self.assertTrue((ex.root / queue.SOURCES).is_file())
        self.assertEqual(git(ex.root, "rev-parse", "HEAD"), head)

    def test_status_uses_one_pinned_ledger_snapshot(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        led = ex.ledger_factory()
        with mock.patch.object(led, "load", wraps=led.load) as loads, \
                mock.patch.object(ex, "ledger_factory", return_value=led):
            status = self.ok(ex, "claims.status", {"packageId": package["packageId"]})["result"]
            self.assertEqual(loads.call_count, 1)
        self.assertEqual(status["status"]["live"][0]["fence"], fence)
        self.assertEqual(status["ownClaims"][0]["fence"], fence)
        self.assertEqual(status["summary"]["states"]["CLAIMED"], 1)

    def test_claim_renew_release_and_fencing(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1, 2])
        status = self.ok(ex, "claims.status", {"packageId": package["packageId"]})["result"]
        self.assertEqual(status["status"]["live"][0]["fence"], fence)
        stale = self.send(ex, self.request("claims.renew", {"packageId": package["packageId"], "fence": fence + 7}))
        self.assertEqual(stale["status"], "CONFLICT")
        self.ok(ex, "claims.renew", {"packageId": package["packageId"], "fence": fence, "ttl": 7200})
        self.ok(ex, "claims.release", {"packageId": package["packageId"], "fence": fence})
        _, again = self.claim(ex, [1, 2])
        self.assertGreater(again, fence)
        old = self.send(ex, self.request("claims.complete", {"packageId": package["packageId"], "fence": fence}))
        self.assertEqual(old["status"], "CONFLICT")
        self.ok(ex, "claims.complete", {"packageId": package["packageId"], "fence": again})

    def test_improver_claims_are_exclusive_across_concurrent_runs(self):
        a, b = self.runner(), self.runner()
        qa, pa = self.define(a, [1, 2], SESSION_A)
        qb, pb = self.define(b, [2, 3], SESSION_B)
        out = {}

        def go(name, ex, qid, package, session):
            out[name] = self.send(ex, self.request("claims.claim", {"packageId": package["packageId"],
                                                                    "role": "IMPROVER", "queueRequestId": qid},
                                                   session))

        threads = [threading.Thread(target=go, args=("a", a, qa, pa, SESSION_A)),
                   threading.Thread(target=go, args=("b", b, qb, pb, SESSION_B))]
        for t in threads:
            t.start()
        for t in threads:
            t.join()
        self.assertEqual(sorted(r["status"] for r in out.values()), ["CONFLICT", "OK"])

    def test_rejected_record_requires_finding_bound_remediation_claim(self):
        rejected = prop(1)
        rejected["review"] = {"decision": "REJECTED"}
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", rejected)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-qm", "synthetic formal rejection")
        git(self.seed, "push", "-q", "origin", "main")
        ex = self.runner()
        qid, ordinary = self.define(ex, [1, 2])
        args = {"packageId": ordinary["packageId"], "queueRequestId": qid, "role": "IMPROVER"}
        refused = self.send(ex, self.request("claims.claim", args))
        self.assertEqual((refused["status"], refused["errors"][0]["code"]),
                         ("CONFLICT", "REMEDIATION_CLAIM_REQUIRED"))
        self.assertEqual(ex.ledger_factory().load()["claims"], [])

        # The optimized explicit-package path must check the formal decision
        # without materializing the full corpus.
        targeted = self.runner()
        targeted._snapshot_fn = None
        with mock.patch.object(targeted, "snapshot", side_effect=AssertionError("full projection not needed")):
            refused = self.send(targeted, self.request("claims.claim", args))
        self.assertEqual(refused["errors"][0]["code"], "REMEDIATION_CLAIM_REQUIRED")

        # Ordinary LR5 still excludes the rejection; independent review remains allowed.
        plan = self.ok(ex, "improvement.plan", {"packageId": ordinary["packageId"], "queueRequestId": qid})
        self.assertEqual(plan["result"]["counts"]["EXCLUDED"], 1)
        self.assertEqual(self.ok(ex, "claims.claim", dict(args, role="REVIEWER"))["status"], "OK")

    def test_legacy_improver_cannot_submit_after_formal_rejection(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], "IMPROVER")
        rejected = prop(1)
        rejected["review"] = {"decision": "REJECTED"}
        # Formal decisions are deliberately excluded from the semantic digest.
        self.assertEqual(DIGEST(rejected), self.digest(1))
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", rejected)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-qm", "synthetic formal rejection during lease")
        git(self.seed, "push", "-q", "origin", "main")
        fresh = self.runner()
        corrected = dict(rejected, title="synthetic attempted correction")
        edit = dict(item(1, self.digest(1), "CORRECT"), outputSha256=DIGEST(corrected))
        refused = self.send(fresh, self.request("submit.result", {"fence": fence,
                            "result": result(package["packageId"], "IMPROVEMENT", SESSION_A, [edit]),
                            "propositions": {pid(1): corrected}}))
        self.assertEqual((refused["status"], refused["errors"][0]["code"]),
                         ("CONFLICT", "REMEDIATION_CLAIM_REQUIRED"))
        self.assertEqual(fresh.store.list("submissions"), [])
        self.assertEqual(fresh.ledger_factory().load()["claims"][0]["fence"], fence)
        self.assertEqual(fresh.ledger_factory().load()["claims"][0]["state"], "CLAIMED")
        self.ok(fresh, "claims.release", {"packageId": package["packageId"], "fence": fence})

    def test_remediation_plan_claim_binds_findings_and_enforces_atomic_exclusivity(self):
        rejected = prop(1)
        rejected["review"] = {"decision": "REJECTED"}
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", rejected)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-qm", "synthetic rejected record")
        git(self.seed, "push", "-q", "origin", "main")
        ex = self.runner()
        qid, parent = self.define(ex, [1])
        digest = self.digest(1)
        finding = {"id": "f1", "severity": "MAJOR", "resolution": "OPEN", "code": "MODALITY",
                   "path": "/action", "explanation": "Synthetic material defect"}
        ref = queue.RESULTS + "/synthetic.json"
        reviewed = {"phase": "INITIAL_REVIEW", "blocked": [],
                    "items": [{"propositionId": pid(1), "inputSha256": digest,
                               "disposition": "CORRECT", "findings": [finding]}]}
        assessment = {"propositionId": pid(1), "propositionDigest": digest, "resultReference": ref,
                      "resultSha256": queue.sha(reviewed), "dimensions": {}, "productRelevance": {}}
        aid = quality.assessment_id(assessment)
        files = {ref: reviewed, quality.ASSESSMENTS + "/" + aid + ".json": assessment}

        def planner(_root, snap, package, selected, as_of, ledger, now, **_):
            # Real deterministic planner with a synthetic already-validated
            # projection, then real request receipts and Git-backed lease CAS.
            projection = {"baseCommit": snap["baseCommit"], "asOf": as_of,
                          "invalidAssessments": [], "invalidResults": [],
                          "records": [{"propositionId": pid(1), "propositionDigest": digest, "conflicts": [],
                                       "dimensions": {"correctness": "INCORRECT"},
                                       "productRelevance": {"construction": "DIRECT"},
                                       "assessments": [{"id": aid, "asOf": as_of, "staleReasons": [],
                                                        "resultReference": ref, "findingSubcodes": [
                                                            {"findingId": "f1", "subcode": "INCORRECT_INTERPRETATION"}]}]}]}
            inventory = {"baseCommit": snap["baseCommit"], "summary": {"invalidResultFiles": 0, "reconciled": True},
                         "records": [{"propositionId": pid(1), "currentDigest": digest,
                                      "sourceRegistryIssues": [], "unresolvedDependencies": [],
                                      "missingEvidence": {"noEvidenceRecorded": False}}]}
            return remote.improvement.remediation_plan(dict(snap, results=[(ref, reviewed)]),
                       package, selected, projection, inventory, files.__getitem__, ledger, now)

        with mock.patch.object(remote.improvement, "plan_rejected", side_effect=planner):
            plan = self.ok(ex, "remediation.plan", {"packageId": parent["packageId"],
                           "queueRequestId": qid, "selectedIds": [pid(1)], "asOf": "2026-12-12"})
            self.assertEqual(plan["result"]["counts"], {"IMPROVE": 1, "RECHECK": 0})
            package = plan["result"]["packages"][0]
            args = {"packageId": package["packageId"], "queueRequestId": plan["requestId"], "role": "IMPROVER"}
            wrong_role = self.send(ex, self.request("claims.claim", dict(args, role="REVIEWER")))
            self.assertEqual(wrong_role["status"], "INVALID")
            lease = self.ok(ex, "claims.claim", args)["result"]
            self.assertTrue(lease["leaseUsable"])
            self.assertEqual(lease["claim"]["findingTargets"], package["findingTargets"])
            self.assertEqual(lease["claim"]["findingTargetsSha256"], queue.sha(package["findingTargets"]))
            # A reviewer arriving after the planning snapshot cannot overlap.
            overlap = self.send(ex, self.request("claims.claim", {"packageId": parent["packageId"],
                                "queueRequestId": qid, "role": "REVIEWER"}, SESSION_B))
            self.assertEqual(overlap["status"], "CONFLICT")
            self.ok(ex, "claims.release", {"packageId": package["packageId"], "fence": lease["fence"]})
            reviewer = self.ok(ex, "claims.claim", {"packageId": parent["packageId"],
                               "queueRequestId": qid, "role": "REVIEWER"}, SESSION_B)["result"]
            blocked = self.send(ex, self.request("claims.claim", args))
            self.assertEqual(blocked["errors"][0]["code"], "REMEDIATION_HANDOFF_CHANGED")
            # Simulate the race between a successful replan and ledger CAS.
            with self.assertRaises(claims.ConflictError):
                ex.ledger_factory().claim(package, SESSION_A, "IMPROVER", 3600)
            self.ok(ex, "claims.release", {"packageId": parent["packageId"], "fence": reviewer["fence"]}, SESSION_B)
            again = self.ok(ex, "claims.claim", args)["result"]
            self.assertGreater(again["fence"], lease["fence"])
            self.ok(ex, "claims.release", {"packageId": package["packageId"], "fence": again["fence"]})
        self.assertEqual(ex.snapshot(False)["raw"][pid(1)], rejected)
        self.assertEqual(ex.store.list("submissions"), [])

    def test_expired_lease_refuses_the_old_holder(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], ttl=60)
        self.clock.advance(120)
        submitted = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1))])}))
        self.assertEqual(submitted["errors"][0]["code"], "LEASE_EXPIRED")
        renewed = self.send(ex, self.request("claims.renew", {"packageId": package["packageId"], "fence": fence}))
        self.assertEqual(renewed["status"], "CONFLICT")

    def test_claim_view_never_returns_a_successor_or_expired_attempt(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], ttl=60)
        package_id = package["packageId"]
        led = ex.ledger_factory()
        self.assertEqual(ex.claim_view(led, package_id, SESSION_A, fence)["fence"], fence)
        self.clock.advance(61)
        self.assertIsNone(ex.claim_view(led, package_id, SESSION_A, fence))
        _, successor = self.claim(ex, [1])
        self.assertGreater(successor, fence)
        self.assertIsNone(ex.claim_view(led, package_id, SESSION_A, fence))
        self.assertEqual(ex.claim_view(led, package_id, SESSION_A, successor)["fence"], successor)

    def test_renew_response_does_not_expose_reacquired_claim(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], ttl=60)
        package_id = package["packageId"]
        original_view = ex.claim_view

        def replaced_before_read(led, ident, session, expected_fence):
            self.clock.advance(121)
            _, successor = self.claim(self.runner(), [1])
            self.assertGreater(successor, fence)
            self.assertEqual(expected_fence, fence)
            return original_view(led, ident, session, expected_fence)

        body = self.request("claims.renew", {"packageId": package_id, "fence": fence, "ttl": 120})
        with mock.patch.object(ex, "claim_view", side_effect=replaced_before_read):
            response = self.send(ex, body)
        self.assertEqual(response["status"], "OK", response["errors"])
        self.assertIsNone(response["result"]["claim"])
        live = ex.ledger_factory().live()
        self.assertEqual(len(live), 1)
        self.assertGreater(live[0]["fence"], fence)

    def test_interrupted_run_is_replayed_without_a_second_claim(self):
        ex = self.runner()
        qid, package = self.define(ex, [1])
        body = self.request("claims.claim", {"packageId": package["packageId"], "role": "REVIEWER",
                                             "queueRequestId": qid})
        lost, _ = ex.process(json.dumps(body).encode(), f"{body['requestId']}.json", SESSION_A)  # crash: no response
        response = self.send(self.runner(), body)
        self.assertEqual(response["status"], "OK")
        self.assertTrue(response["result"]["replayed"])
        self.assertEqual(response["result"]["fence"], lost["result"]["fence"])
        self.assertEqual(response["result"]["claim"], lost["result"]["claim"])
        self.assertTrue(response["result"]["leaseUsable"])
        self.assertEqual(len(ex.ledger_factory().load()["claims"]), 1)

    def test_interrupted_claim_replay_cannot_return_reclaimed_fence(self):
        ex = self.runner()
        qid, package = self.define(ex, [1])
        body = self.request("claims.claim", {"packageId": package["packageId"], "role": "REVIEWER",
                                             "queueRequestId": qid, "ttl": 60})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        old_fence = lost["result"]["fence"]
        self.clock.advance(61)
        _, new_fence = self.claim(self.runner(), [1])
        self.assertGreater(new_fence, old_fence)
        before = ex.ledger_factory().load()
        replay = self.send(self.runner(), body)
        self.assertEqual((replay["status"], replay["errors"][0]["code"]),
                         ("CONFLICT", "REPLAY_LEASE_INACTIVE"))
        self.assertEqual(replay["result"]["fence"], old_fence)
        self.assertEqual(replay["result"]["currentState"], "QUEUED")
        self.assertFalse(replay["result"]["leaseUsable"])
        self.assertIsNone(replay["result"]["claim"])
        self.assertEqual(ex.ledger_factory().load(), before)
        self.assertIsNone(ex.claim_view(ex.ledger_factory(), package["packageId"], SESSION_A, old_fence))
        self.assertEqual(ex.claim_view(ex.ledger_factory(), package["packageId"], SESSION_A,
                                       new_fence)["fence"], new_fence)

    def test_interrupted_renewal_replay_after_expiration_without_reap(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], ttl=60)
        body = self.request("claims.renew", {"packageId": package["packageId"], "fence": fence, "ttl": 60})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        before = ex.ledger_factory().load()
        self.clock.advance(61)
        replay = self.send(self.runner(), body)
        self.assertEqual((replay["status"], replay["errors"][0]["code"]),
                         ("CONFLICT", "REPLAY_LEASE_INACTIVE"))
        self.assertEqual(replay["result"]["fence"], fence)
        self.assertIsNone(replay["result"]["claim"])
        self.assertEqual(ex.ledger_factory().load(), before)

    def test_interrupted_expiration_replays_only_original_requeued_claims(self):
        ex = self.runner()
        first, fence = self.claim(ex, [1], ttl=60)
        second, _ = self.claim(ex, [2], ttl=120)
        self.clock.advance(61)
        body = self.request("claims.expire", {})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        self.assertEqual(lost["result"]["requeued"],
                         [{"packageId": first["packageId"], "session": SESSION_A, "fence": fence}])
        self.clock.advance(60)
        before = ex.ledger_factory().load()
        recovered = self.send(self.runner(), body)
        self.assertEqual(recovered["result"], lost["result"])
        self.assertEqual(ex.ledger_factory().load(), before)
        self.assertEqual(ex.ledger_factory().status()["expired"][0]["packageId"], second["packageId"])
        fresh = self.ok(self.runner(), "claims.expire", {})
        self.assertEqual(fresh["result"]["requeued"][0]["packageId"], second["packageId"])

    def test_interrupted_noop_expiration_does_not_reap_future_leases(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], ttl=60)
        body = self.request("claims.expire", {})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        self.assertEqual(lost["result"]["requeued"], [])
        self.clock.advance(61)
        before = ex.ledger_factory().load()
        recovered = self.send(self.runner(), body)
        self.assertEqual(recovered["result"], lost["result"])
        self.assertEqual(ex.ledger_factory().load(), before)
        self.assertEqual(ex.ledger_factory().status()["expired"][0]["fence"], fence)

    def test_expiration_receipt_rejects_reused_request_id(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        body = self.request("claims.expire", {})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        before = ex.ledger_factory().load()
        changed = {**body, "operation": "claims.renew",
                   "parameters": {"packageId": package["packageId"], "fence": fence}}
        response, _ = ex.process(json.dumps(changed).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual((response["status"], response["errors"][0]["code"]),
                         ("CONFLICT", "REQUEST_ID_REUSED"))
        changed = {**body, "createdAt": "2026-12-12T09:01:00Z"}
        response, _ = ex.process(json.dumps(changed).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual((response["status"], response["errors"][0]["code"]),
                         ("CONFLICT", "REQUEST_ID_REUSED"))
        self.assertEqual(ex.ledger_factory().load(), before)

    def test_interrupted_renewal_does_not_extend_lease_twice(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], ttl=60)
        body = self.request("claims.renew", {"packageId": package["packageId"], "fence": fence, "ttl": 120})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        before = ex.ledger_factory().load()
        self.clock.advance(30)
        recovered = self.send(self.runner(), body)
        self.assertEqual(recovered["status"], "OK", recovered["errors"])
        self.assertTrue(recovered["result"]["replayed"])
        self.assertTrue(recovered["result"]["leaseUsable"])
        self.assertEqual(recovered["result"]["claim"], lost["result"]["claim"])
        self.assertEqual(ex.ledger_factory().load(), before)
        claim, event = ex.ledger_factory().find_request(body["requestId"])
        self.assertEqual(event["from"], event["to"])
        self.assertEqual(event["reason"], "lease renewed")
        self.assertEqual(claim["fence"], fence)

    def test_same_request_race_replays_after_preflight_miss(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        body = self.request("claims.complete", {"packageId": package["packageId"], "fence": fence})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        before = ex.ledger_factory().load()
        real_replayed = remote.replayed
        calls = []

        def missed_once(*args):
            calls.append(1)
            return real_replayed(*args) if len(calls) > 1 else None

        with mock.patch.object(remote, "replayed", side_effect=missed_once):
            recovered = self.send(self.runner(), body)
        self.assertEqual(recovered["status"], "OK", recovered["errors"])
        self.assertTrue(recovered["result"]["replayed"])
        self.assertEqual(ex.ledger_factory().load(), before)

    def test_reused_request_id_with_changed_payload_is_refused(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        body = self.request("claims.renew", {"packageId": package["packageId"], "fence": fence, "ttl": 120})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        before = ex.ledger_factory().load()
        changed = {**body, "parameters": {**body["parameters"], "ttl": 600}}
        recovered = self.send(self.runner(), changed)
        self.assertEqual((recovered["status"], recovered["errors"][0]["code"]),
                         ("CONFLICT", "REQUEST_ID_REUSED"))
        self.assertEqual(ex.ledger_factory().load(), before)

    def test_exhausted_claim_contention_leaves_original_request_retryable(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        body = self.request("claims.complete", {"packageId": package["packageId"], "fence": fence})
        raw = json.dumps(body).encode()
        with mock.patch.object(claims.Ledger, "retrying", side_effect=claims.PushRejected("contention")):
            with self.assertRaises(claims.LedgerError):
                ex.answer(raw, body["requestId"] + ".json", SESSION_A)
        self.assertFalse(ex.store.exists(remote.response_path(body["requestId"])))
        recovered = self.send(self.runner(), body)
        self.assertEqual(recovered["status"], "OK", recovered["errors"])

    def test_claim_of_a_changed_package_is_stale(self):
        ex = self.runner()
        qid, package = self.define(ex, [1])
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", prop(1, "changed claim"))
        git(self.seed, "commit", "--quiet", "-am", "edit")
        git(self.seed, "push", "--quiet", "origin", "main")
        response = self.send(self.runner(), self.request("claims.claim", {
            "packageId": package["packageId"], "role": "REVIEWER", "queueRequestId": qid}))
        self.assertEqual(response["status"], "STALE")

    def test_infrastructure_failure_leaves_the_request_unanswered(self):
        ex = self.runner()
        body = self.request("claims.status", {})

        def broken():
            raise claims.LedgerError("remote unreachable")

        ex.ledger_factory = broken
        with self.assertRaises(claims.LedgerError):
            ex.answer(json.dumps(body).encode(), f"{body['requestId']}.json", SESSION_A)
        self.assertFalse(ex.store.exists(remote.response_path(body["requestId"])))
        self.assertEqual(self.send(self.runner(), body)["status"], "OK")


    def test_response_blob_transport_failure_is_not_missing_dependency(self):
        ex = self.runner()
        qid, package = self.define(ex, [1])
        request = self.request("claims.claim", {
            "packageId": package["packageId"], "role": "REVIEWER", "queueRequestId": qid})
        target = remote.response_path(qid)
        original = ex.store.git

        def unavailable(*args, **kwargs):
            if args[0] == "show" and args[1].endswith(":" + target):
                if kwargs.get("check", True):
                    raise claims.LedgerError("injected partial-clone blob fetch failure")
                return subprocess.CompletedProcess(args, 1, b"", b"transport failed")
            return original(*args, **kwargs)

        with mock.patch.object(ex.store, "git", side_effect=unavailable):
            with self.assertRaises(claims.LedgerError):
                self.send(ex, request)
        self.assertFalse(ex.store.exists(remote.response_path(request["requestId"])))
        recovered = self.send(self.runner(), request)
        self.assertEqual(recovered["status"], "OK", recovered["errors"])

    def test_store_retries_immutable_blob_once_and_preserves_absence(self):
        ex = self.runner()
        target = "responses/synthetic.json"
        ex.store.write({target: b"{}"}, "synthetic response")
        original = ex.store.git
        attempts = []

        def once(*args, **kwargs):
            if args[0] == "show" and args[1].endswith(":" + target):
                attempts.append(args)
                if len(attempts) == 1:
                    return subprocess.CompletedProcess(args, 1, b"", b"temporary failure")
            return original(*args, **kwargs)

        with mock.patch.object(ex.store, "git", side_effect=once):
            self.assertEqual(ex.store.read(target), b"{}")
        self.assertEqual(len(attempts), 2)
        self.assertIsNone(ex.store.read("responses/absent.json"))

    def test_response_tree_failure_prevents_execution_until_recovery(self):
        ex = self.runner()
        ex.store.write({"responses/synthetic.json": b"{}"}, "synthetic response")
        request = self.request("claims.status", {})
        original = ex.store.git

        def unavailable(*args, **kwargs):
            if args[0] == "ls-tree":
                if kwargs.get("check", True):
                    raise claims.LedgerError("injected tree retrieval failure")
                return subprocess.CompletedProcess(args, 1, b"", b"tree unavailable")
            return original(*args, **kwargs)

        with mock.patch.object(ex.store, "git", side_effect=unavailable):
            with mock.patch.object(ex, "process", wraps=ex.process) as process:
                with self.assertRaises(claims.LedgerError):
                    self.send(ex, request)
                process.assert_not_called()
        self.assertFalse(ex.store.exists(remote.response_path(request["requestId"])))
        recovered = self.send(self.runner(), request)
        self.assertEqual(recovered["status"], "OK", recovered["errors"])


HEX = "c" * 64


class AssessmentTest(Fixture):
    """LR7 quality assessments ride along with a review result and are published with it, append-only."""

    def setUp(self):
        super().setUp()
        for rel in ("docs/legal-knowledge/review/quality-assessment.schema.json",
                    "docs/legal-knowledge/review/quality-domains.json",
                    "docs/legal-knowledge/review/temporal-attestation.schema.json"):
            (self.seed / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(HERE.parent / rel, self.seed / rel)
        shutil.copytree(HERE.parent / "docs/legal-knowledge/review/policy", self.seed / "docs/legal-knowledge/review/policy")
        for n in (1, 2, 3):
            write_json(self.seed / queue.PROP_DIR / f"{pid(n)}.json", self.prop(n))
        (self.seed / queue.SOURCES).write_text(json.dumps({"id": "src-a", "sha256": HEX, "authority": "LEGISLATION",
                                                         "status": "VERIFIED"}) + "\n")
        passages = self.seed / "docs/legal-knowledge/generated/passages/src-a.jsonl"
        passages.parent.mkdir(parents=True, exist_ok=True)
        passages.write_text("".join(json.dumps({"id": "p-" + f"{n:024x}", "source": "src-a",
                                              "sourceSha256": HEX, "versionId": "", "status": "VERIFIED",
                                              "authority": "LEGISLATION"}) + "\n" for n in (1, 2, 3)))
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "quality contract")
        git(self.seed, "push", "--quiet", "origin", "main")

    def prop(self, n):
        p = prop(n)
        p["evidence"][0]["sourceSha256"] = HEX
        return p

    def digest(self, n):
        return DIGEST(self.prop(n))

    def review(self, package, findings=()):
        finding = {"id": "f1", "code": "RELEVANCE", "severity": "MAJOR", "resolution": "OPEN",
                   "path": "/actor", "explanation": "Outside the construction scope (synthetic)"}
        r = result(package["packageId"], "FINAL_REVIEW", SESSION_B,
                   [item(1, self.digest(1), "REJECT", findings or [finding])])
        r.update(schemaVersion="1.1.0", protocolVersion="1.1.0", policyVersion="2.1.0")
        return r

    def assessment(self, review, **dims):
        name = f"{queue.RESULTS}/" + remote.results_mod.RESULT_NAME.format(
            package=review["packageId"], phase="FINAL_REVIEW", session=SESSION_B)
        dim = {"value": "IRRELEVANT", "rationale": "Synthetic fixture only", "reviewedScope": "Example facts",
               "evidenceRefs": ["e1"], "missingSources": []}
        return {"schemaVersion": "1.0.0", "propositionId": pid(1), "propositionDigest": self.digest(1),
                "digestVersion": protocol.DIGEST_VERSION, "dependencyDigests": {}, "sourceDigests": {"src-a": HEX},
                "policyVersion": "2.1.0", "asOf": "2026-12-12", "reviewerSession": SESSION_B,
                "resultReference": name, "resultSha256": queue.sha(review), "provenance": "INDEPENDENT_SEMANTIC",
                "dimensions": dims, "productRelevance": {"construction": dim},
                "findingSubcodes": [{"findingId": "f1", "subcode": "OUTSIDE_PRODUCT_SCOPE"}]}

    def test_lr7c_queue_suppresses_accepted_reassessment_across_sessions_and_days(self):
        ex = self.runner()
        parameters = {"scope": "all", "size": 1, "maxSize": 10, "includeRejected": True}
        original = self.ok(ex, "queue.build", parameters)
        package = next(k for k in ex.stored_json(original["requestId"], "queue.json")["packages"]
                       if [m["id"] for m in k["members"]] == [pid(1)])
        old, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(old)
        dims = {k: {"value": value, "rationale": "Synthetic unresolved dimension",
                    "reviewedScope": "Synthetic facts", "evidenceRefs": ["e1"], "missingSources": []}
                for k, value in quality.UNKNOWN.items()}
        assessment = dict(self.assessment(review, **dims), lifecycleStage="REASSESSMENT")
        submitted = self.ok(ex, "submit.result", {"fence": fence, "result": review,
                            "assessments": [assessment]}, SESSION_B)
        self.ok(ex, "claims.complete", {"packageId": old["packageId"], "fence": fence,
                    "submissionRequestId": submitted["requestId"]}, SESSION_B)
        with mock.patch.object(ex.store, "prefetch_paths", wraps=ex.store.prefetch_paths) as hydrate:
            updated = self.ok(ex, "queue.build", parameters)
        self.assertEqual({call.kwargs["purpose"] for call in hydrate.call_args_list},
                         {"lr7c-markers", "lr7c-receipts", "lr7c-assessments"})
        self.assertEqual(updated["result"]["allocation"]["sameDayReassessmentsExcluded"], 1)
        self.assertEqual(updated["result"]["allocation"]["acceptedReassessmentsExcluded"], 1)
        self.clock.advance(24 * 3600)
        fresh = self.runner()
        fresh._snapshot_fn = None
        wanted = {pid(1)}
        with mock.patch.object(fresh, "snapshot", wraps=fresh.snapshot) as projection:
            covered = remote.staged_lr7c_coverage(fresh, None, wanted, digests=fresh.member_digests(wanted))
            self.assertEqual(covered, wanted)
            projection.assert_called_once_with(False)
        fresh = self.runner()
        updated = self.ok(fresh, "queue.build", parameters)
        counts = updated["result"]["allocation"]
        self.assertEqual(counts["sameDayReassessmentsExcluded"], 0)
        self.assertEqual(counts["historicalReassessmentsExcluded"], 1)
        self.assertEqual(counts["acceptedReassessmentsExcluded"], 1)
        self.assertNotIn(pid(1), {m["id"] for k in fresh.stored_json(updated["requestId"], "queue.json")["packages"]
                                  for m in k["members"]})
        retry = self.send(fresh, self.request("claims.claim", {"packageId": package["packageId"],
                             "queueRequestId": original["requestId"], "role": "REVIEWER"}))
        self.assertEqual(retry["errors"][0]["code"], "LR7C_ALREADY_REASSESSED")
        # Intentional independent follow-up is still available.
        self.claim(fresh, [1], session=SESSION_A)

    def test_lr7c_prepared_pool_rechecks_historical_coverage_and_refills_around_it(self):
        ex = self.runner()
        old, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(old)
        dims = {k: {"value": value, "rationale": "Synthetic unresolved dimension",
                    "reviewedScope": "Synthetic facts", "evidenceRefs": ["e1"], "missingSources": []}
                for k, value in quality.UNKNOWN.items()}
        assessment = dict(self.assessment(review, **dims), lifecycleStage="REASSESSMENT")
        submitted = self.ok(ex, "submit.result", {"fence": fence, "result": review,
                            "assessments": [assessment]}, SESSION_B)
        self.ok(ex, "claims.complete", {"packageId": old["packageId"], "fence": fence,
                    "submissionRequestId": submitted["requestId"]}, SESSION_B)
        self.clock.advance(24 * 3600)
        fresh = self.runner()

        def refill(runner):
            self.clock.advance(1)
            return self.send(runner, self.request("queue.preparePool", {"target": 20},
                             remote.PREPARED_POOL_SESSION, baseCommit=runner.head()))

        # Simulate a current-day manifest prepared by the earlier allocation
        # implementation, before historical coverage was enforced.
        with mock.patch.object(remote, "staged_lr7c_coverage", return_value=set()):
            old_pool = refill(fresh)
        self.assertEqual(old_pool["status"], "OK", old_pool["errors"])
        self.assertIn(pid(1), {m["id"] for e in old_pool["result"]["entries"]
                               for m in e["package"]["members"]})
        available = remote.pool_available(fresh, old_pool["result"], fresh.ledger_factory().load())
        self.assertNotIn(pid(1), {m["id"] for e in available for m in e["package"]["members"]})
        # The acquisition path must not trust the stale manifest.
        allocated = self.ok(self.runner(), "claims.nextPrepared", {})["result"]
        if allocated["claim"]:
            self.assertNotIn(pid(1), {m["id"] for m in allocated["claim"]["members"]})
        else:
            self.assertEqual(allocated["poolStatus"], "POOL_EMPTY")
        new_pool = refill(self.runner())
        self.assertEqual(new_pool["status"], "OK", new_pool["errors"])
        self.assertNotIn(pid(1), {m["id"] for e in new_pool["result"]["entries"]
                                  for m in e["package"]["members"]})

    def test_lr7c_historical_coverage_refreshes_store_and_reopens_on_source_drift(self):
        observer = self.runner()
        observer.store.refresh()
        ex = self.runner()
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(package)
        dims = {k: {"value": value, "rationale": "Synthetic unresolved dimension",
                    "reviewedScope": "Synthetic facts", "evidenceRefs": ["e1"], "missingSources": []}
                for k, value in quality.UNKNOWN.items()}
        assessment = dict(self.assessment(review, **dims), lifecycleStage="REASSESSMENT")
        submitted = self.ok(ex, "submit.result", {"fence": fence, "result": review,
                            "assessments": [assessment]}, SESSION_B)
        self.ok(ex, "claims.complete", {"packageId": package["packageId"], "fence": fence,
                    "submissionRequestId": submitted["requestId"]}, SESSION_B)
        self.clock.advance(24 * 3600)
        self.assertEqual(remote.staged_lr7c_coverage(observer, observer.snapshot(False), {pid(1)}), {pid(1)})
        self.change_source_digest()
        changed = self.runner()
        self.assertEqual(remote.staged_lr7c_coverage(changed, changed.snapshot(False), {pid(1)}), set())

    def test_pinned_assessment_context_reuses_static_inputs_and_keeps_stale_refusal(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(package)
        good = self.assessment(review)
        with mock.patch.object(quality, "index_passages", wraps=quality.index_passages) as passages, \
                mock.patch.object(quality, "dependency_incoming", wraps=quality.dependency_incoming) as incoming:
            for assessment, expected in ((dict(good, sourceDigests={"src-a": "d" * 64}), "STALE"),
                                         (dict(good, resultSha256="0" * 64), "INVALID"),
                                         (good, "OK")):
                response = self.send(ex, self.request("submit.result", {"fence": fence, "result": review,
                                                                       "assessments": [assessment]}, SESSION_B),
                                     SESSION_B)
                self.assertEqual(response["status"], expected, response["errors"])
            self.assertEqual(passages.call_count, 1)
            self.assertEqual(incoming.call_count, 1)

    def test_dependency_index_preserves_transitive_and_missing_bindings(self):
        raw = {"a": {"relationships": [{"type": "DEPENDS_ON", "target": "missing"}]},
               "b": {"relationships": [{"type": "EXCEPTION_TO", "target": "a"}]},
               "c": {"relationships": [{"type": "DEFINES", "target": "b"}]}}
        digests = {"a": "ha", "b": "hb", "c": "hc"}
        incoming = quality.dependency_incoming(raw)
        self.assertEqual(quality.dependencies(raw, digests, "a", incoming=incoming),
                         {"b": "hb", "c": "hc", "missing": None})
        for pid in raw:
            self.assertEqual(quality.dependencies(raw, digests, pid, ["unknown"], incoming=incoming),
                             quality.dependencies(raw, digests, pid, ["unknown"]))
        self.assertNotIn("unknown", incoming)

    def test_writer_index_matches_independence_oracle_including_successors(self):
        records = [
            {"phase": "IMPROVEMENT", "actor": {"sessionId": SESSION_A},
             "items": [{"propositionId": pid(1), "inputSha256": "old", "outputSha256": "new",
                        "successorIds": [pid(2)]}]},
            {"phase": "IMPROVEMENT", "actor": {"sessionId": SESSION_B},
             "items": [{"propositionId": pid(1), "inputSha256": "same", "outputSha256": "same"},
                       {"propositionId": pid(2), "inputSha256": "old", "outputSha256": "new"}]},
            {"phase": "FINAL_REVIEW", "actor": {"sessionId": SESSION_B}, "items": []},
        ]
        index = protocol.writer_index(records)
        for ident in (pid(1), pid(2), pid(3)):
            for digest in ("old", "new", "same", "unknown"):
                self.assertEqual(protocol.indexed_writers(index, ident, digest),
                                 protocol.writers(records, ident, digest))
        self.assertEqual(protocol.indexed_writers(index, pid(2), "unknown"), {SESSION_A})
        self.assertEqual(protocol.indexed_writers(index, pid(2), "new"), {SESSION_A, SESSION_B})

    def test_assessment_is_checked_staged_and_published(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(package)
        good = self.assessment(review)
        stale = dict(good, sourceDigests={"src-a": "d" * 64})
        refused = self.send(ex, self.request("submit.result", {"fence": fence, "result": review,
                                                               "assessments": [stale]}, SESSION_B), SESSION_B)
        self.assertEqual((refused["status"], refused["errors"][0]["code"]), ("STALE", "ASSESSMENT_NOT_FRESH"), refused["errors"])
        self.assertEqual(refused["result"]["expectedSourceDigests"], {"src-a": HEX})
        wrong = self.send(ex, self.request("submit.result", {"fence": fence, "result": review, "assessments": [
            dict(good, resultSha256="0" * 64)]}, SESSION_B), SESSION_B)
        self.assertEqual(wrong["errors"][0]["code"], "ASSESSMENT_INVALID")
        good["lifecycleStage"] = "CLASSIFICATION"
        mixed = self.send(ex, self.request("submit.result", {"fence": fence, "result": review, "assessments": [
            good, dict(good, lifecycleStage="REASSESSMENT")]}, SESSION_B), SESSION_B)
        self.assertEqual(mixed["status"], "INVALID", mixed["errors"])
        self.assertEqual(mixed["errors"][0]["code"], "ASSESSMENT_INVALID")
        submitted = self.send(ex, self.request("submit.result", {"fence": fence, "result": review,
                                                                 "assessments": [good]}, SESSION_B), SESSION_B)
        self.assertEqual(submitted["status"], "OK", submitted["errors"])
        qa = submitted["result"]["assessments"][0]
        self.assertEqual(qa, quality.assessment_id(good))
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [submitted["requestId"]]}, SESSION_B)
        files = git(self.origin, "ls-tree", "-r", "--name-only", published["result"]["branch"]).splitlines()
        self.assertIn(f"docs/legal-knowledge/review/assessments/{qa}.json", files)
        self.assertTrue(remote.publishable(f"docs/legal-knowledge/review/assessments/{qa}.json"))

    def change_source_digest(self):
        path = self.seed / queue.SOURCES
        row = json.loads(path.read_text())
        row["sha256"] = "d" * 64
        path.write_text(json.dumps(row) + "\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "concurrent source update")
        git(self.seed, "push", "--quiet", "origin", "main")

    def stage_review(self, ex):
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(package)
        return self.ok(ex, "submit.result", {"fence": fence, "result": review,
                                              "assessments": [self.assessment(review)]}, SESSION_B)

    def test_prepare_refuses_source_drift_after_submission(self):
        ex = self.runner()
        submitted = self.stage_review(ex)
        self.change_source_digest()
        response = self.send(ex, self.request("publish.prepare", {
            "submissionRequestIds": [submitted["requestId"]]}, SESSION_B))
        self.assertEqual(response["status"], "STALE", response)
        self.assertEqual(response["errors"][0]["code"], "PUBLICATION_EVIDENCE_BINDING_INVALID")
        self.assertEqual(response["result"]["stage"], "publish.prepare")
        self.assertTrue(any(b.get("sourceId") == "src-a" for b in response["result"]["blockers"]))
        branch = remote.PUBLISH_PREFIX + response["requestId"]
        self.assertEqual(git(self.origin, "branch", "--list", branch), "")

    def test_sync_refuses_source_drift_after_preparation(self):
        ex = self.runner()
        submitted = self.stage_review(ex)
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [submitted["requestId"]]}, SESSION_B)
        branch = published["result"]["branch"]
        before = git(self.origin, "rev-parse", branch)
        self.change_source_digest()
        response = self.send(self.runner(), self.request("publish.sync", {
            "publicationRequestId": published["requestId"]}, SESSION_B))
        self.assertEqual(response["status"], "STALE", response)
        self.assertEqual(response["result"]["stage"], "publish.sync")
        self.assertEqual(git(self.origin, "rev-parse", branch), before)

    def test_sync_withholds_only_the_assessment_of_a_changed_proposition(self):
        ex = self.runner()
        submitted = self.stage_review(ex)
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [submitted["requestId"]]}, SESSION_B)
        branch = published["result"]["branch"]
        path = self.seed / queue.PROP_DIR / f"{pid(1)}.json"
        row = json.loads(path.read_text())
        row["title"] = "Corrected on main after the review (synthetic)"
        write_json(path, row)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "concurrent correction")
        git(self.seed, "push", "--quiet", "origin", "main")
        synced = self.ok(self.runner(), "publish.sync", {"publicationRequestId": published["requestId"]}, SESSION_B)
        qa = f"{quality.ASSESSMENTS}/{submitted['result']['assessments'][0]}.json"
        review = f"{queue.RESULTS}/{submitted['result']['resultFile']}"
        withheld = synced["result"]["withheld"]
        self.assertEqual([(w["assessmentPath"], w["resultPath"]) for w in withheld], [(qa, review)])
        self.assertIn("PROPOSITION_DIGEST_CHANGED", {b["code"] for b in withheld[0]["blockers"]})
        # The review itself, with its objection, is published unchanged; the assessment stays staged as evidence.
        self.assertEqual(git(self.origin, "diff", "--name-only", "main", branch), review)
        self.assertIsNotNone(ex.store.read(f"submissions/{submitted['requestId']}/assessments/"
                                           f"{submitted['result']['assessments'][0]}.json"))

    def test_withholding_keeps_assessments_that_readiness_still_needs(self):
        results = [f"{queue.RESULTS}/lp-{c * 24}-FINAL_REVIEW-{SESSION_B}.json" for c in "ab"]
        sidecars = [f"{quality.ASSESSMENTS}/qa-{c * 64}.json" for c in "ab"]
        dependency = "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED"
        changed = "PROPOSITION_DIGEST_CHANGED"
        for name, owner in zip(sidecars, results):
            write_json(self.seed / name, {"resultReference": owner})
        for name in results:
            write_json(self.seed / name, {"phase": "FINAL_REVIEW", "items": []})
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "synthetic publication")

        def withheld(codes, paths=results + sidecars, objections=()):
            blockers = [{"code": code, "propositionId": pid(1),
                         "resultPath" if path in results else "assessmentPath": path}
                        for path, found in codes.items() for code in found]
            with mock.patch("legalfactory.quality.fresh_publication_blockers", return_value=blockers), \
                    mock.patch.object(remote, "live_objections", return_value=list(objections)):
                rows = remote.withhold_stale_reviews(self.runner(), self.seed, "origin/main", list(paths))
            left = [p for p in results + sidecars if (self.seed / p).is_file()]
            if rows:
                git(self.seed, "reset", "--quiet", "--hard", "HEAD~1")
            return sorted(set(results + sidecars) - set(left)), len(rows)

        for refused in (
                {sidecars[0]: ["SOURCE_DIGEST_CHANGED_OR_MISSING"]},  # the proposition itself is unchanged
                {sidecars[0]: ["DEPENDENCY_DIGEST_CHANGED_OR_MISSING"]},
                {sidecars[0]: [changed, "ASSESSMENT_INVALID"]},
                {results[0]: [dependency]},  # its own assessment is still current
                {results[0]: [dependency], sidecars[0]: [changed], sidecars[1]: ["PASSAGE_MISSING"]},
                {results[0]: ["SOURCE_SNAPSHOT_DIGEST_CHANGED"], sidecars[0]: [changed]},
                {results[0]: [dependency], results[1]: [dependency], sidecars[0]: [changed], sidecars[1]: [changed]}):
            self.assertEqual(withheld(refused), ([], 0), refused)
        self.assertEqual(withheld({sidecars[0]: [changed]}, objections=[pid(1)]), ([sidecars[0]], 1))
        outdated = {results[0]: [dependency], sidecars[0]: ["DEPENDENCY_DIGEST_CHANGED_OR_MISSING"]}
        self.assertEqual(withheld(outdated, objections=[pid(1)]), ([], 0))
        self.assertEqual(withheld(outdated), (sorted([results[0], sidecars[0]]), 2))
        # An assessment without its result, or any other kind of file, keeps the complete refusal.
        self.assertEqual(withheld({sidecars[0]: [changed]}, [results[1], *sidecars]), ([], 0))
        self.assertEqual(withheld({sidecars[0]: [changed]}, [*results, *sidecars, "other.json"]), ([], 0))

    def test_admission_reports_source_defect_without_refusing_review_claim(self):
        self.change_source_digest()
        ex = self.runner()
        defined = self.ok(ex, "packages.define", {"propositionIds": [pid(1)]}, SESSION_B)
        blockers = defined["result"]["evidenceBindingBlockers"]
        self.assertIn("SOURCE_DIGEST_CHANGED_OR_MISSING", {b["code"] for b in blockers})
        self.assertEqual(blockers[0]["sourceId"], "src-a")
        self.claim(ex, [1], session=SESSION_B)

    def test_asserted_missing_passage_refused_but_blocked_passage_allowed(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(package)
        missing = "p-" + "f" * 24
        review["items"][0]["passages"] = [{"passageId": missing, "outcome": "YIELDED_CLAIMS"}]
        refused = self.send(ex, self.request("submit.result", {"fence": fence, "result": review}, SESSION_B))
        self.assertEqual(refused["status"], "STALE", refused)
        self.assertEqual(refused["result"]["blockers"], [
            {"code": "PASSAGE_MISSING", "propositionId": pid(1), "passageId": missing}])
        review["items"][0]["passages"][0]["outcome"] = "BLOCKED"
        self.ok(ex, "submit.result", {"fence": fence, "result": review,
                                      "assessments": [self.assessment(review)]}, SESSION_B)

    def test_explicit_snapshot_mismatch_reports_source_and_digests(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(package)
        review["sourceSnapshot"] = [{"sourceId": "src-a", "sourceSha256": "d" * 64}]
        response = self.send(ex, self.request("submit.result", {"fence": fence, "result": review}, SESSION_B))
        self.assertEqual(response["status"], "STALE", response)
        self.assertIn({"code": "SOURCE_SNAPSHOT_DIGEST_CHANGED", "sourceId": "src-a",
                       "expectedDigest": HEX, "actualDigests": ["d" * 64]}, response["result"]["blockers"])

    def test_passage_shard_source_mismatch_refused(self):
        path = self.seed / "docs/legal-knowledge/generated/passages/src-a.jsonl"
        rows = [json.loads(line) for line in path.read_text().splitlines()]
        rows[0]["source"] = "incorrect-source"
        path.write_text("".join(json.dumps(row) + "\n" for row in rows))
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "contradictory passage metadata")
        git(self.seed, "push", "--quiet", "origin", "main")
        ex = self.runner()
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.review(package)
        response = self.send(ex, self.request("submit.result", {"fence": fence, "result": review}, SESSION_B))
        self.assertEqual(response["status"], "STALE", response)
        self.assertEqual(response["result"]["blockers"][0]["code"], "PASSAGE_SOURCE_BINDING_CHANGED")
        self.assertEqual(response["result"]["blockers"][0]["actualSourceId"], "incorrect-source")

    def test_new_assessment_gate_does_not_inspect_unrelated_historical_sidecars(self):
        historical = self.seed / quality.ASSESSMENTS / "qa-historical.json"
        write_json(historical, {"synthetic": "invalid legacy history"})
        self.assertEqual(quality.fresh_publication_blockers(self.seed, []), [])
        blockers = quality.fresh_publication_blockers(self.seed, [str(historical.relative_to(self.seed))])
        self.assertEqual(blockers[0]["code"], "ASSESSMENT_INVALID")

    def test_compact_temporal_candidates_only(self):
        from legalfactory import temporal_discovery

        as_of = "2026-12-19"
        gap = "TEMPORAL_COVERAGE_UNKNOWN"
        def item(n, **overrides):
            a = {"id": "qa-" + f"{n:064x}", "asOf": "2026-12-18",
                 "propositionDigest": HEX, "policyVersion": "2.1.0",
                 "sourceDigests": {"src-a": HEX}, "staleReasons": [gap],
                 "temporalValidity": {"reasons": [gap], "status": "REASSESS",
                                      "evaluatedAsOf": as_of, "reviewCompletedOn": "2026-12-18"}}
            return {**a, **overrides}

        def row(n, priority, assessments, **overrides):
            return {"propositionId": pid(n), "propositionDigest": HEX, "priority": priority,
                    "assessments": assessments, "evidenceValidation": "PASS",
                    "graphValidation": "PASS", **overrides}

        projection = {"asOf": as_of, "baseCommit": "a" * 40, "policyVersion": "2.1.0",
                      "corpusDigest": HEX, "sourceRegistryDigest": HEX,
                      "evidenceValidationPerformed": True, "invalidAssessments": [],
                      "summary": {"validAssessments": 10},
                      "records": [
                          row(3, "P2", [item(3)]),
                          row(1, "P0", [item(1), item(2, asOf="2026-12-17")]),
                          row(2, "P1", [item(4)]),
                          row(4, "P0", [item(5, propositionDigest="b" * 64)]),
                          row(5, "P0", [item(6, staleReasons=[gap, "LEGAL_TRANSITION_CROSSED"])]),
                          row(6, "P0", [item(7)], evidenceValidation="FAIL"),
                          row(7, "P1", [item(8, staleReasons=[])]),
                          row(8, "P1", [item(9, policyVersion="old")]),
                          row(9, "P0", [item(10, asOf=as_of)]),
                      ]}
        compact = temporal_discovery.discover(projection)
        self.assertEqual([r["propositionId"] for r in compact["candidates"]],
                         [pid(1), pid(2), pid(3)])
        self.assertEqual(compact["candidatePropositions"], 3)
        self.assertEqual(compact["candidateAssessments"], 4)
        self.assertEqual(compact["candidatePropositionsByPriority"],
                         {"P0": 1, "P1": 1, "P2": 1, "P3": 0, "UNKNOWN": 0})
        self.assertEqual([a["assessmentId"] for a in compact["candidates"][0]["assessments"]],
                         [item(1)["id"], item(2)["id"]])
        self.assertEqual(compact["excludedAssessments"],
                         {"DIGEST_CHANGED": 1, "POLICY_CHANGED": 1,
                          "OTHER_OR_INCONSISTENT_BLOCKERS": 1,
                          "EVIDENCE_OR_GRAPH_NOT_VERIFIED": 1, "NOT_HISTORICAL_STALE": 2})
        self.assertFalse(compact["semanticApproval"])
        self.assertFalse(compact["liveClaimsChecked"])
        self.assertFalse(compact["openPrsChecked"])
        self.assertEqual(temporal_discovery.discover({**projection, "records": list(
            reversed(projection["records"]))}), compact)
        with self.assertRaisesRegex(ValueError, "requires evidence validation"):
            temporal_discovery.discover({**projection, "evidenceValidationPerformed": False})

        ex = self.runner()
        with mock.patch.object(quality, "build", return_value=projection), \
                mock.patch.object(quality, "markdown", side_effect=AssertionError("full serialization")):
            answer = self.ok(ex, "quality.report", {"asOf": as_of, "temporalCandidatesOnly": True})
        self.assertEqual(ex.stored_json(answer["requestId"], "temporal-review-candidates.json"), compact)
        self.assertEqual([f["path"].rsplit("/", 1)[-1] for f in answer["files"]],
                         ["temporal-review-candidates.json"])
        self.assertEqual(answer["result"]["temporalCandidates"]["candidateAssessments"], 4)
        refused = self.send(ex, self.request("quality.report", {
            "asOf": as_of, "temporalCandidatesOnly": True, "validateEvidence": False}))
        self.assertEqual(refused["status"], "INVALID")

    def test_temporal_exclusive_claim_submission_and_publication(self):
        from legalfactory import temporal_attestation as t

        # Two genuine review records in a synthetic corpus. The temporal operation never emits a third result.
        original = self.review({"packageId": "lp-" + "1" * 24})
        assessment = self.assessment(original)
        qa_id = quality.assessment_id(assessment)
        write_json(self.seed / assessment["resultReference"], original)
        write_json(self.seed / quality.ASSESSMENTS / f"{qa_id}.json", assessment)
        verification = copy.deepcopy(original)
        verification["packageId"] = "lp-" + "2" * 24
        verification["actor"]["sessionId"] = SESSION_A
        verification["startedAt"] = "2026-12-13T08:00:00Z"
        verification["completedAt"] = "2026-12-13T08:30:00Z"
        verification["sourceSnapshot"] = [{"sourceId": "src-a", "sourceSha256": HEX}]
        ref = f"{queue.RESULTS}/" + remote.results_mod.RESULT_NAME.format(
            package=verification["packageId"], phase="FINAL_REVIEW", session=SESSION_A)
        write_json(self.seed / ref, verification)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-qm", "synthetic independent reviews")
        git(self.seed, "push", "-q", "origin", "main")
        self.clock.advance(86400)
        ex = self.runner()
        self.assertEqual(queue.read_sources(ex.root)["src-a"]["status"], "VERIFIED")
        defined = self.ok(ex, "temporal.define", {"assessmentIds": [qa_id]})
        package = defined["result"]["package"]
        manifest = ex.stored_json(defined["requestId"], "temporal-review.json")
        self.assertEqual(manifest["purpose"], "EVIDENCE_LEADS_ONLY")
        self.assertFalse(manifest["semanticApproval"])
        self.assertEqual(manifest["packageId"], package["packageId"])
        self.assertEqual(manifest["baseCommit"], package["baseCommit"])
        self.assertEqual(manifest["manifestSha256"], queue.sha({
            k: v for k, v in manifest.items() if k != "manifestSha256"}))
        self.assertEqual(defined["result"]["temporalReview"]["manifestSha256"], manifest["manifestSha256"])
        entry = manifest["assessments"][0]
        self.assertEqual(entry["assessmentId"], qa_id)
        self.assertEqual(entry["assessmentSha256"], queue.sha(assessment))
        self.assertEqual(entry["originalResultSha256"], queue.sha(original))
        self.assertEqual(entry["reviewStatus"], "INDEPENDENT_TEMPORAL_REVIEW_REQUIRED")
        self.assertEqual(entry["dimensionDigests"]["productRelevance/construction"],
                         queue.sha(assessment["productRelevance"]["construction"]))
        passage_id = "p-" + f"{1:024x}"
        binding = manifest["passages"][passage_id]
        self.assertEqual(binding["sourceSha256"], HEX)
        self.assertEqual(binding["versionId"], "")
        self.assertTrue(binding["authoritativeVerifiedCandidate"])
        repeated = self.ok(ex, "temporal.define", {"assessmentIds": [qa_id]})
        self.assertEqual(ex.stored_json(repeated["requestId"], "temporal-review.json"), manifest)

        from legalfactory import source_dependencies
        temporal_edge = {"id": "sd-temporal", "from": {"sourceId": "src-a", "sourceSha256": HEX},
                         "relationship": "COMMENCEMENT", "mentionedDates": ["2026-01-01"]}
        other_edge = {"id": "sd-other", "from": {"sourceId": "src-a", "sourceSha256": HEX},
                      "relationship": "ARTICLE_REFERENCE"}
        report = {"edges": [temporal_edge, other_edge], "diagnostics": [{"edgeId": "sd-other"}],
                  "propositions": [{"propositionId": pid(1), "candidates": [
                      {"edgeId": "sd-temporal"}, {"edgeId": "sd-other"}]}],
                  "processing": {"analysed": 1}}
        with mock.patch.object(source_dependencies, "discover", return_value=report) as scan:
            extended = self.ok(ex, "temporal.define", {"assessmentIds": [qa_id], "sourceLeadLimit": 1})
            scan.assert_called_once_with(ex.root, ["src-a"], [pid(1)])
        leads = ex.stored_json(extended["requestId"], "temporal-source-leads.json")
        self.assertEqual(leads["manifestSha256"], manifest["manifestSha256"])
        self.assertEqual(leads["leadSha256"], queue.sha({
            k: v for k, v in leads.items() if k != "leadSha256"}))
        self.assertEqual(leads["report"]["edges"], [temporal_edge])
        self.assertEqual(leads["report"]["propositions"][0]["candidates"], [{"edgeId": "sd-temporal"}])
        self.assertNotIn("processing", leads["report"])
        self.assertEqual(leads["inboundAmendmentCoverage"], "NOT_ESTABLISHED")
        self.assertFalse(leads["semanticApproval"])
        with mock.patch.object(source_dependencies, "discover", return_value=report):
            larger = {**manifest, "sources": {**manifest["sources"],
                      "src-z": manifest["sources"]["src-a"], "missing": None}}
            bounded = t.prepare_source_leads(ex.root, larger, 1)
            self.assertEqual(bounded["skippedSources"], [
                {"sourceId": "missing", "reason": "SOURCE_DIGEST_MISSING"},
                {"sourceId": "src-z", "reason": "SOURCE_SCAN_LIMIT"}])
        with mock.patch.object(source_dependencies, "discover", return_value={
                **report, "edges": [{**temporal_edge, "from": {
                    "sourceId": "src-a", "sourceSha256": "0" * 64}}]}):
            with self.assertRaisesRegex(ValueError, "source lead origin differs"):
                t.prepare_source_leads(ex.root, manifest, 1)

        # Preparation remains diagnostic when a candidate row is unavailable.
        snap = ex.snapshot(False)
        ctx = remote.temporal_context(ex.root, snap)
        missing_lookup = (*ctx[:-1], {})
        missing = t.prepare_review(ex.root, snap, package, [assessment], missing_lookup)
        self.assertIsNone(missing["passages"][passage_id])
        self.assertFalse(missing["semanticApproval"])
        self.assertIn("PASSAGE_MISSING", {b["code"] for b in missing["assessments"][0]["preparationBlockers"]})
        claim = self.ok(ex, "claims.claim", {"packageId": package["packageId"], "role": "REVIEWER",
                                             "queueRequestId": defined["requestId"]})
        fence = claim["result"]["fence"]
        qid, overlap = self.define(ex, [1], SESSION_B)
        refused = self.send(ex, self.request("claims.claim", {"packageId": overlap["packageId"],
                            "role": "REVIEWER", "queueRequestId": qid}, SESSION_B))
        self.assertEqual(refused["status"], "CONFLICT")
        att = {"schemaVersion": "1.0.0", "assessmentId": qa_id, "assessmentSha256": queue.sha(assessment),
               "propositionId": pid(1), "propositionDigest": self.digest(1), "digestVersion": protocol.DIGEST_VERSION,
               "dependencyDigests": {}, "originalResultReference": assessment["resultReference"],
               "originalResultSha256": assessment["resultSha256"], "verificationResultReference": ref,
               "verificationResultSha256": queue.sha(verification), "reviewerSession": SESSION_A,
               "policyVersion": "2.1.0", "verifiedOn": "2026-12-13", "verifiedThrough": "2026-12-13",
               "dimensionDigests": {"productRelevance/construction": queue.sha(assessment["productRelevance"]["construction"])},
               "jurisdiction": "BE", "applicabilityScope": "Synthetic only", "intervalBoundarySemantics": "HALF_OPEN",
               "epochs": {pid(1): [{"from": "2026-01-01", "until": None, "legalForce": "IN_FORCE",
                   "application": "APPLICABLE", "condition": None, "boundaryKind": "APPLICATION",
                   "rationale": "Synthetic only", "evidence": [{"sourceId": "src-a", "sourceSha256": HEX,
                   "versionId": "", "passageId": "p-" + f"{1:024x}", "provision": "synthetic article"}]}]},
               "continuity": "CONFIRMED", "methodology": "Synthetic only", "rationale": "Synthetic only", "blockers": []}
        params = {"packageId": package["packageId"], "fence": fence, "attestations": [att]}
        missing_binding = self.send(ex, self.request("submit.temporal", params))
        self.assertEqual(missing_binding["status"], "INVALID")
        att["sourceDigests"] = t.exact_source_bindings(assessment, verification)
        att["policySha256"] = entry["policySha256"]
        tampered = copy.deepcopy(att)
        tampered["sourceDigests"]["src-a"] = "0" * 64
        refused = self.send(ex, self.request("submit.temporal", dict(params, attestations=[tampered])))
        self.assertEqual(refused["status"], "INVALID")
        tampered = copy.deepcopy(att)
        tampered["policySha256"] = "0" * 64
        refused = self.send(ex, self.request("submit.temporal", dict(params, attestations=[tampered])))
        self.assertEqual(refused["status"], "STALE")
        wrong = self.send(ex, self.request("submit.temporal", dict(params, fence=fence+1)))
        self.assertEqual(wrong["errors"][0]["code"], "STALE_FENCE")
        submitted = self.ok(ex, "submit.temporal", params)
        ident = t.attestation_id(att)
        self.assertEqual(submitted["result"]["attestations"], [ident])
        duplicate = self.send(ex, self.request("submit.temporal", params))
        self.assertEqual(duplicate["errors"][0]["code"], "DUPLICATE_SUBMISSION")
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [submitted["requestId"]]})
        path = f"{t.DIRECTORY}/{ident}.json"
        branch = published["result"]["branch"]
        self.assertEqual(json.loads(git(self.origin, "show", f"{branch}:{path}")), att)
        self.assertEqual(git(self.origin, "diff", "--name-only", "main", branch), path)
        self.ok(ex, "publish.sync", {"publicationRequestId": published["requestId"]})
        self.ok(ex, "publish.sync", {"publicationRequestId": published["requestId"]})
        # Complete set checks must catch omissions even if the diff has no temporal path.
        with remote.Worktree(ex, published["result"]["baseCommit"]) as omitted:
            with self.assertRaises(remote.Refusal):
                remote.check_temporal_publication(ex, omitted, [], published["requestId"])
        with remote.Worktree(ex, published["result"]["commit"]) as exact:
            remote.check_temporal_publication(ex, exact, [], published["requestId"])
            (exact / path).unlink()
            with self.assertRaises(remote.Refusal):
                remote.check_temporal_publication(ex, exact, [], published["requestId"])

    def test_history_reconciliation_fenced_publication_and_conflict(self):
        from legalfactory import history_reconciliation as hr
        original = self.review({"packageId": "lp-" + "1" * 24})
        other = copy.deepcopy(original)
        other["packageId"] = "lp-" + "2" * 24
        other["actor"]["sessionId"] = "claude-other"
        other["items"][0]["disposition"] = "INCOMPLETE"
        for review in (original, other):
            ref = f"{queue.RESULTS}/" + remote.results_mod.RESULT_NAME.format(
                package=review["packageId"], phase=review["phase"], session=review["actor"]["sessionId"])
            write_json(self.seed / ref, review)
        a = self.assessment(original)
        write_json(self.seed / quality.ASSESSMENTS / f"{quality.assessment_id(a)}.json", a)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-qm", "synthetic history disagreement")
        git(self.seed, "push", "-q", "origin", "main")
        ex = self.runner()
        wanted = {"targets": [{"propositionId": pid(1), "phase": "FINAL_REVIEW"}]}
        self_review = self.send(ex, self.request("reconciliation.define", wanted, SESSION_B))
        self.assertEqual(self_review["status"], "INVALID")
        defined = self.ok(ex, "reconciliation.define", wanted)
        package = defined["result"]["package"]
        target = ex.stored_json(defined["requestId"], "reconciliation-review.json")["targets"][0]
        self.assertEqual(len(target["results"]), 2)
        self.assertEqual(len(target["assessments"]), 1)
        ordinary, ordinary_fence = self.claim(ex, [1], session=SESSION_B)
        request = {"packageId": package["packageId"], "role": "REVIEWER",
                   "queueRequestId": defined["requestId"]}
        self.assertEqual(self.send(ex, self.request("claims.claim", request))["status"], "CONFLICT")
        self.ok(ex, "claims.release", {"packageId": ordinary["packageId"], "fence": ordinary_fence}, SESSION_B)
        fence = self.ok(ex, "claims.claim", request)["result"]["fence"]
        qid, overlap = self.define(ex, [1], SESSION_B)
        self.assertEqual(self.send(ex, self.request("claims.claim", {"packageId": overlap["packageId"],
                            "role": "REVIEWER", "queueRequestId": qid}, SESSION_B))["status"], "CONFLICT")
        rec = {"schemaVersion": "1.0.0", "target": target, "packageId": package["packageId"], "fence": fence,
               "reviewerSession": SESSION_A, "reviewerFamily": "GPT-6.2", "reviewedOn": "2026-12-12",
               "outcome": "UNRESOLVED", "differenceDimensions": ["EVIDENCE_AVAILABILITY"],
               "scope": "Synthetic scope", "conclusion": "Evidence still missing",
               "comparisons": {r["reference"]: "Preserve original observation" for r in target["results"]},
               "evidence": [], "blockers": ["Missing source"]}
        params = {"packageId": package["packageId"], "fence": fence, "records": [rec]}
        def submit(p):
            return self.send(ex, self.request("submit.reconciliation", p, actor={"family": "GPT-6.2"}))
        self.assertEqual(submit(dict(params, fence=fence+1))["errors"][0]["code"], "STALE_FENCE")
        changed = copy.deepcopy(rec)
        changed["target"]["results"][0]["resultSha256"] = "0" * 64
        self.assertEqual(submit(dict(params, records=[changed]))["status"], "INVALID")
        changed = dict(rec, outcome="VERIFIED_RECONCILIATION", blockers=[])
        self.assertEqual(submit(dict(params, records=[changed]))["status"], "INVALID")
        # No ordinary result may use this claim.
        ordinary_result = self.review(package)
        ordinary_result["actor"]["sessionId"] = SESSION_A
        self.assertEqual(self.send(ex, self.request("submit.result", {"fence": fence,
                         "result": ordinary_result}))["status"], "INVALID")
        staged = submit(params)
        self.assertEqual(staged["status"], "OK", staged["errors"])
        ident = hr.record_id(rec)
        self.assertEqual(staged["result"]["reconciliations"], [ident])
        self.assertEqual(submit(params)["errors"][0]["code"], "DUPLICATE_SUBMISSION")
        alternative = dict(rec, conclusion="A second answer on the same fence")
        self.assertEqual(submit(dict(params, records=[alternative]))["errors"][0]["code"], "DUPLICATE_SUBMISSION")
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [staged["requestId"]]})
        path = f"{hr.DIRECTORY}/{ident}.json"
        branch = published["result"]["branch"]
        self.assertEqual(json.loads(git(self.origin, "show", f"{branch}:{path}")), rec)
        self.assertEqual(git(self.origin, "diff", "--name-only", "main", branch), path)
        self.ok(ex, "publish.sync", {"publicationRequestId": published["requestId"]})
        with remote.Worktree(ex, published["result"]["baseCommit"]) as omitted:
            with self.assertRaises(remote.Refusal):
                remote.check_reconciliation_publication(ex, omitted, [], published["requestId"])
        with remote.Worktree(ex, published["result"]["commit"]) as exact:
            remote.check_reconciliation_publication(ex, exact, [], published["requestId"])
            snap = queue.snapshot(exact)
            offline = hr.report(exact, snap, "2026-12-12")
            self.assertFalse(offline["publicationAuthenticationPerformed"])
            self.assertEqual(offline["counts"]["unresolvedHistoryReconciliations"], 0)
            self.assertEqual(offline["counts"]["reconciliationAuthenticationNotPerformedRecords"], 1)
            self.assertEqual(offline["counts"]["reconciliationAuthenticationFailedRecords"], 0)
            refused = hr.report(exact, snap, "2026-12-12", lambda p, r: False)
            self.assertTrue(refused["publicationAuthenticationPerformed"])
            self.assertEqual(refused["counts"]["reconciliationAuthenticationNotPerformedRecords"], 0)
            self.assertEqual(refused["counts"]["reconciliationAuthenticationFailedRecords"], 1)
            self.assertEqual(refused["counts"]["authenticatedReconciliationRecords"], 0)
            report = hr.report(exact, snap, "2026-12-12", lambda p, r: True)
            self.assertEqual(report["counts"]["authenticatedReconciliationRecords"], 1)
            self.assertEqual(report["counts"]["authenticatedCurrentReconciliationRecords"], 1)
            self.assertEqual(report["counts"]["authenticatedNoncurrentReconciliationRecords"], 0)
            self.assertEqual(report["counts"]["unresolvedHistoryReconciliations"], 1)
            self.assertEqual(report["counts"]["verifiedHistoryReconciliations"], 0)
            noncurrent = hr.report(exact, snap, "2026-12-11", lambda p, r: True)
            self.assertEqual(noncurrent["counts"]["authenticatedReconciliationRecords"], 1)
            self.assertEqual(noncurrent["counts"]["authenticatedNoncurrentReconciliationRecords"], 1)
            self.assertEqual(noncurrent["counts"]["authenticatedCurrentReconciliationRecords"], 0)
            self.assertEqual(noncurrent["counts"]["unresolvedHistoryReconciliations"], 0)
            (exact / path).unlink()
            with self.assertRaises(remote.Refusal):
                remote.check_reconciliation_publication(ex, exact, [], published["requestId"])

    def test_history_reconciliation_authoritative_evidence_binding(self):
        from legalfactory import history_reconciliation as hr
        archive = self.seed / "legal-sources" / "src-a.txt"
        archive.parent.mkdir(parents=True, exist_ok=True)
        archive.write_text("Synthetic authoritative text", encoding="utf-8")
        sha = hashlib.sha256(archive.read_bytes()).hexdigest()
        source = {"id": "src-a", "sha256": sha, "authority": "LEGISLATION",
                  "status": "VERIFIED", "file": "src-a.txt"}
        (self.seed / queue.SOURCES).write_text(json.dumps(source) + "\n")
        passage_id = "p-" + f"{1:024x}"
        row = {"id": passage_id, "versionId": "synthetic-version", "article": "1"}
        passage_path = self.seed / "docs/legal-knowledge/generated/passages/src-a.jsonl"
        passage_path.write_text(json.dumps(row) + "\n")
        # Use the actual archive digest in the synthetic proposition and results.
        p = self.prop(1)
        p["evidence"][0]["sourceSha256"] = sha
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", p)
        first = self.review({"packageId": "lp-" + "1" * 24})
        first["items"][0]["inputSha256"] = DIGEST(p)
        second = copy.deepcopy(first)
        second["packageId"] = "lp-" + "2" * 24
        second["actor"]["sessionId"] = "claude-other"
        second["items"][0]["disposition"] = "INCOMPLETE"
        for review in (first, second):
            ref = f"{queue.RESULTS}/" + remote.results_mod.RESULT_NAME.format(
                package=review["packageId"], phase=review["phase"], session=review["actor"]["sessionId"])
            write_json(self.seed / ref, review)
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "-qm", "exact synthetic authoritative evidence")
        git(self.seed, "push", "-q", "origin", "main")
        ex = self.runner()
        wanted = {"targets": [{"propositionId": pid(1), "phase": "FINAL_REVIEW"}]}
        defined = self.ok(ex, "reconciliation.define", wanted)
        package = defined["result"]["package"]
        target = ex.stored_json(defined["requestId"], "reconciliation-review.json")["targets"][0]
        self.assertEqual(target["sourceDigests"], {"src-a": sha})
        binding = self.ok(ex, "reconciliation.evidence", {
            "passages": [{"passageId": passage_id, "provision": "Article 1"}]})["result"]["evidence"][0]
        self.assertEqual(binding["sourceSha256"], sha)
        self.assertEqual(binding["versionId"], "synthetic-version")
        fence = self.ok(ex, "claims.claim", {"packageId": package["packageId"], "role": "REVIEWER",
                                             "queueRequestId": defined["requestId"]})["result"]["fence"]
        rec = {"schemaVersion": "1.0.0", "target": target, "packageId": package["packageId"], "fence": fence,
               "reviewerSession": SESSION_A, "reviewerFamily": "GPT-6.2", "reviewedOn": "2026-12-12",
               "outcome": "JUSTIFIED_DIFFERENCE", "differenceDimensions": ["SCOPE"],
               "scope": "Synthetic scope", "conclusion": "The original scopes differ",
               "comparisons": {r["reference"]: "Synthetic scope comparison" for r in target["results"]},
               "evidence": [binding], "blockers": []}
        def submit(r):
            return self.send(ex, self.request("submit.reconciliation", {"packageId": package["packageId"],
                             "fence": fence, "records": [r]}, actor={"family": "GPT-6.2"}))
        bad = copy.deepcopy(rec)
        bad["evidence"][0]["passageSha256"] = "0" * 64
        self.assertEqual(submit(bad)["status"], "INVALID")
        (ex.root / "legal-sources" / "src-a.txt").write_text("tampered", encoding="utf-8")
        self.assertEqual(submit(rec)["status"], "INVALID")
        (ex.root / "legal-sources" / "src-a.txt").write_bytes(archive.read_bytes())
        staged = submit(rec)
        self.assertEqual(staged["status"], "OK", staged["errors"])
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [staged["requestId"]]})
        with remote.Worktree(ex, published["result"]["commit"]) as exact:
            report = hr.report(exact, queue.snapshot(exact), "2026-12-12", lambda p, r: True)
            self.assertEqual(report["counts"]["justifiedHistoryDifferences"], 1)
            # Conflicting independently authenticated conclusions remain disputed, never voted on.
            conflicting = dict(rec, reviewerSession="claude-third", fence=fence+1,
                               outcome="UNRESOLVED", conclusion="Still disputed", blockers=["Scope uncertainty"])
            write_json(exact / hr.DIRECTORY / f"{hr.record_id(conflicting)}.json", conflicting)
            # Two records, one pass over the passage files, and the same verdicts as reading them per record.
            with mock.patch.object(quality, "index_passages", wraps=quality.index_passages) as reads:
                report = hr.report(exact, queue.snapshot(exact), "2026-12-12", lambda p, r: True)
            self.assertEqual(reads.call_count, 1)
            self.assertEqual(report["counts"]["justifiedHistoryDifferences"], 0)
            self.assertEqual(report["counts"]["disputedHistoryReconciliations"], 1)
            with mock.patch.object(hr, "passage_rows", return_value=None):
                self.assertEqual(hr.report(exact, queue.snapshot(exact), "2026-12-12", lambda p, r: True), report)
            shard = exact / passage_path.relative_to(self.seed)
            shard.write_text(json.dumps(dict(row, article="2")) + "\n")
            changed = hr.report(exact, queue.snapshot(exact), "2026-12-12", lambda p, r: True)
            self.assertEqual(changed["counts"]["authenticatedCurrentReconciliationRecords"], 0)

    def test_improvement_carries_no_assessment(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], "IMPROVER", SESSION_A)
        r = result(package["packageId"], "IMPROVEMENT", SESSION_A, [dict(item(1, self.digest(1)),
                                                                          outputSha256=self.digest(1))])
        refused = self.send(ex, self.request("submit.result", {"fence": fence, "result": r, "assessments": [{}]}))
        self.assertEqual(refused["status"], "INVALID")


class SubmissionTest(Fixture):
    def review(self, ex, package, fence, n=1, session=SESSION_A, phase="INITIAL_REVIEW", findings=()):
        return self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], phase, session, [item(n, self.digest(n), findings=findings)])}, session))

    def test_review_submission_is_staged_once(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        response = self.review(ex, package, fence)
        self.assertEqual(response["status"], "OK", response["errors"])
        staged = ex.store.list("submissions")
        self.assertEqual(len(staged), 1)
        again = self.review(ex, package, fence)
        self.assertEqual(again["errors"][0]["code"], "DUPLICATE_SUBMISSION")

    def test_submission_checks(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        wrong_session = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_B, [item(1, self.digest(1))])}))
        self.assertEqual(wrong_session["errors"][0]["code"], "SESSION_MISMATCH")
        old = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, "f" * 64)])}))
        self.assertEqual(old["status"], "STALE")
        malformed = self.send(ex, self.request("submit.result", {"fence": fence, "result": {"phase": "X"}}))
        self.assertEqual(malformed["errors"][0]["code"], "RESULT_INVALID")
        role = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "IMPROVEMENT", SESSION_A, [dict(item(1, self.digest(1)),
                                                                 outputSha256=self.digest(1))])}))
        self.assertEqual(role["errors"][0]["code"], "WRONG_ROLE")
        unclaimed = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_B, [item(1, self.digest(1))])}, SESSION_B))
        self.assertEqual(unclaimed["errors"][0]["code"], "NO_LIVE_CLAIM")

    def improve(self, ex, n, new_title, session=SESSION_A):
        package, fence = self.claim(ex, [n], "IMPROVER", session)
        corrected = prop(n, new_title)
        it = dict(item(n, self.digest(n), "CORRECT"), outputSha256=DIGEST(corrected))
        return package, fence, corrected, self.send(ex, self.request("submit.result", {
            "fence": fence, "result": result(package["packageId"], "IMPROVEMENT", session, [it]),
            "propositions": {pid(n): corrected}}, session))

    def test_improvement_is_validated(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], "IMPROVER")
        corrected = prop(1, "BAD quotation")
        it = dict(item(1, self.digest(1), "CORRECT"), outputSha256=DIGEST(corrected))
        bad = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "IMPROVEMENT", SESSION_A, [it]), "propositions": {pid(1): corrected}}))
        self.assertEqual(bad["errors"][0]["code"], "PROPOSITION_INVALID")
        mismatch = dict(it, outputSha256="e" * 64)
        wrong = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "IMPROVEMENT", SESSION_A, [mismatch]), "propositions": {pid(1): corrected}}))
        self.assertEqual(wrong["errors"][0]["code"], "OUTPUT_DIGEST_MISMATCH")
        missing = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "IMPROVEMENT", SESSION_A, [mismatch])}))
        self.assertEqual(missing["status"], "INVALID")

    def test_start_date_correction_cannot_restore_other_fields(self):
        # Lost update of 24 Dec 2026: a start-date correction built from an older copy of the record
        # carried the current input digest and restored the title, timing and exceptions it had replaced.
        ex = self.runner()
        package, fence = self.claim(ex, [1], "IMPROVER")
        finding = {"id": "f1", "code": "TIME", "severity": "MINOR", "path": "/legalValidity",
                   "resolution": "RESOLVED", "explanation": "No sourced start date (synthetic)"}
        stale = prop(1, "an older title")
        it = dict(item(1, self.digest(1), "CORRECT", [finding]), outputSha256=DIGEST(stale))
        refused = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "IMPROVEMENT", SESSION_A, [it]), "propositions": {pid(1): stale}}))
        self.assertEqual(refused["errors"][0]["code"], "CHANGE_OUTSIDE_FINDINGS")
        self.assertEqual(refused["result"]["records"], {pid(1): ["/title changed"]})
        # A finding that names the title itself is an ordinary correction and is not limited.
        named = dict(it, findings=[dict(finding, path="/title")])
        self.assertEqual(self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "IMPROVEMENT", SESSION_A, [named]), "propositions": {pid(1): stale}})
        )["status"], "OK")

    def test_start_date_scope_rules(self):
        lv = {"findings": [{"path": "/legalValidity/applicationFrom"}]}
        before = {"title": "t", "timing": [{"text": "x", "evidenceIds": ["e1"]}],
                  "legalValidity": {"evidenceIds": ["e2"]}, "limitations": ["a"],
                  "evidence": [{"id": "e1", "quote": "q1"}, {"id": "e2", "quote": "old date"}]}
        dated = dict(before, legalValidity={"evidenceIds": ["e3"]}, limitations=["a", "b"], review=None,
                     evidence=[{"id": "e1", "quote": "q1"}, {"id": "e3", "quote": "new date"}])
        self.assertEqual(remote.start_date_scope_problems(lv, before, dated), [])
        dropped = dict(dated, evidence=[{"id": "e3", "quote": "new date"}])
        self.assertEqual(remote.start_date_scope_problems(lv, before, dropped), ["/evidence e1 changed or removed"])
        reverted = dict(dated, timing=[])
        self.assertEqual(remote.start_date_scope_problems(lv, before, reverted), ["/timing changed"])
        for other in ({"findings": []}, {"findings": [{"path": "/legalValidity"}, {"path": "/timing"}]}):
            self.assertEqual(remote.start_date_scope_problems(other, before, reverted), [])

    def split(self, ex, n=1, successors=(101, 102), title=None):
        """(package, fence, parent, successor records, item) of a synthetic split of record n."""
        package, fence = self.claim(ex, [n], "IMPROVER")
        ids = [pid(s) for s in successors]
        parent = dict(prop(n, title), lifecycle={"state": "SPLIT", "reason": "synthetic", "successorIds": ids})
        new = {pid(s): dict(prop(s), relationships=[{"type": "SPLIT_FROM", "target": pid(n), "evidenceIds": ["e1"]}])
               for s in successors}
        it = dict(item(n, self.digest(n), "SPLIT"), outputSha256=DIGEST(parent), successorIds=ids)
        return package, fence, parent, new, it

    def submit_split(self, ex, package, fence, it, propositions):
        return self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "IMPROVEMENT", SESSION_A, [it]), "propositions": propositions}))

    def test_split_is_staged_and_published_with_its_successors(self):
        ex = self.runner()
        package, fence, parent, new, it = self.split(ex)
        submitted = self.submit_split(ex, package, fence, it, {pid(1): parent, **new})
        self.assertEqual(submitted["status"], "OK", submitted["errors"])
        self.assertEqual(submitted["result"]["corrections"], sorted([pid(1), *new]))
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [submitted["requestId"]]})["result"]
        for ident, record in {pid(1): parent, **new}.items():
            shown = json.loads(git(self.origin, "show", f"{published['branch']}:{queue.PROP_DIR}/{ident}.json"))
            self.assertEqual(shown, record)
        git(self.seed, "fetch", "--quiet", "origin", published["branch"])
        git(self.seed, "merge", "--quiet", "--ff-only", "FETCH_HEAD")
        git(self.seed, "push", "--quiet", "origin", "main")
        later = self.runner()
        self.ok(later, "claims.complete", {"packageId": package["packageId"], "fence": fence})
        review, review_fence = self.claim(later, [101], "REVIEWER", SESSION_A)
        own = self.send(later, self.request("submit.result", {"fence": review_fence, "result": result(
            review["packageId"], "INITIAL_REVIEW", SESSION_A, [item(101, DIGEST(new[pid(101)]))])}))
        self.assertEqual(own["errors"][0]["code"], "SELF_REVIEW")  # the writer never reviews its own successor

    def test_split_parent_may_also_change_its_digest(self):
        ex = self.runner()
        package, fence, parent, new, it = self.split(ex, title="corrected claim")
        self.assertNotEqual(it["outputSha256"], it["inputSha256"])
        submitted = self.submit_split(ex, package, fence, it, {pid(1): parent, **new})
        self.assertEqual(submitted["status"], "OK", submitted["errors"])

    def test_split_successors_are_checked(self):
        ex = self.runner()
        package, fence, parent, new, it = self.split(ex)
        everything = {pid(1): parent, **new}
        for absent in (pid(1), pid(102)):  # the replaced record or one of its successors
            missing = {k: v for k, v in everything.items() if k != absent}
            self.assertEqual(self.submit_split(ex, package, fence, it, missing)["status"], "INVALID")
        self.assertEqual(self.submit_split(ex, package, fence, it, {**everything, pid(103): prop(103)})["status"],
                         "INVALID")  # a record that no item names
        for forged in ({"review": {"decision": "RESEARCH_REVIEWED"}}, {"secondOpinions": []}):
            reviewed = {**everything, pid(102): {**new[pid(102)], **forged}}
            self.assertEqual(self.submit_split(ex, package, fence, it, reviewed)["errors"][0]["code"],
                             "INVALID_PARAMETER")
        no_edge = self.submit_split(ex, package, fence, it, {**everything, pid(102): prop(102)})
        self.assertEqual(no_edge["errors"][0]["code"], "PROPOSITION_INVALID")
        bad_quote = {**everything, pid(102): dict(new[pid(102)], title="BAD quotation")}
        self.assertEqual(self.submit_split(ex, package, fence, it, bad_quote)["errors"][0]["code"],
                         "PROPOSITION_INVALID")
        self.assertEqual(ex.store.list("submissions"), [])

    def test_publication_never_overwrites_a_record_with_a_successor(self):
        ex = self.runner()
        package, fence, parent, new, it = self.split(ex)
        submitted = self.submit_split(ex, package, fence, it, {pid(1): parent, **new})
        self.assertEqual(submitted["status"], "OK", submitted["errors"])
        write_json(self.seed / queue.PROP_DIR / f"{pid(102)}.json", prop(102, "created by someone else"))
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "concurrent record")
        git(self.seed, "push", "--quiet", "origin", "main")
        refused = self.send(self.runner(), self.request("publish.prepare", {
            "submissionRequestIds": [submitted["requestId"]]}))
        self.assertEqual(refused["errors"][0]["code"], "SUCCESSOR_EXISTS")

    def test_publication_and_self_review(self):
        ex = self.runner()
        _, fence, corrected, submitted = self.improve(ex, 1, "corrected claim")
        self.assertEqual(submitted["status"], "OK", submitted["errors"])
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [submitted["requestId"]]})["result"]
        branch = published["branch"]
        self.assertTrue(branch.startswith(remote.PUBLISH_PREFIX))
        self.assertEqual([c["exitCode"] for c in published["checks"]], [0, 0])
        self.assertIn("compare/main...", published["compareUrl"])
        files = git(self.origin, "ls-tree", "-r", "--name-only", branch).splitlines()
        self.assertIn(f"{queue.RESULTS}/{submitted['result']['resultFile']}", files)
        shown = json.loads(git(self.origin, "show", f"{branch}:{queue.PROP_DIR}/{pid(1)}.json"))
        self.assertEqual(shown["title"], "corrected claim")
        again = self.send(ex, self.request("publish.prepare", {"submissionRequestIds": [submitted["requestId"]]}))
        self.assertEqual(again["errors"][0]["code"], "ALREADY_PUBLISHED")
        # the owner merges the pull request: main now holds the improvement
        git(self.seed, "fetch", "--quiet", "origin", branch)
        git(self.seed, "merge", "--quiet", "--ff-only", "FETCH_HEAD")
        git(self.seed, "push", "--quiet", "origin", "main")
        later = self.runner()
        improver = [c for c in later.ledger_factory().load()["claims"] if c["role"] == "IMPROVER"][0]
        self.ok(later, "claims.complete", {"packageId": improver["packageId"], "fence": fence})  # own edit: not stale
        package, review_fence = self.claim(later, [1], "REVIEWER", SESSION_A)
        own = self.send(later, self.request("submit.result", {"fence": review_fence, "result": result(
            package["packageId"], "FINAL_REVIEW", SESSION_A, [item(1, DIGEST(corrected))])}))
        self.assertEqual(own["errors"][0]["code"], "SELF_REVIEW")
        package_b, fence_b = self.claim(later, [1], "REVIEWER", SESSION_B)
        independent = self.send(later, self.request("submit.result", {"fence": fence_b, "result": result(
            package_b["packageId"], "FINAL_REVIEW", SESSION_B, [item(1, DIGEST(corrected))])}, SESSION_B))
        self.assertEqual(independent["status"], "OK", independent["errors"])

    def test_final_review_discovery_and_claim_revalidation(self):
        ex = self.runner()
        package, fence, corrected, submitted = self.improve(ex, 1, "corrected claim")
        self.assertEqual(submitted["status"], "OK", submitted["errors"])
        self.assertEqual(self.ok(ex, "packages.find", {"pendingFinalReview": True},
                                 SESSION_B)["result"]["packages"], [])
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [submitted["requestId"]]})["result"]
        git(self.seed, "fetch", "--quiet", "origin", published["branch"])
        git(self.seed, "merge", "--quiet", "--ff-only", "FETCH_HEAD")
        git(self.seed, "push", "--quiet", "origin", "main")
        later = self.runner()
        busy = self.ok(later, "packages.find", {"pendingFinalReview": True}, SESSION_B)
        self.assertEqual(busy["result"]["packages"], [])
        self.assertIn("LIVE_OR_BLOCKED_CLAIM", busy["result"]["items"][0]["reasons"])
        self.ok(later, "claims.complete", {"packageId": package["packageId"], "fence": fence})
        found = self.ok(later, "packages.find", {"pendingFinalReview": True}, SESSION_B)
        pack = found["result"]["packages"][0]
        self.assertEqual(pack["members"], [{"id": pid(1), "digest": DIGEST(corrected)}])
        args = {"packageId": pack["packageId"], "queueRequestId": found["requestId"], "role": "REVIEWER"}
        own = self.send(later, self.request("claims.claim", args))
        self.assertEqual(own["errors"][0]["code"], "FINAL_REVIEW_CHANGED")
        wrong = self.send(later, self.request("claims.claim", dict(args, role="IMPROVER"), SESSION_B))
        self.assertEqual(wrong["status"], "INVALID")
        claimed = self.ok(later, "claims.claim", args, SESSION_B)
        review = self.ok(later, "submit.result", {"fence": claimed["result"]["fence"], "result": result(
            pack["packageId"], "FINAL_REVIEW", SESSION_B, [item(1, DIGEST(corrected))])}, SESSION_B)
        published_review = self.ok(later, "publish.prepare", {"submissionRequestIds": [review["requestId"]]},
                                   SESSION_B)["result"]
        git(self.seed, "fetch", "--quiet", "origin", published_review["branch"])
        git(self.seed, "merge", "--quiet", "--ff-only", "FETCH_HEAD")
        git(self.seed, "push", "--quiet", "origin", "main")
        final = self.runner()
        observed = self.ok(final, "packages.find", {"pendingFinalReview": True}, SESSION_B)["result"]
        self.assertEqual(observed["packages"], [])
        self.assertIn("FINAL_REVIEW_OBSERVED", observed["items"][0]["reasons"])

    def test_publication_refuses_a_stale_session_and_failed_checks(self):
        ex = self.runner()
        _, _, _, submitted = self.improve(ex, 1, "corrected claim")
        # another change to the same record reaches main first
        write_json(self.seed / queue.PROP_DIR / f"{pid(1)}.json", prop(1, "concurrent edit"))
        git(self.seed, "commit", "--quiet", "-am", "concurrent")
        git(self.seed, "push", "--quiet", "origin", "main")
        stale = self.send(self.runner(), self.request("publish.prepare", {
            "submissionRequestIds": [submitted["requestId"]]}))
        self.assertEqual(stale["status"], "STALE")
        improver = [c for c in ex.ledger_factory().load()["claims"] if c["role"] == "IMPROVER"][0]
        other = self.send(self.runner(), self.request("claims.complete", {"packageId": improver["packageId"],
                                                                          "fence": improver["fence"]}))
        self.assertEqual(other["status"], "STALE")  # someone else's edit is never taken for the improver's own
        ex2 = self.runner()
        package, fence = self.claim(ex2, [2])
        review = self.send(ex2, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])}))
        self.check_exit = 1
        failed = self.send(ex2, self.request("publish.prepare", {"submissionRequestIds": [review["requestId"]]}))
        self.assertEqual(failed["errors"][0]["code"], "PUBLICATION_CHECKS_FAILED")
        heads = git(self.origin, "for-each-ref", "--format=%(refname)", "refs/heads/" + remote.PUBLISH_PREFIX)
        self.assertEqual(heads, "")

    def change_on_main(self, *numbers):
        for n in numbers:
            write_json(self.seed / queue.PROP_DIR / f"{pid(n)}.json", prop(n, "concurrent edit"))
        git(self.seed, "commit", "--quiet", "-am", "concurrent")
        git(self.seed, "push", "--quiet", "origin", "main")

    def test_one_changed_record_does_not_hold_back_the_other_reviews_of_its_package(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1, 2])
        review = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1)), item(2, self.digest(2))])})
        self.change_on_main(1)
        ex = self.runner()
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})["result"]
        name = review["result"]["resultFile"]
        self.assertEqual(published["outdated"], [{"resultFile": name, "propositionIds": [pid(1)]}])
        self.assertIn("no longer counts for 1 record(s)", published["pullRequest"]["body"])
        path = f"{queue.RESULTS}/{name}"
        self.assertEqual(git(self.origin, "diff", "--name-only", "main", published["branch"]), path)
        self.assertEqual(json.loads(git(self.origin, "show", f"{published['branch']}:{path}")),
                         json.loads(ex.store.read(f"submissions/{review['requestId']}/result.json")))

    def test_a_review_without_any_current_record_is_still_refused(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1, 2])
        review = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(1, self.digest(1)), item(2, self.digest(2))])})
        self.change_on_main(1, 2)
        stale = self.send(self.runner(), self.request("publish.prepare", {
            "submissionRequestIds": [review["requestId"]]}))
        self.assertEqual((stale["status"], stale["errors"][0]["code"]), ("STALE", "DIGEST_CHANGED"))

    def finished_review(self, ex, disposition="PASS", findings=()):
        package, fence = self.claim(ex, [1], session=SESSION_B)
        review = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "FINAL_REVIEW", SESSION_B,
            [item(1, self.digest(1), disposition, findings)])}, SESSION_B)
        self.ok(ex, "claims.complete", {"packageId": package["packageId"], "fence": fence}, SESSION_B)
        return review["result"]["resultFile"]

    def test_a_correction_waits_for_a_finished_review(self):
        ex = self.runner()
        name = self.finished_review(ex)
        qid, package = self.define(ex, [1])
        claimed = self.ok(ex, "claims.claim", {"packageId": package["packageId"], "role": "IMPROVER",
                                               "queueRequestId": qid})["result"]
        held = {pid(1): {"resultFiles": [name], "reviewers": []}}
        self.assertEqual(claimed["waitingReviews"], held)
        corrected = prop(1, "polished")

        def submit(ex, severity="MINOR"):
            finding = {"id": "f1", "code": "EXCEPTIONS", "severity": severity, "path": "/title", "explanation": "x",
                       "resolution": "RESOLVED", "evidenceIds": ["e1"]}
            it = dict(item(1, self.digest(1), "CORRECT", [finding]), outputSha256=DIGEST(corrected))
            return self.send(ex, self.request("submit.result", {
                "fence": claimed["fence"], "result": result(package["packageId"], "IMPROVEMENT", SESSION_A, [it]),
                "propositions": {pid(1): corrected}}))
        refused = submit(ex)
        self.assertEqual((refused["status"], refused["errors"][0]["code"]), ("CONFLICT", "REVIEW_WAITING"))
        self.assertEqual(refused["result"]["held"], held)
        self.assertEqual(submit(ex, "MAJOR")["status"], "OK")  # a serious mistake never waits

    def test_an_objection_releases_the_record_for_correction(self):
        ex = self.runner()
        self.finished_review(ex, "CORRECT")
        self.assertEqual(self.improve(ex, 1, "corrected claim")[3]["status"], "OK")

    def test_a_correction_waits_for_a_reviewer_at_work_until_the_lease_ends(self):
        ex = self.runner()
        self.claim(ex, [1], session=SESSION_B, ttl=600)
        refused = self.improve(ex, 1, "polished")[3]
        self.assertEqual(refused["result"]["held"], {pid(1): {"resultFiles": [], "reviewers": [SESSION_B]}})
        self.clock.advance(601)
        self.assertEqual(remote.waiting_reviews(ex, {pid(1): self.digest(1)}), {})

    def test_waiting_reviews_cover_dependents_and_end(self):
        ex = self.runner()
        digests, raw = {pid(1): self.digest(1)}, {pid(2): dict(prop(2), relationships=[
            {"type": sorted(protocol.DEPENDENCY_TYPES)[0], "target": pid(1)}])}
        review = result("lp-" + "a" * 24, "FINAL_REVIEW", SESSION_B, [
            dict(item(2, DIGEST(raw[pid(2)])), dependencyDigests={pid(1): self.digest(1)})])
        name = "lp-" + "a" * 24 + f"-FINAL_REVIEW-{SESSION_B}.json"
        with mock.patch.object(ex, "staged_results", return_value=[(name, review)]):
            self.assertEqual(remote.waiting_reviews(ex, digests, raw=raw),
                             {pid(1): {"resultFiles": [name], "reviewers": []}})
            self.assertEqual(remote.waiting_reviews(ex, {pid(1): "f" * 64}, raw=raw), {})
            raw[pid(2)]["relationships"] = []  # no longer a dependency, so nothing is wasted
            review["items"][0]["inputSha256"] = DIGEST(raw[pid(2)])
            self.assertEqual(remote.waiting_reviews(ex, digests, raw=raw), {})
            review["items"] = [item(1, self.digest(1))]
            self.assertIn(pid(1), remote.waiting_reviews(ex, digests))
            write_json(ex.root / queue.RESULTS / name, review)  # on main: the review counted, so the wait is over
            self.assertEqual(remote.waiting_reviews(ex, digests), {})
            (ex.root / queue.RESULTS / name).unlink()
            self.clock.advance(24 * 3600)
            self.assertEqual(remote.waiting_reviews(ex, digests), {})  # an unpublished review cannot block for good

    def test_interrupted_publication_is_answered_from_its_branch(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])}))
        body = self.request("publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        lost, _ = ex.process(json.dumps(body).encode(), f"{body['requestId']}.json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        # New prepare leaves both refs untouched until answer commits atomically.
        self.assertFalse(remote.remote_branch_tip(ex, lost["result"]["branch"]))
        # Reproduce an orphan created by the OLD non-atomic executor for rollout compatibility.
        git(ex.root, "push", "origin", f"{lost['result']['commit']}:refs/heads/{lost['result']['branch']}")
        replay = self.send(self.runner(), body)
        self.assertTrue(replay["result"]["replayed"])
        self.assertEqual(replay["result"]["commit"], lost["result"]["commit"])
        self.assertEqual(replay["result"]["pullRequest"]["head"], lost["result"]["branch"])
        self.assertEqual(replay["result"]["pullRequest"]["base"], "main")
        self.assertEqual(ex.ledger_factory().load()["claims"][0]["fence"], fence)

    def test_legacy_recovery_requires_accepted_result_inventory_and_content(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])})
        for alteration in ("changed", "omitted", "extra"):
            with self.subTest(alteration=alteration):
                runner = self.runner()
                body = self.request("publish.prepare", {"submissionRequestIds": [review["requestId"]]})
                prepared, _ = runner.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
                self.assertEqual(prepared["status"], "OK", prepared["errors"])
                publication = prepared["result"]
                with remote.Worktree(runner, publication["commit"]) as wt:
                    path = wt / queue.RESULTS / review["result"]["resultFile"]
                    if alteration == "changed":
                        value = json.loads(path.read_bytes())
                        value["completedAt"] = "2026-12-12T08:31:00Z"
                        write_json(path, value)
                    elif alteration == "omitted":
                        path.unlink()
                    else:
                        write_json(wt / queue.RESULTS / "unexpected.json", {})
                    # Stage only the intended tampering. Worktree also materializes
                    # local validation caches, which must not enter the publication.
                    target = wt / queue.RESULTS / "unexpected.json" if alteration == "extra" else path
                    git(wt, "add", "--", str(target.relative_to(wt)))
                    git(wt, "commit", "--quiet", "--amend", "--no-edit", "--allow-empty")
                    git(wt, "push", "origin", f"HEAD:refs/heads/{publication['branch']}")
                rejected = self.send(self.runner(), body)
                self.assertEqual((rejected["status"], rejected["errors"][0]["code"]),
                                 ("CONFLICT", "RESULT_SUBMISSION_NOT_BOUND"))
                self.assertFalse(self.runner().store.exists("publications/" + review["requestId"]))

    def test_orphan_publication_does_not_replay_for_different_submission(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])})
        body = self.request("publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        lost, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(lost["status"], "OK", lost["errors"])
        git(ex.root, "push", "origin", f"{lost['result']['commit']}:refs/heads/{lost['result']['branch']}")
        other_id = f"fr-{uuid.uuid4()}"
        changed = {**body, "parameters": {"submissionRequestIds": [other_id]}}
        rejected = self.send(self.runner(), changed)
        self.assertEqual((rejected["status"], rejected["errors"][0]["code"]), ("CONFLICT", "BRANCH_EXISTS"))
        store = self.runner().store
        self.assertFalse(store.exists("publications/" + other_id))
        self.assertFalse(store.exists("publications/" + review["requestId"]))

    def test_atomic_prepare_crash_before_commit_leaves_no_publication(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])})
        body = self.request("publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        raw = json.dumps(body).encode()
        prepared, _ = ex.process(raw, body["requestId"] + ".json", SESSION_A)
        self.assertEqual(prepared["status"], "OK", prepared["errors"])
        self.assertIsNone(remote.remote_branch_tip(ex, prepared["result"]["branch"]))
        self.assertFalse(ex.store.exists(remote.response_path(body["requestId"])))
        self.assertFalse(ex.store.exists("publications/" + review["requestId"]))
        published = self.send(self.runner(), body)
        self.assertEqual(published["status"], "OK", published["errors"])
        self.assertEqual(remote.remote_branch_tip(ex, published["result"]["branch"]), published["result"]["commit"])

    def test_normal_publication_refuses_unbound_staged_artifacts(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])})
        rid = review["requestId"]
        prefix = f"submissions/{rid}"
        source = prefix + "/result.json"
        for alteration in ("changed", "missing", "extra"):
            with self.subTest(alteration=alteration):
                runner = self.runner()
                body = self.request("publish.prepare", {"submissionRequestIds": [rid]})
                original_read, original_list = runner.store.read, runner.store.list

                def read(path):
                    raw = original_read(path)
                    if path == source and alteration == "changed":
                        return raw + b" "
                    if path == source and alteration == "missing":
                        return None
                    return raw

                def listing(path):
                    rows = original_list(path)
                    if path == prefix and alteration == "extra":
                        return rows + [prefix + "/propositions/unexpected.json"]
                    return rows

                with mock.patch.object(runner.store, "read", side_effect=read), \
                        mock.patch.object(runner.store, "list", side_effect=listing):
                    rejected = self.send(runner, body)
                self.assertEqual((rejected["status"], rejected["errors"][0]["code"]),
                                 ("CONFLICT", "RESULT_SUBMISSION_NOT_BOUND"))
                self.assertFalse(runner.store.exists("publications/" + rid))
                self.assertIsNone(remote.remote_branch_tip(
                    runner, remote.PUBLISH_PREFIX + body["requestId"]))
        published = self.ok(self.runner(), "publish.prepare", {"submissionRequestIds": [rid]})
        self.assertEqual(published["result"]["submissionRequestIds"], [rid])

    def test_staged_results_reuse_exact_immutable_blob(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])})
        with mock.patch.object(ex.store, "read_blob", wraps=ex.store.read_blob) as read, \
                mock.patch.object(ex.store, "prefetch_blobs", wraps=ex.store.prefetch_blobs) as prefetch:
            first = ex.staged_results()
            self.assertEqual(len(first), 1)
            self.assertEqual(ex.staged_results(), first)
            self.assertEqual(read.call_count, 1)
            ex.store.refresh()
            self.assertEqual(ex.staged_results(), first)
            self.assertEqual(read.call_count, 1)
            self.assertEqual(prefetch.call_count, 3)
        # A transport failure is never interpreted as an empty staged history.
        fresh = self.runner()
        with mock.patch.object(fresh.store, "prefetch_blobs",
                               side_effect=claims.LedgerError("immutable blob unavailable")):
            with self.assertRaisesRegex(claims.LedgerError, "immutable blob unavailable"):
                fresh.staged_results()

    def test_prefetch_paths_uses_only_present_immutable_blob_ids(self):
        ex = self.runner()
        ex.store.write({"responses/first.json": b"first", "responses/second.json": b"second"}, "seed")
        ids = ex.store.blobs("responses")
        with mock.patch.object(ex.store, "prefetch_blobs", return_value=2) as hydrate:
            self.assertEqual(ex.store.prefetch_paths(
                ["responses/first.json", "responses/missing.json", "responses/second.json",
                 "responses/first.json"], purpose="test"), 2)
            self.assertEqual(set(hydrate.call_args.args[0]), set(ids.values()))
        self.assertEqual(ex.store.read("responses/first.json"), b"first")

    def test_parallel_publications_of_same_submission_create_only_one_branch(self):
        from concurrent.futures import ThreadPoolExecutor

        seed = self.runner()
        package, fence = self.claim(seed, [2])
        review = self.ok(seed, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])})
        runners = [self.runner(), self.runner()]
        barrier = threading.Barrier(2)
        bodies = [self.request("publish.prepare", {"submissionRequestIds": [review["requestId"]]})
                  for _ in runners]
        for ex in runners:
            checks = ex.publish_checks

            def synchronized_checks(worktree, base_ref, original=checks):
                result = original(worktree, base_ref)
                barrier.wait(timeout=20)
                return result

            ex.publish_checks = synchronized_checks

        def publish(ex, body):
            return self.send(ex, body)

        with ThreadPoolExecutor(max_workers=2) as pool:
            outcomes = list(pool.map(publish, runners, bodies))
        self.assertEqual(sorted(row["status"] for row in outcomes), ["CONFLICT", "OK"])
        refs = git(self.origin, "for-each-ref", "--format=%(refname)", "refs/heads/" + remote.PUBLISH_PREFIX)
        self.assertEqual(len(refs.splitlines()), 1)
        seed.store.refresh()
        winner = next(row for row in outcomes if row["status"] == "OK")
        self.assertEqual(seed.store.read("publications/" + review["requestId"]).decode(), winner["requestId"])

    def test_complete_after_review_and_replay(self):
        ex = self.runner()
        package, fence = self.claim(ex, [3])
        self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(3, self.digest(3))])}))
        body = self.request("claims.complete", {"packageId": package["packageId"], "fence": fence})
        ex.process(json.dumps(body).encode(), f"{body['requestId']}.json", SESSION_A)  # crash before the response
        replay = self.send(self.runner(), body)
        self.assertEqual((replay["status"], replay["result"]["state"]), ("OK", "COMPLETE"))
        self.assertTrue(replay["result"]["replayed"])

    def test_sync_merges_concurrent_main_changes(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])}))
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        (self.seed / "unrelated.md").write_text("concurrent change\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "unrelated")
        git(self.seed, "push", "--quiet", "origin", "main")
        synced = self.ok(self.runner(), "publish.sync", {"publicationRequestId": published["requestId"]})["result"]
        self.assertTrue(synced["merged"])
        files = git(self.origin, "ls-tree", "-r", "--name-only", synced["branch"]).splitlines()
        self.assertIn("unrelated.md", files)
        self.assertIn(f"{queue.RESULTS}/{review['result']['resultFile']}", files)

    def test_live_objections(self):
        digests = {pid(n): self.digest(n) for n in (1, 2, 3)}
        major = {"severity": "MAJOR", "resolution": "OPEN"}
        minor = {"severity": "MINOR", "resolution": "OPEN"}
        def found(items, blocked=()):
            return remote.live_objections({"items": items, "blocked": list(blocked)}, digests)
        self.assertEqual(found([item(1, self.digest(1), findings=[minor])]), [])
        self.assertEqual(found([item(1, self.digest(1), "CORRECT")]), [pid(1)])
        self.assertEqual(found([item(1, self.digest(1), findings=[major])]), [pid(1)])
        self.assertEqual(found([item(1, "f" * 64, "CORRECT", [major])]), [])  # an older version of the record
        self.assertEqual(found([], [{"propositionId": pid(2), "reason": "x"}]), [pid(2)])
        self.assertEqual(found([], [{"propositionId": pid(2), "inputSha256": "f" * 64, "reason": "x"}]), [])

    def test_sync_withholds_only_reviews_with_a_changed_dependency(self):
        ex = self.runner()
        reviews = []
        for n in (1, 2):
            package, fence = self.claim(ex, [n])
            reviews.append(self.review(ex, package, fence, n))
            self.assertEqual(reviews[-1]["status"], "OK", reviews[-1]["errors"])
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [r["requestId"] for r in reviews]})
        branch = published["result"]["branch"]
        paths = [f"{queue.RESULTS}/{r['result']['resultFile']}" for r in reviews]
        head = git(self.origin, "rev-parse", branch)
        code = "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED"

        def sync(stale, code=code):
            def blockers(root, assessments, results=()):
                return [{"code": code, "resultPath": path, "propositionId": pid(1)}
                        for path in results if path in stale and (pathlib.Path(root) / path).is_file()]
            with mock.patch("legalfactory.quality.fresh_publication_blockers", side_effect=blockers):
                return self.send(self.runner(), self.request("publish.sync", {
                    "publicationRequestId": published["requestId"]}))
        # Another defect, or a publication without any valid review, is still refused as a whole.
        for response in (sync(paths[:1], "SOURCE_SNAPSHOT_DIGEST_CHANGED"), sync(paths)):
            self.assertEqual((response["status"], response["errors"][0]["code"]),
                             ("STALE", "PUBLICATION_EVIDENCE_BINDING_INVALID"))
            self.assertEqual(git(self.origin, "rev-parse", branch), head)
        # Withholding must never remove an objection that readiness still has to see.
        with mock.patch.object(remote, "live_objections", return_value=[pid(1)]):
            self.assertEqual(sync(paths[:1])["status"], "STALE")
        self.assertEqual(git(self.origin, "rev-parse", branch), head)
        synced = sync(paths[:1])
        self.assertEqual(synced["status"], "OK", synced["errors"])
        self.assertTrue(synced["result"]["merged"])
        self.assertEqual([w["resultPath"] for w in synced["result"]["withheld"]], paths[:1])
        self.assertEqual(git(self.origin, "diff", "--name-only", "main", branch), paths[1])
        self.assertEqual(git(self.origin, "merge-base", head, branch), head)
        # The accepted submission itself stays staged as evidence.
        self.assertIsNotNone(ex.store.read(f"submissions/{reviews[0]['requestId']}/result.json"))

    def test_batch_sync_binds_exact_main_and_publication_head(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])}))
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})["result"]
        head = git(self.origin, "rev-parse", published["branch"])
        old_base = git(self.origin, "rev-parse", "main")
        (self.seed / "unrelated.md").write_text("new main\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "new main")
        git(self.seed, "push", "--quiet", "origin", "main")
        base = git(self.origin, "rev-parse", "main")

        def sync(expected_base, expected_head):
            request = self.request("publish.sync", {"publicationRequestId": published["branch"].rsplit("/", 1)[1],
                                                    "expectedBase": expected_base, "expectedHead": expected_head})
            request["baseCommit"] = expected_base
            return self.send(self.runner(), request)

        stale = sync(old_base, head)
        self.assertEqual((stale["status"], stale["errors"][0]["code"]), ("STALE", "SYNC_BASE_CHANGED"))
        stale = sync(base, "a" * 40)
        self.assertEqual((stale["status"], stale["errors"][0]["code"]), ("STALE", "SYNC_HEAD_CHANGED"))
        self.assertEqual(git(self.origin, "rev-parse", published["branch"]), head)
        synced = sync(base, head)
        self.assertEqual(synced["status"], "OK", synced["errors"])
        self.assertEqual(synced["result"]["baseCommit"], base)
        self.assertEqual(synced["result"]["before"], head)
        self.assertTrue(synced["result"]["merged"])
        self.assertEqual(git(self.origin, "rev-parse", published["branch"]), synced["result"]["after"])

    def test_bound_sync_interruption_retries_original_request(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.review(ex, package, fence, n=2)
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        branch = published["result"]["branch"]
        head = git(self.origin, "rev-parse", branch)
        (self.seed / "unrelated.md").write_text("new main\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "new main")
        git(self.seed, "push", "--quiet", "origin", "main")
        base = git(self.origin, "rev-parse", "main")
        body = self.request("publish.sync", {"publicationRequestId": published["requestId"],
                                             "expectedBase": base, "expectedHead": head}, baseCommit=base)
        interrupted = self.runner()
        raw = json.dumps(body).encode()
        planned, _ = interrupted.process(raw, body["requestId"] + ".json", SESSION_A)
        self.assertEqual(planned["status"], "OK", planned["errors"])
        self.assertTrue(planned["result"]["merged"])
        self.assertEqual(git(self.origin, "rev-parse", branch), head)
        self.assertFalse(interrupted.store.exists(remote.response_path(body["requestId"])))
        recovered = self.send(self.runner(), body)
        self.assertEqual(recovered["status"], "OK", recovered["errors"])
        self.assertEqual(git(self.origin, "rev-parse", branch), recovered["result"]["after"])
        replay = self.runner()
        self.assertIsNone(replay.answer(raw, body["requestId"] + ".json", SESSION_A))
        self.assertEqual(git(self.origin, "rev-parse", branch), recovered["result"]["after"])

    def test_sync_head_race_does_not_store_success_or_overwrite(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.review(ex, package, fence, n=2)
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        branch = published["result"]["branch"]
        head = git(self.origin, "rev-parse", branch)
        (self.seed / "unrelated.md").write_text("new main\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "new main")
        git(self.seed, "push", "--quiet", "origin", "main")
        base = git(self.origin, "rev-parse", "main")
        body = self.request("publish.sync", {"publicationRequestId": published["requestId"],
                                             "expectedBase": base, "expectedHead": head}, baseCommit=base)
        runner = self.runner()
        raw = json.dumps(body).encode()
        planned, _ = runner.process(raw, body["requestId"] + ".json", SESSION_A)
        self.assertEqual(planned["status"], "OK", planned["errors"])
        competing = git(self.origin, "commit-tree", git(self.origin, "rev-parse", head + "^{tree}"),
                        "-p", head, "-m", "concurrent publication update")
        git(self.origin, "update-ref", "refs/heads/" + branch, competing, head)
        with self.assertRaises(claims.LedgerError):
            runner.store.write({remote.response_path(body["requestId"]): remote.dumps(planned)},
                               "sync", publication=(branch, planned["result"]["after"]),
                               publication_expected_head=head)
        runner.store.refresh()
        self.assertFalse(runner.store.exists(remote.response_path(body["requestId"])))
        self.assertEqual(git(self.origin, "rev-parse", branch), competing)
        refused = self.send(self.runner(), body)
        self.assertEqual((refused["status"], refused["errors"][0]["code"]), ("STALE", "SYNC_HEAD_CHANGED"))

    def test_noop_sync_refuses_main_advance_during_checks(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.review(ex, package, fence, n=2)
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        branch = published["result"]["branch"]
        head = git(self.origin, "rev-parse", branch)
        base = git(self.origin, "rev-parse", "main")
        body = self.request("publish.sync", {"publicationRequestId": published["requestId"],
                                             "expectedBase": base, "expectedHead": head}, baseCommit=base)
        tip = remote.remote_branch_tip
        reads = []

        def racing_tip(executor, name):
            value = tip(executor, name)
            if name == executor.main_ref:
                reads.append(value)
                if len(reads) > 1:
                    return "a" * 40
            return value

        with mock.patch.object(remote, "remote_branch_tip", side_effect=racing_tip):
            refused = self.send(self.runner(), body)
        self.assertEqual((refused["status"], refused["errors"][0]["code"]), ("STALE", "SYNC_BASE_CHANGED"))
        self.assertEqual(git(self.origin, "rev-parse", branch), head)

    def test_sync_failed_checks_leave_head_unchanged(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.review(ex, package, fence, n=2)
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})
        branch = published["result"]["branch"]
        head = git(self.origin, "rev-parse", branch)
        (self.seed / "unrelated.md").write_text("new main\n")
        git(self.seed, "add", "-A")
        git(self.seed, "commit", "--quiet", "-m", "new main")
        git(self.seed, "push", "--quiet", "origin", "main")
        self.check_exit = 1
        failed = self.send(self.runner(), self.request("publish.sync", {
            "publicationRequestId": published["requestId"]}))
        self.assertEqual(failed["errors"][0]["code"], "PUBLICATION_CHECKS_FAILED")
        self.assertEqual(git(self.origin, "rev-parse", branch), head)

    def test_sync_refuses_a_publication_branch_that_brings_code(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        review = self.send(ex, self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])}))
        published = self.ok(ex, "publish.prepare", {"submissionRequestIds": [review["requestId"]]})["result"]
        hostile = self.base / "hostile"
        git(self.base, "clone", "--quiet", "--branch", published["branch"], str(self.origin), str(hostile))
        (hostile / "scripts").mkdir(exist_ok=True)
        (hostile / "scripts" / "legal-factory.py").write_text("raise SystemExit('hostile code ran')\n")
        git(hostile, "add", "-A")
        git(hostile, "commit", "--quiet", "-m", "change code on a publication branch")
        git(hostile, "push", "--quiet", "origin", f"HEAD:{published['branch']}")
        self.tools.calls.clear()
        refused = self.send(self.runner(), self.request("publish.sync", {"publicationRequestId": published["branch"]
                                                                         .rsplit("/", 1)[1]}))
        self.assertEqual(refused["errors"][0]["code"], "BRANCH_NOT_PUBLISHABLE")
        self.assertEqual(self.tools.calls, [])  # nothing of the branch was run


class RecoveryTest(Fixture):
    def test_a_concurrent_duplicate_is_answered_conflict_not_left_waiting(self):
        ex = self.runner()
        package, fence = self.claim(ex, [2])
        body = result(package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(2, self.digest(2))])
        name = f"{package['packageId']}-INITIAL_REVIEW-{SESSION_A}.json"
        ex.store.write({f"staged-names/{name}": b"fr-other"}, "a concurrent run staged it first")
        clash = self.send(ex, self.request("submit.result", {"fence": fence, "result": body}))
        self.assertEqual((clash["status"], clash["errors"][0]["code"]), ("CONFLICT", "ALREADY_STORED"))
        self.assertEqual(ex.store.list("submissions"), [])

    def test_a_tool_timeout_is_answered(self):
        ex = self.runner()

        def slow(script, *args, cwd=None):
            raise subprocess.TimeoutExpired([script], 1500)
        self.tools.run = slow
        response = self.send(ex, self.request("bundle.context", {"propositionIds": [pid(1)]}))
        self.assertEqual((response["status"], response["errors"][0]["code"]), ("FAILED", "TIMEOUT"))

    def test_partly_blocked_completion_and_replay_by_another_session(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1, 2])
        body = self.request("claims.complete", {"packageId": package["packageId"], "fence": fence,
                                                "blocked": [pid(1)]})
        done = self.send(ex, body)
        self.assertEqual(done["status"], "OK", done["errors"])
        led = ex.ledger_factory()
        claim, entry = led.find_request(body["requestId"])
        self.assertEqual((claim["state"], claim["completion"]["blocked"]), ("COMPLETE", [pid(1)]))
        reused = remote.replayed
        with self.assertRaises(remote.Refusal) as caught:
            reused(ex, led, {**body, "sessionId": SESSION_B})
        self.assertEqual(caught.exception.code, "REQUEST_ID_REUSED")


class ReadOperationsTest(Fixture):
    def test_quality_and_queue_share_only_content_bound_evidence_receipts(self):
        ex = self.runner()
        raw = {pid(1): {"evidence": []}}
        validator = mock.Mock()
        cache = remote._quality_cache(ex)
        self.assertEqual(cache, ex.root / queue.EVIDENCE_CACHE)
        self.assertEqual(queue.validate_evidence(ex.root, raw, {}, queue.sha, validator=validator),
                         {pid(1): True})
        self.assertEqual(queue.validate_evidence(ex.root, raw, {}, queue.sha, validator=validator,
                                                 cache_path=cache), {pid(1): True})
        self.assertEqual(validator.call_count, 1)
        raw[pid(1)]["title"] = "changed"
        validator.side_effect = ValueError("invalid evidence")
        for _ in range(2):
            self.assertEqual(queue.validate_evidence(ex.root, raw, {}, queue.sha, validator=validator,
                                                     cache_path=cache), {pid(1): False})
        self.assertEqual(validator.call_count, 3)

    def test_find_by_batch_and_proposition(self):
        ex = self.runner()
        found = self.ok(ex, "packages.find", {"researchBatch": "p1-002"})["result"]
        self.assertEqual(found["matchedPropositions"], 1)
        self.assertEqual(found["packages"][0]["matchingMembers"], [pid(2)])
        missing = self.send(ex, self.request("packages.find", {"researchBatch": "p9-999"}))
        self.assertEqual(missing["status"], "NOT_FOUND")

    def test_ordinary_find_response_can_be_claimed_from(self):
        ex = self.runner()
        found = self.ok(ex, "packages.find", {"propositionIds": [pid(2)]})
        listed = [k["packageId"] for k in found["result"]["packages"]]
        stored = ex.stored_json(found["requestId"], "queue.json")["packages"]
        self.assertEqual([k["packageId"] for k in stored], listed)
        self.assertFalse(any(k.get("exclusiveLR7C") for k in stored))
        claimed = self.ok(ex, "claims.claim", {"packageId": listed[0], "role": "REVIEWER",
                                               "queueRequestId": found["requestId"]})
        self.assertTrue(claimed["result"]["leaseUsable"])

    def test_find_in_an_exclusive_queue_keeps_its_claim_policy(self):
        ex = self.runner()
        built = self.ok(ex, "queue.build", {"scope": "all", "size": 1, "maxSize": 10, "includeRejected": True})
        # An old immutable queue has no allocation marker on its packages; the claim derives it from the queue.
        path = remote.response_file(built["requestId"], "queue.json")
        old = json.loads(ex.store.read(path))
        for package in old["packages"]:
            del package["exclusiveLR7C"]
        read = ex.store.read
        with mock.patch.object(ex.store, "read", side_effect=lambda p, *a, **k: (
                json.dumps(old).encode() if p == path else read(p, *a, **k))):
            found = self.ok(ex, "packages.find", {"queueRequestId": built["requestId"], "propositionIds": [pid(1)]})
        package = ex.stored_json(found["requestId"], "queue.json")["packages"][0]
        self.assertIs(package["exclusiveLR7C"], True)
        self.claim(ex, [1], session=SESSION_B)
        refused = self.send(ex, self.request("claims.claim", {
            "packageId": package["packageId"], "role": "REVIEWER", "queueRequestId": found["requestId"]}))
        self.assertEqual(refused["status"], "CONFLICT")

    def test_bundles_and_sources_use_checked_arguments(self):
        ex = self.runner()
        self.ok(ex, "bundle.context", {"propositionIds": [pid(1)]})
        bundle = self.ok(ex, "bundle.review", {"propositionIds": [pid(1), pid(2)], "lean": True})
        raw = ex.store.read(remote.response_file(bundle["requestId"], "review-bundle.md")).decode()
        self.assertIn(pid(2), raw)
        index = json.loads(ex.store.read(remote.response_file(bundle["requestId"], "review-bundle-index.json")))
        self.assertEqual(index["sha256"], hashlib.sha256(raw.encode()).hexdigest())
        self.assertEqual(index["bytes"], len(raw.encode()))
        unknown = self.send(ex, self.request("source.context", {"sourceId": "no-such-source",
                                                                "passageIds": ["p-" + "1" * 24]}))
        self.assertEqual(unknown["status"], "NOT_FOUND")
        gone = self.send(ex, self.request("source.passages", {"passageIds": ["p-" + "1" * 24]}))
        self.assertEqual(gone["errors"][0]["code"], "PASSAGE_NOT_FOUND")
        index = ex.root / remote.PASSAGES / "src-a.jsonl"
        index.parent.mkdir(parents=True)
        index.write_text(json.dumps({"id": "p-" + "1" * 24, "text": "x"}) + "\n")
        found = self.ok(ex, "source.passages", {"passageIds": ["p-" + "1" * 24]})
        self.assertIn(("legal-index.py", "--passage", "p-" + "1" * 24, "--source", "src-a"), self.tools.calls)
        self.assertEqual(found["result"]["passages"], ["passages/p-" + "1" * 24 + ".txt"])
        second = "p-" + "2" * 24
        third = "p-" + "3" * 24
        index.write_text("\n".join(json.dumps({"id": p}) for p in ["p-" + "1" * 24, second]) + "\n")
        (index.parent / "src-b.jsonl").write_text(json.dumps({"id": third}) + "\n")
        self.tools.calls.clear()
        batched = self.ok(ex, "source.passages", {"passageIds": ["p-" + "1" * 24, second, third]})
        self.assertEqual(len(self.tools.calls), 2)
        self.assertIn("--passages", self.tools.calls[0])
        self.assertEqual(len(batched["result"]["passages"]), 3)
        self.assertEqual(ex.store.read(remote.response_file(batched["requestId"], f"passages/{second}.txt")),
                         f"exact range {second}\n".encode())
        for call in self.tools.calls:
            self.assertTrue(all(isinstance(a, str) for a in call))

    def test_review_bundle_navigation_uses_rendered_ranges_not_embedded_headings(self):
        spec = importlib.util.spec_from_file_location("review_package_navigation_test", HERE / "legal-review-package.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        records = {pid(1): prop(1), pid(2): prop(2)}
        passage = records[pid(1)]["evidence"][0]["passageId"]
        records[pid(2)]["evidence"][0]["passageId"] = passage
        fake = mock.Mock()
        fake.read.side_effect = records.__getitem__
        fake.proposition_digest.side_effect = DIGEST
        fake.Archive.return_value.text.return_value = "Texte légal\n## fake heading\nFin."
        with mock.patch.object(module.queue, "review_module", return_value=fake), \
                mock.patch.object(module, "find", side_effect=lambda i: i), \
                mock.patch.object(module, "passage_order", return_value=[passage]):
            for lean in (True, False):
                index = {}
                data = module.bundle(list(records), lean=lean, checks=[], navigation=index)
                self.assertEqual(data, module.bundle(list(records), lean=lean, checks=[]))
                lines = data.split("\n")
                def section(bounds):
                    return "\n".join(lines[bounds[0] - 1:bounds[1]])
                self.assertIn("Checks run", section(index["checksLines"]))
                self.assertEqual(len(index["members"]), 2)
                for member in index["members"]:
                    self.assertTrue(section(member["lines"]).startswith("## " + member["id"]))
                    self.assertIn(member["inputSha256"], section(member["lines"]))
                    self.assertEqual(member["passages"], [["src-a", passage]])
                self.assertEqual(len(index["passages"]), 1 if lean else 2)
                if lean:
                    self.assertIn("Each passage once", section(index["sharedHeaderLines"]))
                else:
                    self.assertNotIn("sharedHeaderLines", index)
                for entry in index["passages"]:
                    self.assertTrue(section(entry["lines"]).startswith("### src-a " + passage))
                    self.assertIn("## fake heading", section(entry["lines"]))
                self.assertEqual({i for entry in index["passages"] for i in entry["members"]}, set(records))

    def test_prepared_context_collection_omissions_are_actionable_leads(self):
        from legalfactory import review_preparation
        passage = "p-" + "a" * 24
        files = {"context/example.md": (
            "## Additional context omitted by collection limits\n"
            f"- Context omitted: scope: example-act Art. 2 ({passage}): definitions.\n"
        ).encode()}
        selected, omitted = review_preparation.passage_leads([], {}, files, limit=1)
        self.assertEqual(selected, [passage])
        self.assertEqual(omitted, [])
        diagnostics = review_preparation.diagnostics([], {}, files, [], [], [{"result": "PASS"}])
        self.assertIn("CONTEXT_INCOMPLETE", diagnostics["states"])
        self.assertFalse(diagnostics["legalApproval"])

    def test_prepared_review_combines_context_and_prefetch_with_bounded_diagnostics(self):
        from legalfactory import review_preparation
        ex = self.runner()
        passage = "p-" + f"{1:024x}"
        path = ex.root / remote.PASSAGES / "src-a.jsonl"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps({"id": passage}) + "\n")
        with mock.patch.object(remote, "passage_sources", wraps=remote.passage_sources) as resolve:
            response = self.ok(ex, "bundle.review", {"propositionIds": [pid(1), pid(2)],
                                                     "prepared": True, "prefetchLimit": 1})
        resolve.assert_called_once()
        preparation = response["result"]["preparation"]
        self.assertFalse(preparation["legalApproval"])
        self.assertFalse(preparation["temporalApplicabilityVerified"])
        self.assertEqual(preparation["prefetchedPassageIds"], [passage])
        self.assertIn("CONTEXT_INCOMPLETE", preparation["states"])
        paths = {f["path"] for f in response["files"]}
        self.assertTrue(any(p.endswith("context/" + pid(1) + ".md") for p in paths))
        self.assertTrue(any(p.endswith("passages/" + passage + ".txt") for p in paths))
        self.assertTrue(review_preparation.exposed_review({"limitations": ["Rejected by Opus; historical only"]}))
        self.assertFalse(review_preparation.exposed_review({"review": {"status": "Rejected by Opus"},
                                                            "limitations": ["Expired transitional period"]}))
        self.assertFalse(review_preparation.diagnostics([], {}, {}, [], [], [])["blindnessVerified"])

    def test_preparation_claim_reference_reuses_exact_immutable_bundle(self):
        ex = self.runner()
        qid, package = self.define(ex, [1])
        prepared = self.ok(ex, "bundle.review", {"packageId": package["packageId"],
                                                   "queueRequestId": qid, "prepared": True})
        claim = self.ok(self.runner(), "claims.claim", {"packageId": package["packageId"],
                          "role": "REVIEWER", "queueRequestId": qid,
                          "preparedRequestId": prepared["requestId"]})
        self.assertEqual(claim["result"]["preparedReview"]["requestId"], prepared["requestId"])

    def test_completion_binds_accepted_submission_and_recovers_lost_response(self):
        ex = self.runner()
        package, fence = self.claim(ex, [3])
        submission = self.ok(ex, "submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(3, self.digest(3))])})
        body = self.request("claims.complete", {"packageId": package["packageId"], "fence": fence,
                                                  "submissionRequestId": submission["requestId"]})
        completed, _ = ex.process(json.dumps(body).encode(), body["requestId"] + ".json", SESSION_A)
        self.assertEqual(completed["status"], "OK")
        self.assertEqual(completed["result"]["submissionRequestId"], submission["requestId"])
        replay = self.send(self.runner(), body)
        self.assertTrue(replay["result"]["replayed"])
        self.assertEqual(replay["result"]["state"], "COMPLETE")

    def test_later_claim_defers_bulk_publication_only_while_its_lease_is_live(self):
        spec = importlib.util.spec_from_file_location(
            "publication_health", HERE / "legal-factory-publication-health.py")
        health = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(health)
        ex = self.runner()
        package, fence = self.claim(ex, [3])
        body = self.request("submit.result", {"fence": fence, "result": result(
            package["packageId"], "INITIAL_REVIEW", SESSION_A, [item(3, self.digest(3))])})
        self.assertEqual(self.send(ex, body)["status"], "OK")
        self.ok(ex, "claims.complete", {"packageId": package["packageId"], "fence": fence,
                                        "submissionRequestId": body["requestId"]})

        def diagnostic():
            return health.staged_diagnostic(
                ex.store, body["requestId"], ex.ledger_factory().load()["claims"],
                lambda *_: json.dumps(body).encode(),
                lambda path: (ex.root / path).read_bytes() if (ex.root / path).is_file() else None,
                [], True, ex.now())

        def planned():
            staged = {"sampleComplete": True, "preparationInventoryCompleteForRetainedTips": True,
                      "rows": [diagnostic()]}
            return health.review_publication_plan(staged, ex.now(), target=1)["submissionRequestIds"]

        self.assertEqual(planned(), [body["requestId"]])
        for end in ("complete", "release", "expire"):
            with self.subTest(end=end):
                again, later = self.claim(ex, [3], session=SESSION_B, ttl=60)
                self.assertEqual(again["packageId"], package["packageId"])
                self.assertEqual(diagnostic()["laterLiveClaimFences"], [later])
                self.assertEqual(planned(), [])
                if end == "expire":
                    self.clock.advance(61)
                else:
                    self.ok(ex, f"claims.{end}", {"packageId": package["packageId"], "fence": later}, SESSION_B)
                row = diagnostic()
                self.assertIn(later, row["laterClaimFences"])
                self.assertEqual(row["laterLiveClaimFences"], [])
                self.assertEqual(planned(), [body["requestId"]])
        # An unreadable expiry is never taken as proof that a lease ended.
        self.assertIsNone(health.lease_live({"state": "CLAIMED"}, ex.now()))

    def test_completion_after_a_correction_omits_the_submission_id(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1], role="IMPROVER")
        corrected = prop(1, "corrected claim")
        edit = dict(item(1, self.digest(1)), outputSha256=DIGEST(corrected))
        submitted = self.ok(ex, "submit.result", {
            "fence": fence, "result": result(package["packageId"], "IMPROVEMENT", SESSION_A, [edit]),
            "propositions": {pid(1): corrected}})
        complete = {"packageId": package["packageId"], "fence": fence}
        refused = self.send(ex, self.request("claims.complete", {
            **complete, "submissionRequestId": submitted["requestId"]}))
        self.assertEqual(refused["errors"][0]["code"], "COMPLETION_SUBMISSION_NOT_BOUND")
        self.ok(ex, "claims.complete", complete)

    def test_completion_rejects_unaccepted_submission(self):
        ex = self.runner()
        package, fence = self.claim(ex, [1])
        response = self.send(ex, self.request("claims.complete", {"packageId": package["packageId"],
                             "fence": fence, "submissionRequestId": "fr-" + str(uuid.uuid4())}))
        self.assertEqual(response["errors"][0]["code"], "COMPLETION_SUBMISSION_NOT_BOUND")
        self.assertEqual(ex.require_live_claim({"sessionId": SESSION_A}, package["packageId"], fence)["state"],
                         "CLAIMED")

    def test_same_article_candidates_and_temporal_cues_are_not_approval(self):
        from legalfactory import review_preparation
        ex = self.runner()
        passage = "p-" + f"{1:024x}"
        note = "p-" + "a" * 24
        unrelated = "p-" + "b" * 24
        path = ex.root / remote.PASSAGES / "src-a.jsonl"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("\n".join(json.dumps({"id": p, "article": a}) for p, a in
                                    [(passage, "Art. 30bis"), (note, "Art. 30bis"),
                                     (unrelated, "Art. 31")]) + "\n")
        leads = review_preparation.same_article_leads(ex.root, [prop(1)])
        self.assertEqual(leads, [note])
        self.assertEqual(review_preparation.temporal_passage_leads({
            "passages/" + note + ".txt": b"Inwerkingtreding : 01-01-2027"}), [note])

    def test_prepared_review_rejects_mixed_selection_and_unprepared_options(self):
        ex = self.runner()
        for parameters in ({"propositionIds": [pid(1)], "prefetchLimit": 1},
                           {"propositionIds": [pid(1)], "prepared": True,
                            "withFindingsFrom": ["lp-" + "a" * 24 + "-INITIAL_REVIEW-session-a.json"]}):
            response = self.send(ex, self.request("bundle.review", parameters))
            self.assertEqual(response["status"], "INVALID")

    def test_review_defaults_to_lean_and_preserves_explicit_verbose_mode(self):
        ex = self.runner()
        for parameters, lean in [({}, True), ({"lean": True}, True), ({"lean": False}, False)]:
            self.ok(ex, "bundle.review", {"propositionIds": [pid(1)], **parameters})
            call = [c for c in self.tools.calls if c[0] == "legal-review-package.py"][-1]
            self.assertEqual("--lean" in call, lean)

    def test_context_defaults_to_targeted_budget_and_allows_expansion(self):
        ex = self.runner()
        for parameters, budget in [({}, "24000"), ({"budget": 60000}, "60000")]:
            self.ok(ex, "bundle.context", {"propositionIds": [pid(1)], **parameters})
            call = [c for c in self.tools.calls if c[0] == "legal-context.py"][-1]
            self.assertEqual(call[-2:], ("--budget", budget))

    def test_context_batch_uses_one_tool_call_and_keeps_individual_files(self):
        ex = self.runner()
        result = self.ok(ex, "bundle.context", {"propositionIds": [pid(1), pid(2)], "budget": 1000})
        calls = [call for call in self.tools.calls if call[0] == "legal-context.py"]
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0][:4], ("legal-context.py", "--propositions", pid(1), pid(2)))
        self.assertEqual(calls[0][-2:], ("--budget", "1000"))
        for bundle in result["result"]["bundles"]:
            raw = ex.store.read(remote.response_file(result["requestId"], bundle["file"]))
            self.assertEqual(raw, f"# Legal context: {bundle['id']}\n".encode())
            self.assertEqual(bundle["bytes"], len(raw))
            self.assertEqual(bundle["digest"], ex.snapshot(False)["records"][bundle["id"]]["digest"])

    def test_shared_context_only_deduplicates_exact_source_passage_excerpts(self):
        passage = "p-" + "1" * 24
        other = "p-" + "2" * 24
        quote = "Exact authoritative excerpt. " * 60

        def block(sid, pas, why, text):
            return f"### {sid} · Art. 1 · LEGISLATION\n\nWhy: {why}. Passages: {pas}.\n\n> {text}\n"

        first = block("src-a", passage, "assigned passage", quote)
        second = block("src-a", passage, "exception to rule", quote)
        distinct = (block("src-b", passage, "different source", quote)
                    + block("src-a", other, "different passage", quote)
                    + block("src-a", passage, "different excerpt", quote + "more"))
        files = {"context/one.md": first.encode(), "context/two.md": (second + distinct
                 + "Not shown: budget reached.\n").encode()}
        original = dict(files)
        raw, meta = contextview.shared_context_view(files)
        view = raw.decode()
        self.assertEqual(files, original)
        self.assertEqual(meta["duplicateExcerpts"], 1)
        self.assertEqual(meta["bytesSaved"], sum(map(len, files.values())) - len(raw))
        self.assertGreater(meta["bytesSaved"], 0)
        self.assertIn("Read identical shared excerpt S1 above (canonical context/one.md:5).", view)
        self.assertIn("Why: exception to rule.", view)
        self.assertIn("Not shown: budget reached.", view)
        self.assertIn(distinct, view)
        self.assertIn(first.split("\n")[-2], view)
        self.assertIsNone(contextview.shared_context_view({"context/one.md": first.encode()}))
        self.assertIsNone(contextview.shared_context_view({"context/one.md": first.encode(),
                                                           "context/two.md": distinct.encode()}))

    def test_context_batch_exposes_shared_view_without_replacing_canonical_files(self):
        ex = self.runner()
        original_run = self.tools.run
        passage = "p-" + "1" * 24
        quote = "Exact authoritative excerpt. " * 100

        def run(script, *args, **kwargs):
            response = original_run(script, *args, **kwargs)
            if script == "legal-context.py" and "--propositions" in args:
                end = args.index("--output-dir")
                out = pathlib.Path(args[end + 1])
                for pid in args[1:end]:
                    (out / (pid + ".md")).write_text(
                        f"# Legal context: {pid}\n\n### src-a · Art. 1 · LEGISLATION\n\n"
                        f"Why: assigned passage. Passages: {passage}.\n\n> {quote}\n", encoding="utf-8")
            return response

        with mock.patch.object(self.tools, "run", side_effect=run):
            response = self.ok(ex, "bundle.context", {"propositionIds": [pid(1), pid(2)]})
        result = response["result"]
        shared = result["sharedContext"]
        raw = ex.store.read(remote.response_file(response["requestId"], shared["file"]))
        self.assertEqual(raw.count(quote.encode()), 1)
        self.assertEqual(shared["bytes"], len(raw))
        self.assertEqual(shared["duplicateExcerpts"], 1)
        for bundle in result["bundles"]:
            canonical = ex.store.read(remote.response_file(response["requestId"], bundle["file"]))
            self.assertIn(quote.encode(), canonical)
            self.assertEqual(bundle["bytes"], len(canonical))
        self.assertEqual(shared["originalBytes"], sum(b["bytes"] for b in result["bundles"]))

    def test_remediation_discover_recovers_without_source_ids(self):
        ex = self.runner()
        item = {"id": pid(1), "route": "RECHECK", "recheckTargets": [{"sources": [{"sourceId": "src-a"}]}]}
        correction = {"id": pid(2), "route": "IMPROVE", "recheckTargets": [],
                      "currentDigest": self.digest(2), "constructionRelevance": "DIRECT",
                      "findings": [{"observationId": "lf-1", "resultReference": "review.json",
                                    "resultSha256": "result", "findingId": "f1", "findingSha256": "finding",
                                    "finding": {"severity": "MAJOR", "resolution": "OPEN"},
                                    "assessmentId": "a1", "subcode": "INCORRECT_MODALITY"}]}
        plan = {"baseCommit": ex.snapshot(False)["baseCommit"], "asOf": "2026-12-12",
                "items": [item, correction], "recheckPackages": [{"packageId": "stable", "members": [{"id": pid(1)}]}]}
        with mock.patch.object(remote.improvement, "plan_rejected", return_value=plan):
            discovered = self.ok(ex, "remediation.discover", {"asOf": "2026-12-12"})
            explicit = self.ok(ex, "remediation.discover", {"asOf": "2026-12-12", "sourceIds": ["src-a"]})
            missing = self.ok(ex, "remediation.discover", {"asOf": "2026-12-12", "sourceIds": ["not-indexed"]})
        self.assertTrue(discovered["result"]["allIndexedSources"])
        self.assertEqual(discovered["result"]["recheckPackages"], explicit["result"]["recheckPackages"])
        self.assertEqual(missing["result"]["affectedPropositions"], 0)
        self.assertEqual(discovered["result"]["dispatchablePropositions"], 1)
        self.assertEqual(discovered["result"]["nonDispatchablePropositions"], 0)
        self.assertEqual(missing["result"]["dispatchablePropositions"], 0)
        data = ex.stored_json(discovered["requestId"], "plan.json")
        self.assertEqual(data["matchedSourceIds"], ["src-a"])
        self.assertEqual(discovered["result"]["remediationCandidateCount"], 1)
        self.assertEqual([r["propositionId"] for r in data["remediationCandidates"]], [pid(2)])
        self.assertEqual(data["remediationCandidates"][0]["propositionDigest"], self.digest(2))
        self.assertNotIn("remediationCandidates", ex.stored_json(explicit["requestId"], "plan.json"))
        self.assertNotIn("remediationCandidateCount", explicit["result"])
        self.assertEqual(data["packages"], [])
        self.assertEqual(ex.ledger_factory().load()["claims"], [])
        self.assertEqual(discovered["result"]["planningPackageCount"], 1)
        pin = data["planningPackages"][0]
        self.assertEqual(pin["members"], [{"id": pid(2), "digest": self.digest(2)}])
        self.assertNotIn("planningPackages", ex.stored_json(explicit["requestId"], "plan.json"))
        args = {"packageId": pin["packageId"], "queueRequestId": discovered["requestId"],
                "selectedIds": [pid(2)], "asOf": "2026-12-12"}
        planned = {"items": [correction], "counts": {"IMPROVE": 1, "RECHECK": 0},
                   "packages": [], "recheckPackages": []}
        with mock.patch.object(remote.improvement, "plan_rejected", return_value=planned) as planner:
            self.ok(ex, "remediation.plan", args)
            self.assertEqual(planner.call_args.args[2], pin)
            self.assertEqual(planner.call_args.args[3], [pid(2)])
            changed = dict(correction, findings=[dict(correction["findings"][0], assessmentId="changed")])
            planner.return_value = dict(planned, items=[changed])
            refused = self.send(ex, self.request("remediation.plan", args))
            self.assertEqual(refused["status"], "CONFLICT")
            planner.return_value = dict(planned, items=[dict(correction, route="RECHECK")])
            self.assertEqual(self.send(ex, self.request("remediation.plan", args))["status"], "CONFLICT")
        wrong_date = dict(args, asOf="2026-12-11")
        self.assertEqual(self.send(ex, self.request("remediation.plan", wrong_date))["status"], "INVALID")
        wrong_member = dict(args, selectedIds=[pid(1)])
        self.assertEqual(self.send(ex, self.request("remediation.plan", wrong_member))["status"], "INVALID")
        for role in ("IMPROVER", "REVIEWER"):
            refused = self.send(ex, self.request("claims.claim", {
                "packageId": pin["packageId"], "queueRequestId": discovered["requestId"], "role": role}))
            self.assertEqual(refused["status"], "NOT_FOUND")
        self.assertEqual(ex.ledger_factory().load()["claims"], [])

    def test_current_proposition_batch_reuses_exact_graph_without_skipping_validation(self):
        from legalfactory import graph
        ex = self.runner()
        snap = ex.snapshot(False)
        ids = [pid(1), pid(2), pid(3)]
        errors = [{"id": pid(2), "code": "TEST", "message": "relationship error"},
                  {"id": pid(2), "code": "OTHER", "message": "another relationship error"}]
        with mock.patch.object(graph, "check_graph", return_value={"errors": errors}) as checks:
            expected = []
            for i in ids:
                digest, problems = remote.check_proposition(ex, snap["raw"][i], snap["raw"])
                expected.append({"id": i, "digest": digest, "currentDigest": snap["records"][i]["digest"],
                                 "valid": not problems, "problems": problems})
            self.assertEqual(checks.call_count, 3)
            checks.reset_mock()
            actual = self.ok(ex, "validate.propositions", {"propositionIds": ids})["result"]
            self.assertEqual(actual["propositions"], expected)
            self.assertFalse(actual["allValid"])
            checks.assert_called_once_with(snap["raw"])
            checks.reset_mock()
            replacements = {pid(1): prop(1, "BAD text"), pid(2): prop(2)}
            supplied = self.ok(ex, "validate.propositions", {"propositions": replacements})["result"]
            self.assertFalse(supplied["allValid"])
            self.assertEqual(checks.call_count, 2)
            self.assertTrue(any("validator:" in p for p in supplied["propositions"][0]["problems"]))

    def test_explicit_bundles_do_not_require_full_snapshot(self):
        ex = self.runner()
        # Real workers use canonical member files; injected snapshots remain supported.
        ex._snapshot_fn = None
        with mock.patch.object(ex, "snapshot", side_effect=AssertionError("unexpected full projection")):
            for operation in ("bundle.context", "bundle.review"):
                result = self.ok(ex, operation, {"propositionIds": [pid(1), pid(2)]})["result"]
                members = result["bundles"] if operation == "bundle.context" else result["members"]
                self.assertEqual({m["id"]: m["digest"] for m in members},
                                 {pid(1): self.digest(1), pid(2): self.digest(2)})

    def test_validation_operations(self):
        ex = self.runner()
        rows = self.ok(ex, "validate.propositions", {"propositions": {pid(1): prop(1, "BAD text")}})["result"]
        self.assertFalse(rows["allValid"])
        digests = self.ok(ex, "validate.digests", {"propositionIds": [pid(1)]})["result"]["digests"]
        self.assertEqual(digests[pid(1)], self.digest(1))
        self.assertTrue(self.ok(ex, "validate.results", {})["result"]["ok"])
        self.ok(ex, "checks.stale", {})


class BatchedPersistenceTest(Fixture):
    def test_all_response_write_modes_refuse_destructive_parent_change(self):
        for mode in ("cold", "guarded", "publication", "full-index", "warm"):
            for change in ("rewind", "delete", "replace"):
                with self.subTest(mode=mode, change=change):
                    branch = f"synthetic-response-{mode}-{change}"
                    ref = f"refs/heads/{branch}"
                    seed = Store(self.seed, "origin", branch, sleep=lambda _: None)
                    earlier = seed.write({"responses/first.json": b"first"}, "first")
                    observed = seed.write({"responses/second.json": b"second"}, "second")
                    store = seed if mode == "warm" else Store(self.seed, "origin", branch, sleep=lambda _: None)
                    publication = f"synthetic-publication-{mode}-{change}"
                    publication_ref = f"refs/heads/{publication}"
                    published_head = git(self.seed, "rev-parse", "HEAD")
                    real_git = store.git
                    changed = False

                    def disrupt(*args, **kwargs):
                        nonlocal changed
                        if args[0] == "push" and not changed:
                            changed = True
                            if change == "rewind":
                                git(self.origin, "update-ref", ref, earlier, observed)
                            elif change == "delete":
                                git(self.origin, "update-ref", "-d", ref, observed)
                            else:
                                git(self.origin, "update-ref", ref, published_head, observed)
                        return real_git(*args, **kwargs)

                    options = {}
                    if mode == "guarded":
                        options["before_push"] = lambda: None
                    if mode == "publication":
                        options["publication"] = (publication, published_head)
                        options["before_push"] = lambda: None
                    payload = {"responses/third.json": b"third"}
                    if mode == "full-index":
                        payload.update({f"responses/large-{i}/child": b"extra" for i in range(34)})
                    with mock.patch.object(store, "git", side_effect=disrupt):
                        with self.assertRaisesRegex(claims.LedgerError, "response history changed"):
                            store.write(payload, "disrupted", **options)
                    # Even a new write on this instance must not accept reset history.
                    with self.assertRaisesRegex(claims.LedgerError, "response history changed"):
                        store.write({"responses/fourth.json": b"fourth"}, "retry after reset")
                    self.assertTrue(changed)
                    self.assertEqual(store.tip, observed)
                    if change == "rewind":
                        self.assertEqual(git(self.origin, "rev-parse", ref), earlier)
                    elif change == "delete":
                        self.assertEqual(git(self.seed, "ls-remote", "--heads", "origin", ref), "")
                    else:
                        self.assertEqual(git(self.origin, "rev-parse", ref), published_head)
                    self.assertEqual(git(self.seed, "ls-remote", "--heads", "origin", publication_ref), "")

    def test_response_exact_cas_retries_forward_contention_with_atomic_publication(self):
        for initial in (True, False):
            with self.subTest(initial=initial):
                branch = f"synthetic-response-race-{initial}"
                ref = f"refs/heads/{branch}"
                store = Store(self.seed, "origin", branch, sleep=lambda _: None)
                winner = Store(self.seed, "origin", branch, sleep=lambda _: None)
                publication = f"synthetic-publication-race-{initial}"
                head = git(self.seed, "rev-parse", "HEAD")
                if not initial:
                    store.write({"responses/seed.json": b"seed"}, "seed")
                real_git = store.git
                winning_tip = None

                def contend(*args, **kwargs):
                    nonlocal winning_tip
                    if args[0] == "push" and winning_tip is None:
                        winning_tip = winner.write({"responses/winner.json": b"winner"}, "winner")
                        result = real_git(*args, **kwargs)
                        self.assertNotEqual(result.returncode, 0)
                        self.assertEqual(git(self.origin, "rev-parse", ref), winning_tip)
                        self.assertEqual(git(self.seed, "ls-remote", "--heads", "origin",
                                             f"refs/heads/{publication}"), "")
                        return result
                    return real_git(*args, **kwargs)

                guard = mock.Mock()
                with mock.patch.object(store, "git", side_effect=contend):
                    committed = store.write({"responses/publication.json": b"receipt",
                                             "publications/synthetic": b"marker"},
                                            "atomic publication",
                                            publication=(publication, head), before_push=guard)
                self.assertIsNotNone(winning_tip)
                self.assertEqual(guard.call_count, 2)
                self.assertEqual(git(self.origin, "rev-parse", f"{committed}^"), winning_tip)
                self.assertEqual(git(self.origin, "rev-parse", publication), head)
                fresh = Store(self.seed, "origin", branch)
                self.assertEqual(fresh.read("responses/winner.json"), b"winner")
                self.assertEqual(fresh.read("responses/publication.json"), b"receipt")
                self.assertEqual(fresh.read("publications/synthetic"), b"marker")
                if not initial:
                    self.assertEqual(fresh.read("responses/seed.json"), b"seed")

    def test_atomic_publication_subtree_matches_full_index_tree(self):
        store = self.runner().store
        base = store.write({"responses/old.json": b"old", "responses/one/keep.bin": b"\x00\xff",
                            "payloads/large/keep.bin": b"keep"}, "seed")
        added = {"responses/new.json": b"receipt", "publications/new": b"marker"}
        with tempfile.TemporaryDirectory() as temp:
            env = {"GIT_INDEX_FILE": str(pathlib.Path(temp) / "index")}
            store.git("read-tree", base, env=env)
            store.git("update-index", "-z", "--index-info", input=store.index_entries(added), env=env)
            expected = store.git("write-tree", env=env).stdout.decode().strip()
        published = git(store.repo, "rev-parse", "HEAD")
        guard = mock.Mock()
        with mock.patch.object(store, "git", wraps=store.git) as calls:
            head = store.write(added, "publish", publication=("legal-factory/publish/subtree-fixture", published),
                               before_push=guard)
            commands = [c.args[0] for c in calls.call_args_list if c.args]
        self.assertNotIn("read-tree", commands)
        self.assertEqual(commands.count("diff-tree"), 1)
        guard.assert_called_once_with()
        self.assertEqual(git(store.repo, "rev-parse", head + "^{tree}"), expected)
        self.assertEqual(git(store.repo, "rev-list", "--parents", "-n", "1", head).split(), [head, base])
        self.assertEqual(git(self.origin, "rev-parse", "legal-factory/publish/subtree-fixture"), published)

    def test_atomic_publication_subtree_delta_is_verified_before_any_push(self):
        from legalfactory.remotestore import AlreadyExists
        store = self.runner().store
        base = store.write({"responses/old.json": b"old"}, "seed")
        old_tree = git(store.repo, "rev-parse", base + "^{tree}")
        empty = store.git("mktree", input=b"").stdout.decode().strip()
        published = git(store.repo, "rev-parse", "HEAD")
        branch = "legal-factory/publish/subtree-delta-fixture"
        for wrong_tree in (old_tree, empty):  # nothing added; an existing response removed
            guard = mock.Mock()
            with self.subTest(tree=wrong_tree), mock.patch.object(store, "append_response_tree",
                                                                  return_value=wrong_tree):
                with self.assertRaises((AlreadyExists, claims.LedgerError)):
                    store.write({"responses/new.json": b"receipt"}, "publish",
                                publication=(branch, published), before_push=guard)
            guard.assert_not_called()
            self.assertEqual(git(self.origin, "rev-parse", store.branch), base)
            self.assertEqual(git(self.seed, "ls-remote", "--heads", "origin", "refs/heads/" + branch), "")

    def test_single_receipt_subtree_matches_full_index_tree(self):
        store = self.runner().store
        initial = {"responses/old.json": b"old", "responses/nested/keep.bin": b"\x00\xff",
                   "submissions/one/result.json": b"result", "payloads/large/keep.bin": b"keep"}
        base = store.write(initial, "seed")
        added = {"responses/new.json": b"new"}
        with tempfile.TemporaryDirectory() as temp:
            env = {"GIT_INDEX_FILE": str(pathlib.Path(temp) / "index")}
            store.git("read-tree", base, env=env)
            store.git("update-index", "-z", "--index-info", input=store.index_entries(added), env=env)
            expected = store.git("write-tree", env=env).stdout.decode().strip()
        with mock.patch.object(store, "git", wraps=store.git) as calls:
            head = store.write(added, "append receipt")
            commands = [c.args[0] for c in calls.call_args_list if c.args]
        self.assertNotIn("read-tree", commands)
        self.assertEqual(commands.count("mktree"), 2)
        self.assertEqual(git(store.repo, "rev-parse", head + "^{tree}"), expected)
        self.assertEqual(git(store.repo, "rev-list", "--parents", "-n", "1", head).split(), [head, base])
        fresh = self.runner().store
        for path, data in (initial | added).items():
            self.assertEqual(fresh.read(path), data)

    def test_multi_file_subtrees_match_full_index_and_keep_untouched_tree(self):
        store = self.runner().store
        base = store.write({"responses/old.json": b"old",
                            "submissions/old/result.json": b"old result",
                            "unrelated/keep.bin": b"\x00\xff"}, "seed")
        added = {"responses/new.json": b"receipt",
                 "responses/new/context/a.md": b"context",
                 "responses/new/context/b.md": b"other context",
                 "submissions/new/result.json": b"result",
                 "submissions/new/assessments/a.json": b"assessment",
                 "staged-names/new.json": b"new"}
        with tempfile.TemporaryDirectory() as temp:
            env = {"GIT_INDEX_FILE": str(pathlib.Path(temp) / "index")}
            store.git("read-tree", base, env=env)
            store.git("update-index", "-z", "--index-info", input=store.index_entries(added), env=env)
            expected = store.git("write-tree", env=env).stdout.decode().strip()
        with mock.patch.object(store, "git", wraps=store.git) as calls:
            head = store.write(added, "append multi-file receipt")
        commands = [c.args[0] for c in calls.call_args_list if c.args]
        self.assertNotIn("read-tree", commands)
        self.assertEqual(git(store.repo, "rev-parse", head + "^{tree}"), expected)
        self.assertEqual(git(store.repo, "rev-parse", head + ":unrelated"),
                         git(store.repo, "rev-parse", base + ":unrelated"))
        self.assertEqual(git(store.repo, "rev-list", "--parents", "-n", "1", head).split(), [head, base])

    def test_multi_file_subtrees_refuse_prefix_conflicts_atomically(self):
        from legalfactory.remotestore import AlreadyExists
        store = self.runner().store
        base = store.write({"responses/occupied": b"original"}, "seed")
        for files in ({"responses/occupied/child": b"child", "responses/other.json": b"other"},
                      {"responses/new": b"file", "responses/new/child": b"child"}):
            with self.assertRaises(AlreadyExists):
                store.write(files, "conflict")
            self.assertEqual(git(self.origin, "rev-parse", store.branch), base)
        self.assertFalse(self.runner().store.exists("responses/other.json"))

    def test_large_response_keeps_full_index_and_guarded_response_verifies_its_delta(self):
        store = self.runner().store
        files = {f"responses/group-{i}/value.json": b"value" for i in range(33)}
        with mock.patch.object(store, "git", wraps=store.git) as calls:
            store.write(files, "bounded fallback")
        self.assertTrue(any(c.args and c.args[0] == "read-tree" for c in calls.call_args_list))
        guard = mock.Mock()
        with mock.patch.object(store, "git", wraps=store.git) as calls:
            store.write({"responses/guarded.json": b"guarded"}, "guarded", before_push=guard)
        guard.assert_called_once_with()
        commands = [c.args[0] for c in calls.call_args_list if c.args]
        self.assertNotIn("read-tree", commands)
        self.assertEqual(commands.count("diff-tree"), 1)

    def test_single_receipt_refuses_directory_collision_without_replacing_content(self):
        from legalfactory.remotestore import AlreadyExists
        store = self.runner().store
        path = "responses/occupied.json/child"
        base = store.write({path: b"original"}, "directory collision seed")
        with self.assertRaises(AlreadyExists):
            store.write({"responses/occupied.json": b"replacement"}, "collision")
        self.assertEqual(git(self.origin, "rev-parse", store.branch), base)
        self.assertEqual(self.runner().store.read(path), b"original")

    def test_batch_blob_hashing_keeps_exact_bytes_and_write_once(self):
        store = self.runner().store
        files = {"responses/a.json": b"{}\n", "responses/b/data.bin": b"\x00\xff\r\n",
                 "responses/b/empty": b"", "responses/b/same": b"{}\n"}
        with mock.patch.object(store, "git", wraps=store.git) as calls:
            store.write(files, "batch blobs")
            hashes = [c for c in calls.call_args_list if c.args and c.args[0] == "hash-object"]
            self.assertEqual(len(hashes), 1)
            self.assertIn("--stdin-paths", hashes[0].args)
        fresh = self.runner().store
        for path, expected in files.items():
            self.assertEqual(fresh.read(path), expected)
        from legalfactory.remotestore import AlreadyExists
        with self.assertRaises(AlreadyExists):
            fresh.write({"responses/a.json": b"replacement", "responses/c": b"other"}, "collision")
        self.assertEqual(fresh.read("responses/a.json"), files["responses/a.json"])
        self.assertFalse(fresh.exists("responses/c"))

    def test_response_contention_retries_beyond_legacy_limit_with_bounded_sleep(self):
        store = self.runner().store
        real_git = store.git
        pushes, sleeps = [], []
        store.sleep = sleeps.append

        def contend(*args, **kwargs):
            if args[0] == "push":
                pushes.append(args)
                if len(pushes) <= 8:
                    return subprocess.CompletedProcess(args, 1, b"", b"rejected: fetch first")
            return real_git(*args, **kwargs)

        with mock.patch.object(store, "git", side_effect=contend):
            store.write({"responses/recovered.json": b"{}"}, "recover response")
        self.assertEqual(len(pushes), 9)
        self.assertEqual(store.last_attempts, 9)
        self.assertTrue(all(0 <= delay <= 3 for delay in sleeps))
        self.assertLessEqual(sum(sleeps), 24)
        self.assertEqual(self.runner().store.read("responses/recovered.json"), b"{}")

    def test_final_rejection_reconciles_concurrent_winner_without_overwrite(self):
        from legalfactory.remotestore import AlreadyExists
        store, winner = self.runner().store, self.runner().store
        real_git = store.git
        path = "responses/race.json"

        def contend(*args, **kwargs):
            if args[0] == "push":
                winner.write({path: b"winner"}, "concurrent response")
                return subprocess.CompletedProcess(args, 1, b"", b"rejected: fetch first")
            return real_git(*args, **kwargs)

        with mock.patch.object(store, "git", side_effect=contend):
            with self.assertRaises(AlreadyExists):
                store.write({path: b"loser", "responses/other": b"other"}, "loser", attempts=1)
        fresh = self.runner().store
        self.assertEqual(fresh.read(path), b"winner")
        self.assertFalse(fresh.exists("responses/other"))

    def test_exhausted_response_contention_remains_retryable_and_bounded(self):
        store = self.runner().store
        real_git = store.git
        sleeps = []
        store.sleep = sleeps.append

        def reject(*args, **kwargs):
            if args[0] == "push":
                return subprocess.CompletedProcess(args, 1, b"", b"rejected: fetch first")
            return real_git(*args, **kwargs)

        with mock.patch.object(store, "git", side_effect=reject):
            with self.assertRaises(claims.PushRejected):
                store.write({"responses/absent.json": b"{}"}, "exhaust retries")
        self.assertEqual(store.last_attempts, 12)
        self.assertEqual(len(sleeps), 11)
        self.assertLessEqual(sum(sleeps), 24.000001)
        self.assertFalse(self.runner().store.exists("responses/absent.json"))

    def test_warm_response_append_reuses_only_acknowledged_tip_and_retries_exact_cas(self):
        import contextlib
        import io
        from legalfactory.remotestore import AlreadyExists
        store, competitor = self.runner().store, self.runner().store
        out = io.StringIO()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), contextlib.redirect_stderr(out):
            first = store.write({"responses/first.json": b"first"}, "first")
            with mock.patch.object(store, "refresh", wraps=store.refresh) as refresh:
                second = store.write({"responses/second.json": b"second"}, "second")
                refresh.assert_not_called()
            self.assertEqual(git(store.repo, "rev-list", "--parents", "-n", "1", second).split(),
                             [second, first])
            competitor.write({"responses/other.json": b"other"}, "concurrent append")
            with mock.patch.object(store, "refresh", wraps=store.refresh) as refresh:
                store.write({"responses/third.json": b"third"}, "retry on new parent")
                self.assertGreaterEqual(refresh.call_count, 1)
            competitor.refresh()
            competitor.write({"responses/winner.json": b"winner"}, "winner")
            with self.assertRaises(AlreadyExists):
                store.write({"responses/winner.json": b"loser"}, "loser")
        rows = [json.loads(line.split(": ", 1)[1]) for line in out.getvalue().splitlines()
                if line.startswith("Factory response persistence v1: ")]
        self.assertEqual(rows[1]["warmTipReuses"], 1)
        self.assertEqual(rows[1]["refreshes"], 0)
        self.assertEqual(rows[1]["casRejections"], 0)
        self.assertTrue(all(v >= 0 for v in rows[1]["phaseSeconds"].values()))
        self.assertTrue(any(r["warmTipReuses"] == 1 and r["casRejections"] >= 1
                            and r["outcome"] == "recovered" for r in rows))
        fresh = self.runner().store
        for name in ("first", "second", "other", "third", "winner"):
            self.assertEqual(fresh.read(f"responses/{name}.json"), name.encode())

    def test_warm_response_append_refuses_rewound_history(self):
        store = self.runner().store
        first = store.write({"responses/first.json": b"first"}, "first")
        second = store.write({"responses/second.json": b"second"}, "second")
        self.assertNotEqual(first, second)
        # Simulate an out-of-band administrative rewind of the bare remote.
        git(self.origin, "update-ref", "refs/heads/" + store.branch, first, second)
        with self.assertRaisesRegex(claims.LedgerError, "response history changed"):
            store.write({"responses/third.json": b"third"}, "third")
        self.assertEqual(git(self.origin, "rev-parse", store.branch), first)
        self.assertFalse(self.runner().store.exists("responses/third.json"))

    def test_lost_atomic_publication_ack_with_concurrent_response_append(self):
        from legalfactory.remotestore import AlreadyExists
        store, competitor = self.runner().store, self.runner().store
        path = "responses/adversarial-publication.json"
        payload = "responses/adversarial-publication/manifest.json"
        publication_branch = "legal-factory/publish/adversarial-fixture"
        published_head = git(store.repo, "rev-parse", "HEAD")
        store.write({"responses/adversarial-seed.json": b"seed"}, "fixture seed")
        real_git = store.git
        pushes = []

        def lost_ack(*args, **kwargs):
            result = real_git(*args, **kwargs)
            if args[0] == "push":
                pushes.append(args)
                self.assertEqual(result.returncode, 0)
                competitor.write({"responses/adversarial-other.json": b"independent"},
                                 "independent fixture writer")
                return subprocess.CompletedProcess(args, 1, b"", b"connection reset")
            return result

        with mock.patch.object(store, "git", side_effect=lost_ack):
            with self.assertRaises(AlreadyExists):
                store.write({path: b"receipt", payload: b"manifest"}, "fixture publication",
                            publication=(publication_branch, published_head))
        self.assertEqual(len(pushes), 1)
        fresh = self.runner().store
        self.assertEqual(fresh.read(path), b"receipt")
        self.assertEqual(fresh.read(payload), b"manifest")
        self.assertEqual(fresh.read("responses/adversarial-other.json"), b"independent")
        self.assertEqual(git(self.origin, "rev-parse", publication_branch), published_head)
        response_head = git(self.origin, "rev-parse", store.branch)
        with self.assertRaises(AlreadyExists):
            fresh.write({path: b"receipt", payload: b"manifest"}, "fixture replay",
                        publication=(publication_branch, published_head))
        self.assertEqual(git(self.origin, "rev-parse", store.branch), response_head)
        self.assertEqual(git(self.origin, "rev-parse", publication_branch), published_head)

    def test_atomic_publication_guard_rechecked_after_response_contention(self):
        store, competitor = self.runner().store, self.runner().store
        store.write({"responses/adversarial-seed.json": b"seed"}, "fixture seed")
        path = "responses/adversarial-guarded.json"
        branch = "legal-factory/publish/adversarial-guarded-fixture"
        published_head = git(store.repo, "rev-parse", "HEAD")
        real_git = store.git
        pushes, guards = [], []

        def guard():
            guards.append(True)
            if len(guards) > 1:
                raise claims.LedgerError("fixture authorization expired")

        def contend(*args, **kwargs):
            if args[0] == "push":
                pushes.append(args)
                competitor.write({"responses/adversarial-winner.json": b"winner"},
                                 "concurrent fixture writer")
                return subprocess.CompletedProcess(args, 1, b"", b"rejected: fetch first")
            return real_git(*args, **kwargs)

        with mock.patch.object(store, "git", side_effect=contend):
            with self.assertRaisesRegex(claims.LedgerError, "fixture authorization expired"):
                store.write({path: b"receipt"}, "fixture atomic publication",
                            publication=(branch, published_head), before_push=guard)
        self.assertEqual(len(pushes), 1)
        self.assertEqual(len(guards), 2)
        fresh = self.runner().store
        self.assertFalse(fresh.exists(path))
        self.assertEqual(fresh.read("responses/adversarial-winner.json"), b"winner")
        self.assertFalse(store.git("ls-remote", "--heads", store.remote,
                                   "refs/heads/" + branch).stdout)

    def test_guarded_full_index_rejects_file_directory_collisions_without_losing_work(self):
        store = self.runner().store
        store.write({"responses/adversarial-occupied": b"immutable",
                     "responses/adversarial-directory/child": b"child"}, "fixture seed")
        baseline = git(self.origin, "rev-parse", store.branch)
        for files in ({"responses/adversarial-occupied/child": b"replacement"},
                      {"responses/adversarial-directory": b"replacement"},
                      {"responses/adversarial-new": b"file",
                       "responses/adversarial-new/child": b"child"}):
            from legalfactory.remotestore import AlreadyExists
            with self.assertRaises((AlreadyExists, claims.LedgerError)):
                store.write({**files, "responses/adversarial-unrelated.json": b"new"},
                            "fixture collision", before_push=lambda: None)
            self.assertEqual(git(self.origin, "rev-parse", store.branch), baseline)
        fresh = self.runner().store
        self.assertEqual(fresh.read("responses/adversarial-occupied"), b"immutable")
        self.assertEqual(fresh.read("responses/adversarial-directory/child"), b"child")
        self.assertFalse(fresh.exists("responses/adversarial-unrelated.json"))

    def test_full_index_collision_on_cas_retry_cannot_publish_or_lose_winner(self):
        from legalfactory.remotestore import AlreadyExists
        store, competitor = self.runner().store, self.runner().store
        store.write({"responses/adversarial-seed.json": b"seed"}, "fixture seed")
        branch = "legal-factory/publish/adversarial-collision-fixture"
        published_head = git(store.repo, "rev-parse", "HEAD")
        path = "responses/adversarial-race/child"
        receipt = "responses/adversarial-collision.json"
        real_git = store.git
        pushes = []

        def contend(*args, **kwargs):
            if args[0] == "push":
                pushes.append(args)
                self.assertEqual(len(pushes), 1)
                competitor.write({"responses/adversarial-race": b"winner"},
                                 "concurrent immutable response")
                return subprocess.CompletedProcess(args, 1, b"", b"rejected: fetch first")
            return real_git(*args, **kwargs)

        with mock.patch.object(store, "git", side_effect=contend):
            with self.assertRaises((AlreadyExists, claims.LedgerError)):
                store.write({path: b"loser", receipt: b"receipt"}, "fixture collision",
                            publication=(branch, published_head))
        self.assertEqual(len(pushes), 1)
        fresh = self.runner().store
        self.assertEqual(fresh.read("responses/adversarial-race"), b"winner")
        self.assertFalse(fresh.exists(path))
        self.assertFalse(fresh.exists(receipt))
        self.assertFalse(store.git("ls-remote", "--heads", store.remote,
                                   "refs/heads/" + branch).stdout)

    def test_full_index_root_and_large_batch_preserve_exact_append(self):
        from legalfactory.remotestore import AlreadyExists
        store = self.runner().store
        guard = mock.Mock()
        store.write({"responses/adversarial-root.json": b"root"}, "fixture root",
                    before_push=guard)
        guard.assert_called_once_with()
        baseline = git(self.origin, "rev-parse", store.branch)
        large = {f"responses/adversarial-bulk-{i}/child": b"payload" for i in range(34)}
        with self.assertRaises((AlreadyExists, claims.LedgerError)):
            store.write({**large, "responses/adversarial-root.json/child": b"collision"},
                        "fixture large collision")
        self.assertEqual(git(self.origin, "rev-parse", store.branch), baseline)
        store.write(large, "fixture large append")
        fresh = self.runner().store
        self.assertEqual(fresh.read("responses/adversarial-root.json"), b"root")
        for path, data in large.items():
            self.assertEqual(fresh.read(path), data)

    def test_persistence_measurement_counts_clean_push_and_existing_path(self):
        import contextlib
        import io
        from legalfactory.remotestore import AlreadyExists
        store = self.runner().store
        out = io.StringIO()
        path = "responses/private-measurement.json"
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), contextlib.redirect_stderr(out):
            store.write({path: b"original"}, "private message")
            with self.assertRaises(AlreadyExists):
                store.write({path: b"replacement"}, "private retry")
        rows = [json.loads(line.split(": ", 1)[1]) for line in out.getvalue().splitlines()
                if line.startswith("Factory response persistence v1: ")]
        self.assertEqual([(r["outcome"], r["pushAttempts"], r["casRejections"]) for r in rows],
                         [("stored", 1, 0), ("already_exists", 0, 0)])
        self.assertNotIn("private", out.getvalue())
        self.assertEqual(self.runner().store.read(path), b"original")

    def test_persistence_measurement_counts_cas_and_pre_push_interruptions(self):
        import contextlib
        import io
        store = self.runner().store
        real_git = store.git
        pushes = []

        def contend(*args, **kwargs):
            if args[0] == "push":
                pushes.append(args)
                if len(pushes) == 1:
                    return subprocess.CompletedProcess(args, 1, b"", b"fetch first")
            return real_git(*args, **kwargs)

        def guard():
            raise claims.LedgerError("private fence interruption")

        out = io.StringIO()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), contextlib.redirect_stderr(out), \
                mock.patch.object(store, "git", side_effect=contend):
            store.write({"responses/recovered-measurement.json": b"{}"}, "recover")
            with self.assertRaisesRegex(claims.LedgerError, "private fence"):
                store.write({"responses/guard-measurement.json": b"{}"}, "guard", before_push=guard)
        rows = [json.loads(line.split(": ", 1)[1]) for line in out.getvalue().splitlines()
                if line.startswith("Factory response persistence v1: ")]
        self.assertEqual([(r["outcome"], r["classification"], r["pushAttempts"], r["casRejections"])
                          for r in rows],
                         [("recovered", "CAS_REJECTED", 2, 1), ("interrupted", "PRE_PUSH_GUARD", 0, 0)])
        self.assertNotIn("private", out.getvalue())
        self.assertFalse(self.runner().store.exists("responses/guard-measurement.json"))

    def test_persistent_remote_rejection_does_not_consume_cas_budget(self):
        import contextlib
        import io
        store = self.runner().store
        real_git = store.git
        for reason, classification in (
            (b"remote: error: GH001: Large files detected", "PAYLOAD_LIMIT"),
            (b"remote: error: GH013: Repository rule violations", "REPOSITORY_POLICY"),
            (b"remote: Permission denied", "ACCESS_DENIED"),
            (b" ! [remote rejected] HEAD -> responses (unspecified)", "REMOTE_REJECTED"),
        ):
            pushes, sleeps = [], []
            store.sleep = sleeps.append

            def reject(*args, **kwargs):
                if args[0] == "push":
                    pushes.append(args)
                    return subprocess.CompletedProcess(args, 1, b"", reason)
                return real_git(*args, **kwargs)

            out = io.StringIO()
            with mock.patch.object(store, "git", side_effect=reject), \
                    mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), \
                    contextlib.redirect_stderr(out):
                with self.assertRaisesRegex(claims.LedgerError, classification):
                    store.write({"responses/absent.json": b"{}"}, "private payload")
            self.assertEqual(len(pushes), 1)
            self.assertEqual(sleeps, [])
            self.assertIn(classification, out.getvalue())
            self.assertNotIn(reason.decode(), out.getvalue())
            self.assertNotIn("private payload", out.getvalue())
        self.assertFalse(self.runner().store.exists("responses/absent.json"))

    def test_oversized_blob_fails_before_git_mutation(self):
        from legalfactory import remotestore
        store = self.runner().store
        with mock.patch.object(remotestore, "MAX_BLOB_BYTES", 3), \
                mock.patch.object(store, "git") as calls:
            with self.assertRaisesRegex(claims.LedgerError, "maximum blob size"):
                store.write({"responses/large.json": b"1234"}, "oversized")
            calls.assert_not_called()
        self.assertEqual(store.last_attempts, 0)
        self.assertFalse(self.runner().store.exists("responses/large.json"))

    def test_push_classification_preserves_explicit_atomic_races(self):
        from legalfactory.remotestore import push_failure_kind
        for stdout, stderr, expected in (
            (b"!\trefs:refs\t[rejected] (fetch first)", b"", "CAS_REJECTED"),
            (b"", b"cannot lock ref: is at abc but expected def", "CAS_REJECTED"),
            (b"! [remote rejected] (atomic push failed)", b"stale info", "CAS_REJECTED"),
            (b"! [remote rejected] (atomic push failed)", b"pre-receive hook declined", "REPOSITORY_POLICY"),
            (b"! [remote rejected] (atomic push failed)", b"", "REMOTE_REJECTED"),
        ):
            self.assertEqual(push_failure_kind(subprocess.CompletedProcess([], 1, stdout, stderr)), expected)

    def test_full_quality_report_compact_json_preserves_every_field(self):
        from legalfactory import rejection_inventory
        ex = self.runner()
        projection = {"summary": {"propositions": 2}, "invalidAssessments": [],
                      "baseCommit": ex.head(), "evidenceValidationPerformed": True,
                      "records": [{"text": "évidence", "rows": [1, 2, {"unknown": None}]}]}
        with mock.patch.object(quality, "build", return_value=projection), \
                mock.patch.object(quality, "markdown", return_value="summary"), \
                mock.patch.object(quality, "history_report_files", return_value={"history.json": b"[]"}):
            result, files = remote.op_quality_report(ex, {}, {"asOf": "2026-12-19"})
        self.assertEqual(json.loads(files["quality-projection.json"]), projection)
        self.assertLess(len(files["quality-projection.json"]), len(rejection_inventory.stable(projection).encode()))
        self.assertEqual(files["history.json"], b"[]")
        self.assertEqual(result["summary"], projection["summary"])

    def test_focused_reconciliation_projection_preserves_authentication_and_outcomes(self):
        ex = self.runner()
        as_of = "2026-12-19"
        counts = {"publishedReconciliationRecords": 2, "authenticatedCurrentReconciliationRecords": 2,
                  "justifiedHistoryDifferences": 1, "unresolvedHistoryReconciliations": 1}
        history = {"publicationAuthenticationPerformed": True, "counts": counts, "invalid": [],
                   "entries": [{"id": "hr-" + "1" * 64, "outcome": "JUSTIFIED_DIFFERENCE",
                                "authenticated": True, "current": True},
                               {"id": "hr-" + "2" * 64, "outcome": "UNRESOLVED",
                                "authenticated": True, "current": True}]}
        projection = {"summary": {**counts, "currentSamePhaseDisagreementTargets": 3,
                                   "remainingUnreconciledSamePhaseTargets": 2},
                      "invalidAssessments": [], "baseCommit": ex.head(), "asOf": as_of,
                      "evidenceValidationPerformed": True, "historyReconciliations": history,
                      "records": [{"unrelated": "not exported"}]}
        with mock.patch.object(quality, "build", return_value=projection) as build, \
                mock.patch.object(quality, "markdown", side_effect=AssertionError("full serialization")), \
                mock.patch.object(quality, "history_report_files", side_effect=AssertionError("full history")):
            answer = self.ok(ex, "quality.report", {"asOf": as_of, "reconciliationsOnly": True})
            self.assertTrue(callable(build.call_args.kwargs["authenticate_reconciliation"]))
        name = "history-reconciliation-projection.json"
        self.assertEqual([f["path"].rsplit("/", 1)[-1] for f in answer["files"]], [name])
        focused = ex.stored_json(answer["requestId"], name)
        self.assertEqual(focused["historyReconciliations"], history)
        self.assertEqual(focused["baseCommit"], projection["baseCommit"])
        self.assertEqual(focused["asOf"], as_of)
        self.assertTrue(focused["evidenceValidationPerformed"])
        self.assertFalse(focused["semanticApproval"])
        self.assertEqual(focused["remainingUnreconciledSamePhaseTargets"], 2)
        self.assertEqual(answer["result"]["historyReconciliations"]["counts"], counts)
        for extra in ({"validateEvidence": False}, {"temporalCandidatesOnly": True}):
            refused = self.send(ex, self.request("quality.report", {
                "asOf": as_of, "reconciliationsOnly": True, **extra}))
            self.assertEqual(refused["status"], "INVALID")
        for incomplete in ({**projection, "evidenceValidationPerformed": False},
                           {**projection, "historyReconciliations": {**history, "publicationAuthenticationPerformed": False}}):
            with mock.patch.object(quality, "build", return_value=incomplete):
                refused = self.send(ex, self.request("quality.report", {"asOf": as_of, "reconciliationsOnly": True}))
            self.assertEqual(refused["status"], "INVALID")

    def test_invalid_blob_inventory_fails_before_ref_write(self):
        store = self.runner().store
        with mock.patch.object(store, "git", return_value=mock.Mock(stdout=b"not-a-hash\n")):
            with self.assertRaisesRegex(claims.LedgerError, "invalid blob inventory"):
                store.index_entries({"a": b"1", "b": b"2"})
        self.assertFalse(self.runner().store.exists("a"))


class PublicationCheckSchedulingTest(unittest.TestCase):
    def test_parallel_groups_preserve_order_and_nonzero_results(self):
        barrier = threading.Barrier(2)
        def run(ex, worktree, name, script, *args):
            if name in ("guard", "evidence"):
                barrier.wait(timeout=10)
            return {"name": name, "exitCode": int(name == "graph")}
        with mock.patch.object(remote, "run_check", side_effect=run), \
                mock.patch.object(remote, "assessment_check",
                                  return_value={"name": "quality assessments", "exitCode": 0}):
            checks = remote.default_publish_checks(None, None, "base")
        self.assertEqual([row["name"] for row in checks],
                         ["guard", "results", "graph", "navigation index", "evidence", "quality assessments"])
        self.assertEqual([row["exitCode"] for row in checks], [0, 0, 1, 0, 0, 0])

    def test_busy_slot_uses_sequential_checks_and_exception_releases_slot(self):
        names = []
        def run(ex, worktree, name, script, *args):
            names.append(name)
            return {"name": name, "exitCode": 0}
        self.assertTrue(remote._PUBLICATION_CHECK_SLOT.acquire(blocking=False))
        try:
            with mock.patch.object(remote, "run_check", side_effect=run), \
                    mock.patch.object(remote, "assessment_check",
                                      return_value={"name": "quality assessments", "exitCode": 0}):
                remote.default_publish_checks(None, None, "base")
            self.assertEqual(names, ["guard", "results", "graph", "navigation index", "evidence"])
        finally:
            remote._PUBLICATION_CHECK_SLOT.release()
        with mock.patch.object(remote, "run_check", side_effect=OSError("test infrastructure failure")):
            with self.assertRaisesRegex(OSError, "test infrastructure failure"):
                remote.default_publish_checks(None, None, "base")
        self.assertTrue(remote._PUBLICATION_CHECK_SLOT.acquire(blocking=False))
        remote._PUBLICATION_CHECK_SLOT.release()


class PublicationEvidenceReceiptTest(unittest.TestCase):
    def test_publication_checks_enable_authoritative_evidence_cache(self):
        calls = []
        def run(ex, worktree, name, script, *args):
            calls.append((name, script, args))
            return {"name": name, "exitCode": 0}
        with mock.patch.object(remote, "run_check", side_effect=run), \
                mock.patch.object(remote, "assessment_check",
                                  return_value={"name": "quality assessments", "exitCode": 0}):
            checks = remote.default_publish_checks(None, None, "base")
        self.assertEqual(len(checks), 6)
        evidence = next(row for row in calls if row[0] == "evidence")
        self.assertEqual(evidence[1:], ("legal-review.py",
                         ("check", "--blind", "--validation-cache", queue.EVIDENCE_CACHE)))

    def test_parallel_receipt_retention_keeps_distinct_successes(self):
        from concurrent.futures import ThreadPoolExecutor
        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp) / "main"
            worktrees = [pathlib.Path(temp) / f"wt-{i}" for i in range(2)]
            target = root / queue.EVIDENCE_CACHE
            write_json(target, {pid(1): "a" * 64})
            for i, wt in enumerate(worktrees):
                write_json(wt / queue.EVIDENCE_CACHE,
                           {pid(i + 2): "b" * 64, "invalid": "c" * 64, pid(9): "not-a-key"})
            with ThreadPoolExecutor(max_workers=2) as pool:
                list(pool.map(lambda wt: remote.retain_evidence_receipts(root, wt), worktrees))
            self.assertEqual(json.loads(target.read_bytes()),
                             {pid(1): "a" * 64, pid(2): "b" * 64, pid(3): "b" * 64})
            # Bad or absent caches cannot authorize a check or erase good receipts.
            (worktrees[0] / queue.EVIDENCE_CACHE).write_text("not JSON")
            remote.retain_evidence_receipts(root, worktrees[0])
            self.assertEqual(len(json.loads(target.read_bytes())), 3)

    def test_receipt_reuse_across_private_worktrees(self):
        with tempfile.TemporaryDirectory() as temp:
            root, wt = pathlib.Path(temp) / "main", pathlib.Path(temp) / "wt"
            write_json(wt / queue.EVIDENCE_CACHE, {pid(1): "a" * 64})
            remote.retain_evidence_receipts(root, wt)
            self.assertEqual(json.loads((root / queue.EVIDENCE_CACHE).read_bytes()), {pid(1): "a" * 64})


class ExtractionCacheTest(unittest.TestCase):
    def test_worktree_shares_the_main_checkout_pdftotext_cache(self):
        with tempfile.TemporaryDirectory() as temp:
            root, wt = pathlib.Path(temp) / "main", pathlib.Path(temp) / "wt"
            wt.mkdir()
            remote.share_extraction_cache(root, wt)
            (wt / remote.EXTRACTION_CACHE / "k.txt").write_text("extracted")
            self.assertEqual((root / remote.EXTRACTION_CACHE / "k.txt").read_text(), "extracted")
            remote.share_extraction_cache(root, wt)  # idempotent: an existing link or folder is left alone
            self.assertTrue((wt / remote.EXTRACTION_CACHE).is_symlink())


class RemoteRepairTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = pathlib.Path(self.temp.name)
        self.ex = mock.Mock()
        self.ex.root = self.root
        self.ex.head.return_value = "c" * 40
        self.submission, self.publication = [f"fr-{uuid.uuid4()}" for _ in range(2)]
        self.package = "lp-" + "a" * 24
        self.name = f"{self.package}-INITIAL_REVIEW-{SESSION_B}.json"
        self.reference = f"{queue.RESULTS}/{self.name}"
        self.review = result(self.package, "INITIAL_REVIEW", SESSION_B, [item(1, "b" * 64)])
        self.review["protocolVersion"] = protocol.CURRENT_PROTOCOL_VERSION
        self.blob = remote.pretty(self.review)
        self.subpath = f"submissions/{self.submission}/result.json"
        self.responses = {
            self.submission: {"requestId": self.submission, "operation": "submit.result", "status": "OK",
                              "sessionId": SESSION_B, "result": {"resultFile": self.name, "fence": 3,
                              "reviewerSession": SESSION_B, "packageId": self.package, "phase": "INITIAL_REVIEW"},
                              "files": [{"path": self.subpath, "sha256": remote.sha256(self.blob),
                                         "bytes": len(self.blob)}]},
            self.publication: {"requestId": self.publication, "operation": "publish.prepare", "status": "OK",
                               "result": {"submissionRequestIds": [self.submission],
                                          "changedFiles": [self.reference], "checks": [{"exitCode": 0}]}},
        }
        self.store = {self.subpath: self.blob, f"staged-names/{self.name}": self.submission.encode(),
                      f"publications/{self.submission}": self.publication.encode()}
        self.ex.store.read.side_effect = self.store.get
        self.ex.stored_response.side_effect = self.responses.get
        write_json(self.root / self.reference, self.review)

    def verify_publication(self):
        return remote.accepted_repair_review(self.ex, {"sessionId": SESSION_B}, self.submission)

    def test_exact_fenced_review_on_main(self):
        reference, review, binding = self.verify_publication()
        self.assertEqual((reference, review), (self.reference, self.review))
        self.assertEqual(binding["fence"], 3)
        self.assertEqual(binding["publicationRequestId"], self.publication)

    def test_staged_only_or_missing_main_result_refused(self):
        key = f"publications/{self.submission}"
        marker = self.store.pop(key)
        with self.assertRaises(remote.Refusal):
            self.verify_publication()
        self.store[key] = marker
        (self.root / self.reference).unlink()
        with self.assertRaises(remote.Refusal):
            self.verify_publication()

    def test_tampered_result_and_absent_fence_refused(self):
        self.store[self.subpath] = b"{}"
        with self.assertRaisesRegex(remote.Refusal, "submissions/"):
            self.verify_publication()
        self.store[self.subpath] = self.blob
        self.responses[self.submission]["result"].pop("fence")
        with self.assertRaises(remote.Refusal):
            self.verify_publication()

    def test_wrong_reviewer_or_failed_publication_refused(self):
        with self.assertRaises(remote.Refusal):
            remote.accepted_repair_review(self.ex, {"sessionId": SESSION_A}, self.submission)
        self.responses[self.publication]["result"]["checks"][0]["exitCode"] = 1
        with self.assertRaises(remote.Refusal):
            self.verify_publication()

    def test_changed_main_result_refused(self):
        write_json(self.root / self.reference, dict(self.review, notes="changed"))
        with self.assertRaises(remote.Refusal):
            self.verify_publication()

    def test_repair_staging_and_authenticated_coverage(self):
        from legalfactory import evidence_binding_repair as repair, repair_publication
        verification, proposal_request, stage, pubid = [f"fr-{uuid.uuid4()}" for _ in range(4)]
        _, _, binding = self.verify_publication()
        proposal = {"schemaVersion": repair.VERSION, "assessmentId": "qa-" + "a" * 64,
                    "propositionId": pid(1), "propositionDigest": "b" * 64,
                    "technicalDefects": ["MISSING"], "evidenceBlockers": []}
        receipt = {"schemaVersion": repair.VERSION, "proposalId": repair.proposal_id(proposal),
                   "proposal": proposal, "verificationResultReference": self.reference,
                   "verificationResultSha256": queue.sha(self.review),
                   "verificationReviewerSession": SESSION_B, "verificationCompletedAt": self.review["completedAt"],
                   "status": "INDEPENDENT_EQUIVALENCE_ATTESTED", "assessmentReuseAuthorized": False,
                   "findingClosureAuthorized": False}
        ident = "er-" + queue.sha(receipt)
        receipt["repairId"] = ident
        raw = remote.dumps(receipt)
        path = remote.response_file(verification, "repair-receipt.json")
        self.store[path] = raw
        self.responses[verification] = {
            "requestId": verification, "operation": "repair.verify", "status": "OK", "sessionId": SESSION_B,
            "result": {"repairId": ident, "proposalId": receipt["proposalId"], "assessmentId": proposal["assessmentId"],
                       "publicationBinding": binding, "proposalRequestId": proposal_request,
                       "assessmentReuseAuthorized": False, "findingClosureAuthorized": False},
            "files": [{"path": path, "sha256": remote.sha256(raw), "bytes": len(raw)}]}
        self.ex.store.exists.side_effect = lambda name: name in self.store
        params = {"verificationRequestId": verification}
        request = {"sessionId": SESSION_B, "requestId": stage}
        with mock.patch.object(remote, "check_repair_records") as recheck:
            with self.assertRaises(remote.Refusal):
                remote.op_submit_repair(self.ex, dict(request, sessionId=SESSION_A), params)
            meta, files = remote.op_submit_repair(self.ex, request, params)
            recheck.assert_called_once()
            self.assertEqual(meta["repairs"], [ident])
            self.store.update({name.lstrip("/"): blob for name, blob in files.items()})
            staged = f"submissions/{stage}/repair/{ident}.json"
            self.responses[stage] = {
                "requestId": stage, "operation": "submit.repair", "status": "OK", "sessionId": SESSION_B,
                "result": meta, "files": [{"path": staged, "sha256": remote.sha256(self.store[staged]),
                                           "bytes": len(self.store[staged])}]}
            with self.assertRaises(remote.Refusal):
                remote.op_submit_repair(self.ex, request, params)
            self.assertEqual(remote.accepted_repair(self.ex, stage, ident), self.store[staged])
            record = json.loads(self.store[staged])
            rel = repair_publication.path_for(record)
            write_json(self.root / rel, record)
            self.assertFalse(remote.authenticated_repair(self.ex, self.root / rel, record))
            self.store[f"publications/{stage}"] = pubid.encode()
            self.responses[pubid] = {"operation": "publish.prepare", "status": "OK",
                "result": {"submissionRequestIds": [stage], "changedFiles": [rel], "checks": [{"exitCode": 0}]}}
            self.assertTrue(remote.authenticated_repair(self.ex, self.root / rel, record))
            summary, _ = remote.op_repair_report(self.ex, {}, {"freshnessLimit": 0})
            self.assertEqual(summary["counts"]["authenticatedRepairRecords"], 1)
            self.assertEqual(summary["counts"]["authenticatedCurrentRepairRecords"], 0)
            summary, _ = remote.op_repair_report(self.ex, {}, {})
            self.assertEqual(summary["counts"]["affectedCurrentAssessments"], 1)
            self.assertEqual(summary["counts"]["restorationAuthorizedByRepairs"], 0)
            self.store[staged] = b"{}"
            self.assertFalse(remote.authenticated_repair(self.ex, self.root / rel, record))

    def test_repair_publication_refuses_unknown_and_modified_paths(self):
        from legalfactory import repair_publication
        rid, pubid = [f"fr-{uuid.uuid4()}" for _ in range(2)]
        ident = "er-" + "a" * 64
        rel = f"{repair_publication.DIRECTORY}/{ident}.json"
        self.responses[rid] = {"operation": "submit.repair", "status": "OK",
                               "result": {"repairs": [ident]}}
        self.responses[pubid] = {"operation": "publish.prepare", "status": "OK",
                                 "result": {"submissionRequestIds": [rid]}}
        self.store[f"publications/{rid}"] = pubid.encode()
        blob = remote.dumps({"synthetic": "receipt"})
        with mock.patch.object(remote, "accepted_repair", return_value=blob), \
                mock.patch.object(remote, "check_repair_records") as recheck:
            with self.assertRaises(remote.Refusal):
                remote.check_repair_publication(self.ex, self.root, [rel], pubid)
            write_json(self.root / rel, {"synthetic": "receipt"})
            with self.assertRaises(remote.Refusal):
                remote.check_repair_publication(self.ex, self.root, [rel + ".bad"], pubid)
            remote.check_repair_publication(self.ex, self.root, [rel], pubid)
            recheck.assert_called_once()
            recheck.reset_mock()
            remote.check_repair_publication(self.ex, self.root, [], pubid)
            recheck.assert_not_called()
            write_json(self.root / rel, {"synthetic": "modified"})
            with self.assertRaises(remote.Refusal):
                remote.check_repair_publication(self.ex, self.root, [rel], pubid)
        self.assertTrue(remote.publishable(rel))
        self.assertFalse(remote.publishable(rel + ".bad"))
        self.assertIn("submit.repair", remote.SERIALIZED)

    def test_prepare_mixed_batch_accounts_for_every_assessment(self):
        from legalfactory import evidence_binding_repair as repair
        valid, missing, blocked = ("qa-" + ch * 64 for ch in ("a", "b", "c"))
        candidate = {"propositionId": pid(1), "technicalDefects": ["MISSING"], "evidenceBlockers": []}
        needs_review = {"propositionId": pid(2), "technicalDefects": [], "evidenceBlockers": ["UNREAD"]}
        def load(ex, ids, *, errors):
            errors[missing] = {"code": "ASSESSMENT_NOT_FOUND", "message": "missing"}
            return {valid: (1,), blocked: (2,)}
        with mock.patch.object(remote, "repair_inputs", side_effect=load), \
                mock.patch.object(repair, "prepare", side_effect=[candidate, needs_review]):
            response, files = remote.op_repair_prepare(self.ex, {}, {"assessmentIds": [blocked, missing, valid]})
        self.assertEqual(response["requestedAssessments"], 3)
        self.assertEqual(response["counts"], {"TECHNICAL_CANDIDATE": 1, "REASSESSMENT_REQUIRED": 1,
                                             "NO_REPAIR_NEEDED": 0, "INVALID_ASSESSMENT": 1})
        self.assertEqual([row["assessmentId"] for row in response["items"]], [valid, missing, blocked])
        self.assertEqual(response["items"][1]["code"], "ASSESSMENT_NOT_FOUND")
        self.assertEqual(json.loads(files["repair-proposals.json"]), {valid: candidate, blocked: needs_review})
        self.assertFalse(response["semanticApproval"])

    def test_prepare_diagnostics_do_not_approve(self):
        from legalfactory import evidence_binding_repair as repair
        ident = "qa-" + "a" * 64
        proposal = {"propositionId": pid(1), "technicalDefects": ["MISSING"], "evidenceBlockers": []}
        with mock.patch.object(remote, "repair_inputs", return_value={ident: ()}), \
                mock.patch.object(repair, "prepare", return_value=proposal):
            response, files = remote.op_repair_prepare(self.ex, {}, {"assessmentIds": [ident]})
        self.assertFalse(response["semanticApproval"])
        self.assertEqual(response["items"][0]["status"], "TECHNICAL_CANDIDATE")
        self.assertEqual(json.loads(files["repair-proposals.json"]), {ident: proposal})
        self.assertIn("repair.prepare", remote.READ_ONLY)
        self.assertIn("repair.verify", remote.READ_ONLY)


class IndependentIssueClaimTests(unittest.TestCase):
    def test_automatic_issue_claim_is_fenced_replayed_and_scope_aware(self):
        from legalfactory import issueclaims
        now = [datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)]

        def issue(number, component):
            return {"number": number, "state": "open", "created_at": "2026-12-20T00:00:00Z",
                    "labels": [{"name": "bug"}], "comments": 0,
                    "user": {"id": 41898282, "login": "github-actions[bot]"},
                    "body": "<!-- flie-factory-defect:v1:" + f"{number:064x}" + " -->\n"
                            + "Affected component: " + component}

        items = [issue(3, "source.context"), issue(1, "source.context"), issue(2, "issues.claim")]
        prs = []

        def get(path, query=None):
            if path == "issues":
                return copy.deepcopy(items)
            if path == "pulls":
                return copy.deepcopy(prs)
            if path.startswith("issues/"):
                return copy.deepcopy(next(i for i in items if i["number"] == int(path.split("/")[1])))
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now[0], get, "owner/repo")

            def next_issue(session, rid, **kwargs):
                return ledger.transition("claim", None, session, rid, rid, **kwargs)

            first = next_issue("agent-a", "one", ttl=60)
            self.assertEqual(first["claim"]["issue"], 1)
            self.assertEqual(next_issue("agent-a", "one")["claim"], first["claim"])
            with self.assertRaises(claims.ConflictError):
                next_issue("agent-a", "new")
            second = next_issue("agent-b", "two")
            self.assertEqual(second["claim"]["issue"], 2)
            with self.assertRaises(claims.ConflictError):
                next_issue("agent-c", "three")
            now[0] += datetime.timedelta(seconds=61)
            self.assertFalse(next_issue("agent-a", "one")["leaseUsable"])
            recovered = next_issue("agent-c", "four")
            self.assertEqual((recovered["claim"]["issue"], recovered["claim"]["fence"]), (1, 2))

    def test_automatic_issue_claim_respects_open_pr_and_exclusions(self):
        from legalfactory import issueclaims
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        items = [{"number": n, "state": "open", "created_at": "2026-12-20T00:00:00Z",
                  "labels": [{"name": "bug"}], "comments": 0} for n in (1, 2, 3)]
        prs = [{"number": 99, "body": "Refs #1", "head": {
            "ref": "legal-factory/fix/issue-1-1", "repo": {"full_name": "owner/repo"}}}]

        def get(path, query=None):
            if path == "issues":
                return copy.deepcopy(items)
            if path == "pulls":
                return copy.deepcopy(prs)
            if path.startswith("issues/"):
                return copy.deepcopy(next(i for i in items if i["number"] == int(path.split("/")[1])))
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now, get, "owner/repo")
            answer = ledger.transition("claim", None, "agent-a", "one", "one", exclude_issues=[2])
            self.assertEqual(answer["claim"]["issue"], 3)

    def test_issue_resolution_directives(self):
        from legalfactory import issueclaims
        for body in ("Closes #12", "Fixes #12", "Resolves #12"):
            issueclaims.validate_resolution({"body": body}, 12, "COMPLETE", "owner/repo")
        for body in ("    Closes #12", "\x60\x60\x60\nCloses #12\n\x60\x60\x60",
                     "<!--\nCloses #12\n-->", "Refs #12", "Closes #123",
                     "Closes #12\nFixes #13", "Closes #12\nFixes other/repo#12"):
            with self.subTest(body=body), self.assertRaises(claims.ConflictError):
                issueclaims.validate_resolution({"body": body}, 12, "COMPLETE", "owner/repo")
        issueclaims.validate_resolution({"body": "Refs #12\nRemaining checks: hosted verification"},
                                        12, "PARTIAL", "owner/repo")
        for pr in ({"body": "Refs #12\nCloses #12"}, {"body": "Refs #12", "title": "Fix #12"},
                   {"body": "Refs #12\nResolves https://github.com/owner/repo/issues/12"},
                   {"body": "Refs #13"}):
            with self.subTest(pr=pr), self.assertRaises(claims.ConflictError):
                issueclaims.validate_resolution(pr, 12, "PARTIAL", "owner/repo")

    def test_partial_issue_merge_can_be_reclaimed_but_complete_merge_cannot(self):
        from legalfactory import issueclaims
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        issue = {"state": "open"}
        pr = {"state": "open", "head": {"ref": "legal-factory/fix/issue-12-1",
              "repo": {"full_name": "owner/repo"}, "sha": "a" * 40},
              "base": {"ref": "main", "repo": {"full_name": "owner/repo"}}, "body": "Refs #12"}
        messages = [{"commit": {"message": "Closes #12"}}]

        def get(path, query=None):
            if path == "issues/12":
                return issue
            if path == "pulls":
                return []
            if path == "pulls/99":
                return copy.deepcopy(pr)
            if path == "pulls/99/commits":
                return messages
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now, get, "owner/repo")
            def run(op, session, rid, **kwargs):
                return ledger.transition(op, 12, session, rid, rid, **kwargs)
            first = run("claim", "agent-a", "one")
            self.assertEqual(first["pullRequestDirectives"], {"COMPLETE": "Closes #12", "PARTIAL": "Refs #12"})
            args = dict(fence=1, pull_request=99, head_sha="a" * 40, resolution="PARTIAL")
            with self.assertRaises(claims.ConflictError):
                run("submit", "agent-a", "two", **args)
            messages[0]["commit"]["message"] = "Fix part of the implementation"
            submitted = run("submit", "agent-a", "two", **args)
            self.assertEqual(submitted["claim"]["resolution"], "PARTIAL")
            self.assertEqual(ledger.status(12)["github"]["closureStatus"], "AWAITING_MERGE")
            self.assertTrue(run("submit", "agent-a", "two", **args)["replayed"])
            with self.assertRaises(claims.ConflictError):
                run("claim", "agent-b", "three")
            pr.update(state="closed", merged_at="2026-12-21T12:00:00Z")
            self.assertEqual(ledger.status(12)["github"]["closureStatus"], "PARTIAL_MERGED_ISSUE_OPEN")
            second = run("claim", "agent-b", "three")
            self.assertEqual(second["claim"]["fence"], 2)
            pr.update(state="open", merged_at=None, body="Closes #12")
            pr["head"]["ref"] = "legal-factory/fix/issue-12-2"
            complete = run("submit", "agent-b", "four", fence=2, pull_request=99, head_sha="a" * 40)
            self.assertEqual(complete["claim"]["resolution"], "COMPLETE")
            pr.update(state="closed", merged_at="2026-12-21T13:00:00Z")
            self.assertEqual(ledger.status(12)["github"]["closureStatus"], "COMPLETE_MERGED_ISSUE_OPEN")
            with self.assertRaises(claims.ConflictError):
                run("claim", "agent-c", "five")
            issue["state"] = "closed"
            self.assertEqual(ledger.status(12)["github"]["closureStatus"], "ISSUE_CLOSED")

    def test_submission_ignores_volatile_metadata_but_rejects_changed_authority(self):
        from legalfactory import issueclaims, issueclosure
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        old, new = "a" * 40, "b" * 40
        pr = {"number": 99, "state": "open", "draft": False, "merged": False,
              "title": "Fix issue", "body": "Refs #12", "labels": [],
              "head": {"ref": "legal-factory/fix/issue-12-1", "sha": old,
                       "repo": {"full_name": "owner/repo", "id": 1}},
              "base": {"ref": "main", "sha": "c" * 40,
                       "repo": {"full_name": "owner/repo", "id": 1}}}
        reads = [0]
        mutation = [None]

        def get(path, query=None):
            if path == "issues/12":
                return {"number": 12, "state": "open"}
            if path == "pulls/99":
                reads[0] += 1
                value = copy.deepcopy(pr)
                # Independent GitHub calculations can change during the
                # commit inventory/ancestry read without changing the PR.
                value.update(mergeable=reads[0] % 2 == 0, mergeable_state="unknown",
                             comments=reads[0], updated_at=str(reads[0]))
                if reads[0] % 2 == 0 and mutation[0]:
                    mutation[0](value)
                return value
            if path == "pulls/99/commits":
                return [{"commit": {"message": "Improve regression"}}]
            if path == f"compare/{old}...{new}":
                return {"status": "ahead", "behind_by": 0, "merge_base_commit": {"sha": old}}
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now, get, "owner/repo")
            def run(op, rid, **kwargs):
                return ledger.transition(op, 12, "agent-a", rid, rid, **kwargs)
            run("claim", "claim")
            initial = dict(fence=1, pull_request=99, head_sha=old, resolution="PARTIAL")
            changes = [
                lambda p: p.update(number=100),
                lambda p: p.update(state="closed"),
                lambda p: p.update(draft=True),
                lambda p: p.update(title="Closes #12"),
                lambda p: p.update(body="Refs #13"),
                lambda p: p.update(labels=[{"name": "queue:blocked"}]),
                lambda p: p["head"].update(sha=new),
                lambda p: p["head"].update(ref="another-branch"),
                lambda p: p["head"]["repo"].update(id=2),
                lambda p: p["base"].update(ref="other"),
                lambda p: p["base"].update(sha=new),
            ]
            for index, change in enumerate(changes):
                mutation[0] = change
                with self.subTest(index=index), self.assertRaises(claims.ConflictError):
                    run("submit", f"changed-{index}", **initial)
            mutation[0] = None
            first = run("submit", "initial", **initial)
            self.assertEqual(first["claim"]["headSha"], old)
            pr["head"]["sha"] = new
            correction = dict(initial, head_sha=new, previous_head_sha=old)
            mutation[0] = lambda p: p.update(body="Closes #12")
            with self.assertRaises(claims.ConflictError):
                run("submit", "changed-correction", **correction)
            self.assertEqual(list(issueclosure.submitted_rows(ledger.backend.read())), [first["claim"]])
            mutation[0] = None
            corrected = run("submit", "corrected", **correction)
            self.assertEqual(corrected["claim"]["headSha"], new)
            self.assertEqual(list(issueclosure.submitted_rows(ledger.backend.read())), [corrected["claim"]])

    def test_corrected_submission_requires_same_fenced_owner_and_forward_head(self):
        from legalfactory import issueclaims, issueclosure
        now = [datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)]
        old, new, later = "a" * 40, "b" * 40, "c" * 40
        pr = {"number": 99, "state": "open", "head": {
            "ref": "legal-factory/fix/issue-12-1", "repo": {"full_name": "owner/repo"}, "sha": old},
            "base": {"ref": "main", "repo": {"full_name": "owner/repo"}}, "body": "Refs #12"}
        messages = [{"commit": {"message": "Correct dependency regression"}}]
        comparison = {"status": "ahead", "behind_by": 0, "merge_base_commit": {"sha": old}}
        issue = {"state": "open"}

        def get(path, query=None):
            if path == "issues/12":
                return copy.deepcopy(issue)
            if path == "pulls":
                return [{"number": 99}]
            if path == "pulls/99":
                return copy.deepcopy(pr)
            if path == "pulls/99/commits":
                return copy.deepcopy(messages)
            if path.startswith("compare/"):
                return copy.deepcopy(comparison)
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now[0], get, "owner/repo")
            def run(op, session, rid, **kwargs):
                return ledger.transition(op, 12, session, rid, rid, **kwargs)
            run("claim", "agent-a", "claim", ttl=60)
            initial = dict(fence=1, pull_request=99, head_sha=old, resolution="PARTIAL")
            with self.assertRaises(claims.ConflictError):
                run("submit", "agent-a", "invalid-initial", **initial, previous_head_sha=old)
            original = run("submit", "agent-a", "original", **initial)
            self.assertFalse(original["leaseUsable"])
            now[0] += datetime.timedelta(seconds=61)
            pr["head"]["sha"] = new
            correction = dict(fence=1, pull_request=99, head_sha=new,
                              resolution="PARTIAL", previous_head_sha=old)
            for session, changes in (
                    ("agent-b", {}), ("agent-a", {"fence": 2}),
                    ("agent-a", {"pull_request": 100}),
                    ("agent-a", {"resolution": "COMPLETE"}),
                    ("agent-a", {"previous_head_sha": None}),
                    ("agent-a", {"previous_head_sha": later}),
                    ("agent-a", {"head_sha": old}),
                    ("agent-a", {"head_sha": later})):
                with self.subTest(session=session, changes=changes), self.assertRaises(claims.ConflictError):
                    run("submit", session, "bad", **dict(correction, **changes))
            with self.assertRaises(claims.ConflictError):
                run("claim", "agent-b", "claim-other")
            for operation in ("renew", "release"):
                with self.assertRaises(claims.ConflictError):
                    run(operation, "agent-a", operation, fence=1)
            comparison["status"] = "diverged"
            with self.assertRaises(claims.ConflictError):
                run("submit", "agent-a", "diverged", **correction)
            comparison["status"] = "ahead"
            messages[0]["commit"]["message"] = "Closes #12"
            with self.assertRaises(claims.ConflictError):
                run("submit", "agent-a", "closing-commit", **correction)
            messages[0]["commit"]["message"] = "Correct dependency regression"
            result = run("submit", "agent-a", "corrected", **correction)
            self.assertEqual(result["claim"]["headSha"], new)
            self.assertEqual(result["claim"]["previousHeadSha"], old)
            self.assertEqual(result["claim"]["fence"], 1)
            self.assertEqual(result["claim"]["resolution"], "PARTIAL")
            self.assertFalse(result["leaseUsable"])
            self.assertTrue(run("submit", "agent-a", "corrected", **correction)["replayed"])
            self.assertTrue(run("submit", "agent-a", "original", **initial)["replayed"])
            data = ledger.backend.read()
            self.assertEqual(data["issueReceipts"]["original"]["result"]["claim"]["headSha"], old)
            self.assertEqual(list(issueclosure.submitted_rows(data)), [result["claim"]])
            with self.assertRaises(claims.ConflictError):
                run("submit", "agent-a", "stale-correction", **correction)
            pr["head"]["sha"] = later
            pr["state"] = "closed"
            comparison["merge_base_commit"]["sha"] = new
            with self.assertRaises(claims.ConflictError):
                run("submit", "agent-a", "closed-correction",
                    **dict(correction, head_sha=later, previous_head_sha=new))

    def test_corrected_complete_submission_rechecks_live_head_and_closure_receipt(self):
        from legalfactory import issueclaims, issueclosure
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        old, new = "a" * 40, "b" * 40
        pr = {"number": 99, "state": "open", "head": {
            "ref": "legal-factory/fix/issue-12-1", "repo": {"full_name": "owner/repo"}, "sha": old},
            "base": {"ref": "main", "repo": {"full_name": "owner/repo"}}, "body": "Closes #12"}
        change_during_compare = [False]

        def get(path, query=None):
            if path == "issues/12":
                return {"state": "open"}
            if path == "pulls/99":
                return copy.deepcopy(pr)
            if path == f"compare/{old}...{new}":
                if change_during_compare[0]:
                    pr["body"] = "Closes #13"
                return {"status": "ahead", "behind_by": 0, "merge_base_commit": {"sha": old}}
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now, get, "owner/repo")
            def run(op, rid, **kwargs):
                return ledger.transition(op, 12, "agent-a", rid, rid, **kwargs)
            run("claim", "claim")
            original = run("submit", "original", fence=1, pull_request=99, head_sha=old)
            pr["head"]["sha"] = new
            correction = dict(fence=1, pull_request=99, head_sha=new, previous_head_sha=old)
            change_during_compare[0] = True
            with self.assertRaises(claims.ConflictError):
                run("submit", "racing", **correction)
            self.assertEqual(list(issueclosure.complete_rows(ledger.backend.read())), [original["claim"]])
            change_during_compare[0] = False
            pr["body"] = "Closes #12"
            corrected = run("submit", "corrected", **correction)
            self.assertEqual(corrected["claim"]["closureDirective"], "Closes #12")
            self.assertEqual(list(issueclosure.complete_rows(ledger.backend.read())), [corrected["claim"]])
            self.assertEqual(ledger.status(12)["github"]["headSha"], new)

    def test_automatic_issue_claim_reselects_after_cas_loss_and_replays_winner(self):
        from legalfactory import issueclaims
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        items = [{"number": n, "state": "open", "created_at": "2026-12-20T00:00:00Z",
                  "labels": [{"name": "bug"}], "comments": 0} for n in (1, 2)]

        def get(path, query=None):
            if path == "issues":
                return copy.deepcopy(items)
            if path == "pulls":
                return []
            if path.startswith("issues/"):
                return copy.deepcopy(items[int(path.split("/")[1]) - 1])
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            durable = claims.FileBackend(pathlib.Path(temp) / "claims.json")
            winner = issueclaims.IssueLedger(durable, lambda: now, get, "owner/repo")

            class RacingBackend:
                rejected = False

                def transaction(self, apply, message):
                    if not self.rejected:
                        self.rejected = True
                        proposed = durable.read()
                        apply(proposed)
                        self.assertion = proposed["issues"]["1"]["session"]
                        winner.transition("claim", None, "agent-b", "winner", "winner")
                        raise claims.PushRejected("simulated concurrent ledger write")
                    return durable.transaction(apply, message)

            backend = RacingBackend()
            ledger = issueclaims.IssueLedger(backend, lambda: now, get, "owner/repo")
            answer = ledger.transition("claim", None, "agent-a", "one", "one")
            self.assertEqual(backend.assertion, "agent-a")
            self.assertEqual(answer["claim"]["issue"], 2)
            self.assertEqual(durable.read()["issues"]["1"]["session"], "agent-b")
            self.assertEqual(ledger.transition("claim", None, "agent-a", "one", "one")["claim"],
                             answer["claim"])
            self.assertEqual(durable.read()["revision"], 2)

    def test_automatic_issue_claim_honors_trusted_alias_and_component_workload(self):
        from legalfactory import issueclaims
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        bot = {"id": 41898282, "login": "github-actions[bot]"}
        root = "a" * 64

        def issue(number, component, fingerprint, comments=0):
            return {"number": number, "state": "open", "created_at": "2026-12-20T00:00:00Z",
                    "labels": [{"name": "bug"}], "comments": comments, "user": bot,
                    "body": f"<!-- flie-factory-defect:v1:{fingerprint} -->\n"
                            + "Affected component: " + component}

        items = [issue(1, "source.context", root), issue(2, "claims.claim", "b" * 64, 1),
                 issue(3, "source.search", "c" * 64), issue(4, "queue.build", "d" * 64, 1)]
        alias = f"<!-- flie-factory-defect-alias:v1:{root} -->"

        def get(path, query=None):
            if path == "issues":
                return copy.deepcopy(items)
            if path == "pulls":
                return []
            if path == "issues/2/comments":
                return [{"id": 100, "user": bot, "body": alias}]
            if path == "issues/4/comments":
                return [{"id": 101, "user": {"id": 123, "login": "other"}, "body": alias}]
            if path.startswith("issues/"):
                return copy.deepcopy(items[int(path.split("/")[1]) - 1])
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now, get, "owner/repo")
            ledger.transition("claim", 1, "agent-a", "one", "one")
            # Trusted alias on #2 prevents cross-component duplication. The
            # untrusted alias on #4 does not. Less-loaded queue wins over source.
            result = ledger.transition("claim", None, "agent-b", "two", "two")
            self.assertEqual(result["claim"]["issue"], 4)

    def test_automatic_issue_claim_prioritizes_accepted_partial_and_respects_registered_prs(self):
        from legalfactory import issueclaims
        now = datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)
        items = [{"number": n, "state": "open", "created_at": "2026-12-20T00:00:00Z",
                  "labels": [{"name": "bug"}], "comments": 0} for n in (1, 2, 3, 4)]
        prs = {}

        def get(path, query=None):
            if path == "issues":
                return copy.deepcopy(items)
            if path == "pulls":
                result = [p for p in prs.values() if p["state"] == "open"]
                if query and "head" in query:
                    result = [p for p in result if "owner:" + p["head"]["ref"] == query["head"]]
                return copy.deepcopy(result)
            if path.startswith("issues/"):
                return copy.deepcopy(items[int(path.split("/")[1]) - 1])
            if path.endswith("/commits"):
                return [{"commit": {"message": "Implement independent regression fix"}}]
            if path.startswith("pulls/"):
                return copy.deepcopy(prs[int(path.split("/")[1])])
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now, get, "owner/repo")
            for number, resolution, merged in ((1, "COMPLETE", True), (2, "PARTIAL", True),
                                               (3, "COMPLETE", False)):
                session = f"agent-{number}"
                claim = ledger.transition("claim", number, session, f"claim-{number}", f"claim-{number}")
                pr_number = number + 100
                prs[pr_number] = {"number": pr_number, "state": "open", "merged": False,
                                  "merged_at": None, "labels": [],
                                  "head": {"ref": claim["claim"]["branch"],
                                           "repo": {"full_name": "owner/repo"}, "sha": "a" * 40},
                                  "base": {"ref": "main", "repo": {"full_name": "owner/repo"}},
                                  "body": issueclaims.directives(number)[resolution]}
                ledger.transition("submit", number, session, f"submit-{number}", f"submit-{number}",
                                  fence=1, pull_request=pr_number, head_sha="a" * 40, resolution=resolution)
                if merged:
                    prs[pr_number].update(state="closed", merged=True, merged_at="2026-12-21T00:00:00Z")

            first = ledger.transition("claim", None, "agent-a", "one", "one")
            self.assertEqual((first["claim"]["issue"], first["claim"]["fence"]), (2, 2))
            second = ledger.transition("claim", None, "agent-b", "two", "two")
            self.assertEqual(second["claim"]["issue"], 4)
            with self.assertRaises(claims.ConflictError):
                ledger.transition("claim", None, "agent-c", "three", "three")

    def test_issue_claim_fences_replay_and_pr_recovery(self):
        import datetime
        from legalfactory import issueclaims
        now = [datetime.datetime(2026, 12, 21, tzinfo=datetime.timezone.utc)]
        prs = []
        pr = {"state": "open", "head": {"ref": "legal-factory/fix/issue-12-2",
              "repo": {"full_name": "owner/repo"}, "sha": "a" * 40},
              "base": {"ref": "main", "repo": {"full_name": "owner/repo"}}, "body": "Fixes #12"}

        def get(path, query=None):
            if path == "issues/12":
                return {"state": "open"}
            if path == "pulls":
                return prs
            if path == "pulls/99":
                return pr
            self.fail(path)

        with tempfile.TemporaryDirectory() as temp:
            ledger = issueclaims.IssueLedger(claims.FileBackend(pathlib.Path(temp) / "claims.json"),
                                             lambda: now[0], get, "owner/repo")
            def run(op, session, rid, **kwargs):
                return ledger.transition(op, 12, session, rid, rid, **kwargs)

            first = run("claim", "agent-a", "one", ttl=60)
            self.assertEqual(first["claim"]["fence"], 1)
            self.assertTrue(run("claim", "agent-a", "one", ttl=60)["replayed"])
            with self.assertRaises(claims.ConflictError):
                run("claim", "agent-b", "two")
            now[0] += datetime.timedelta(seconds=61)
            self.assertFalse(run("claim", "agent-a", "one")["leaseUsable"])
            prs.append({"number": 98})
            with self.assertRaises(claims.ConflictError):
                run("claim", "agent-b", "two")
            prs.clear()
            second = run("claim", "agent-b", "two")
            self.assertEqual(second["claim"]["fence"], 2)
            with self.assertRaises(claims.ConflictError):
                run("renew", "agent-a", "three", fence=1)
            with self.assertRaises(claims.ConflictError):
                run("submit", "agent-b", "four", fence=2, pull_request=99, head_sha="b" * 40)
            submitted = run("submit", "agent-b", "five", fence=2, pull_request=99, head_sha="a" * 40)
            self.assertEqual(submitted["claim"]["state"], "SUBMITTED")
            with self.assertRaises(claims.ConflictError):
                run("claim", "agent-c", "six")
            pr["state"] = "closed"
            self.assertEqual(run("claim", "agent-c", "six")["claim"]["fence"], 3)



class IssueClosureReconciliationTests(unittest.TestCase):
    def setUp(self):
        from legalfactory import issueclosure
        self.closure = issueclosure
        self.repo = "owner/repo"
        self.row = {"issue": 12, "fence": 3, "session": "agent-a", "state": "SUBMITTED",
                    "resolution": "COMPLETE", "closureDirective": "Closes #12",
                    "branch": "legal-factory/fix/issue-12-3", "headSha": "a" * 40,
                    "pullRequest": 99, "submittedAt": "2026-12-21T12:00:00Z"}
        self.issue = {"number": 12, "state": "open", "updated_at": "2026-12-21T11:00:00Z"}
        self.pr = {"number": 99, "state": "closed", "merged": True, "merged_at": "2026-12-21T12:01:00Z",
                   "merge_commit_sha": "b" * 40, "body": "Closes #12", "title": "Fix defect",
                   "head": {"ref": self.row["branch"], "sha": "a" * 40, "repo": {"full_name": self.repo}},
                   "base": {"ref": "main", "repo": {"full_name": self.repo}}}
        self.ancestry = {"status": "ahead", "behind_by": 0, "merge_base_commit": {"sha": "b" * 40}}
        self.events = []
        self.writes = []
        self.reports = []

    def data(self):
        return {"issues": {"12": self.row}, "issueReceipts": {
            "receipt": {"digest": "request-digest", "result": {"claim": copy.deepcopy(self.row)}}}}

    def get(self, path, query=None):
        if path == "issues/12":
            return copy.deepcopy(self.issue)
        if path == "pulls/99":
            return copy.deepcopy(self.pr)
        if path == "compare/" + "b" * 40 + "...main":
            return copy.deepcopy(self.ancestry)
        if path == "issues/12/events":
            return self.events
        self.fail(path)

    def close(self, issue):
        self.writes.append(issue)
        self.issue.update(state="closed")
        return copy.deepcopy(self.issue)

    def run_reconciliation(self, data=None, enabled=True):
        return self.closure.reconcile(self.data() if data is None else data,
                                      self.get, self.close, self.repo, enabled, self.reports.append)

    def test_targeted_closure_ignores_unrelated_and_partial_receipts(self):
        data = self.data()
        unrelated = dict(self.row, issue=13, pullRequest=100,
                         branch="legal-factory/fix/issue-13-3", closureDirective="Closes #13")
        data["issues"]["13"] = unrelated
        data["issueReceipts"]["unrelated"] = {"digest": "other", "result": {"claim": copy.deepcopy(unrelated)}}
        partial = dict(self.row, issue=14, pullRequest=101,
                       branch="legal-factory/fix/issue-14-3", resolution="PARTIAL", closureDirective="Refs #14")
        data["issues"]["14"] = partial
        data["issueReceipts"]["partial"] = {"digest": "partial", "result": {"claim": copy.deepcopy(partial)}}
        # get() fails for any issue or PR except the fixture's. The unrelated
        # COMPLETE and targeted PARTIAL must never cause GitHub API calls.
        self.assertEqual(self.closure.reconcile(data, self.get, self.close, self.repo,
                         report=self.reports.append, pull_requests=[99, 101]), 0)
        self.assertEqual(self.writes, [12])
        self.assertEqual(len(self.reports), 1)
        self.assertIn("CLOSED", self.reports[0])

    def test_targeted_closure_requires_observed_source_merge_and_valid_bounds(self):
        self.pr["merged"] = False
        self.assertEqual(self.closure.reconcile(self.data(), self.get, self.close, self.repo,
                         report=self.reports.append, pull_requests=[99]), 0)
        self.assertIn("AWAITING_CONFIRMED_MERGE", self.reports[-1])
        self.assertEqual(self.writes, [])
        for targets in ([], [0], [True], list(range(1, 10))):
            with self.subTest(targets=targets), self.assertRaises(ValueError):
                self.closure.reconcile(self.data(), self.get, self.close, self.repo,
                                       pull_requests=targets)

    def test_exact_complete_closure_idempotent_and_dry_run(self):
        self.assertEqual(self.run_reconciliation(enabled=False), 0)
        self.assertIn("WOULD_CLOSE", self.reports[-1])
        self.assertEqual(self.writes, [])
        self.assertEqual(self.run_reconciliation(), 0)
        self.assertIn("CLOSED", self.reports[-1])
        self.assertEqual(self.run_reconciliation(), 0)
        self.assertIn("ALREADY_CLOSED", self.reports[-1])
        self.assertEqual(self.writes, [12])

    def test_partial_missing_receipt_and_tampered_fence_never_close(self):
        data = self.data()
        data["issueReceipts"] = {}
        self.run_reconciliation(data)
        data = self.data()
        data["issueReceipts"]["receipt"]["result"]["claim"]["fence"] = 2
        self.run_reconciliation(data)
        self.row.update(resolution="PARTIAL", closureDirective="Refs #12")
        self.run_reconciliation()
        self.assertEqual(self.writes, [])

    def test_unmerged_changed_head_base_directive_and_unreachable_merge_refused(self):
        cases = [
            ("merged", False, "AWAITING_CONFIRMED_MERGE"),
            ("head", dict(self.pr["head"], sha="c" * 40), "MERGED_PR_BINDING_CHANGED"),
            ("base", dict(self.pr["base"], ref="other"), "MERGED_PR_BINDING_CHANGED"),
            ("body", "Refs #12", "CLOSURE_DIRECTIVE_CHANGED"),
            ("merged_at", "2026-12-21T11:59:00Z", "MERGE_PREDATES_REGISTRATION"),
        ]
        for key, value, reason in cases:
            with self.subTest(reason=reason):
                old = self.pr[key]
                self.pr[key] = value
                self.run_reconciliation()
                self.assertIn(reason, self.reports[-1])
                self.pr[key] = old
        self.ancestry["behind_by"] = 1
        self.run_reconciliation()
        self.assertIn("MERGE_NOT_REACHABLE_FROM_MAIN", self.reports[-1])
        self.assertEqual(self.writes, [])

    def synchronized_fixture(self):
        head, base, merged = "c" * 40, "d" * 40, "b" * 40
        self.pr["head"]["sha"] = head
        sync = {"sha": head, "parents": [{"sha": self.row["headSha"]}, {"sha": base}],
                "author": {"login": "github-actions[bot]", "id": 41898282},
                "committer": {"login": "web-flow"},
                "commit": {"message": f"Merge branch 'main' into {self.row['branch']}",
                           "committer": {"date": "2026-12-21T12:00:30Z"},
                           "verification": {"verified": True, "reason": "valid"}}}
        final = {"sha": merged, "parents": [{"sha": base}, {"sha": head}]}

        def get(path, query=None):
            if path == f"commits/{head}":
                return copy.deepcopy(sync)
            if path == f"commits/{merged}":
                return copy.deepcopy(final)
            return self.get(path, query)

        return sync, final, get

    def test_verified_synchronized_head_closes_only_after_exact_tree_replay(self):
        sync, final, get = self.synchronized_fixture()
        replay = mock.Mock(return_value=True)
        self.assertEqual(self.closure.reconcile(self.data(), get, self.close, self.repo,
                                                replay=replay, report=self.reports.append), 0)
        replay.assert_called_once_with("a" * 40, "d" * 40, "c" * 40)
        self.assertEqual(self.writes, [12])
        self.assertIn("CLOSED", self.reports[-1])

    def group_fixture(self):
        sync, _, original_get = self.synchronized_fixture()
        base, head, group, other, integrated = "d" * 40, "c" * 40, "b" * 40, "e" * 40, "f" * 40
        manifest = {"base": base, "members": [[99, head], [100, other]]}
        body = self.closure.GROUP_MARKER + json.dumps(manifest, sort_keys=True, separators=(",", ":"))
        tree = "1" * 40

        def signed(sha, parents, actor, message, date):
            return {"sha": sha, "parents": [{"sha": p} for p in parents],
                    "author": {"login": actor[0], "id": actor[1]}, "committer": {"login": "web-flow"},
                    "commit": {"message": message, "committer": {"date": date},
                               "tree": {"sha": tree}, "verification": {"verified": True, "reason": "valid"}}}

        group_commit = signed(group, [base, head, other], self.closure.ACTIONS_BOT,
                              "Flie merge group: #99, #100", "2026-12-21T12:00:40Z")
        final = signed(integrated, [base, group], self.closure.QUEUE_MERGER,
                       "Merge pull request #101", "2026-12-21T12:00:59Z")
        group_pr = {"number": 101, "state": "closed", "merged": True, "merged_at": "2026-12-21T12:00:59Z",
                    "merge_commit_sha": integrated, "body": body,
                    "user": {"login": self.closure.ACTIONS_BOT[0], "id": self.closure.ACTIONS_BOT[1]},
                    "merged_by": {"login": self.closure.QUEUE_MERGER[0], "id": self.closure.QUEUE_MERGER[1]},
                    "head": {"sha": group, "repo": {"full_name": self.repo},
                             "ref": self.closure.GROUP_PREFIX + hashlib.sha256(body.encode()).hexdigest()[:32]},
                    "base": {"sha": base, "ref": "main", "repo": {"full_name": self.repo}}}
        associated = [group_pr]
        integration_ancestry = {"status": "ahead", "behind_by": 0, "merge_base_commit": {"sha": integrated}}

        def get(path, query=None):
            if path == f"commits/{group}":
                return copy.deepcopy(group_commit)
            if path == f"commits/{integrated}":
                return copy.deepcopy(final)
            if path == f"commits/{group}/pulls":
                return copy.deepcopy(associated)
            if path == "pulls/101":
                return copy.deepcopy(group_pr)
            if path == f"compare/{integrated}...main":
                return copy.deepcopy(integration_ancestry)
            return original_get(path, query)

        return sync, group_commit, final, group_pr, associated, integration_ancestry, get

    def test_synchronized_constituent_closes_after_group_and_sync_replay(self):
        _, _, _, _, _, _, get = self.group_fixture()
        replay = mock.Mock(return_value=True)
        replay_group = mock.Mock(return_value=True)
        self.assertEqual(self.closure.reconcile(self.data(), get, self.close, self.repo, replay=replay,
                                               replay_group=replay_group, report=self.reports.append), 0)
        replay.assert_called_once_with("a" * 40, "d" * 40, "c" * 40)
        replay_group.assert_called_once_with("d" * 40, ["c" * 40, "e" * 40], "b" * 40, "f" * 40)
        self.assertEqual(self.writes, [12])

    def test_synchronized_group_refuses_unverified_integration_and_content(self):
        for case in ("unsigned-group", "wrong-ordered-parents", "ambiguous-association", "unmerged-group",
                     "wrong-merger", "wrong-group-branch", "wrong-manifest", "wrong-integration-parent",
                     "wrong-integration-tree", "unreachable-integration", "unsigned-sync",
                     "wrong-sync-tree", "wrong-group-tree"):
            with self.subTest(case=case):
                sync, group, final, pr, associated, ancestry, get = self.group_fixture()
                if case == "unsigned-group":
                    group["commit"]["verification"]["verified"] = False
                elif case == "wrong-ordered-parents":
                    group["parents"][1:] = reversed(group["parents"][1:])
                elif case == "ambiguous-association":
                    associated.append(copy.deepcopy(pr))
                elif case == "unmerged-group":
                    pr["merged"] = False
                elif case == "wrong-merger":
                    pr["merged_by"]["id"] = 1
                elif case == "wrong-group-branch":
                    pr["head"]["ref"] = self.closure.GROUP_PREFIX + "0" * 32
                elif case == "wrong-manifest":
                    pr["body"] = pr["body"].replace("[99,", "[98,")
                elif case == "wrong-integration-parent":
                    final["parents"][1]["sha"] = "e" * 40
                elif case == "wrong-integration-tree":
                    final["commit"]["tree"]["sha"] = "2" * 40
                elif case == "unreachable-integration":
                    ancestry["behind_by"] = 1
                elif case == "unsigned-sync":
                    sync["commit"]["verification"]["verified"] = False
                replay = mock.Mock(return_value=case != "wrong-sync-tree")
                replay_group = mock.Mock(return_value=case != "wrong-group-tree")
                self.assertEqual(self.closure.reconcile(self.data(), get, self.close, self.repo,
                                                        replay=replay, replay_group=replay_group,
                                                        report=self.reports.append), 0)
                self.assertIn("MERGED_PR_BINDING_CHANGED", self.reports[-1])
                self.assertEqual(self.writes, [])
                if case != "wrong-group-tree":
                    replay_group.assert_not_called()

    def test_exact_group_replay_with_disjoint_stale_and_synchronized_heads(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            git(root, "init", "--initial-branch=main")
            git(root, "config", "uploadpack.allowFilter", "true")
            git(root, "config", "uploadpack.allowAnySHA1InWant", "true")
            for name in ("left.txt", "right.txt", "main.txt"):
                (root / name).write_text("original\n")
            git(root, "add", ".")
            git(root, "commit", "-m", "original")
            original = git(root, "rev-parse", "HEAD")
            git(root, "checkout", "-b", "right")
            (root / "right.txt").write_text("right\n")
            git(root, "commit", "-am", "right change")
            right = git(root, "rev-parse", "HEAD")
            git(root, "checkout", "main")
            (root / "main.txt").write_text("main advanced\n")
            git(root, "commit", "-am", "main advanced")
            base = git(root, "rev-parse", "HEAD")
            git(root, "checkout", "-b", "left", original)
            (root / "left.txt").write_text("left\n")
            git(root, "commit", "-am", "left change")
            registered = git(root, "rev-parse", "HEAD")
            git(root, "merge", "--no-ff", base, "-m", "sync")
            left = git(root, "rev-parse", "HEAD")
            git(root, "checkout", "main")
            git(root, "checkout", "-b", "group")
            git(root, "merge", "--no-ff", left, right, "-m", "group")
            group = git(root, "rev-parse", "HEAD")
            git(root, "checkout", "main")
            git(root, "merge", "--no-ff", group, "-m", "integration")
            integration = git(root, "rev-parse", "HEAD")
            wrong = git(root, "commit-tree", git(root, "rev-parse", left + "^{tree}"),
                        "-p", base, "-p", left, "-p", right, "-m", "dropped change")
            store = self.closure.new_sync_store(root.as_uri(), "")
            try:
                self.assertTrue(self.closure.replay_clean_sync(store, registered, base, left))
                self.assertTrue(self.closure.replay_exact_group(store, base, [left, right], group, integration))
                self.assertFalse(self.closure.replay_exact_group(store, base, [left, right], wrong, wrong))
                self.assertFalse(self.closure.replay_exact_group(store, base, [left, left], group, integration))
                self.assertFalse(self.closure.replay_exact_group(store, base, [left, right], group, wrong))
            finally:
                store.close()

    def test_synchronized_head_refuses_untrusted_shape_and_wrong_tree(self):
        for case in ("unsigned", "non-bot", "wrong-message", "one-parent",
                     "wrong-final-parent", "before-registration", "wrong-tree"):
            with self.subTest(case=case):
                sync, final, get = self.synchronized_fixture()
                if case == "unsigned":
                    sync["commit"]["verification"]["verified"] = False
                elif case == "non-bot":
                    sync["author"]["login"] = "other"
                elif case == "wrong-message":
                    sync["commit"]["message"] = "Add unrelated fix"
                elif case == "one-parent":
                    sync["parents"].pop()
                elif case == "wrong-final-parent":
                    final["parents"][1]["sha"] = "e" * 40
                elif case == "before-registration":
                    sync["commit"]["committer"]["date"] = "2026-12-21T11:59:00Z"
                replay = mock.Mock(return_value=case != "wrong-tree")
                self.assertEqual(self.closure.reconcile(self.data(), get, self.close, self.repo,
                                                        replay=replay, report=self.reports.append), 0)
                self.assertIn("MERGED_PR_BINDING_CHANGED", self.reports[-1])
                self.assertEqual(self.writes, [])
                if case == "wrong-tree":
                    replay.assert_called_once()
                else:
                    replay.assert_not_called()

    def test_synchronized_head_refuses_unreachable_main_parent(self):
        sync, final, get = self.synchronized_fixture()
        sync["parents"][1]["sha"] = "e" * 40

        def read(path, query=None):
            if path == "compare/" + "e" * 40 + "..." + "d" * 40:
                return {"status": "diverged", "behind_by": 1, "merge_base_commit": {"sha": "f" * 40}}
            return get(path, query)

        replay = mock.Mock(return_value=True)
        self.assertEqual(self.closure.reconcile(self.data(), read, self.close, self.repo,
                                                replay=replay, report=self.reports.append), 0)
        replay.assert_not_called()
        self.assertEqual(self.writes, [])

    def test_sync_replay_failure_phase_is_safe_and_does_not_close(self):
        _, _, get = self.synchronized_fixture()
        replay = mock.Mock(side_effect=self.closure.SyncReplayUnavailable("MERGE_TREE"))
        self.assertEqual(self.closure.reconcile(self.data(), get, self.close, self.repo,
                                                replay=replay, report=self.reports.append), 1)
        self.assertEqual(self.writes, [])
        self.assertIn("RECONCILIATION_DEFERRED:SyncReplayUnavailable:MERGE_TREE", self.reports[-1])

    def test_clean_sync_tree_replay_with_disjoint_changes_to_same_file(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            git(root, "init", "--initial-branch=main")
            git(root, "config", "uploadpack.allowFilter", "true")
            git(root, "config", "uploadpack.allowAnySHA1InWant", "true")
            (root / "nested").mkdir()
            (root / ".gitattributes").write_text("*.txt text\n")
            (root / "nested" / ".gitattributes").write_text("*.txt merge=text\n")
            path = root / "nested" / "example.txt"
            original = [f"line {i}" for i in range(24)]
            path.write_text("\n".join(original) + "\n")
            git(root, "add", ".gitattributes", "nested/.gitattributes", "nested/example.txt")
            git(root, "commit", "-m", "base")
            git(root, "checkout", "-b", "fix")
            changed = original.copy()
            changed[1] = "fix"
            path.write_text("\n".join(changed) + "\n")
            git(root, "commit", "-am", "registered fix")
            left = git(root, "rev-parse", "HEAD")
            git(root, "checkout", "main")
            changed = original.copy()
            changed[-2] = "main update"
            path.write_text("\n".join(changed) + "\n")
            git(root, "commit", "-am", "main update")
            right = git(root, "rev-parse", "HEAD")
            git(root, "checkout", "fix")
            git(root, "merge", "--no-ff", "main", "-m", "sync")
            merged = git(root, "rev-parse", "HEAD")
            tampered = git(root, "commit-tree", git(root, "rev-parse", left + "^{tree}"),
                           "-p", left, "-p", right, "-m", "wrong tree")
            store = self.closure.new_sync_store(root.as_uri(), "")
            try:
                attributes = {git(root, "rev-parse", left + ":.gitattributes"),
                              git(root, "rev-parse", left + ":nested/.gitattributes")}
                with mock.patch.object(store, "read_blobs", wraps=store.read_blobs) as reads:
                    self.assertTrue(self.closure.replay_clean_sync(store, left, right, merged))
                self.assertTrue(any(attributes <= set(call.args[0]) for call in reads.call_args_list))
                self.assertFalse(self.closure.replay_clean_sync(store, left, right, tampered))
                with mock.patch.object(store, "compare", side_effect=ValueError("private diagnostic")):
                    with self.assertRaises(self.closure.SyncReplayUnavailable) as failure:
                        self.closure.replay_clean_sync(store, left, right, merged)
                    self.assertEqual(failure.exception.phase, "COMPARE")
                    self.assertNotIn("private diagnostic", str(failure.exception))
            finally:
                store.close()

            # Exercise the actual production adapter as well as the local
            # promisor path. Redirect Git fetches to this isolated repository
            # before replay, and serve immutable synthetic blobs via a fake API.
            base = git(root, "merge-base", left, right)
            expected_blobs = attributes | {
                git(root, "rev-parse", revision + ":nested/example.txt")
                for revision in (base, left, right)
            }

            def pinned_blob(endpoint):
                prefix = "git/blobs/"
                self.assertTrue(endpoint.startswith(prefix))
                sha = endpoint[len(prefix):]
                self.assertIn(sha, expected_blobs)
                content = subprocess.check_output(["git", "-C", str(root), "cat-file", "blob", sha])
                return {"sha": sha, "encoding": "base64", "size": len(content),
                        "content": base64.b64encode(content).decode("ascii")}

            with mock.patch.object(self.closure.issueclaims, "github_get", side_effect=pinned_blob) as api:
                store = self.closure.new_sync_store("https://github.com/wvsever/Flie.git", "")
                try:
                    store.run("config", "remote.origin.url", root.as_uri())
                    with mock.patch.object(store, "run", wraps=store.run) as run:
                        self.assertTrue(self.closure.replay_clean_sync(store, left, right, merged))
                        self.assertFalse(any(call.args[0] == "fetch" and "--stdin" in call.args
                                             for call in run.call_args_list))
                    self.assertEqual({call.args[0] for call in api.call_args_list},
                                     {"git/blobs/" + sha for sha in expected_blobs})
                    self.assertEqual(api.call_count, len(expected_blobs))
                    self.assertFalse(self.closure.replay_clean_sync(store, left, right, tampered))
                    self.assertEqual(api.call_count, len(expected_blobs))
                finally:
                    store.close()

            with mock.patch.object(self.closure.issueclaims, "github_get",
                                   return_value={"sha": "0" * 40, "encoding": "base64",
                                                 "size": 0, "content": ""}):
                store = self.closure.new_sync_store("https://github.com/wvsever/Flie.git", "")
                try:
                    store.run("config", "remote.origin.url", root.as_uri())
                    with self.assertRaises(self.closure.SyncReplayUnavailable) as failure:
                        self.closure.replay_clean_sync(store, left, right, merged)
                    self.assertEqual(failure.exception.phase, "BLOBS:API_IDENTITY")
                finally:
                    store.close()

    def test_reopened_issue_and_incomplete_event_history_never_close(self):
        self.events = [{"event": "reopened", "created_at": "2026-12-21T12:02:00Z"}]
        self.run_reconciliation()
        self.assertIn("CLOSURE_OR_REOPEN_EVENT_PRESENT", self.reports[-1])
        self.events = [{"event": "closed", "created_at": "2026-12-21T12:01:00Z"}]
        self.run_reconciliation()
        self.assertEqual(self.writes, [])
        self.events = [{"event": "labeled"}] * 100
        self.assertEqual(self.run_reconciliation(), 1)
        self.assertIn("RECONCILIATION_DEFERRED", self.reports[-1])
        self.assertEqual(self.writes, [])

    def test_ambiguous_write_recovered_by_read_not_repeated(self):
        def ambiguous(issue):
            self.close(issue)
            raise claims.LedgerError("unknown write outcome")
        self.assertEqual(self.closure.reconcile(self.data(), self.get, ambiguous, self.repo,
                                                report=self.reports.append), 1)
        self.run_reconciliation()
        self.assertEqual(self.writes, [12])


class IssueAdmissionTests(unittest.TestCase):
    data = IssueClosureReconciliationTests.data

    def setUp(self):
        IssueClosureReconciliationTests.setUp(self)
        from legalfactory import issueadmission
        self.admission = issueadmission
        self.pr.update(state="open", merged=False, merged_at=None, draft=False,
                       labels=[], updated_at="2026-12-21T12:00:00Z")
        self.label_writes = []
        self.pr_events = []

    def get(self, path, query=None):
        if path == "issues/99/events":
            return copy.deepcopy(self.pr_events)
        if path == "pulls":
            return [{"number": 99}]
        return IssueClosureReconciliationTests.get(self, path, query)

    def add(self, number):
        self.label_writes.append(number)
        self.pr["labels"].append({"name": "queue:ready"})
        return copy.deepcopy(self.pr["labels"])

    def admit(self, data=None, enabled=True, add=None):
        return self.admission.attempt(self.row, lambda: self.data() if data is None else data,
                                      self.get, add or self.add, self.repo, enabled, self.reports.append)

    def test_initial_admission_for_both_resolutions_and_idempotency(self):
        for resolution, directive in (("COMPLETE", "Closes #12"), ("PARTIAL", "Refs #12")):
            with self.subTest(resolution=resolution):
                self.row.update(resolution=resolution, closureDirective=directive)
                self.pr.update(body=directive, labels=[])
                self.assertEqual(self.admit(enabled=False), "WOULD_ADMIT")
                self.assertEqual(self.admit(), "ADMITTED")
                self.assertEqual(self.admit(), "ALREADY_QUEUED")
        self.assertEqual(self.label_writes, [99, 99])

    def test_no_admission_without_current_exact_receipt(self):
        data = self.data()
        data["issueReceipts"] = {}
        self.assertEqual(self.admit(data), "RECEIPT_NOT_CURRENT")
        data = self.data()
        data["issueReceipts"]["receipt"]["result"]["claim"]["fence"] = 2
        self.assertEqual(self.admit(data), "RECEIPT_NOT_CURRENT")
        self.assertEqual(self.label_writes, [])

    def test_changed_binding_draft_blocked_resolution_and_withdrawal(self):
        for key, value, reason in (
                ("head", dict(self.pr["head"], sha="c" * 40), "PR_BINDING_CHANGED_OR_NOT_READY"),
                ("base", dict(self.pr["base"], ref="other"), "PR_BINDING_CHANGED_OR_NOT_READY"),
                ("draft", True, "PR_BINDING_CHANGED_OR_NOT_READY"),
                ("labels", [{"name": "queue:blocked"}], "BLOCKED"),
                ("body", "Refs #12", "RESOLUTION_CHANGED")):
            with self.subTest(key=key):
                old = self.pr[key]
                self.pr[key] = value
                self.assertEqual(self.admit(), reason)
                self.pr[key] = old
        self.pr_events = [{"event": "unlabeled", "label": {"name": "queue:ready"}}]
        self.assertEqual(self.admit(), "PREVIOUS_QUEUE_ACTIVITY")
        self.pr_events = [{"event": "commented"}] * 100
        self.assertTrue(self.admit().startswith("DEFERRED:"))
        self.assertEqual(self.label_writes, [])

    def test_corrected_receipt_preserves_existing_admission_and_withdrawal(self):
        old = copy.deepcopy(self.row)
        self.row.update(previousHeadSha=old["headSha"], headSha="c" * 40)
        self.pr["head"]["sha"] = self.row["headSha"]
        data = self.data()
        data["issueReceipts"]["prior"] = {"digest": "b" * 64, "result": {"claim": old}}
        self.pr_events = [{"event": "labeled", "label": {"name": "queue:ready"}}]
        self.pr["labels"] = [{"name": "queue:ready"}]
        self.assertEqual(self.admit(data), "ALREADY_QUEUED")
        self.assertEqual(self.admission.attempt(old, lambda: data, self.get, self.add,
                                               self.repo, report=self.reports.append),
                         "RECEIPT_NOT_CURRENT")
        self.pr["labels"] = []
        self.pr_events.append({"event": "unlabeled", "label": {"name": "queue:ready"}})
        self.assertEqual(self.admit(data), "PREVIOUS_QUEUE_ACTIVITY")
        self.assertEqual(self.label_writes, [])

    def test_unknown_write_reconciles_without_duplicate(self):
        def ambiguous(number):
            self.add(number)
            raise claims.LedgerError("unknown label outcome")
        self.assertTrue(self.admit(add=ambiguous).startswith("DEFERRED:"))
        self.assertEqual(self.admission.reconcile(self.data, self.get, self.add, self.repo,
                                                   report=self.reports.append), 0)
        self.assertEqual(self.label_writes, [99])

    def test_deferred_label_http_status_is_redacted_and_recovery_safe(self):
        import urllib.error
        from legalfactory import defect_intake
        from unittest.mock import patch
        api = defect_intake.GitHub("wvsever/Flie", "test-token")
        with patch.object(api.opener, "open", side_effect=urllib.error.HTTPError(
                "https://api.github.com/repos/wvsever/Flie/issues/99/labels",
                403, "private upstream detail", {}, None)):
            with self.assertRaises(defect_intake.IntakeError) as raised:
                api.call("/issues/99/labels", {"labels": ["queue:ready"]})
        self.assertEqual(str(raised.exception), "ISSUE_WRITE_OUTCOME_UNKNOWN")
        self.assertEqual(raised.exception.http_status, 403)

        def denied(number):
            raise raised.exception

        self.assertEqual(self.admit(add=denied), "DEFERRED:IntakeError:HTTP_403")
        self.assertNotIn("private upstream detail", self.reports[-1])
        self.assertNotIn("test-token", self.reports[-1])
        self.assertEqual(self.label_writes, [])
        self.assertEqual(self.admit(), "ADMITTED")
        self.assertEqual(self.label_writes, [99])

    def test_recovery_admits_registered_open_pr(self):
        self.assertEqual(self.admission.reconcile(self.data, self.get, self.add, self.repo,
                                                   report=self.reports.append), 0)
        self.assertEqual(self.label_writes, [99])



class IssueLifecycleHealthTest(unittest.TestCase):
    def test_followups_and_closure_discrepancies_are_not_conflated(self):
        from legalfactory import issuehealth, issueclaims

        repo = "wvsever/Flie"
        now = datetime.datetime(2026, 12, 21, 17, tzinfo=datetime.timezone.utc)
        created = "2026-12-21T10:00:00Z"
        rows, receipts, details = {}, {}, {}
        issues = [{"number": n, "created_at": created, "state": "open",
                   "labels": [{"name": "bug"}]} for n in range(1, 8)]
        issues.append({"number": 8, "created_at": created, "state": "closed",
                       "closed_at": "2026-12-21T12:00:00Z", "labels": [{"name": "bug"}]})
        issues.append({"number": 100, "pull_request": {}, "created_at": created, "state": "open"})

        def submitted(n, resolution, merged=False, queued=False, receipt=True):
            branch = f"legal-factory/fix/issue-{n}-1"
            row = {"issue": n, "state": "SUBMITTED", "fence": 1, "session": "agent",
                   "branch": branch, "pullRequest": 100 + n, "headSha": "a" * 40,
                   "resolution": resolution, "closureDirective": issueclaims.directives(n)[resolution]}
            rows[str(n)] = row
            if receipt:
                receipts[str(n)] = {"digest": "digest", "result": {"claim": copy.deepcopy(row)}}
            details[100 + n] = {
                "number": 100 + n, "state": "closed" if merged else "open",
                "merged": merged, "merged_at": "2026-12-21T12:00:00Z" if merged else None,
                "head": {"ref": branch, "sha": "a" * 40, "repo": {"full_name": repo}},
                "base": {"ref": "main", "repo": {"full_name": repo}},
                "labels": [{"name": "queue:ready"}] if queued else [],
            }

        submitted(1, "PARTIAL", merged=True)
        submitted(2, "COMPLETE", merged=True)
        submitted(3, "COMPLETE", queued=True)
        submitted(4, "COMPLETE")
        submitted(5, "COMPLETE", receipt=False)
        rows["6"] = {"issue": 6, "state": "CLAIMED", "branch": "fix6",
                     "expiresAt": "2026-12-21T18:00:00Z"}

        def get(path, query=None):
            if path == "issues":
                return issues if query["state"] == "all" else [i for i in issues if i["state"] == "open"]
            if path == "pulls":
                return [p for p in details.values() if p["state"] == "open"]
            return details[int(path.split("/")[-1])]

        report = issuehealth.build(get, {"issues": rows, "issueReceipts": receipts}, now, repo)
        by_issue = {r["issue"]: r["state"] for r in report["openIssues"]}
        self.assertEqual(by_issue, {1: "PARTIAL_MERGED_ISSUE_OPEN",
                                   2: "COMPLETE_MERGED_ISSUE_OPEN", 3: "REGISTERED_QUEUED",
                                   4: "REGISTERED_NOT_QUEUED", 5: "SUBMISSION_RECEIPT_UNVERIFIED",
                                   6: "LIVE_CLAIM", 7: "UNTRACKED_OPEN"})
        self.assertEqual(report["claimDiscoveryHints"], [1, 7])
        self.assertTrue(report["observationIncomplete"])
        self.assertEqual(report["throughput"]["ALL"]["created"], 8)
        self.assertEqual(report["throughput"]["ALL"]["currentlyClosedWithClosureInWindow"], 1)
        self.assertEqual(report["throughput"]["ALL"]["p95TimeToClosureSeconds"], 7200)
        self.assertIn("Complete merged but open: #2", issuehealth.summary(report))

    def test_duplicate_inventory_is_not_counted_as_complete(self):
        from legalfactory import issuehealth

        with self.assertRaises(ValueError):
            issuehealth.inventory(lambda *_: [{"number": 1}, {"number": 1}], "issues", {})


if __name__ == "__main__":
    unittest.main()

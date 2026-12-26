"""Regression tests for the conservative CI routing policy."""
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location(
    "ci_scope", Path(__file__).with_name("ci-scope.py")
)
scope = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scope)
format_spec = importlib.util.spec_from_file_location(
    "ci_format", Path(__file__).with_name("ci-format-changed.py")
)
formatter = importlib.util.module_from_spec(format_spec)
format_spec.loader.exec_module(formatter)


class ScopeTests(unittest.TestCase):
    def test_markdown(self):
        self.assertEqual(scope.classify(["README.md", "docs/adr/example.md"]), "markdown")

    def test_legal_propositions(self):
        self.assertEqual(scope.classify([
            "docs/legal-knowledge/propositions/README.md",
            "docs/legal-knowledge/propositions/lk-79580889-f2a1-4f41-9581-ad14854a4f64.json",
        ]), "legal")

    def test_legal_factory_records(self):
        for path in (
            "docs/legal-knowledge/review/results/lp-example-IMPROVEMENT-run-example.json",
            "docs/legal-knowledge/review/runs/lr5-2026-12-10.jsonl",
            "docs/legal-knowledge/review/history-reconciliations/hr-0000000000000000000000000000000000000000000000000000000000000000.json",
            "docs/legal-knowledge/review/policy/review-policy-2.1.0.json",
            "docs/legal-knowledge/review/trials/2026-12-11/results/result.json",
            "docs/legal-knowledge/review/trials/2026-12-11/runs.jsonl",
        ):
            self.assertEqual(scope.classify([path]), "legal")
            self.assertEqual(scope.classify([path, "backend/src/index.ts"]), "full")
        self.assertEqual(scope.classify([
            "docs/legal-knowledge/review/review-result.schema.json"
        ]), "full")
        # Only content-addressed reconciliation records qualify, not other files in that directory.
        for path in ("docs/legal-knowledge/review/history-reconciliations/hr-abc.json",
                     "docs/legal-knowledge/review/history-reconciliations/index.json"):
            self.assertEqual(scope.classify([path]), "full")

    def test_lr7_acceptance_report_and_changed_manifest(self):
        report = "docs/legal-knowledge/review/lr7-c-acceptance-2026-12-16.json"
        old = "docs/legal-knowledge/review/lr7-c-acceptance-2026-12-15.json"
        self.assertEqual(scope.classify([report]), "legal")
        self.assertEqual(scope.classify([report, ".prettierrc"]), "full")
        self.assertEqual(scope.classify([report, "package-lock.json"]), "full")
        self.assertEqual(scope.classify(["docs/legal-knowledge/review/lr7-c-acceptance.schema.json"]), "full")
        raw = (b":000000 100644 000 abc A\0" + report.encode() + b"\0"
               + b":100644 000000 abc 000 D\0" + old.encode() + b"\0")
        changed = []
        with patch.object(scope, "git", return_value=raw):
            self.assertEqual(scope.diff_mode("base", changed), "legal")
        self.assertEqual(changed, [report])
        mode, manifest = scope.format_manifest("legal", changed)
        self.assertEqual(mode, "legal")
        self.assertEqual(json.loads(manifest), [report])
        self.assertEqual(scope.format_manifest("legal", ["a" * 25000]), ("legal", "ALL"))
        self.assertEqual(scope.format_manifest("full", changed), ("full", "[]"))

    def test_acquisition_manifests_and_timestamped_acceptance(self):
        for path in ("docs/legal-acquisition-2026-12-16.json",
                     "docs/legal-acquisition-retry-2026-12-16.json",
                     "docs/legal-knowledge/review/lr7-c-acceptance-2026-12-16-0630z.json"):
            self.assertEqual(scope.classify([path, "docs/texts-to-download.md"]), "legal")
            self.assertEqual(scope.classify([path, "frontend/src/app/app.ts"]), "full")
        for path in ("docs/legal-acquisition-schema.json", "docs/legal-acquisition-config.json",
                     "docs/legal-knowledge/review/lr7-c-acceptance-2026-12-16-custom.json"):
            self.assertEqual(scope.classify([path]), "full")
        paths = [f"docs/legal-knowledge/review/assessments/qa-{i:064x}.json" for i in range(300)]
        self.assertEqual(scope.classify(paths), "legal")
        self.assertEqual(scope.format_manifest("legal", paths), ("legal", "ALL"))

    def test_child_labour_candidate_manifest_routes_legal_only(self):
        path = "docs/legal-acquisition-2026-12-17-child-labour-amendment.json"
        self.assertEqual(scope.classify_ci([path]), "legal")
        self.assertFalse(scope.browser_relevant(path))
        self.assertEqual(scope.classify_ci([path, "frontend/src/app/app.ts"]), "full")
        self.assertEqual(scope.classify_ci(["docs/legal-acquisition-2026-12-17-config.json"]), "full")

    def test_reviewed_acquisition_manifests_use_legal_ci_on_all_verified_events(self):
        # PR #574 was a single reviewed acquisition manifest but ran all six browser shards.
        path = "docs/legal-acquisition-reviewed-2026-12-16-child-labour.json"
        existing = "docs/legal-acquisition-reviewed-2026-12-07.json"
        self.assertEqual(scope.classify_ci([path, existing]), "legal")
        self.assertEqual(scope.classify_ci([path, "backend/src/index.ts"]), "full")
        self.assertEqual(scope.classify_ci([path, ".github/workflows/ci.yml"]), "full")
        for invalid in ("docs/legal-acquisition-reviewed-schema.json",
                        "docs/legal-acquisition-reviewed-2026-12-16.schema.json",
                        "docs/legal-acquisition-reviewed-2026-12-16-.json",
                        "docs/legal-acquisition-2026-12-16-config.json",
                        "docs/legal-acquisition-retry-2026-12-16-config.json"):
            self.assertEqual(scope.classify_ci([invalid]), "full")
        base, head = "a" * 40, "b" * 40
        raw = b":000000 100644 000 abc A\0" + path.encode() + b"\0"
        event = {"pull_request": {"base": {"sha": base}, "head": {"sha": head}}}
        changed = []
        with patch.object(scope, "git", side_effect=[f"{base} {head}\n".encode(), raw]):
            self.assertEqual(scope.pr_mode(event, changed), "legal")
        self.assertEqual(scope.format_manifest("legal", changed), ("legal", json.dumps([path])))
        with patch.object(scope, "git", side_effect=[head.encode(), b"", raw]):
            self.assertEqual(scope.push_mode({"before": base, "after": head}), "legal")
        env = {"GITHUB_REF": "refs/heads/merge-queue/group/test", "GITHUB_SHA": head}
        with patch.object(scope, "git", side_effect=[head.encode(), base.encode(), base.encode(), raw]):
            self.assertEqual(scope.dispatch_mode(env), "legal")
        self.assertEqual(scope.routing_diagnostic("legal", "pull_request", head, "[]")["browserShardsSelected"], 0)

    def test_remote_request_contract_uses_legal_tooling_not_browser_ci(self):
        for name in ("request", "response"):
            path = f"docs/legal-knowledge/review/remote/{name}.schema.json"
            self.assertEqual(scope.classify([path]), "full")
            self.assertEqual(scope.classify_ci([path, "scripts/legalfactory/remote.py",
                                               "scripts/test-legal-factory-remote.py"]), "legal-tooling")
            self.assertEqual(scope.classify_ci([path, "backend/src/index.ts"]), "full")
        self.assertEqual(scope.classify_ci(["docs/legal-knowledge/review/remote/unknown.schema.json"]), "full")

    def test_temporal_attestation_content_routes_legal_only(self):
        path = "docs/legal-knowledge/review/temporal-attestations/ta-" + "a" * 64 + ".json"
        self.assertEqual(scope.classify_ci([path]), "legal")
        self.assertEqual(scope.classify_ci([path, "frontend/src/app/app.ts"]), "full")
        self.assertEqual(scope.classify_ci([path, "docs/legal-knowledge/review/temporal-attestation.schema.json"]),
                         "legal-tooling")
        for invalid in ("ta-bad.json", "ta-" + "a" * 63 + ".json", "attestation.schema.json"):
            self.assertEqual(scope.classify_ci(["docs/legal-knowledge/review/temporal-attestations/" + invalid]),
                             "full")

    def test_history_reconciliation_content_routes_legal_only(self):
        # PR 1239 added only these records and ran the full application suite.
        directory = "docs/legal-knowledge/review/history-reconciliations/"
        path = directory + "hr-" + "a" * 64 + ".json"
        self.assertEqual(scope.classify([path]), "legal")
        self.assertEqual(scope.classify_ci([path]), "legal")
        self.assertEqual(scope.classify_ci([path, "frontend/src/app/app.ts"]), "full")
        self.assertEqual(scope.classify_ci([path, "scripts/legalfactory/history_reconciliation.py"]), "legal-tooling")
        for invalid in ("hr-bad.json", "hr-" + "a" * 63 + ".json", "hr-" + "A" * 64 + ".json",
                        "history-reconciliation.schema.json", "nested/hr-" + "a" * 64 + ".json"):
            self.assertEqual(scope.classify_ci([directory + invalid]), "full", invalid)

    def test_evidence_repair_content_routes_legal_only(self):
        # PR 1256 added one such record and ran the full application suite.
        directory = "docs/legal-knowledge/review/evidence-repairs/"
        path = directory + "er-" + "a" * 64 + ".json"
        self.assertEqual(scope.classify([path]), "legal")
        self.assertEqual(scope.classify_ci([path, "backend/src/index.ts"]), "full")
        self.assertEqual(scope.classify_ci([path, "scripts/legalfactory/repair_publication.py"]), "legal-tooling")
        for invalid in ("er-bad.json", "er-" + "a" * 63 + ".json", "repair.schema.json", "nested/er-" + "a" * 64 + ".json"):
            self.assertEqual(scope.classify_ci([directory + invalid]), "full", invalid)

    def test_lr7_assessment_records(self):
        # PR 374 ran all six browser shards for digest-bound assessment data.
        assessment = "docs/legal-knowledge/review/assessments/qa-" + "a" * 64 + ".json"
        run = "docs/legal-knowledge/review/runs/lr7-c.jsonl"
        self.assertEqual(scope.classify([assessment, run]), "legal")
        self.assertEqual(scope.classify([assessment, "backend/src/index.ts"]), "full")
        self.assertEqual(scope.classify([assessment, "scripts/legal-factory.py"]), "full")
        for path in (
            "docs/legal-knowledge/review/assessments/assessment.schema.json",
            "docs/legal-knowledge/review/assessments/qa-invalid.json",
            "docs/legal-knowledge/review/assessments/qa-" + "a" * 63 + ".json",
        ):
            self.assertEqual(scope.classify([path]), "full")
        raw = b":100644 100644 abc def M\0" + assessment.encode() + b"\0"
        sha = "c" * 40
        env = {"GITHUB_REF": "refs/heads/legal-factory/publish/fr-x", "GITHUB_SHA": sha}
        with patch.object(scope, "git", side_effect=[sha.encode(), b"a" * 40, b"a" * 40, raw]):
            self.assertEqual(scope.dispatch_mode(env), "legal")
        event = {"pull_request": {"base": {"sha": "base"}, "head": {"sha": "head"}}}
        with patch.object(scope, "git", side_effect=[b"base head\n", raw]):
            self.assertEqual(scope.pr_mode(event), "legal")
        with patch.object(scope, "git", side_effect=[sha.encode(), b"", raw]):
            self.assertEqual(scope.push_mode({"before": "a" * 40, "after": sha}), "legal")

    def test_push_scope(self):
        base, head = "a" * 40, "b" * 40
        event = {"before": base, "after": head, "forced": False}
        for path, expected in (
            ("docs/example.md", "markdown"),
            ("docs/legal-knowledge/review/runs/lr5.jsonl", "legal"),
            ("backend/src/index.ts", "full"),
        ):
            raw = b":100644 100644 abc def M\0" + path.encode() + b"\0"
            with patch.object(scope, "git", side_effect=[head.encode() + b"\n", b"", raw]):
                self.assertEqual(scope.push_mode(event), expected)
        self.assertEqual(scope.push_mode(dict(event, forced=True)), "full")
        self.assertEqual(scope.push_mode(dict(event, before="0" * 40)), "full")
        with patch.object(scope, "git", return_value=b"unexpected\n"):
            self.assertEqual(scope.push_mode(event), "full")

    def test_legal_metadata(self):
        for path in ("docs/legal-sources.md", "docs/regulations-details.md",
                     "docs/legal-knowledge/generated/README.md"):
            self.assertEqual(scope.classify([path]), "legal")

    def test_legal_tooling_routes_only_proven_application_exclusions(self):
        for path in ("scripts/legalfactory/claims.py",
                     "scripts/legalfactory/remote.py",
                     "scripts/test-legal-lr7-d.py",
                     ".github/scripts/legal-acquisition-backlog.py",
                     "scripts/legal-sources.ts",
                     "legal-sources/eu-fgas-implementing-regulation-2024-2174.html",
                     "docs/legal-knowledge/generated/coverage.json",
                     "docs/legal-knowledge/generated/passages/act.jsonl"):
            self.assertEqual(scope.classify_ci([path, "docs/texts-to-download.md"]), "legal-tooling")
            self.assertEqual(scope.classify_ci([path, "frontend/src/app/app.ts"]), "full")
        for path in (".github/workflows/legal-source-acquisition.yml", ".github/scripts/ci-scope.py",
                     "scripts/e2e-server.ts", "scripts/legalfactory/policy.json",
                     "docs/legal-knowledge/generated/schema.json", "legal-sources/new.exe",
                     "package-lock.json"):
            self.assertEqual(scope.classify_ci([path]), "full")
        raw = b":100644 100644 abc def M\0scripts/legalfactory/claims.py\0"
        with patch.object(scope, "git", return_value=raw):
            self.assertEqual(scope.diff_mode("base"), "legal-tooling")
        self.assertEqual(scope.routing_diagnostic("legal-tooling", "pull_request", "head", "[]")["browserShardsSelected"], 0)

    def test_factory_request_workflow_edit_uses_legal_tooling_on_main_and_pr(self):
        path = b".github/workflows/legal-factory-requests.yml"
        raw = b":100644 100644 abc def M\0" + path + b"\0"
        with patch.object(scope, "git", return_value=raw):
            mode = scope.diff_mode("base")
            self.assertEqual(mode, "legal-tooling")
            self.assertFalse(scope.browser_required(mode, "push"))
            self.assertFalse(scope.browser_required(mode, "pull_request"))
        for raw in (b":000000 100644 000 def A\0" + path + b"\0",
                    b":100644 000000 abc 000 D\0" + path + b"\0",
                    b":100644 100755 abc def M\0" + path + b"\0"):
            with patch.object(scope, "git", return_value=raw):
                self.assertEqual(scope.diff_mode("base"), "full")
        self.assertEqual(scope.classify_ci([path.decode(), "frontend/src/app/app.ts"]), "full")
        self.assertEqual(scope.classify_ci([".github/workflows/ci.yml"]), "full")
        scope.ROUTING.clear()

    def test_queue_tooling_exact_paths_and_mixed_scope_fail_closed(self):
        for path in (".github/scripts/merge-queue-reviewed-import.py",
                     ".github/scripts/test-merge-queue-reviewed-import.py"):
            self.assertIn(path, scope.QUEUE_TOOLING_EXACT)
            self.assertFalse(scope.browser_relevant(path))
        for path in scope.QUEUE_TOOLING_EXACT:
            self.assertEqual(scope.classify_ci([path]), "queue-tooling", path)
            self.assertEqual(scope.classify_ci([path, "docs/example.md"]), "queue-tooling", path)
            for other in ("backend/src/index.ts", "frontend/src/app/app.ts", "package-lock.json",
                          ".github/workflows/ci.yml", ".github/workflows/merge-queue.yml",
                          ".github/scripts/ci-scope.py", ".github/scripts/merge-queue-unknown.py",
                          "scripts/legalfactory/quality.py", "docs/demo-guide.md",
                          "docs/legal-knowledge/review/runs/lr5.jsonl"):
                self.assertEqual(scope.classify_ci([path, other]), "full", (path, other))
        self.assertEqual(scope.classify_ci([".github/scripts/merge-queue-unknown.py"]), "full")
        self.assertEqual(scope.classify_ci([".github/workflows/merge-queue-metrics.yml"]), "full")
        self.assertEqual(scope.routing_diagnostic("queue-tooling", "push", "head", "[]")["browserShardsSelected"], 0)

    def test_queue_tooling_routes_pr_push_dispatch_and_combined_tree(self):
        base, head = "a" * 40, "b" * 40
        raw = (b":100644 100644 abc def M\0.github/scripts/merge-queue.py\0"
               b":100644 100644 abc def M\0.github/scripts/queue_performance.py\0"
               b":000000 100644 000 def A\0docs/example.md\0")
        event = {"pull_request": {"base": {"sha": base}, "head": {"sha": head}}}
        changed = []
        with patch.object(scope, "git", side_effect=[f"{base} {head}\n".encode(), raw]):
            self.assertEqual(scope.pr_mode(event, changed), "queue-tooling")
        self.assertEqual(changed, ["docs/example.md"])
        self.assertEqual(scope.format_manifest("queue-tooling", changed),
                         ("queue-tooling", '["docs/example.md"]'))
        with patch.object(scope, "git", side_effect=[head.encode(), b"", raw]):
            self.assertEqual(scope.push_mode({"before": base, "after": head}), "queue-tooling")
        env = {"GITHUB_REF": "refs/heads/merge-queue/group/test", "GITHUB_SHA": head}
        with patch.object(scope, "git", side_effect=[head.encode(), base.encode(), base.encode(), raw]):
            self.assertEqual(scope.dispatch_mode(env), "queue-tooling")
        self.assertEqual(scope.dispatch_mode(dict(env, CI_FULL="true")), "full")
        for diff in (b":100644 100755 abc def M\0.github/scripts/merge-queue.py\0",
                     b":000000 120000 000 def A\0.github/scripts/merge-queue.py\0"):
            with patch.object(scope, "git", return_value=diff):
                self.assertEqual(scope.diff_mode(base), "full")
        with patch.object(scope, "git", return_value=raw + b":100644 100644 abc def M\0scripts/legalfactory/quality.py\0"):
            self.assertEqual(scope.diff_mode(base), "full")
            self.assertEqual(scope.ROUTING["reason"], "MIXED_VALIDATION_SCOPES")

    def test_queue_tooling_aggregate_requires_reduced_job_and_rejects_missing_checks(self):
        # Exercise the actual required-check shell, not a duplicated policy.
        workflow = (Path(__file__).resolve().parents[1] / "workflows/ci.yml").read_text()
        block = workflow.split("- name: Require every selected job to succeed", 1)[1]
        script = "\n".join(line[10:] for line in block.split("        run: |\n", 1)[1].splitlines())
        env = dict(os.environ, SCOPE_RESULT="success", POLICY_RESULT="success", MODE="queue-tooling", BROWSER_REQUIRED="false",
                   REDUCED_LEGAL_RESULT="success", ADOPTED="", ADOPTED_RESULT="skipped",
                   **{k + "_RESULT": "skipped" for k in
                       ("STATIC", "BACKEND", "FRONTEND", "OPERATIONS", "BROWSER", "DEMO", "LEGAL_INDEX")})
        def run(**changes):
            return subprocess.run(["bash", "-c", script], env=dict(env, **changes),
                                  capture_output=True).returncode
        self.assertEqual(run(), 0)
        self.assertNotEqual(run(REDUCED_LEGAL_RESULT="skipped"), 0)
        self.assertNotEqual(run(SCOPE_RESULT="failure"), 0)
        # The history guard and policy tests are required in every scope, reduced ones included.
        for mode in ({}, {"MODE": "markdown", "REDUCED_LEGAL_RESULT": "skipped"}):
            self.assertEqual(run(**mode), 0)
            for result in ("failure", "cancelled", "skipped", ""):
                self.assertNotEqual(run(**mode, POLICY_RESULT=result), 0)
        self.assertNotEqual(run(BROWSER_RESULT="failure"), 0)
        self.assertNotEqual(run(MODE="unknown"), 0)
        full = {k + "_RESULT": "success" for k in
                ("STATIC", "BACKEND", "FRONTEND", "OPERATIONS", "DEMO", "LEGAL_INDEX")}
        full.update(MODE="full", REDUCED_LEGAL_RESULT="skipped")
        self.assertEqual(run(**full), 0)
        self.assertNotEqual(run(**full, POLICY_RESULT="failure"), 0)
        self.assertNotEqual(run(**full, BROWSER_REQUIRED="true"), 0)
        self.assertEqual(run(**full, BROWSER_REQUIRED="true", BROWSER_RESULT="success"), 0)
        self.assertNotEqual(run(**full, BROWSER_REQUIRED=""), 0)
        # A main push reusing the merge queue's verdict (ci-adopt.py) skips the reusable jobs, never
        # Angular unit tests or the legal index, and needs its marker job.
        adopted = dict(full, ADOPTED="true", ADOPTED_RESULT="success",
                       **{k + "_RESULT": "skipped" for k in ("STATIC", "BACKEND", "OPERATIONS", "DEMO")})
        self.assertEqual(run(**adopted), 0)
        self.assertEqual(run(**dict(adopted, BROWSER_REQUIRED="true")), 0)
        self.assertNotEqual(run(**dict(adopted, ADOPTED_RESULT="skipped")), 0)
        self.assertNotEqual(run(**dict(adopted, ADOPTED_RESULT="failure")), 0)
        self.assertNotEqual(run(**dict(adopted, FRONTEND_RESULT="skipped")), 0)
        self.assertNotEqual(run(**dict(adopted, LEGAL_INDEX_RESULT="skipped")), 0)
        self.assertNotEqual(run(**dict(adopted, STATIC_RESULT="success")), 0)
        self.assertNotEqual(run(**dict(full, ADOPTED_RESULT="success")), 0)
        self.assertNotEqual(run(**dict(adopted, MODE="legal")), 0)
        self.assertNotEqual(run(**dict(adopted, ADOPTED="yes")), 0)
        self.assertNotEqual(run(**dict(adopted, POLICY_RESULT="skipped")), 0)
        tooling = dict(full, MODE="legal-tooling", ADOPTED="true", ADOPTED_RESULT="success",
                       **{k + "_RESULT": "skipped" for k in ("STATIC", "BACKEND", "FRONTEND", "OPERATIONS", "DEMO")})
        self.assertEqual(run(**tooling), 0)

    def test_lr7_contract_routing_is_not_application_or_content_only(self):
        # Actual full-CI fallback on PR #536; #535 changed the temporal contract.
        for name in ("quality-assessment", "temporal-attestation", "review-result"):
            path = f"docs/legal-knowledge/review/{name}.schema.json"
            self.assertEqual(scope.classify([path]), "full")
            self.assertEqual(scope.classify_ci([path, "scripts/legalfactory/quality.py",
                                                "scripts/test-legal-lr7-d.py"]), "legal-tooling")
            self.assertEqual(scope.classify_ci([path, "backend/src/index.ts"]), "full")
            self.assertEqual(scope.classify_ci([path, ".github/workflows/ci.yml"]), "full")
            raw = b":100644 100644 abc def M\0" + path.encode() + b"\0"
            with patch.object(scope, "git", return_value=raw):
                self.assertEqual(scope.diff_mode("base"), "legal-tooling")
        self.assertEqual(scope.classify_ci(["docs/legal-knowledge/review/unknown.schema.json"]), "full")

    def test_full_fallback(self):
        for path in (".github/workflows/ci.yml", "scripts/legal-review.py",
                     "frontend/src/app/app.ts", "frontend/README.md",
                     "docs/demo-guide.md", "docs/demo-guide/worker.md", "package.json",
                     "docs/legal-knowledge/propositions/arbitrary.json",
                     "legal-sources/test.md", "docs/foo\nbar.md"):
            self.assertEqual(scope.classify(["README.md", path]), "full")
        self.assertEqual(scope.classify([]), "full")

    def test_routing_diagnostic_names_full_paths_and_tested_base(self):
        scope.ROUTING.clear()
        raw = (b":100644 100644 abc def M\0docs/example.md\0"
               b":100644 100644 abc def M\0frontend/app.ts\0")
        with patch.object(scope, "git", return_value=raw):
            self.assertEqual(scope.diff_mode("base"), "full")
        data = scope.routing_diagnostic("full", "pull_request", "head", "[]")
        self.assertEqual(data["reason"], "FULL_PATHS")
        self.assertEqual(data["fullPaths"], ["frontend/app.ts"])
        self.assertEqual(data["changedCount"], 2)
        self.assertEqual(data["browserShardsSelected"], 6)
        self.assertEqual(data["comparisonBase"], "base")
        scope.ROUTING.clear()

    def test_browser_selection_is_independent_and_fails_closed(self):
        for path, expected in (
                ("scripts/doc-sections.mjs", False),
                ("frontend/src/app/app.ts", True),
                ("package-lock.json", True),
                (".github/workflows/ci.yml", True),
                ("scripts/unknown.mjs", False),
                ("docs/demo-guide.md", False),
                ("backend/src/index.ts", False),
                (".github/scripts/recover-publication-prs.py", False),
                (".github/scripts/ci-scope.py", False),
                ("frontend/src/app/app.html", True),
                ("frontend/src/app/app.scss", True),
                ("frontend/angular.json", True),
                ("frontend/public/icon.svg", True),
                ("public/index.html", True),
                ("tests/e2e/overview.spec.ts", True),
                ("playwright.config.ts", True),
                ("backend/test/e2e-front/index.ts", True)):
            with self.subTest(path=path):
                scope.ROUTING.clear()
                raw = b":100644 100644 abc def M\0" + path.encode() + b"\0"
                with patch.object(scope, "git", return_value=raw):
                    mode = scope.diff_mode("base")
                self.assertEqual(mode, "full")
                self.assertEqual(scope.browser_required(mode, "pull_request"), expected)
                self.assertEqual(scope.browser_required(mode, "workflow_dispatch"), expected)
                self.assertEqual(scope.browser_required(mode, "push"), expected)
        scope.ROUTING.clear()
        scope.route_reason("EXPLICIT_FULL", browserRelevant=False)
        self.assertTrue(scope.browser_required("full", "workflow_dispatch"))
        scope.route_reason("MALFORMED_DIFF")
        self.assertTrue(scope.browser_required("full", "pull_request"))
        scope.ROUTING.clear()

    def test_browser_selection_on_combined_queue_and_main_trees(self):
        scope.ROUTING.clear()
        base, head = "a" * 40, "b" * 40
        raw = (b":100644 100644 abc def M\0scripts/legalfactory/remote.py\0"
               b":100644 100644 abc def M\0.github/scripts/recover-publication-prs.py\0"
               b":100644 100644 abc def M\0backend/src/index.ts\0")
        env = {"GITHUB_REF": "refs/heads/merge-queue/group/test", "GITHUB_SHA": head}
        for delta, expected in ((raw, False), (raw + b":100644 100644 abc def M\0frontend/src/app/app.html\0", True)):
            with patch.object(scope, "git", side_effect=[head.encode(), base.encode(), base.encode(), delta]):
                mode = scope.dispatch_mode(env)
            self.assertEqual(mode, "full")
            self.assertEqual(scope.browser_required(mode, "workflow_dispatch"), expected)
            with patch.object(scope, "git", side_effect=[head.encode(), b"", delta]):
                mode = scope.push_mode({"before": base, "after": head})
            self.assertEqual(scope.browser_required(mode, "push"), expected)
        self.assertFalse(scope.browser_relevant("legal-sources/legislation.html"))
        scope.ROUTING.clear()

    def test_regular_executable_modes_keep_general_ci_without_unrelated_browser_shards(self):
        path = b".github/scripts/run-parallel.sh\0"
        with patch.object(scope, "git", return_value=b":100755 100755 abc def M\0" + path):
            self.assertEqual(scope.diff_mode("base"), "full")
            self.assertEqual(scope.ROUTING["reason"], "FULL_PATHS")
            self.assertFalse(scope.browser_required("full", "pull_request"))
            self.assertFalse(scope.browser_required("full", "workflow_dispatch"))
            self.assertFalse(scope.browser_required("full", "push"))
        for raw in (b":100644 100755 abc def M\0" + path,
                    b":100755 100644 abc def M\0" + path,
                    b":000000 100755 000 def A\0" + path,
                    b":100755 000000 abc 000 D\0" + path,
                    b":100755 100755 abc def M\0.github/scripts/unknown.sh\0",
                    b":100644 100755 abc def M\0.github/scripts/test-recover-publication-prs.py\0",
                    b":100755 100644 abc def M\0scripts/legal-factory-remote.py\0"):
            with patch.object(scope, "git", return_value=raw):
                self.assertEqual(scope.diff_mode("base"), "full")
                self.assertEqual(scope.ROUTING["reason"], "REGULAR_FILE_MODE_CHANGE")
                for event in ("pull_request", "workflow_dispatch", "push"):
                    self.assertFalse(scope.browser_required("full", event))
            # The mode fallback must not stop scanning before a later UI path.
            with patch.object(scope, "git", return_value=raw + b":100644 100644 abc def M\0frontend/src/app/app.html\0"):
                self.assertEqual(scope.diff_mode("base"), "full")
                self.assertTrue(scope.browser_required("full", "push"))
        for raw in (b":000000 120000 000 def A\0.github/scripts/link.py\0",
                    b":000000 160000 000 def A\0scripts/submodule\0",
                    b":100644 000000 abc 000 M\0scripts/invalid.py\0"):
            with patch.object(scope, "git", return_value=raw):
                self.assertEqual(scope.diff_mode("base"), "full")
                self.assertTrue(scope.browser_required("full", "push"))
        scope.ROUTING.clear()

    def test_raw_diff(self):
        event = {"pull_request": {"base": {"sha": "base"}, "head": {"sha": "head"}}}
        for raw, expected in (
            (b":100644 100644 abc def M\0docs/example.md\0", "markdown"),
            (b":100644 000000 abc 000 D\0frontend/app.ts\0"
             b":000000 100644 000 def A\0docs/example.md\0", "full"),
            (b":000000 120000 000 def A\0docs/example.md\0", "full"),
            (b":100644 100755 abc def M\0README.md\0", "full"),
        ):
            with patch.object(scope, "git", side_effect=[b"base head\n", raw]):
                self.assertEqual(scope.pr_mode(event), expected)
        with patch.object(scope, "git", return_value=b"unexpected head\n"):
            self.assertEqual(scope.pr_mode(event), "full")



    def test_pr_base_advanced_on_main(self):
        # PR #428: the event was 18 main commits behind the checked-out synthetic merge.
        base, actual, head = "a" * 40, "b" * 40, "c" * 40
        event = {"pull_request": {"base": {"sha": base, "ref": "main"}, "head": {"sha": head}}}
        parents = f"{actual} {head}\n".encode()
        raw = b":100644 100644 abc def M\0docs/texts-to-download.md\0"
        with patch.object(scope, "git", side_effect=[parents, b"", b"", raw]) as git:
            self.assertEqual(scope.pr_mode(event), "markdown")
        self.assertEqual(git.call_args_list[1].args, ("merge-base", "--is-ancestor", base, actual))
        self.assertEqual(git.call_args_list[2].args, ("merge-base", "--is-ancestor", actual, "origin/main"))
        self.assertEqual(git.call_args_list[3].args, ("diff", "--raw", "-z", "--no-renames", actual, "HEAD"))
        for effects in ([parents, subprocess.CalledProcessError(1, "git")],
                        [parents, b"", subprocess.CalledProcessError(1, "git")],
                        [f"{actual} {'d' * 40}\n".encode()]):
            with patch.object(scope, "git", side_effect=effects):
                self.assertEqual(scope.pr_mode(event), "full")
        with patch.object(scope, "git", side_effect=[parents]):
            self.assertEqual(scope.pr_mode({"pull_request": {
                "base": {"sha": base, "ref": "other"}, "head": {"sha": head}
            }}), "full")

    def test_publication_268_is_legal(self):
        # Regression: PR 268 (legal-factory/publish/fr-8c4513bb-...) changed only these files, yet its dispatched
        # CI run 49164526632 ran the full application suite and failed installing Chromium.
        self.assertEqual(scope.classify([
            "docs/legal-knowledge/propositions/lk-9d3139a2-6af2-41df-b9e0-57b037c4f972.json",
            "docs/legal-knowledge/propositions/lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b.json",
            "docs/legal-knowledge/propositions/lk-f8309631-9650-4389-a7f3-c58ea029d981.json",
            "docs/legal-knowledge/review/results/lp-e2de6d1ef3f3f45c608f9caa-IMPROVEMENT-chatgpt-p1-011-20261212.json",
        ]), "legal")

    def test_dispatch_fails_closed(self):
        sha = "c" * 40
        env = {"GITHUB_REF": "refs/heads/legal-factory/publish/fr-x", "GITHUB_SHA": sha}
        for changed in ({"GITHUB_REF": "refs/heads/main"}, {"GITHUB_REF": "refs/tags/v1"},
                        {"CI_FULL": "true"}, {"GITHUB_SHA": "not-a-sha"}):
            with patch.object(scope, "git", side_effect=AssertionError("git must not run")):
                self.assertEqual(scope.dispatch_mode(dict(env, **changed)), "full")
        # The checked-out head is not the dispatched commit.
        with patch.object(scope, "git", return_value=b"d" * 40 + b"\n"):
            self.assertEqual(scope.dispatch_mode(env), "full")
        raw = b":100644 100644 abc def M\0docs/legal-knowledge/review/runs/lr5.jsonl\0"
        with patch.object(scope, "git", side_effect=[sha.encode(), b"m" * 40, b"b" * 40 + b"\n", raw]) as git:
            self.assertEqual(scope.dispatch_mode(env), "legal")
        self.assertEqual(git.call_args_list[-1].args, ("diff", "--raw", "-z", "--no-renames", "b" * 40, "HEAD"))


class DispatchAgainstRealGit(unittest.TestCase):
    """A dispatched run on a publication branch is compared with its merge base with origin/main."""

    def git(self, *args):
        return subprocess.check_output(["git", *args], cwd=self.dir.name, text=True).strip()

    def commit(self, path, text):
        file = Path(self.dir.name, path)
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(text, encoding="utf-8")
        self.git("add", path)
        self.git("commit", "-q", "-m", path)
        return self.git("rev-parse", "HEAD")

    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.git("init", "-q", "-b", "main")
        self.git("config", "user.email", "ci@example.invalid")
        self.git("config", "user.name", "CI")
        self.commit("frontend/app.ts", "one")
        self.cwd = os.getcwd()
        os.chdir(self.dir.name)

    def tearDown(self):
        os.chdir(self.cwd)
        self.dir.cleanup()

    def dispatch(self, branch="legal-factory/publish/fr-x"):
        return scope.dispatch_mode({"GITHUB_REF": f"refs/heads/{branch}", "GITHUB_SHA": self.git("rev-parse", "HEAD")})

    def test_publication_behind_main_classifies_its_own_changes(self):
        self.git("checkout", "-q", "-b", "legal-factory/publish/fr-x")
        self.commit("docs/legal-knowledge/review/runs/lr5.jsonl", "{}\n")
        self.git("checkout", "-q", "main")
        # Main moved on with application code after the branch was cut: that change is main's, not the branch's.
        self.commit("frontend/app.ts", "two")
        self.git("update-ref", "refs/remotes/origin/main", "main")
        self.git("checkout", "-q", "legal-factory/publish/fr-x")
        self.assertEqual(self.dispatch(), "legal")
        self.commit("backend/src/index.ts", "x")
        self.assertEqual(self.dispatch(), "full")

    def test_missing_main_fails(self):
        self.git("checkout", "-q", "-b", "feature")
        self.commit("docs/example.md", "x")
        with self.assertRaises(subprocess.SubprocessError):
            self.dispatch("feature")


class GuardBaseTests(unittest.TestCase):
    """Run the guard step's own script in a real repository, with a stand-in guard that prints its base."""

    def test_pull_request_guard_compares_with_the_main_commit_inside_the_tested_merge(self):
        workflow = (Path(__file__).resolve().parents[1] / "workflows/ci.yml").read_text()
        step = workflow.split("- name: Guard proposition revisions and append-only review history\n", 1)[1]
        body = step.split("        run: |\n", 1)[1].split("\n      - name:", 1)[0]
        script = "\n".join(line[10:] for line in body.split("\n"))
        with tempfile.TemporaryDirectory() as directory:
            env = {**os.environ, "GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_SYSTEM": os.devnull}
            for role in ("AUTHOR", "COMMITTER"):
                env |= {f"GIT_{role}_NAME": "Test", f"GIT_{role}_EMAIL": "test@example.invalid"}

            def git(*args):
                return subprocess.run(["git", *args], cwd=directory, env=env, check=True,
                                      capture_output=True, text=True).stdout.strip()

            def guard_base(event_base, pr_head):
                return subprocess.run(["bash", "-e", "-c", script], cwd=directory, check=True, capture_output=True,
                                      text=True, env={**env, "BASE_SHA": event_base, "PR_HEAD_SHA": pr_head}
                                      ).stdout.strip()

            git("init", "-q", "-b", "main")
            (Path(directory) / "scripts").mkdir()
            (Path(directory) / "scripts/legal-factory.py").write_text("import sys; print(sys.argv[-1])\n")
            git("add", ".")
            git("commit", "-qm", "old main")
            old_main = git("rev-parse", "HEAD")
            git("commit", "-q", "--allow-empty", "-m", "current main")
            main = git("rev-parse", "HEAD")
            git("update-ref", "refs/remotes/origin/main", main)
            git("checkout", "-q", "-b", "pr", old_main)
            git("commit", "-q", "--allow-empty", "-m", "PR")
            head = git("rev-parse", "HEAD")
            git("checkout", "-q", "--detach", main)
            git("merge", "-q", "--no-ff", "-m", "tested merge", "pr")
            self.assertEqual(guard_base(old_main, head), main)
            # Anything that is not that merge, and every push, keeps the event's base.
            self.assertEqual(guard_base(old_main, main), old_main)
            self.assertEqual(guard_base(old_main, ""), old_main)
            git("update-ref", "refs/remotes/origin/main", old_main)
            self.assertEqual(guard_base(old_main, head), old_main)


class FormatterTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        self.head = "a" * 40
        self.path = "docs/legal-knowledge/review/lr7-c-acceptance-2026-12-16.json"
        file = self.root / self.path
        file.parent.mkdir(parents=True)
        file.write_text("{}")
        self.package = {"devDependencies": {"prettier": "3.10.1"}}
        self.entry = {"version": "3.10.1", "resolved": "https://registry.npmjs.org/prettier/-/prettier-3.10.1.tgz",
                      "integrity": "sha512-test", "bin": {"prettier": "bin/prettier.cjs"}}
        self.lock = {"lockfileVersion": 3, "packages": {"": self.package, "node_modules/prettier": self.entry}}
        (self.root / "package.json").write_text(json.dumps(self.package))
        (self.root / "package-lock.json").write_text(json.dumps(self.lock))

    def test_only_one_changed_file_and_locked_install(self):
        calls = []
        def command(args, **kwargs):
            calls.append(args)
            self.assertTrue(kwargs["check"])
            self.assertEqual(kwargs["cwd"], self.root)
            if args[0] == "git":
                return subprocess.CompletedProcess(args, 0, stdout=self.head + "\n")
            if args[0] == "python3":
                target = Path(args[args.index("--prefix") + 1])
                lock = json.loads((target / "package-lock.json").read_text())
                self.assertEqual(set(lock["packages"]), {"", "node_modules/prettier"})
                self.assertEqual(lock["packages"]["node_modules/prettier"], self.entry)
                self.assertIn("--ignore-scripts", args)
            return subprocess.CompletedProcess(args, 0)
        formatter.run(self.root, json.dumps([self.path]), self.head, command)
        self.assertEqual(len(calls), 3)
        self.assertEqual(calls[-1][2:], ["--check", "--ignore-unknown", "--", "./" + self.path])
        self.assertNotIn(".", calls[-1])

    def test_no_files_does_not_install_and_invalid_head_fails(self):
        with patch.object(subprocess, "run") as command:
            command.return_value.stdout = self.head + "\n"
            formatter.run(self.root, "[]", self.head, command)
            self.assertEqual(command.call_count, 1)
            with self.assertRaises(ValueError):
                formatter.run(self.root, "[]", "b" * 40, command)

    def test_large_legal_manifest_runs_full_format_on_verified_head(self):
        with patch.object(subprocess, "run") as command:
            command.return_value.stdout = self.head + "\n"
            formatter.run(self.root, "ALL", self.head, command)
            self.assertEqual(command.call_args_list[-1].args[0], ["npm", "run", "format:check"])
            self.assertEqual(command.call_count, 3)
            with self.assertRaises(ValueError):
                formatter.run(self.root, "ALL", "b" * 40, command)

    def test_invalid_paths_fail(self):
        for manifest in ('null', '["../outside.json"]', '["missing.json"]',
                         json.dumps([self.path, self.path])):
            with self.assertRaises(ValueError):
                formatter.paths_from_manifest(manifest, self.root)

    def test_unsupported_lock_runs_full_check(self):
        self.entry["dependencies"] = {"other": "1.0.0"}
        (self.root / "package-lock.json").write_text(json.dumps(self.lock))
        with patch.object(subprocess, "run") as command:
            command.return_value.stdout = self.head + "\n"
            formatter.run(self.root, json.dumps([self.path]), self.head, command)
            self.assertEqual(command.call_args_list[-1].args[0], ["npm", "run", "format:check"])

    def test_format_failure_propagates(self):
        def command(args, **kwargs):
            if args[0] == "git":
                return subprocess.CompletedProcess(args, 0, stdout=self.head + "\n")
            if args[0] == "node":
                raise subprocess.CalledProcessError(1, args)
            return subprocess.CompletedProcess(args, 0)
        with self.assertRaises(subprocess.CalledProcessError):
            formatter.run(self.root, json.dumps([self.path]), self.head, command)

    def test_format_failure_prints_the_correction_and_still_fails(self):
        original = (self.root / self.path).read_text(encoding="utf-8")
        def command(args, **kwargs):
            if args[0] == "git":
                return subprocess.CompletedProcess(args, 0, stdout=self.head + "\n")
            if "--check" in args:
                raise subprocess.CalledProcessError(1, args)
            if "--list-different" in args:
                return subprocess.CompletedProcess(args, 1, stdout=self.path + "\n")
            if args[0] == "node":
                return subprocess.CompletedProcess(args, 0, stdout="corrected\n")
            return subprocess.CompletedProcess(args, 0)
        with patch("builtins.print") as printed, self.assertRaises(subprocess.CalledProcessError):
            formatter.run(self.root, json.dumps([self.path]), self.head, command)
        output = "\n".join(str(call.args[0]) for call in printed.call_args_list)
        self.assertIn(f"+++ b/{self.path}", output)
        self.assertIn("+corrected", output)
        self.assertEqual((self.root / self.path).read_text(encoding="utf-8"), original)

    def test_full_check_keeps_its_exit_code_and_explains_only_reported_files(self):
        def command(args, **kwargs):
            if args[0] == "npm":
                return subprocess.CompletedProcess(args, code, stdout=(
                    f"\x1b[33m[warn]\x1b[39m {self.path}\n[warn] Code style issues found in the above file.\n"))
            return subprocess.CompletedProcess(args, 0, stdout="corrected\n")
        for code in (0, 1, 2):
            with patch("builtins.print") as printed:
                self.assertEqual(formatter.diff.check(["npm"], ["node"], self.root, command), code)
            output = "\n".join(str(call.args[0]) for call in printed.call_args_list)
            self.assertEqual("+corrected" in output, code != 0)
        self.assertEqual(formatter.diff.failing_paths("[warn] Code style issues found.", self.root), [])


if __name__ == "__main__":
    unittest.main()

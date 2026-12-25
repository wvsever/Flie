#!/usr/bin/env python3
"""Synthetic-fixture tests of the legal review factory tooling (queue, claims, results, metrics). No corpus reads."""
import copy
import datetime
import hashlib
import json
import pathlib
import sys
import tempfile
import threading
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from legalfactory import claims, metrics, protocol, queue, record, results  # noqa: E402

REG0 = "REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"  # P0
REG1 = "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"  # P1
REG2 = "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"  # P2
COMMIT = "a" * 40


class _AllOk(dict):
    """Verdicts for every id: used where a test is not about validation."""

    def get(self, key, default=None):
        return True


OK = _AllOk()


def pid(n):
    return f"lk-{n:08x}-0000-4000-8000-000000000000"


def digest_of(proposition):
    return hashlib.sha256(json.dumps(proposition, sort_keys=True).encode()).hexdigest()


def prop(n, reg=REG0, source="src-a", edges=(), lifecycle=None, source_hash="h" * 64):
    p = {"id": pid(n), "regulatoryIds": [reg], "kind": "obligation", "claim": f"claim {n}",
         "evidence": [{"id": "e1", "sourceId": source, "sourceSha256": source_hash, "passageId": "p-" + "0" * 24}],
         "relationships": [{"type": t, "target": pid(m), "evidenceIds": ["e1"], "note": "n"} for t, m in edges]}
    if lifecycle:
        p["lifecycle"] = lifecycle
    return p


def corpus(root, props, sources=None, result_list=()):
    root = pathlib.Path(root)
    (root / queue.PROP_DIR).mkdir(parents=True)
    for p in props:
        (root / queue.PROP_DIR / f"{p['id']}.json").write_text(json.dumps(p))
    (root / queue.SOURCES).parent.mkdir(parents=True, exist_ok=True)
    rows = sources if sources is not None else [{"id": "src-a", "sha256": "h" * 64, "authority": "LEGISLATION"}]
    (root / queue.SOURCES).write_text("".join(json.dumps(r) + "\n" for r in rows))
    (root / queue.RESULTS).mkdir(parents=True, exist_ok=True)
    for r in result_list:
        name = results.RESULT_NAME.format(package=r["packageId"], phase=r["phase"], session=r["actor"]["sessionId"])
        (root / queue.RESULTS / name).write_text(json.dumps(r))


def validated(root, **kw):
    """A snapshot in which every record has passed the graph and evidence checks (never implied by omission)."""
    snapshot = queue.snapshot(root, **kw)
    ok = {i: True for i in snapshot["raw"]}
    return queue.revalidate(snapshot, ok, ok)


def snap(root, props, **kw):
    corpus(root, props, **{k: v for k, v in kw.items() if k in ("sources", "result_list")})
    return validated(root, digest_fn=digest_of)


def package_for(n):
    return "lp-" + hashlib.sha256(str(n).encode()).hexdigest()[:24]


def result(package, phase, family, session, items, blocked=(), effort=None):
    role = "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER"
    ids = [i["propositionId"] for i in items] + [b["propositionId"] for b in blocked]
    r = {"schemaVersion": protocol.RESULT_VERSION, "protocolVersion": protocol.PROTOCOL_VERSION,
         "packageId": package, "phase": phase, "actor": {"role": role, "family": family, "sessionId": session},
         "baseCommit": COMMIT, "startedAt": "2026-12-10T10:00:00Z", "completedAt": "2026-12-10T11:00:00Z",
         "assigned": ids, "items": list(items), "blocked": list(blocked), "checks": []}
    if effort:
        r["effort"] = effort
    return r


def item(n, digest, disposition="PASS", findings=(), outcome="YIELDED_CLAIMS"):
    return {"propositionId": pid(n), "inputSha256": digest, "digestVersion": protocol.DIGEST_VERSION,
            "disposition": disposition, "findings": list(findings),
            "passages": [{"passageId": "p-" + "1" * 24, "outcome": outcome}]}


class Clock:
    def __init__(self):
        self.t = datetime.datetime(2026, 12, 10, 12, 0, tzinfo=datetime.timezone.utc)

    def __call__(self):
        return self.t

    def advance(self, seconds):
        self.t += datetime.timedelta(seconds=seconds)


class QueueTests(unittest.TestCase):
    def build(self, props, **kw):
        with tempfile.TemporaryDirectory() as d:
            s = snap(d, props, **{k: v for k, v in kw.items() if k in ("sources", "result_list")})
            return queue.build_queue(s, **{k: v for k, v in kw.items() if k in ("scope", "size", "max_size")}), s

    def test_deterministic_and_order_independent(self):
        props = [prop(n, source=f"s{n % 3}") for n in range(1, 31)]
        a, _ = self.build(props, size=7)
        b, _ = self.build(list(reversed(props)), size=7)
        self.assertEqual(queue.dump(a), queue.dump(b))
        self.assertTrue(all(p["packageId"].startswith("lp-") and len(p["packageId"]) == 27 for p in a["packages"]))

    def test_package_id_matches_the_pilot_form(self):
        from legalfactory import pilot
        q, _ = self.build([prop(1), prop(2)])
        p = q["packages"][0]
        members = [(m["id"], m["digest"]) for m in p["members"]]
        self.assertEqual(p["packageId"], pilot.package_id(q["scope"], members, q["protocolVersion"]))

    def test_unrelated_change_keeps_other_packages(self):
        props = [prop(n) for n in range(1, 41)]
        a, _ = self.build(props, size=10)
        changed = copy.deepcopy(props)
        changed[0]["claim"] = "different"
        b, _ = self.build(changed, size=10)
        ids_a = [p["packageId"] for p in a["packages"]]
        ids_b = [p["packageId"] for p in b["packages"]]
        self.assertEqual(len(ids_a), len(ids_b))
        self.assertEqual(sum(x != y for x, y in zip(ids_a, ids_b)), 1)
        self.assertEqual([p["workId"] for p in a["packages"]], [p["workId"] for p in b["packages"]])

    def test_size_bounds_and_dependency_grouping(self):
        chain = [prop(n, edges=[("DEPENDS_ON", n + 1)] if n < 8 else []) for n in range(1, 9)]
        others = [prop(n) for n in range(20, 45)]
        q, _ = self.build(chain + others, size=5, max_size=10)
        by_member = {m["id"]: p for p in q["packages"] for m in p["members"]}
        self.assertEqual(len({by_member[pid(n)]["packageId"] for n in range(1, 9)}), 1)  # kept together above target
        self.assertTrue(by_member[pid(1)]["reasons"])
        self.assertTrue(all(p["size"] <= 10 for p in q["packages"]))
        self.assertEqual(sum(p["size"] for p in q["packages"]), 33)

    def test_oversize_group_is_split_with_listed_dependencies(self):
        chain = [prop(n, edges=[("DEPENDS_ON", n + 1)] if n < 12 else []) for n in range(1, 13)]
        q, _ = self.build(chain, size=4, max_size=6)
        self.assertEqual([p["size"] for p in q["packages"]], [4, 4, 4])
        cross = [d for p in q["packages"] for d in p["dependencies"]]
        self.assertEqual(len(cross), 2)
        self.assertTrue(all(d["package"] for d in cross))

    def test_priority_order_with_stale_p0_first(self):
        p0a, p0b, p1, p2 = prop(1), prop(2), prop(3, REG1), prop(4, REG2)
        p0a_old = copy.deepcopy(p0a)  # reviewed at an older digest
        old = digest_of(p0a_old)
        p0a["claim"] = "changed"
        res = result(package_for(1), "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, old)])
        q, _ = self.build([p2, p1, p0b, p0a], result_list=[res], size=1, max_size=1)
        order = [p["members"][0]["id"] for p in q["packages"]]
        self.assertEqual(order, [pid(1), pid(2), pid(3), pid(4)])
        self.assertEqual([p["rank"] for p in q["packages"]], [0, 1, 3, 4])

    def test_excludes_ready_and_inactive(self):
        gone = prop(1, lifecycle={"state": "SUPERSEDED", "reason": "x", "successorIds": [pid(2)]})
        with tempfile.TemporaryDirectory() as d:
            props = [gone, prop(2, REG1), prop(3, REG1)]
            s = snap(d, props)
            d2 = {p["id"]: p["digest"] for p in s["records"].values()}
            ready = [result(package_for(2), "INITIAL_REVIEW", "Fable", "fable-session-1", [item(3, d2[pid(3)])])]
            for r in ready:
                name = results.RESULT_NAME.format(package=r["packageId"], phase=r["phase"], session="fable-session-1")
                (pathlib.Path(d) / queue.RESULTS / name).write_text(json.dumps(r))
            s = validated(d, digest_fn=digest_of)
            q = queue.build_queue(s)
            queued = {m["id"] for p in q["packages"] for m in p["members"]}
            self.assertEqual(queued, {pid(2)})

    def test_check_reproduces_and_detects_change(self):
        with tempfile.TemporaryDirectory() as d:
            s = snap(d, [prop(n) for n in range(1, 6)])
            raw = queue.dump(queue.build_queue(s, size=2))
            self.assertTrue(queue.check(s, raw)[0])
            self.assertFalse(queue.check(s, raw.replace(b'"size": 2', b'"size": 3'))[0])

    def test_source_change_gives_new_package_same_work(self):
        a, _ = self.build([prop(1, REG1), prop(2, REG1)])
        b, sb = self.build([prop(1, REG1, source_hash="z" * 64), prop(2, REG1)])
        self.assertEqual(sb["records"][pid(1)]["sourceDrift"], ["src-a"])
        self.assertNotEqual(a["packages"][0]["packageId"], b["packages"][0]["packageId"])
        self.assertEqual(a["packages"][0]["workId"], b["packages"][0]["workId"])

    def test_scope_selects(self):
        q, _ = self.build([prop(1), prop(2, REG1)], scope="P1")
        self.assertEqual([m["id"] for p in q["packages"] for m in p["members"]], [pid(2)])


class ClaimTests(unittest.TestCase):
    def test_file_ledger_sync_failure_distinguishes_pre_and_post_replace(self):
        import errno
        import os
        import stat
        from unittest import mock

        with tempfile.TemporaryDirectory() as temp:
            path = pathlib.Path(temp) / "claims.json"
            backend = claims.FileBackend(path)

            def apply(data):
                data["revision"] += 1
                return True, None

            self.assertEqual(backend.transaction(apply, "baseline"), 1)
            real_sync = os.fsync

            def fail_file(fd):
                if not stat.S_ISDIR(os.fstat(fd).st_mode):
                    raise OSError(errno.EIO, "synthetic file sync failure")
                return real_sync(fd)

            with mock.patch.object(claims.os, "fsync", side_effect=fail_file):
                with self.assertRaisesRegex(claims.LedgerError, "before replacement"):
                    backend.transaction(apply, "interrupted file write")
            self.assertEqual(backend.read()["revision"], 1)
            self.assertEqual(list(path.parent.glob("claims.json.*.tmp")), [])

            def fail_directory(fd):
                if stat.S_ISDIR(os.fstat(fd).st_mode):
                    raise OSError(errno.EIO, "synthetic directory sync failure")
                return real_sync(fd)

            with mock.patch.object(claims.os, "fsync", side_effect=fail_directory):
                with self.assertRaisesRegex(claims.LedgerError, "reread before retry"):
                    backend.transaction(apply, "ambiguous directory write")
            # Visible replacement must not be rolled back, even though its
            # crash durability is unknown. A fresh reader reconciles revision.
            recovered = claims.FileBackend(path)
            self.assertEqual(recovered.read()["revision"], 2)
            self.assertEqual(recovered.transaction(apply, "reconciled write"), 3)
            self.assertEqual(recovered.read()["revision"], 3)

    def test_file_ledger_noop_expiry_retry_requires_directory_sync(self):
        import errno
        import os
        import stat
        from unittest import mock

        root = pathlib.Path(self.dir.name)
        path = root / "new" / "nested" / "claims.json"
        ledger = claims.Ledger(path, self.clock)
        self.assertEqual(ledger.claim(self.pkg, "reviewer-1", "REVIEWER", 60), 1)
        fence = ledger.last_fence
        self.clock.advance(61)
        real_sync = os.fsync

        # Fail at a newly created ancestor, after syncing the ledger directory.
        failed_dir = path.parent.parent.stat()

        def fail_ancestor(fd):
            info = os.fstat(fd)
            if (info.st_dev, info.st_ino) == (failed_dir.st_dev, failed_dir.st_ino):
                raise OSError(errno.EIO, "synthetic ancestor sync failure")
            return real_sync(fd)

        with mock.patch.object(claims.os, "fsync", side_effect=fail_ancestor):
            with self.assertRaisesRegex(claims.LedgerError, "reread before retry"):
                ledger.expire_stale()
            visible_bytes = path.read_bytes()
            visible = ledger.load()
            self.assertEqual(visible["revision"], 2)
            self.assertEqual(visible["claims"][0]["state"], "QUEUED")
            self.assertEqual(visible["claims"][0]["fence"], fence)
            # A fresh process has no in-memory indication of the earlier
            # failure. Repeated no-op retries must still fail closed.
            for _ in range(2):
                recovered = claims.Ledger(path, self.clock)
                with mock.patch.object(claims.os, "replace", wraps=os.replace) as replace:
                    with self.assertRaisesRegex(claims.LedgerError, "reread before retry"):
                        recovered.expire_stale()
                    replace.assert_not_called()
                self.assertEqual(path.read_bytes(), visible_bytes)
                self.assertEqual(recovered.last_expired, [])

        directories = []

        def observe(fd):
            info = os.fstat(fd)
            if stat.S_ISDIR(info.st_mode):
                directories.append((info.st_dev, info.st_ino))
            return real_sync(fd)

        recovered = claims.Ledger(path, self.clock)
        with (mock.patch.object(claims.os, "fsync", side_effect=observe),
              mock.patch.object(claims.os, "replace", wraps=os.replace) as replace):
            self.assertEqual(recovered.expire_stale(), 2)
            replace.assert_not_called()
        expected = []
        for directory in (path.parent, path.parent.parent, root):
            info = directory.stat()
            expected.append((info.st_dev, info.st_ino))
        self.assertEqual(directories[:3], expected)
        self.assertEqual(path.read_bytes(), visible_bytes)
        self.assertEqual(recovered.load(), visible)
        self.assertEqual(recovered.last_expired, [])

    def test_file_ledger_rejects_non_regular_storage_paths(self):
        import os
        from unittest import mock

        root = pathlib.Path(self.dir.name)
        directory = root / "directory"
        directory.mkdir()
        fifo = root / "fifo"
        os.mkfifo(fifo)
        target = root / "regular.json"
        target.write_bytes(claims.encode(claims.empty_ledger()))
        symlink = root / "symlink"
        symlink.symlink_to(target)
        dangling = root / "dangling"
        dangling.symlink_to(root / "absent-target")

        for path in (directory, fifo, symlink, dangling):
            with self.subTest(path=path.name):
                before = path.lstat()
                backend = claims.FileBackend(path)
                ledger = claims.Ledger(path, self.clock)
                with self.assertRaisesRegex(claims.LedgerError, "not a regular file"):
                    backend.read()
                with self.assertRaisesRegex(claims.LedgerError, "not a regular file"):
                    ledger.load()
                with mock.patch.object(claims.os, "replace", wraps=os.replace) as replace:
                    with self.assertRaisesRegex(claims.LedgerError, "not a regular file"):
                        ledger.expire_stale()
                    with self.assertRaisesRegex(claims.LedgerError, "not a regular file"):
                        ledger.claim(self.pkg, "reviewer-1", "REVIEWER", 60)
                    replace.assert_not_called()
                after = path.lstat()
                self.assertEqual((after.st_dev, after.st_ino, after.st_mode),
                                 (before.st_dev, before.st_ino, before.st_mode))
        self.assertEqual(target.read_bytes(), claims.encode(claims.empty_ledger()))
        self.assertFalse((root / "absent-target").exists())
        self.assertEqual(claims.FileBackend(root / "missing.json").read(), claims.empty_ledger())
        self.assertEqual(claims.FileBackend(target).read(), claims.empty_ledger())

    def test_file_ledger_cli_refuses_invalid_paths_without_success_output(self):
        import os
        import subprocess

        root = pathlib.Path(self.dir.name)
        directory = root / "directory"
        directory.mkdir()
        fifo = root / "fifo"
        os.mkfifo(fifo)
        target = root / "target.json"
        target.write_bytes(claims.encode(claims.empty_ledger()))
        link = root / "link"
        link.symlink_to(target)
        missing_target = root / "missing-target"
        dangling = root / "dangling"
        dangling.symlink_to(missing_target)
        package_file = root / "package.json"
        package_file.write_text(json.dumps(self.pkg))

        def run(command, path, *args):
            return subprocess.run(
                [sys.executable, str(HERE / "legal-factory.py"), command,
                 "--ledger", str(path), *args],
                capture_output=True, text=True, timeout=15, check=False)

        claim_args = ("--queue", str(package_file), "--package", self.pkg["packageId"],
                      "--session", "reviewer-1", "--role", "REVIEWER", "--ttl", "60")
        for path in (directory, fifo, link, dangling):
            before = path.lstat()
            for command, args in (("status", ()), ("expire", ()), ("claim", claim_args)):
                with self.subTest(path=path.name, command=command):
                    done = run(command, path, *args)
                    self.assertEqual(done.returncode, 4, done.stderr)
                    self.assertEqual(done.stdout, "")
                    self.assertIn("ledger: file ledger path is not a regular file", done.stderr)
                    after = path.lstat()
                    self.assertEqual((after.st_dev, after.st_ino, after.st_mode),
                                     (before.st_dev, before.st_ino, before.st_mode))
            self.assertEqual(list(root.glob(path.name + ".*.tmp")), [])
        self.assertEqual(target.read_bytes(), claims.encode(claims.empty_ledger()))
        self.assertFalse(missing_target.exists())

        # Missing and regular storage paths remain valid through the same CLI.
        fresh = root / "fresh.json"
        done = run("status", fresh)
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertIn("0 live", done.stdout)
        self.assertFalse(fresh.exists())
        done = run("expire", fresh)
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertIn("ledger revision 0", done.stdout)
        self.assertFalse(fresh.exists())
        done = run("claim", fresh, *claim_args)
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertIn("ledger revision 1", done.stdout)
        data = claims.FileBackend(fresh).read()
        self.assertEqual(data["revision"], 1)
        self.assertEqual(data["claims"][0]["state"], "CLAIMED")
        self.assertEqual(data["claims"][0]["fence"], 1)

    def test_file_ledger_detects_substitution_between_inspection_and_open(self):
        import os
        from unittest import mock

        root = pathlib.Path(self.dir.name)
        path = root / "ledger.json"
        original = claims.encode(claims.empty_ledger())
        other = claims.encode(dict(claims.empty_ledger(), revision=17))
        real_open = os.open

        for kind in ("regular", "symlink", "fifo"):
            with self.subTest(kind=kind):
                path.write_bytes(original)
                saved = root / ("saved-" + kind)
                target = root / ("replacement-" + kind)
                if kind == "fifo":
                    os.mkfifo(target)
                elif kind == "symlink":
                    destination = root / "destination.json"
                    destination.write_bytes(other)
                    target.symlink_to(destination)
                else:
                    target.write_bytes(other)

                def substitute(name, flags, *args, **kwargs):
                    if pathlib.Path(name) == path:
                        path.rename(saved)
                        target.rename(path)
                        self.assertTrue(flags & os.O_NOFOLLOW)
                        self.assertTrue(flags & os.O_NONBLOCK)
                    return real_open(name, flags, *args, **kwargs)

                with mock.patch.object(claims.os, "open", side_effect=substitute):
                    with self.assertRaises(claims.LedgerError):
                        claims.FileBackend(path).read()
                self.assertEqual(saved.read_bytes(), original)
                path.rename(target)
                saved.rename(path)
                path.unlink()

    def test_file_ledger_empty_noop_does_not_create_revision(self):
        path = pathlib.Path(self.dir.name) / "empty" / "claims.json"
        ledger = claims.Ledger(path, self.clock)
        self.assertEqual(ledger.expire_stale(), 0)
        self.assertFalse(path.exists())
        self.assertEqual(ledger.load(), claims.empty_ledger())

    def test_file_ledger_existing_nested_path_is_synced_after_interruption(self):
        import os
        import stat
        from unittest import mock

        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            nested = root / "existing" / "nested"
            nested.mkdir(parents=True)
            backend = claims.FileBackend(nested / "claims.json")
            directories = []
            real_sync = os.fsync

            def observe(fd):
                info = os.fstat(fd)
                if stat.S_ISDIR(info.st_mode):
                    directories.append((info.st_dev, info.st_ino))
                return real_sync(fd)

            def apply(data):
                data["revision"] += 1
                return True, None

            with mock.patch.object(claims.os, "fsync", side_effect=observe):
                self.assertEqual(backend.transaction(apply, "recover directory chain"), 1)
            expected = []
            for directory in (nested, nested.parent, root):
                info = directory.stat()
                expected.append((info.st_dev, info.st_ino))
            self.assertEqual(directories[:3], expected)

    def test_file_ledger_synchronizes_directory_entries_before_acknowledgment(self):
        import os
        import stat
        from unittest import mock

        with tempfile.TemporaryDirectory() as temp:
            root = pathlib.Path(temp)
            backend = claims.FileBackend(root / "new" / "nested" / "claims.json")
            events = []
            sync, replace = os.fsync, os.replace

            def record_sync(fd):
                info = os.fstat(fd)
                events.append(("dir" if stat.S_ISDIR(info.st_mode) else "file",
                               info.st_dev, info.st_ino))
                return sync(fd)

            def record_replace(src, dst):
                result = replace(src, dst)
                events.append(("replace",))
                return result

            def apply(data):
                data["revision"] += 1
                return True, None

            with (mock.patch.object(claims.os, "fsync", side_effect=record_sync),
                  mock.patch.object(claims.os, "replace", side_effect=record_replace)):
                self.assertEqual(backend.transaction(apply, "synthetic ledger"), 1)
            renamed = events.index(("replace",))
            self.assertTrue(any(event[0] == "file" for event in events[:renamed]))
            for directory in (root, root / "new", backend.path.parent):
                info = directory.stat()
                event = ("dir", info.st_dev, info.st_ino)
                self.assertIn(event, events[renamed + 1:])
            info = backend.path.parent.stat()
            self.assertIn(("dir", info.st_dev, info.st_ino), events[renamed + 1:])
            self.assertEqual(backend.read()["revision"], 1)

    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.clock = Clock()
        self.ledger = claims.Ledger(pathlib.Path(self.dir.name) / "claims.json", self.clock)
        self.pkg = {"packageId": package_for(1), "members": [{"id": pid(1), "digest": "d1"}, {"id": pid(2), "digest": "d2"}]}
        self.other = {"packageId": package_for(2), "members": [{"id": pid(2), "digest": "d2"}, {"id": pid(3), "digest": "d3"}]}

    def tearDown(self):
        self.dir.cleanup()

    def ready(self, pkg, session, role):
        """Claim and walk the claim to READY, the only state complete may start from."""
        self.ledger.claim(pkg, session, role, 600)
        steps = ["IMPROVING", "AWAITING_REVIEW", "READY"] if role == "IMPROVER" else ["REVIEWING", "READY"]
        for to in steps:
            self.ledger.transition(pkg["packageId"], session, to, "test")

    def test_duplicate_improver_claim_refused_reviewers_allowed(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)  # shares a proposition
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        self.ledger.claim(self.pkg, "fable-rev-1", "REVIEWER", 600)
        self.ledger.claim(self.pkg, "opus-rev-1", "REVIEWER", 600)
        self.assertEqual(len(self.ledger.live()), 3)

    def test_adversarial_claim_is_exclusive_in_both_directions(self):
        targeted = dict(self.pkg, scope="adversarial:test", adversarialBinding={"policyVersion":"2.1.0"})
        self.ledger.claim(self.other, "ordinary-review", "REVIEWER", 600)
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(targeted, "targeted-review", "REVIEWER", 600)
        self.ledger.release(self.other["packageId"], "ordinary-review", "test")
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(targeted, "targeted-review", "IMPROVER", 600)
        self.ledger.claim(targeted, "targeted-review", "REVIEWER", 600)
        for role in ("IMPROVER", "REVIEWER"):
            with self.assertRaises(claims.ConflictError):
                self.ledger.claim(self.other, "other-session", role, 600)
        self.assertEqual(self.ledger.live()[0]["adversarialBinding"], targeted["adversarialBinding"])

    def test_simultaneous_claims_second_fails(self):
        base = self.ledger.load()["revision"]
        self.assertEqual(self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600, base_revision=base), base + 1)
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 600, base_revision=base)

    def test_threaded_claims_one_wins(self):
        outcomes = []

        def go(name):
            try:
                self.ledger.claim(self.pkg, name, "IMPROVER", 600, base_revision=0)
                outcomes.append("ok")
            except claims.ConflictError:
                outcomes.append("conflict")

        threads = [threading.Thread(target=go, args=(f"improver-{n}",)) for n in range(4)]
        [t.start() for t in threads]
        [t.join() for t in threads]
        self.assertEqual(sorted(outcomes), ["conflict"] * 3 + ["ok"])
        self.assertEqual(self.ledger.load()["revision"], 1)

    def test_lease_expiry_reclaim_and_heartbeat(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 100)
        self.clock.advance(60)
        self.ledger.heartbeat(self.pkg["packageId"], "improver-1")
        self.clock.advance(60)  # past the first lease, inside the extended one
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 100)
        self.clock.advance(100)
        self.ledger.claim(self.other, "improver-2", "IMPROVER", 100)  # reclaimed after expiry
        states = {(c["session"], c["state"]) for c in self.ledger.load()["claims"]}
        self.assertEqual(states, {("improver-1", "QUEUED"), ("improver-2", "CLAIMED")})
        with self.assertRaises(claims.ConflictError):
            self.ledger.heartbeat(self.pkg["packageId"], "improver-1")  # lease lost
        self.assertEqual(self.ledger.load()["claims"][0]["history"][-1]["reason"], "lease expired")

    def test_expire_stale_only_bumps_when_needed(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 100)
        before = self.ledger.load()["revision"]
        self.assertEqual(self.ledger.expire_stale(), before)
        self.clock.advance(101)
        self.assertEqual(self.ledger.expire_stale(), before + 1)

    def test_complete_refuses_changed_digest_and_marks_stale(self):
        self.ready(self.pkg, "improver-1", "IMPROVER")
        with self.assertRaises(claims.StaleError):
            self.ledger.complete(self.pkg["packageId"], "improver-1", {pid(1): "d1", pid(2): "CHANGED"})
        c = self.ledger.load()["claims"][0]
        self.assertEqual(c["state"], "STALE")
        self.assertEqual(c["completion"]["staleIds"], [pid(2)])
        self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)  # the stale claim no longer blocks

    def test_complete_refuses_missing_digest(self):
        self.ready(self.pkg, "improver-1", "IMPROVER")
        with self.assertRaises(claims.StaleError):
            self.ledger.complete(self.pkg["packageId"], "improver-1", {pid(1): "d1"})

    def test_partial_blocked_completion_counted(self):
        self.ready(self.pkg, "fable-rev-1", "REVIEWER")
        self.ledger.complete(self.pkg["packageId"], "fable-rev-1", {pid(1): "d1", pid(2): "d2"}, blocked=[pid(2)])
        s = self.ledger.summary()
        self.assertEqual((s["membersCompleted"], s["membersBlocked"], s["states"]["COMPLETE"]), (1, 1, 1))
        self.ready(self.other, "opus-rev-1", "REVIEWER")
        self.ledger.complete(self.other["packageId"], "opus-rev-1", {pid(2): "d2", pid(3): "d3"}, blocked=[pid(2), pid(3)])
        self.assertEqual(self.ledger.summary()["states"]["BLOCKED"], 1)

    def test_transitions_recorded_and_checked(self):
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600, base_commit=COMMIT)
        with self.assertRaises(claims.ConflictError):
            self.ledger.transition(self.pkg["packageId"], "improver-1", "REVIEWING", "wrong role")
        self.ledger.transition(self.pkg["packageId"], "improver-1", "IMPROVING", "start")
        self.ledger.release(self.pkg["packageId"], "improver-1", "giving up")
        c = self.ledger.load()["claims"][0]
        self.assertEqual([h["to"] for h in c["history"]], ["CLAIMED", "IMPROVING", "QUEUED"])
        self.assertEqual(c["history"][0]["baseCommit"], COMMIT)
        self.assertEqual(c["attempt"], 1)
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        self.assertEqual(self.ledger.load()["claims"][1]["attempt"], 2)

    def test_ready_is_live_and_completes(self):  # H3
        self.ready(self.pkg, "improver-1", "IMPROVER")
        self.assertEqual(self.ledger.load()["claims"][0]["state"], "READY")
        with self.assertRaises(claims.ConflictError):  # READY still holds the improvement lease
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)
        self.clock.advance(300)
        self.ledger.heartbeat(self.pkg["packageId"], "improver-1")  # READY keeps and renews its lease
        self.assertIsNotNone(self.ledger.load()["claims"][0]["expiresAt"])
        self.ledger.complete(self.pkg["packageId"], "improver-1", {pid(1): "d1", pid(2): "d2"})
        c = self.ledger.load()["claims"][0]
        self.assertEqual((c["state"], c["expiresAt"]), ("COMPLETE", None))
        self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)  # free again

    def test_awaiting_review_and_improving_hold_the_improver_lease(self):  # H3
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        self.ledger.transition(self.pkg["packageId"], "improver-1", "IMPROVING", "start")
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)
        self.ledger.transition(self.pkg["packageId"], "improver-1", "AWAITING_REVIEW", "edited")
        with self.assertRaises(claims.ConflictError):
            self.ledger.claim(self.other, "improver-2", "IMPROVER", 600)

    def test_complete_follows_the_allowed_transitions(self):  # H3
        done = {pid(1): "d1", pid(2): "d2"}
        self.ledger.claim(self.pkg, "improver-1", "IMPROVER", 600)
        with self.assertRaises(claims.ConflictError):
            self.ledger.complete(self.pkg["packageId"], "improver-1", done)
        self.ledger.transition(self.pkg["packageId"], "improver-1", "IMPROVING", "start")
        with self.assertRaises(claims.ConflictError):
            self.ledger.complete(self.pkg["packageId"], "improver-1", done)
        self.assertEqual(self.ledger.load()["claims"][0]["state"], "IMPROVING")
        self.ledger.transition(self.pkg["packageId"], "improver-1", "AWAITING_REVIEW", "edited")
        with self.assertRaises(claims.ConflictError):
            self.ledger.complete(self.pkg["packageId"], "improver-1", done)
        self.ledger.transition(self.pkg["packageId"], "improver-1", "READY", "reviewed")
        with self.assertRaises(claims.ConflictError):
            self.ledger.transition(self.pkg["packageId"], "improver-1", "IMPROVING", "back")
        self.ledger.complete(self.pkg["packageId"], "improver-1", done)
        with self.assertRaises(claims.ConflictError):  # a finished claim holds no lease
            self.ledger.complete(self.pkg["packageId"], "improver-1", done)

    def test_pilot_shaped_members_use_sha256(self):  # M5
        pilot = {"packageId": package_for(7), "stratum": "x",
                 "members": [{"id": pid(1), "sha256": "d1", "priority": "P0"}]}
        self.ledger.claim(pilot, "fable-rev-1", "REVIEWER", 600)
        self.assertEqual(self.ledger.load()["claims"][0]["members"], [{"id": pid(1), "digest": "d1"}])


class GatePriorityTests(unittest.TestCase):
    def test_explicit_priority_never_lowers_the_gate(self):  # H2
        from legalfactory import priority
        lowered = dict(prop(1, REG0), priority={"level": "P3", "rationale": "r"})
        self.assertEqual(priority.priority_of(lowered)[0], "P3")  # orders review work
        self.assertEqual(priority.gate_priority(lowered), "P0")
        raised = dict(prop(2, REG2), priority={"level": "P0", "rationale": "r"})
        self.assertEqual(priority.gate_priority(raised), "P0")
        unknown = dict(prop(3, REG1), priority={"level": "UNKNOWN", "rationale": "r"})
        self.assertEqual(priority.gate_priority(unknown), "P1")
        self.assertEqual(priority.gate_priority(dict(prop(4), regulatoryIds=[])), "UNKNOWN")

    def test_p0_gate_applies_through_the_queue_records(self):  # H2
        lowered = dict(prop(1, REG0), priority={"level": "P3", "rationale": "r"})
        with tempfile.TemporaryDirectory() as d:
            s = snap(d, [lowered])
            dig = s["records"][pid(1)]["digest"]
            opus = result(package_for(1), "INITIAL_REVIEW", "Opus", "opus-session-1", [item(1, dig)])
            name = results.RESULT_NAME.format(package=opus["packageId"], phase=opus["phase"], session="opus-session-1")
            (pathlib.Path(d) / queue.RESULTS / name).write_text(json.dumps(opus))
            rec = validated(d, digest_fn=digest_of)["records"][pid(1)]
        self.assertEqual((rec["priority"], rec["gatePriority"]), ("P3", "P0"))
        self.assertFalse(rec["ready"])  # P0 still needs the Fable PASS
        self.assertTrue(any("Fable" in x for x in rec["reasons"]))


class ResultFileTests(unittest.TestCase):
    def test_one_bad_file_is_reported_not_fatal(self):  # M4
        pkg = package_for(1)
        good = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "a" * 64)])
        with tempfile.TemporaryDirectory() as d:
            corpus(d, [prop(1)], result_list=[good])
            for name, text in (("a.json", "[]"), ("b.json", "5"), ("c.json", "null"), ("d.json", "{")):
                (pathlib.Path(d) / queue.RESULTS / name).write_text(text)
            bad = copy.deepcopy(good)
            bad["items"] = [None]
            (pathlib.Path(d) / queue.RESULTS / "e.json").write_text(json.dumps(bad))
            entries, errors = results.load_results(pathlib.Path(d) / queue.RESULTS)
        self.assertEqual(len(entries), 1)
        self.assertEqual(sorted(e["file"] for e in errors), ["a.json", "b.json", "c.json", "d.json", "e.json"])

    def test_improver_successor_is_indexed_for_readiness(self):  # H1
        pkg = package_for(1)
        split = item(2, "a" * 64, "SPLIT")
        split.update(outputSha256="b" * 64, successorIds=[pid(1)])
        edit = result(pkg, "IMPROVEMENT", "Sonnet", "sonnet-session-1", [split])
        own = result(pkg, "FINAL_REVIEW", "Opus", "sonnet-session-1", [item(1, "b" * 64)])
        r = results.package_readiness({pid(1): {"digest": "b" * 64, "priority": "P1"}}, [edit, own], OK, OK)[pid(1)]
        self.assertFalse(r["ready"])
        self.assertIn(edit, results.index_by_proposition([edit])[pid(1)])


class PilotShapeTests(unittest.TestCase):
    """M5: docs/legal-knowledge/review/pilot/packages.json lists members as {id, sha256, priority}."""

    def setUp(self):
        import importlib.util
        spec = importlib.util.spec_from_file_location("legal_factory_cli", HERE / "legal-factory.py")
        self.cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.cli)

    def test_claim_and_validate_accept_the_pilot_packages_file(self):
        digest = "a" * 64
        pkg = package_for(1)
        manifest = {"schemaVersion": "1.0.0", "packages": [{"packageId": pkg, "members": [
            {"id": pid(1), "sha256": digest, "priority": "P0"}, {"id": pid(2), "sha256": digest, "priority": "P1"}]}]}
        good = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, digest), item(2, digest)])
        with tempfile.TemporaryDirectory() as d:
            d = pathlib.Path(d)
            (d / "packages.json").write_text(json.dumps(manifest))
            (d / "results").mkdir()
            name = results.RESULT_NAME.format(package=pkg, phase="INITIAL_REVIEW", session="fable-session-1")
            (d / "results" / name).write_text(json.dumps(good))
            code = self.cli.main(["claim", "--queue", str(d / "packages.json"), "--package", pkg, "--session",
                                  "fable-session-1", "--role", "REVIEWER", "--ledger", str(d / "claims.json")])
            self.assertEqual(code, 0)
            self.assertEqual(json.loads((d / "claims.json").read_text())["claims"][0]["members"][0],
                             {"id": pid(1), "digest": digest})
            self.assertEqual(self.cli.main(["validate", "--results", str(d / "results"), "--package",
                                            str(d / "packages.json")]), 0)

    def test_duplicate_result_reported_once(self):  # L6
        import contextlib
        import io
        pkg = package_for(1)
        good = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "a" * 64)])
        with tempfile.TemporaryDirectory() as d:
            d = pathlib.Path(d)
            (d / "results").mkdir()
            name = results.RESULT_NAME.format(package=pkg, phase="INITIAL_REVIEW", session="fable-session-1")
            (d / "results" / name).write_text(json.dumps(good))
            out = io.StringIO()
            with contextlib.redirect_stdout(out):
                self.cli.main(["validate", "--results", str(d / "results")])
            self.assertEqual([x for x in out.getvalue().splitlines() if x.startswith("error:")], [])
            entries, _ = results.load_results(d / "results")
            twice = entries + [("copy.json", entries[0][1])]
            self.assertEqual(len(results.reconcile(twice)["errors"]), 1)
            # the command reconciles once: patch load_results to return the duplicate and count the error lines
            original = self.cli.results.load_results
            self.cli.results.load_results = lambda directory: (twice, [])
            try:
                out = io.StringIO()
                with contextlib.redirect_stdout(out):
                    (d / "packages.json").write_text(json.dumps({"packageId": pkg, "members": [
                        {"id": pid(1), "digest": "a" * 64}]}))
                    code = self.cli.main(["validate", "--results", str(d / "results"), "--package",
                                          str(d / "packages.json")])
            finally:
                self.cli.results.load_results = original
            self.assertEqual(code, 1)
            self.assertEqual(len([x for x in out.getvalue().splitlines() if "recorded twice" in x]), 1)


class QueueStoreTests(unittest.TestCase):
    def test_include_rejected_is_stored_and_used_by_check(self):  # L8
        rejected = prop(1)
        rejected["review"] = {"decision": "REJECTED"}
        with tempfile.TemporaryDirectory() as d:
            s = snap(d, [rejected, prop(2)])
            for flag in (False, True):
                raw = queue.dump(queue.build_queue(s, include_rejected=flag))
                self.assertEqual(json.loads(raw)["includeRejected"], flag)
                self.assertTrue(queue.check(s, raw)[0], flag)
            self.assertEqual(json.loads(queue.dump(queue.build_queue(s, include_rejected=True)))
                             ["snapshot"]["counts"]["queued"], 2)
            self.assertEqual(json.loads(queue.dump(queue.build_queue(s)))["snapshot"]["counts"]["queued"], 1)

    def test_stored_null_base_commit_stays_null(self):  # L8
        with tempfile.TemporaryDirectory() as d:
            s = snap(d, [prop(1)])
            s["baseCommit"] = "c" * 40  # the working tree has a commit now, the stored queue recorded none
            raw = queue.dump(queue.build_queue(s, base=None))
            self.assertIsNone(json.loads(raw)["snapshot"]["baseCommit"])
            self.assertTrue(queue.check(s, raw)[0])
            self.assertEqual(json.loads(queue.dump(queue.build_queue(s)))["snapshot"]["baseCommit"], "c" * 40)


class ResultTests(unittest.TestCase):
    def test_p0_needs_both_families_on_identical_digest(self):
        pkg = package_for(1)
        props = {pid(1): {"digest": "d2", "priority": "P0"}}
        fable_old = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "d1")])
        opus = result(pkg, "INITIAL_REVIEW", "Opus", "opus-session-1", [item(1, "d2")])
        fable = result(pkg, "FINAL_REVIEW", "Fable", "fable-session-2", [item(1, "d2")])
        r = results.package_readiness(props, [fable_old, opus], OK, OK)[pid(1)]
        self.assertFalse(r["ready"])
        self.assertTrue(any("Fable" in x for x in r["reasons"]))
        self.assertTrue(results.package_readiness(props, [fable_old, opus, fable], OK, OK)[pid(1)]["ready"])
        self.assertTrue(results.package_readiness({pid(1): {"digest": "d2", "priority": "P1"}}, [opus], OK, OK)[pid(1)]["ready"])

    def test_self_review_rejected(self):
        pkg = package_for(1)
        edit = result(pkg, "IMPROVEMENT", "Sonnet", "sonnet-session-1", [dict(item(1, "d1"), outputSha256="d2" * 32)])
        edit["items"][0]["inputSha256"] = "d1" * 32
        review = result(pkg, "FINAL_REVIEW", "Opus", "sonnet-session-1", [item(1, "d2" * 32)])
        r = results.package_readiness({pid(1): {"digest": "d2" * 32, "priority": "P1"}}, [edit, review], OK, OK)[pid(1)]
        self.assertFalse(r["ready"])
        self.assertTrue(any("own revision" in x for x in r["reasons"]))

    def test_load_and_reconcile_files(self):
        digest = "a" * 64
        pkg = package_for(1)
        good = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, digest), item(2, digest)])
        manifest = {"packageId": pkg, "members": [{"id": pid(n), "digest": digest} for n in (1, 2, 3)]}
        with tempfile.TemporaryDirectory() as d:
            corpus(d, [prop(1)], result_list=[good])
            d = pathlib.Path(d)
            (d / queue.RESULTS / "wrong-name.json").write_text(json.dumps(good))
            broken = copy.deepcopy(good)
            broken["assigned"] = [pid(1)]  # item 2 unaccounted
            (d / queue.RESULTS / "bad.json").write_text(json.dumps(broken))
            entries, errors = results.load_results(d / queue.RESULTS)
            self.assertEqual(len(entries), 1)
            self.assertEqual(sorted(e["file"] for e in errors), ["bad.json", "wrong-name.json"])
            rec = results.reconcile(entries, manifest)
            self.assertEqual(len(rec["errors"]), 1)
            self.assertIn(pid(3), rec["errors"][0])  # missing item
            stale = results.reconcile(entries, {**manifest, "members": [{"id": pid(1), "digest": "b" * 64}]})
            self.assertEqual(len(stale["stale"]), 1)

    def test_duplicate_item_and_duplicate_phase(self):
        pkg = package_for(1)
        dup = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "a" * 64), item(1, "a" * 64)])
        with self.assertRaises(protocol.ProtocolError):
            protocol.validate_result(dup)
        good = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1", [item(1, "a" * 64)])
        errors = results.reconcile([("a.json", good), ("b.json", copy.deepcopy(good))])["errors"]
        self.assertEqual(len(errors), 1)
        self.assertIn("recorded twice", errors[0])


class MetricsTests(unittest.TestCase):
    def make(self, d, props, result_list=(), sources=None):
        s = snap(d, props, sources=sources, result_list=result_list)
        return s, results.plain(s["results"])

    def digests(self, props):
        return {p["id"]: digest_of(p) for p in props}

    def test_split_accounting(self):
        orig = prop(1, lifecycle={"state": "SPLIT", "reason": "compound", "successorIds": [pid(2), pid(3)]})
        a, b = prop(2), prop(3)
        props = [orig, a, b]
        dig = self.digests(props)
        pkg = package_for(1)
        fable = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1",
                       [item(1, dig[pid(1)]), item(2, dig[pid(2)])])
        opus = result(pkg, "INITIAL_REVIEW", "Opus", "opus-session-1",
                      [item(1, dig[pid(1)]), item(2, dig[pid(2)])])
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, props, [fable, opus])
            m = metrics.build_metrics(s, rs)
            self.assertEqual(m["overall"]["finalDigestReviewed"], 1)  # original not covered: successor 3 unreviewed
            self.assertEqual(m["splitAccounting"], {"originals": 1, "fullyAccounted": 0, "withoutSuccessors": 0})
        fable["items"].append(item(3, dig[pid(3)]))
        fable["assigned"].append(pid(3))
        opus["items"].append(item(3, dig[pid(3)]))
        opus["assigned"].append(pid(3))
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, props, [fable, opus])
            m = metrics.build_metrics(s, rs)
            self.assertEqual(m["overall"]["finalDigestReviewed"], 3)
            self.assertEqual(m["splitAccounting"]["fullyAccounted"], 1)
            self.assertEqual(m["overall"]["p0DualFamilyAgreement"], 3)

    def test_counts_and_stability(self):
        p1, p2, p3 = prop(1), prop(2, REG1), prop(3, REG2)
        p2["secondOpinions"] = [{"reviewer": "Fable", "reviewedOn": "2026-12-09", "verdict": "OK", "report": "x"}]
        p3["review"] = {"decision": "RESEARCH_REVIEWED"}
        props = [p1, p2, p3]
        dig = self.digests(props)
        finding = {"id": "f1", "code": "SCOPE", "severity": "MAJOR", "path": "/action", "explanation": "x",
                   "resolution": "OPEN", "rootCause": "COMPOUND"}
        pkg = package_for(1)
        r1 = result(pkg, "INITIAL_REVIEW", "Fable", "fable-session-1",
                    [item(1, "f" * 64), item(2, dig[pid(2)], "CORRECT", [finding], "BLOCKED")],
                    blocked=[{"propositionId": pid(3), "reason": "source missing"}], effort={"wallSeconds": 12.5})
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, props, [r1])
            m = metrics.build_metrics(s, rs, graph={"errors": 2}, duplicates=None, as_of="2026-12-10")
            again = metrics.build_metrics(s, rs, graph={"errors": 2}, duplicates=None, as_of="2026-12-10")
        self.assertEqual(metrics.dumps(m), metrics.dumps(again))
        self.assertEqual(metrics.markdown(m), metrics.markdown(again))
        o = m["overall"]
        self.assertEqual((o["total"], o["PROPOSED"], o["RESEARCH_REVIEWED"]), (3, 2, 1))
        self.assertEqual(o["stale"], 1)
        self.assertEqual(o["recheckQueue"], 1)
        self.assertEqual(o["blocked"], 1)
        self.assertEqual(o["legacySecondOpinions"], 1)
        self.assertEqual(o["openMaterialFindings"], 1)
        self.assertEqual(o["findingsBySeverity"], {"MAJOR": 1})
        self.assertEqual(o["findingsByRootCause"], {"COMPOUND": 1})
        self.assertEqual(o["passageDispositions"], {"BLOCKED": 1, "YIELDED_CLAIMS": 1})
        self.assertEqual(m["graph"], {"errors": 2})
        self.assertEqual(m["duplicateCandidates"], "unknown")
        self.assertEqual(m["effort"]["wallSeconds"], 12.5)
        self.assertEqual(m["effort"]["tokens"], "unknown")
        self.assertEqual(list(m["byPriority"]), ["P0", "P1", "P2"])
        self.assertEqual(m["byAuthority"]["LEGISLATION"]["total"], 3)
        self.assertEqual(m["asOf"], "2026-12-10")

    def test_unknown_graph_and_effort(self):
        with tempfile.TemporaryDirectory() as d:
            s, rs = self.make(d, [prop(1)])
            m = metrics.build_metrics(s, rs)
        self.assertEqual(m["graph"], "unknown")
        self.assertEqual(m["effort"]["wallSeconds"], "unknown")
        self.assertIsNone(m["asOf"])


class RecordTests(unittest.TestCase):
    """`record`: transcribe factory results into review and secondOpinions on a synthetic repository."""
    TOPICS = {REG0, REG1, REG2}
    REPORT = "docs/legal-knowledge/research-results/factory.md"

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = pathlib.Path(self.tmp.name)
        self.addCleanup(self.tmp.cleanup)

    def digest(self, p):
        return digest_of({k: v for k, v in p.items() if k not in ("review", "secondOpinions", "schemaVersion")})

    def make(self, props, result_list=()):
        corpus(self.root, props, result_list=result_list)

    def base(self, n, version="1.2.0", reg=REG0):
        return {"schemaVersion": version, **prop(n, reg=reg), "review": None}

    def passes(self, n, d, family, session, phase="FINAL_REVIEW", notes="Applicability checked: yes. Read in full.",
               when="2026-12-10T11:00:00Z"):
        it = item(n, d)
        if notes is not None:
            it["notes"] = notes
        r = result(package_for(n), phase, family, session, [it])
        r["startedAt"] = "2026-12-10T07:00:00Z"
        r["completedAt"] = when
        return r

    def run_record(self, validator=None, **kw):
        snapshot = validated(self.root, digest_fn=self.digest)
        kw.setdefault("report", self.REPORT)
        return record.run(self.root, snapshot, self.TOPICS, validator, digest_fn=self.digest,
                          today=datetime.date(2026, 12, 11), **kw)

    def load(self, n):
        return json.loads((self.root / queue.PROP_DIR / f"{pid(n)}.json").read_text())

    def tree(self):
        return {str(p.relative_to(self.root)): p.read_bytes() for p in sorted(self.root.rglob("*")) if p.is_file()}

    def ready_p0(self, n=1, version="1.2.0"):
        p = self.base(n, version)
        d = self.digest(p)
        self.make([p], [self.passes(n, d, "Fable", "fable-session-1"),
                        self.passes(n, d, "Opus", "opus-session-1", phase="INITIAL_REVIEW",
                                    when="2026-12-10T09:00:00Z")])
        return p, d

    def test_ready_p0_gets_review_and_second_opinion(self):
        p, d = self.ready_p0()
        s = self.run_record()
        self.assertEqual(s["reviewsWritten"], [pid(1)])
        self.assertEqual([(o["sessionId"], o["reviewer"]) for o in s["secondOpinionsAdded"]],
                         [("opus-session-1", "Opus")])
        w = self.load(1)
        self.assertEqual(w["review"]["reviewer"], "Fable")
        self.assertEqual(w["review"]["sessionId"], "fable-session-1")
        self.assertEqual(w["review"]["propositionSha256"], d)
        self.assertEqual(w["review"]["registerId"], REG0)
        self.assertEqual(w["review"]["reviewedOn"], "2026-12-10")
        self.assertTrue(w["review"]["originalChecked"] and w["review"]["applicabilityChecked"])
        self.assertRegex(w["review"]["result"], r"^docs/legal-knowledge/review/results/lp-[a-f0-9]{24}-FINAL_REVIEW-")
        o = w["secondOpinions"][0]
        self.assertEqual((o["reviewer"], o["verdict"], o["sessionId"], o["propositionSha256"]),
                         ("Opus", "OK", "opus-session-1", d))
        self.assertEqual(o["report"], self.REPORT + "#opus-session-1")
        self.assertEqual(self.digest(w), d)
        for key in p:
            if key != "review":
                self.assertEqual(w[key], p[key])
        text = (self.root / self.REPORT).read_text()
        self.assertIn("## opus-session-1\n", text)
        self.assertIn(pid(1), text)
        self.assertNotIn("fable-session-1", text)

    def test_legacy_review_without_result_keeps_review_and_gains_second_opinion(self):
        p = self.base(1)
        d = self.digest(p)
        p["review"] = {"decision": "RESEARCH_REVIEWED", "reviewer": "Opus", "reviewedOn": "2026-12-01",
                       "registerId": REG0, "propositionSha256": d, "originalChecked": True,
                       "applicabilityChecked": True, "notes": "Legacy review."}
        self.make([p], [self.passes(1, d, "Fable", "fable-session-1"),
                        self.passes(1, d, "Opus", "opus-session-1", when="2026-12-10T09:00:00Z")])
        s = self.run_record()
        self.assertEqual(s["reviewsWritten"], [])
        w = self.load(1)
        self.assertEqual(w["review"], p["review"])
        self.assertEqual(sorted(o["sessionId"] for o in w["secondOpinions"]), ["fable-session-1", "opus-session-1"])

    def test_prefer_family_picks_the_formal_reviewer(self):
        self.ready_p0()
        s = self.run_record(prefer_family="Opus")
        self.assertEqual(s["reviewsWritten"], [pid(1)])
        w = self.load(1)
        self.assertEqual((w["review"]["reviewer"], w["review"]["sessionId"]), ("Opus", "opus-session-1"))
        self.assertEqual([o["sessionId"] for o in w["secondOpinions"]], ["fable-session-1"])

    def test_idempotent_second_run(self):
        self.ready_p0()
        self.run_record()
        before = self.tree()
        s = self.run_record()
        self.assertEqual(s["reviewsWritten"], [])
        self.assertEqual(s["secondOpinionsAdded"], [])
        self.assertEqual(s["alreadyRecorded"], [pid(1)])
        self.assertEqual(self.tree(), before)

    def test_stale_review_is_replaced_and_old_second_opinions_kept(self):
        old = {"reviewer": "Opus", "reviewedOn": "2026-11-01", "verdict": "OK",
               "report": "docs/legal-knowledge/research-results/old.md"}
        stale = {"decision": "RESEARCH_REVIEWED", "reviewer": "Fable", "reviewedOn": "2026-11-01",
                 "registerId": REG0, "propositionSha256": "0" * 64, "originalChecked": True,
                 "applicabilityChecked": True, "notes": "old"}
        p = self.base(1)
        p["review"], p["secondOpinions"] = stale, [old]
        d = self.digest(p)
        self.make([p], [self.passes(1, d, "Fable", "fable-session-1"),
                        self.passes(1, d, "Opus", "opus-session-1", phase="INITIAL_REVIEW")])
        (self.root / "docs/legal-knowledge/research-results").mkdir(parents=True)
        (self.root / "docs/legal-knowledge/research-results/old.md").write_text("x")
        self.run_record()
        w = self.load(1)
        self.assertEqual(w["review"]["propositionSha256"], d)
        self.assertEqual(w["secondOpinions"][0], old)
        self.assertEqual([o["sessionId"] for o in w["secondOpinions"][1:]], ["opus-session-1"])

    def test_not_ready_is_untouched(self):
        p = self.base(1)
        d = self.digest(p)
        self.make([p], [self.passes(1, d, "Fable", "fable-session-1")])  # P0 needs Opus too
        before = self.tree()
        s = self.run_record()
        self.assertEqual(s["notReady"], [pid(1)])
        self.assertEqual(s["reviewsWritten"], [])
        self.assertEqual(self.tree(), before)

    def test_applicability_not_stated_is_not_recorded(self):
        p = self.base(1)
        d = self.digest(p)
        self.make([p], [self.passes(1, d, "Fable", "fable-session-1", notes="Applicability checked: no."),
                        self.passes(1, d, "Opus", "opus-session-1", notes=None)])
        before = self.tree()
        s = self.run_record()
        self.assertEqual(s["reviewsWritten"], [])
        self.assertEqual(s["readyNotRecorded"], [{"id": pid(1), "reason": "ready, applicability not checked"}])
        self.assertEqual(self.tree(), before)

    def test_only_a_session_that_states_applicability_is_chosen(self):
        p = self.base(1)
        d = self.digest(p)
        self.make([p], [self.passes(1, d, "Fable", "fable-session-1", notes="no statement"),
                        self.passes(1, d, "Opus", "opus-session-1", phase="INITIAL_REVIEW",
                                    notes="APPLICABILITY CHECKED: YES")])
        self.run_record()
        self.assertEqual(self.load(1)["review"]["sessionId"], "opus-session-1")
        self.assertEqual(self.load(1)["secondOpinions"][0]["sessionId"], "fable-session-1")

    def test_a_session_that_wrote_the_digest_is_not_chosen(self):
        p = self.base(1)
        d = self.digest(p)
        improve = item(1, "9" * 64)
        improve["outputSha256"] = d
        imp = result(package_for(1), "IMPROVEMENT", "Sonnet", "editor-session-1", [improve])
        self_review = self.passes(1, d, "Fable", "editor-session-1")
        self_review["packageId"] = package_for(2)
        self.make([p], [imp, self_review,
                        self.passes(1, d, "Fable", "fable-session-2", when="2026-12-10T08:00:00Z"),
                        self.passes(1, d, "Opus", "opus-session-1", phase="INITIAL_REVIEW")])
        self.run_record()
        w = self.load(1)
        self.assertEqual(w["review"]["sessionId"], "fable-session-2")
        self.assertEqual([o["sessionId"] for o in w["secondOpinions"]], ["opus-session-1"])

    def test_dry_run_writes_nothing(self):
        self.ready_p0()
        before = self.tree()
        s = self.run_record(dry_run=True)
        self.assertEqual(s["reviewsWritten"], [pid(1)])
        self.assertTrue(s["dryRun"])
        self.assertEqual(self.tree(), before)

    def test_1_1_0_is_migrated_with_only_the_version_line_changed(self):
        p, _ = self.ready_p0(version="1.1.0")
        (self.root / queue.PROP_DIR / f"{pid(1)}.json").write_text(json.dumps(p, indent=2) + "\n")
        old = (self.root / queue.PROP_DIR / f"{pid(1)}.json").read_text()
        self.run_record()
        new = (self.root / queue.PROP_DIR / f"{pid(1)}.json").read_text()
        self.assertEqual(self.load(1)["schemaVersion"], "1.2.0")
        self.assertTrue(new.startswith(old.replace("1.1.0", "1.2.0").split('"review"')[0]))
        self.assertTrue(new.endswith("}\n"))

    def test_validation_failure_aborts_everything(self):
        p1, p2 = self.base(1), self.base(2)
        d1, d2 = self.digest(p1), self.digest(p2)
        self.make([p1, p2], [self.passes(1, d1, "Fable", "fable-session-1"),
                             self.passes(1, d1, "Opus", "opus-session-1", phase="INITIAL_REVIEW"),
                             self.passes(2, d2, "Fable", "fable-session-1"),
                             self.passes(2, d2, "Opus", "opus-session-1", phase="INITIAL_REVIEW")])
        before = self.tree()

        def refuse_second(proposal, exists):
            if proposal["id"] == pid(2):
                raise ValueError("refused")

        with self.assertRaises(record.RecordError):
            self.run_record(validator=refuse_second)
        self.assertEqual(self.tree(), before)

    def test_second_opinion_needs_a_report(self):
        self.ready_p0()
        with self.assertRaises(record.RecordError):
            self.run_record(report=None)

    def test_previous_register_id_from_history_is_kept(self):
        import subprocess
        p = self.base(1)
        p["regulatoryIds"] = [REG0, REG1]
        d = self.digest(p)
        self.make([p], [self.passes(1, d, "Fable", "fable-session-1"),
                        self.passes(1, d, "Opus", "opus-session-1", phase="INITIAL_REVIEW")])
        path = f"{queue.PROP_DIR}/{pid(1)}.json"

        def vcs(*args):
            subprocess.run(["git", "-C", str(self.root), "-c", "user.name=t", "-c", "user.email=t@example.invalid",
                            *args], check=True, capture_output=True)

        vcs("init", "-q")
        (self.root / path).write_text(json.dumps(dict(p, review={"registerId": REG1})))
        vcs("add", "-A")
        vcs("commit", "-qm", "reviewed")
        (self.root / path).write_text(json.dumps(p))
        self.run_record()
        self.assertEqual(self.load(1)["review"]["registerId"], REG1)


class ImprovementRoutingTests(unittest.TestCase):
    def make(self):
        members = [{"id": pid(n), "digest": "a" * 64} for n in range(1, 10)]
        rec = {"digest": "a" * 64, "lifecycle": "ACTIVE", "status": "PROPOSED",
               "structural": "PASS", "graph": "PASS", "sourceDrift": [],
               "ready": True, "reasons": []}
        records = {m["id"]: dict(rec) for m in members}
        records[pid(3)]["ready"] = False
        records[pid(4)]["digest"] = "b" * 64
        records[pid(5)]["structural"] = "NOT_VALIDATED"
        records[pid(6)]["status"] = "REJECTED"
        records[pid(9)]["ready"] = False
        review = {"phase": "INITIAL_REVIEW", "items": [
            {"propositionId": pid(n), "inputSha256": "a" * 64,
             "disposition": "PASS", "findings": [{"id": "f1"}] if n == 2 else []}
            for n in (1, 2, 4, 5, 6, 8)
        ] + [{"propositionId": pid(9), "inputSha256": "b" * 64,
              "disposition": "CORRECT", "findings": [{"id": "f2"}]}],
                  "blocked": [{"propositionId": pid(7), "reason": "missing source"}]}
        return ({"records": records, "results": [("review.json", review)], "resultErrors": [],
                 "baseCommit": "c" * 40}, {"packageId": "lp-" + "0" * 24, "members": members})

    def test_routes_without_silently_discarding_records(self):
        from legalfactory import improvement
        snap, package = self.make()
        result = improvement.plan(snap, package, [pid(8)])
        self.assertEqual([i["route"] for i in result["items"]],
                         ["NO_EDIT", "IMPROVE", "RECHECK", "RECHECK", "RECHECK",
                          "EXCLUDED", "RECHECK", "IMPROVE", "RECHECK"])
        self.assertEqual(result["counts"], {"IMPROVE": 2, "REMARKS": 0, "NO_EDIT": 1, "RECHECK": 5, "EXCLUDED": 1})
        self.assertEqual([m["id"] for m in result["packages"][0]["members"]], [pid(2), pid(8)])
        self.assertEqual(result, improvement.plan(snap, package, [pid(8)]))

    def test_minor_remarks_on_an_accepted_record_ask_for_no_edit(self):
        from legalfactory import improvement

        def route(severities, disposition="PASS", ready=True, follow_up=()):
            snap, package = self.make()
            package["members"] = package["members"][:1]
            snap["records"][pid(1)]["ready"] = ready
            snap["results"][0][1]["items"][0].update(disposition=disposition, findings=[
                {"id": f"f{n}", "severity": severity} for n, severity in enumerate(severities)])
            plan = improvement.plan(snap, package, follow_up)
            self.assertEqual(bool(plan["packages"]), plan["items"][0]["route"] == "IMPROVE")
            return plan["items"][0]["route"], plan["items"][0]["reviewResults"][0]["findingIds"]

        self.assertEqual(route(["MINOR", "INFO"]), ("REMARKS", ["f0", "f1"]))  # still listed, never discarded
        self.assertEqual(route(["MINOR"], follow_up=[pid(1)])[0], "IMPROVE")
        self.assertEqual(route(["MINOR"], disposition="CORRECT")[0], "IMPROVE")
        self.assertEqual(route(["MINOR", "MAJOR"])[0], "IMPROVE")
        self.assertEqual(route(["CRITICAL"])[0], "IMPROVE")
        self.assertEqual(route(["MINOR"], ready=False)[0], "RECHECK")  # it needs a review, not an edit

    def test_clean_pass_does_not_create_an_improvement_package(self):
        from legalfactory import improvement
        snap, package = self.make()
        package["members"] = package["members"][:1]
        result = improvement.plan(snap, package)
        self.assertEqual(result["counts"]["NO_EDIT"], 1)
        self.assertEqual(result["packages"], [])

    def test_conflicting_nonpass_and_missing_result_never_skip(self):
        from legalfactory import improvement
        snap, package = self.make()
        snap["results"][0][1]["items"].append({"propositionId": pid(1), "inputSha256": "a" * 64,
                                              "disposition": "INCOMPLETE", "findings": []})
        self.assertEqual(improvement.plan(snap, package)["items"][0]["route"], "RECHECK")
        snap["results"] = []
        self.assertEqual(improvement.plan(snap, package)["items"][0]["route"], "RECHECK")

    def test_later_completed_correction_supersedes_an_old_block_for_planning_only(self):
        from legalfactory import improvement
        digest = "a" * 64

        def route(*reviews, blocked_at="2026-12-13T18:21:15Z"):
            snap, package = self.make()
            package["members"] = [{"id": pid(1), "digest": digest}]
            old = {"phase": "INITIAL_REVIEW", "items": [], "blocked": [
                {"propositionId": pid(1), "inputSha256": digest, "reason": "context not read"}]}
            if blocked_at:
                old["completedAt"] = blocked_at
            snap["results"] = [("old.json", old)] + [
                (f"new-{n}.json", {"phase": "INITIAL_REVIEW", "completedAt": at, "blocked": [], "items": [
                    {"propositionId": pid(1), "inputSha256": bound, "disposition": disposition, "findings": findings}]})
                for n, (at, disposition, findings, bound) in enumerate(reviews)]
            before = json.dumps(snap, sort_keys=True)
            row = improvement.plan(snap, package)["items"][0]
            self.assertEqual(json.dumps(snap, sort_keys=True), before)
            return row

        finding, later = [{"id": "f1"}], "2026-12-23T10:58:39Z"
        for disposition in ("CORRECT", "SPLIT", "MERGE", "SUPERSEDE"):
            with self.subTest(disposition=disposition):
                row = route((later, disposition, finding, digest))
                self.assertEqual(row["route"], "IMPROVE")
                block = next(o for o in row["reviewResults"] if o["disposition"] == "BLOCKED")
                self.assertEqual((block["blockedReason"], block["supersededBy"]), ("context not read", ["new-0.json"]))
        for name, reviews, at in (
                ("earlier correction", [("2026-12-12T00:00:00Z", "CORRECT", finding, digest)], "2026-12-13T18:21:15Z"),
                ("same time", [(later, "CORRECT", finding, digest)], later),
                ("undated block", [(later, "CORRECT", finding, digest)], None),
                ("other revision", [(later, "CORRECT", finding, "b" * 64)], "2026-12-13T18:21:15Z"),
                ("no finding", [(later, "CORRECT", [], digest)], "2026-12-13T18:21:15Z"),
                ("pass", [(later, "PASS", finding, digest)], "2026-12-13T18:21:15Z"),
                *((d, [(later, "CORRECT", finding, digest), ("2026-12-23T12:00:00Z", d, finding, digest)],
                   "2026-12-13T18:21:15Z") for d in ("CONFLICT", "NEEDS_HUMAN", "INCOMPLETE", "REJECT"))):
            with self.subTest(name=name):
                self.assertEqual(route(*reviews, blocked_at=at)["route"], "RECHECK")

    def test_invalid_inputs_fail_closed(self):
        from legalfactory import improvement
        snap, package = self.make()
        with self.assertRaises(ValueError):
            improvement.plan(snap, package, [pid(10)])
        snap["resultErrors"] = [{"file": "bad.json"}]
        with self.assertRaises(ValueError):
            improvement.plan(snap, package)


class RejectedRemediationRoutingTests(unittest.TestCase):
    def make(self):
        from legalfactory import quality, queue
        import datetime
        p, digest = pid(1), "a" * 64
        finding = {"id": "f1", "severity": "MAJOR", "resolution": "OPEN", "code": "MODALITY", "path": "/action"}
        item = {"propositionId": p, "inputSha256": digest, "disposition": "CORRECT", "findings": [finding]}
        result = {"phase": "INITIAL_REVIEW", "items": [item], "blocked": []}
        ref = "review/result.json"
        a = {"propositionId": p, "propositionDigest": digest, "resultReference": ref,
             "resultSha256": queue.sha(result), "dimensions": {}, "productRelevance": {}}
        aid = quality.assessment_id(a)
        q = {"propositionId": p, "propositionDigest": digest, "conflicts": [],
             "dimensions": {"correctness": "INCORRECT"}, "productRelevance": {"construction": "DIRECT"},
             "assessments": [{"id": aid, "asOf": "2026-12-14", "staleReasons": [],
                              "resultReference": ref, "findingSubcodes": [{"findingId": "f1", "subcode": "INCORRECT_INTERPRETATION"}]}]}
        rec = {"digest": digest, "lifecycle": "ACTIVE", "status": "REJECTED", "structural": "PASS",
               "graph": "PASS", "sourceDrift": []}
        snap = {"baseCommit": "c" * 40, "records": {p: rec}, "raw": {p: {}},
                "results": [(ref, result)], "resultErrors": []}
        package = {"packageId": "lp-" + "0" * 24, "members": [{"id": p, "digest": digest}]}
        projection = {"baseCommit": snap["baseCommit"], "asOf": "2026-12-14",
                      "invalidAssessments": [], "invalidResults": [], "records": [q]}
        inv = {"baseCommit": snap["baseCommit"], "summary": {"invalidResultFiles": 0, "reconciled": True},
               "records": [{"propositionId": p, "currentDigest": digest, "sourceRegistryIssues": [],
                            "unresolvedDependencies": [], "missingEvidence": {"noEvidenceRecorded": False}}]}
        files = {ref: result, quality.ASSESSMENTS + "/" + aid + ".json": a}
        return snap, package, [p], projection, inv, files.__getitem__, {"claims": []}, datetime.datetime(2026, 12, 14, tzinfo=datetime.timezone.utc)

    def test_explicit_material_finding_routes_without_mutation(self):
        from legalfactory import improvement
        import copy
        args = self.make()
        before = copy.deepcopy(args[0])
        plan = improvement.remediation_plan(*args)
        self.assertEqual(plan["counts"], {"IMPROVE": 1, "RECHECK": 0})
        self.assertEqual(plan["packages"][0]["members"], args[1]["members"])
        self.assertEqual(args[0], before)
        self.assertEqual(plan, improvement.remediation_plan(*args))
        target = plan["packages"][0]["findingTargets"][0]
        self.assertEqual(target["originFindingId"], "f1")
        self.assertEqual(target["inputDigest"], "a" * 64)
        self.assertEqual(target["observationId"], "lf-" + queue.sha(["review/result.json", pid(1), "f1"]))

    def test_finding_bound_claim_requires_complete_mapping(self):
        from legalfactory import improvement
        args = self.make()
        targets = improvement.remediation_plan(*args)["packages"][0]["findingTargets"]
        claim = {"findingTargets": targets, "fence": 3}
        target = targets[0]
        f = dict(target["finding"], resolution="OPEN", resolutionNote="Still unresolved")
        m = {k: target[k] for k in ("observationId", "originResultReference", "originResultSha256",
                                  "originFindingId", "originFindingSha256")}
        m["improvementFindingId"] = "f1"
        edit = {"propositionId": pid(1), "inputSha256": target["inputDigest"], "findings": [f],
                "findingMappings": [m]}
        result = {"items": [edit], "remediationClaim": {
            "fence": 3, "findingTargetsSha256": queue.sha(targets)}}
        improvement.validate_claim_mapping(result, claim)
        edit["findingMappings"] = []
        with self.assertRaisesRegex(ValueError, "every authorized finding"):
            improvement.validate_claim_mapping(result, claim)
        edit["findingMappings"] = [dict(m, originResultSha256="0"*64)]
        with self.assertRaisesRegex(ValueError, "provenance mismatch"):
            improvement.validate_claim_mapping(result, claim)
        result["remediationClaim"]["fence"] = 2
        with self.assertRaisesRegex(ValueError, "fence"):
            improvement.validate_claim_mapping(result, claim)

    def test_explicit_correction_targets_for_final_review(self):
        p = pid(1)
        f = {"id": "f1", "code": "MODALITY", "path": "/action", "severity": "MAJOR",
             "resolution": "OPEN", "explanation": "Original issue"}
        g = dict(f, id="f2", resolution="RESOLVED", explanation="Rewritten explanation",
                 resolutionNote="Proposed correction", resolutionEvidence=["e1"])
        origin = {"phase": "INITIAL_REVIEW", "completedAt": "2026-12-10T10:00:00Z",
                  "items": [{"propositionId": p, "inputSha256": "a"*64, "findings": [f]}]}
        ref = queue.RESULTS + "/origin.json"
        m = {"observationId": "lf-" + queue.sha([ref, p, "f1"]),
             "originResultReference": ref, "originResultSha256": queue.sha(origin),
             "originFindingId": "f1", "originFindingSha256": queue.sha(f),
             "improvementFindingId": "f2"}
        edit = {"propositionId": p, "inputSha256": "a"*64, "outputSha256": "b"*64,
                "disposition": "CORRECT", "changeKind": "SUBSTANTIVE", "findings": [g],
                "findingMappings": [m]}
        correction = {"phase": "IMPROVEMENT", "completedAt": "2026-12-10T11:00:00Z", "items": [edit]}
        improvements = [("correction.json", correction)]
        entries = [("origin.json", origin)] + improvements
        targets = queue.final_review_finding_targets(p, "b"*64, entries, improvements)
        self.assertEqual(len(targets), 1)
        self.assertEqual(targets[0]["mappingBasis"], "EXPLICIT_IMPROVEMENT_MAPPING")
        self.assertEqual(targets[0]["observationId"], m["observationId"])
        edit["findingMappings"] = [dict(m, originFindingSha256="0"*64)]
        self.assertEqual(queue.final_review_finding_targets(p, "b"*64, entries, improvements), [])

    def test_future_domain_gap_does_not_block_independent_construction_correction(self):
        from legalfactory import improvement, quality, queue
        for scope in ("future", "core", "construction", "unread", "finding"):
            with self.subTest(scope=scope):
                args = self.make()
                snap, package, selected, projection, inv, read, ledger, now = args
                q = projection["records"][0]["assessments"][0]
                files = read.__self__
                a = files.pop(quality.ASSESSMENTS + "/" + q["id"] + ".json")
                result = files[q["resultReference"]]
                item = result["items"][0]
                a["productRelevance"]["future-domain"] = {"missingSources": ["future-text"]}
                if scope == "core":
                    a["dimensions"]["correctness"] = {"missingSources": ["future-text"]}
                elif scope == "construction":
                    a["productRelevance"]["construction"] = {"missingSources": ["future-text"]}
                elif scope == "unread":
                    item["unreadSources"] = ["future-text"]
                elif scope == "finding":
                    item["findings"][0]["missingSource"] = "future-text"
                a["resultSha256"] = queue.sha(result)
                q["id"] = quality.assessment_id(a)
                files[quality.ASSESSMENTS + "/" + q["id"] + ".json"] = a
                plan = improvement.remediation_plan(*args)
                row = plan["items"][0]
                self.assertEqual(row["route"], "IMPROVE" if scope == "future" else "RECHECK")
                self.assertEqual(row["findings"][0]["remediationEligible"], scope == "future")
                self.assertEqual(bool(plan["packages"]), scope == "future")
                self.assertTrue(all(b["requiresIndependentReview"] for b in row["sourceBlockers"]))
                self.assertEqual(all(b["blocksConstructionCorrection"] for b in row["sourceBlockers"]),
                                 scope != "future")

    def explained(self, disposition="REJECT", outcome="JUSTIFIED_DIFFERENCE", stale=("TEMPORAL_COVERAGE_UNKNOWN",),
                  **entry):
        """A dateless record with one correction and one adverse review, explained by a reconciliation."""
        from legalfactory import history_reconciliation, quality
        args = self.make()
        snap, _, selected, projection, _, read, _, _ = args
        files, q = read.__self__, projection["records"][0]
        q["productRelevance"]["construction"] = "UNKNOWN"
        a = q["assessments"][0]
        sidecar = files.pop(quality.ASSESSMENTS + "/" + a["id"] + ".json")
        sidecar["productRelevance"]["construction"] = {"value": "DIRECT", "missingSources": ["act-2025"]}
        a.update({"id": quality.assessment_id(sidecar), "asOf": "2026-12-13", "staleReasons": list(stale)})
        files[quality.ASSESSMENTS + "/" + a["id"] + ".json"] = sidecar
        adverse = {"phase": "INITIAL_REVIEW", "blocked": [], "items": [
            {"propositionId": selected[0], "inputSha256": "a" * 64, "disposition": disposition, "findings": []}]}
        name = "adverse.json"
        adverse_ref = queue.RESULTS + "/" + name
        snap["results"].append((name, adverse))
        record = {"outcome": outcome, "conclusion": "The reviews used different scopes.",
                  "target": {"propositionId": selected[0], "propositionDigest": "a" * 64,
                             "results": [{"reference": a["resultReference"]}, {"reference": adverse_ref}]}}
        files[history_reconciliation.DIRECTORY + "/hr-1.json"] = record
        projection["historyReconciliations"] = {"entries": [
            dict({"id": "hr-1", "targetSha256": "t", "authenticated": True, "current": True}, **entry)]}
        return args

    def test_explained_disagreement_routes_a_dateless_record_for_planning_only(self):
        from legalfactory import improvement
        import copy
        for disposition in ("REJECT", "INCOMPLETE"):
            with self.subTest(disposition=disposition):
                args = self.explained(disposition)
                before = copy.deepcopy(args[0])
                row = improvement.remediation_plan(*args)["items"][0]
                self.assertEqual((row["route"], row["reasons"]), ("IMPROVE", []))
                self.assertEqual(row["historyReconciliations"], ["hr-1"])
                self.assertEqual(row["planningOnlyAssessments"], [args[3]["records"][0]["assessments"][0]["id"]])
                # Neither the record, the projection nor its retrieval changes; open gaps stay visible.
                self.assertEqual(args[0], before)
                self.assertFalse(row["retrievalPromotionAuthorized"])
                self.assertEqual(row["constructionRelevance"], "UNKNOWN")
                self.assertEqual([b["source"] for b in row["sourceBlockers"]], ["act-2025"])

    def test_explained_route_requires_an_authenticated_current_verified_explanation(self):
        from legalfactory import improvement
        for change in ({"authenticated": False}, {"current": False}, {"outcome": "UNRESOLVED"},
                       {"disposition": "CONFLICT"}, {"disposition": "NEEDS_HUMAN"},
                       {"stale": ("SOURCE_CHANGED",)},
                       {"stale": ("TEMPORAL_COVERAGE_UNKNOWN", "PROPOSITION_CHANGED")}):
            with self.subTest(change=change):
                plan = improvement.remediation_plan(*self.explained(**change))
                self.assertEqual(plan["counts"]["IMPROVE"], 0)
                self.assertFalse(plan["packages"])
        with self.subTest("missing report"):
            args = self.explained()
            del args[3]["historyReconciliations"]
            self.assertEqual(improvement.remediation_plan(*args)["counts"]["IMPROVE"], 0)

    def test_disputed_explanations_and_unexplained_adverse_reviews_block(self):
        from legalfactory import history_reconciliation, improvement
        args = self.explained()
        files = args[5].__self__
        first = files[history_reconciliation.DIRECTORY + "/hr-1.json"]
        files[history_reconciliation.DIRECTORY + "/hr-2.json"] = dict(first, conclusion="A different reading.")
        entries = args[3]["historyReconciliations"]["entries"]
        entries.append(dict(entries[0], id="hr-2"))
        self.assertEqual(improvement.remediation_plan(*args)["counts"]["IMPROVE"], 0)
        args = self.explained()
        other = {"phase": "FINAL_REVIEW", "blocked": [], "items": [
            {"propositionId": pid(1), "inputSha256": "a" * 64, "disposition": "REJECT", "findings": []}]}
        args[0]["results"].append(("other.json", other))
        row = improvement.remediation_plan(*args)["items"][0]
        self.assertEqual(row["reasons"], ["UNRESOLVED_REVIEW_DISPOSITION"])

    def test_later_correction_supersedes_an_old_block_of_a_rejected_record(self):
        from legalfactory import improvement
        for corrected_at, expected in (("2026-12-14T09:00:00Z", []), ("2026-12-12T09:00:00Z", ["BLOCKED_REVIEW"]),
                                       (None, ["BLOCKED_REVIEW"])):
            with self.subTest(corrected_at=corrected_at):
                args = self.make()
                correction = dict(args[0]["results"][0][1])
                if corrected_at:
                    correction["completedAt"] = corrected_at
                blocked = {"phase": "INITIAL_REVIEW", "completedAt": "2026-12-13T09:00:00Z", "items": [], "blocked": [
                    {"propositionId": pid(1), "inputSha256": "a" * 64, "reason": "deferred"}]}
                args[0]["results"] = [(args[0]["results"][0][0], correction), ("review/blocked.json", blocked)]
                row = improvement.remediation_plan(*args)["items"][0]
                self.assertEqual(row["reasons"], expected)
                self.assertEqual([b["blockedReason"] for b in row["supersededBlockedReviews"]],
                                 [] if expected else ["deferred"])

    def test_explained_source_gaps_bind_the_improvement(self):
        from legalfactory import improvement
        plan = improvement.remediation_plan(*self.explained())
        self.assertEqual(plan["items"][0]["openSourceGaps"], ["act-2025"])
        targets = plan["packages"][0]["findingTargets"]
        self.assertEqual([t["openSourceGaps"] for t in targets], [["act-2025"]])
        claim = {"fence": 7, "findingTargets": targets}
        target = targets[0]
        item = {"propositionId": pid(1), "inputSha256": "a" * 64,
                "findings": [dict(target["finding"], resolutionNote="Still open.")],
                "findingMappings": [dict({k: target[k] for k in (
                    "observationId", "originResultReference", "originResultSha256", "originFindingId",
                    "originFindingSha256")}, improvementFindingId="f1")]}
        result = {"remediationClaim": {"fence": 7, "findingTargetsSha256": queue.sha(targets)}, "items": [item]}
        with self.assertRaisesRegex(ValueError, "open source gap.*act-2025"):
            improvement.validate_claim_mapping(result, claim)
        for account in ({"unreadSources": ["act-2025"]}, {"notes": "act-2025: read article 4 (p-1)."}):
            with self.subTest(account=account):
                improvement.validate_claim_mapping(dict(result, items=[dict(item, **account)]), claim)
        # Records that do not use an explanation keep their existing targets and hashes.
        ordinary = improvement.remediation_plan(*self.make())["packages"][0]["findingTargets"]
        self.assertNotIn("openSourceGaps", ordinary[0])

    def test_current_unexplained_conclusion_that_contradicts_an_explained_one_blocks(self):
        from legalfactory import improvement, quality
        for value, expected in (("INCORRECT", "IMPROVE"), ("CORRECT", "RECHECK")):
            with self.subTest(value=value):
                args = self.explained()
                snap, _, _, projection, _, read, _, _ = args
                files, assessments = read.__self__, projection["records"][0]["assessments"]
                old = files.pop(quality.ASSESSMENTS + "/" + assessments[0]["id"] + ".json")
                old["dimensions"]["correctness"] = {"value": "INCORRECT", "missingSources": []}
                assessments[0]["id"] = quality.assessment_id(old)
                files[quality.ASSESSMENTS + "/" + assessments[0]["id"] + ".json"] = old
                result = {"phase": "FINAL_REVIEW", "blocked": [], "items": [
                    {"propositionId": pid(1), "inputSha256": "a" * 64, "disposition": "PASS", "findings": []}]}
                new = dict(old, resultReference="review/new.json", resultSha256=queue.sha(result), productRelevance={},
                           dimensions={"correctness": {"value": value, "missingSources": []}})
                new_id = quality.assessment_id(new)
                files.update({"review/new.json": result, quality.ASSESSMENTS + "/" + new_id + ".json": new})
                assessments.append({"id": new_id, "asOf": projection["asOf"], "staleReasons": [],
                                    "resultReference": "review/new.json", "findingSubcodes": []})
                row = improvement.remediation_plan(*args)["items"][0]
                self.assertEqual(row["route"], expected)
                self.assertEqual("ASSESSMENT_CONFLICT" in row["reasons"], expected == "RECHECK")

    def test_contextual_legal_defect_routes_without_retrieval_promotion(self):
        from legalfactory import improvement
        args = self.make()
        args[3]["records"][0]["productRelevance"]["construction"] = "CONTEXTUAL"
        plan = improvement.remediation_plan(*args)
        self.assertEqual(plan["counts"]["IMPROVE"], 1)
        self.assertFalse(plan["items"][0]["retrievalPromotionAuthorized"])

    def test_source_blocker_lifecycle(self):
        import copy
        from legalfactory import improvement, source_recheck, quality, queue
        args = list(self.make())
        snap, package, selected, projection, inv, read, ledger, now = args
        pid_ = selected[0]
        q = projection["records"][0]
        old_ref = q["assessments"][0]["resultReference"]
        old = copy.deepcopy(read(old_ref))
        old["actor"] = {"sessionId": "prior-reviewer"}
        old["completedAt"] = "2026-12-13T10:00:00Z"
        old["items"][0]["disposition"] = "INCOMPLETE"
        old["items"][0]["unreadSources"] = ["act-2025"]
        old["items"][0]["findings"][0]["path"] = "/action"
        old_sidecar = copy.deepcopy(read(quality.ASSESSMENTS + "/" + q["assessments"][0]["id"] + ".json"))
        old_sidecar["resultSha256"] = queue.sha(old)
        old_id = quality.assessment_id(old_sidecar)
        q["assessments"][0]["id"] = old_id
        files = {old_ref: old, quality.ASSESSMENTS + "/" + old_id + ".json": old_sidecar}
        args[5] = files.__getitem__
        snap["results"] = [(old_ref, old)]
        source = "act-2025"
        snap["sources"] = {source: {"sha256": "b" * 64}}
        index = {source: "c" * 64}
        self.assertFalse(improvement.remediation_plan(*args)["recheckPackages"])
        blocked = improvement.remediation_plan(*args, indexed_sources=index)
        self.assertEqual(blocked["counts"]["RECHECK"], 1)
        self.assertEqual(len(blocked["recheckPackages"]), 1)
        self.assertFalse(blocked["packages"])
        self.assertEqual(blocked, improvement.remediation_plan(*args, indexed_sources=index))
        discovery_args = list(args)
        discovery_args[1:3] = [None, None]
        discovered = improvement.remediation_plan(*discovery_args, indexed_sources=index)
        self.assertEqual(discovered["recheckPackages"], blocked["recheckPackages"])
        self.assertFalse(discovered["packages"])
        self.assertEqual(discovered, improvement.remediation_plan(*discovery_args, indexed_sources=index))
        ledger["claims"] = [{"packageId": blocked["recheckPackages"][0]["packageId"], "state": "COMPLETE",
                             "members": package["members"]}]
        self.assertFalse(improvement.remediation_plan(*args, indexed_sources=index)["recheckPackages"])
        new_ref = "review/recheck.json"
        new = copy.deepcopy(old)
        new["actor"]["sessionId"] = "independent-recheck"
        new["completedAt"] = "2026-12-14T10:00:00Z"
        new["sourceSnapshot"] = [{"sourceId": source, "sourceSha256": "b" * 64}]
        item = new["items"][0]
        item["disposition"] = "CORRECT"
        item.pop("unreadSources")
        passage = "p-" + "0" * 24
        item["passages"] = [{"passageId": passage, "outcome": "YIELDED_CLAIMS"}]
        new_sidecar = copy.deepcopy(old_sidecar)
        new_sidecar.update({"resultReference": new_ref, "resultSha256": queue.sha(new),
                            "sourceDigests": {source: "b" * 64},
                            "findingSubcodes": [{"findingId": "f1", "subcode": "INCORRECT_INTERPRETATION"}],
                            "sourceRechecks": [{"resultReference": old_ref, "resultSha256": queue.sha(old),
                                                 "sourceIds": [source], "reviewedBlockers": [source],
                                                 "findingMap": {"f1": "f1"}, "rationale": "Read the authoritative source."}]})
        self.assertFalse(source_recheck.validate_links(new_sidecar, new, item, {old_ref: old},
                                                        {passage: source}, snap["raw"]))
        invalid = copy.deepcopy(new_sidecar)
        invalid["sourceRechecks"][0]["findingMap"] = {}
        with self.assertRaises(ValueError):
            source_recheck.validate_links(invalid, new, item, {old_ref: old}, {passage: source}, snap["raw"])
        new_id = quality.assessment_id(new_sidecar)
        files.update({new_ref: new, quality.ASSESSMENTS + "/" + new_id + ".json": new_sidecar})
        q["assessments"].append(dict(q["assessments"][0], id=new_id, resultReference=new_ref))
        snap["results"].append((new_ref, new))
        eligible = improvement.remediation_plan(*args, indexed_sources=index)
        self.assertEqual(eligible["counts"]["IMPROVE"], 1)
        self.assertEqual(len(eligible["items"][0]["findings"]), 1)
        discovery = improvement.remediation_plan(*discovery_args, indexed_sources=index)
        self.assertFalse(discovery["packages"])
        self.assertFalse(discovery["recheckPackages"])
        self.assertFalse(eligible["recheckPackages"])
        self.assertEqual(old["items"][0]["unreadSources"], [source])

    def test_recheck_covers_blockers_named_only_in_the_old_assessment(self):
        import copy
        from legalfactory import improvement, source_recheck, quality, queue
        args = list(self.make())
        snap, _, selected, projection, _, read, _, _ = args
        q = projection["records"][0]
        old_ref = q["assessments"][0]["resultReference"]
        source, extra, passage = "act-2025", "Corpus-wide duplicate check.", "p-" + "0" * 24
        old = copy.deepcopy(read(old_ref))
        old["actor"] = {"sessionId": "prior-reviewer"}
        old["completedAt"] = "2026-12-13T10:00:00Z"
        old["items"][0].update({"disposition": "INCOMPLETE", "unreadSources": [source]})
        old["items"][0]["findings"][0]["path"] = "/action"
        old_sidecar = copy.deepcopy(read(quality.ASSESSMENTS + "/" + q["assessments"][0]["id"] + ".json"))
        old_sidecar["resultSha256"] = queue.sha(old)
        old_sidecar["productRelevance"]["construction"] = {"value": "DIRECT", "missingSources": [extra]}
        new_ref = "review/recheck.json"
        new = copy.deepcopy(old)
        new["actor"]["sessionId"] = "independent-recheck"
        new["completedAt"] = "2026-12-14T10:00:00Z"
        new["sourceSnapshot"] = [{"sourceId": source, "sourceSha256": "b" * 64}]
        item = new["items"][0]
        item["disposition"] = "CORRECT"
        item.pop("unreadSources")
        item["passages"] = [{"passageId": passage, "outcome": "YIELDED_CLAIMS"}]
        new_sidecar = copy.deepcopy(old_sidecar)
        new_sidecar["productRelevance"]["construction"]["missingSources"] = []
        new_sidecar.update({"resultReference": new_ref, "resultSha256": queue.sha(new),
                            "sourceDigests": {source: "b" * 64},
                            "findingSubcodes": [{"findingId": "f1", "subcode": "INCORRECT_INTERPRETATION"}]})
        old_id = quality.assessment_id(old_sidecar)
        snap["results"] = [(old_ref, old), (new_ref, new)]
        original = dict(q["assessments"][0], id=old_id)

        def sidecar(labels):
            return dict(new_sidecar, sourceRechecks=[{
                "resultReference": old_ref, "resultSha256": queue.sha(old), "sourceIds": [source],
                "reviewedBlockers": labels, "findingMap": {"f1": "f1"}, "rationale": "Read the source."}])

        def validate(labels, assessment=None):
            return source_recheck.validate_links(assessment or sidecar(labels), new, item, {old_ref: old},
                                                 {passage: source}, snap["raw"])

        def plan(labels):
            a = sidecar(labels)
            new_id = quality.assessment_id(a)
            args[5] = {old_ref: old, new_ref: new, quality.ASSESSMENTS + "/" + old_id + ".json": old_sidecar,
                       quality.ASSESSMENTS + "/" + new_id + ".json": a}.__getitem__
            q["assessments"] = [original, dict(original, id=new_id, resultReference=new_ref)]
            return improvement.remediation_plan(*args, indexed_sources={source: "c" * 64})["items"][0]["route"]

        # One link can satisfy both the submission check and the remediation plan.
        self.assertFalse(validate([source, extra]))
        self.assertEqual(plan([source, extra]), "IMPROVE")
        # Leaving out the assessment's own blocker is valid history, but clears nothing.
        self.assertFalse(validate([source]))
        self.assertEqual(plan([source]), "RECHECK")
        # A review blocker can never be left out, and the recheck may not carry a gap itself.
        with self.assertRaises(ValueError):
            validate([extra])
        incomplete = sidecar([source, extra])
        incomplete["productRelevance"] = {"construction": dict(
            new_sidecar["productRelevance"]["construction"], missingSources=[extra])}
        with self.assertRaises(ValueError):
            validate(None, incomplete)

    def test_stale_rejected_assessment_keeps_source_recheck_but_never_edit(self):
        # Reproduce the stale-but-digest-matching LR7-D handoff boundary:
        # newly indexed source evidence is a review target, not a correction.
        import copy
        from legalfactory import improvement, quality, queue
        args = self.make()
        snap, package, selected, projection, inv, read, ledger, now = args
        q = projection["records"][0]
        assessment = q["assessments"][0]
        files = read.__self__
        old = files.pop(quality.ASSESSMENTS + "/" + assessment["id"] + ".json")
        result = files[assessment["resultReference"]]
        source = "act-2025"
        result["items"][0]["unreadSources"] = [source]
        old["resultSha256"] = queue.sha(result)
        assessment["id"] = quality.assessment_id(old)
        files[quality.ASSESSMENTS + "/" + assessment["id"] + ".json"] = old
        assessment["staleReasons"] = ["TEMPORAL_VERIFICATION_UNKNOWN"]
        projection["asOf"] = "2026-12-21"
        q["productRelevance"]["construction"] = "UNKNOWN"
        snap["sources"] = {source: {"sha256": "b" * 64}}
        snap["records"][selected[0]]["reasons"] = ["restricted rejected record"]
        snap["results"].append(("review/incomplete.json", {
            "phase": "INITIAL_REVIEW", "blocked": [],
            "items": [{"propositionId": selected[0], "inputSha256": "a" * 64,
                       "disposition": "INCOMPLETE", "findings": []}],
        }))
        indexed = {source: "c" * 64}
        before = copy.deepcopy((snap, projection, files, ledger))
        ordinary = improvement.plan(snap, package, selected)
        plan = improvement.remediation_plan(*args, indexed_sources=indexed)
        self.assertEqual(ordinary["counts"]["EXCLUDED"], 1)
        self.assertEqual(ordinary["packages"], [])
        self.assertEqual(plan["counts"], {"IMPROVE": 0, "RECHECK": 1})
        self.assertEqual(plan["packages"], [])
        row = plan["items"][0]
        self.assertIn("NO_CURRENT_ASSESSMENT", row["reasons"])
        self.assertIn("UNRESOLVED_REVIEW_DISPOSITION", row["reasons"])
        self.assertEqual(row["findings"], [])
        self.assertFalse(row["retrievalPromotionAuthorized"])
        self.assertEqual(len(plan["recheckPackages"]), 1)
        recheck = plan["recheckPackages"][0]
        self.assertEqual(recheck["members"], package["members"])
        self.assertEqual(recheck["assessmentAsOf"], projection["asOf"])
        self.assertEqual(row["recheckTargets"][0]["resultSha256"], old["resultSha256"])
        self.assertEqual(row["recheckTargets"][0]["sources"], [{
            "sourceId": source, "sourceSha256": "b" * 64, "indexSha256": "c" * 64}])
        self.assertEqual((snap, projection, files, ledger), before)
        # A conflicting live lease prevents even the otherwise eligible recheck.
        ledger["claims"] = [{"state": "CLAIMED", "expiresAt": "2026-12-22T00:00:00Z",
                             "members": package["members"]}]
        blocked = improvement.remediation_plan(*args, indexed_sources=indexed)
        self.assertIn("LIVE_OR_BLOCKED_CLAIM", blocked["items"][0]["reasons"])
        self.assertEqual(blocked["packages"], [])
        self.assertEqual(blocked["recheckPackages"], [])

    def test_discovery_empty_cohort_and_partial_arguments(self):
        from legalfactory import improvement
        args = list(self.make())
        args[1] = None
        with self.assertRaises(ValueError):
            improvement.remediation_plan(*args)
        args[2] = None
        args[0]["records"] = {}
        args[3]["records"] = []
        args[4]["records"] = []
        plan = improvement.remediation_plan(*args)
        self.assertEqual(plan["items"], [])
        self.assertEqual(plan["packages"], [])
        self.assertEqual(plan["recheckPackages"], [])

    def test_exact_source_candidate_and_deterministic_batch(self):
        from legalfactory import source_recheck
        sources = {"act-2025": {"sha256": "a" * 64}, "act": {"sha256": "b" * 64}}
        index = {"act-2025": "c" * 64, "act": "d" * 64}
        self.assertEqual(source_recheck.candidate_sources(["Need act-2025 Art 2"], {}, sources, index),
                         [{"sourceId": "act-2025", "sourceSha256": "a" * 64, "indexSha256": "c" * 64}])
        self.assertFalse(source_recheck.candidate_sources(["unidentified legislation"], {}, sources, index))
        items = [{"id": pid(n), "currentDigest": "a" * 64, "recheckTargets": [{"sourceId": "act"}]}
                 for n in range(1, 23)]
        packs = source_recheck.packages(items, "source-recheck", "2026-12-14")
        self.assertEqual([len(p["members"]) for p in packs], [10, 10, 2])
        self.assertEqual(packs, source_recheck.packages(items, "source-recheck", "2026-12-14"))

    def test_refuses_stale_conflicting_scope_only_missing_source_and_claims(self):
        from legalfactory import improvement
        for defect in ("stale", "conflict", "missing", "claim", "unassessed", "blocked", "scope_finding"):
            with self.subTest(defect=defect):
                args = self.make()
                snap, package, selected, projection, inv, read, ledger, now = args
                q = projection["records"][0]
                if defect == "stale":
                    package["members"][0]["digest"] = "b" * 64
                elif defect == "conflict":
                    q["conflicts"] = [{"dimension": "correctness"}]
                elif defect == "missing":
                    inv["records"][0]["sourceRegistryIssues"] = ["missing"]
                elif defect == "claim":
                    ledger["claims"] = [{"state": "CLAIMED", "expiresAt": "2026-12-15T00:00:00Z",
                                         "members": package["members"]}]
                elif defect == "unassessed":
                    q["assessments"][0]["staleReasons"] = ["POLICY_CHANGED"]
                elif defect == "blocked":
                    snap["results"].append(("blocked", {"phase": "INITIAL_REVIEW", "items": [],
                                                         "blocked": [{"propositionId": selected[0]}]}))
                elif defect == "scope_finding":
                    q["assessments"][0]["findingSubcodes"][0]["subcode"] = "OUTSIDE_PRODUCT_SCOPE"
                plan = improvement.remediation_plan(*args)
                self.assertEqual(plan["counts"]["RECHECK"], 1)
                self.assertEqual(plan["packages"], [])


class RestoredResultTests(unittest.TestCase):
    def test_only_the_exact_restored_result_and_defect_are_accepted(self):
        import importlib.util
        spec = importlib.util.spec_from_file_location("legal_factory_restored", HERE / "legal-factory.py")
        cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cli)
        root = HERE.parent
        (path, _), = cli.RESTORED_RESULTS.items()
        known = {"code": "REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED", "resultPath": path}
        self.assertTrue(cli.restored_result_blocker(root, known))
        self.assertFalse(cli.restored_result_blocker(root, dict(known, code="SOURCE_SNAPSHOT_DIGEST_CHANGED")))
        self.assertFalse(cli.restored_result_blocker(root, dict(known, resultPath=path.replace("rv1", "rv2"))))
        self.assertFalse(cli.restored_result_blocker(root, {"code": known["code"], "assessmentPath": path}))
        with tempfile.TemporaryDirectory() as other:
            changed = pathlib.Path(other) / path
            changed.parent.mkdir(parents=True)
            changed.write_bytes((root / path).read_bytes() + b" ")
            self.assertFalse(cli.restored_result_blocker(pathlib.Path(other), known))


if __name__ == "__main__":
    unittest.main()

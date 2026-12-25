"""Exact, checkout-free Git comparisons for the trusted merge-queue worker.

The bare object store is private to one worker. Fetch only pinned commits, with
blob filtering; no source checkout, hooks, attributes, diff drivers or code run.
The GitHub tree API independently materializes the tree before publication.
"""
import base64
import hashlib
from collections import OrderedDict
from functools import wraps
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time
import urllib.request

SHA = re.compile(r"[0-9a-f]{40}\Z")
MAX_OUTPUT = 64 * 1024 * 1024
MAX_PINNED_BLOB_READS = 256


class GitUnavailable(ValueError):
    """The exact local comparison could not be established."""


class PinnedBlobUnavailable(GitUnavailable):
    """Fixed diagnostic phase for the authenticated pinned-object path."""

    def __init__(self, phase):
        self.phase = phase
        super().__init__("pinned blob materialization unavailable")


def check(condition, reason):
    if not condition:
        raise GitUnavailable(reason)


def bound(name, default, low, high):
    try:
        return max(low, min(high, int(os.environ.get(name) or default)))
    except ValueError:
        return default


def oid(value):
    check(isinstance(value, str) and SHA.fullmatch(value), "invalid Git object identity")
    return value


def path_name(raw):
    try:
        path = raw.decode("utf-8")
    except UnicodeError as error:
        raise GitUnavailable("non-UTF-8 Git path") from error
    check(all(part not in ("", ".", "..") for part in path.split("/")), "invalid Git path")
    return path


def raw_diff(raw, limit):
    records = raw.split(b"\0")
    check(records[-1] == b"" and (len(records) - 1) % 2 == 0, "malformed raw Git diff")
    check((len(records) - 1) // 2 <= limit, "local Git comparison exceeds file bound")
    changes = []
    seen = set()
    for i in range(0, len(records) - 1, 2):
        fields = records[i].decode("ascii").split()
        check(len(fields) == 5 and fields[0].startswith(":"), "malformed Git diff entry")
        old_mode, mode = fields[0][1:], fields[1]
        old_sha, sha = oid(fields[2]), oid(fields[3])
        status = fields[4]
        path = path_name(records[i + 1])
        check(path not in seen, "duplicate Git diff path")
        seen.add(path)
        # Disabling rename similarity deliberately reports both endpoints as
        # delete/add, including edited renames, without fetching their blobs.
        # Existing admission rejects every deletion and non-regular mode.
        check(status in ("A", "D", "M", "T"), "unexpected Git diff status")
        changes.append({"filename": path, "status": {"A": "added", "D": "removed",
                        "M": "modified", "T": "type_changed"}[status], "sha": sha,
                        "old_sha": old_sha, "old_mode": old_mode, "mode": mode})
    return changes



def profile_git(operation):
    """Record fixed-name aggregate timings, never arguments or subprocess output."""
    def decorate(function):
        @wraps(function)
        def timed(self, *args, **kwargs):
            family = operation
            if family == "command":
                family = "command:" + (args[0] if args and args[0] in {
                    "init", "config", "fetch", "cat-file", "rev-parse", "ls-tree", "diff-tree",
                    "merge-base", "rev-list", "read-tree", "hash-object", "update-index", "write-tree"
                } else "other")
            started = time.monotonic()
            outcome = "success"
            try:
                return function(self, *args, **kwargs)
            except BaseException:
                outcome = "failure"
                raise
            finally:
                elapsed = max(0, time.monotonic() - started)
                row = self.timings.setdefault(family, {"calls": 0, "seconds": 0.0, "maxSeconds": 0.0,
                                                       "outcomes": {"success": 0, "failure": 0}})
                row["calls"] += 1
                row["seconds"] += elapsed
                row["maxSeconds"] = max(row["maxSeconds"], elapsed)
                row["outcomes"][outcome] += 1
        return timed
    return decorate


class ImmutableBytesCache:
    """Worker-local LRU of verified immutable bytes, bounded by entries and size."""

    def __init__(self, max_entries=256, max_bytes=16 * 1024 * 1024):
        self.items = OrderedDict()
        self.bytes = 0
        self.max_entries = max_entries
        self.max_bytes = max_bytes

    def get(self, key):
        if key not in self.items:
            return None
        self.items.move_to_end(key)
        return self.items[key]

    def put(self, key, value):
        if len(value) > self.max_bytes:
            return
        old = self.items.pop(key, None)
        if old is not None:
            self.bytes -= len(old)
        self.items[key] = value
        self.bytes += len(value)
        while len(self.items) > self.max_entries or self.bytes > self.max_bytes:
            _, old = self.items.popitem(last=False)
            self.bytes -= len(old)


class GitStore:
    def __init__(self, remote, token="", *, max_files=None, timeout=None, max_mib=None,
                 pinned_blob_reader=None):
        self.temp = tempfile.TemporaryDirectory(prefix="flie-queue-git-")
        self.root = Path(self.temp.name)
        self.gitdir = self.root / "objects.git"
        self.remote = remote
        self.token = token
        self.max_files = max_files if max_files is not None else bound("QUEUE_GIT_MAX_FILES", 10000, 300, 50000)
        self.timeout = timeout if timeout is not None else bound("QUEUE_GIT_TIMEOUT", 90, 10, 300)
        self.max_mib = max_mib if max_mib is not None else bound("QUEUE_GIT_MAX_MIB", 512, 64, 4096)
        self.commits = set()
        self.comparisons = OrderedDict()
        self.combined_trees = OrderedDict()
        self.tree_entries = ImmutableBytesCache()
        self.blob_bytes = ImmutableBytesCache()
        self.navigation_snapshot = None
        self.fetches = 0
        self.pinned_blob_reader = pinned_blob_reader
        self.pinned_blob_reads = 0
        self.timings = {}
        self.cache_hits = {"compare": 0, "combined_tree": 0, "tree_entries": 0, "blob_bytes": 0}
        self.run("init", "--bare", "--template=", str(self.gitdir), init=True)
        self.run("config", "remote.origin.url", remote)
        self.run("config", "remote.origin.promisor", "true")
        self.run("config", "remote.origin.partialclonefilter", "blob:none")
        self.run("config", "gc.auto", "0")

    def timing_snapshot(self):
        return {"operations": {name: {"calls": row["calls"], "seconds": round(row["seconds"], 3),
                                     "maxSeconds": round(row["maxSeconds"], 3), "outcomes": dict(row["outcomes"])}
                               for name, row in sorted(self.timings.items())},
                "cacheHits": dict(self.cache_hits), "fetches": self.fetches,
                "immutableCacheBytes": {"treeEntries": self.tree_entries.bytes, "blobs": self.blob_bytes.bytes}}

    def close(self):
        self.temp.cleanup()

    @profile_git("command")
    def run(self, *args, data=None, index=None, fetch=False, init=False, negotiate=True):
        # Do not inherit Git configuration, credential helpers, hooks, replace
        # refs, alternate object stores, or runner secrets other than fetch auth.
        env = {"PATH": os.environ.get("PATH", os.defpath), "HOME": str(self.root),
               "LC_ALL": "C", "GIT_CONFIG_NOSYSTEM": "1", "GIT_CONFIG_GLOBAL": os.devnull,
               "GIT_TERMINAL_PROMPT": "0", "GIT_NO_REPLACE_OBJECTS": "1",
               "GIT_NO_LAZY_FETCH": "1", "GIT_OPTIONAL_LOCKS": "0"}
        if index is not None:
            env["GIT_INDEX_FILE"] = str(index)
        if fetch and self.token:
            # Never include credentials in a command line, URL, stderr or notice.
            auth = base64.b64encode(("x-access-token:" + self.token).encode()).decode()
            env.update(GIT_CONFIG_COUNT="1", GIT_CONFIG_KEY_0="http.extraHeader",
                       GIT_CONFIG_VALUE_0="AUTHORIZATION: basic " + auth)
        command = ["git", "--no-replace-objects", "--literal-pathspecs",
                   "-c", "core.hooksPath=" + os.devnull, "-c", "protocol.ext.allow=never"]
        if not negotiate:
            command += ["-c", "fetch.negotiationAlgorithm=noop"]
        if not init:
            command += ["--git-dir=" + str(self.gitdir)]
        try:
            with tempfile.TemporaryFile(dir=self.root) as output:
                result = subprocess.run(command + list(args), input=data, stdout=output,
                                        stderr=subprocess.DEVNULL, env=env, cwd=self.root,
                                        timeout=self.timeout, check=False)
                check(result.returncode == 0, "local Git operation failed: " + args[0])
                check(output.tell() <= MAX_OUTPUT, "local Git output exceeds byte bound")
                output.seek(0)
                return output.read()
        except (OSError, subprocess.SubprocessError) as error:
            raise GitUnavailable("local Git operation unavailable: " + args[0]) from error

    def ensure(self, sha):
        oid(sha)
        if sha in self.commits:
            return
        try:
            kind = self.run("cat-file", "-t", sha).strip()
        except GitUnavailable:
            check(self.fetches < 128, "local Git fetch count exceeds worker bound")
            self.fetches += 1
            command = ("fetch", "--no-tags", "--no-recurse-submodules", "--no-auto-gc",
                       "--filter=blob:none", "origin", sha + ":refs/queue/objects/" + sha)
            try:
                self.run(*command, fetch=True)
            except GitUnavailable:
                # One retry: a single failed transfer otherwise removes a PR from its group.
                check(self.fetches < 128, "local Git fetch count exceeds worker bound")
                self.fetches += 1
                self.run(*command, fetch=True)
            kind = self.run("cat-file", "-t", sha).strip()
        check(kind == b"commit", "requested Git object is not a commit")
        check(self.run("rev-parse", "--is-shallow-repository").strip() == b"false",
              "local Git history is shallow")
        # Refuse further use of an oversized object store, even on a cache hit.
        size = sum(p.stat().st_size for p in (self.gitdir / "objects").rglob("*") if p.is_file())
        check(size <= self.max_mib * 1024 * 1024, "local Git object store exceeds byte bound")
        self.commits.add(sha)

    def tree(self, sha):
        self.ensure(sha)
        return oid(self.run("rev-parse", "--verify", sha + "^{tree}").decode().strip())

    def entries(self, tree):
        oid(tree)
        result = {}
        raw = self.tree_entries.get(tree)
        cached = raw is not None
        if not cached:
            raw = self.run("ls-tree", "-z", tree)
        check(raw.endswith(b"\0") or not raw, "malformed Git tree listing")
        for record in raw.split(b"\0")[:-1]:
            metadata, name = record.split(b"\t", 1)
            mode, kind, sha = metadata.decode("ascii").split()
            path = path_name(name)
            check("/" not in path and path not in result, "malformed Git tree path")
            result[path] = {"path": path, "mode": mode, "type": kind, "sha": oid(sha)}
        # Cache only fully parsed listings. Return newly decoded dictionaries
        # on every call so caller mutations cannot poison future verification.
        if cached:
            self.cache_hits["tree_entries"] += 1
        else:
            self.tree_entries.put(tree, raw)
        return result

    def diff(self, base, head):
        oid(base)
        oid(head)
        return raw_diff(self.run("diff-tree", "--no-commit-id", "--raw", "--no-abbrev", "-r", "-z",
                                 "--no-renames", "--no-ext-diff", "--no-textconv", base, head),
                        self.max_files)

    @profile_git("compare")
    def compare(self, base, head):
        oid(base)
        oid(head)
        key = (base, head)
        if key in self.comparisons:
            self.cache_hits["compare"] += 1
            self.comparisons.move_to_end(key)
            return self.comparisons[key]
        self.ensure(base)
        self.ensure(head)
        bases = self.run("merge-base", "--all", base, head).decode().split()
        check(len(bases) == 1, "missing or ambiguous Git merge base")
        ancestor = oid(bases[0])
        self.ensure(ancestor)
        behind, ahead = map(int, self.run("rev-list", "--left-right", "--count",
                                         base + "..." + head).split())
        result = {"ahead_by": ahead, "behind_by": behind, "merge_base_commit": {"sha": ancestor},
                  "files": self.diff(ancestor, head)}
        # Cache only immutable identities. Bound both entry count and retained rows.
        self.comparisons[key] = result
        while len(self.comparisons) > 32 or sum(len(c["files"]) for c in self.comparisons.values()) > 2 * self.max_files:
            self.comparisons.popitem(last=False)
        return result

    @profile_git("materialize_pinned_blobs")
    def materialize_pinned_blobs(self, shas):
        """Use an injected trusted Git object reader for bounded closure replay.

        Explicitly write verified bytes before Git can attempt a promisor fetch.
        Never fetch a mutable path, accept a different object, or substitute a
        full clone. The ordinary queue's Git transport remains unchanged.
        """
        if self.pinned_blob_reads + len(shas) > MAX_PINNED_BLOB_READS:
            raise PinnedBlobUnavailable("API_BOUND")
        total = 0
        for sha in shas:
            oid(sha)
            self.pinned_blob_reads += 1
            try:
                blob = self.pinned_blob_reader(sha)
            except (ValueError, OSError) as error:
                raise PinnedBlobUnavailable("API_READ") from error
            try:
                check(isinstance(blob, dict) and blob.get("sha") == sha
                      and blob.get("encoding") == "base64"
                      and type(blob.get("size")) is int
                      and 0 <= blob["size"] <= 4 * 1024 * 1024
                      and isinstance(blob.get("content"), str), "invalid pinned blob response")
                content = base64.b64decode("".join(blob["content"].split()), validate=True)
                check(len(content) == blob["size"]
                      and hashlib.sha1(f"blob {len(content)}\0".encode() + content).hexdigest() == sha,
                      "pinned blob identity mismatch")
            except (ValueError, TypeError, KeyError) as error:
                raise PinnedBlobUnavailable("API_IDENTITY") from error
            total += len(content) + 64
            if total > MAX_OUTPUT:
                raise PinnedBlobUnavailable("API_BOUND")
            try:
                check(self.run("hash-object", "-w", "--stdin", data=content).strip() == sha.encode(),
                      "materialized blob identity mismatch")
            except GitUnavailable as error:
                raise PinnedBlobUnavailable("API_WRITE") from error
        size = sum(p.stat().st_size for p in (self.gitdir / "objects").rglob("*") if p.is_file())
        if size > self.max_mib * 1024 * 1024:
            raise PinnedBlobUnavailable("API_BOUND")

    @profile_git("read_blobs")
    def read_blobs(self, shas):
        """Read only explicitly named blobs; never checkout source code.

        A partial clone may lack their bytes. Fetch missing objects in one
        bounded request, then verify every size, type and content identity.
        """
        shas = sorted({oid(sha) for sha in shas})
        check(len(shas) <= 50000, "blob inventory exceeds bound")
        if not shas:
            return {}
        result = {}
        uncached = []
        for sha in shas:
            content = self.blob_bytes.get(sha)
            if content is None:
                uncached.append(sha)
            else:
                result[sha] = content
                self.cache_hits["blob_bytes"] += 1
        # A combined cached/uncached response must obey the original output
        # limit, including the exact cat-file header and trailing newline.
        def response_size(values):
            return sum(len(sha) + len(" blob ") + len(str(len(content))) + 2 + len(content)
                       for sha, content in values.items())
        if not uncached:
            check(response_size(result) <= MAX_OUTPUT, "local Git output exceeds byte bound")
            return result
        request = ("\n".join(uncached) + "\n").encode()
        if self.pinned_blob_reader is not None:
            self.materialize_pinned_blobs(uncached)
        else:
            inventory = self.run("cat-file", "--batch-check", data=request).decode("ascii").splitlines()
            check(len(inventory) == len(uncached), "incomplete blob inventory")
            missing = []
            for sha, row in zip(uncached, inventory):
                fields = row.split()
                check(fields and fields[0] == sha, "unexpected blob inventory identity")
                if fields == [sha, "missing"]:
                    missing.append(sha)
                else:
                    check(len(fields) == 3 and fields[1] == "blob" and fields[2].isdigit()
                          and int(fields[2]) <= 4 * 1024 * 1024, "unsupported blob")
            if missing:
                check(self.fetches < 128, "local Git fetch count exceeds worker bound")
                self.fetches += 1
                # This store holds commits and trees without their blobs. Announcing
                # those commits lets the server assume we already have every blob they
                # reach and omit it, so fetch exact blobs without negotiation, as Git's
                # own lazy fetch does.
                self.run("fetch", "--no-tags", "--no-recurse-submodules", "--no-auto-gc",
                         "--no-filter", "origin", "--stdin",
                         data=("\n".join(missing) + "\n").encode(), fetch=True, negotiate=False)
                size = sum(p.stat().st_size for p in (self.gitdir / "objects").rglob("*") if p.is_file())
                check(size <= self.max_mib * 1024 * 1024, "local Git object store exceeds byte bound")
        raw = self.run("cat-file", "--batch", data=request)
        offset, fresh = 0, {}
        for sha in uncached:
            end = raw.find(b"\n", offset)
            check(end >= offset, "incomplete blob header")
            fields = raw[offset:end].decode("ascii").split()
            check(len(fields) == 3 and fields[:2] == [sha, "blob"] and fields[2].isdigit(),
                  "unexpected blob header")
            size = int(fields[2])
            start = end + 1
            check(size <= 4 * 1024 * 1024 and start + size < len(raw)
                  and raw[start + size:start + size + 1] == b"\n", "invalid blob length")
            content = raw[start:start + size]
            check(hashlib.sha1(f"blob {size}\0".encode() + content).hexdigest() == sha,
                  "blob content identity mismatch")
            fresh[sha] = content
            offset = start + size + 1
        check(offset == len(raw), "unexpected trailing blob data")
        result.update(fresh)
        check(response_size(result) <= MAX_OUTPUT, "local Git output exceeds byte bound")
        # No failed or partially validated read is ever retained.
        for sha, content in fresh.items():
            self.blob_bytes.put(sha, content)
        return {sha: result[sha] for sha in shas}

    @profile_git("merge_file")
    def merge_file(self, ancestor, ours, theirs):
        """Git's own three-way content merge of exact bytes; any conflict or binary file is refused."""
        with tempfile.TemporaryDirectory(dir=self.root) as directory:
            names = []
            for name, content in (("ours", ours), ("ancestor", ancestor), ("theirs", theirs)):
                path = Path(directory) / name
                path.write_bytes(content)
                names.append(str(path))
            # The exit status is the number of conflicts, so run() refuses every nonzero status.
            return self.run("merge-file", "--stdout", "--quiet", *names)

    @profile_git("combined_tree")
    def combined_tree(self, root, changes):
        oid(root)
        check(0 < len(changes) <= self.max_files, "combined tree exceeds file bound")
        expected = {}
        for change in changes:
            path = path_name(change["path"].encode("utf-8"))
            check(path not in expected and change["mode"] == "100644" and change["type"] == "blob",
                  "unexpected combined tree entry")
            if "sha" in change:
                sha = oid(change["sha"])
            else:
                content = change["content"].encode("utf-8")
                sha = hashlib.sha1(f"blob {len(content)}\0".encode() + content).hexdigest()
            expected[path] = sha
        # Cache only exact local computations, never mutable merge permission.
        # The caller still independently materializes the tree via GitHub.
        key = (root, tuple(sorted(expected.items())))
        if key in self.combined_trees:
            self.cache_hits["combined_tree"] += 1
            self.combined_trees.move_to_end(key)
            return self.combined_trees[key]
        with tempfile.TemporaryDirectory(dir=self.root) as directory:
            index = Path(directory) / "index"
            self.run("read-tree", root, index=index)
            rows = []
            for change in changes:
                path = change["path"]
                sha = expected[path]
                if "sha" not in change:
                    actual = oid(self.run("hash-object", "-w", "--stdin",
                                          data=change["content"].encode("utf-8")).decode().strip())
                    check(actual == sha, "generated blob identity mismatch")
                rows.append(b"100644 " + sha.encode() + b"\t" + path.encode() + b"\0")
            self.run("update-index", "-z", "--index-info", data=b"".join(rows), index=index)
            # Promised source blobs need not be downloaded merely to hash the tree.
            # The independent GitHub create-tree operation verifies their existence.
            tree = oid(self.run("write-tree", "--missing-ok", index=index).decode().strip())
        actual = self.diff(root, tree)
        check(len(actual) == len(expected) and all(
            c["status"] in ("added", "modified") and c["mode"] == "100644"
            and expected.get(c["filename"]) == c["sha"] for c in actual),
            "combined Git tree has unexpected changes")
        self.combined_trees[key] = tree
        while len(self.combined_trees) > 16 or sum(len(k[1]) for k in self.combined_trees) > 2 * self.max_files:
            self.combined_trees.popitem(last=False)
        return tree


def benchmark(repo, token, base, head):
    """Run on a trusted runner with GH_TOKEN; compare the identical commit pair."""
    oid(base)
    oid(head)
    check(re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo), "invalid repository")
    request = urllib.request.Request(
        f"https://api.github.com/repos/{repo}/compare/{base}...{head}?per_page=1",
        headers={"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json"})
    start = time.monotonic()
    with urllib.request.urlopen(request, timeout=90) as response:
        api = json.loads(response.read(MAX_OUTPUT + 1))
    api_ms = round((time.monotonic() - start) * 1000, 2)
    start = time.monotonic()
    store = GitStore("https://github.com/" + repo + ".git", token)
    try:
        local = store.compare(base, head)
        cold_ms = round((time.monotonic() - start) * 1000, 2)
        start = time.monotonic()
        store.compare(base, head)
        warm_ms = round((time.monotonic() - start) * 1000, 2)
        files = api.get("files", [])
        local_files = {f["filename"]: f["sha"] for f in local["files"]}
        return {"base": base, "head": head, "api_ms": api_ms, "local_cold_ms": cold_ms,
                "local_warm_ms": warm_ms, "api_files": len(files), "local_files": len(local_files),
                "api_inventory_complete": len(files) == len(local_files) and
                all(local_files.get(f["filename"]) == f["sha"] for f in files),
                "ancestry_matches": all(api[k] == local[k] for k in ("ahead_by", "behind_by")) and
                api["merge_base_commit"]["sha"] == local["merge_base_commit"]["sha"],
                "fetches": store.fetches}
    finally:
        store.close()


if __name__ == "__main__":
    import sys
    if len(sys.argv) != 4 or sys.argv[1] != "--benchmark":
        raise SystemExit("usage: merge-queue-git.py --benchmark BASE_SHA HEAD_SHA")
    print(json.dumps(benchmark(os.environ["GITHUB_REPOSITORY"], os.environ["GH_TOKEN"],
                               sys.argv[2], sys.argv[3]), sort_keys=True))

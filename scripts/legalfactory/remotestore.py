"""Write-once file store on a dedicated git branch, for remote factory responses (ADR 0060).

The same plumbing as the shared claim ledger (claims.GitBackend): fetch the branch, build a commit on a temporary
index, push with an explicit expected-parent lease. The working tree, the index and the current branch are never
touched. A forward competing append is retried on the new tip; an observed history reset fails closed. A path
that already exists is never replaced, so a response, once published, is immutable."""
import contextlib
import json
import os
import pathlib
import random
import re
import subprocess
import sys
import tempfile
import time
import uuid

from .claims import LedgerError, PushRejected

IDENTITY = {"GIT_AUTHOR_NAME": "legal-factory", "GIT_AUTHOR_EMAIL": "legal-factory@example.invalid",
            "GIT_COMMITTER_NAME": "legal-factory", "GIT_COMMITTER_EMAIL": "legal-factory@example.invalid"}


# GitHub rejects individual Git blobs above 100 MiB. Check the actual
# immutable payload before spending time building commits or retrying pushes.
MAX_BLOB_BYTES = 100 * 1024 * 1024


def push_failure_kind(done):
    """Classify bounded known Git push outcomes, never log arbitrary remote text."""
    text = (done.stdout + b"\n" + done.stderr).decode(errors="replace").lower()
    if any(signal in text for signal in ("gh001", "exceeds github's file size limit",
                                          "file size limit", "large files detected",
                                          "maximum allowed size", "request entity too large",
                                          "http 413")):
        return "PAYLOAD_LIMIT"
    if any(signal in text for signal in ("gh013", "gh006", "protected branch",
                                          "repository rule violations", "pre-receive hook declined")):
        return "REPOSITORY_POLICY"
    if any(signal in text for signal in ("permission denied", "authentication failed",
                                          "http 401", "http 403", "returned error: 403",
                                          "write access to repository not granted")):
        return "ACCESS_DENIED"
    # Git's explicit stale/ref-race reasons. A bare [remote rejected],
    # failed-to-update-ref or atomic-transaction failure is not proof of CAS.
    if any(signal in text for signal in ("non-fast-forward", "fetch first", "stale info")):
        return "CAS_REJECTED"
    if "cannot lock ref" in text and ("expected" in text or "is at" in text):
        return "CAS_REJECTED"
    if "[remote rejected]" in text:
        return "REMOTE_REJECTED"
    return "UNKNOWN_PUSH_FAILURE"


class ResponseHistoryChanged(LedgerError):
    """The response ref no longer descends from a previously observed tip."""


class AlreadyExists(Exception):
    """A write-once path is already on the branch."""

    def __init__(self, path):
        super().__init__(f"{path} already exists")
        self.path = path


def git_env(extra=None):
    return dict(os.environ, LC_ALL="C", GIT_TERMINAL_PROMPT="0", **IDENTITY, **(extra or {}))


def safe_path(path):
    parts = path.split("/")
    if (not path or path.startswith("/") or any(p in ("", ".", "..") for p in parts) or "\\" in path
            or any(ord(c) < 32 for c in path) or ".git" in parts):
        raise ValueError(f"unsafe store path {path!r}")
    return path


def prefetch_blobs(store, identities):
    """Hydrate selected immutable Git blobs in bounded batches.

    Sparse checkout is blobless. One lazy fetch per marker/receipt/payload
    can consume the whole report budget. Only tree-derived IDs are accepted.
    Transport failure aborts the report rather than silently proving absence.
    """
    identities = sorted(set(identities))
    if any(not isinstance(sha, str) or not re.fullmatch(r"[0-9a-f]{40}", sha)
           for sha in identities):
        raise ValueError("invalid blob identity")
    if not identities:
        return 0
    def missing():
        checked = subprocess.run(
            ["git", "cat-file", "--batch-check=%(objectname) %(objecttype)"],
            cwd=store.repo, env=git_env({"GIT_NO_LAZY_FETCH": "1"}),
            input=("\n".join(identities) + "\n").encode(), capture_output=True,
            check=True, timeout=60)
        rows = checked.stdout.decode("ascii").splitlines()
        if len(rows) != len(identities):
            raise ValueError("incomplete blob availability check")
        absent = []
        for sha, row in zip(identities, rows):
            if row == sha + " missing":
                absent.append(sha)
            elif row != sha + " blob":
                raise ValueError("unexpected blob availability response")
        return absent
    absent = missing()
    for start in range(0, len(absent), 128):
        chunk = absent[start:start + 128]
        subprocess.run(
            ["git", "-c", "fetch.negotiationAlgorithm=noop", "fetch", "--quiet",
             "--no-tags", "--no-write-fetch-head", "--no-recurse-submodules",
             "--filter=blob:none", "--stdin", store.remote],
            cwd=store.repo, env=git_env(),
            input=("\n".join(chunk) + "\n").encode(), capture_output=True,
            check=True, timeout=120)
    if absent and missing():
        raise ValueError("requested immutable blobs remain unavailable after fetch")
    return len(absent)


class Store:
    def __init__(self, repo, remote="origin", branch="legal-factory/responses", sleep=time.sleep, *,
                 shallow_read_only=False):
        if not branch or branch.startswith("-") or " " in branch or not remote or remote.startswith("-"):
            raise ValueError("bad store branch or remote")
        self.repo, self.remote, self.branch, self.sleep = pathlib.Path(repo), remote, branch, sleep
        self.tip = None
        self._fetched = False
        self.shallow_read_only = shallow_read_only
        # FETCH_HEAD is shared by all worktrees/processes in a clone. Each response
        # reader owns a private ref, so concurrent fetches cannot mix up snapshots.
        self._fetch_ref = "refs/legal-factory/store/" + uuid.uuid4().hex
        self.last_attempts = 0
        self._read_trace = None
        self._last_stored_tip = None

    def git(self, *args, input=None, check=True, env=None):
        done = subprocess.run(["git", *args], cwd=self.repo, input=input, capture_output=True, env=git_env(env))
        if check and done.returncode:
            raise LedgerError(f"git {args[0]} failed: {done.stderr.decode(errors='replace').strip()[:300]}")
        return done

    def refresh(self):
        """Fetch the branch tip without accepting a reset of previously observed history."""
        previous = self.tip if self._fetched else None
        self._last_stored_tip = None
        depth = ["--depth=1"] if self.shallow_read_only else []
        done = self.git("fetch", "--quiet", "--no-tags", "--no-write-fetch-head", "--refmap=", *depth, self.remote,
                        f"+refs/heads/{self.branch}:{self._fetch_ref}", check=False)
        if done.returncode:
            err = done.stderr.decode(errors="replace")
            if "couldn't find remote ref" not in err:
                raise LedgerError(f"git fetch failed: {err.strip()[:300]}")
            tip = None
        else:
            tip = self.git("rev-parse", self._fetch_ref).stdout.decode().strip()
        # The depth-one router cannot establish ancestry and is never allowed
        # to write. Full stores must preserve their observed history across
        # refreshes, including failed writes and ambiguous acknowledgments.
        if previous and (not tip or (not self.shallow_read_only and tip != previous and self.git(
                "merge-base", "--is-ancestor", previous, tip, check=False).returncode)):
            raise ResponseHistoryChanged("response history changed after observing a previous tip")
        self.tip = tip
        self._fetched = True
        return self.tip

    def _ensure(self):
        if not self._fetched:
            self.refresh()

    @contextlib.contextmanager
    def capture_reads(self):
        """Trace exact paths (including misses) and pinned tips for one read-only computation."""
        if self._read_trace is not None:
            raise LedgerError("nested response read trace")
        trace = {"paths": set(), "tips": set()}
        self._read_trace = trace
        try:
            yield trace
        finally:
            self._read_trace = None

    def path_entries(self, paths):
        """Exact mode/type/blob or tree identity, including explicit absence, at the fetched tip."""
        self._ensure()
        names = {safe_path(path) for path in paths}
        result = dict.fromkeys(names)
        if self.tip is None:
            return result
        ordered = sorted(names)
        # Bound argument size; no partial-clone blob downloads.
        for start in range(0, len(ordered), 200):
            batch = ordered[start:start + 200]
            out = self.git("--literal-pathspecs", "ls-tree", "-z", "--full-tree", self.tip,
                           "--", *batch).stdout
            for entry in out.split(b"\0"):
                if not entry:
                    continue
                metadata, path = entry.split(b"\t", 1)
                name = path.decode()
                if name in result:
                    result[name] = metadata.decode()
        return result

    def read(self, path):
        """Bytes of path at the fetched tip, or None."""
        self._ensure()
        path = safe_path(path)
        if self._read_trace is not None:
            self._read_trace["paths"].add(path)
            self._read_trace["tips"].add(self.tip)
        if self.tip is None:
            return None
        # A failed blob read is not proof of absence (notably in a partial
        # clone). Verify membership at the same immutable tree before
        # allowing callers to turn absence into a terminal refusal.
        done = self.git("show", f"{self.tip}:{path}", check=False)
        if done.returncode == 0:
            return done.stdout
        if not self.exists(path):
            return None
        # One bounded retry of the immutable read; never retry a mutation
        # here. Persistent failures must leave the request unanswered.
        return self.git("show", f"{self.tip}:{path}").stdout

    def exists(self, path):
        """Whether path is on the fetched tip. Reads the tree only: in a blob-less (partial) clone, `cat-file -e`
        would fetch the blob from the remote, one round trip per call."""
        self._ensure()
        if self.tip is None:
            return False
        path = safe_path(path)
        # A failed tree lookup must not masquerade as an absent write-once
        # response or dependency. Let the scheduled recovery retry it.
        done = self.git("ls-tree", "--name-only", "-z", self.tip, "--", path)
        return path in done.stdout.decode().split("\0")

    def names(self, directory):
        """Names of the entries directly in directory at the fetched tip (one tree read, no blobs)."""
        self._ensure()
        if self.tip is None:
            return set()
        out = self.git("ls-tree", "--name-only", "-z", self.tip, "--", safe_path(directory) + "/").stdout
        return {p.rsplit("/", 1)[-1] for p in out.decode().split("\0") if p}

    def list(self, prefix):
        self._ensure()
        if self.tip is None:
            return []
        out = self.git("ls-tree", "-r", "--name-only", "-z", self.tip, "--", safe_path(prefix)).stdout
        return [p for p in out.decode().split("\0") if p]

    def blobs(self, prefix):
        """Path -> immutable Git blob identity, without fetching the contents."""
        self._ensure()
        if self.tip is None:
            return {}
        out = self.git("ls-tree", "-r", "-z", self.tip, "--", safe_path(prefix)).stdout
        result = {}
        for entry in out.split(b"\0"):
            if not entry:
                continue
            meta, path = entry.split(b"\t", 1)
            _, kind, sha = meta.split()
            if kind == b"blob":
                result[path.decode()] = sha.decode()
        return result

    def read_blob(self, sha):
        # Caller gets this identity from a trusted Git tree, not the request payload.
        return self.git("cat-file", "blob", sha).stdout

    def prefetch_blobs(self, identities, *, purpose):
        """Transport optimization only. Actual consumers still verify bytes."""
        identities = sorted(set(identities))
        if not identities:
            return 0
        started = time.monotonic()
        try:
            fetched = prefetch_blobs(self, identities)
        except (ValueError, OSError, subprocess.SubprocessError) as error:
            raise LedgerError("immutable response blob prefetch failed; retry original request") from error
        if os.environ.get("GITHUB_ACTIONS") == "true":
            try:
                print("Factory response hydration v1: " + json.dumps(
                    {"purpose": purpose, "blobs": len(identities), "missingFetched": fetched,
                     "seconds": round(time.monotonic() - started, 3)}, sort_keys=True),
                    file=sys.stderr, flush=True)
            except OSError:
                pass
        return fetched

    def prefetch_paths(self, paths, *, purpose):
        """Resolve only paths in the current immutable tree, including misses."""
        identities = []
        for entry in self.path_entries(paths).values():
            if entry is not None:
                mode, kind, oid = entry.split()
                if kind == "blob":
                    identities.append(oid)
        return self.prefetch_blobs(identities, purpose=purpose)

    def existing_paths(self, paths):
        self._ensure()
        if self.tip is None or not paths:
            return set()
        names = {safe_path(path) for path in paths}
        out = self.git("ls-tree", "-r", "--name-only", "-z", self.tip, "--", *sorted(names)).stdout
        return names & set(out.decode().split("\0"))

    def index_entries(self, files):
        """Hash immutable payloads in one Git process for multi-file responses.
        Use numbered private files and no filters: no request-controlled path or
        attributes may affect blob bytes. Reuse these entries across CAS retries."""
        rows = sorted(files.items())
        if not rows:
            return b""
        if len(rows) == 1:
            hashes = [self.git("hash-object", "-w", "--stdin", input=rows[0][1]).stdout.strip()]
        else:
            with tempfile.TemporaryDirectory() as temp:
                paths = []
                for i, (_, data) in enumerate(rows):
                    path = pathlib.Path(temp) / str(i)
                    path.write_bytes(data)
                    paths.append(os.fsencode(path))
                if any(b"\n" in p or b"\r" in p for p in paths):
                    # Unusual TMPDIR: avoid the line-oriented pathname interface.
                    hashes = [self.git("hash-object", "-w", "--stdin", input=data).stdout.strip()
                              for _, data in rows]
                else:
                    hashes = self.git("hash-object", "-w", "--no-filters", "--stdin-paths",
                                      input=b"\n".join(paths) + b"\n").stdout.splitlines()
        if len(hashes) != len(rows) or any(
                len(h) not in (40, 64) or any(c not in b"0123456789abcdef" for c in h) for h in hashes):
            raise LedgerError("Git returned an invalid blob inventory")
        return b"".join(b"100644 " + h + b"\t" + path.encode() + b"\0"
                        for (path, _), h in zip(rows, hashes))

    def append_response_tree(self, paths, index_entries):
        """Rebuild only touched directories, preserving every unrelated tree entry.

        The inputs are locally hashed blobs; no request-provided object IDs.
        Refuse existing entries and file/directory conflicts, including within
        the batch. The caller rebuilds on each refreshed CAS parent.
        """
        expected = {p.encode() for p in paths}
        additions = {}
        for row in index_entries.split(b"\0"):
            if not row:
                continue
            match = re.fullmatch(rb"100644 ([0-9a-f]{40}|[0-9a-f]{64})\t([^\0]+)", row)
            if not match or match[2] not in expected or match[2] in additions:
                raise LedgerError("invalid response index entry")
            additions[match[2]] = b"100644 blob " + match[1]
        if additions.keys() != expected:
            raise LedgerError("incomplete response index entries")

        def entries(treeish):
            out = self.git("ls-tree", "-z", treeish).stdout if treeish else b""
            result = {}
            for row in out.split(b"\0"):
                if not row:
                    continue
                metadata, key = row.split(b"\t", 1)
                if key in result:
                    raise LedgerError("duplicate response tree entry")
                result[key] = metadata
            return result

        def tree(rows):
            raw = b"".join(meta + b"\t" + key + b"\0" for key, meta in rows.items())
            oid = self.git("mktree", "--missing", "-z", input=raw,
                           env={"GIT_NO_LAZY_FETCH": "1"}).stdout.strip()
            if not re.fullmatch(rb"[0-9a-f]{40}|[0-9a-f]{64}", oid):
                raise LedgerError("invalid response tree identity")
            return oid

        # A trie groups siblings so each touched directory is reconstructed once.
        pending = {}
        for path, meta in sorted(additions.items()):
            node = pending
            for part in path.split(b"/")[:-1]:
                child = node.setdefault(part, {})
                if not isinstance(child, dict):
                    raise AlreadyExists(path.decode())
                node = child
            name = path.rsplit(b"/", 1)[-1]
            if name in node:
                raise AlreadyExists(path.decode())
            node[name] = meta

        def append(treeish, node, prefix=b""):
            rows = entries(treeish)
            for name, value in node.items():
                previous = rows.get(name)
                path = prefix + name
                if isinstance(value, dict):
                    if previous is not None and not re.fullmatch(
                            rb"040000 tree (?:[0-9a-f]{40}|[0-9a-f]{64})", previous):
                        raise AlreadyExists(path.decode())
                    child = previous.split()[-1].decode("ascii") if previous else None
                    rows[name] = b"040000 tree " + append(child, value, path + b"/")
                else:
                    if previous is not None:
                        raise AlreadyExists(path.decode())
                    rows[name] = value
            return tree(rows)

        return append(self.tip, pending).decode("ascii")

    def write(self, files, message, attempts=None, *, publication=None, before_push=None,
              publication_expected_head=""):
        """Add every file in one commit. A publication (branch, commit) is created or advanced
        in the SAME atomic push as the response, or neither ref changes.
        A create-only lease is the default; sync supplies the exact old head and must be
        a fast-forward. Never fall back to a non-atomic push. AlreadyExists means nothing
        from this write was stored."""
        if self.shallow_read_only:
            raise LedgerError("routing-only shallow store cannot write responses")
        if publication_expected_head and (not publication or self.git(
                "merge-base", "--is-ancestor", publication_expected_head, publication[1],
                check=False).returncode):
            raise LedgerError("publication sync must fast-forward its expected head")
        # Independent response writers compete on a single ref. Give ordinary
        # write-once commits more chances with a capped backoff; the maximum
        # cumulative sleep (24 s) remains below the old eight-attempt budget
        # (25.4 s). Keep atomic publication's existing retry policy.
        if attempts is None:
            attempts = 8 if publication else 12
        files = {safe_path(p): bytes(b) for p, b in files.items()}
        self.last_attempts = 0
        started = time.monotonic()
        total_bytes = sum(map(len, files.values()))
        largest_blob = max(map(len, files.values()), default=0)
        receipt_path = next(iter(files)) if len(files) == 1 else None
        # Bound the number of Git processes on the incremental path. Large
        # batches keep the full-index strategy. Atomic publications and guarded
        # writes use the incremental path too: in a partial clone, write-tree
        # first downloads every response beside the new one, which took about a
        # minute per write and widened the window for losing the CAS.
        directories = {tuple(parts[:i]) for path in files for parts in [path.split("/")]
                       for i in range(len(parts))}
        local_tree = 0 < len(files) <= 128 and len(directories) <= 32
        # Any full-index, atomic or guarded candidate is also verified as an
        # exact append against its parent, independently of how it was built.
        verify_delta = not local_tree or bool(publication) or before_push is not None
        tree_strategy = ("receipt-subtree" if local_tree and receipt_path is not None
                         and re.fullmatch(r"responses/[^/]+\.json", receipt_path)
                         else "response-subtrees" if local_tree else "full-index")

        push_attempts = 0
        cas_rejections = 0
        recorded = False
        refreshes = warm_tip_reuses = 0
        phases = dict.fromkeys(("hash", "refresh", "collision", "tree", "guard", "push", "backoff"), 0.0)

        def timed(phase, fn, *args, **kwargs):
            began = time.monotonic()
            try:
                return fn(*args, **kwargs)
            finally:
                phases[phase] += time.monotonic() - began

        def refresh():
            nonlocal refreshes
            refreshes += 1
            try:
                return timed("refresh", self.refresh)
            except ResponseHistoryChanged:
                diagnostic("interrupted", "RESPONSE_HISTORY_CHANGED")
                raise

        def collisions():
            return timed("collision", self.existing_paths, files)

        # Only reuse an acknowledged local append, not an arbitrary earlier
        # read snapshot. The warm attempt is an exact-parent CAS, and its
        # commit is a child of that parent; no history rewrite is permitted.
        warm_parent = (self.tip if not publication and before_push is None
                       and self._fetched and self.tip == self._last_stored_tip else None)
        self._last_stored_tip = None

        def diagnostic(outcome, classification):
            nonlocal recorded
            recorded = True
            if os.environ.get("GITHUB_ACTIONS") != "true":
                return
            row = {"outcome": outcome, "classification": classification,
                   "attempts": self.last_attempts, "pushAttempts": push_attempts,
                   "casRejections": cas_rejections, "fileCount": len(files),
                   "totalBytes": total_bytes, "largestBlobBytes": largest_blob,
                   "atomicPublication": bool(publication),
                   "treeStrategy": tree_strategy,
                   "refreshes": refreshes, "warmTipReuses": warm_tip_reuses,
                   "phaseSeconds": {k: round(v, 3) for k, v in phases.items()},
                   "wallSeconds": round(max(0, time.monotonic() - started), 3)}
            try:
                print("Factory response persistence v1: " + json.dumps(row, sort_keys=True),
                      file=sys.stderr, flush=True)
            except OSError:
                pass

        try:
            if largest_blob > MAX_BLOB_BYTES:
                diagnostic("interrupted", "PAYLOAD_LIMIT")
                raise LedgerError("response payload exceeds GitHub's maximum blob size; original request retained")
            # Blob content never changes on CAS retry. Prepare index entries once.
            index_entries = timed("hash", self.index_entries, files)

            def build_commit():
                if local_tree:
                    tree = self.append_response_tree(files, index_entries)
                else:
                    with tempfile.TemporaryDirectory() as temp:
                        env = {"GIT_INDEX_FILE": str(pathlib.Path(temp) / "index")}
                        if self.tip:
                            self.git("read-tree", self.tip, env=env)
                        else:
                            self.git("read-tree", "--empty", env=env)
                        self.git("update-index", "-z", "--index-info", input=index_entries, env=env)
                        tree = self.git("write-tree", env=env).stdout.decode().strip()
                commit = self.git("commit-tree", tree, *(["-p", self.tip] if self.tip else []), "-m",
                                  message).stdout.decode().strip()
                if verify_delta:
                    # update-index may silently replace a file with a directory,
                    # replace a directory with a file, or discard a conflicting
                    # entry from this batch. Verify the actual candidate delta
                    # against its exact parent before any guard or ref update.
                    # This tree-only check also covers the initial root commit.
                    raw = self.git("diff-tree", "--root", "--no-commit-id", "--no-renames",
                                   "--name-status", "-r", "-z", commit).stdout
                    fields = raw[:-1].split(b"\0") if raw else []
                    if (raw and not raw.endswith(b"\0")) or len(fields) % 2:
                        raise LedgerError("invalid response candidate tree delta")
                    expected = {path.encode() for path in files}
                    added = set()
                    for status, path in zip(fields[::2], fields[1::2]):
                        if status != b"A":
                            raise AlreadyExists(path.decode())
                        if path not in expected or path in added:
                            raise LedgerError("unexpected response candidate tree addition")
                        added.add(path)
                    if expected != added:
                        raise AlreadyExists(min(expected - added).decode())
                return commit

            for attempt in range(attempts):
                self.last_attempts = attempt + 1
                warm = attempt == 0 and warm_parent is not None
                if warm:
                    warm_tip_reuses += 1
                else:
                    refresh()
                existing = collisions()
                if existing:
                    diagnostic("concurrent_winner" if push_attempts else "already_exists",
                               "CAS_REJECTED" if cas_rejections else "EXISTING_PATH")
                    raise AlreadyExists(min(existing))
                parent = self.tip
                commit = timed("tree", build_commit)
                if before_push:
                    try:
                        timed("guard", before_push)
                    except Exception:
                        diagnostic("interrupted", "PRE_PUSH_GUARD")
                        raise
                # Every candidate is exactly one child of the observed parent
                # (or a root on initial creation). The explicit lease applies
                # to cold, guarded, warm and atomic publication writes alike.
                ref = f"refs/heads/{self.branch}"
                push_args = ["push", "--quiet", "--porcelain", f"--force-with-lease={ref}:{parent or ''}"]
                refs = [f"{commit}:{ref}"]
                if publication:
                    branch, published_commit = publication
                    ref = f"refs/heads/{branch}"
                    push_args += ["--atomic", f"--force-with-lease={ref}:{publication_expected_head}"]
                    refs.append(f"{published_commit}:{ref}")
                push_attempts += 1
                done = timed("push", self.git, *push_args, self.remote, *refs, check=False)
                if done.returncode == 0:
                    self.tip = commit
                    self._fetched = True
                    self._last_stored_tip = commit if not publication and before_push is None else None
                    diagnostic("recovered" if cas_rejections else "stored",
                               "CAS_REJECTED" if cas_rejections else "NONE")
                    return commit
                classification = push_failure_kind(done)
                if classification == "CAS_REJECTED":
                    cas_rejections += 1
                if classification != "CAS_REJECTED":
                    # A non-CAS error may still hide an acknowledged-but-lost
                    # write. Reconcile write-once membership once, never blindly
                    # retry a policy/payload/permission failure or ambiguous push.
                    refresh()
                    existing = collisions()
                    if existing:
                        diagnostic("concurrent_winner", classification)
                        raise AlreadyExists(min(existing))
                    diagnostic("interrupted", classification)
                    raise LedgerError(f"response push interrupted ({classification}); original request retained")
                if publication:
                    # A concurrent same-request winner has the response and branch, so the
                    # next refresh must inspect write-once markers before any retry.
                    refresh()
                    if not collisions():
                        existing = timed("guard", self.git, "ls-remote", "--heads", self.remote,
                                            f"refs/heads/{publication[0]}").stdout
                        actual_head = existing.decode().split()[0] if existing else ""
                        if actual_head != publication_expected_head:
                            diagnostic("interrupted", "PUBLICATION_HEAD_CHANGED")
                            raise LedgerError("publication head changed without matching response; retry original request")
                if attempt == attempts - 1:
                    # A concurrent same-request winner may have committed on the
                    # final rejected push. Reconcile against a fresh immutable
                    # tree before reporting an interruption, never overwrite it.
                    refresh()
                    existing = collisions()
                    if existing:
                        diagnostic("concurrent_winner", "CAS_REJECTED")
                        raise AlreadyExists(min(existing))
                    diagnostic("interrupted", "CAS_REJECTED")
                    raise PushRejected("the response branch kept changing while this write ran")
                delay = 0.2 * (2 ** attempt)
                if not publication:
                    delay = min(delay, 3.0)
                timed("backoff", self.sleep, delay * (0.5 + random.random() / 2))
        finally:
            if not recorded:
                diagnostic("interrupted", "STORE_INTERRUPTION")

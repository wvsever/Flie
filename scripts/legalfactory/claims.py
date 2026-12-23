"""Durable claim ledger for review packages (ADR 0058, decision 6). Stores no secrets, only session identifiers.

Every operation is a compare-and-set on the ledger `revision` under an exclusive file lock and replaces the file
atomically. An IMPROVER claim is exclusive per proposition; REVIEWER claims are read-only and may overlap."""
import datetime
import fcntl
import json
import os
import pathlib
import random
import stat
import subprocess
import time
import uuid

from . import protocol

LEDGER_VERSION = "1.0.0"
STATES = ("QUEUED", "CLAIMED", "REVIEWING", "IMPROVING", "AWAITING_REVIEW", "READY", "BLOCKED", "STALE", "COMPLETE")
ACTIVE = {"CLAIMED", "REVIEWING", "IMPROVING", "AWAITING_REVIEW", "READY"}  # hold a lease; READY keeps it until COMPLETE, BLOCKED or STALE
ALLOWED = {
    "CLAIMED": {"REVIEWING", "IMPROVING", "BLOCKED", "QUEUED"},
    "REVIEWING": {"AWAITING_REVIEW", "READY", "BLOCKED", "QUEUED", "STALE"},
    "IMPROVING": {"AWAITING_REVIEW", "BLOCKED", "QUEUED", "STALE"},
    "AWAITING_REVIEW": {"READY", "IMPROVING", "BLOCKED", "QUEUED", "STALE"},
    "READY": {"COMPLETE", "BLOCKED", "STALE", "QUEUED"},
    "BLOCKED": {"QUEUED"},
    "STALE": {"QUEUED"},
    "QUEUED": set(),
    "COMPLETE": set(),
}
ROLES = ("IMPROVER", "REVIEWER")
ROLE_STATES = {"IMPROVER": {"IMPROVING", "AWAITING_REVIEW"}, "REVIEWER": {"REVIEWING", "AWAITING_REVIEW", "READY"}}


class ConflictError(Exception):
    """The ledger changed, or the request conflicts with a live claim."""


class ReplayedRequest(Exception):
    """The request was committed by another worker before this transaction acquired the ledger."""


class StaleError(ConflictError):
    """A member's digest changed since the claim; the claim was marked STALE and cannot complete."""


def _utc():
    return datetime.datetime.now(datetime.timezone.utc)


def _stamp(moment):
    return moment.astimezone(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def _parse(text):
    return datetime.datetime.fromisoformat(text.replace("Z", "+00:00"))


class PushRejected(ConflictError):
    """A shared-ledger push lost the compare-and-set race (non-fast-forward). Retrying the whole operation is safe."""


class LedgerError(RuntimeError):
    """The ledger storage failed (git unavailable, remote unreachable); not a conflict."""


MAX_TTL = 4 * 3600  # a lease, and every renewal of it, is at most this many seconds


def empty_ledger():
    return {"ledgerVersion": LEDGER_VERSION, "revision": 0, "claims": []}


def encode(data):
    return (json.dumps(data, sort_keys=True, indent=1) + "\n").encode()


class FileBackend:
    """One JSON file, exclusive flock, durable atomic replace."""

    @staticmethod
    def _sync_directory_chain(directory):
        # Synchronize bottom-up, including newly created ancestor entries.
        # Do not stop at an existing directory: it may have been created by
        # a concurrent writer or an earlier interrupted transaction.
        directory = directory.resolve()
        for path in (directory, *directory.parents):
            fd = os.open(path, os.O_RDONLY | os.O_DIRECTORY)
            try:
                os.fsync(fd)
            finally:
                os.close(fd)

    def __init__(self, path):
        self.path = pathlib.Path(path)

    def read(self):
        # Only an absent directory entry represents an uninitialized ledger.
        # lstat also distinguishes dangling symlinks from missing paths.
        try:
            expected = self.path.lstat()
        except FileNotFoundError:
            return empty_ledger()
        except OSError as error:
            raise LedgerError("cannot inspect file ledger path") from error
        if not stat.S_ISREG(expected.st_mode):
            raise LedgerError("file ledger path is not a regular file")
        try:
            # Do not follow a substituted symlink or block on a substituted FIFO.
            fd = os.open(self.path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
            with os.fdopen(fd, "rb") as source:
                actual = os.fstat(source.fileno())
                if (not stat.S_ISREG(actual.st_mode)
                        or (actual.st_dev, actual.st_ino) != (expected.st_dev, expected.st_ino)):
                    raise LedgerError("file ledger path changed during read")
                return json.loads(source.read())
        except OSError as error:
            raise LedgerError("cannot read file ledger path") from error

    def transaction(self, apply, message):
        """apply(data) -> bool changed; runs under the lock. A failure raised by apply after a change is re-raised
        once the change is stored (the STALE mark)."""
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with open(str(self.path) + ".lock", "a+") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            data = self.read()
            changed, failure = apply(data)
            if changed:
                temp = self.path.with_name(self.path.name + f".{os.getpid()}.tmp")
                replaced = False
                try:
                    with open(temp, "wb") as out:
                        out.write(encode(data))
                        out.flush()
                        os.fsync(out.fileno())
                    os.replace(temp, self.path)
                    replaced = True
                    self._sync_directory_chain(self.path.parent)
                except OSError as error:
                    # A post-replace failure is an ambiguous durability outcome.
                    # Never roll back visible state or retry the mutation blindly.
                    if replaced:
                        raise LedgerError("ledger replaced but directory sync failed; reread before retry") from error
                    try:
                        temp.unlink(missing_ok=True)
                    except OSError:
                        pass
                    raise LedgerError("ledger write failed before replacement") from error
            elif self.path.is_file():
                # A previous process may have replaced this ledger but failed
                # to sync its directory entries. A successful no-op must not
                # acknowledge that visible revision without making it durable.
                # The existing file was synced before replacement; no rewrite
                # or revision increment is needed. Keep the flock throughout.
                try:
                    self._sync_directory_chain(self.path.parent)
                except OSError as error:
                    raise LedgerError("ledger directory sync failed; reread before retry") from error
            if failure:
                raise failure
            return data["revision"]


class GitBackend:
    """The same JSON document on a dedicated branch of a shared remote. Plumbing only: the working tree, the index
    and the current branch are never touched. Every write is a child of the exact observed parent and uses an
    explicit ref lease (including absence at initialization). Observed history must not rewind or disappear."""

    FILE = "claims.json"

    def __init__(self, repo, remote="origin", branch="legal-factory/claims"):
        self.repo, self.remote, self.branch = pathlib.Path(repo), remote, branch
        self._observed_tip = None
        if not branch or branch.startswith("-") or " " in branch:
            raise ValueError("bad ledger branch")
        if not remote or remote.startswith("-"):
            raise ValueError("bad ledger remote")

    def git(self, *args, input=None, check=True):
        env = dict(os.environ, LC_ALL="C", GIT_TERMINAL_PROMPT="0", GIT_AUTHOR_NAME="legal-factory",
                   GIT_AUTHOR_EMAIL="legal-factory@example.invalid", GIT_COMMITTER_NAME="legal-factory",
                   GIT_COMMITTER_EMAIL="legal-factory@example.invalid")
        done = subprocess.run(["git", *args], cwd=self.repo, input=input, capture_output=True, env=env)
        if check and done.returncode:
            raise LedgerError(f"git {args[0]} failed: {done.stderr.decode(errors='replace').strip()[:300]}")
        return done

    def _observe_tip(self, tip):
        """A known ledger cannot be replaced by an older, unrelated or absent history."""
        previous = self._observed_tip
        if previous and (not tip or (tip != previous and self.git(
                "merge-base", "--is-ancestor", previous, tip, check=False).returncode)):
            raise LedgerError("ledger history changed after observing a previous tip")
        self._observed_tip = tip

    def fetch(self):
        """(parent commit or None, data). An initially absent remote branch is an empty ledger."""
        # FETCH_HEAD and remote-tracking refs are shared by concurrent workers in a
        # clone. Fetch to a private per-read ref and pin that exact commit.
        private_ref = "refs/legal-factory/ledger/" + uuid.uuid4().hex
        done = self.git("fetch", "--quiet", "--no-tags", "--no-write-fetch-head", "--refmap=", self.remote,
                        f"+refs/heads/{self.branch}:{private_ref}", check=False)
        if done.returncode:
            err = done.stderr.decode(errors="replace")
            if "couldn't find remote ref" in err:
                self._observe_tip(None)
                return None, empty_ledger()
            raise LedgerError(f"git fetch failed: {err.strip()[:300]}")
        try:
            parent = self.git("rev-parse", private_ref).stdout.decode().strip()
            blob = self.git("show", f"{parent}:{self.FILE}").stdout
            data = json.loads(blob)
            self._observe_tip(parent)
            return parent, data
        finally:
            self.git("update-ref", "-d", private_ref)

    def read(self):
        return self.fetch()[1]

    def transaction(self, apply, message):
        parent, data = self.fetch()
        changed, failure = apply(data)
        if changed:
            blob = self.git("hash-object", "-w", "--stdin", input=encode(data)).stdout.decode().strip()
            tree = self.git("mktree", input=f"100644 blob {blob}\t{self.FILE}\n".encode()).stdout.decode().strip()
            args = ["commit-tree", tree, *(["-p", parent] if parent else []), "-m", message]
            commit = self.git(*args).stdout.decode().strip()
            ref = f"refs/heads/{self.branch}"
            # The candidate is constructed as exactly one child of parent. The
            # lease is solely a CAS, never permission to rewrite newer history.
            done = self.git("push", "--quiet", f"--force-with-lease={ref}:{parent or ''}",
                            self.remote, f"{commit}:{ref}", check=False)
            if done.returncode:
                err = done.stderr.decode(errors="replace")
                if any(t in err for t in ("rejected", "non-fast-forward", "fetch first", "cannot lock ref",
                                          "failed to update ref", "stale info")):
                    # Ordinary forward contention is retryable. A deletion or
                    # rewind invalidates the observed ledger and must not enter
                    # callers' automatic reallocation/retry loops.
                    self.fetch()
                    raise PushRejected("the shared ledger changed while this operation ran")
                raise LedgerError(f"git push failed: {err.strip()[:300]}")
            self._observed_tip = commit
        if failure:
            raise failure
        return data["revision"]


class Ledger:
    def __init__(self, path, now=_utc, backend=None):
        """path: ledger file (the file backend) or None when a backend is given."""
        self.backend = backend or FileBackend(path)
        self.path = getattr(self.backend, "path", None)
        self.now = now
        self.last_fence = None
        self.last_expired = []
        self.request_id = None  # remote request ID stored in history entries, so a replayed request is recognised
        self.request_digest = None  # canonical request content binding for new remote history entries

    def find_request(self, request_id, data=None):
        """(claim, last history entry) of the transitions a remote request made, or (None, None)."""
        found = None, None
        for claim in (self.load() if data is None else data)["claims"]:
            for entry in claim["history"]:
                if entry.get("requestId") == request_id:
                    found = claim, entry
        return found

    # storage -------------------------------------------------------------------------------------------
    def load(self):
        return self.backend.read()

    def _mutate(self, base_revision, change, message="ledger"):
        """Check the revision, apply change(data, now) -> bool (changed) in the backend's transaction. Returns revision."""
        def apply(data):
            # The executor's preflight replay lookup is not atomic with the
            # mutation. Recheck under the file lock / Git CAS on every attempt.
            if self.request_id and (self.request_id in data.get("expireReceipts", {}) or
                                    any(entry.get("requestId") == self.request_id
                                        for claim in data["claims"] for entry in claim["history"])):
                raise ReplayedRequest(self.request_id)
            if base_revision is not None and data["revision"] != base_revision:
                raise ConflictError(f"ledger revision is {data['revision']}, not {base_revision}")
            failure = None
            try:
                changed = change(data, self.now())
            except StaleError as error:  # the STALE mark is stored, then the refusal is raised
                changed, failure = True, error
            if changed:
                data["revision"] += 1
            return changed, failure

        return self.backend.transaction(apply, message)

    # helpers -------------------------------------------------------------------------------------------
    def _step(self, claim, to, now, actor, reason, commit=None):
        entry = {"at": _stamp(now), "actor": actor, "from": claim["state"], "to": to,
                 "reason": reason, "baseCommit": commit or claim.get("baseCommit")}
        if self.request_id and actor != "ledger":
            self._bind_request(entry)
        claim["history"].append(entry)
        claim["state"] = to

    def _bind_request(self, entry):
        entry["requestId"] = self.request_id
        if self.request_digest is not None:
            entry["requestDigest"] = self.request_digest

    def _reap(self, data, now):
        """Expired leases go back to QUEUED. Runs under the lock, so a heartbeat cannot be missed."""
        changed = False
        for claim in data["claims"]:
            if claim["state"] in ACTIVE and _parse(claim["expiresAt"]) <= now:
                self._step(claim, "QUEUED", now, "ledger", "lease expired")
                claim["expiresAt"] = None
                self.last_expired.append({"packageId": claim["packageId"], "session": claim["session"],
                                          "fence": claim.get("fence")})
                changed = True
        return changed

    @staticmethod
    def _find(data, package_id, session, fence=None):
        """The live claim of session on package. fence: the token claim() returned; a claim made later by the same
        session (after the first expired) has another fence, so the old holder is refused."""
        for claim in data["claims"]:
            if claim["packageId"] == package_id and claim["session"] == session and claim["state"] in ACTIVE:
                if fence is not None and claim.get("fence") != fence:
                    raise ConflictError(f"fence {fence} is no longer valid for {session} on {package_id}")
                return claim
        raise ConflictError(f"{session} holds no live claim on {package_id}")

    @staticmethod
    def _check_ttl(ttl):
        if ttl is not None and not 0 < ttl <= MAX_TTL:
            raise ValueError(f"ttl must be between 1 and {MAX_TTL} seconds")

    # operations ----------------------------------------------------------------------------------------
    def claim(self, package, session, role, ttl, base_revision=None, base_commit=None):
        """package: {packageId, members [{id, digest}]}; a member may give `sha256` instead of `digest` (pilot packages file). ttl in seconds."""
        if role not in ROLES or not protocol.SESSION.fullmatch(str(session)):
            raise ValueError("role or session is invalid")
        self._check_ttl(ttl)
        if ttl is None:
            raise ValueError("ttl is required")
        if not protocol.PACKAGE.fullmatch(package["packageId"]):
            raise ValueError("bad package ID")
        ids = {m["id"] for m in package["members"]}

        def change(data, now):
            self._reap(data, now)
            live = [c for c in data["claims"] if c["state"] in ACTIVE]
            if any(c["packageId"] == package["packageId"] and c["session"] == session for c in live):
                raise ConflictError(f"{session} already holds a claim on {package['packageId']}")
            scope = package.get("scope", "")
            exclusive_lr7c = (package.get("exclusiveLR7C") is True or scope == "remote:lr7c-exclusive"
                              or scope.startswith("remote:lr7c-exclusive."))
            exclusive_recheck = scope.startswith("source-recheck:")
            exclusive_reconciliation = scope.startswith("reconciliation:")
            exclusive_temporal = package.get("scope", "").startswith("temporal:")
            adversarial = package.get("scope", "").startswith("adversarial:")
            overlap = lambda c: bool(ids & {m["id"] for m in c["members"]})
            # Targeted reassessment leases are opt-in. Ordinary independent reviews
            # may overlap (including the independent second review required by policy).
            if any(c.get("reconciliationTargetDigests") and overlap(c) for c in live):
                raise ConflictError("overlapping history reconciliation claim is active")
            if exclusive_reconciliation:
                bindings = package.get("reconciliationTargetDigests", {})
                if (role != "REVIEWER" or not 1 <= len(ids) <= 10 or len(ids) != len(package["members"])
                        or set(bindings) != ids or not all(isinstance(h, str) and protocol.SHA.fullmatch(h)
                                                           for h in bindings.values())):
                    raise ConflictError("reconciliation requires an exact bound REVIEWER package")
                if any(overlap(c) for c in live):
                    raise ConflictError("history reconciliation overlaps an active claim")
            if any(c.get("exclusiveLR7C") and overlap(c) for c in live):
                raise ConflictError("overlapping exclusive LR7-C reassessment claim is active")
            if "preparedPool" in package:
                if not exclusive_lr7c or role != "REVIEWER":
                    raise ConflictError("prepared pool requires an exclusive LR7-C REVIEWER package")
                if any(c["session"] == session for c in live):
                    raise ConflictError("session already holds a live claim")
            if exclusive_lr7c:
                if role != "REVIEWER" or not 1 <= len(ids) <= 10 or len(ids) != len(package["members"]):
                    raise ConflictError("exclusive LR7-C requires a REVIEWER package of one to ten distinct propositions")
                if any(overlap(c) for c in live):
                    raise ConflictError("exclusive LR7-C reassessment overlaps an active claim")
            if any(c.get("adversarialBinding") and overlap(c) for c in live):
                raise ConflictError("overlapping adversarial review claim is active")
            if adversarial:
                if role != "REVIEWER" or not package.get("adversarialBinding") or not 1 <= len(ids) <= 10:
                    raise ConflictError("adversarial review requires a bound REVIEWER package of at most ten")
                if any(overlap(c) for c in live):
                    raise ConflictError("adversarial review overlaps an active claim")
                member_digests = {(m["id"], m["digest"]) for m in package["members"]}
                if any(c["state"] == "BLOCKED" and member_digests &
                       {(m["id"], m["digest"]) for m in c["members"]} for c in data["claims"]):
                    raise ConflictError("adversarial review overlaps a blocked current revision")
                if any(c["packageId"] == package["packageId"] and c["state"] == "COMPLETE" for c in data["claims"]):
                    raise ConflictError("adversarial review package already completed")
            if any(c.get("exclusiveTemporal") and ids & {m["id"] for m in c["members"]} for c in live):
                raise ConflictError("overlapping temporal verification claim is active")
            if exclusive_temporal:
                if role != "REVIEWER":
                    raise ConflictError("temporal verification requires REVIEWER")
                if any(ids & {m["id"] for m in c["members"]} for c in live):
                    raise ConflictError("temporal verification overlaps an active claim")
                if any(c["packageId"] == package["packageId"] and c["state"] == "COMPLETE" for c in data["claims"]):
                    raise ConflictError("temporal verification package already completed")
            if any(c.get("exclusiveSourceRecheck") and ids & {m["id"] for m in c["members"]} for c in live):
                raise ConflictError("overlapping source recheck claim is active")
            if exclusive_recheck:
                if role != "REVIEWER":
                    raise ConflictError("source recheck requires REVIEWER")
                if any(ids & {m["id"] for m in c["members"]} for c in live):
                    raise ConflictError("source recheck overlaps an active claim")
                if any(c["packageId"] == package["packageId"] and c["state"] == "COMPLETE" for c in data["claims"]):
                    raise ConflictError("source recheck package already completed")
            # Enforce LR7-D exclusivity in the atomic ledger, not just against
            # the earlier planner snapshot. Ordinary reviewers may not overlap a
            # finding-bound improvement until it completes or is released.
            if any(c.get("findingTargets") and overlap(c) for c in live):
                raise ConflictError("overlapping finding-bound remediation claim is active")
            if scope.startswith("remediation:") or "findingTargets" in package:
                targets = package.get("findingTargets") or []
                members = {m["id"]: m.get("digest", m.get("sha256")) for m in package["members"]}
                if (role != "IMPROVER" or not targets or
                        {t.get("propositionId") for t in targets} != ids or
                        any(t.get("inputDigest") != members[t["propositionId"]] for t in targets)):
                    raise ConflictError("remediation requires finding targets for every exact IMPROVER member")
                if any(overlap(c) for c in live):
                    raise ConflictError("finding-bound remediation overlaps an active claim")
                member_digests = set(members.items())
                if any(c["state"] == "BLOCKED" and member_digests &
                       {(m["id"], m["digest"]) for m in c["members"]} for c in data["claims"]):
                    raise ConflictError("finding-bound remediation overlaps a blocked current revision")
            if role == "IMPROVER":
                for c in live:
                    if c["role"] == "IMPROVER" and ids & {m["id"] for m in c["members"]}:
                        clash = sorted(ids & {m["id"] for m in c["members"]})
                        raise ConflictError(f"{clash[0]} (and {len(clash) - 1} more) is in the live improvement "
                                            f"claim of {c['session']} on {c['packageId']}")
            fence = 1 + max([data.get("fence", 0)] + [c.get("fence", 0) for c in data["claims"]])
            data["fence"] = fence
            self.last_fence = fence
            attempt = 1 + sum(1 for c in data["claims"] if c["packageId"] == package["packageId"] and c["role"] == role)
            claim = {"packageId": package["packageId"], "session": session, "role": role, "state": "CLAIMED",
                     "ttl": ttl, "members": [{"id": m["id"], "digest": m["digest"] if "digest" in m else m["sha256"]}
                                  for m in package["members"]],
                     "claimedAt": _stamp(now), "heartbeatAt": _stamp(now),
                     "expiresAt": _stamp(now + datetime.timedelta(seconds=ttl)), "attempt": attempt,
                     "baseCommit": base_commit, "history": [], "completion": None, "fence": fence}
            if adversarial:
                claim["adversarialBinding"] = package["adversarialBinding"]
            if exclusive_lr7c:
                claim["exclusiveLR7C"] = True
            if "preparedPool" in package:
                claim["preparedPool"] = package["preparedPool"]
                if "poolRefillSuggested" in package:
                    claim["poolRefillSuggested"] = package["poolRefillSuggested"]
            if exclusive_reconciliation:
                claim["reconciliationTargetDigests"] = package["reconciliationTargetDigests"]
            if exclusive_recheck:
                claim["exclusiveSourceRecheck"] = True
            if exclusive_temporal:
                claim["exclusiveTemporal"] = True
                claim["temporalAssessmentIds"] = package["assessmentIds"]
            if "findingTargets" in package:
                if role != "IMPROVER":
                    raise ConflictError("finding-bound remediation requires IMPROVER")
                claim["findingTargets"] = package["findingTargets"]
            entry = {"at": _stamp(now), "actor": session, "from": "QUEUED", "to": "CLAIMED",
                     "reason": f"claimed as {role}", "baseCommit": base_commit}
            if self.request_id:
                self._bind_request(entry)
            claim["history"].append(entry)
            data["claims"].append(claim)
            return True

        return self._mutate(base_revision, change, f"claim {package['packageId']} {session}")

    def heartbeat(self, package_id, session, ttl=None, base_revision=None, fence=None):
        """Renew the lease for ttl seconds (default the claim's own), at most MAX_TTL."""
        self._check_ttl(ttl)

        def change(data, now):
            self._reap(data, now)  # an expired lease is lost even if the owner is still working
            claim = self._find(data, package_id, session, fence)
            claim["heartbeatAt"] = _stamp(now)
            claim["expiresAt"] = _stamp(now + datetime.timedelta(seconds=ttl or claim["ttl"]))
            if self.request_id:
                # Renewal changes a lease, not its lifecycle state. Persist an
                # auditable same-state event so a crash cannot extend it twice.
                self._step(claim, claim["state"], now, session, "lease renewed")
            return True

        return self._mutate(base_revision, change, f"heartbeat {package_id} {session}")

    renew = heartbeat

    def transition(self, package_id, session, to, reason, base_revision=None, fence=None):
        if to not in STATES:
            raise ValueError("unknown state")

        def change(data, now):
            self._reap(data, now)
            claim = self._find(data, package_id, session, fence)
            if to not in ALLOWED[claim["state"]]:
                raise ConflictError(f"{claim['state']} cannot become {to}")
            if to in {"REVIEWING", "IMPROVING"} and to not in ROLE_STATES[claim["role"]]:
                raise ConflictError(f"a {claim['role']} cannot be {to}")
            self._step(claim, to, now, session, reason)
            if to not in ACTIVE:
                claim["expiresAt"] = None
            return True

        return self._mutate(base_revision, change, f"{to.lower()} {package_id} {session}")

    def release(self, package_id, session, reason="released", base_revision=None, fence=None):
        return self.transition(package_id, session, "QUEUED", reason, base_revision, fence)

    ADVANCE = {"CLAIMED": {"REVIEWER": "REVIEWING", "IMPROVER": "IMPROVING"},
               "REVIEWING": {"REVIEWER": "READY"}, "IMPROVING": {"IMPROVER": "AWAITING_REVIEW"},
               "AWAITING_REVIEW": {"REVIEWER": "READY", "IMPROVER": "READY"}}

    def complete(self, package_id, session, current_digests, blocked=(), base_revision=None, reason="completed",
                 fence=None, advance=False):
        """current_digests: {id: digest now}. blocked: member IDs that stay blocked (recorded, not completed).
        A changed or missing digest marks the claim STALE and raises StaleError. advance: first step the claim
        through the allowed states to READY in the same transaction (each step is recorded); used by the remote
        interface, whose sessions do not report intermediate states."""
        blocked = sorted(set(blocked))

        def change(data, now):
            self._reap(data, now)
            claim = self._find(data, package_id, session, fence)
            members = {m["id"]: m["digest"] for m in claim["members"]}
            if set(blocked) - set(members):
                raise ConflictError("blocked IDs must be members of the package")
            end = "BLOCKED" if not set(members) - set(blocked) else "COMPLETE"
            # advancing records the session's own report that its work is done; readiness stays with protocol.evaluate
            while advance and end == "COMPLETE" and claim["state"] in self.ADVANCE:
                self._step(claim, self.ADVANCE[claim["state"]][claim["role"]], now, session, "advanced for completion")
            if end not in ALLOWED[claim["state"]]:  # complete is a transition like any other: ALLOWED applies
                raise ConflictError(f"{claim['state']} cannot become {end}")
            changed = sorted(i for i, d in members.items() if current_digests.get(i) != d)
            if changed:
                self._step(claim, "STALE", now, session, f"{len(changed)} member digest(s) changed, first {changed[0]}")
                claim["expiresAt"] = None
                claim["completion"] = {"staleIds": changed}
                raise StaleError(f"{len(changed)} member digest(s) changed since the claim")
            done = sorted(set(members) - set(blocked))
            claim["completion"] = {"completed": done, "blocked": blocked}
            self._step(claim, end, now, session,
                       reason if not blocked else f"{reason}; {len(blocked)} blocked")
            claim["expiresAt"] = None
            return True

        return self._mutate(base_revision, change, f"complete {package_id} {session}")

    def expire_stale(self, base_revision=None):
        """Requeue expired leases; explicit remote requests also persist an exact replay receipt.

        Unbound maintenance sweeps still advance the revision only when a lease expires.
        A bound no-op must be recorded too, so a lost response cannot expire later claims.
        """
        self.last_expired = []

        def change(data, now):
            changed = self._reap(data, now)
            if self.request_id:
                data.setdefault("expireReceipts", {})[self.request_id] = {
                    "requestDigest": self.request_digest,
                    "revision": data["revision"] + 1,
                    "requeued": self.last_expired,
                }
                return True
            return changed

        return self._mutate(base_revision, change, "expire")

    def retrying(self, operation, attempts=6, pause=0.2, sleep=time.sleep):
        """Run operation() again after a lost shared-ledger race (PushRejected), with growing pauses. Only for
        operations without a base revision: each attempt re-reads and re-checks everything. A semantic conflict is
        never retried."""
        for attempt in range(attempts):
            try:
                return operation()
            except PushRejected:
                if attempt == attempts - 1:
                    raise
                sleep(pause * (2 ** attempt) * (0.5 + random.random() / 2))

    # reads ---------------------------------------------------------------------------------------------
    def live(self, now=None):
        now = now or self.now()
        return [c for c in self.load()["claims"] if c["state"] in ACTIVE and _parse(c["expiresAt"]) > now]

    def status(self, now=None, *, data=None):
        """Live, expired and stale claims from a single read-only ledger snapshot."""
        now = now or self.now()
        out = {"live": [], "expired": [], "stale": []}
        for c in (self.load() if data is None else data)["claims"]:
            row = {"packageId": c["packageId"], "session": c["session"], "role": c["role"], "state": c["state"],
                   "fence": c.get("fence"), "expiresAt": c["expiresAt"]}
            if c["state"] in ACTIVE:
                out["live" if _parse(c["expiresAt"]) > now else "expired"].append(row)
            elif c["state"] == "STALE":
                out["stale"].append(row)
        return out

    def summary(self, *, data=None):
        """Raw attempt totals plus a read-only latest-attempt projection.

        A QUEUED entry is a released/expired attempt, not an independently
        eligible package. Never use this projection to acquire or release a claim.
        """
        data = self.load() if data is None else data
        states = {s: 0 for s in STATES}
        completed = blocked = 0
        for c in data["claims"]:
            states[c["state"]] += 1
            done = c.get("completion") or {}
            completed += len(done.get("completed", []))
            blocked += len(done.get("blocked", []))
        # A retry appends a new fenced attempt, retaining prior attempts for audit.
        # Group only identical session/role/package/member-digest bindings; independent
        # reviewers and new digests must not disappear from the projection.
        groups = {}
        for c in data["claims"]:
            key = (c["packageId"], c["role"], c["session"],
                   tuple(sorted((m["id"], m["digest"]) for m in c["members"])))
            groups.setdefault(key, []).append(c)
        latest_states = {s: 0 for s in STATES}
        historical_states = {s: 0 for s in STATES}
        for attempts in groups.values():
            latest = max(attempts, key=lambda c: c.get("fence", 0))
            latest_states[latest["state"]] += 1
            for c in attempts:
                if c is not latest:
                    historical_states[c["state"]] += 1
        return {"revision": data["revision"], "states": states, "membersCompleted": completed,
                "membersBlocked": blocked,
                "attemptProjection": {
                    "totalAttempts": len(data["claims"]),
                    "distinctSessionPackageRoleDigestBindings": len(groups),
                    "latestAttemptStates": latest_states,
                    "earlierAttemptStates": historical_states,
                    "notice": ("Latest attempt states are diagnostic, not eligible work, live leases, "
                               "unique accepted propositions or legal acceptance. Use claims.status "
                               "and current-digest planning for operational eligibility.")
                }}

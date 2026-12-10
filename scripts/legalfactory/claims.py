"""Durable claim ledger for review packages (ADR 0058, decision 6). Stores no secrets, only session identifiers.

Every operation is a compare-and-set on the ledger `revision` under an exclusive file lock and replaces the file
atomically. An IMPROVER claim is exclusive per proposition; REVIEWER claims are read-only and may overlap."""
import datetime
import fcntl
import json
import os
import pathlib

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


class StaleError(ConflictError):
    """A member's digest changed since the claim; the claim was marked STALE and cannot complete."""


def _utc():
    return datetime.datetime.now(datetime.timezone.utc)


def _stamp(moment):
    return moment.astimezone(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def _parse(text):
    return datetime.datetime.fromisoformat(text.replace("Z", "+00:00"))


class Ledger:
    def __init__(self, path, now=_utc):
        self.path = pathlib.Path(path)
        self.now = now

    # storage -------------------------------------------------------------------------------------------
    def load(self):
        if not self.path.is_file():
            return {"ledgerVersion": LEDGER_VERSION, "revision": 0, "claims": []}
        return json.loads(self.path.read_bytes())

    def _mutate(self, base_revision, change):
        """Lock, check the revision, apply change(data, now) -> bool (changed), write atomically. Returns revision."""
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with open(str(self.path) + ".lock", "a+") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            data = self.load()
            if base_revision is not None and data["revision"] != base_revision:
                raise ConflictError(f"ledger revision is {data['revision']}, not {base_revision}")
            failure = None
            try:
                changed = change(data, self.now())
            except StaleError as error:  # the STALE mark is stored, then the refusal is raised
                changed, failure = True, error
            if changed:
                data["revision"] += 1
                temp = self.path.with_name(self.path.name + f".{os.getpid()}.tmp")
                with open(temp, "wb") as out:
                    out.write((json.dumps(data, sort_keys=True, indent=1) + "\n").encode())
                    out.flush()
                    os.fsync(out.fileno())
                os.replace(temp, self.path)
            if failure:
                raise failure
            return data["revision"]

    # helpers -------------------------------------------------------------------------------------------
    @staticmethod
    def _step(claim, to, now, actor, reason, commit=None):
        claim["history"].append({"at": _stamp(now), "actor": actor, "from": claim["state"], "to": to,
                                 "reason": reason, "baseCommit": commit or claim.get("baseCommit")})
        claim["state"] = to

    def _reap(self, data, now):
        """Expired leases go back to QUEUED. Runs under the lock, so a heartbeat cannot be missed."""
        changed = False
        for claim in data["claims"]:
            if claim["state"] in ACTIVE and _parse(claim["expiresAt"]) <= now:
                self._step(claim, "QUEUED", now, "ledger", "lease expired")
                claim["expiresAt"] = None
                changed = True
        return changed

    @staticmethod
    def _find(data, package_id, session):
        for claim in data["claims"]:
            if claim["packageId"] == package_id and claim["session"] == session and claim["state"] in ACTIVE:
                return claim
        raise ConflictError(f"{session} holds no live claim on {package_id}")

    # operations ----------------------------------------------------------------------------------------
    def claim(self, package, session, role, ttl, base_revision=None, base_commit=None):
        """package: {packageId, members [{id, digest}]}; a member may give `sha256` instead of `digest` (pilot packages file). ttl in seconds."""
        if role not in ROLES or not protocol.SESSION.fullmatch(str(session)) or ttl <= 0:
            raise ValueError("role, session or ttl is invalid")
        if not protocol.PACKAGE.fullmatch(package["packageId"]):
            raise ValueError("bad package ID")
        ids = {m["id"] for m in package["members"]}

        def change(data, now):
            self._reap(data, now)
            live = [c for c in data["claims"] if c["state"] in ACTIVE]
            if any(c["packageId"] == package["packageId"] and c["session"] == session for c in live):
                raise ConflictError(f"{session} already holds a claim on {package['packageId']}")
            if role == "IMPROVER":
                for c in live:
                    if c["role"] == "IMPROVER" and ids & {m["id"] for m in c["members"]}:
                        clash = sorted(ids & {m["id"] for m in c["members"]})
                        raise ConflictError(f"{clash[0]} (and {len(clash) - 1} more) is in the live improvement "
                                            f"claim of {c['session']} on {c['packageId']}")
            attempt = 1 + sum(1 for c in data["claims"] if c["packageId"] == package["packageId"] and c["role"] == role)
            claim = {"packageId": package["packageId"], "session": session, "role": role, "state": "CLAIMED",
                     "ttl": ttl, "members": [{"id": m["id"], "digest": m["digest"] if "digest" in m else m["sha256"]}
                                  for m in package["members"]],
                     "claimedAt": _stamp(now), "heartbeatAt": _stamp(now),
                     "expiresAt": _stamp(now + datetime.timedelta(seconds=ttl)), "attempt": attempt,
                     "baseCommit": base_commit, "history": [], "completion": None}
            claim["history"].append({"at": _stamp(now), "actor": session, "from": "QUEUED", "to": "CLAIMED",
                                     "reason": f"claimed as {role}", "baseCommit": base_commit})
            data["claims"].append(claim)
            return True

        return self._mutate(base_revision, change)

    def heartbeat(self, package_id, session, ttl=None, base_revision=None):
        def change(data, now):
            self._reap(data, now)  # an expired lease is lost even if the owner is still working
            claim = self._find(data, package_id, session)
            claim["heartbeatAt"] = _stamp(now)
            claim["expiresAt"] = _stamp(now + datetime.timedelta(seconds=ttl or claim["ttl"]))
            return True

        return self._mutate(base_revision, change)

    def transition(self, package_id, session, to, reason, base_revision=None):
        if to not in STATES:
            raise ValueError("unknown state")

        def change(data, now):
            self._reap(data, now)
            claim = self._find(data, package_id, session)
            if to not in ALLOWED[claim["state"]]:
                raise ConflictError(f"{claim['state']} cannot become {to}")
            if to in {"REVIEWING", "IMPROVING"} and to not in ROLE_STATES[claim["role"]]:
                raise ConflictError(f"a {claim['role']} cannot be {to}")
            self._step(claim, to, now, session, reason)
            if to not in ACTIVE:
                claim["expiresAt"] = None
            return True

        return self._mutate(base_revision, change)

    def release(self, package_id, session, reason="released", base_revision=None):
        return self.transition(package_id, session, "QUEUED", reason, base_revision)

    def complete(self, package_id, session, current_digests, blocked=(), base_revision=None, reason="completed"):
        """current_digests: {id: digest now}. blocked: member IDs that stay blocked (recorded, not completed).
        A changed or missing digest marks the claim STALE and raises StaleError."""
        blocked = sorted(set(blocked))

        def change(data, now):
            self._reap(data, now)
            claim = self._find(data, package_id, session)
            members = {m["id"]: m["digest"] for m in claim["members"]}
            if set(blocked) - set(members):
                raise ConflictError("blocked IDs must be members of the package")
            end = "BLOCKED" if not set(members) - set(blocked) else "COMPLETE"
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

        return self._mutate(base_revision, change)

    def expire_stale(self, base_revision=None):
        """Requeue every expired lease. The revision only advances when something expired."""
        return self._mutate(base_revision, self._reap)

    # reads ---------------------------------------------------------------------------------------------
    def live(self, now=None):
        now = now or self.now()
        return [c for c in self.load()["claims"] if c["state"] in ACTIVE and _parse(c["expiresAt"]) > now]

    def summary(self):
        """Counts of claims by state and of members completed or blocked by completed claims."""
        data = self.load()
        states = {s: 0 for s in STATES}
        completed = blocked = 0
        for c in data["claims"]:
            states[c["state"]] += 1
            done = c.get("completion") or {}
            completed += len(done.get("completed", []))
            blocked += len(done.get("blocked", []))
        return {"revision": data["revision"], "states": states, "membersCompleted": completed,
                "membersBlocked": blocked}

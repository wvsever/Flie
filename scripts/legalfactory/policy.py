"""Versioned review policy: who must pass a proposition before it is factory-ready (ADR 0058, amendment).

Policy files live in docs/legal-knowledge/review/policy/review-policy-<semver>.json. The highest version is current.
Pure functions over dictionaries; the only file access is `load`. No clock, no network, no model calls."""
import hashlib
import json
import pathlib
import re

POLICY_DIR = pathlib.Path(__file__).resolve().parents[2] / "docs/legal-knowledge/review/policy"
FAMILY_NAMES = ("Fable", "Opus", "Sonnet", "Haiku", "GPT-6.2")
TIERS = ("P0", "P1", "P2", "P3", "UNKNOWN")
SEMVER = re.compile(r"(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)\Z")
_CACHE = {}


class PolicyError(ValueError):
    pass


def version_key(version):
    return tuple(int(x) for x in version.split("."))


def validate_policy(policy, where="policy"):
    """Structural checks of one policy dictionary. Raises PolicyError. Returns the policy."""
    if not isinstance(policy, dict):
        raise PolicyError(f"{where} must be an object")
    required = {"policyVersion", "acceptedOn", "basis", "honours", "scheduledFamilies", "qualifyingFamilies", "tiers"}
    if set(policy) != required:
        raise PolicyError(f"{where}: missing {sorted(required - set(policy))} unexpected {sorted(set(policy) - required)}")
    if not isinstance(policy["policyVersion"], str) or not SEMVER.fullmatch(policy["policyVersion"]):
        raise PolicyError(f"{where}: policyVersion must be semver")
    if not isinstance(policy["acceptedOn"], str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", policy["acceptedOn"]):
        raise PolicyError(f"{where}: acceptedOn must be a date")
    for key in ("basis", "honours", "scheduledFamilies", "qualifyingFamilies"):
        value = policy[key]
        if not isinstance(value, list) or len(set(map(str, value))) != len(value) or not all(isinstance(x, str) for x in value):
            raise PolicyError(f"{where}: {key} must be a list of distinct strings")
    for v in policy["honours"]:
        if not SEMVER.fullmatch(v) or version_key(v) >= version_key(policy["policyVersion"]):
            raise PolicyError(f"{where}: honours must name lower policy versions")
    for key in ("scheduledFamilies", "qualifyingFamilies"):
        if not policy[key] or not set(policy[key]) <= set(FAMILY_NAMES):
            raise PolicyError(f"{where}: {key} must be a non-empty list of known families")
    tiers = policy["tiers"]
    if not isinstance(tiers, dict) or set(tiers) != set(TIERS):
        raise PolicyError(f"{where}: tiers must be exactly {list(TIERS)}")
    qualifying = set(policy["qualifyingFamilies"])
    for tier, spec in tiers.items():
        if not isinstance(spec, dict) or set(spec) != {"requirements", "audit"}:
            raise PolicyError(f"{where}.{tier}: needs requirements and audit")
        reqs = spec["requirements"]
        if not isinstance(reqs, list) or not reqs:
            raise PolicyError(f"{where}.{tier}: requirements must be a non-empty list")
        for n, req in enumerate(reqs):
            _requirement(req, qualifying, f"{where}.{tier}.requirements[{n}]", {"families", "sessions"}, {"blind"})
        audit = spec["audit"]
        if audit is not None:
            _requirement(audit, qualifying, f"{where}.{tier}.audit", {"families", "rate", "seed"}, set())
            rate = audit["rate"]
            if isinstance(rate, bool) or not isinstance(rate, (int, float)) or not 0 <= rate <= 1:
                raise PolicyError(f"{where}.{tier}.audit: rate must be between 0 and 1")
            if not isinstance(audit["seed"], str) or not audit["seed"]:
                raise PolicyError(f"{where}.{tier}.audit: seed must be a non-empty string")
    return policy


def _requirement(req, qualifying, where, required, optional):
    if not isinstance(req, dict) or not required <= set(req) <= required | optional:
        raise PolicyError(f"{where}: needs {sorted(required)}, may have {sorted(optional)}")
    fams = req["families"]
    if not isinstance(fams, list) or not fams or not set(fams) <= qualifying or len(set(fams)) != len(fams):
        raise PolicyError(f"{where}: families must be distinct qualifying families")
    if "sessions" in req and (isinstance(req["sessions"], bool) or not isinstance(req["sessions"], int) or req["sessions"] < 1):
        raise PolicyError(f"{where}: sessions must be a positive integer")
    if "blind" in req and not isinstance(req["blind"], bool):
        raise PolicyError(f"{where}: blind must be a boolean")


def load(directory=None):
    """{version: policy} for every review-policy-<version>.json, validated. Cached per directory."""
    directory = pathlib.Path(directory or POLICY_DIR)
    key = str(directory.resolve())
    if key in _CACHE:
        return _CACHE[key]
    policies = {}
    for path in sorted(directory.glob("review-policy-*.json")):
        policy = validate_policy(json.loads(path.read_bytes()), path.name)
        if path.name != f"review-policy-{policy['policyVersion']}.json":
            raise PolicyError(f"{path.name}: file name must match policyVersion {policy['policyVersion']}")
        policies[policy["policyVersion"]] = policy
    for policy in policies.values():
        missing = [v for v in policy["honours"] if v not in policies]
        if missing:
            raise PolicyError(f"policy {policy['policyVersion']} honours unknown {missing}")
    if not policies:
        raise PolicyError(f"no review policy in {directory}")
    _CACHE[key] = policies
    return policies


def current(policies=None):
    """The policy with the highest version."""
    policies = policies or load()
    return policies[max(policies, key=version_key)]


def honoured(policies, version):
    """Versions that `version` honours, transitively, newest first. Does not include `version`."""
    seen, stack = [], list(policies[version]["honours"])
    while stack:
        v = stack.pop()
        if v not in seen:
            seen.append(v)
            stack.extend(policies[v]["honours"])
    return sorted(seen, key=version_key, reverse=True)


def accepted(policies, version):
    """Result policy versions that policy `version` counts as its own: itself and those it honours."""
    return [version] + honoured(policies, version)


def audit_selected(policy, priority, pid):
    """Deterministic audit selection: SHA-256 of '<seed>:<id>' read as a fraction of 2**256 is below the rate."""
    audit = policy["tiers"][priority]["audit"]
    if not audit:
        return False
    fraction = int(hashlib.sha256(f"{audit['seed']}:{pid}".encode("utf-8")).hexdigest(), 16) / 2 ** 256
    return fraction < audit["rate"]


def requirements(policy, priority, pid):
    """Requirement list for the tier, plus the audit slot when `pid` is selected."""
    spec = policy["tiers"][priority]
    reqs = [dict(r, blind=r.get("blind", False)) for r in spec["requirements"]]
    if audit_selected(policy, priority, pid):
        reqs.append({"families": list(spec["audit"]["families"]), "sessions": 1, "blind": False, "audit": True})
    return reqs


def _label(req):
    names = " or ".join(req["families"])
    kind = "audit PASS" if req.get("audit") else ("blind PASS" if req["blind"] else "PASS")
    return f"{kind} from {names}"


def _earliest_unblind(passes):
    """The session that finished first, if it attests no blind pass and a blind-attesting session finished later."""
    timed = [p for p in passes if p.get("when") is not None]
    if not timed:
        return None
    first = min(timed, key=lambda p: (p["when"], p["session"]))
    if any(p["session"] == first["session"] and p.get("blind") for p in passes):
        return None
    later_blind = any(p.get("blind") and p["session"] != first["session"] and p["when"] > first["when"] for p in timed)
    return first["session"] if later_blind else None


def gate(policy, priority, pid, passes, accept_versions=None):
    """Is the policy's gate met by `passes`? Returns (met, missing reasons).

    passes: dicts with session, family, blind and policyVersion, one per qualifying PASS on the current digest
    (a session may appear more than once). accept_versions limits which result policy versions count; None counts all.
    One session fills at most one requirement slot, so two passes by one session never meet a two-session need.
    Only families the policy qualifies count, and a blind requirement takes only passes attested blind."""
    qualifying = set(policy["qualifyingFamilies"])
    counted = [p for p in passes if p["family"] in qualifying
               and (accept_versions is None or p.get("policyVersion", "1.0.0") in accept_versions)]
    # Blindness is pairwise: a session cannot have seen a conclusion written after it finished. So the earliest
    # finished session counts as blind when another session that attests blind finished after it.
    first = _earliest_unblind(counted)
    sessions = {}  # session -> [(family, blind)]
    for p in counted:
        sessions.setdefault(p["session"], []).append((p["family"], bool(p.get("blind")) or p["session"] == first))
    reqs = requirements(policy, priority, pid)
    slots = [(n, r) for n, r in enumerate(reqs) for _ in range(r["sessions"])]
    # most restrictive first: blind, then fewer families, so a greedy tie never matters (matching below is exact)
    slots.sort(key=lambda s: (not s[1]["blind"], len(s[1]["families"]), s[0]))

    def fits(session, req):
        return any(f in req["families"] and (b or not req["blind"]) for f, b in sessions[session])

    owner = {}  # session -> slot index

    def place(slot, seen):
        for session in sorted(sessions):
            if session in seen or not fits(session, slots[slot][1]):
                continue
            seen.add(session)
            if session not in owner or place(owner[session], seen):
                owner[session] = slot
                return True
        return False

    for s in range(len(slots)):
        place(s, set())
    # a successful place() may move earlier owners, so count what is actually matched
    matched = set(owner.values())
    missing = {}
    for s in range(len(slots)):
        if s not in matched:
            missing.setdefault(slots[s][0], 0)
            missing[slots[s][0]] += 1
    reasons = []
    for n in sorted(missing):
        req = reqs[n]
        need = missing[n]
        reasons.append(f"needs an independent {_label(req)} on this digest"
                       + (f" ({need} more session{'s' if need > 1 else ''}, each separate)" if req["sessions"] > 1 or need > 1 else ""))
    return not reasons, reasons

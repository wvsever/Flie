"""Load, validate and reconcile review result files; compute per-proposition readiness (ADR 0058).

Reads files, never writes. Graph and evidence verdicts are passed in so this module needs no graph code."""
import datetime
import collections
import json
import pathlib

from . import protocol

RESULT_NAME = "{package}-{phase}-{session}.json"


FUTURE_TOLERANCE = datetime.timedelta(minutes=10)


def _future(result, now=None):
    now = now or datetime.datetime.now(datetime.timezone.utc)
    return any(protocol._instant(result[k]) > now + FUTURE_TOLERANCE for k in ("startedAt", "completedAt"))


def load_results(directory):
    """Returns (entries, errors). entries: [(file name, result)] sorted by name; errors: [{file, error}].
    A file that is not valid, or whose name is not <packageId>-<phase>-<sessionId>.json, is reported and not used."""
    entries, errors = [], []
    directory = pathlib.Path(directory)
    if not directory.is_dir():
        return entries, errors
    for path in sorted(directory.glob("*.json")):
        try:
            result = protocol.validate_result(json.loads(path.read_bytes()))
        except (protocol.ProtocolError, ValueError, TypeError, KeyError) as error:
            errors.append({"file": path.name, "error": str(error)})
            continue
        if _future(result):
            errors.append({"file": path.name, "error": "startedAt or completedAt lies in the future; record real times"})
            continue
        expected = RESULT_NAME.format(package=result["packageId"], phase=result["phase"],
                                      session=result["actor"]["sessionId"])
        if path.name != expected:
            errors.append({"file": path.name, "error": f"file name must be {expected}"})
            continue
        entries.append((path.name, result))
    return entries, errors


def member_digest(member):
    """A package member's digest: `digest` (queue files) or `sha256` (the pilot's packages file)."""
    return member["digest"] if "digest" in member else member["sha256"]


def plain(entries):
    return [result for _, result in entries]


def reconcile(entries, manifest=None):
    """Cross-check result files. Without a manifest only duplicates are found.

    With a manifest (a package: packageId and members [{id, digest}]) every result of that package must assign
    exactly its members. Returns {errors, stale}. stale lists items reviewed at another digest than the manifest's."""
    errors, stale = [], []
    seen = collections.defaultdict(list)
    for name, result in entries:
        seen[(result["packageId"], result["phase"], result["actor"]["sessionId"])].append(name)
    for key, names in sorted(seen.items()):
        if len(names) > 1:
            errors.append(f"{key[0]} {key[1]} by {key[2]} is recorded twice: {', '.join(sorted(names))}")
    if manifest is not None:
        members = {m["id"]: member_digest(m) for m in manifest["members"]}
        for name, result in entries:
            if result["packageId"] != manifest["packageId"]:
                continue
            assigned = set(result["assigned"])
            for pid in sorted(set(members) - assigned):
                errors.append(f"{name}: package member {pid} is missing from the result")
            for pid in sorted(assigned - set(members)):
                errors.append(f"{name}: {pid} is not a member of package {manifest['packageId']}")
            for item in result["items"]:
                digest = members.get(item["propositionId"])
                if digest is not None and item["inputSha256"] != digest:
                    stale.append({"file": name, "id": item["propositionId"], "reviewed": item["inputSha256"],
                                  "current": digest})
    return {"errors": errors, "stale": stale}


def index_by_proposition(results):
    """{propositionId: [results that mention it]} for fast per-record readiness."""
    out = collections.defaultdict(list)
    for result in results:
        ids = {i["propositionId"] for i in result["items"]} | {b["propositionId"] for b in result["blocked"]}
        if result["phase"] == "IMPROVEMENT":  # a successor written by an improver is not independent of it
            ids |= {s for i in result["items"] for s in i.get("successorIds", [])}
        for pid in sorted(ids):
            out[pid].append(result)
    return out


def package_readiness(props, results, graph_ok=None, evidence_ok=None, authors=(), policies=None):
    """Readiness of each proposition. props: {id: {digest, priority, lifecycle, relationships}}, and
    undatedDigest when the record may differ from an earlier revision only by an added start date.
    graph_ok / evidence_ok: {id: bool}; an id that is missing is *not validated* and never ready.
    Returns {id: {ready, reasons, families, warnings, gatePolicy, auditSelected, applicability}}."""
    graph_ok = {} if graph_ok is None else graph_ok
    evidence_ok = {} if evidence_ok is None else evidence_ok
    by_pid = index_by_proposition(results)
    digests = {pid: p["digest"] for pid, p in props.items()}
    undated = {pid: p["undatedDigest"] for pid, p in props.items() if p.get("undatedDigest")}
    out = {}
    for pid in sorted(props):
        p = props[pid]
        out[pid] = protocol.evaluate(
            pid, p["digest"], p.get("gatePriority", p["priority"]), by_pid.get(pid, []), p.get("lifecycle", "ACTIVE"),
            graph_ok.get(pid), evidence_ok.get(pid), authors, policies, p.get("relationships", ()), digests, undated)
        del out[pid]["sessions"]
    return out

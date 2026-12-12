"""Conservative, read-only routing of improvement work. Never changes the review gate."""
from . import pilot, protocol


def plan(snap, package, follow_up=()):
    """Partition a pinned package into edit, no-edit, recheck and excluded records.

    Use a fully validated snapshot, not an agent's list of findings. A missing review,
    stale revision or invalid check can never be treated as a clean record.
    """
    if snap.get("resultErrors"):
        raise ValueError("invalid review results; fix them before routing improvements")
    members = package["members"]
    ids = [m["id"] for m in members]
    if not ids or len(ids) != len(set(ids)):
        raise ValueError("package must contain distinct members")
    follow_up = set(follow_up)
    if follow_up - set(ids):
        raise ValueError("follow-up IDs must be members of the package")
    records, items = snap["records"], []
    by_id = {}
    for name, result in snap["results"]:
        if result["phase"] == "IMPROVEMENT":
            continue
        for item in result["items"]:
            by_id.setdefault(item["propositionId"], []).append((name, item, False))
        for item in result["blocked"]:
            by_id.setdefault(item["propositionId"], []).append((name, item, True))
    for member in members:
        pid = member["id"]
        pinned = member.get("digest", member.get("sha256"))
        if not isinstance(pinned, str) or not protocol.SHA.fullmatch(pinned):
            raise ValueError(f"{pid}: package member must bind a digest")
        rec = records.get(pid)
        digest = rec["digest"] if rec else None
        observations = []
        for name, item, blocked in by_id.get(pid, []):
            if item.get("inputSha256", digest) != digest:
                continue
            observations.append({
                "result": name,
                "disposition": "BLOCKED" if blocked else item["disposition"],
                "findingIds": [f["id"] for f in item.get("findings", [])],
            })
        observations.sort(key=lambda o: o["result"])
        findings = any(o["findingIds"] for o in observations)
        blocked = any(o["disposition"] == "BLOCKED" for o in observations)
        nonpass = any(o["disposition"] != "PASS" for o in observations)
        if rec is None or digest != pinned:
            route, reason = "RECHECK", "missing or changed package revision"
        elif rec["lifecycle"] != "ACTIVE" or rec["status"] == "REJECTED":
            route, reason = "EXCLUDED", f"{rec['lifecycle']} / {rec['status']}; not an ordinary improvement"
        elif rec.get("structural") != "PASS" or rec.get("graph") != "PASS" or rec.get("sourceDrift"):
            route, reason = "RECHECK", "evidence, graph or source validation needs attention"
        elif blocked:
            route, reason = "RECHECK", "review recorded a blocker; resolve or escalate"
        elif findings or pid in follow_up:
            route, reason = "IMPROVE", "review finding or explicit follow-up requires investigation"
        elif nonpass or not rec.get("ready") or not observations:
            route, reason = "RECHECK", "not a clean, independently reviewed current revision"
        else:
            route, reason = "NO_EDIT", "current gate met and no review findings or follow-ups"
        items.append({"id": pid, "pinnedDigest": pinned, "currentDigest": digest, "route": route,
                      "reason": reason, "reviewResults": observations, "readinessReasons": rec["reasons"] if rec else []})
    edits = [{"id": i["id"], "digest": i["currentDigest"]} for i in items if i["route"] == "IMPROVE"]
    scope = "improvement:" + package["packageId"]
    version = protocol.CURRENT_PROTOCOL_VERSION
    packages = []
    if edits:
        packages.append({"packageId": pilot.package_id(scope, [(m["id"], m["digest"]) for m in edits], version),
                         "scope": scope, "protocolVersion": version, "members": edits})
    return {"schemaVersion": "1.0.0", "parentPackageId": package["packageId"],
            "baseCommit": snap.get("baseCommit"), "items": items, "packages": packages,
            "counts": {route: sum(i["route"] == route for i in items)
                       for route in ("IMPROVE", "NO_EDIT", "RECHECK", "EXCLUDED")}}

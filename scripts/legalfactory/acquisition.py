"""Durable source-acquisition intent and receipt protocol.

Only IDs from fetch-approved dated manifests on trusted main are admitted. The
request executor never downloads bytes; the separate acquisition worker handles
transport, and only the independent reviewed importer can publish legal sources.
"""
import hashlib
import json
import pathlib
import re
import subprocess
import urllib.parse

SOURCE_ID = re.compile(r"[a-z0-9-]{1,160}\Z")
REQUEST_ID = re.compile(r"fr-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\Z")
MANIFEST = re.compile(r"legal-acquisition-(?:retry-)?\d{4}-\d{2}-\d{2}\.json\Z")
INTENTS = "acquisition-intents"
RECEIPTS = "acquisition-receipts"
MAX_SOURCES = 10
MAX_REQUESTS_PER_RUN = 5
MAX_TARGETS_PER_RUN = 20


def encode(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, indent=2) + "\n").encode()


def unchecked_out_manifests(root):
    """Dated manifests of the checked-out commit that a sparse checkout left out.

    Without them admission would call an approved source unapproved, or miss a second location."""
    done = subprocess.run(["git", "ls-tree", "--name-only", "HEAD", "docs/"], cwd=root, capture_output=True, text=True)
    names = [pathlib.PurePosixPath(line).name for line in done.stdout.splitlines()] if done.returncode == 0 else []
    return [name for name in names if MANIFEST.fullmatch(name) and not (root / "docs" / name).is_file()]


def approved_bindings(root):
    """Same dated-manifest admission boundary as the existing backlog planner."""
    locations = {}
    for path in sorted((root / "docs").glob("legal-acquisition-*.json")):
        if not MANIFEST.fullmatch(path.name) or path.is_symlink() or not path.is_file():
            continue
        for row in json.loads(path.read_text(encoding="utf-8"))["sources"]:
            ident, url = row.get("id"), row.get("url", "")
            if not isinstance(ident, str) or not SOURCE_ID.fullmatch(ident):
                continue
            if row.get("mode") != "fetch" or row.get("authority") != "LEGISLATION":
                continue
            parsed = urllib.parse.urlsplit(url)
            if (parsed.scheme != "https" or not parsed.hostname or parsed.username is not None
                    or parsed.password is not None or parsed.port not in (None, 443)
                    or "/mopdf/" in parsed.path.lower()):
                continue
            binding = hashlib.sha256(encode({k: row.get(k) for k in
                                              ('url', 'authority', 'mode', 'language', 'version', 'instrumentDate')})).hexdigest()
            locations.setdefault(ident, set()).add(binding)
    # Multiple locations for a single ID require reconciliation rather than
    # arbitrarily selecting a legal manifestation for an agent.
    return {ident: next(iter(bindings)) for ident, bindings in locations.items() if len(bindings) == 1}


def approved_ids(root):
    return set(approved_bindings(root))


def bind_plan(plan, root):
    current = approved_bindings(root)
    plan['approvedByRequest'] = {
        i['requestId']: [sid for sid in i['sourceIds'] if current.get(sid) == i['sourceBindings'][sid]]
        for i in plan['requests']
    }
    plan['approvedSourceIds'] = sorted({sid for ids in plan['approvedByRequest'].values() for sid in ids})
    return plan


def intent_path(request_id):
    return f"{INTENTS}/{request_id}.json"


def receipt_path(request_id):
    return f"{RECEIPTS}/{request_id}.json"


def check_intent(intent, ident):
    if (not isinstance(intent, dict) or not REQUEST_ID.fullmatch(ident)
            or intent.get("requestId") != ident or intent.get("schemaVersion") != "1.0.0"):
        raise ValueError("invalid stored acquisition intent")
    ids = intent.get("sourceIds")
    if (not isinstance(ids, list) or not 1 <= len(ids) <= MAX_SOURCES
            or not all(isinstance(s, str) and SOURCE_ID.fullmatch(s) for s in ids)
            or len(ids) != len(set(ids))):
        raise ValueError("invalid stored acquisition source IDs")
    bindings = intent.get("sourceBindings")
    if (not isinstance(bindings, dict) or set(bindings) != set(ids)
            or not all(isinstance(v, str) and re.fullmatch(r"[a-f0-9]{64}", v) for v in bindings.values())):
        raise ValueError("invalid stored acquisition manifestation bindings")
    return intent


def pending(store):
    """Read one immutable response-tree snapshot. A coalesced or cancelled run loses no intent."""
    store.refresh()
    completed = store.names(RECEIPTS)
    intents = []
    for path in store.list(INTENTS):
        name = path.removeprefix(INTENTS + "/")
        if not name.endswith(".json") or name in completed:
            continue
        ident = name[:-5]
        if not REQUEST_ID.fullmatch(ident):
            raise ValueError("invalid acquisition intent path")
        intents.append(check_intent(json.loads(store.read(path)), ident))
    intents.sort(key=lambda i: (i["createdAt"], i["requestId"]))
    chosen, targets = [], set()
    for intent in intents:
        next_targets = targets | set(intent["sourceIds"])
        if len(chosen) >= MAX_REQUESTS_PER_RUN or len(next_targets) > MAX_TARGETS_PER_RUN:
            break
        chosen.append(intent)
        targets = next_targets
    return {"schemaVersion": "1.0.0", "requests": chosen, "sourceIds": sorted(targets)}


def candidate_view(artifact):
    """Only transport metadata, never raw downloaded HTML/PDF, enters Git."""
    if not isinstance(artifact, dict):
        return None
    sid, name, sha, size, run_id = (artifact.get(k) for k in ("sourceId", "file", "sha256", "bytes", "runId"))
    if (not isinstance(sid, str) or not SOURCE_ID.fullmatch(sid)
            or not isinstance(name, str) or name not in {sid + ".html", sid + ".pdf"}
            or not isinstance(sha, str) or not re.fullmatch(r"[a-f0-9]{64}", sha)
            or type(size) is not int or not 0 < size <= 16 * 1024 * 1024
            or not isinstance(run_id, str) or not run_id.isdecimal()
            or artifact.get("artifactName") != "legal-source-candidates"):
        return None
    return {k: artifact[k] for k in ("sourceId", "file", "sha256", "bytes", "runId", "artifactName",
                                     "expectedExpiryDay", "recopyComparison") if k in artifact}


def receipts(plan, backlog, report, attempts, run_id, artifact_id=None):
    """Produce terminal attempt receipts, not an assertion of legal validity.
    A later explicit request is subject to existing backoff and archive checks.
    """
    rows = backlog["rows"]
    results = {r["backlogKey"]: r for r in report["results"]}
    out = []
    for intent in plan["requests"]:
        approved = set(plan["approvedByRequest"][intent["requestId"]])
        items = []
        for sid in intent["sourceIds"]:
            matches = [r for r in rows if sid in r["sourceIds"]]
            item = {"sourceId": sid}
            if sid not in approved:
                item["status"] = "MANIFESTATION_CHANGED_OR_NO_LONGER_APPROVED"
            elif len(matches) != 1:
                item["status"] = "AMBIGUOUS_MANIFESTATION" if matches else "NOT_IN_BACKLOG"
            else:
                row = matches[0]
                result = results.get(row["key"])
                old = attempts.get(row["key"], {})
                item["status"] = result["outcome"] if result else row["status"]
                if item["status"] == "READY_FOR_CANDIDATE_FETCH":
                    item["status"] = "BATCH_CAPACITY_DEFERRED"
                for key in ("reason", "httpStatus"):
                    value = (result or old).get(key)
                    if value is not None:
                        item[key] = value
                if old.get("nextAttempt"):
                    item["nextAttempt"] = old["nextAttempt"]
                if item["status"] in {"DOWNLOADED_UNREVIEWED", "CANDIDATE_AWAITING_REVIEW"}:
                    artifact = candidate_view(old.get("candidateArtifact"))
                    if artifact:
                        if artifact["runId"] == str(run_id) and isinstance(artifact_id, str) and artifact_id.isdecimal():
                            artifact["artifactId"] = int(artifact_id)
                        item["candidate"] = artifact
                    else:
                        item["status"] = "CANDIDATE_METADATA_UNAVAILABLE"
            items.append(item)
        out.append({"schemaVersion": "1.0.0", "requestId": intent["requestId"],
                    "runId": str(run_id), "state": "ATTEMPT_RECORDED", "sources": items,
                    "legalForce": "UNVERIFIED",
                    "notice": "Candidate artifacts expire; download and independently review original bytes. No archive approval."})
    return out

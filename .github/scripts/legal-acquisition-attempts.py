"""Persist candidate attempt metadata only; never promote an archive source."""
import datetime as dt
import json
import os
import re
import hashlib
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import legal_source_recopy

previous, batch, report, output = map(pathlib.Path, sys.argv[1:])
state = json.loads(previous.read_text()) if previous.exists() else {}
planned = {r["id"]: r for r in json.loads(batch.read_text())["sources"]}
today = dt.date.today()
run_id = os.environ.get("GITHUB_RUN_ID", "")
if run_id and not re.fullmatch(r"[0-9]+", run_id):
    raise ValueError("invalid GitHub run ID")
for result in json.loads(report.read_text())["results"]:
    row = planned[result["id"]]
    key = row["backlogKey"]
    old = state.get(key, {})
    if result["outcome"] == "PUBLISHER_DEFERRED":
        # No request was made: do not increment attempts or advance backoff.
        continue
    count = old.get("attempts", 0) + 1
    outcome = result["outcome"]
    status = result.get("httpStatus")
    reason = result.get("reason")
    access_blocked = reason == "access challenge or error page" or (outcome == "NOT_DOWNLOADED" and status in {401, 403})
    incomplete = reason in {"incomplete HTTP response", "response too short", "PDF end marker missing", "HTML closing marker missing"}
    retryable = access_blocked or incomplete or (outcome == "NOT_DOWNLOADED"
        and reason != "invalid URL or publisher redirect rejected"
        and (status is None or status in {408, 425, 429} or status >= 500))
    candidate = outcome == "DOWNLOADED_UNREVIEWED"
    artifact = None
    if candidate:
        name, digest, size = result.get("file"), result.get("sha256"), result.get("bytes")
        if (not isinstance(name, str) or name not in {row["id"] + ".html", row["id"] + ".pdf"}
                or not isinstance(digest, str) or not re.fullmatch(r"[a-f0-9]{64}", digest)
                or not isinstance(size, int) or size <= 0):
            raise ValueError("invalid downloaded candidate metadata")
        path = report.parent / name
        if not path.is_file() or path.is_symlink() or path.stat().st_size != size:
            raise ValueError("downloaded candidate file missing or size differs")
        with path.open("rb") as stream:
            if hashlib.file_digest(stream, "sha256").hexdigest() != digest:
                raise ValueError("downloaded candidate digest differs")
        artifact = {"sourceId": row["id"], "file": name, "bytes": size, "sha256": digest,
                    "runId": run_id or None, "artifactName": "legal-source-candidates",
                    "expectedExpiryDay": (today + dt.timedelta(days=7)).isoformat(),
                    "validation": "TRANSPORT_ONLY_UNREVIEWED"}
        comparison = legal_source_recopy.compact(result.get("recopyComparison"))
        if comparison:
            artifact["recopyComparison"] = comparison
    permanent = not candidate and not retryable
    delay = 7 if candidate else min(30, max(7 if access_blocked else 1, 2 ** min(count, 5)))
    failed = set(old.get("failedLocations", []))
    if permanent:
        failed.add(row["url"])
    state[key] = {"lastAttemptDay": today.isoformat(), "attempts": count, "outcome": outcome, "retryable": retryable,
                  "permanent": permanent, "httpStatus": status,
                  "reason": result.get("reason"), "sha256": result.get("sha256"),
                  "nextAttempt": (today + dt.timedelta(days=delay)).isoformat() if not permanent else None,
                  "url": row["url"], "failedLocations": sorted(failed), "candidateArtifact": artifact}
output.write_text(json.dumps(state, indent=2, sort_keys=True) + "\n")

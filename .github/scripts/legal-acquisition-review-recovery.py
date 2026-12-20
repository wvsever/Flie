"""Recover exact legacy review handoffs from retained, successful main acquisition artifacts.

This is transport provenance recovery only. No source approval, archive write,
legal-force conclusion, or change to publisher access policy.
"""
import argparse
import collections
import datetime as dt
import hashlib
import json
import pathlib
import re
import subprocess
import tempfile

ARTIFACT = "legal-source-candidates"
ARCHIVED = {"SOURCE_NOT_INDEXED", "SOURCE_NOT_REVIEWED", "ARCHIVED_INDEXED_REVIEW_REFERENCED"}
MAX_ARTIFACT_BYTES = 32 * 1024 * 1024
MAX_RUNS = 20


def pending(backlog, attempts):
    return {row["key"]: row for row in backlog["rows"]
            if row["status"] not in ARCHIVED
            and attempts.get(row["key"], {}).get("outcome") == "DOWNLOADED_UNREVIEWED"
            and not attempts[row["key"]].get("candidateArtifact")}


def recover(folder, run_id, artifact, backlog, attempts, now):
    """Match the original ledger and actual bytes, never a similar instrument."""
    if (not re.fullmatch(r"[0-9]+", str(run_id))
            or not re.fullmatch(r"[0-9]+", str(artifact.get("id")))
            or artifact.get("name") != ARTIFACT or artifact.get("expired") is not False):
        return []
    expires = dt.datetime.fromisoformat(artifact["expires_at"].replace("Z", "+00:00"))
    if expires <= now:
        return []
    report = folder / "acquisition-report.json"
    if not report.is_file() or report.is_symlink():
        return []
    data = json.loads(report.read_text())
    if data.get("status") != "UNREVIEWED_CANDIDATES_ONLY":
        return []
    records = data["results"]
    counts = collections.Counter(r.get("backlogKey") for r in records)
    waiting = pending(backlog, attempts)
    recovered = []
    for record in records:
        key = record.get("backlogKey")
        if key not in waiting or counts[key] != 1 or record.get("outcome") != "DOWNLOADED_UNREVIEWED":
            continue
        row, old = waiting[key], attempts[key]
        sid, name = record.get("id"), record.get("file")
        digest, size = record.get("sha256"), record.get("bytes")
        if (not isinstance(sid, str) or not re.fullmatch(r"[a-z0-9-]+", sid)
                or sid not in row["sourceIds"] or name not in {sid + ".html", sid + ".pdf"}
                or not isinstance(digest, str) or not re.fullmatch(r"[0-9a-f]{64}", digest)
                or digest != old.get("sha256") or record.get("url") != old.get("url")
                or not isinstance(record.get("url"), str) or not record["url"].startswith("https://")
                or type(size) is not int or not 0 < size <= MAX_ARTIFACT_BYTES):
            continue
        retrieved = dt.datetime.fromisoformat(record["retrievedAt"].replace("Z", "+00:00"))
        if retrieved > now or retrieved >= expires:
            continue
        path = folder / name
        if not path.is_file() or path.is_symlink() or path.stat().st_size != size:
            continue
        with path.open("rb") as stream:
            if hashlib.file_digest(stream, "sha256").hexdigest() != digest:
                continue
        old["candidateArtifact"] = {
            "sourceId": sid, "file": name, "bytes": size, "sha256": digest,
            "runId": str(run_id), "artifactId": str(artifact["id"]),
            "artifactName": ARTIFACT, "expectedExpiryDay": expires.date().isoformat(),
            "validation": "TRANSPORT_ONLY_UNREVIEWED",
        }
        old["lastAttemptDay"] = old.get("lastAttemptDay") or retrieved.date().isoformat()
        old["nextAttempt"] = max(old.get("nextAttempt") or "", expires.date().isoformat())
        old["recoveryStatus"] = "RECOVERED_EXACT_BYTES"
        recovered.append({"key": key, **old["candidateArtifact"]})
    return recovered


def gh_json(args):
    return json.loads(subprocess.check_output(["gh", *args], text=True, timeout=60))


def scan(repository, backlog, attempts, now):
    initial = len(pending(backlog, attempts))
    recovered, diagnostics = [], []
    if initial:
        try:
            runs = gh_json(["run", "list", "--repo", repository, "--workflow",
                            "legal-source-acquisition.yml", "--branch", "main",
                            "--status", "success", "--limit", str(MAX_RUNS),
                            "--json", "databaseId,event"])
        except (OSError, ValueError, subprocess.SubprocessError):
            runs = []
            diagnostics.append({"status": "RUN_LIST_UNAVAILABLE"})
        for run in runs:
            if not pending(backlog, attempts):
                break
            run_id = str(run.get("databaseId", ""))
            if not re.fullmatch(r"[0-9]+", run_id) or run.get("event") not in {"push", "schedule", "workflow_dispatch"}:
                continue
            try:
                meta = gh_json(["api", "repos/" + repository + "/actions/runs/" + run_id + "/artifacts?per_page=100"])
                candidates = [a for a in meta["artifacts"] if a.get("name") == ARTIFACT]
                if len(candidates) != 1:
                    diagnostics.append({"runId": run_id, "status": "ARTIFACT_MISSING_OR_AMBIGUOUS"})
                    continue
                artifact = candidates[0]
                if artifact.get("expired") is not False:
                    diagnostics.append({"runId": run_id, "status": "ARTIFACT_EXPIRED"})
                    continue
                if not 0 < artifact.get("size_in_bytes", 0) <= MAX_ARTIFACT_BYTES:
                    diagnostics.append({"runId": run_id, "status": "ARTIFACT_SIZE_OUTSIDE_BOUND"})
                    continue
                with tempfile.TemporaryDirectory() as temp:
                    subprocess.run(["gh", "run", "download", run_id, "--repo", repository,
                                    "--name", ARTIFACT, "--dir", temp], check=True, timeout=120)
                    matches = recover(pathlib.Path(temp), run_id, artifact, backlog, attempts, now)
                    recovered.extend(matches)
                    diagnostics.append({"runId": run_id, "status": "SCANNED", "recovered": len(matches)})
            except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError):
                diagnostics.append({"runId": run_id, "status": "ARTIFACT_SCAN_UNAVAILABLE"})
    unresolved = sorted(pending(backlog, attempts))
    for key in unresolved:
        attempts[key]["recoveryStatus"] = "NOT_FOUND_IN_BOUNDED_SCAN"
    return {"schemaVersion": "1.0.0", "asOf": now.isoformat(),
            "status": "TRANSPORT_PROVENANCE_ONLY", "initialMissing": initial,
            "recovered": recovered, "unresolvedKeys": unresolved, "diagnostics": diagnostics,
            "notice": "A bounded scan does not establish permanent loss, legal identity, completeness or approval."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("backlog", type=pathlib.Path)
    parser.add_argument("attempts", type=pathlib.Path)
    parser.add_argument("report", type=pathlib.Path)
    parser.add_argument("--repository", required=True)
    args = parser.parse_args()
    if not args.backlog.is_file() or not args.attempts.is_file():
        result = {"schemaVersion": "1.0.0", "status": "PREVIOUS_METADATA_UNAVAILABLE"}
    else:
        backlog = json.loads(args.backlog.read_text())
        attempts = json.loads(args.attempts.read_text())
        result = scan(args.repository, backlog, attempts, dt.datetime.now(dt.timezone.utc))
        temporary = args.attempts.with_suffix(".tmp")
        temporary.write_text(json.dumps(attempts, indent=2, sort_keys=True) + "\n")
        temporary.replace(args.attempts)
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n")
    print("Source handoff recovery:", result.get("initialMissing", 0),
          "missing;", len(result.get("recovered", [])), "recovered;",
          len(result.get("unresolvedKeys", [])), "unresolved")


if __name__ == "__main__":
    main()

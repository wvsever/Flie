"""Project the outstanding review handoff without accepting any document.

Artifact expiry is expected, not a live availability guarantee. The archive
registry is authoritative; candidate metadata is never legal-force evidence.
"""
import argparse
import collections
import datetime as dt
import json
import pathlib
import re


def project(backlog, attempts, day):
    items = []
    resolved = {"SOURCE_NOT_INDEXED", "SOURCE_NOT_REVIEWED", "ARCHIVED_INDEXED_REVIEW_REFERENCED"}
    for row in backlog["rows"]:
        key = row["key"]
        old = attempts.get(key, {})
        if old.get("outcome") != "DOWNLOADED_UNREVIEWED" or row["status"] in resolved:
            continue
        artifact = old.get("candidateArtifact")
        status = "REVIEW_ARTIFACT_REFERENCE_MISSING"
        if artifact:
            if (artifact.get("sourceId") not in row["sourceIds"]
                    or artifact.get("sha256") != old.get("sha256")
                    or not re.fullmatch(r"[a-f0-9]{64}", artifact.get("sha256", ""))):
                status = "REVIEW_ARTIFACT_METADATA_CONFLICT"
            elif artifact.get("expectedExpiryDay", "") <= day:
                status = "REVIEW_ARTIFACT_EXPECTED_EXPIRED"
            elif not re.fullmatch(r"[0-9]+", artifact.get("runId") or ""):
                status = "REVIEW_ARTIFACT_REFERENCE_MISSING"
            else:
                status = "AWAITING_INDEPENDENT_SOURCE_REVIEW"
        items.append({"key": key, "identity": row["identity"], "sourceIds": row["sourceIds"],
                      "status": status, "artifact": artifact,
                      "recoveryStatus": old.get("recoveryStatus"),
                      "lastAttemptDay": old.get("lastAttemptDay"),
                      "constructionFindingCount": row["constructionFindingCount"],
                      "historicalP0P1ConstructionLeadCount": row.get("historicalP0P1ConstructionLeadCount", 0),
                      "propositionIds": row["propositionIds"],
                      "reviewRequired": ["identity", "version", "language", "completeness",
                                         "provenance", "copyright", "privacy"],
                      "legalForce": "UNVERIFIED"})
    return {"schemaVersion": "1.0.0", "asOf": day,
            "status": "UNREVIEWED_HANDOFF_ONLY",
            "counts": dict(collections.Counter(r["status"] for r in items)),
            "items": items}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("backlog", type=pathlib.Path)
    parser.add_argument("attempts", type=pathlib.Path)
    parser.add_argument("output", type=pathlib.Path)
    parser.add_argument("--day", default=dt.date.today().isoformat())
    args = parser.parse_args()
    dt.date.fromisoformat(args.day)
    result = project(json.loads(args.backlog.read_text()), json.loads(args.attempts.read_text()), args.day)
    args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n")
    print(json.dumps(result["counts"]))


if __name__ == "__main__":
    main()

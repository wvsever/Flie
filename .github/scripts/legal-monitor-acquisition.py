"""Share acquisition metadata without fetching primary legislation twice.

The dedicated acquisition workflow owns primary candidates and its retry ledger.
The monitor retains its existing guidance/discovery scope and never copies the
dedicated raw documents into its own longer-retention artifacts.
"""
import collections
import json
import pathlib
import re
import sys


def load(path):
    if path.stat().st_size > 16 * 1024 * 1024:
        raise ValueError("acquisition metadata exceeds limit")
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def monitor_manifest(original):
    return dict(original, sources=[r for r in original["sources"] if r.get("authority") != "LEGISLATION"])


def combine(report, reuse):
    """Reuse only a report whose original artifact is available; never infer acquisition."""
    result = dict(report, results=list(report["results"]))
    result["dedicatedAcquisition"] = {"status": "UNAVAILABLE"}
    marker = reuse / "run-id"
    if marker.is_file():
        run = marker.read_text().strip()
        if not re.fullmatch(r"[0-9]+", run):
            raise ValueError("invalid acquisition run identifier")
        folder = reuse / run
        dedicated = load(folder / "acquisition-report.json")
        if dedicated.get("status") != "UNREVIEWED_CANDIDATES_ONLY":
            raise ValueError("unexpected acquisition report status")
        seen = {row["id"] for row in result["results"]}
        for row in dedicated["results"]:
            if row.get("authority") != "LEGISLATION":
                continue
            if row["id"] in seen:
                raise ValueError("ambiguous acquisition candidate identifier")
            seen.add(row["id"])
            # Retain only metadata needed by monitor; raw bytes stay in original artifact.
            result["results"].append({**{k: row[k] for k in (
                "id", "authority", "outcome", "sha256", "bytes", "reason", "httpStatus"
            ) if k in row}, "acquisitionRunId": run})
        result["dedicatedAcquisition"] = {"status": "REUSED_UNREVIEWED_METADATA", "runId": run}
    result["counts"] = dict(collections.Counter(r["outcome"] for r in result["results"]))
    return result


def main():
    command, first, second = sys.argv[1:]
    first, second = pathlib.Path(first), pathlib.Path(second)
    if command == "manifest":
        write(second, monitor_manifest(load(first)))
    elif command == "combine":
        write(first, combine(load(first), second))
    else:
        raise ValueError("unknown command")


if __name__ == "__main__":
    main()

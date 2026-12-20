"""Authenticate the immutable material-finding baseline ZIP before extracting its ledger."""
import argparse
import hashlib
import json
import pathlib
import zipfile

from . import finding_ledger, queue


def extract(archive, output):
    pin = finding_ledger.MATERIAL_AUDIT_BASELINE
    if not archive.is_file():
        raise ValueError("BASELINE_IDENTITY_UNAVAILABLE: original archive unavailable")
    with archive.open("rb") as stream:
        if hashlib.file_digest(stream, "sha256").hexdigest() != pin["artifactSha256"]:
            raise ValueError("pinned material baseline artifact digest mismatch")
    with zipfile.ZipFile(archive) as zipped:
        entries = [entry for entry in zipped.infolist() if entry.filename == "finding-ledger.json"]
        if len(entries) != 1 or entries[0].is_dir():
            raise ValueError("pinned material baseline ledger member missing or ambiguous")
        raw = zipped.read(entries[0])
    ledger = json.loads(raw)
    if ledger.get("baseCommit") != pin["baseCommit"] or ledger.get("asOf") != pin["asOf"]:
        raise ValueError("pinned material baseline snapshot mismatch")
    if queue.sha(ledger) != pin["ledgerSha256"]:
        raise ValueError("pinned material baseline ledger digest mismatch")
    # Self-comparison validates count, unique observation identities and historical result bindings.
    check = finding_ledger.compare_material_baseline(ledger, ledger, pin["baseCommit"])
    if check["status"] != "RECONCILED" or check["matched"] != pin["materialObservations"]:
        raise ValueError("pinned material baseline observation identity mismatch")
    output.write_bytes(raw)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=pathlib.Path)
    parser.add_argument("output", type=pathlib.Path)
    args = parser.parse_args()
    extract(args.archive, args.output)


if __name__ == "__main__":
    main()

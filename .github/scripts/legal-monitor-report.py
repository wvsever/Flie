"""Produce a machine-readable review queue, not a legal determination."""
import hashlib
import json
import pathlib
import sys
import urllib.parse
from html.parser import HTMLParser

MAX_REPORT = 16 * 1024 * 1024
INTERESTING = ("wet", "besluit", "decreet", "arrete", "arrêté", "decret", "décret",
               "regulation", "directive", "cao", "cct", "moniteur", "staatsblad",
               "publicatie", "publication", "actualit", "nieuws", "news", "circulair")


def load(path):
    if path.stat().st_size > MAX_REPORT:
        raise ValueError("report exceeds limit")
    return json.loads(path.read_text(encoding="utf-8"))


class Links(HTMLParser):
    def __init__(self, base):
        super().__init__()
        self.base = base
        self.host = urllib.parse.urlsplit(base).hostname
        self.links = set()

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        href = dict(attrs).get("href")
        if not href:
            return
        try:
            url = urllib.parse.urlsplit(urllib.parse.urljoin(self.base, href))
            if url.scheme != "https" or url.hostname != self.host or url.username or url.password:
                return
            # Query strings may contain session identifiers or tracking data; never retain them.
            path = url.path
            if len(path) > 400 or not any(word in path.lower() for word in INTERESTING):
                return
            if path.startswith("/") and not path.startswith("//"):
                self.links.add(urllib.parse.urlunsplit(("https", url.netloc, path, "", "")))
        except ValueError:
            pass


def source_links(result, folder):
    name = result.get("file", "")
    if not name.endswith(".html") or pathlib.Path(name).name != name:
        return []
    parser = Links(result.get("finalUrl", result["url"]))
    parser.feed((folder / name).read_text(encoding="utf-8", errors="replace"))
    return sorted(parser.links)[:150]


def main():
    root = pathlib.Path(sys.argv[1])
    previous = pathlib.Path(sys.argv[2])
    registered = load(root / "registered/registered-source-report.json")
    candidates = load(root / "candidates/acquisition-report.json")
    discovery = load(root / "discovery/acquisition-report.json")
    baseline = load(previous) if previous.is_file() else {}
    known_ids = {row["id"] for row in registered["results"]}
    old_links = baseline.get("discoveryLinks", {})
    old_candidates = baseline.get("candidateHashes", {})
    candidate_hashes = dict(old_candidates)
    review = []
    for row in registered["results"]:
        if row["outcome"] not in ("UNCHANGED", "HISTORICAL", "WAITING"):
            review.append({key: row[key] for key in
                           ("id", "authority", "status", "outcome", "previousSha256",
                            "sha256", "bytes", "potentialRegulatoryReferences",
                            "recheckAfter", "effectiveFrom", "effectiveTo", "reason",
                            "httpStatus") if key in row})
    for row in candidates["results"]:
        if row["id"] in known_ids:
            continue
        if row["outcome"] == "DOWNLOADED_UNREVIEWED":
            candidate_hashes[row["id"]] = row["sha256"]
            outcome = ("CANDIDATE_UNCHANGED" if old_candidates.get(row["id"]) == row["sha256"]
                       else "CANDIDATE_NEW_OR_CHANGED")
        else:
            outcome = row["outcome"]
        review.append({"id": row["id"], "authority": row["authority"], "outcome": outcome,
                       **{key: row[key] for key in ("sha256", "bytes", "reason", "httpStatus", "acquisitionRunId") if key in row}})
    new_links = {}
    discovery_links = dict(old_links)
    for row in discovery["results"]:
        id_ = row["id"]
        if row["outcome"] != "DOWNLOADED_UNREVIEWED":
            review.append({"id": id_, "outcome": row["outcome"], "kind": "DISCOVERY_INDEX"})
            continue
        links = source_links(row, root / "discovery")
        discovery_links[id_] = links
        if id_ in old_links:
            new_links[id_] = sorted(set(links) - set(old_links[id_]))
    actionable = [r for r in review if r["outcome"] in
                  ("CHANGED_UNREVIEWED", "CANDIDATE_NEW_OR_CHANGED", "CANDIDATE_UNCHANGED", "RECHECK_DUE")]
    # Fingerprint deliberately excludes timestamps, download errors and raw publisher text.
    fingerprint_rows = [{key: row[key] for key in ("id", "outcome", "sha256", "previousSha256")
                         if key in row} for row in actionable]
    # An unregistered candidate remains actionable even if its bytes are unchanged since the last run.
    for row in fingerprint_rows:
        if row["outcome"].startswith("CANDIDATE_"):
            row["outcome"] = "CANDIDATE_UNREVIEWED"
    discovered = {key: value for key, value in new_links.items() if value}
    fingerprint = hashlib.sha256(json.dumps({"sources": fingerprint_rows, "discovered": discovered},
                                             sort_keys=True).encode()).hexdigest()
    report = {
        "status": "UNREVIEWED_NOT_LEGAL_ADVICE",
        "checkedAt": registered["checkedAt"],
        "registeredCounts": registered["counts"],
        "candidateCounts": candidates["counts"],
        "dedicatedAcquisition": candidates.get("dedicatedAcquisition", {"status": "LEGACY_OR_UNAVAILABLE"}),
        "discoveryCounts": discovery["counts"],
        "baselineAvailable": bool(baseline),
        "review": review,
        "newDiscoveryLinks": new_links,
        "discoveryLinks": discovery_links,
        "candidateHashes": candidate_hashes,
        "actionableCount": len(actionable) + sum(map(len, discovered.values())),
        "fingerprint": fingerprint,
    }
    (root / "monitor-report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n",
                                              encoding="utf-8")
    # Keep PR payload small and free of untrusted website content, redirect URLs and query strings.
    pr_report = {"status": report["status"], "checkedAt": report["checkedAt"],
                 "fingerprint": fingerprint, "actionableCount": report["actionableCount"],
                 "review": actionable,
                 "dedicatedAcquisition": report["dedicatedAcquisition"],
                 "newDiscoveryLinkCounts": {key: len(value) for key, value in new_links.items()}}
    (root / "review-pr.json").write_text(json.dumps(pr_report, indent=2, ensure_ascii=False) + "\n",
                                         encoding="utf-8")
    print(json.dumps({"registered": report["registeredCounts"], "candidates": report["candidateCounts"],
                      "actionable": len(actionable), "baselineAvailable": bool(baseline),
                      "newDiscoveryLinks": sum(map(len, new_links.values()))}))


if __name__ == "__main__":
    main()

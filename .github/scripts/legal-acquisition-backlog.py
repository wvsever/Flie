"""Read-only acquisition planner; existing reviewed import remains the acceptance gate."""
import argparse
import collections
import datetime as dt
import hashlib
import json
import pathlib
import re
import urllib.parse
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
def manifest_paths(root):
    """Read only explicitly named, tracked-style dated candidate manifests."""
    pattern = re.compile(r"legal-acquisition-(?:retry-)?\d{4}-\d{2}-\d{2}\.json")
    return sorted(p for p in (root / "docs").glob("legal-acquisition-*.json")
                  if pattern.fullmatch(p.name) and p.is_file() and not p.is_symlink())
LANG = {"eng": "en", "nld": "nl", "fra": "fr", "deu": "de"}
MATERIAL = {"AMENDMENT", "AMENDS", "REPEAL", "REPEALS", "COMMENCEMENT", "IMPLEMENTS",
            "IMPLEMENTING_INSTRUMENT", "TRANSITIONAL_PROVISION", "REPLACEMENT"}
ID = re.compile(r"[a-z0-9-]+$")
HEX = re.compile(r"[a-f0-9]{64}$")


def identity(row):
    """Only collapse demonstrably equivalent manifestations. Unknown versions stay separate."""
    url = urllib.parse.urlsplit(row.get("url") or "")
    host, path = url.hostname, url.path
    q = urllib.parse.parse_qs(url.query)
    celex = None
    language = None
    if host == "eur-lex.europa.eu":
        if len(q.get("uri", [])) == 1:
            m = re.fullmatch(r"CELEX:([0-9][0-9]{4}[A-Z][0-9]{4}(?:-[0-9]{8})?)", q["uri"][0], re.I)
            celex = m[1].upper() if m else None
            m = re.match(r"/legal-content/([a-z]{2})/", path, re.I)
            language = m[1].lower() if m else None
        else:
            m = re.fullmatch(r"/eli/(reg|dir|dec)/(\d{4})/(\d{1,4})/oj/([a-z]{3})/?", path)
            if m:
                celex = "3" + m[2] + {"reg":"R", "dir":"L", "dec":"D"}[m[1]] + m[3].zfill(4)
                language = LANG.get(m[4])
    elif host == "publications.europa.eu":
        m = re.fullmatch(r"/resource/celex/([0-9][0-9]{4}[A-Z][0-9]{4}(?:-[0-9]{8})?)", path)
        if m and len(q.get("language", ["eng"])) == 1:
            celex = m[1]
            language = LANG.get(q.get("language", ["eng"])[0])
    if celex and language and not url.fragment:
        version = "original" if celex.startswith("3") else celex.partition("-")[2]
        if version:
            return ("EU", "CELEX", celex, row.get("instrumentDate") or "", language, version)
    # Belgian NUMAC identifies the instrument, not language or consolidation.
    # Preserve publisher, path, query and fragment unless all manifestation fields are explicit.
    m = re.search(r"/eli/[^/]+/(\d{4})/(\d{2})/(\d{2})/(\d{4}[A-Za-z0-9]\d{5})(?:/|$)", path)
    if m and host in {"www.ejustice.just.fgov.be", "ejustice.just.fgov.be", "wallex.wallonie.be"}:
        return ("BE", "NUMAC", m[4], "-".join(m.groups()[:3]),
                row.get("language") or "UNKNOWN", row.get("version") or "UNKNOWN",
                row.get("url"))
    return ("UNRESOLVED", row["id"], row.get("url") or "")


def file_digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def archive_state(root, row, indexed, reviewed):
    name, digest = row.get("file"), row.get("sha256")
    if not name or not digest:
        return "ARCHIVE_MISSING"
    if pathlib.Path(name).name != name or not HEX.fullmatch(digest):
        return "ARCHIVE_INVALID"
    path = root / "legal-sources" / name
    if not path.is_file() or path.is_symlink() or file_digest(path) != digest:
        return "ARCHIVE_INVALID"
    idx = indexed.get(row["id"], {})
    if idx.get("sha256") != digest or idx.get("extraction") != "EXTRACTED" or not idx.get("passages"):
        return "SOURCE_NOT_INDEXED"
    if (row["id"], digest) not in reviewed:
        return "SOURCE_NOT_REVIEWED"
    return "ARCHIVED_INDEXED_REVIEW_REFERENCED"


def instrument_keys(row):
    """Explicit identifiers for impact hints, never manifestation equivalence."""
    key = identity(row)
    if key[0] == "EU":
        celex = key[2]
        return {("CELEX", "3" + celex.partition("-")[0][1:])} if celex.startswith("0") else {("CELEX", celex)}
    if key[0] == "BE":
        return {("NUMAC", key[2].upper())}
    return {("NUMAC", x.upper()) for x in re.findall(
        r"\bNUMAC\s*[:=]?\s*(\d{4}[A-Za-z0-9]\d{5})\b", row.get("title", ""), re.I)}


def label_keys(label):
    keys = {("NUMAC", x.upper()) for x in re.findall(
        r"\bNUMAC\s*[:=]?\s*(\d{4}[A-Za-z0-9]\d{5})\b", label, re.I)}
    keys |= {("CELEX", x.upper()) for x in re.findall(r"\bCELEX\s*[:=]?\s*(3\d{4}[RLD]\d{4})\b", label, re.I)}
    for kind, year, number in re.findall(
            r"\b(Regulation|Directive|Decision|Verordening|Richtlijn|Règlement)\s*\((?:EU|UE)\)\s*(\d{4})/(\d{1,4})\b",
            label, re.I):
        letter = {"regulation":"R", "verordening":"R", "règlement":"R", "directive":"L",
                  "richtlijn":"L", "decision":"D"}[kind.casefold()]
        keys.add(("CELEX", f"3{year}{letter}{int(number):04d}"))
    return keys


def match_labels(labels, candidates):
    """Map exact IDs/instrument identifiers to review-only leads, including distinct manifestations."""
    out = set()
    for label in labels:
        keys = label_keys(label)
        for row in candidates:
            sid = row["id"]
            if (keys & instrument_keys(row) or (row.get("url") and row["url"] in label) or
                    re.search(r"(?<![A-Za-z0-9_-])" + re.escape(sid) + r"(?![A-Za-z0-9_-])", label)):
                out.add(sid)
    return out


def proposition_lead(root, pid, cache):
    from legalfactory import priority
    if not re.fullmatch(r"lk-[a-f0-9-]+", pid):
        return None
    if pid not in cache:
        path = root / "docs/legal-knowledge/propositions" / (pid + ".json")
        if not path.is_file():
            cache[pid] = None
        else:
            prop = json.loads(path.read_text())
            cache[pid] = {
                "priority": priority.priority_of(prop)[0],
                "activeRejected": ((prop.get("review") or {}).get("decision") == "REJECTED"
                                   and (prop.get("lifecycle") or {}).get("state", "ACTIVE") == "ACTIVE"),
                "historicalConstructionLead": False,
            }
    return cache[pid]


def load_coverage(path, root, candidates, impact, registry_digest):
    """Consume the existing coverage projection as historical material-finding leads."""
    if not path:
        return {"status": "UNAVAILABLE"}
    data = json.loads(path.read_text())
    if data.get("version") != "1.0.0" or not isinstance(data.get("priorities"), list):
        return {"status": "UNSUPPORTED_REPORT"}
    if data.get("sourceRegistryDigest") != registry_digest:
        return {"status": "STALE_REGISTRY", "baseCommit": data.get("baseCommit")}
    props, matched = {}, set()
    for row in data["priorities"]:
        if not row.get("materialFindings"):
            continue
        for sid in match_labels([row["source"]], candidates):
            for pid in row.get("directPropositionIds", []):
                lead = proposition_lead(root, pid, props)
                if lead is not None:
                    impact.setdefault(sid, {}).setdefault(pid, dict(lead))
                    matched.add(pid)
    # Counts in coverage rows can overlap. Do not add them up or infer per-item relevance
    # from a source-level aggregate. Use distinct proposition IDs for review priority only.
    return {"status": "HISTORICAL_LEADS", "baseCommit": data.get("baseCommit"),
            "asOf": data.get("asOf"), "distinctMatchedPropositions": len(matched)}


def load_assessments(root, candidates=(), impact=None):
    # Historical reviews are leads, not proof of present applicability or review validity.
    reviewed, findings, unresolved = set(), collections.defaultdict(set), []
    impact = impact if impact is not None else collections.defaultdict(dict)
    props = {}
    for path in sorted((root / "docs/legal-knowledge/review/assessments").glob("*.json")):
        a = json.loads(path.read_text())
        pid = a["propositionId"]
        for sid, digest in a.get("sourceDigests", {}).items():
            if digest:
                reviewed.add((sid, digest))
            elif a.get("productRelevance", {}).get("construction", {}).get("value") in {"DIRECT", "CONDITIONAL"}:
                findings[sid].add(pid)
        labels = set()
        for dimension, item in a.get("dimensions", {}).items():
            for lead in item.get("missingSources", []):
                labels.add(lead)
                unresolved.append({"propositionId": pid, "dimension": dimension, "lead": lead,
                                   "assessment": path.name})
        # Rank historical attestations separately from current legal validity.
        relevance = a.get("productRelevance", {}).get("construction", {})
        labels.update(relevance.get("missingSources", []))
        matched = match_labels(labels, candidates)
        matched.update(sid for sid, digest in a.get("sourceDigests", {}).items() if not digest)
        lead = proposition_lead(root, pid, props) if matched else None
        if lead is not None:
            for sid in matched:
                entry = impact.setdefault(sid, {}).setdefault(pid, dict(lead))
                if relevance.get("value") in {"DIRECT", "CONDITIONAL"}:
                    entry["historicalConstructionLead"] = True
                    findings[sid].add(pid)
    return reviewed, findings, unresolved


def load_dependencies(path, findings, candidates=(), registry_sha=None):
    """Explicit v1 adapter; unresolved and inferred edges cannot authorize fetch."""
    if not path:
        return [], set()
    data = json.loads(path.read_text())
    if data.get("schemaVersion") != "1.0.0" or not isinstance(data.get("edges"), list):
        raise ValueError("unsupported dependency acquisition input")
    unresolved, critical = [], set()
    if "registrySha256" in data:
        if data["registrySha256"] != registry_sha:
            return [{"code": "STALE_DEPENDENCY_REGISTRY", "registrySha256": data["registrySha256"]}], set()
        # Native discovery output: only explicit potentially material missing-target edges.
        # A graph hint can rank an approved candidate, never authorize one.
        approved = {row["id"]: row for row in candidates}
        for edge in data["edges"]:
            target = edge.get("target", {})
            if (edge.get("basis") != "EXPLICIT" or edge.get("confidence") not in {"HIGH", "MEDIUM"}
                    or edge.get("materiality") != "POTENTIALLY_MATERIAL"
                    or target.get("resolution") not in {"TARGET_NOT_IN_REGISTRY", "TARGET_NOT_ARCHIVED"}
                    or edge.get("relationship") not in MATERIAL | {"REPLACES", "TRANSITIONAL", "IMPLEMENTING_ACT", "DELEGATED_ACT", "APPLICATION"}):
                continue
            sid = target.get("sourceId")
            if sid in approved:
                critical.add(sid)
                continue
            m = re.fullmatch(r"eu-(regulation|directive|decision):(\d{4})/(\d{1,4})", edge.get("targetKey") or "")
            if m:
                celex = "3" + m[2] + {"regulation":"R", "directive":"L", "decision":"D"}[m[1]] + m[3].zfill(4)
                critical.update(s for s, row in approved.items() if ("CELEX", celex) in instrument_keys(row))
        return [], critical
    for edge in data["edges"]:
        sid = edge.get("targetSourceId")
        if not sid or not ID.fullmatch(sid) or edge.get("material") is not True or edge.get("confidence") != "EXPLICIT":
            unresolved.append(edge)
            continue
        if edge.get("constructionRelevance") in {"DIRECT", "CONDITIONAL"} and edge.get("propositionId"):
            findings[sid].add(edge["propositionId"])
        if edge.get("relationshipType") in MATERIAL:
            critical.add(sid)
    return unresolved, critical


def publisher_key(url):
    return (urllib.parse.urlsplit(url).hostname or "").removeprefix("www.")


def federal_budget(previous, day):
    """Bound pressure on the repeatedly failing Belgian federal service.

    Use only recent actual attempts, not scheduler deferrals or an inferred
    conclusion about document existence. A small probe budget always remains.
    """
    cutoff = (dt.date.fromisoformat(day) - dt.timedelta(days=7)).isoformat()
    recent = [row for row in previous.values()
              if publisher_key(row.get("url") or "") == "ejustice.just.fgov.be"
              and cutoff <= row.get("lastAttemptDay", "") <= day
              and row.get("outcome") != "PUBLISHER_DEFERRED"]
    failures = sum(row.get("outcome") != "DOWNLOADED_UNREVIEWED" for row in recent)
    return 3 if len(recent) >= 3 and failures * 4 >= len(recent) * 3 else 6


def failure_state(previous, key, day):
    old = previous.get(key, {})
    if old.get("nextAttempt") and old["nextAttempt"] > day:
        if old.get("outcome") == "DOWNLOADED_UNREVIEWED":
            return "CANDIDATE_AWAITING_REVIEW"
        return "RETRY_DEFERRED"
    if old.get("permanent"):
        return "MANUAL_FAILURE_REVIEW"
    return None


def build(root, registry, candidates, indexed, reviewed, findings, critical, previous, day, limit, impact=None,
          requested=()):
    impact = impact or {}
    groups = collections.defaultdict(list)
    by_id = collections.defaultdict(list)
    for row in registry:
        by_id[row["id"]].append(row)
    registry_keys = collections.defaultdict(list)
    for row in registry:
        registry_keys[identity(row)].append(row)
    for row in candidates:
        if not ID.fullmatch(row["id"]):
            raise ValueError("invalid candidate identifier")
        groups[identity(row)].append(row)
    report = []
    for key, rows in groups.items():
        ids = sorted({r["id"] for r in rows})
        # Same ID does not imply the same version/language.
        matches = registry_keys.get(key, [])
        states = [(r["id"], archive_state(root, r, indexed, reviewed), r) for r in matches]
        valid = [s for s in states if s[1] not in {"ARCHIVE_MISSING", "ARCHIVE_INVALID"}
                 and s[2].get("status") != "RELATED_DOCUMENT_FOUND" and not s[2].get("excerptOf")]
        # Unknown version/language is not evidence that a different manifestation is satisfied.
        key_hash = hashlib.sha256(json.dumps(key).encode()).hexdigest()
        locations = sorted({r["url"] for r in rows if r.get("url")})
        matched_ids = set(ids) | {r["id"] for r in matches}
        blocked = set().union(*(findings.get(i, set()) for i in matched_ids))
        historical = {}
        for sid in matched_ids:
            for pid, entry in impact.get(sid, {}).items():
                current = historical.setdefault(pid, dict(entry))
                current["historicalConstructionLead"] |= entry["historicalConstructionLead"]
        high = {pid for pid, entry in historical.items() if entry["historicalConstructionLead"]
                and entry.get("activeRejected") and entry["priority"] in {"P0", "P1"}}
        # A reused ID with different manifestation is not safe for automatic
        # replacement or repeated downloads. A reviewer can assign a distinct ID.
        other_manifestations = [(r["id"], archive_state(root, r, indexed, reviewed), r)
                                for sid in ids for r in by_id[sid] if identity(r) != key]
        other_manifestations = [x for x in other_manifestations if x[1] not in {"ARCHIVE_MISSING", "ARCHIVE_INVALID"}]
        fetches = [r for r in rows if r.get("mode") == "fetch" and r.get("authority") == "LEGISLATION"
                   and r.get("url", "").startswith("https://") and
                   "/mopdf/" not in r["url"].lower()]
        waiting = [r for i in ids for r in by_id[i] if
                   r.get("status") == "NOT_PUBLICLY_AVAILABLE" or r.get("recheckAfter", "") > day]
        old = previous.get(key_hash, {})
        failed_locations = set(old.get("failedLocations", []))
        alternatives = [r for r in fetches if r["url"] not in failed_locations]
        if valid:
            status = valid[0][1]
        elif any(s[1] == "ARCHIVE_INVALID" for s in states):
            status = "ARCHIVE_INVALID"
        elif other_manifestations:
            status = "ARCHIVED_DIFFERENT_MANIFESTATION_REVIEW"
        elif waiting:
            status = "REGISTRY_WAIT_OR_RESTRICTED"
        elif any(r.get("mode") == "manual" for r in rows):
            status = "MANUAL_REVIEW"
        elif not fetches:
            status = "MANUAL_REVIEW"
        else:
            status = ("READY_FOR_CANDIDATE_FETCH" if old.get("permanent") and alternatives
                      else failure_state(previous, key_hash, day) or "READY_FOR_CANDIDATE_FETCH")
        report.append({"key": key_hash, "identity": list(key), "sourceIds": ids, "locations": locations,
                       "archiveMatches": [{"id": s[0], "state": s[1]} for s in states],
                       "constructionFindingCount": len(blocked), "propositionIds": sorted(blocked),
                       "historicalP0P1ConstructionLeadCount": len(high),
                       "historicalP0P1ConstructionLeadIds": sorted(high),
                       "historicalAffectedPropositionIds": sorted(historical),
                       "otherManifestations": [{"id": sid, "state": state, "sha256": r.get("sha256"),
                                                "url": r.get("url"), "identity": list(identity(r))}
                                               for sid, state, r in other_manifestations],
                       "criticalDependency": bool(set(ids) & critical), "status": status,
                       "candidates": alternatives or fetches})
    requested = set(requested)
    report.sort(key=lambda r: (not bool(requested & set(r["sourceIds"])),
                               -r["historicalP0P1ConstructionLeadCount"], -r["constructionFindingCount"],
                               -len(r["historicalAffectedPropositionIds"]), -r["criticalDependency"], r["key"]))
    selected, used = [], set()
    publisher_counts = collections.Counter()
    federal_limit = federal_budget(previous, day)
    for row in report:
        if row["status"] != "READY_FOR_CANDIDATE_FETCH" or len(selected) >= limit:
            continue
        available = [r for r in row["candidates"] if r["id"] not in used]
        if not available:
            continue
        # Cap federal requests, allowing lower-ranked work at other publishers
        # to use otherwise wasted batch slots. Priority order within each
        # publisher is unchanged and the next run always retains probe capacity.
        permitted = [r for r in available if publisher_key(r["url"]) != "ejustice.just.fgov.be"
                     or publisher_counts["ejustice.just.fgov.be"] < federal_limit]
        if not permitted:
            row["status"] = "PUBLISHER_BUDGET_DEFERRED"
            continue
        candidate = sorted(permitted, key=lambda r: (r["id"] not in requested,
                                                     "publications.europa.eu" not in r["url"], r["url"]))[0]
        used.add(candidate["id"])
        publisher_counts[publisher_key(candidate["url"])] += 1
        selected.append(dict(candidate, backlogKey=row["key"]))
    return report, selected


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--registry", type=pathlib.Path, required=True)
    parser.add_argument("--output", type=pathlib.Path, required=True)
    parser.add_argument("--dependencies", type=pathlib.Path)
    parser.add_argument("--coverage", type=pathlib.Path)
    parser.add_argument("--previous", type=pathlib.Path)
    parser.add_argument("--request-plan", type=pathlib.Path, help="trusted worker acquisition-intent plan")
    parser.add_argument("--limit", type=int, default=20)
    parser.add_argument("--day", default=dt.date.today().isoformat())
    args = parser.parse_args()
    dt.date.fromisoformat(args.day)
    if not 0 <= args.limit <= 100:
        parser.error("limit must be 0..100")
    registry = json.loads(args.registry.read_text())
    candidates = [s for path in manifest_paths(ROOT) for s in json.loads(path.read_text())["sources"]]
    # Include registered missing texts as leads, without granting automated permission.
    candidates += [dict(r, mode="manual") for r in registry if not r.get("sha256")]
    indexed = {r["id"]: r for line in (ROOT / "docs/legal-knowledge/generated/sources.jsonl").read_text().splitlines()
               if line.strip() for r in [json.loads(line)]}
    impact = {}
    reviewed, findings, assessment_leads = load_assessments(ROOT, candidates, impact)
    from legalfactory import queue
    coverage_leads = load_coverage(args.coverage, ROOT, candidates, impact,
                                   queue.sha(sorted([k, v.get("sha256", "")] for k, v in indexed.items())))
    registry_sha = file_digest(ROOT / "docs/legal-knowledge/generated/sources.jsonl")
    unresolved, critical = load_dependencies(args.dependencies, findings, candidates, registry_sha)
    # Explicit, structured manifest references are ranking hints, never legal conclusions.
    critical |= {s["id"] for s in candidates if re.search(r"\bamend(?:ment|ing|s)?\b|\brepeal\b|\bcommencement\b|\bimplementing\b|\btransitional\b", s.get("title", ""), re.I)}
    previous = json.loads(args.previous.read_text()) if args.previous and args.previous.exists() else {}
    requested = json.loads(args.request_plan.read_text())["approvedSourceIds"] if args.request_plan else []
    rows, selected = build(ROOT, registry, candidates, indexed, reviewed, findings, critical, previous, args.day,
                           args.limit, impact, requested=requested)
    # Markdown is authoritative for its owner checklist; preserve unresolved prose without guessing identities.
    checklist = [{"line": n, "text": line[6:]} for n, line in enumerate(
        (ROOT / "docs/texts-to-download.md").read_text().splitlines(), 1) if line.startswith("- [ ] ")]
    args.output.mkdir(parents=True, exist_ok=True)
    def write(name, value):
        (args.output / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n")
    known_ids = {sid for row in rows for sid in row["sourceIds"]}
    for lead in checklist:
        lead["matchedSourceIds"] = sorted(set(re.findall(r"`([a-z0-9-]+)`", lead["text"])) & known_ids)
    for row in rows:
        row["checklistLines"] = [lead["line"] for lead in checklist if set(row["sourceIds"]) & set(lead["matchedSourceIds"])]
    write("backlog.json", {"schemaVersion":"1.0.0", "asOf":args.day, "rows":rows,
                          "counts":dict(collections.Counter(r["status"] for r in rows)),
                          "unresolvedChecklist":checklist, "assessmentLeads":assessment_leads,
                          "unresolvedDependencies":unresolved, "coverageLeadStatus":coverage_leads,
                          "priorityBasis":"historical P0/P1 construction leads, construction lead count, distinct historical propositions, dependency hints; not current readiness"})
    write("batch.json", {"status":"ACQUISITION_CANDIDATES_ONLY", "sources":selected})


if __name__ == "__main__":
    main()

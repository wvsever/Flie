"""Read-only material-finding observation history. Never grants claims or closes findings."""
import collections
import re
import urllib.parse

from . import protocol, queue

PRIMARY_HOSTS = {"ejustice.just.fgov.be", "www.ejustice.just.fgov.be", "codex.vlaanderen.be",
                 "eur-lex.europa.eu", "publications.europa.eu", "wallex.wallonie.be"}


def normalize(text):
    return " ".join(text.split())


def signature(pid, f):
    # Local f1 identifiers are only meaningful inside a result.
    return queue.sha([pid, *[normalize(f.get(k, "")) for k in
                           ("code", "path", "explanation", "proposedCorrection", "missingSource")]])


def visible(history, as_of):
    return [h for h in history if protocol._instant(h["completedAt"]).date().isoformat() <= as_of]


def correction_candidates(pid, origin, history):
    matches = []
    for h in history:
        i = h.get("item", {})
        if (h["phase"] != "IMPROVEMENT" or i.get("inputSha256") != origin["inputDigest"]
                or i.get("outputSha256") == i.get("inputSha256") or not i.get("outputSha256")
                or protocol._instant(h["completedAt"]) < protocol._instant(origin["completedAt"])):
            continue
        for f in i.get("findings", []):
            if (signature(pid, f) == origin["semanticMatchCandidate"] and f["resolution"] == "RESOLVED"
                    and f.get("resolutionEvidence") and f.get("resolutionNote")):
                matches.append({"resultReference":h["reference"],"findingId":f["id"],
                                "outputDigest":i["outputSha256"],"resolutionEvidence":f["resolutionEvidence"],
                                "resolutionNote":f["resolutionNote"],"improverSession":h["actor"]["sessionId"]})
    return sorted(matches, key=lambda x:(x["resultReference"], x["findingId"]))


def source_key(text):
    text = normalize(text)
    urls = re.findall(r"https://[^\s<>()\[\]\"'\x60]+", text)
    if len(set(urls)) == 1:
        url = urls[0].rstrip(".,;")
        p = urllib.parse.urlsplit(url)
        if p.hostname in PRIMARY_HOSTS and p.netloc == p.hostname and not p.fragment:
            return "url:" + url, url
    return "text:" + text, None


def source_candidates(rows, ledger, history, as_of, registry, checklist):
    gaps, checklist_tokens = {}, collections.defaultdict(list)
    for line in checklist.splitlines():
        if line.startswith(("- [ ]", "- [x]")):
            for token in set(re.findall(r"https://[^\s<>()\[\]\"'\x60]+|(?<=\x60)[a-z0-9-]+(?=\x60)", line)):
                checklist_tokens[token.rstrip(".,;")].append(line[:500])

    def add(pid, text, category, blocking, finding_ids=()):
        key, url = source_key(text)
        g = gaps.setdefault(key, {"candidateId":"lr7-source-"+queue.sha(key)[:24],
                                  "sourceText":normalize(text),"officialPublisherUrl":url,
                                  "categories":set(),"propositionIds":set(),"findingObservationIds":set(),
                                  "constructionBlocking":False})
        g["categories"].add(category)
        g["propositionIds"].add(pid)
        g["findingObservationIds"].update(finding_ids)
        g["constructionBlocking"] |= blocking

    for pid, row in rows.items():
        for d in row.get("independentAssessmentDetails", []):
            for name, value in d["dimensions"].items():
                category = {"legalForce":"UNVERIFIED_LEGAL_FORCE",
                            "contextCompleteness":"MISSING_ESSENTIAL_STATUTORY_CONTEXT"}.get(name,"UNCLASSIFIED_SOURCE_GAP")
                for source in value.get("missingSources", []):
                    add(pid, source, category, True)
            for domain, value in d["productRelevance"].items():
                for source in value.get("missingSources", []):
                    add(pid, source, "MISSING_FUTURE_INDUSTRY_APPLICABILITY_EVIDENCE" if domain != "construction"
                        else "MISSING_CONSTRUCTION_APPLICABILITY_EVIDENCE", domain == "construction")
        for h in visible(history.get(pid, []), as_of):
            item = h.get("item", {})
            if h["phase"] != "IMPROVEMENT" and item.get("inputSha256") == row.get("propositionDigest"):
                for source in item.get("unreadSources", []):
                    add(pid, source, "UNATTRIBUTED_UNREAD_SOURCE", True)
        for source in row.get("unreadOrMissingSources", []):
            key, _ = source_key(source)
            if key not in gaps or pid not in gaps[key]["propositionIds"]:
                add(pid, source, "UNCLASSIFIED_SOURCE_GAP", True)
    for obs in ledger:
        if obs["finding"].get("missingSource"):
            add(obs["propositionId"], obs["finding"]["missingSource"], "FINDING_SOURCE_GAP", True,
                [obs["observationId"]])
    for g in gaps.values():
        sid = g["sourceText"].strip("\x60")
        archived = registry.get(sid)
        matches = sorted(set(checklist_tokens.get(sid, []) + checklist_tokens.get(g["officialPublisherUrl"], [])))
        g["archiveSourceId"] = sid if archived else None
        g["checklistMatches"] = matches
        g["acquisitionState"] = ("INDEXED_NEEDS_INDEPENDENT_REVIEW" if archived and archived.get("sha256")
                                 else "CHECKLIST_REVIEW" if matches else "ACQUISITION_CANDIDATE")
        for key in ("categories","propositionIds","findingObservationIds"):
            g[key] = sorted(g[key])
        g["materialFindingImpact"] = len(g["findingObservationIds"])
    return sorted(gaps.values(), key=lambda g:(-g["materialFindingImpact"], -len(g["propositionIds"]), g["candidateId"]))


def scope_metrics(ledger, gaps, rows):
    """Distinguish corpus-wide historical observations from the LR7 reconciliation population."""
    cohort = set(rows)
    rejected = {pid for pid, row in rows.items() if row.get("currentlyRejected") is True}

    def aggregate(observations):
        return {
            "materialObservations": len(observations),
            "affectedPropositions": len({o["propositionId"] for o in observations}),
            "validatedAssessmentLinkedObservations": sum(
                o["provenance"] == "VALIDATED_ASSESSMENT_LINK" for o in observations),
            "currentDigestObservations": sum(o["currentDigestMatches"] for o in observations),
            "states": dict(sorted(collections.Counter(o["state"] for o in observations).items())),
            "byPriority": dict(sorted(collections.Counter(o["priority"] for o in observations).items())),
            "bySeverity": dict(sorted(collections.Counter(o["finding"]["severity"] for o in observations).items())),
        }

    within = [o for o in ledger if o["propositionId"] in cohort]
    outside = [o for o in ledger if o["propositionId"] not in cohort]
    source_scopes = collections.Counter()
    for gap in gaps:
        ids = set(gap["propositionIds"])
        scope = ("SHARED" if ids & cohort and ids - cohort else
                 "COHORT_ONLY" if ids & cohort else "OUTSIDE_COHORT_ONLY")
        source_scopes[scope] += 1
    return {
        "corpus": aggregate(ledger),
        "reconciliationCohort": dict(aggregate(within), population=len(cohort)),
        "currentlyRejected": dict(aggregate([o for o in within if o["propositionId"] in rejected]),
                                  population=len(rejected)),
        "outsideReconciliationCohort": aggregate(outside),
        "sourceCandidatesByScope": {s: source_scopes[s] for s in
                                    ("COHORT_ONLY", "SHARED", "OUTSIDE_COHORT_ONLY")},
        "notice": ("Counts are historical observations, not distinct defects, confirmed "
                   "current blockers or authorized remediation candidates.")
    }


def build(projection, report_rows, history, registry=None, checklist=""):
    """Use the existing result index and projection; no additional corpus or source parsing."""
    as_of = projection["asOf"]
    rows = {r["propositionId"]:r for r in report_rows}
    ledger = []
    for q in projection["records"]:
        pid = q["propositionId"]
        row = rows.get(pid, {})
        observations = visible(history.get(pid, []), as_of)
        by_ref = collections.defaultdict(list)
        for a in q.get("assessments", []):
            if a["asOf"] <= as_of:
                by_ref[a["resultReference"]].append(a)
        for h in observations:
            i = h.get("item", {})
            if h["phase"] == "IMPROVEMENT" or h["actor"].get("role") != "REVIEWER":
                continue
            linked = by_ref.get(h["reference"], [])
            for f in i.get("findings", []):
                if f["severity"] not in protocol.BLOCKING or f["resolution"] != "OPEN":
                    continue
                current = i["inputSha256"] == q["propositionDigest"]
                valid = [a["id"] for a in linked if not a["staleReasons"] and
                         (a["asOf"] == as_of or a.get("temporalValidity", {}).get("status") == "VALID")]
                obs = {"observationId":"lf-"+queue.sha([h["reference"],pid,f["id"]]),
                       "semanticMatchCandidate":signature(pid,f),
                       "overlapCandidate":queue.sha([pid,f["code"],f["path"]]),
                       "propositionId":pid,"priority":q["priority"],"inputDigest":i["inputSha256"],
                       "currentDigest":q["propositionDigest"],"currentDigestMatches":current,
                       "resultReference":h["reference"],"completedAt":h["completedAt"],
                       "reviewer":h["actor"],"finding":f,
                       "validatedAssessmentIds":sorted(a["id"] for a in linked),
                       "currentlyValidAssessmentIds":sorted(valid),
                       "assessmentInvalidationReasons":sorted({reason for a in linked for reason in a["staleReasons"]}),
                       "provenance":"VALIDATED_ASSESSMENT_LINK" if linked else "PROTOCOL_REVIEW_ONLY"}
                obs["correctionCandidates"] = correction_candidates(pid, obs, observations)
                if i["disposition"] == "CONFLICT" or q.get("conflicts"):
                    obs["state"] = "DISPUTED"
                elif obs["correctionCandidates"]:
                    obs["state"] = "CORRECTED_UNVERIFIED_CANDIDATE"
                elif not current or not valid:
                    obs["state"] = "REASSESS_REQUIRED"
                elif f.get("missingSource") or row.get("route") in ("ACQUIRE_OR_VERIFY_SOURCE","RESOLVE_DEPENDENCIES"):
                    obs["state"] = "BLOCKED"
                elif row.get("route") == "CLAIM_MATERIAL_REMEDIATION":
                    obs["state"] = "REMEDIATION_CANDIDATE"
                else:
                    obs["state"] = "UNRESOLVED"
                # A new digest, later PASS or similar finding is not closure.
                obs["closureVerified"] = False
                ledger.append(obs)
    ledger.sort(key=lambda f:f["observationId"])
    grouped, overlaps = collections.defaultdict(list), collections.defaultdict(set)
    for f in ledger:
        grouped[f["semanticMatchCandidate"]].append(f["observationId"])
        overlaps[f["overlapCandidate"]].add(f["semanticMatchCandidate"])
    gaps = source_candidates(rows, ledger, history, as_of, registry or {}, checklist)
    validated = [f for f in ledger if f["provenance"] == "VALIDATED_ASSESSMENT_LINK"]
    return {"schemaVersion":"1.0.0","asOf":as_of,"baseCommit":projection["baseCommit"],
            "summary":{"materialObservations":len(ledger),"validatedAssessmentLinkedObservations":len(validated),
                       "validatedOpenObservationsBySeverity":dict(collections.Counter(f["finding"]["severity"] for f in validated)),
                       "states":dict(collections.Counter(f["state"] for f in ledger)),
                       "verifiedClosures":0,"closureVerificationStatus":"NOT_IMPLEMENTED",
                       "scopeMetrics":scope_metrics(ledger, gaps, rows),
                       "sourceCandidates":len(gaps),
                       "constructionBlockingClassification":"CONSERVATIVE_CANDIDATE_NOT_VERIFIED",
                       "constructionBlockingSourceCandidates":sum(g["constructionBlocking"] for g in gaps),
                       "indexedAwaitingIndependentReview":sum(g["acquisitionState"]=="INDEXED_NEEDS_INDEPENDENT_REVIEW" for g in gaps)},
            "observations":ledger,
            "exactMatchCandidates":[{"key":k,"observationIds":v} for k,v in sorted(grouped.items()) if len(v)>1],
            "overlapCandidates":[{"key":k,"semanticMatchCandidates":sorted(v)} for k,v in sorted(overlaps.items()) if len(v)>1],
            "sourceCandidates":gaps,
            "notice":"Observations and match candidates are not closure, approval, legal verification or a live remediation claim."}


def markdown(report):
    s = report["summary"]
    lines = ["# LR7 material finding and source candidate ledger","",
             "Historical open observations remain visible. Exact matches and proposed corrections are not verified resolutions.","",
             f"- Published material observations: {s['materialObservations']}",
             f"- Linked to validated assessments: {s['validatedAssessmentLinkedObservations']}",
             f"- Source candidates: {s['sourceCandidates']}",
             f"- Construction-blocking source candidates: {s['constructionBlockingSourceCandidates']}",
             f"- Indexed but not independently reviewed: {s['indexedAwaitingIndependentReview']}","",
             "| Observation state | Count |","|---|---:|"]
    lines += [f"| {k} | {v} |" for k,v in sorted(s["states"].items())]
    scope = s.get("scopeMetrics")
    if scope:
        lines += ["", "## Population scope (historical observations)", "",
                  "| Scope | Observations | Affected propositions | Assessment-linked observations |",
                  "|---|---:|---:|---:|"]
        for key in ("corpus", "reconciliationCohort", "currentlyRejected", "outsideReconciliationCohort"):
            m = scope[key]
            lines.append(f"| {key} | {m['materialObservations']} | {m['affectedPropositions']} | {m['validatedAssessmentLinkedObservations']} |")
        lines += ["", "Source candidate scopes: " + ", ".join(
            f"{k}={v}" for k, v in scope["sourceCandidatesByScope"].items()),
            "", scope["notice"]]
    lines += ["", "Verified-closure measurement is not implemented; legacy zero counts only closures verified by this ledger.",
              "Construction-blocking source flags are conservative candidates, not independently verified relevance.",
              "", "See finding-ledger.json for observation IDs, reviewer/digest provenance, candidate correction links and ranked source gaps.", ""]
    return "\n".join(lines)

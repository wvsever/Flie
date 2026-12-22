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
    """Trace published corrections; explicit mappings take precedence over text leads."""
    matches = []
    original = origin["finding"]
    for h in history:
        i = h.get("item", {})
        if (h["phase"] != "IMPROVEMENT" or i.get("inputSha256") != origin["inputDigest"]
                or i.get("outputSha256") == i.get("inputSha256") or not i.get("outputSha256")
                or protocol._instant(h["completedAt"]) <= protocol._instant(origin["completedAt"])):
            continue
        mappings = i.get("findingMappings", [])
        for f in i.get("findings", []):
            mapping = {
                "observationId": origin["observationId"],
                "originResultReference": origin["resultReference"],
                "originResultSha256": origin.get("resultSha256"),
                "originFindingId": original["id"],
                "originFindingSha256": queue.sha(original),
                "improvementFindingId": f["id"],
            }
            if mappings:
                explicit = (mapping in mappings and bool(origin.get("resultSha256"))
                            and bool(h.get("resultSha256"))
                            and h["actor"]["role"] == "IMPROVER"
                            and i.get("changeKind") == "SUBSTANTIVE"
                            and i.get("disposition") == "CORRECT" and not i.get("successorIds")
                            and f["code"] == original["code"] and f["path"] == original["path"]
                            and f["severity"] in protocol.BLOCKING
                            and (original["severity"] != "CRITICAL" or f["severity"] == "CRITICAL"))
                if not explicit or f["resolution"] not in ("RESOLVED", "BOUNDED", "OPEN"):
                    continue
                basis = "EXPLICIT_IMPROVEMENT_MAPPING"
            elif (signature(pid, f) == origin["semanticMatchCandidate"]
                  and f["resolution"] == "RESOLVED"):
                basis = "LEGACY_MATCH_CANDIDATE"
            else:
                continue
            if f["resolution"] != "OPEN" and (not f.get("resolutionEvidence")
                                               or not f.get("resolutionNote", "").strip()):
                continue
            matches.append({"resultReference": h["reference"], "resultSha256": h.get("resultSha256"),
                            "findingId": f["id"], "findingSha256": queue.sha(f),
                            "outputDigest": i["outputSha256"],
                            "currentDigestMatches": i["outputSha256"] == origin["currentDigest"],
                            "mappingBasis": basis, "proposedResolution": f["resolution"],
                            "resolutionEvidence": f.get("resolutionEvidence", []),
                            "resolutionNote": f.get("resolutionNote", ""),
                            "improverSession": h["actor"]["sessionId"]})
    return sorted(matches, key=lambda x: (x["resultReference"], x["findingId"]))


def validate_resolution_links(a, result, item, indexed):
    """Check explicit independent same-proposition correction attestations."""
    refs, origins, final_ids = set(), set(), set()
    for link in a.get("findingResolutions", []):
        def require(ok, message):
            if not ok:
                raise ValueError("finding resolution: " + message)

        pid, digest = a["propositionId"], a["propositionDigest"]
        origin_ref, improvement_ref = link["originResultReference"], link["improvementResultReference"]
        origin_key = (origin_ref, link["originFindingId"])
        require(origin_key not in origins and link["finalFindingId"] not in final_ids,
                "duplicate origin or final finding mapping")
        origins.add(origin_key)
        final_ids.add(link["finalFindingId"])
        require(origin_ref in indexed and improvement_ref in indexed, "unknown published result")
        origin, improvement = indexed[origin_ref], indexed[improvement_ref]
        require(queue.sha(origin) == link["originResultSha256"] and
                queue.sha(improvement) == link["improvementResultSha256"], "result digest mismatch")
        require(origin["phase"] != "IMPROVEMENT" and origin["actor"]["role"] == "REVIEWER" and
                improvement["phase"] == "IMPROVEMENT" and improvement["actor"]["role"] == "IMPROVER" and
                result["phase"] == "FINAL_REVIEW" and result["actor"]["role"] == "REVIEWER",
                "expected review, improvement and independent final review")
        writers = {r["actor"]["sessionId"] for r in indexed.values()
                   if r["phase"] == "IMPROVEMENT" and r["actor"]["role"] == "IMPROVER"
                   and protocol._instant(r["completedAt"]) <= protocol._instant(result["completedAt"])
                   and any(i["propositionId"] == pid and i.get("outputSha256") == digest
                           and i.get("inputSha256") != digest for i in r["items"])}
        require(result["actor"]["sessionId"] not in writers,
                "self-review of correction")
        require(protocol._instant(origin["completedAt"]) < protocol._instant(improvement["completedAt"]) <
                protocol._instant(result["completedAt"]), "invalid result chronology")
        old_items = [i for i in origin["items"] if i["propositionId"] == pid]
        edits = [i for i in improvement["items"] if i["propositionId"] == pid]
        require(len(old_items) == len(edits) == 1, "missing or ambiguous same-proposition chain")
        old, edit = old_items[0], edits[0]
        require(old["inputSha256"] == edit["inputSha256"] and
                edit["outputSha256"] == item["inputSha256"] == digest and
                edit["inputSha256"] != digest and edit.get("changeKind") == "SUBSTANTIVE" and
                edit["disposition"] == "CORRECT" and not edit.get("successorIds"),
                "not an exact substantive correction of the original digest")
        def finding(i, fid):
            matches = [f for f in i["findings"] if f["id"] == fid]
            require(len(matches) == 1, "unknown or ambiguous finding ID")
            return matches[0]
        f = finding(old, link["originFindingId"])
        g = finding(edit, link["improvementFindingId"])
        h = finding(item, link["finalFindingId"])
        if edit.get("findingMappings"):
            require({
                "observationId": "lf-" + queue.sha([origin_ref, pid, f["id"]]),
                "originResultReference": origin_ref, "originResultSha256": queue.sha(origin),
                "originFindingId": f["id"], "originFindingSha256": queue.sha(f),
                "improvementFindingId": g["id"],
            } in edit["findingMappings"], "resolution must match the published explicit improvement mapping")
        require(f["resolution"] == "OPEN" and f["severity"] in protocol.BLOCKING,
                "origin is not an open material finding")
        require(all(x["code"] == f["code"] and x["path"] == f["path"] and
                    x["severity"] in protocol.BLOCKING and
                    (f["severity"] != "CRITICAL" or x["severity"] == "CRITICAL")
                    for x in (g, h)), "material finding code/path/severity mismatch")
        require(g["resolution"] in ("RESOLVED", "BOUNDED") and
                g.get("resolutionEvidence") and g.get("resolutionNote", "").strip(),
                "improvement must explicitly address the finding")
        require(h["resolution"] in ("RESOLVED", "BOUNDED", "OPEN") and
                h.get("resolutionNote", "").strip() and h.get("resolutionEvidence"),
                "independent finding-specific rationale and evidence required")
        read = {p["passageId"] for p in item["passages"] if p["outcome"] != "BLOCKED"}
        evidence = set(h["resolutionEvidence"])
        require(evidence <= read, "resolution must cite passages read by final reviewer")
        refs.update(evidence)
        if h["resolution"] == "RESOLVED":
            require(item["disposition"] == "PASS" and not item.get("unreadSources") and
                    item.get("attestation", {}).get("evidenceRead") is True and
                    item.get("attestation", {}).get("contextRead") is True,
                    "negative or incomplete final review cannot verify closure")
    return refs


def resolution_history(obs, q, history, as_of):
    """Project validated sidecar attestations; stale or disputed evidence never closes."""
    records = []
    # Ambiguous references must not be resolved by iteration order.
    grouped = collections.defaultdict(list)
    for h in history:
        grouped[h["reference"]].append(h)
    by_ref = {ref: hs[0] for ref, hs in grouped.items() if len(hs) == 1}
    for a in q.get("assessments", []):
        if a["asOf"] > as_of:
            continue
        for link in a.get("findingResolutions", []):
            if (link["originResultReference"], link["originFindingId"]) != (
                    obs["resultReference"], obs["finding"]["id"]):
                continue
            final = by_ref.get(a["resultReference"])
            if final is None or final["phase"] != "FINAL_REVIEW":
                continue
            final_findings = [f for f in final["item"]["findings"]
                              if f["id"] == link["finalFindingId"]]
            if len(final_findings) != 1:
                continue
            f = final_findings[0]
            output = final["item"]["inputSha256"]
            improvement = by_ref.get(link["improvementResultReference"])
            origin = by_ref.get(link["originResultReference"])
            # The assessment validator verifies the complete result documents. Recheck
            # their exact projected identities here before granting any ledger credit.
            writers = {h["actor"]["sessionId"] for h in history
                       if h["phase"] == "IMPROVEMENT" and h["actor"]["role"] == "IMPROVER"
                       and protocol._instant(h["completedAt"]) <= protocol._instant(final["completedAt"])
                       and h.get("item", {}).get("outputSha256") == output
                       and h["item"].get("inputSha256") != output}
            original = obs["finding"]
            edits = [] if improvement is None else [
                g for g in improvement.get("item", {}).get("findings", [])
                if g["id"] == link["improvementFindingId"]]
            g = edits[0] if len(edits) == 1 else None
            origin_findings = [] if origin is None else [
                x for x in origin.get("item", {}).get("findings", [])
                if x["id"] == link["originFindingId"]]
            read = {p["passageId"] for p in final["item"].get("passages", [])
                    if p["outcome"] != "BLOCKED"}
            mapping = {
                "observationId": obs["observationId"],
                "originResultReference": obs["resultReference"],
                "originResultSha256": obs.get("resultSha256"),
                "originFindingId": original["id"],
                "originFindingSha256": queue.sha(original),
                "improvementFindingId": link["improvementFindingId"],
            }
            bound = (origin is not None and improvement is not None and g is not None
                     and origin_findings == [original]
                     and all(re.fullmatch(r"[0-9a-f]{64}", digest or "") for digest in (
                         link["originResultSha256"], link["improvementResultSha256"], a["resultSha256"]))
                     and obs.get("resultSha256") == link["originResultSha256"]
                     and origin.get("resultSha256") == link["originResultSha256"]
                     and improvement.get("resultSha256") == link["improvementResultSha256"]
                     and final.get("resultSha256") == a["resultSha256"]
                     and a.get("propositionId") == obs["propositionId"]
                     and a.get("propositionDigest") == output
                     and final["actor"]["role"] == "REVIEWER"
                     and final["actor"]["sessionId"] not in writers
                     and origin["actor"]["role"] == "REVIEWER"
                     and origin["phase"] != "IMPROVEMENT"
                     and improvement["phase"] == "IMPROVEMENT"
                     and improvement["actor"]["role"] == "IMPROVER"
                     and origin.get("item", {}).get("inputSha256") == obs["inputDigest"]
                     and improvement.get("item", {}).get("inputSha256") == obs["inputDigest"]
                     and improvement["item"].get("outputSha256") == output
                     and obs["inputDigest"] != output
                     and improvement["item"].get("changeKind") == "SUBSTANTIVE"
                     and improvement["item"].get("disposition") == "CORRECT"
                     and not improvement["item"].get("successorIds")
                     and (not improvement["item"].get("findingMappings") or
                          mapping in improvement["item"]["findingMappings"])
                     and original["resolution"] == "OPEN" and original["severity"] in protocol.BLOCKING
                     and all(x["code"] == original["code"] and x["path"] == original["path"] and
                             x["severity"] in protocol.BLOCKING and
                             (original["severity"] != "CRITICAL" or x["severity"] == "CRITICAL")
                             for x in (g, f))
                     and g["resolution"] in ("RESOLVED", "BOUNDED")
                     and g.get("resolutionEvidence") and g.get("resolutionNote", "").strip()
                     and f["resolution"] in ("RESOLVED", "BOUNDED", "OPEN")
                     and f.get("resolutionEvidence") and f.get("resolutionNote", "").strip()
                     and set(f["resolutionEvidence"]) <= read
                     and (f["resolution"] != "RESOLVED" or (
                         final["item"]["disposition"] == "PASS" and
                         not final["item"].get("unreadSources") and
                         final["item"].get("attestation", {}).get("evidenceRead") is True and
                         final["item"].get("attestation", {}).get("contextRead") is True))
                     and protocol._instant(origin["completedAt"]) <
                         protocol._instant(improvement["completedAt"]) <
                         protocol._instant(final["completedAt"]))
            fresh = (bound and not a["staleReasons"] and
                     a.get("temporalValidity", {}).get("status") == "VALID" and
                     a["temporalValidity"].get("evaluatedAsOf") == as_of and
                     output == q["propositionDigest"] and
                     q.get("evidenceValidation") == q.get("graphValidation") == "PASS")
            later_dispute = any(
                h["phase"] != "IMPROVEMENT" and
                h.get("item", {}).get("inputSha256") == output and
                protocol._instant(h["completedAt"]) >= protocol._instant(final["completedAt"]) and
                h["reference"] != final["reference"] and
                (h["item"]["disposition"] in ("CONFLICT", "REJECT", "NEEDS_HUMAN") or
                 any(x["severity"] in protocol.BLOCKING and x["resolution"] in ("OPEN", "BOUNDED") and
                     x["code"] == f["code"] and x["path"] == f["path"] for x in h["item"]["findings"]))
                for h in history)
            records.append({
                **link, "resolutionId": "lfr-" + queue.sha([a["id"], link]),
                "assessmentId": a["id"], "finalResultReference": final["reference"],
                "finalResultSha256": a["resultSha256"], "currentDigestReviewed": output,
                "reviewer": final["actor"], "completedAt": final["completedAt"],
                "outcome": f["resolution"], "rationale": f["resolutionNote"],
                "evidenceRefs": f["resolutionEvidence"], "sourceDigests": a["sourceDigests"],
                "dependencyDigests": a["dependencyDigests"], "policyVersion": a["policyVersion"],
                "temporalValidity": a.get("temporalValidity"), "staleReasons": a["staleReasons"],
                "observationId": obs["observationId"],
                "originFindingSha256": queue.sha(original),
                "improvementFindingSha256": queue.sha(g) if g is not None else None,
                "finalFindingSha256": queue.sha(f),
                "projectedChainBindingVerified": bool(bound),
                "currentEvidenceValid": bool(fresh), "disputed": bool(q.get("conflicts")) or later_dispute,
            })
    return sorted(records, key=lambda x: (protocol._instant(x["completedAt"]), x["resolutionId"]))


def correction_followups(obs, history):
    """Advisory next actions per correction chain, never claim or closure authority."""
    by_ref = {h["reference"]: h for h in history}
    writers = collections.defaultdict(set)
    for h in history:
        item = h.get("item", {})
        if h["phase"] == "IMPROVEMENT" and item.get("outputSha256") != item.get("inputSha256"):
            writers[item.get("outputSha256")].add(h["actor"]["sessionId"])
    followups = []
    for c in obs["correctionCandidates"]:
        output = c["outputDigest"]
        correction = by_ref[c["resultReference"]]
        completed = protocol._instant(correction["completedAt"])
        reviews = [h for h in history
                   if h["phase"] == "FINAL_REVIEW" and h["actor"]["role"] == "REVIEWER"
                   and h["actor"]["sessionId"] not in writers[output]
                   and protocol._instant(h["completedAt"]) > completed
                   and h.get("item", {}).get("inputSha256") == output]
        clean = [h for h in reviews if h["item"]["disposition"] == "PASS"
                 and not h["item"].get("unreadSources")
                 and h["item"].get("attestation", {}).get("evidenceRead") is True
                 and h["item"].get("attestation", {}).get("contextRead") is True
                 and not any(f["severity"] in protocol.BLOCKING and f["resolution"] in ("OPEN", "BOUNDED")
                             for f in h["item"].get("findings", []))]
        latest_clean = max((protocol._instant(h["completedAt"]) for h in clean), default=None)
        adverse = [h for h in reviews if h not in clean and
                   (latest_clean is None or protocol._instant(h["completedAt"]) >= latest_clean)]
        links = [r for r in obs["resolutionHistory"]
                 if r["improvementResultReference"] == c["resultReference"]
                 and r["improvementFindingId"] == c["findingId"]
                 and r["currentDigestReviewed"] == output
                 and (not c["resultSha256"] or r["improvementResultSha256"] == c["resultSha256"])]
        valid = [r for r in links if r["currentEvidenceValid"] and not r["disputed"]]
        if not c["currentDigestMatches"]:
            action = "REASSESS_CHANGED_OUTPUT_DIGEST"
        elif obs["closureVerified"] and any(r["outcome"] == "RESOLVED" for r in valid):
            action = "NO_FOLLOWUP_VERIFIED_LINK"
        elif adverse or obs["state"] in ("DISPUTED", "DISPUTED_RESOLUTION"):
            action = "RECONCILE_ADVERSE_REVIEW_OR_CONFLICT"
        elif any(r["outcome"] in ("OPEN", "BOUNDED") for r in valid):
            action = "REMEDIATE_REMAINING_FINDING"
        elif links:
            action = "REVERIFY_EXISTING_RESOLUTION_LINK"
        elif c["proposedResolution"] == "OPEN":
            action = "REMEDIATE_REMAINING_FINDING"
        elif clean:
            action = "INDEPENDENT_FINDING_LINK_REVIEW_REQUIRED"
        elif not reviews:
            action = "INDEPENDENT_FINAL_REVIEW_REQUIRED"
        else:
            action = "RECONCILE_ADVERSE_REVIEW_OR_CONFLICT"
        followups.append({
            "improvementResultReference": c["resultReference"],
            "improvementResultSha256": c["resultSha256"],
            "improvementFindingId": c["findingId"],
            "outputDigest": output,
            "mappingBasis": c["mappingBasis"],
            "proposedResolution": c["proposedResolution"],
            "independentFinalReviewReferences": sorted(h["reference"] for h in reviews),
            "cleanFinalReviewReferences": sorted(h["reference"] for h in clean),
            "cleanFinalReviewBindings": sorted(
                [{"resultReference": h["reference"], "resultSha256": h.get("resultSha256")}
                 for h in clean], key=lambda h: h["resultReference"]),
            "adverseFinalReviewReferences": sorted(h["reference"] for h in adverse),
            "explicitResolutionIds": sorted(r["resolutionId"] for r in links),
            "nextAction": action,
        })
    return followups


REVIEW_ACTIONS = {
    "INDEPENDENT_FINDING_LINK_REVIEW_REQUIRED": 0,
    "REVERIFY_EXISTING_RESOLUTION_LINK": 1,
    "INDEPENDENT_FINAL_REVIEW_REQUIRED": 2,
}


def resolution_review_targets(observations):
    """Expose digest-pinned advisory review targets, not claims or attestations.

    Multiple observations on one corrected proposition can share review context
    but retain separate origin-specific targets and independent closure decisions.
    """
    groups = collections.defaultdict(list)
    blocked = collections.Counter()
    seen = set()
    for obs in observations:
        if obs["closureVerified"]:
            continue
        for followup in obs["correctionFollowups"]:
            action = followup["nextAction"]
            if action not in REVIEW_ACTIONS:
                blocked[action] += 1
                continue
            if followup["outputDigest"] != obs["currentDigest"]:
                blocked["REASSESS_CHANGED_OUTPUT_DIGEST"] += 1
                continue
            candidates = [c for c in obs["correctionCandidates"]
                          if c["resultReference"] == followup["improvementResultReference"]
                          and c["findingId"] == followup["improvementFindingId"]
                          and c["outputDigest"] == followup["outputDigest"]
                          and c["resultSha256"] == followup["improvementResultSha256"]]
            if len(candidates) != 1:
                blocked["AMBIGUOUS_CORRECTION_BINDING"] += 1
                continue
            candidate = candidates[0]
            bindings = followup["cleanFinalReviewBindings"]
            if (not all(isinstance(digest, str) and re.fullmatch(r"[a-f0-9]{64}", digest)
                        for digest in (obs["resultSha256"], obs["inputDigest"], obs["currentDigest"],
                                       candidate["resultSha256"], candidate["findingSha256"]))
                    or any(not isinstance(b["resultSha256"], str)
                           or not re.fullmatch(r"[a-f0-9]{64}", b["resultSha256"]) for b in bindings)
                    or (action == "INDEPENDENT_FINDING_LINK_REVIEW_REQUIRED" and not bindings)):
                blocked["MISSING_EXACT_DIGEST_BINDING"] += 1
                continue
            identity = {
                "observationId": obs["observationId"],
                "propositionId": obs["propositionId"],
                "inputDigest": obs["inputDigest"],
                "outputDigest": obs["currentDigest"],
                "originResultReference": obs["resultReference"],
                "originResultSha256": obs["resultSha256"],
                "originFindingId": obs["finding"]["id"],
                "originFindingSha256": queue.sha(obs["finding"]),
                "improvementResultReference": candidate["resultReference"],
                "improvementResultSha256": candidate["resultSha256"],
                "improvementFindingId": candidate["findingId"],
                "improvementFindingSha256": candidate["findingSha256"],
            }
            target_id = "lft-" + queue.sha(identity)
            if target_id in seen:
                raise ValueError("duplicate resolution review target identity")
            seen.add(target_id)
            groups[(obs["priority"], obs["propositionId"], obs["currentDigest"])].append({
                **identity, "targetId": target_id, "nextAction": action,
                "mappingBasis": candidate["mappingBasis"],
                "proposedResolution": candidate["proposedResolution"],
                "cleanFinalReviewBindings": bindings,
                "priorResolutionIds": followup["explicitResolutionIds"],
            })
    priority_order = {"P0": 0, "P1": 1, "P2": 2, "P3": 3, "UNKNOWN": 4}
    batches = []
    for (priority, pid, digest), targets in groups.items():
        targets.sort(key=lambda t: (REVIEW_ACTIONS[t["nextAction"]], t["targetId"]))
        batches.append({"propositionId": pid, "propositionDigest": digest, "priority": priority,
                        "targetSetSha256": queue.sha(targets), "targets": targets})
    batches.sort(key=lambda b: (priority_order.get(b["priority"], 5),
                                REVIEW_ACTIONS[b["targets"][0]["nextAction"]],
                                b["propositionId"], b["propositionDigest"]))
    return {"status": "ADVISORY_ONLY", "reviewTargetCount": len(seen),
            "propositionDigestGroupCount": len(batches),
            "distinctOriginObservationCount": len({t["observationId"] for b in batches for t in b["targets"]}),
            "excludedCorrectionLinksByReason": dict(sorted(blocked.items())),
            "groups": batches,
            "notice": ("No claim, package or closure authorization. Revalidate exact current evidence, "
                       "dependency, policy, temporal and claim fences through the existing Factory protocol. "
                       "A clean PASS is not a finding-specific attestation; legacy mappings are leads only.")}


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
            "currentlyVerifiedClosureObservations": sum(o["closureVerified"] for o in observations),
            "historicalExplicitResolutionObservations": sum(bool(o["resolutionHistory"]) for o in observations),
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


# Keep the earlier baseline available; its original archived identity is unresolved.
MATERIAL_BASELINE_COUNT = 1389
MATERIAL_AUDIT_BASELINE = {
    "baseCommit": "2d5e91e9bacfa7604660b2923654a1fdfed34e16",
    "asOf": "2026-12-19",
    "workflowRunId": 50473623266,
    "artifactId": 17304136754,
    "artifactSha256": "6f91a71d005e01b7f1c28b1beb63b0feb6e895b504d841f0416c6c8e33c0888a",
    "ledgerSha256": "031a7546661ace86a4584cf535715e8586e79cde3efd31c58c0110205acbb573",
    "materialObservations": 4633,
    "correctedUnverifiedObservations": 49,
    "verifiedClosures": 0,
}


def exact_observation_groups(observations):
    """Deduplicate work discovery, not legal defects or closure authority.

    Full finding payload (excluding result-local ID), proposition and input
    digest must agree. Each origin retains its own independent review history.
    """
    groups, seen = collections.defaultdict(list), set()
    for obs in observations:
        oid = obs["observationId"]
        if oid in seen:
            raise ValueError("duplicate material observation identity")
        seen.add(oid)
        payload = {k: v for k, v in obs["finding"].items() if k != "id"}
        key = "lfg-" + queue.sha([obs["propositionId"], obs["inputDigest"], payload])
        groups[key].append(obs)
    result = []
    for key, members in sorted(groups.items()):
        members = sorted(members, key=lambda o: o["observationId"])
        closed = [o["observationId"] for o in members if o["closureVerified"]]
        unresolved = [o["observationId"] for o in members if not o["closureVerified"]]
        result.append({
            "groupId": key, "propositionId": members[0]["propositionId"],
            "inputDigest": members[0]["inputDigest"],
            "observationIds": [o["observationId"] for o in members],
            "verifiedObservationIds": closed, "unresolvedObservationIds": unresolved,
            "stateCounts": dict(sorted(collections.Counter(o["state"] for o in members).items())),
            "firstObservedAt": min((o["completedAt"] for o in members), key=protocol._instant),
            "lastObservedAt": max((o["completedAt"] for o in members), key=protocol._instant),
            "lifecycleState": ("ALL_MEMBERS_CURRENTLY_VERIFIED" if not unresolved else
                               "PARTIALLY_VERIFIED" if closed else "UNRESOLVED"),
        })
    return result


def compare_material_baseline(ledger, baseline=None, baseline_commit=None,
                              expected_count=None):
    """Reconcile a pinned observation inventory; never infer identity from totals.

    The caller must supply the original archived ledger and its independently
    identified checkout. Missing observations and identity drift are blockers,
    not implicit resolutions. This comparison does not reconstruct past validity.
    """
    pinned = baseline_commit == MATERIAL_AUDIT_BASELINE["baseCommit"]
    if pinned:
        if expected_count is not None and expected_count != MATERIAL_AUDIT_BASELINE["materialObservations"]:
            raise ValueError("pinned material baseline observation count mismatch")
        expected_count = MATERIAL_AUDIT_BASELINE["materialObservations"]
    if baseline is None and baseline_commit is None:
        return {"expectedBaselineObservations": (MATERIAL_AUDIT_BASELINE["materialObservations"]
                                                  if expected_count is None else expected_count),
                "auditBaseline": dict(MATERIAL_AUDIT_BASELINE),
                "legacyBaselineObservations": MATERIAL_BASELINE_COUNT,
                "status": "BASELINE_IDENTITY_UNAVAILABLE",
                "matched": None, "missing": None, "identityConflicts": None,
                "newObservations": None, "newlyVerified": None, "reopened": None,
                "disputed": None, "newlyDisputed": None}
    if baseline is None or not baseline_commit or baseline.get("baseCommit") != baseline_commit:
        raise ValueError("material baseline checkout mismatch")
    if pinned and (baseline["asOf"] != MATERIAL_AUDIT_BASELINE["asOf"] or
                   queue.sha(baseline) != MATERIAL_AUDIT_BASELINE["ledgerSha256"]):
        raise ValueError("pinned material baseline ledger digest mismatch")
    if expected_count is None:
        expected_count = MATERIAL_BASELINE_COUNT
    if baseline["asOf"] > ledger["asOf"]:
        raise ValueError("material baseline is after current snapshot")

    def index(rows):
        result = {}
        for o in rows:
            oid = o["observationId"]
            if oid in result:
                raise ValueError("duplicate material observation identity")
            if oid != "lf-" + queue.sha([o["resultReference"], o["propositionId"], o["finding"]["id"]]):
                raise ValueError("invalid material observation identity")
            result[oid] = o
        return result

    old, current = index(baseline["observations"]), index(ledger["observations"])
    if len(old) != expected_count or baseline["summary"]["materialObservations"] != len(old):
        raise ValueError("material baseline observation count mismatch")
    missing = sorted(old.keys() - current.keys())
    added = sorted(current.keys() - old.keys())
    conflicts, matched, reopened, newly_verified, unknown = [], [], [], [], []
    corrected_baseline_verified = []
    newly_disputed = []
    transitions = collections.Counter()
    for oid in sorted(old.keys() & current.keys()):
        before, after = old[oid], current[oid]
        if (not before.get("resultSha256") or
                any(before.get(k) != after.get(k) for k in
                    ("propositionId", "inputDigest", "resultReference", "resultSha256", "finding",
                     "reviewer", "completedAt"))):
            conflicts.append(oid)
            continue
        matched.append(oid)
        transitions[(before["state"], after["state"])] += 1
        if after["state"] == "DISPUTED" and before["state"] != "DISPUTED":
            newly_disputed.append(oid)
        if type(before.get("closureVerified")) is not bool:
            unknown.append(oid)
        elif before["closureVerified"] and not after["closureVerified"]:
            reopened.append(oid)
        elif not before["closureVerified"] and after["closureVerified"]:
            newly_verified.append(oid)
            if before["state"] == "CORRECTED_UNVERIFIED_CANDIDATE":
                corrected_baseline_verified.append(oid)
    disputed = sorted(oid for oid, obs in current.items() if obs["state"] == "DISPUTED")
    new_disputed = sorted(oid for oid in added if current[oid]["state"] == "DISPUTED")
    return {
        "expectedBaselineObservations": expected_count, "baselineCommit": baseline_commit,
        "baselineAsOf": baseline["asOf"], "baselineLedgerSha256": queue.sha(baseline),
        "status": "RECONCILED" if not missing and not conflicts else "IDENTITY_GAPS",
        "matched": len(matched), "missing": len(missing), "identityConflicts": len(conflicts),
        "newObservations": len(added), "newlyVerified": len(newly_verified), "reopened": len(reopened),
        "unknownPriorClosureState": len(unknown),
        "disputed": len(disputed), "disputedObservationIds": disputed,
        "newlyDisputed": len(newly_disputed), "newlyDisputedObservationIds": newly_disputed,
        "newDisputedObservations": len(new_disputed), "newDisputedObservationIds": new_disputed,
        "correctedBaselineObservationsNowVerified": len(corrected_baseline_verified),
        "correctedBaselineObservationIdsNowVerified": corrected_baseline_verified,
        "netMatchedClosureChange": len(newly_verified) - len(reopened),
        "auditBaseline": dict(MATERIAL_AUDIT_BASELINE) if pinned else None,
        "matchedObservationIds": matched, "missingObservationIds": missing,
        "identityConflictObservationIds": conflicts, "newObservationIds": added,
        "newlyVerifiedObservationIds": newly_verified, "reopenedObservationIds": reopened,
        "unknownPriorClosureStateObservationIds": unknown,
        "stateTransitions": [{"from": a, "to": b, "observations": n}
                             for (a, b), n in sorted(transitions.items())],
        "notice": ("Snapshot differences only, not dated closure events or semantic defect throughput. "
                   "No finding is closed by reconciliation."),
    }


def prior_revision_chain(obs, transition, predecessors, references):
    """Trace only an unambiguous, chronological same-proposition digest path.

    A digest path is navigation evidence, not proof that the finding survived,
    was fixed, or applies to any successor. Never infer an intermediate revision
    from the current record or choose between competing predecessor results.
    """
    digest = transition["item"]["inputSha256"]
    cutoff = protocol._instant(transition["completedAt"])
    origin_time = protocol._instant(obs["completedAt"])
    chain = []
    visited = set()
    while digest != obs["inputDigest"]:
        if digest in visited or not isinstance(digest, str) or not protocol.SHA.fullmatch(digest):
            return None
        visited.add(digest)
        candidates = [h for h in predecessors.get(digest, [])
                      if origin_time < protocol._instant(h["completedAt"]) < cutoff]
        if len(candidates) != 1:
            return None
        h = candidates[0]
        i = h["item"]
        if (references[h["reference"]] != 1
                or i.get("changeKind") not in ("SUBSTANTIVE", "NON_MATERIAL", "STALE_LIMITATION")
                or not all(isinstance(d, str) and protocol.SHA.fullmatch(d)
                           for d in (h.get("resultSha256"), i.get("inputSha256")))):
            return None
        chain.append({"resultReference": h["reference"], "resultSha256": h["resultSha256"],
                      "inputDigest": i["inputSha256"], "outputDigest": digest,
                      "completedAt": h["completedAt"], "changeKind": i["changeKind"]})
        digest = i["inputSha256"]
        cutoff = protocol._instant(h["completedAt"])
    return list(reversed(chain))


def lifecycle_followups(obs, observations, records):
    """Expose published successor transitions without transferring closure.

    A result's declared successor IDs are leads, not proof of finding-specific
    coverage. Current successor digests describe the pinned projection only.
    A later transition may be reached through a unique same-record revision path.
    """
    if obs["closureVerified"]:
        return []
    matches = []
    references = collections.Counter(h["reference"] for h in observations)
    predecessors = collections.defaultdict(list)
    for h in observations:
        i = h.get("item", {})
        if (h["phase"] == "IMPROVEMENT" and h["actor"].get("role") == "IMPROVER"
                and i.get("disposition") == "CORRECT" and not i.get("successorIds")
                and i.get("outputSha256") and i.get("inputSha256") != i["outputSha256"]):
            predecessors[i["outputSha256"]].append(h)
    for h in observations:
        i = h.get("item", {})
        if (h["phase"] != "IMPROVEMENT" or h["actor"].get("role") != "IMPROVER"
                or i.get("disposition") not in ("SPLIT", "MERGE", "SUPERSEDE")
                or not i.get("inputSha256")
                or protocol._instant(h["completedAt"]) <= protocol._instant(obs["completedAt"])):
            continue
        chain = prior_revision_chain(obs, h, predecessors, references)
        if chain is None:
            continue
        successors = []
        for pid in sorted(set(i.get("successorIds", []))):
            q = records.get(pid)
            successors.append({
                "propositionId": pid,
                "currentDigest": q.get("propositionDigest") if q else None,
                "lifecycle": q.get("lifecycle") if q else None,
                "formalStatus": q.get("formalStatus") if q else None,
                "evidenceValidation": q.get("evidenceValidation") if q else None,
                "graphValidation": q.get("graphValidation") if q else None,
                "state": "CURRENT_RECORD_LOCATED" if q else "CURRENT_RECORD_MISSING",
            })
        original = obs["finding"]
        hashes_present = all(isinstance(d, str) and protocol.SHA.fullmatch(d) for d in (
            obs.get("resultSha256"), h.get("resultSha256"), obs["inputDigest"], i.get("outputSha256")))
        complete = (hashes_present and references[obs["resultReference"]] == references[h["reference"]] == 1
                    and i.get("changeKind") == "SUBSTANTIVE" and successors
                    and all(isinstance(x["currentDigest"], str) and protocol.SHA.fullmatch(x["currentDigest"])
                            for x in successors))
        matches.append({
            "observationId": obs["observationId"],
            "originResultReference": obs["resultReference"],
            "originResultSha256": obs.get("resultSha256"),
            "originFindingId": original["id"],
            "originFindingSha256": queue.sha(original),
            "originInputDigest": obs["inputDigest"],
            "transitionResultReference": h["reference"],
            "transitionResultSha256": h.get("resultSha256"),
            "transitionInputDigest": i["inputSha256"],
            "priorRevisionChain": chain,
            "transitionOutputDigest": i.get("outputSha256"),
            "transitionOutputMatchesCurrent": i.get("outputSha256") == obs["currentDigest"],
            "disposition": i["disposition"],
            "successors": successors,
            "state": ("INDEPENDENT_SUCCESSOR_RECONCILIATION_REQUIRED"
                      if complete else "TRANSITION_BINDING_INCOMPLETE"),
        })
    return sorted(matches, key=lambda x: (x["transitionResultReference"], x["disposition"]))


def build(projection, report_rows, history, registry=None, checklist=""):
    """Use the existing result index and projection; no additional corpus or source parsing."""
    as_of = projection["asOf"]
    rows = {r["propositionId"]:r for r in report_rows}
    records = {q["propositionId"]: q for q in projection["records"]}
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
                       "resultReference":h["reference"],"resultSha256":h.get("resultSha256"),
                       "completedAt":h["completedAt"],
                       "reviewer":h["actor"],"finding":f,
                       "validatedAssessmentIds":sorted(a["id"] for a in linked),
                       "currentlyValidAssessmentIds":sorted(valid),
                       "assessmentInvalidationReasons":sorted({reason for a in linked for reason in a["staleReasons"]}),
                       "provenance":"VALIDATED_ASSESSMENT_LINK" if linked else "PROTOCOL_REVIEW_ONLY"}
                obs["correctionCandidates"] = correction_candidates(pid, obs, observations)
                if i["disposition"] == "CONFLICT" or q.get("conflicts"):
                    obs["state"] = "DISPUTED"
                elif any(c["proposedResolution"] == "RESOLVED" for c in obs["correctionCandidates"]):
                    obs["state"] = "CORRECTED_UNVERIFIED_CANDIDATE"
                elif any(c["proposedResolution"] == "BOUNDED" for c in obs["correctionCandidates"]):
                    obs["state"] = "BOUNDED_CORRECTION_UNVERIFIED"
                elif not current or not valid:
                    obs["state"] = "REASSESS_REQUIRED"
                elif f.get("missingSource") or row.get("route") in ("ACQUIRE_OR_VERIFY_SOURCE","RESOLVE_DEPENDENCIES"):
                    obs["state"] = "BLOCKED"
                elif row.get("route") == "CLAIM_MATERIAL_REMEDIATION":
                    obs["state"] = "REMEDIATION_CANDIDATE"
                else:
                    obs["state"] = "UNRESOLVED"
                # Explicit independently authored sidecars only; a bare PASS is not closure.
                obs["resolutionHistory"] = resolution_history(obs, q, observations, as_of)
                current = [r for r in obs["resolutionHistory"] if r["currentEvidenceValid"]]
                closed = (bool(current) and all(r["outcome"] == "RESOLVED" and not r["disputed"]
                                                for r in current))
                obs["closureVerified"] = closed
                if closed:
                    obs["state"] = "INDEPENDENTLY_VERIFIED_RESOLUTION"
                elif current and (any(r["disputed"] for r in current) or
                                  len({r["outcome"] for r in current}) > 1):
                    obs["state"] = "DISPUTED_RESOLUTION"
                elif current and any(r["outcome"] == "BOUNDED" for r in current):
                    obs["state"] = "PARTIALLY_RESOLVED"
                elif current:
                    obs["state"] = "RESOLUTION_REJECTED"
                elif any(r["outcome"] == "RESOLVED" for r in obs["resolutionHistory"]):
                    obs["state"] = "RESOLUTION_REVERIFICATION_REQUIRED"
                obs["correctionFollowups"] = correction_followups(obs, observations)
                obs["lifecycleFollowups"] = lifecycle_followups(obs, observations, records)
                ledger.append(obs)
    ledger.sort(key=lambda f:f["observationId"])
    grouped, overlaps = collections.defaultdict(list), collections.defaultdict(set)
    for f in ledger:
        grouped[f["semanticMatchCandidate"]].append(f["observationId"])
        overlaps[f["overlapCandidate"]].add(f["semanticMatchCandidate"])
    exact_groups = exact_observation_groups(ledger)
    review_targets = resolution_review_targets(ledger)
    gaps = source_candidates(rows, ledger, history, as_of, registry or {}, checklist)
    validated = [f for f in ledger if f["provenance"] == "VALIDATED_ASSESSMENT_LINK"]
    return {"schemaVersion":"1.0.0","asOf":as_of,"baseCommit":projection["baseCommit"],
            "summary":{"materialObservations":len(ledger),"validatedAssessmentLinkedObservations":len(validated),
                       "validatedOpenObservationsBySeverity":dict(collections.Counter(f["finding"]["severity"] for f in validated)),
                       "states":dict(collections.Counter(f["state"] for f in ledger)),
                       "verifiedClosures":sum(f["closureVerified"] for f in ledger),
                       "closureVerificationStatus":"EXPLICIT_SAME_PROPOSITION_ATTESTATIONS_ONLY",
                       "distinctUnderlyingDefectCount":None,
                       "exactDigestPayloadGroups": len(exact_groups),
                       "duplicateObservationSurplus": len(ledger) - len(exact_groups),
                       "exactGroupLifecycleStates": dict(sorted(collections.Counter(
                           g["lifecycleState"] for g in exact_groups).items())),
                       "historicalExplicitResolutionObservations":sum(bool(f["resolutionHistory"]) for f in ledger),
                       "correctionFollowupCounts":dict(sorted(collections.Counter(
                           c["nextAction"] for f in ledger for c in f["correctionFollowups"]).items())),
                       "resolutionReviewTargetSummary": {k: v for k, v in review_targets.items() if k != "groups"},
                       "lifecycleFollowupCounts": dict(sorted(collections.Counter(
                           c["state"] for f in ledger for c in f["lifecycleFollowups"]).items())),
                       "scopeMetrics":scope_metrics(ledger, gaps, rows),
                       "sourceCandidates":len(gaps),
                       "constructionBlockingClassification":"CONSERVATIVE_CANDIDATE_NOT_VERIFIED",
                       "constructionBlockingSourceCandidates":sum(g["constructionBlocking"] for g in gaps),
                       "indexedAwaitingIndependentReview":sum(g["acquisitionState"]=="INDEXED_NEEDS_INDEPENDENT_REVIEW" for g in gaps)},
            "observations":ledger,
            "exactDigestPayloadGroups": exact_groups,
            "resolutionReviewTargets": review_targets,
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
    if s.get("correctionFollowupCounts"):
        lines += ["", "## Correction-chain follow-up candidates", "",
                  "Counts are correction links, not distinct findings or live claim eligibility.", "",
                  "| Next action | Count |", "|---|---:|"]
        lines += [f"| {k} | {v} |" for k, v in sorted(s["correctionFollowupCounts"].items())]
    if s.get("lifecycleFollowupCounts"):
        lines += ["", "## Historical successor transition leads", "",
                  "Published transitions on the original digest or an unambiguous same-record revision path; no finding-specific coverage or closure inferred.", "",
                  "| State | Count |", "|---|---:|"]
        lines += [f"| {k} | {v} |" for k, v in sorted(s["lifecycleFollowupCounts"].items())]
    targets = s.get("resolutionReviewTargetSummary")
    if targets:
        lines += ["", "## Digest-bound resolution review targets", "",
                  f"- Advisory review targets: {targets['reviewTargetCount']}",
                  f"- Proposition/digest groups: {targets['propositionDigestGroupCount']}",
                  f"- Distinct origin observations: {targets['distinctOriginObservationCount']}",
                  "Excluded links: " + (", ".join(f"{k}={v}" for k, v in
                      targets["excludedCorrectionLinksByReason"].items()) or "none"),
                  "See resolutionReviewTargets in finding-ledger.json. No claim or closure authorization."]
    if "exactDigestPayloadGroups" in s:
        lines += ["", "## Exact digest and payload grouping", "",
                  f"- Work-discovery groups: {s['exactDigestPayloadGroups']}",
                  f"- Duplicate observation surplus: {s['duplicateObservationSurplus']}",
                  "Groups retain all origin IDs and never transfer closure between members.",
                  "Group counts are not independently verified distinct legal defects."]
    baseline = report.get("materialBaselineReconciliation")
    if baseline:
        lines += ["", "## Material observation baseline", "",
                  f"- Expected observations: {baseline['expectedBaselineObservations']}",
                  f"- Identity reconciliation: {baseline['status']}"]
        if baseline["matched"] is not None:
            lines += [f"- Matched: {baseline['matched']}; missing: {baseline['missing']}; identity conflicts: {baseline['identityConflicts']}",
                      f"- Newly verified: {baseline['newlyVerified']}; reopened: {baseline['reopened']}",
                      f"- New observations: {baseline['newObservations']}; disputed: {baseline.get('disputed', 'unknown')}",
                      f"- Previously corrected candidates now verified: {baseline.get('correctedBaselineObservationsNowVerified', 0)}",
                      f"- Net matched closure change: {baseline.get('netMatchedClosureChange', 0)}",
                      "Snapshot changes only; no automatic closure."]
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
    lines += ["", f"Currently verified closure observations: {s['verifiedClosures']}",
              f"Observations with explicit resolution attestations: {s['historicalExplicitResolutionObservations']}",
              "Closure scope: explicit same-proposition CORRECT chains only. Distinct defect count is unknown.",
              "Construction-blocking source flags are conservative candidates, not independently verified relevance.",
              "", "See finding-ledger.json for observation IDs, reviewer/digest provenance, candidate correction links and ranked source gaps.", ""]
    return "\n".join(lines)

"""LR4 pilot reconciliation: one deterministic, read-only report of what happened to the frozen sample (ADR 0058).

Pure functions over a manifest, a record snapshot (queue._records form) and validated review results. No clock,
no network, no writes. A datum that is not available is None or "unknown", never an estimate."""
import collections

from . import protocol
from .protocol import BLOCKING, REVIEWER_FAMILIES

OUTCOMES = ("READY", "NOT_READY_OPEN_FINDING", "NOT_READY_PENDING_REVIEW", "BLOCKED",
            "REPLACED_ALL_SUCCESSORS_READY", "REPLACED_SOME_SUCCESSORS_NOT_READY", "UNCHANGED_REJECTED",
            "HISTORICAL_NO_SUCCESSOR")
REPLACED = {"SPLIT", "MERGED", "SUPERSEDED"}
PHASES = protocol.PHASES
_PENDING_PREFIXES = ("P0 needs", "needs an independent", "lifecycle", "evidence check", "graph check", "evidence not validated",
                     "graph not validated")


def _when(result):
    return (protocol._instant(result["completedAt"]), result["actor"]["sessionId"])


def _open_material(item):
    return [f for f in item["findings"] if f["severity"] in BLOCKING and f["resolution"] == "OPEN"]


def _leaves(records, pid):
    """(all transitive successors sorted, leaf successors sorted). A successor missing from the corpus is a leaf."""
    seen, leaves, stack = set(), set(), list(records[pid]["successorIds"])
    while stack:
        s = stack.pop()
        if s in seen or s == pid:
            continue
        seen.add(s)
        rec = records.get(s)
        if rec is not None and rec["lifecycle"] in REPLACED and rec["successorIds"]:
            stack.extend(rec["successorIds"])
        else:
            leaves.add(s)
    return sorted(seen), sorted(leaves)


def _state(records, pid):
    rec = records.get(pid)
    if rec is None:
        return {"id": pid, "inCorpus": False, "ready": None, "reasons": ["record not in the corpus"],
                "lifecycle": "unknown", "gatePriority": "unknown", "families": []}
    return {"id": pid, "inCorpus": True, "ready": rec["ready"], "reasons": list(rec["reasons"]),
            "lifecycle": rec["lifecycle"], "gatePriority": rec.get("gatePriority", rec["priority"]),
            "families": list(rec["families"])}


def _by_family(items):
    """{family: [disposition...]} in completion order. items: [(result, item)]."""
    out = collections.defaultdict(list)
    for r, i in sorted(items, key=lambda x: _when(x[0])):
        out[r["actor"]["family"]].append(i["disposition"])
    return {f: out[f] for f in sorted(out)}


def classify(pid, frozen, rec, records, touched, blocked_here):
    """(outcome, reason, detail) for one manifest member. rec is its current record or None."""
    if rec is None:
        return "BLOCKED", "record is not in the corpus", {}
    if rec["lifecycle"] in REPLACED:
        everything, leaves = _leaves(records, pid)
        states = [_state(records, s) for s in leaves]
        detail = {"successorIds": everything, "successorReadiness": states}
        if states and all(s["ready"] for s in states):
            return "REPLACED_ALL_SUCCESSORS_READY", f"{rec['lifecycle']} into {len(states)} ready successor(s)", detail
        if not states:
            return "REPLACED_SOME_SUCCESSORS_NOT_READY", f"{rec['lifecycle']} but names no successor", detail
        bad = [s["id"] for s in states if not s["ready"]]
        return ("REPLACED_SOME_SUCCESSORS_NOT_READY",
                f"{rec['lifecycle']}; successors not ready: {', '.join(bad)}", detail)
    if rec["status"] == "REJECTED" and rec["digest"] == frozen and not touched:
        return "UNCHANGED_REJECTED", "formally rejected, record and digest untouched, no review results", {}
    if rec["lifecycle"] == "HISTORICAL":
        return "HISTORICAL_NO_SUCCESSOR", "lifecycle HISTORICAL without successor", {}
    if rec["ready"]:
        return "READY", "independent PASS from " + " and ".join(rec["families"]) + " on the current digest", {}
    reasons = rec["reasons"]
    if blocked_here:
        return "BLOCKED", "; ".join(reasons), {}
    objections = [r for r in reasons if not r.startswith(_PENDING_PREFIXES) and "not counted" not in r
                  and "dependency" not in r]
    if objections or rec.get("openMaterial"):
        return "NOT_READY_OPEN_FINDING", "; ".join(reasons), {}
    return "NOT_READY_PENDING_REVIEW", "; ".join(reasons) or "no independent review on the current digest", {}


def build(manifest, records, entries):
    """manifest: parsed pilot manifest. records: {id: record} (queue._records). entries: [(file, result)]."""
    items_by = collections.defaultdict(list)
    blocked_by = collections.defaultdict(list)
    for name, r in entries:
        for i in r["items"]:
            items_by[i["propositionId"]].append((r, i))
        for b in r["blocked"]:
            blocked_by[b["propositionId"]].append((name, r, b))
    open_now = {}
    for pid, rows in items_by.items():
        rec = records.get(pid)
        if rec is None:
            continue
        found = []
        for r, i in rows:
            at = i.get("outputSha256") if r["phase"] == "IMPROVEMENT" else i["inputSha256"]
            if at == rec["digest"]:
                found += [(r, i, f) for f in _open_material(i)]
        if found:
            open_now[pid] = found
    for pid, rec in records.items():
        rec["openMaterial"] = pid in open_now

    rows = []
    for m in manifest["propositions"]:
        pid, frozen = m["id"], m["sha256"]
        rec = records.get(pid)
        mine = items_by.get(pid, [])
        digest = rec["digest"] if rec else None
        blocked_here = [b for _, _, b in blocked_by.get(pid, []) if rec and b.get("inputSha256", digest) == digest]
        outcome, reason, detail = classify(pid, frozen, rec, records, bool(mine or blocked_by.get(pid)), blocked_here)
        initial = [(r, i) for r, i in mine if r["phase"] == "INITIAL_REVIEW" and i["inputSha256"] == frozen]
        improvements = sorted(((r, i) for r, i in mine if r["phase"] == "IMPROVEMENT"), key=lambda x: _when(x[0]))
        final = [(r, i) for r, i in mine if r["phase"] == "FINAL_REVIEW" and digest and i["inputSha256"] == digest]
        replaced = bool(rec and rec["lifecycle"] in REPLACED)
        row = {
            "id": pid, "stratum": m["stratum"], "packageId": None, "frozenDigest": frozen,
            "gatePriority": rec["gatePriority"] if rec else "unknown",
            "currentDigest": digest, "digestChanged": (digest != frozen) if digest else None,
            "lifecycle": rec["lifecycle"] if rec else "unknown",
            "successorIds": _leaves(records, pid)[0] if replaced else [],
            "formalStatus": rec["status"] if rec else "unknown",
            "initialDispositions": _by_family(initial),
            "improvementDispositions": [
                {"round": n + 1, "disposition": i["disposition"], "family": r["actor"]["family"],
                 "sessionId": r["actor"]["sessionId"], "inputSha256": i["inputSha256"],
                 "outputSha256": i.get("outputSha256")} for n, (r, i) in enumerate(improvements)],
            "finalDispositions": _by_family(final),
            "readiness": ("replaced" if replaced else
                          ({"ready": rec["ready"], "reasons": list(rec["reasons"]), "families": list(rec["families"])}
                           if rec else None)),
            "outcome": outcome, "reason": reason,
        }
        if "successorReadiness" in detail:
            row["successorReadiness"] = detail["successorReadiness"]
        rows.append(row)
    return rows, items_by, blocked_by, open_now


def package_of(packages, rows):
    index = {m["id"]: p["packageId"] for p in packages.get("packages", []) for m in p["members"]}
    for r in rows:
        r["packageId"] = index.get(r["id"])


def outside(records, member_set, rows, items_by, blocked_by):
    """Records reviewed in results but not in the manifest, with readiness and the manifest IDs they replace."""
    origin = collections.defaultdict(set)
    for r in rows:
        for s in r["successorIds"]:
            origin[s].add(r["id"])
    out = []
    for pid in sorted((set(items_by) | set(blocked_by)) - member_set):
        st = _state(records, pid)
        st["successorOf"] = sorted(origin.get(pid, ()))
        st["currentDigest"] = records[pid]["digest"] if pid in records else None
        out.append(st)
    return out


def _count(values):
    c = collections.Counter(values)
    return {k: c[k] for k in sorted(c)}


def aggregates(rows, entries, open_now, member_set):
    agg = {}
    agg["outcomes"] = {o: sum(1 for r in rows if r["outcome"] == o) for o in OUTCOMES}
    agg["byStratum"] = {s: _count(r["outcome"] for r in rows if r["stratum"] == s)
                        for s in sorted({r["stratum"] for r in rows})}
    agg["byGatePriority"] = {p: _count(r["outcome"] for r in rows if r["gatePriority"] == p)
                             for p in sorted({r["gatePriority"] for r in rows})}
    p0 = [r for r in rows if r["gatePriority"] == "P0"]
    live = [r for r in p0 if r["readiness"] != "replaced"]
    both = [r for r in live if set(REVIEWER_FAMILIES) <= set(r["finalDispositions"])]
    same = [r for r in both if len({r["finalDispositions"][f][-1] for f in REVIEWER_FAMILIES}) == 1]
    agg["p0DualFamilyFinal"] = {
        "p0Total": len(p0), "p0Replaced": len(p0) - len(live),
        "bothFamiliesFinalReviewedCurrentDigest": len(both), "sameFinalDisposition": len(same),
        "bothFinalPass": sum(1 for r in same if r["finalDispositions"]["Fable"][-1] == "PASS"),
        "readyWithBothFamiliesPass": sum(1 for r in live if r["readiness"] and r["readiness"]["ready"]
                                         and set(REVIEWER_FAMILIES) <= set(r["readiness"]["families"]))}
    sev, code = collections.defaultdict(collections.Counter), collections.defaultdict(collections.Counter)
    for _, r in entries:
        for i in r["items"]:
            for f in i["findings"]:
                sev[r["phase"]][f["severity"]] += 1
                code[r["phase"]][f["code"]] += 1
    agg["findingsByPhaseSeverity"] = {p: {s: sev[p][s] for s in protocol.SEVERITIES} for p in PHASES}
    agg["findingsByPhaseCode"] = {p: {c: code[p][c] for c in sorted(code[p])} for p in PHASES}
    material = [f["severity"] for found in open_now.values() for _, _, f in found]
    agg["openMaterialAtCurrentDigest"] = {
        "CRITICAL": material.count("CRITICAL"), "MAJOR": material.count("MAJOR"),
        "propositions": sorted(open_now), "inManifest": sorted(set(open_now) & member_set)}
    pairs = collections.defaultdict(dict)
    for _, r in sorted(entries, key=lambda e: _when(e[1])):
        if r["phase"] != "INITIAL_REVIEW":
            continue
        for i in r["items"]:
            pairs[(i["propositionId"], i["inputSha256"])][r["actor"]["family"]] = i
    ag = {"pairs": 0, "sameDisposition": 0, "passVsNonPass": 0, "oneRaisedMaterialOtherNone": 0}
    for key in sorted(pairs):
        fam = pairs[key]
        if not set(REVIEWER_FAMILIES) <= set(fam):
            continue
        a, b = fam["Fable"], fam["Opus"]
        ag["pairs"] += 1
        ag["sameDisposition"] += a["disposition"] == b["disposition"]
        ag["passVsNonPass"] += (a["disposition"] == "PASS") != (b["disposition"] == "PASS")
        ma = any(f["severity"] in BLOCKING for f in a["findings"])
        mb = any(f["severity"] in BLOCKING for f in b["findings"])
        ag["oneRaisedMaterialOtherNone"] += ma != mb
    agg["initialAgreement"] = ag
    imp = [(r, i) for _, r in entries if r["phase"] == "IMPROVEMENT" for i in r["items"]]
    impm = [(r, i) for r, i in imp if i["propositionId"] in member_set]
    agg["lifecycle"] = {
        "improvementDispositionsManifest": _count(i["disposition"] for _, i in impm),
        "improvementDispositionsAll": _count(i["disposition"] for _, i in imp),
        "split": sum(1 for r in rows if r["lifecycle"] == "SPLIT"),
        "merged": sum(1 for r in rows if r["lifecycle"] == "MERGED"),
        "superseded": sum(1 for r in rows if r["lifecycle"] == "SUPERSEDED"),
        "historical": sum(1 for r in rows if r["lifecycle"] == "HISTORICAL")}
    agg["corrections"] = {
        "improvementItemsCorrectManifest": sum(1 for _, i in impm if i["disposition"] == "CORRECT"),
        "distinctManifestIds": len({i["propositionId"] for _, i in impm if i["disposition"] == "CORRECT"}),
        "improvementItemsCorrectAll": sum(1 for _, i in imp if i["disposition"] == "CORRECT")}
    unread = {p: set() for p in PHASES}
    for _, r in entries:
        for i in r["items"]:
            unread[r["phase"]].update(i.get("unreadSources", []))
    agg["unreadSourcesDistinct"] = {p: len(unread[p]) for p in PHASES}
    eff = {"label": "self-reported by the sessions; not measured by the tooling"}
    for key in ("wallSeconds", "tokens", "toolCalls"):
        vals = [r["effort"][key] for _, r in entries if key in r.get("effort", {})]
        eff[key] = {"sum": sum(vals) if vals else None, "resultsReporting": len(vals), "resultsTotal": len(entries)}
    agg["effortSelfReported"] = eff
    agg["blockedEntries"] = sum(len(r["blocked"]) for _, r in entries)
    return agg


def report(manifest, packages, records, entries, result_errors=()):
    rows, items_by, blocked_by, open_now = build(manifest, records, entries)
    package_of(packages or {}, rows)
    member_set = {m["id"] for m in manifest["propositions"]}
    blocked = [{"file": n, "packageId": r["packageId"], "phase": r["phase"], "family": r["actor"]["family"],
                "sessionId": r["actor"]["sessionId"], "propositionId": b["propositionId"],
                "inputSha256": b.get("inputSha256"), "reason": b["reason"]}
               for n, r in entries for b in r["blocked"]]
    return {"reportVersion": "1.0.0", "pilot": manifest.get("pilot"), "manifestSha256": manifest.get("manifestSha256"),
            "count": len(rows), "resultFiles": len(entries), "resultErrors": list(result_errors),
            "aggregates": aggregates(rows, entries, open_now, member_set),
            "blocked": blocked, "propositions": rows,
            "outsideManifest": outside(records, member_set, rows, items_by, blocked_by)}


def _table(head, body):
    return (["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
            + ["| " + " | ".join(map(str, r)) + " |" for r in body])


def _fam(d):
    return "; ".join(f"{f}: {'/'.join(v)}" for f, v in d.items()) or "-"


def _inline(d):
    return ", ".join(f"{k}: {v}" for k, v in d.items()) or "-"


def markdown(rep):
    a = rep["aggregates"]
    out = ["# LR4 pilot reconciliation", "",
           f"Manifest `{rep['manifestSha256']}`, {rep['count']} propositions, {rep['resultFiles']} result files, "
           f"{len(rep['resultErrors'])} rejected result files. Generated by `legal-pilot.py reconcile`; "
           "read-only and deterministic. Unknown data is shown as `unknown` or `null`.", "", "## Outcomes", ""]
    out += _table(["Outcome", "Count"], list(a["outcomes"].items())) + [""]
    for title, key in (("By stratum", "byStratum"), ("By gate priority", "byGatePriority")):
        cols = [o for o in OUTCOMES if any(o in v for v in a[key].values())]
        out += [f"### {title}", ""]
        out += _table([title.split()[-1]] + cols, [[k] + [v.get(o, 0) for o in cols] for k, v in a[key].items()]) + [""]
    out += ["## P0 dual-family agreement (final review, current digest)", ""]
    out += _table(["Measure", "Count"], list(a["p0DualFamilyFinal"].items()))
    out += ["", "## Initial review agreement (Fable and Opus, same input digest)", ""]
    out += _table(["Measure", "Count"], list(a["initialAgreement"].items()))
    out += ["", "## Findings by phase and severity", ""]
    out += _table(["Phase"] + list(protocol.SEVERITIES), [[p] + list(v.values()) for p, v in a["findingsByPhaseSeverity"].items()])
    out += ["", "## Findings by phase and code", ""]
    codes = sorted({c for v in a["findingsByPhaseCode"].values() for c in v})
    out += _table(["Code"] + list(PHASES), [[c] + [a["findingsByPhaseCode"][p].get(c, 0) for p in PHASES] for c in codes])
    om = a["openMaterialAtCurrentDigest"]
    rows = [("Open CRITICAL at current digests", om["CRITICAL"]), ("Open MAJOR at current digests", om["MAJOR"]),
            ("Propositions with open CRITICAL/MAJOR", len(om["propositions"])),
            ("Corrections (CORRECT improvements, manifest items)", a["corrections"]["improvementItemsCorrectManifest"]),
            ("Corrected distinct manifest IDs", a["corrections"]["distinctManifestIds"]),
            ("Split / merged / superseded / historical now",
             " / ".join(str(a["lifecycle"][k]) for k in ("split", "merged", "superseded", "historical"))),
            ("Improvement dispositions (manifest)", _inline(a["lifecycle"]["improvementDispositionsManifest"])),
            ("Distinct unread sources per phase", _inline(a["unreadSourcesDistinct"])),
            ("Blocked entries", a["blockedEntries"])]
    for k, v in a["effortSelfReported"].items():
        if isinstance(v, dict):
            rows.append((f"Effort {k} (self-reported)",
                         f"{v['sum']} ({v['resultsReporting']}/{v['resultsTotal']} results report it)"))
    out += ["", "## Other measures", ""] + _table(["Measure", "Value"], rows) + ["", "## Per proposition", ""]
    out += _table(["ID", "Stratum", "Prio", "Digest", "Lifecycle", "Status", "Initial", "Improve", "Final", "Outcome"],
                  [(f"`{r['id']}`", r["stratum"], r["gatePriority"],
                    "changed" if r["digestChanged"] else ("same" if r["digestChanged"] is False else "unknown"),
                    r["lifecycle"] + (f" -> {len(r['successorIds'])}" if r["successorIds"] else ""),
                    r["formalStatus"], _fam(r["initialDispositions"]),
                    ", ".join(i["disposition"] for i in r["improvementDispositions"]) or "-",
                    _fam(r["finalDispositions"]), r["outcome"]) for r in rep["propositions"]])
    out += ["", "## Reviewed outside the manifest", ""]
    out += (_table(["ID", "Prio", "Lifecycle", "Ready", "Successor of", "Reasons"],
                   [(f"`{o['id']}`", o["gatePriority"], o["lifecycle"], o["ready"], ", ".join(o["successorOf"]) or "-",
                     "; ".join(o["reasons"]) or "-") for o in rep["outsideManifest"]])
            if rep["outsideManifest"] else ["None."])
    out += ["", "## Blocked entries", ""]
    out += (_table(["ID", "Phase", "Family", "Reason"],
                   [(f"`{b['propositionId']}`", b["phase"], b["family"], b["reason"]) for b in rep["blocked"]])
            if rep["blocked"] else ["None."])
    return "\n".join(out) + "\n"

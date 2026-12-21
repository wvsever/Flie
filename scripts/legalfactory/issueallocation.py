"""Transactional next-issue selection; GitHub observations are not locks."""
import collections
import re

from . import claims, defect_intake, issueclaims, issuehealth, issueclosure


def scope(issue):
    """Only trust component/fingerprint metadata from Factory-authored reports."""
    user = issue.get("user") or {}
    body = issue.get("body") or ""
    if user.get("id") != 41898282 or user.get("login") != "github-actions[bot]":
        return None, frozenset()
    fingerprints = frozenset(defect_intake.MARKER.findall(body))
    component = defect_intake.field(body, "Affected component")
    if not fingerprints or not re.fullmatch(r"[a-zA-Z][a-zA-Z0-9.-]{1,63}", component):
        return None, frozenset()
    return component, fingerprints


def reserved_pr_issues(prs, repo):
    """Protect interrupted branches and visible issue-fix PR directives."""
    result = set()
    for pr in prs.values():
        head = pr.get("head") or {}
        branch = head.get("ref") or ""
        if (head.get("repo") or {}).get("full_name") == repo:
            match = re.fullmatch(r"legal-factory/fix/issue-([1-9][0-9]*)-[1-9][0-9]*", branch)
            if match:
                result.add(int(match[1]))
        for line in issueclaims.standalone_lines(pr.get("body") or ""):
            match = re.fullmatch(r"(?:Closes|Fixes|Resolves|Refs) #([1-9][0-9]*)", line, re.I)
            if match:
                result.add(int(match[1]))
    return result


def select(ledger, data, now, session, excluded=()):
    """Called inside the ledger CAS callback; rerun on every rejected push."""
    rows = data.get("issues", {})
    if any(row.get("session") == session and issueclaims.live(row, now) for row in rows.values()):
        raise claims.ConflictError("session already has a live issue claim; resume it before allocating")
    opened = {n: i for n, i in issuehealth.inventory(ledger.get, "issues", {"state": "open"}).items()
              if "pull_request" not in i}
    prs = issuehealth.inventory(ledger.get, "pulls", {"state": "open", "base": ledger.base})
    blocked = reserved_pr_issues(prs, ledger.repo)
    accepted = {row["issue"] for row in issueclosure.submitted_rows(data)}
    eligible = {"PARTIAL_MERGED_ISSUE_OPEN", "CLOSED_UNMERGED", "CLAIM_AVAILABLE", "UNTRACKED_OPEN"}
    active_components, active_fingerprints = set(), set()
    workloads = collections.Counter()
    candidates = []
    details = 0
    for number, item in sorted(opened.items()):
        row = rows.get(str(number))
        component, fingerprints = scope(item)
        if row and row.get("state") == "SUBMITTED" and number in accepted:
            details += 1
            if details > issuehealth.MAX_DETAILS:
                raise claims.LedgerError("automatic issue allocation detail inventory exceeded bound")
        state, _ = issuehealth.classify(item, row, accepted, prs, ledger.get, now, ledger.repo)
        if number in blocked or state not in eligible:
            if component:
                active_components.add(component)
                workloads[component.split(".", 1)[0]] += 1
            active_fingerprints.update(fingerprints)
            continue
        category = issuehealth.category(item)
        if number in excluded or (category == "OTHER" and state != "PARTIAL_MERGED_ISSUE_OPEN"):
            continue
        candidates.append((number, state, category, item, component, fingerprints))

    def rank(candidate):
        number, state, category, item, component, _ = candidate
        return (state != "PARTIAL_MERGED_ISSUE_OPEN", category != "FACTORY_DEFECT_REPORT",
                workloads[component.split(".", 1)[0]] if component else 0,
                issueclosure.timestamp(item["created_at"]), number)

    for number, _, _, _, component, fingerprints in sorted(candidates, key=rank):
        if component in active_components or fingerprints & active_fingerprints:
            continue
        try:
            ledger.open_issue(number)
            row = rows.get(str(number))
            if row:
                ledger.prior_pr(row)
        except claims.ConflictError:
            continue
        return number
    raise claims.ConflictError("no eligible issue for automatic allocation")

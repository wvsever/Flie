"""Transactional next-issue selection; GitHub observations are not locks."""
import collections
import re

from . import claims, defect_intake, issueclaims, issuehealth, issueclosure


def scope(issue, comments=()):
    """Only trust Factory-authored report metadata and authenticated aliases."""
    user = issue.get("user") or {}
    body = issue.get("body") or ""
    fingerprints = set()
    component = None
    if user.get("id") == 41898282 and user.get("login") == "github-actions[bot]":
        fingerprints.update(defect_intake.MARKER.findall(body))
        value = defect_intake.field(body, "Affected component")
        if fingerprints and re.fullmatch(r"[a-zA-Z][a-zA-Z0-9.-]{1,63}", value):
            component = value
    for comment in comments:
        for key in defect_intake.ALIAS.findall(comment.get("body") or ""):
            if defect_intake.trusted_alias(comment, key):
                fingerprints.add(key)
    return component, frozenset(fingerprints)


def reserved_pr_issues(prs, repo):
    """Protect interrupted branches and visible issue-fix PR directives."""
    result = set()
    for pr in prs.values():
        head = pr.get("head") or {}
        branch = head.get("ref") or ""
        if (head.get("repo") or {}).get("full_name") != repo:
            continue
        match = re.fullmatch(r"legal-factory/fix/issue-([1-9][0-9]*)-[1-9][0-9]*", branch)
        if match:
            result.add(int(match[1]))
        for line in issueclaims.standalone_lines(pr.get("body") or ""):
            match = re.fullmatch(r"(?:Closes|Fixes|Resolves|Refs) #([1-9][0-9]*)", line, re.I)
            if match:
                result.add(int(match[1]))
    return result


class CommentInventory:
    """Adapt the issue reader to the existing bounded trusted-alias inventory."""
    def __init__(self, get):
        self.get = get

    def pages(self, path, query):
        seen = set()
        for page in range(1, defect_intake.MAX_PAGES + 1):
            batch = self.get(path.lstrip("/"), dict(query, per_page=100, page=page))
            if not isinstance(batch, list) or len(batch) > 100:
                raise claims.LedgerError("automatic issue alias inventory unavailable")
            for item in batch:
                key = item.get("id")
                if not issueclosure.positive(key) or key in seen:
                    raise claims.LedgerError("automatic issue alias inventory unavailable")
                seen.add(key)
                yield item
            if len(batch) < 100:
                return
        raise claims.LedgerError("automatic issue alias inventory exceeded bound")


def select(ledger, data, now, session, excluded=()):
    """Called inside the ledger CAS callback; rerun on every rejected push."""
    rows = data.get("issues", {})
    if any(row.get("session") == session and issueclaims.live(row, now) for row in rows.values()):
        raise claims.ConflictError("session already has a live issue claim; resume it before allocating")
    opened = {n: i for n, i in issuehealth.inventory(ledger.get, "issues", {"state": "open"}).items()
              if "pull_request" not in i}
    prs = issuehealth.inventory(ledger.get, "pulls", {"state": "open", "base": ledger.base})
    blocked = reserved_pr_issues(prs, ledger.repo)
    # An issue can be closed while its fenced remediation remains active.
    # Its confirmed scope must still be respected until that work terminates.
    for row in rows.values():
        number = row["issue"]
        if number not in opened and (issueclaims.live(row, now) or
                (row.get("state") == "SUBMITTED" and row.get("pullRequest") in prs)):
            opened[number] = ledger.get(f"issues/{number}")
            blocked.add(number)
    accepted = {row["issue"] for row in issueclosure.submitted_rows(data)}
    relevant = [item for number, item in opened.items() if number in blocked
                or str(number) in rows or issuehealth.category(item) != "OTHER"]
    try:
        aliases = defect_intake.alias_inventory(CommentInventory(ledger.get), relevant)
    except defect_intake.IntakeError as error:
        raise claims.LedgerError("automatic issue alias inventory unavailable") from error
    eligible = {"PARTIAL_MERGED_ISSUE_OPEN", "CLOSED_UNMERGED", "CLAIM_AVAILABLE", "UNTRACKED_OPEN"}
    active_components, active_fingerprints = set(), set()
    workloads = collections.Counter()
    candidates = []
    details = 0
    for number, item in sorted(opened.items()):
        row = rows.get(str(number))
        component, fingerprints = scope(item, aliases.get(number, ()))
        if row and row.get("state") == "SUBMITTED" and number in accepted:
            details += 1
            if details > issuehealth.MAX_DETAILS:
                raise claims.LedgerError("automatic issue allocation detail inventory exceeded bound")
        try:
            state, _ = issuehealth.classify(item, row, accepted, prs, ledger.get, now, ledger.repo)
        except claims.ConflictError:
            # Missing detail is a reservation, never a new claim opportunity.
            state = "OBSERVATION_UNAVAILABLE"
        if number in blocked or state not in eligible:
            if component and state != "COMPLETE_MERGED_ISSUE_OPEN":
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
            ledger.check_claimable(number, rows.get(str(number)), now)
        except claims.ConflictError:
            continue
        return number
    raise claims.ConflictError("no eligible issue for automatic allocation")

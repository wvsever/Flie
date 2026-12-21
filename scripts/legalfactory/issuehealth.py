"""Read-only issue lifecycle health; advisory discovery, never a claim or closure."""
import collections
import datetime
import json
import os

from . import claims, issueclaims, issueclosure

MAX_PAGES = 20
MAX_DETAILS = 100
WINDOW = datetime.timedelta(hours=24)


def inventory(get, path, query):
    """Bound and reject duplicate/incomplete pages instead of inventing totals."""
    rows = {}
    for page in range(1, MAX_PAGES + 1):
        batch = get(path, dict(query, per_page=100, page=page))
        if not isinstance(batch, list) or len(batch) > 100:
            raise ValueError("invalid GitHub inventory")
        for item in batch:
            number = item.get("number")
            if not issueclosure.positive(number) or number in rows:
                raise ValueError("invalid or duplicate GitHub inventory item")
            rows[number] = item
        if len(batch) < 100:
            return rows
    raise ValueError("GitHub inventory exceeded bound")


def label_names(item):
    return {entry["name"] for entry in item.get("labels", [])}


def factory_defect(item):
    return "<!-- flie-factory-defect:v1:" in (item.get("body") or "")


def category(item):
    if factory_defect(item):
        return "FACTORY_DEFECT_REPORT"
    return "BUG" if "bug" in label_names(item) else "OTHER"


def classify(issue, row, accepted, open_prs, get, now, repo):
    """Return observation and associated PR, never authorize mutation."""
    number = issue["number"]
    if not row:
        return "UNTRACKED_OPEN", None
    branch = row.get("branch")
    linked = [
        pr for pr in open_prs.values()
        if (pr.get("head") or {}).get("ref") == branch
        and ((pr.get("head") or {}).get("repo") or {}).get("full_name") == repo
    ]
    if row.get("state") == "CLAIMED" and issueclaims.live(row, now):
        return "LIVE_CLAIM", linked[0]["number"] if len(linked) == 1 else None
    if row.get("state") != "SUBMITTED":
        if linked:
            return "OPEN_UNREGISTERED_FIX_PR", linked[0]["number"] if len(linked) == 1 else None
        return "CLAIM_AVAILABLE", None
    pr_number = row.get("pullRequest")
    if number not in accepted:
        return "SUBMISSION_RECEIPT_UNVERIFIED", pr_number
    if len(linked) > 1:
        return "PR_INVENTORY_AMBIGUOUS", pr_number
    pr = get(f"pulls/{pr_number}")
    head, base = pr.get("head") or {}, pr.get("base") or {}
    if (pr.get("number") != pr_number or head.get("ref") != branch
            or (head.get("repo") or {}).get("full_name") != repo
            or base.get("ref") != "main"
            or (base.get("repo") or {}).get("full_name") != repo):
        return "PR_BINDING_UNVERIFIED", pr_number
    if linked and linked[0]["number"] != pr_number:
        return "PR_INVENTORY_AMBIGUOUS", pr_number
    if pr.get("state") == "open":
        labels = label_names(pr)
        if "queue:blocked" in labels:
            return "REGISTERED_QUEUE_BLOCKED", pr_number
        if "queue:ready" in labels:
            return "REGISTERED_QUEUED", pr_number
        if head.get("sha") != row["headSha"]:
            return "REGISTERED_CHANGED_HEAD_UNQUEUED", pr_number
        return "REGISTERED_NOT_QUEUED", pr_number
    if pr.get("state") != "closed":
        return "PR_STATE_UNKNOWN", pr_number
    if pr.get("merged") is True and pr.get("merged_at"):
        if row["resolution"] == "PARTIAL":
            return "PARTIAL_MERGED_ISSUE_OPEN", pr_number
        return "COMPLETE_MERGED_ISSUE_OPEN", pr_number
    if pr.get("merged") is False and not pr.get("merged_at"):
        return "CLOSED_UNMERGED", pr_number
    return "PR_STATE_UNKNOWN", pr_number


def build(get, data, now, repo):
    cutoff = now - WINDOW
    opened = {n: i for n, i in inventory(get, "issues", {"state": "open"}).items()
              if "pull_request" not in i}
    recent = {n: i for n, i in inventory(
        get, "issues", {"state": "all", "since": cutoff.isoformat()}).items()
              if "pull_request" not in i}
    prs = inventory(get, "pulls", {"state": "open", "base": "main"})
    ledger = data.get("issues", {})
    accepted = {row["issue"] for row in issueclosure.submitted_rows(data)}
    throughput = {}
    for group in ("ALL", "FACTORY_DEFECT_REPORT", "BUG", "OTHER"):
        relevant = [i for i in recent.values() if group == "ALL" or category(i) == group]
        created = sum(cutoff <= issueclosure.timestamp(i["created_at"]) <= now for i in relevant)
        closed = [i for i in relevant if i.get("state") == "closed" and i.get("closed_at")
                  and cutoff <= issueclosure.timestamp(i["closed_at"]) <= now]
        durations = sorted((issueclosure.timestamp(i["closed_at"]) -
                            issueclosure.timestamp(i["created_at"])).total_seconds()
                           for i in closed)
        if any(d < 0 for d in durations):
            raise ValueError("invalid issue timestamps")
        throughput[group] = {
            "created": created, "currentlyClosedWithClosureInWindow": len(closed),
            "createdMinusCurrentlyClosed": created - len(closed),
            "meanTimeToClosureSeconds": round(sum(durations) / len(durations), 1) if durations else None,
            "p95TimeToClosureSeconds": durations[(95 * len(durations) + 99) // 100 - 1] if durations else None,
        }
    rows = []
    details = 0
    for number, issue in sorted(opened.items()):
        row = ledger.get(str(number))
        if row and row.get("state") == "SUBMITTED" and number in accepted:
            if details >= MAX_DETAILS:
                state, pr = "DETAIL_BUDGET_EXCEEDED", row.get("pullRequest")
                rows.append({"issue": number, "category": category(issue), "state": state,
                             "pullRequest": pr, "createdAt": issue["created_at"]})
                continue
            details += 1
        try:
            state, pr = classify(issue, row, accepted, prs, get, now, repo)
        except (claims.LedgerError, claims.ConflictError, ValueError, TypeError, KeyError):
            state, pr = "OBSERVATION_UNAVAILABLE", row.get("pullRequest") if row else None
        rows.append({"issue": number, "category": category(issue), "state": state,
                     "pullRequest": pr, "createdAt": issue["created_at"]})
    # Follow-ups first, then available/retryable defects oldest first. These
    # are hints only: the claim executor rechecks every live GitHub binding.
    priorities = {"PARTIAL_MERGED_ISSUE_OPEN": 0, "CLOSED_UNMERGED": 1,
                  "CLAIM_AVAILABLE": 2, "UNTRACKED_OPEN": 3}
    candidates = sorted((r for r in rows if r["state"] in priorities
                         and (r["category"] != "OTHER" or r["state"] == "PARTIAL_MERGED_ISSUE_OPEN")),
                        key=lambda r: (priorities[r["state"]], r["createdAt"], r["issue"]))
    counts = dict(sorted(collections.Counter(r["state"] for r in rows).items()))
    incomplete = any(r["state"] in ("DETAIL_BUDGET_EXCEEDED", "OBSERVATION_UNAVAILABLE",
                                    "PR_INVENTORY_AMBIGUOUS", "PR_BINDING_UNVERIFIED",
                                    "PR_STATE_UNKNOWN", "SUBMISSION_RECEIPT_UNVERIFIED") for r in rows)
    return {
        "schemaVersion": "1.0.0", "observedAt": now.isoformat(),
        "windowStart": cutoff.isoformat(), "openIssueCount": len(rows),
        "observationIncomplete": incomplete, "throughput": throughput, "states": counts,
        "openIssues": rows, "claimDiscoveryHints": [r["issue"] for r in candidates],
        "limitations": [
            "Current GitHub state and latest closure timestamp, not an event-history count.",
            "Defect reports are issue records, not proven unique root causes.",
            "Merged and closed observations do not constitute verified fix acceptance.",
            "Inventory is non-atomic; discovery hints require fresh exclusive claim.",
        ],
    }


def summary(report):
    lines = ["## Factory issue lifecycle (advisory)", "",
             f"Open issues: {report['openIssueCount']}; incomplete observations: {report['observationIncomplete']}.",
             "", "| Open issue state | Count |", "| --- | ---: |"]
    lines += [f"| {state} | {count} |" for state, count in report["states"].items()]
    lines += ["", "| Rolling 24h category | Created | Currently closed | Difference |",
              "| --- | ---: | ---: | ---: |"]
    for group, values in report["throughput"].items():
        lines.append(f"| {group} | {values['created']} | {values['currentlyClosedWithClosureInWindow']} | "
                     f"{values['createdMinusCurrentlyClosed']} |")
    lines += ["", "Next claim-discovery hints (not reservations): " +
              (", ".join(f"#{n}" for n in report["claimDiscoveryHints"]) or "none"),
              "", "Complete merged but open: " +
              (", ".join(f"#{r['issue']}" for r in report["openIssues"]
                         if r["state"] == "COMPLETE_MERGED_ISSUE_OPEN") or "none"),
              "", *report["limitations"], ""]
    return "\n".join(lines)


def main():
    repo = os.environ.get("GITHUB_REPOSITORY")
    if repo != "wvsever/Flie" or os.environ.get("GITHUB_REF") != "refs/heads/main":
        raise SystemExit("issue health requires trusted Flie main")
    try:
        report = build(issueclaims.github_get, issueclosure.read_ledger(issueclaims.github_get),
                       datetime.datetime.now(datetime.timezone.utc), repo)
    except (claims.LedgerError, claims.ConflictError, ValueError, TypeError, KeyError) as error:
        raise SystemExit("Issue inventory unavailable: " + type(error).__name__) from None
    print(json.dumps(report, indent=2, sort_keys=True))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as output:
            output.write(summary(report) + "\n")


if __name__ == "__main__":
    main()

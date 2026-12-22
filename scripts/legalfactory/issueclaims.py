"""Exclusive, fenced GitHub issue work; separate from legal review claims.

Only the trusted request executor mutates the ledger. GitHub labels and
assignees are discovery hints, not locks. No issue body is executed.
"""
import copy
import datetime
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request

from . import claims, defect_intake


def github_request(path, query=None, *, patch=None):
    repo = os.environ.get("GITHUB_REPOSITORY", "")
    token = os.environ.get("GH_TOKEN")
    if not token or not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo):
        raise claims.LedgerError("GitHub issue reader is not configured")
    url = f"https://api.github.com/repos/{repo}/{path}"
    if query:
        url += "?" + urllib.parse.urlencode(query)
    req = urllib.request.Request(url, data=None if patch is None else json.dumps(patch).encode(),
                                 method="GET" if patch is None else "PATCH", headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token, "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    })
    try:
        with urllib.request.build_opener(defect_intake.NoRedirect()).open(req, timeout=10) as response:
            raw = response.read(12 * 1024 * 1024 + 1)
            if len(raw) > 12 * 1024 * 1024:
                raise claims.LedgerError("GitHub issue response too large")
            return json.loads(raw)
    except (OSError, ValueError) as error:
        if isinstance(error, urllib.error.HTTPError) and error.code == 404:
            raise claims.ConflictError("GitHub issue or pull request not found") from None
        raise claims.LedgerError("GitHub issue read failed; retry original request" if patch is None
                                 else "GitHub issue closure outcome unknown; reconcile later") from None


def github_get(path, query=None):
    return github_request(path, query)


def github_close(issue):
    if type(issue) is not int or issue < 1:
        raise ValueError("invalid issue number")
    return github_request(f"issues/{issue}", patch={"state": "closed", "state_reason": "completed"})


def live(row, now):
    return row["state"] == "CLAIMED" and claims._parse(row["expiresAt"]) > now


# GitHub supports these closing keywords in PR descriptions and commit
# messages. Match conservatively, including qualified cross-repo references.
CLOSING = re.compile(r"\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s*:?\s+"
                     r"(?:(?P<repo>[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+))?#(?P<number>[1-9]\d*)\b", re.I)
CLOSING_URL = re.compile(r"\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s*:?\s+"
                         r"https?://github\.com/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+/issues/[1-9]\d*\b", re.I)


def directives(issue):
    return {"COMPLETE": f"Closes #{issue}", "PARTIAL": f"Refs #{issue}"}


def standalone_lines(body):
    """Only accept visible, unindented standalone directives.

    Ignore fenced examples, HTML comments and indented code. This is a
    deliberately narrow contract, not an implementation of GitHub Markdown.
    """
    fence = None
    comment = False
    for line in body.splitlines():
        if comment:
            if "-->" in line:
                comment = False
            continue
        if "<!--" in line:
            comment = "-->" not in line.split("<!--", 1)[1]
            continue
        marker = re.match(r"^ {0,3}(\x60{3,}|~{3,})", line)
        if marker:
            chars = marker[1]
            if fence is None:
                fence = chars
            elif chars[0] == fence[0] and len(chars) >= len(fence) and not line[marker.end():].strip():
                fence = None
            continue
        if fence is None and line and not line[0].isspace():
            yield line.rstrip()


def validate_resolution(pr, issue, resolution, repo):
    body = pr.get("body") or ""
    title = pr.get("title") or ""
    closing = list(CLOSING.finditer(title + "\n" + body))
    if resolution == "PARTIAL":
        if closing or CLOSING_URL.search(title + "\n" + body):
            raise claims.ConflictError("partial fix must not use a GitHub closing keyword; use Refs #issue")
        if not any(re.fullmatch(rf"Refs #{issue}", line, re.I) for line in standalone_lines(body)):
            raise claims.ConflictError(f"partial fix requires a standalone Refs #{issue} line")
    elif resolution == "COMPLETE":
        if not any(re.fullmatch(rf"(?:Closes|Fixes|Resolves) #{issue}", line, re.I)
                   for line in standalone_lines(body)):
            raise claims.ConflictError(f"complete fix requires a standalone Closes #{issue} line")
        if CLOSING_URL.search(title + "\n" + body) or any(
                int(m["number"]) != issue or (m["repo"] and m["repo"].lower() != repo.lower())
                for m in closing):
            raise claims.ConflictError("fix PR must not close unrelated issues")
    else:
        raise ValueError("unknown issue resolution")


def submission_binding(pr):
    """Project the PR fields relevant to a fenced registration.

    GitHub independently refreshes mergeability, counters and timestamps.
    These are not head, resolution or admission authority. Retain the exact
    repository/branch/commit identities, state, directives and queue labels.
    """
    def ref_binding(name):
        ref = pr.get(name) or {}
        repository = ref.get("repo") or {}
        return (ref.get("ref"), ref.get("sha"), repository.get("full_name"), repository.get("id"))

    labels = pr.get("labels")
    if labels is not None:
        if not isinstance(labels, list) or any(
                not isinstance(label, dict) or not isinstance(label.get("name"), str)
                for label in labels):
            raise claims.ConflictError("invalid PR label inventory")
        labels = tuple(sorted(label["name"] for label in labels))
    user = pr.get("user") or {}
    return (pr.get("number"), pr.get("state"), pr.get("draft"), pr.get("merged"),
            pr.get("merged_at"), pr.get("locked"), user.get("login"), user.get("id"),
            pr.get("title"), pr.get("body"), ref_binding("head"), ref_binding("base"), labels)


class IssueLedger:
    def __init__(self, backend, now, get=github_get, repo=None, base="main"):
        self.backend, self.now, self.get = backend, now, get
        self.repo = repo or os.environ.get("GITHUB_REPOSITORY", "")
        self.base = base

    def status(self, issue):
        data = self.backend.read()
        row = copy.deepcopy(data.get("issues", {}).get(str(issue)))
        result = {"claim": row, "leaseUsable": bool(row and live(row, self.now())),
                  "pullRequestDirectives": directives(issue)}
        if row and row.get("state") == "SUBMITTED":
            info = self.get(f"issues/{issue}")
            pr = self.get(f"pulls/{row['pullRequest']}")
            resolution = row.get("resolution", "COMPLETE")
            issue_state = info.get("state")
            if pr.get("merged_at"):
                if issue_state == "closed":
                    closure = "ISSUE_CLOSED"
                elif resolution == "PARTIAL":
                    closure = "PARTIAL_MERGED_ISSUE_OPEN"
                else:
                    closure = "COMPLETE_MERGED_ISSUE_OPEN"
            elif pr.get("state") == "open":
                closure = "AWAITING_MERGE"
            else:
                closure = "PR_CLOSED_UNMERGED"
            result.update(github={"issueState": issue_state, "pullRequestState": pr.get("state"),
                                  "mergedAt": pr.get("merged_at"), "headSha": (pr.get("head") or {}).get("sha"),
                                  "resolution": resolution, "closureStatus": closure})
        return result

    def open_issue(self, issue):
        info = self.get(f"issues/{issue}")
        if info.get("state") != "open" or "pull_request" in info:
            raise claims.ConflictError("not an open GitHub issue")

    def prior_pr(self, row):
        # Check the precise branch even if an agent crashed before submission.
        owner = self.repo.split("/")[0]
        prs = self.get("pulls", {"state": "open", "head": f"{owner}:{row['branch']}",
                                 "per_page": 100})
        if prs:
            raise claims.ConflictError("existing open fix PR; resume it or close it before reclaiming")
        if row.get("pullRequest"):
            pr = self.get(f"pulls/{row['pullRequest']}")
            if pr.get("state") == "open":
                raise claims.ConflictError("existing fix PR is open")
            # A deliberately partial merged fix leaves work on the issue.
            # open_issue() has already confirmed it is still open on claim.
            # Never silently reallocate a complete or legacy merged fix.
            if pr.get("merged_at") and row.get("resolution", "COMPLETE") != "PARTIAL":
                raise claims.ConflictError("complete fix PR is merged; investigate issue closure separately")

    def check_claimable(self, issue, row, now):
        self.open_issue(issue)
        if row and live(row, now):
            raise claims.ConflictError("issue already has a live exclusive claim")
        if row:
            self.prior_pr(row)

    def verify_partial_commits(self, pull_request):
        # A GitHub closing keyword in a commit message can close the issue
        # even when the PR description says Refs. Fail closed if the bounded
        # PR commit inventory cannot be established (GitHub caps it at 250).
        total = 0
        for page in range(1, 4):
            commits = self.get(f"pulls/{pull_request}/commits", {"per_page": 100, "page": page})
            if not isinstance(commits, list) or not commits and page == 1:
                raise claims.ConflictError("partial PR commit inventory unavailable")
            total += len(commits)
            for entry in commits:
                message = (entry.get("commit") or {}).get("message")
                if not isinstance(message, str):
                    raise claims.ConflictError("partial PR commit message unavailable")
                if CLOSING.search(message) or CLOSING_URL.search(message):
                    raise claims.ConflictError("partial PR commit contains a GitHub closing keyword")
            if total >= 250:
                raise claims.ConflictError("partial PR commit inventory exceeds verified limit")
            if len(commits) < 100:
                return
        raise claims.ConflictError("partial PR commit inventory unavailable")

    def transition(self, operation, issue, session, rid, digest, *, fence=None, ttl=3600,
                   pull_request=None, head_sha=None, resolution="COMPLETE", previous_head_sha=None,
                   exclude_issues=()):
        answer = None
        requested_issue = issue

        def apply(data):
            nonlocal answer
            receipts = data.setdefault("issueReceipts", {})
            previous = receipts.get(rid)
            if previous:
                if previous["digest"] != digest:
                    raise claims.ConflictError("issue request ID reused with different content")
                answer = copy.deepcopy(previous["result"])
                issue = answer["claim"]["issue"]
                current = data.get("issues", {}).get(str(issue))
                answer["leaseUsable"] = bool(current and answer["claim"]["fence"] == current["fence"]
                                              and current["session"] == session and live(current, self.now()))
                answer["replayed"] = True
                answer.setdefault("pullRequestDirectives", directives(issue))
                return False, None

            rows = data.setdefault("issues", {})
            now = self.now()
            issue = requested_issue
            if operation == "claim" and issue is None:
                from . import issueallocation
                issue = issueallocation.select(self, data, now, session, exclude_issues)
            key = str(issue)
            row = rows.get(key)
            if operation == "claim":
                # Automatic selection already ran the same checks inside
                # this transaction; a rejected CAS reruns the whole selection.
                if requested_issue is not None:
                    self.check_claimable(issue, row, now)
                now = self.now()
                generation = 1 if row is None else row["fence"] + 1
                row = {"issue": issue, "session": session, "fence": generation,
                       "state": "CLAIMED", "branch": f"legal-factory/fix/issue-{issue}-{generation}",
                       "claimedAt": claims._stamp(now),
                       "expiresAt": claims._stamp(now + datetime.timedelta(seconds=ttl))}
                rows[key] = row
            else:
                if not row or row["session"] != session or row["fence"] != fence:
                    raise claims.ConflictError("no issue claim at this session/fence")
                # A submitted open PR reserves the issue independently of the
                # lease TTL. Only its original fenced owner may explicitly
                # replace the registered head; it is not a new general lease.
                correction = operation == "submit" and row["state"] == "SUBMITTED"
                if correction:
                    if (previous_head_sha is None or previous_head_sha != row.get("headSha")
                            or head_sha == previous_head_sha
                            or pull_request != row.get("pullRequest")
                            or resolution != row.get("resolution", "COMPLETE")):
                        raise claims.ConflictError("correction requires the same PR, resolution and previous registered head")
                    if not any(entry.get("result", {}).get("claim") == row for entry in receipts.values()):
                        raise claims.ConflictError("current submission receipt missing")
                elif not live(row, now) or previous_head_sha is not None:
                    raise claims.ConflictError("no live issue claim at this session/fence or unexpected previous head")
                if operation == "renew":
                    self.open_issue(issue)
                    row["expiresAt"] = claims._stamp(now + datetime.timedelta(seconds=ttl))
                elif operation == "release":
                    self.prior_pr(row)
                    row["state"] = "RELEASED"
                elif operation == "submit":
                    self.open_issue(issue)
                    pr = self.get(f"pulls/{pull_request}")
                    if (pr.get("state") != "open" or pr.get("head", {}).get("ref") != row["branch"]
                            or (pr.get("head", {}).get("repo") or {}).get("full_name", "").lower() != self.repo.lower()
                            or pr.get("base", {}).get("ref") != self.base
                            or (pr.get("base", {}).get("repo") or {}).get("full_name", "").lower() != self.repo.lower()
                            or pr.get("head", {}).get("sha") != head_sha):
                        raise claims.ConflictError("PR must be open on the claimed branch and expected head/base")
                    validate_resolution(pr, issue, resolution, self.repo)
                    if correction:
                        # Bind the replacement to a forward-only Git history
                        # anchored at the exact previously accepted head.
                        comparison = self.get(f"compare/{previous_head_sha}...{head_sha}", {"per_page": 1})
                        if (comparison.get("status") != "ahead" or comparison.get("behind_by") != 0
                                or (comparison.get("merge_base_commit") or {}).get("sha") != previous_head_sha):
                            raise claims.ConflictError("corrected PR head must descend from the registered head")
                    if resolution == "PARTIAL":
                        self.verify_partial_commits(pull_request)
                    if correction or resolution == "PARTIAL":
                        # Confirm the head and body did not change during the inventory/ancestry read.
                        latest = self.get(f"pulls/{pull_request}")
                        if submission_binding(latest) != submission_binding(pr):
                            raise claims.ConflictError("PR binding changed during submission; retry with current head")
                    if correction:
                        row["previousHeadSha"] = previous_head_sha
                    row.update(state="SUBMITTED", pullRequest=pull_request, headSha=head_sha,
                               resolution=resolution, closureDirective=directives(issue)[resolution],
                               submittedAt=claims._stamp(now))
                else:
                    raise ValueError("unknown issue transition")
            data["revision"] += 1
            answer = {"claim": copy.deepcopy(row), "leaseUsable": live(row, now), "replayed": False,
                      "pullRequestDirectives": directives(issue)}
            receipts[rid] = {"digest": digest, "result": copy.deepcopy(answer)}
            return True, None

        for attempt in range(6):
            try:
                self.backend.transaction(apply, f"issue {issue}: {operation}")
                return answer
            except claims.PushRejected:
                if attempt == 5:
                    raise

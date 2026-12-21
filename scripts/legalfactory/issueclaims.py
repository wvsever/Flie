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


def github_get(path, query=None):
    repo = os.environ.get("GITHUB_REPOSITORY", "")
    token = os.environ.get("GH_TOKEN")
    if not token or not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo):
        raise claims.LedgerError("GitHub issue reader is not configured")
    url = f"https://api.github.com/repos/{repo}/{path}"
    if query:
        url += "?" + urllib.parse.urlencode(query)
    req = urllib.request.Request(url, headers={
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
        raise claims.LedgerError("GitHub issue read failed; retry original request") from None


def live(row, now):
    return row["state"] == "CLAIMED" and claims._parse(row["expiresAt"]) > now


class IssueLedger:
    def __init__(self, backend, now, get=github_get, repo=None, base="main"):
        self.backend, self.now, self.get = backend, now, get
        self.repo = repo or os.environ.get("GITHUB_REPOSITORY", "")
        self.base = base

    def status(self, issue):
        data = self.backend.read()
        row = copy.deepcopy(data.get("issues", {}).get(str(issue)))
        return {"claim": row, "leaseUsable": bool(row and live(row, self.now()))}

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
            if pr.get("state") == "open" or pr.get("merged_at"):
                raise claims.ConflictError("existing fix PR is open or merged")

    def transition(self, operation, issue, session, rid, digest, *, fence=None, ttl=3600,
                   pull_request=None, head_sha=None):
        answer = None

        def apply(data):
            nonlocal answer
            receipts = data.setdefault("issueReceipts", {})
            previous = receipts.get(rid)
            if previous:
                if previous["digest"] != digest:
                    raise claims.ConflictError("issue request ID reused with different content")
                answer = copy.deepcopy(previous["result"])
                current = data.get("issues", {}).get(str(issue))
                answer["leaseUsable"] = bool(current and answer["claim"]["fence"] == current["fence"]
                                              and current["session"] == session and live(current, self.now()))
                answer["replayed"] = True
                return False, None

            rows = data.setdefault("issues", {})
            key = str(issue)
            row = rows.get(key)
            now = self.now()
            if operation == "claim":
                self.open_issue(issue)
                if row and live(row, now):
                    raise claims.ConflictError("issue already has a live exclusive claim")
                if row:
                    self.prior_pr(row)
                generation = 1 if row is None else row["fence"] + 1
                row = {"issue": issue, "session": session, "fence": generation,
                       "state": "CLAIMED", "branch": f"legal-factory/fix/issue-{issue}-{generation}",
                       "claimedAt": claims._stamp(now),
                       "expiresAt": claims._stamp(now + datetime.timedelta(seconds=ttl))}
                rows[key] = row
            else:
                if not row or row["session"] != session or row["fence"] != fence or not live(row, now):
                    raise claims.ConflictError("no live issue claim at this session/fence")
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
                            or pr.get("head", {}).get("sha") != head_sha
                            or not re.search(rf"(?im)^\s*(?:fixes|closes|resolves)\s+#{issue}\s*$", pr.get("body") or "")):
                        raise claims.ConflictError("PR must be open, on the claimed branch and expected head/base, with Fixes #issue")
                    row.update(state="SUBMITTED", pullRequest=pull_request, headSha=head_sha,
                               submittedAt=claims._stamp(now))
                else:
                    raise ValueError("unknown issue transition")
            data["revision"] += 1
            answer = {"claim": copy.deepcopy(row), "leaseUsable": live(row, now), "replayed": False}
            receipts[rid] = {"digest": digest, "result": copy.deepcopy(answer)}
            return True, None

        for attempt in range(6):
            try:
                self.backend.transaction(apply, f"issue {issue}: {operation}")
                return answer
            except claims.PushRejected:
                if attempt == 5:
                    raise

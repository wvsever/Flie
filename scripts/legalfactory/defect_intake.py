"""Bounded GitHub defect intake. Reports are operational observations, not legal findings."""
import hashlib
import json
import re
import urllib.error
import urllib.parse
import urllib.request

MAX_PAGES = 20
PAGE_SIZE = 100
REPOSITORY = "wvsever/Flie"
MARKER = re.compile(r"<!-- flie-factory-defect:v1:([a-f0-9]{64}) -->")
OBSERVATION = "flie-factory-observation:v1:"
STOP = {"legal", "factory", "bug", "issue", "the", "a", "an", "in", "on", "of", "to", "and", "for"}


class IntakeError(Exception):
    """Fixed diagnostic only; never expose tokens or upstream response bodies."""


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class GitHub:
    def __init__(self, repository, token):
        if repository != REPOSITORY or not token:
            raise IntakeError("ISSUE_TRANSPORT_UNAVAILABLE")
        self.base = "https://api.github.com/repos/" + REPOSITORY
        self.opener = urllib.request.build_opener(NoRedirect())
        self.headers = {"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json",
                        "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json",
                        "User-Agent": "Flie-Legal-Factory"}

    def call(self, path, payload=None):
        # Paths are constructed exclusively by trusted code. No user URL, redirect or shell.
        request = urllib.request.Request(self.base + path, headers=self.headers,
                                         data=None if payload is None else json.dumps(payload).encode())
        try:
            with self.opener.open(request, timeout=10) as response:
                raw = response.read(12 * 1024 * 1024 + 1)
                if len(raw) > 12 * 1024 * 1024:
                    raise IntakeError("ISSUE_RESPONSE_TOO_LARGE")
                return json.loads(raw)
        except (urllib.error.URLError, TimeoutError, OSError, ValueError):
            # A POST may already have succeeded. Never retry a write here.
            raise IntakeError("ISSUE_WRITE_OUTCOME_UNKNOWN" if payload is not None
                              else "ISSUE_INVENTORY_UNAVAILABLE") from None

    def pages(self, path, query):
        for page in range(1, MAX_PAGES + 1):
            values = self.call(path + "?" + urllib.parse.urlencode(
                dict(query, per_page=PAGE_SIZE, page=page)))
            if not isinstance(values, list):
                raise IntakeError("ISSUE_INVENTORY_UNAVAILABLE")
            yield from values
            if len(values) < PAGE_SIZE:
                return
        raise IntakeError("ISSUE_INVENTORY_LIMIT")


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def fingerprint(component, defect_key):
    return digest(component + "\n" + defect_key)


def words(value):
    return set(re.findall(r"[a-z0-9]+", value.lower())) - STOP


def related(title, defect_key, candidate):
    wanted, actual = words(title), words(candidate)
    key = words(defect_key)
    return (len(wanted & actual) >= 2 and len(wanted & actual) / len(wanted | actual) >= .6
            or len(key) >= 2 and key <= actual)


def issue_summary(row):
    number = row.get("number")
    if type(number) is not int or number < 1:
        raise IntakeError("ISSUE_INVENTORY_UNAVAILABLE")
    return {"number": number, "title": str(row.get("title", ""))[:180],
            "state": row.get("state"), "url": f"https://github.com/{REPOSITORY}/issues/{number}"}


def safe_text(value):
    # Disable mentions, links, Markdown/HTML and multiline structure. This is
    # not secret detection: the caller must supply redacted synthetic diagnostics.
    return (" ".join(value.split()).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            .replace("@", "@\u200b").replace("[", "&#91;").replace("]", "&#93;")
            .replace("`", "&#96;").replace("!", "&#33;").replace("*", "&#42;")
            .replace("_", "&#95;").replace("~", "&#126;"))


def observation_text(p, evidence, marker):
    lines = ["<!-- " + OBSERVATION + marker + " -->",
             "**Reported operational observation (not independently verified)**",
             "", "Affected component: " + safe_text(p["component"]),
             "Expected: " + safe_text(p["expected"]),
             "Actual: " + safe_text(p["actual"]),
             "Reproduction: " + safe_text(p["reproduction"]),
             "Impact: " + safe_text(p["impact"]), "", "Factory evidence:"]
    for row in evidence:
        link = row["requestId"]
        if row.get("requestCommit"):
            link = f"[{link}](https://github.com/{REPOSITORY}/blob/{row['requestCommit']}/factory-requests/{row['requestId']}.json)"
        line = "- " + link + " — " + row["operation"] + " — " + row["status"]
        if row["status"] != "RESPONSE_NOT_OBSERVED":
            line += f" — [response](https://github.com/{REPOSITORY}/blob/legal-factory/responses/responses/{row['requestId']}.json)"
        if row.get("executorCommit"):
            line += " — executor " + row["executorCommit"]
        if row.get("runId"):
            line += f" — [Actions run](https://github.com/{REPOSITORY}/actions/runs/{row['runId']})"
        lines.append(line)
    return "\n".join(lines)


def intake(api, p, evidence):
    """One serialized writer; exact fingerprints and evidence observations are idempotent.

    A bounded direct inventory (not the eventually indexed search API) is required
    before every mutation. Possible semantic matches require an explicit choice.
    """
    key = fingerprint(p["component"], p["defectKey"])
    # A previously unanswered request may later obtain a response; that is
    # new evidence, unlike replaying the same report on a later branch tip.
    identities = sorted((row["requestId"], row["status"], row.get("executorCommit") or "") for row in evidence)
    observation = digest(key + "\n" + json.dumps(identities, separators=(",", ":")))
    marker = "<!-- " + OBSERVATION + observation + " -->"
    exact, possible = [], []
    for row in api.pages("/issues", {"state": "all", "sort": "created", "direction": "desc"}):
        if "pull_request" in row:
            continue
        body = row.get("body") or ""
        if key in MARKER.findall(body):
            exact.append(row)
        elif related(p["title"], p["defectKey"], str(row.get("title", ""))):
            possible.append(row)
    summaries = [issue_summary(row) for row in exact + possible]
    result = {"fingerprint": key, "exactMatches": [issue_summary(row) for row in exact],
              "possibleMatches": [issue_summary(row) for row in possible[:20]],
              "possibleMatchCount": len(possible), "legalApproval": False}
    if p.get("action", "REPORT") == "FIND":
        return dict(result, outcome="FOUND" if summaries else "NO_MATCH")
    if len(exact) > 1:
        return dict(result, outcome="MULTIPLE_EXACT_MATCHES")
    selected = p.get("existingIssueNumber")
    if exact:
        row = exact[0]
        if selected is not None and selected != row["number"]:
            return dict(result, outcome="EXACT_MATCH_REQUIRED")
    elif selected is not None:
        row = next((candidate for candidate in possible if candidate["number"] == selected), None)
        if row is None:
            return dict(result, outcome="MATCH_NOT_AVAILABLE")
    elif possible and set(p.get("distinctFrom", [])) != {row["number"] for row in possible}:
        return dict(result, outcome="POSSIBLE_DUPLICATE")
    else:
        row = None
    if row is not None:
        issue = issue_summary(row)
        if marker in (row.get("body") or ""):
            return dict(result, outcome="ALREADY_REPORTED", issue=issue)
        # Closed issues are not silently reopened. A new observation can still
        # document a regression for maintainer triage.
        for comment in api.pages(f"/issues/{issue['number']}/comments", {}):
            if marker in (comment.get("body") or ""):
                return dict(result, outcome="ALREADY_REPORTED", issue=issue)
        api.call(f"/issues/{issue['number']}/comments", {"body": observation_text(p, evidence, observation)})
        return dict(result, outcome="EVIDENCE_ADDED", issue=issue)
    created = api.call("/issues", {"title": "[Legal Factory] " + safe_text(p["title"]),
                                  "body": "<!-- flie-factory-defect:v1:" + key + " -->\n"
                                          + observation_text(p, evidence, observation),
                                  "labels": ["bug"]})
    return dict(result, outcome="CREATED", issue=issue_summary(created))

"""Bounded GitHub defect intake. Reports are operational observations, not legal findings."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import html
import json
import re
import urllib.error
import urllib.parse
import urllib.request

MAX_PAGES = 20
PAGE_SIZE = 100
MAX_ALIAS_THREADS = 100
MAX_ALIAS_COMMENTS = 5000
ALIAS_READ_WORKERS = 6
REPOSITORY = "wvsever/Flie"
MARKER = re.compile(r"<!-- flie-factory-defect:v1:([a-f0-9]{64}) -->")
ALIAS = re.compile(r"<!-- flie-factory-defect-alias:v1:([a-f0-9]{64}) -->")
OBSERVATION = "flie-factory-observation:v1:"
STOP = {"legal", "factory", "bug", "issue", "the", "a", "an", "in", "on", "of", "to", "and", "for"}


class IntakeError(Exception):
    """Fixed diagnostic only; never expose tokens or upstream response bodies."""

    def __init__(self, code, *, http_status=None):
        super().__init__(code)
        self.http_status = http_status if type(http_status) is int and 100 <= http_status <= 599 else None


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
        except urllib.error.HTTPError as error:
            # Keep the fixed diagnostic contract; HTTP status is safe metadata.
            # A POST error is still reconciled, never blindly retried.
            raise IntakeError("ISSUE_WRITE_OUTCOME_UNKNOWN" if payload is not None
                              else "ISSUE_INVENTORY_UNAVAILABLE", http_status=error.code) from None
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


# Deliberately small vocabulary of equivalent technical terms. Matching
# produces triage candidates only, never automatic semantic equivalence.
NORMALIZE = {
    "admit": "admission", "admitted": "admission", "admitting": "admission",
    "decree": "instrument", "decrees": "instrument", "instruments": "instrument",
    "copies": "version", "copy": "version", "versions": "version",
    "archived": "archive", "archives": "archive",
    "distinct": "different", "unrelated": "different", "separate": "different",
    "groups": "group", "grouped": "group", "grouping": "group",
    "submissions": "submission", "prs": "pr", "requests": "request",
    "lane": "worker", "job": "worker", "dedicated": "independent",
    "passages": "passage", "locators": "locator", "articles": "article",
    "inherits": "inherit", "inherited": "inherit", "inheriting": "inherit",
}
COMMON = STOP | {"as", "is", "are", "does", "not", "cannot", "one", "from",
                 "with", "by", "be", "its", "this", "that", "incorrectly"}


def words(value):
    return {NORMALIZE.get(w, w) for w in re.findall(r"[a-z0-9]+", html.unescape(value).lower())
            if w not in COMMON and not w.isdigit()}


def similarity(a, b):
    common = len(a & b)
    if not a or not b:
        return 0.0, 0.0, common
    return common / len(a | b), common / min(len(a), len(b)), common


def field(body, name):
    match = re.search(r"^" + re.escape(name) + r": (.+)$", body, re.MULTILINE)
    return html.unescape(match[1]) if match else ""


def related(p, row):
    body = row.get("body") or ""
    wanted = words(p["title"])
    actual = words(str(row.get("title", "")))
    key = words(p["defectKey"])
    jaccard, containment, shared = similarity(wanted, actual)
    if shared >= 2 and jaccard >= .6 or len(key) >= 2 and key <= actual:
        return True
    # Similar titles with different wording or a short title embedded in a
    # longer one. Require more anchors for cross-component matches.
    if shared >= 4 and jaccard >= .40 and containment >= .65:
        return True
    if not MARKER.search(body) or field(body, "Affected component") != p["component"]:
        return False
    if shared >= 3 and jaccard >= .35 and containment >= .60:
        return True
    # Distinct symptoms from the same implementation can name different
    # instances. Only propose a match if BOTH expected and actual overlap.
    expected = similarity(words(p["expected"]), words(field(body, "Expected")))
    observed = similarity(words(p["actual"]), words(field(body, "Actual")))
    return (expected[2] >= 4 and expected[0] >= .30 and expected[1] >= .50
            and observed[2] >= 5 and observed[0] >= .25 and observed[1] >= .45)


def alias_inventory(api, rows):
    """Read comment markers for renamed/legacy issues when no primary match exists.

    A human/agent explicitly selecting a possible duplicate records an alias
    in the same append-only comment as evidence. Scan commented issues, not
    PRs; a missing/oversized inventory blocks a new write. The bounded parallel
    reads keep this path separate from automatic mutation.
    """
    targets = []
    total = 0
    for row in rows:
        number = issue_summary(row)["number"]
        count = row.get("comments")
        if count is not None and (type(count) is not int or count < 0):
            raise IntakeError("ISSUE_INVENTORY_UNAVAILABLE")
        if count == 0:
            continue
        total += count or 0
        targets.append(number)
    if len(targets) > MAX_ALIAS_THREADS or total > MAX_ALIAS_COMMENTS:
        raise IntakeError("ISSUE_ALIAS_INVENTORY_LIMIT")

    def read(number):
        comments = list(api.pages(f"/issues/{number}/comments", {}))
        return number, comments

    with ThreadPoolExecutor(max_workers=ALIAS_READ_WORKERS) as pool:
        result = dict(pool.map(read, targets))
    if sum(map(len, result.values())) > MAX_ALIAS_COMMENTS:
        raise IntakeError("ISSUE_ALIAS_INVENTORY_LIMIT")
    return result


def trusted_alias(comment, key):
    # A public commenter cannot make an arbitrary issue authoritative merely
    # by copying the marker. GitHub supplies the immutable author identity.
    user = comment.get("user") or {}
    return (user.get("id") == 41898282 and user.get("login") == "github-actions[bot]"
            and key in ALIAS.findall(comment.get("body") or ""))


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
    rows = [row for row in api.pages("/issues", {"state": "all", "sort": "created", "direction": "desc"})
            if "pull_request" not in row]
    numbers = [issue_summary(row)["number"] for row in rows]
    if len(set(numbers)) != len(numbers):
        raise IntakeError("ISSUE_INVENTORY_UNAVAILABLE")
    exact = [row for row in rows if key in MARKER.findall(row.get("body") or "")]
    comments_by_number = {}
    if not exact:
        comments_by_number = alias_inventory(api, rows)
        exact = [row for row in rows if any(
            trusted_alias(comment, key)
            for comment in comments_by_number.get(row["number"], []))]
    exact_numbers = {row["number"] for row in exact}
    possible = [row for row in rows if row["number"] not in exact_numbers and related(p, row)]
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
        # Only an explicit selection of a candidate can establish a new
        # alias. Persist it atomically with the observation in a comment;
        # never rewrite an issue body or automatically close/reopen an issue.
        record_alias = not exact and selected is not None
        comments = comments_by_number.get(issue["number"])
        if comments is None:
            comments = list(api.pages(f"/issues/{issue['number']}/comments", {}))
        observed = marker in (row.get("body") or "") or any(
            marker in (comment.get("body") or "") for comment in comments)
        if observed and not record_alias:
            return dict(result, outcome="ALREADY_REPORTED", issue=issue)
        content = observation_text(p, evidence, observation) if not observed else (
            "**Explicit duplicate association recorded; existing observation retained.**")
        if record_alias:
            content = "<!-- flie-factory-defect-alias:v1:" + key + " -->\n" + content
        api.call(f"/issues/{issue['number']}/comments", {"body": content})
        return dict(result, outcome="EVIDENCE_ADDED", issue=issue, aliasRecorded=record_alias)
    created = api.call("/issues", {"title": "[Legal Factory] " + safe_text(p["title"]),
                                  "body": "<!-- flie-factory-defect:v1:" + key + " -->\n"
                                          + observation_text(p, evidence, observation),
                                  "labels": ["bug"]})
    return dict(result, outcome="CREATED", issue=issue_summary(created))

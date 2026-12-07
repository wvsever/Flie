"""Download the dated legal-source acquisition batch into a review-only directory.

This does not update the verified source register, run downloaded code or bypass access
controls. Public documents are collected as candidates; reviewers check reuse terms,
identity, completeness, dates and personal data before adding them to legal-sources.
"""
import concurrent.futures
import hashlib
import json
import pathlib
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "docs/legal-acquisition-2026-12-07.json"
LIMIT = 16 * 1024 * 1024
# Conservative screening of HTML for common embedded credentials. Never print their values.
SECRET = re.compile(
    rb"AIza[0-9A-Za-z_-]{35}|(?:AKIA|ASIA)[0-9A-Z]{16}|"
    rb"(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})|"
    rb"xox[abposr]-[0-9A-Za-z-]{10,}|sk-(?:ant-)?[A-Za-z0-9_-]{32,}|"
    rb"(?:sk|rk)_live_[A-Za-z0-9]{20,}|"
    rb"-----BEGIN (?:[A-Z]+ )?PRIVATE KEY|"
    rb"eyJ[A-Za-z0-9_-]{10,}\\.eyJ[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}|"
    rb"(?:api[_-]?key|api[_-]?token|secret|password|passwd|client[_-]?secret|auth[_-]?token)"
    rb"""["']?\\s*[:=]\\s*["'][^"'\\s<>{}$]{12,}["']""",
    re.IGNORECASE,
)
BLOCK_PAGE = re.compile(
    r"access denied|request blocked|verify (?:that )?you are human|"
    r"just a moment|enable javascript and cookies to continue|captcha challenge|"
    r"javascript is disabled|verify that you.re not a robot|verify you.re not a robot",
    re.IGNORECASE,
)


class Redirects(urllib.request.HTTPRedirectHandler):
    def __init__(self, hosts):
        self.hosts = hosts

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        parsed = urllib.parse.urlsplit(newurl)
        if parsed.scheme != "https" or parsed.hostname not in self.hosts:
            raise ValueError("redirect outside the approved publisher hosts")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def acquire(source, output, hosts):
    result = dict(source)
    result["retrievedAt"] = datetime.now(timezone.utc).isoformat()
    if source["mode"] != "fetch":
        return dict(result, outcome="MANUAL_REVIEW")
    try:
        req = urllib.request.Request(
            source["url"],
            headers={"User-Agent": "Flie-legal-source-acquisition/1.0", "Accept": "text/html,application/pdf,application/xhtml+xml"},
        )
        with urllib.request.build_opener(Redirects(hosts)).open(req, timeout=25) as response:
            data = response.read(LIMIT + 1)
            final_url = response.geturl()
            content_type = response.headers.get_content_type()
            result.update(finalUrl=final_url, contentType=content_type, httpStatus=response.status)
        if len(data) > LIMIT:
            return dict(result, outcome="MANUAL_REVIEW", reason="size limit")
        if len(data) < 400:
            return dict(result, outcome="REJECTED", reason="response too short")
        if data.startswith(b"%PDF-") and content_type in ("application/pdf", "application/octet-stream"):
            ext = "pdf"
        elif content_type in ("text/html", "application/xhtml+xml"):
            ext = "html"
            head = data[:25000].decode("utf-8", errors="replace")
            title = re.search(r"<title[^>]*>(.*?)</title>", head, flags=re.I | re.S)
            if (title and BLOCK_PAGE.search(title.group(1))) or (\n                len(data) < 12000 and BLOCK_PAGE.search(head)\n            ):
                return dict(result, outcome="REJECTED", reason="access challenge or error page")
            if re.search(rb"cf-chl-|challenge-platform|<title>\\s*(403|404|503)", data, re.I):
                return dict(result, outcome="REJECTED", reason="access challenge or error page")
            if SECRET.search(data):
                return dict(result, outcome="MANUAL_REVIEW", reason="possible embedded credential; raw page not retained")
        else:
            return dict(result, outcome="REJECTED", reason="unexpected media type")
        path = output / (source["id"] + "." + ext)
        path.write_bytes(data)
        return dict(result, outcome="DOWNLOADED_UNREVIEWED", file=path.name,
                    bytes=len(data), sha256=hashlib.sha256(data).hexdigest())
    except urllib.error.HTTPError as error:
        return dict(result, outcome="NOT_DOWNLOADED", reason="HTTP error", httpStatus=error.code)
    except (OSError, ValueError, urllib.error.URLError) as error:
        return dict(result, outcome="NOT_DOWNLOADED", reason=type(error).__name__)


def main():
    output = pathlib.Path(sys.argv[1])
    output.mkdir(parents=True, exist_ok=True)
    manifest = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else MANIFEST
    sources = json.loads(manifest.read_text(encoding="utf-8"))["sources"]
    ids = [source["id"] for source in sources]
    if len(set(ids)) != len(ids) or not all(re.fullmatch(r"[a-z0-9-]+", id_) for id_ in ids):
        raise ValueError("invalid or duplicate candidate ID")
    hosts = {urllib.parse.urlsplit(source["url"]).hostname for source in sources if source["mode"] == "fetch"}
    if any(urllib.parse.urlsplit(source["url"]).scheme != "https" for source in sources):
        raise ValueError("only HTTPS sources are allowed")
    # Allow www/non-www redirects for listed publishers, but no unrelated hosts.
    hosts |= {h.removeprefix("www.") for h in hosts} | {"www." + h for h in hosts if not h.startswith("www.")}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(lambda s: acquire(s, output, hosts), sources))
    for result in results:
        print(result["id"], result["outcome"], result.get("reason", ""))
    counts = {outcome: sum(r["outcome"] == outcome for r in results)
              for outcome in sorted({r["outcome"] for r in results})}
    report = {"status": "UNREVIEWED_CANDIDATES_ONLY", "counts": counts, "results": results}
    (output / "acquisition-report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(counts))


if __name__ == "__main__":
    main()

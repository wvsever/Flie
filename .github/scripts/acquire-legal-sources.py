"""Download the dated legal-source acquisition batch into a review-only directory.

This does not update the verified source register, run downloaded code or bypass access
controls. Public documents are collected as candidates; reviewers check reuse terms,
identity, completeness, dates and personal data before adding them to legal-sources.
"""
import concurrent.futures
import hashlib
import http.client
import json
import pathlib
import re
import subprocess
import sys
import threading
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import legal_source_recopy

ROOT = pathlib.Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "docs/legal-acquisition-2026-12-07.json"
LIMIT = 16 * 1024 * 1024
BELGIAN_HOSTS = {'www.ejustice.just.fgov.be', 'ejustice.just.fgov.be'}
BELGIAN_LOCK = threading.Lock()


def publisher_url(url):
    """Use Belgium's documented ELI original-text route, not a translated suffix."""
    parsed = urllib.parse.urlsplit(url)
    if (parsed.hostname in BELGIAN_HOSTS and re.fullmatch(
            r'/eli/[^/]+/\d{4}/\d{2}/\d{2}/\d{10}/staatsblad/?', parsed.path)):
        parsed = parsed._replace(path=parsed.path.rstrip('/').removesuffix('/staatsblad') + '/moniteur')
    return urllib.parse.urlunsplit(parsed)


def acquire(source, output, hosts):
    original = urllib.parse.urlsplit(source['url'])
    if original.hostname in BELGIAN_HOSTS:
        # Avoid concurrent requests against the fragile federal publisher.
        with BELGIAN_LOCK:
            return acquire_manifestation(source, output, hosts)
    return acquire_manifestation(source, output, hosts)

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

# The federal publisher answers HTTP 200 with a human check or a "no result" help page.
BELGIAN_CHALLENGE = re.compile(rb'/TSPD/|window\["bobcmn"\]|your support id is', re.IGNORECASE)


def belgian_number(url):
    """The document number (NUMAC) that a federal publisher address asks for, if it names one."""
    parsed = urllib.parse.urlsplit(url)
    eli = re.match(r"/eli/[^/]+/\d{4}/\d{2}/\d{2}/(\w{10})(?:/|$)", parsed.path)
    if eli:
        return eli[1]
    query = urllib.parse.parse_qs(parsed.query)
    return next((query[name][0] for name in ("numac", "numac_search") if name in query), None)


def belgian_page_problem(url, data):
    """Why a federal page is not the requested text, or None.

    Every Justel and Gazette page prints its own document number, so a page whose
    visible text lacks it is something else, whatever its HTTP status or length.
    """
    challenge = BELGIAN_CHALLENGE.search(data)
    number = belgian_number(url)
    if number:
        text = re.sub(rb"(?is)<(script|style)\b.*?</\1\s*>", b" ", data)
        text = re.sub(rb"https?://\S+", b" ", re.sub(rb"<[^>]+>", b" ", text))
        if number.encode() in text:
            return None
        if not challenge:
            return "publisher page does not show the requested document number"
    return "access challenge or error page" if challenge else None


class Redirects(urllib.request.HTTPRedirectHandler):
    def __init__(self, hosts):
        self.hosts = hosts

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        parsed = urllib.parse.urlsplit(newurl)
        origin = urllib.parse.urlsplit(req.full_url)
        # Cellar advertises legacy HTTP manifestation URLs in its 303 Location.
        # Upgrade only the same official publisher's resource endpoint; never
        # send a request over HTTP or widen the allowlist for other publishers.
        if (origin.scheme == "https" and origin.hostname == "publications.europa.eu"
                and origin.path.startswith("/resource/")
                and parsed.scheme == "http" and parsed.netloc == "publications.europa.eu"
                and parsed.path.startswith("/resource/cellar/")):
            parsed = parsed._replace(scheme="https")
            newurl = urllib.parse.urlunsplit(parsed)
        if (parsed.scheme != "https" or parsed.hostname not in self.hosts
                or parsed.username is not None or parsed.password is not None
                or parsed.port not in (None, 443)):
            raise ValueError("redirect outside the approved publisher hosts")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def acquire_manifestation(source, output, hosts, cellar_pdf=False):
    result = dict(source)
    result["retrievedAt"] = datetime.now(timezone.utc).isoformat()
    if source["mode"] != "fetch":
        return dict(result, outcome="MANUAL_REVIEW")
    try:
        headers = {"User-Agent": "Flie-legal-source-acquisition/1.0", "Accept": "text/html,application/pdf,application/xhtml+xml"}
        request_url = publisher_url(source["url"])
        result["requestUrl"] = request_url
        publisher = urllib.parse.urlsplit(request_url)
        if (publisher.scheme != "https" or publisher.hostname not in hosts or publisher.username is not None
                or publisher.password is not None or publisher.port not in (None, 443)):
            raise ValueError("unapproved publisher URL")
        if publisher.hostname == "publications.europa.eu" and publisher.path.startswith("/resource/celex/"):
            # Official Publications Office REST interface (not the EUR-Lex browser).
            languages = urllib.parse.parse_qs(publisher.query).get("language", ["eng"])
            if len(languages) != 1 or languages[0] not in ("eng", "nld", "fra", "deu"):
                raise ValueError("unsupported or ambiguous Cellar language")
            requested_language = languages[0]
            headers.update({"Accept": "application/pdf" if cellar_pdf else "application/xhtml+xml", "Accept-Language": requested_language,
                            "Accept-Max-Cs-Size": str(LIMIT)})
            result["requestedLanguage"] = requested_language
        # A request may only redirect within its own publisher, not other batch hosts.
        host = publisher.hostname.removeprefix("www.")
        publisher_hosts = {host, "www." + host} & hosts
        req = urllib.request.Request(request_url, headers=headers)
        with urllib.request.build_opener(Redirects(publisher_hosts)).open(req, timeout=25) as response:
            data = response.read(LIMIT + 1)
            declared = response.headers.get("Content-Length") if hasattr(response.headers, "get") else None
            if response.status != 200 or (declared is not None and (not declared.isdecimal() or int(declared) != len(data))):
                return dict(result, outcome="NOT_DOWNLOADED", reason="incomplete HTTP response", httpStatus=response.status)
            final_url = response.geturl()
            content_type = response.headers.get_content_type()
            result.update(finalUrl=final_url, contentType=content_type, httpStatus=response.status)
        if cellar_pdf and not (data.startswith(b"%PDF-") and content_type in ("application/pdf", "application/octet-stream")):
            return dict(result, outcome="REJECTED", reason="requested PDF manifestation not returned")
        if len(data) > LIMIT:
            return dict(result, outcome="MANUAL_REVIEW", reason="size limit")
        if len(data) < 400:
            return dict(result, outcome="REJECTED", reason="response too short")
        if data.startswith(b"%PDF-") and content_type in ("application/pdf", "application/octet-stream"):
            if not data.rstrip().endswith(b"%%EOF"):
                return dict(result, outcome="REJECTED", reason="PDF end marker missing")
            ext = "pdf"
            if result.get("requestedLanguage"):
                # Negotiation is not proof of PDF language; leave it explicit for review.
                result["documentLanguage"] = "UNVERIFIED"
        elif content_type in ("text/html", "application/xhtml+xml"):
            ext = "html"
            if not re.search(rb"</html\s*>\s*$", data, re.I):
                return dict(result, outcome="REJECTED", reason="HTML closing marker missing")
            head = data[:25000].decode("utf-8", errors="replace")
            title = re.search(r"<title[^>]*>(.*?)</title>", head, flags=re.I | re.S)
            if result.get("requestedLanguage"):
                # The Official Journal XHTML carries an explicit two-letter language
                # marker. A successful HTTP status does not establish language identity.
                expected = {"eng": "EN", "nld": "NL", "fra": "FR", "deu": "DE"}[result["requestedLanguage"]]
                marker = re.search(r"""<p\b[^>]*class=["']oj-hd-lg["'][^>]*>\s*([A-Z]{2})\s*</p>""",
                                   head, flags=re.I)
                if marker:
                    actual = marker.group(1).upper()
                    result["documentLanguage"] = actual
                    if actual != expected:
                        return dict(result, outcome="REJECTED", reason="official journal language mismatch")
                elif result["requestedLanguage"] != "eng":
                    return dict(result, outcome="MANUAL_REVIEW", reason="requested language not verified")
            if (title and BLOCK_PAGE.search(title.group(1))) or (
                len(data) < 12000 and BLOCK_PAGE.search(head)
            ):
                return dict(result, outcome="REJECTED", reason="access challenge or error page")
            if re.search(rb"cf-chl-|challenge-platform|<title>\\s*(403|404|503)", data, re.I):
                return dict(result, outcome="REJECTED", reason="access challenge or error page")
            problem = belgian_page_problem(source["url"], data) if publisher.hostname in BELGIAN_HOSTS else None
            if problem:
                return dict(result, outcome="REJECTED", reason=problem)
            if SECRET.search(data):
                return dict(result, outcome="MANUAL_REVIEW", reason="possible embedded credential; raw page not retained")
        else:
            return dict(result, outcome="REJECTED", reason="unexpected media type")
        path = output / (source["id"] + "." + ext)
        path.write_bytes(data)
        # Transport checks do not prove legal identity, version, annex completeness or lawful reuse.
        result["validation"] = {"transport": "SCREENED", "identity": "UNVERIFIED",
                                "version": "UNVERIFIED", "completeness": "UNVERIFIED",
                                "privacyAndReuse": "UNVERIFIED", "legalForce": "UNVERIFIED"}
        return dict(result, outcome="DOWNLOADED_UNREVIEWED", file=path.name,
                    bytes=len(data), sha256=hashlib.sha256(data).hexdigest())
    except urllib.error.HTTPError as error:
        # An absent/unsupported format is not an access denial. Never try another
        # format after 401/403/429, challenge pages, or connection failures.
        if (not cellar_pdf and result.get("requestedLanguage")
                and error.code in (404, 406, 415)):
            error.close()
            fallback = acquire_manifestation(source, output, hosts, cellar_pdf=True)
            fallback["formatFallback"] = {"from": "application/xhtml+xml", "httpStatus": error.code, "to": "application/pdf"}
            return fallback
        return dict(result, outcome="NOT_DOWNLOADED", reason="HTTP error", httpStatus=error.code)
    except ValueError:
        return dict(result, outcome="NOT_DOWNLOADED", reason="invalid URL or publisher redirect rejected")
    except (OSError, urllib.error.URLError, http.client.HTTPException) as error:
        return dict(result, outcome="NOT_DOWNLOADED", reason=type(error).__name__)


def federal_batch_worker(output, hosts):
    """Stop sending requests after repeated federal transport failures.

    A rate limit or access challenge closes the publisher for this batch
    immediately. No alternate route is attempted in response to a denial.
    """
    failures = 0
    closed = False
    lock = threading.Lock()

    def run(source):
        nonlocal failures, closed
        if urllib.parse.urlsplit(source["url"]).hostname not in BELGIAN_HOSTS or source["mode"] != "fetch":
            return acquire(source, output, hosts)
        with lock:
            if closed:
                return dict(source, outcome="PUBLISHER_DEFERRED",
                            reason="federal publisher circuit open; no request made")
            result = acquire(source, output, hosts)
            status = result.get("httpStatus")
            reason = result.get("reason")
            if status in {401, 403, 429} or reason == "access challenge or error page":
                closed = True
            elif (result["outcome"] == "NOT_DOWNLOADED"
                  and (status is None or status >= 500 or status == 408)):
                failures += 1
                closed = failures >= 3
            else:
                failures = 0
            return result
    return run


def add_recopy_comparisons(results, output, registry=None):
    """Compare each fresh copy of a damaged archived page; the archive itself is never touched."""
    copies = [r for r in results if r["outcome"] == "DOWNLOADED_UNREVIEWED" and "recopyOf" in r]
    if not copies:
        return
    if registry is None:
        registry = json.loads(subprocess.check_output(["node", "scripts/legal-sources.ts", "manifest"], cwd=ROOT))
    index = legal_source_recopy.load_index()
    for result in copies:
        result["recopyComparison"] = legal_source_recopy.compare_candidate(
            ROOT, registry, result, (output / result["file"]).read_bytes(), index)
        print(result["id"], "recopy", result["recopyComparison"]["status"])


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
        results = list(pool.map(federal_batch_worker(output, hosts), sources))
    add_recopy_comparisons(results, output)
    for result in results:
        print(result["id"], result["outcome"], result.get("reason", ""))
    counts = {outcome: sum(r["outcome"] == outcome for r in results)
              for outcome in sorted({r["outcome"] for r in results})}
    report = {"status": "UNREVIEWED_CANDIDATES_ONLY", "counts": counts, "results": results}
    (output / "acquisition-report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(counts))


if __name__ == "__main__":
    main()

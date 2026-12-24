"""Import only reviewed artifact bytes, never execute downloaded content."""
import argparse
import datetime as dt
import hashlib
import importlib.util
import tempfile
import urllib.parse
import html
import json
import pathlib
import re
import subprocess
import sys
from html.parser import HTMLParser
from reviewed_legal_registry import expected_extraction, render_registry_entry, reviewed_blank_pages

ROOT = pathlib.Path(__file__).resolve().parents[2]


class MainText(HTMLParser):
    """Plain main-content text with paragraph and table boundaries; no scripts/media."""
    blocked = {"script", "style", "noscript", "svg", "iframe", "form", "nav", "footer"}
    breaks = {"p", "div", "section", "article", "li", "ul", "ol", "br",
              "h1", "h2", "h3", "h4", "h5", "h6", "tr", "table", "dt", "dd"}
    voids = {"area", "base", "br", "col", "embed", "hr", "img", "input",
             "link", "meta", "param", "source", "track", "wbr"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.active = False
        self.done = False
        self.skip = []
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag == "main" and not self.done:
            self.active = True
        if not self.active:
            return
        if self.skip:
            if tag not in self.voids:
                self.skip.append(tag)
            return
        if tag in self.blocked:
            self.skip.append(tag)
            return
        if tag in self.breaks:
            self.parts.append("\n")
        elif tag in {"td", "th"}:
            self.parts.append("\t")

    def handle_endtag(self, tag):
        if not self.active:
            return
        if self.skip:
            if tag in self.skip:
                index = len(self.skip) - 1 - self.skip[::-1].index(tag)
                del self.skip[index:]
            return
        if tag == "main":
            self.active = False
            self.done = True
        elif tag in self.breaks:
            self.parts.append("\n")

    def handle_data(self, data):
        if self.active and not self.skip:
            self.parts.append(re.sub(r"\s+", " ", data))

    def text(self):
        if not self.done:
            raise ValueError("main element missing or incomplete")
        lines = [line.strip() for line in "".join(self.parts).splitlines()]
        return "\n".join(line for line in lines if line) + "\n"


REVIEW_CHECKS = {"identity", "version", "language", "completeness", "provenance",
                 "copyright", "privacy", "archiveSafety"}
AUTHORITIES = {"LEGISLATION", "CAO", "TECHNICAL_SPEC", "INSTRUCTION", "FORM",
               "SECONDARY", "CASE_LAW", "PARLIAMENTARY"}
STATUSES = {"VERIFIED", "SECONDARY_SOURCE"}
MAX_BYTES = 16 * 1024 * 1024


def require(condition, message):
    if not condition:
        raise ValueError(message)


def safe_text(value):
    return isinstance(value, str) and bool(value.strip()) and not re.search(r"[\x00-\x1f\x7f\u2028\u2029|]", value)


def safe_url(value):
    if not safe_text(value) or re.search(r"[\s<>()\\]", value):
        return False
    url = urllib.parse.urlsplit(value)
    return (url.scheme == "https" and bool(url.hostname) and not url.username
            and not url.password and url.port in (None, 443)
            and "/mopdf/" not in url.path.lower())


def validate_review(manifest, source, record, run_id):
    require(manifest.get("schemaVersion") == "1.0.0", "unsupported reviewed import schema")
    require(str(manifest.get("runId")) == run_id and re.fullmatch(r"[0-9]+", run_id),
            "review manifest does not bind supplied acquisition run")
    require(manifest.get("artifactName") == "legal-source-candidates",
            "unexpected candidate artifact")
    require(source.get("authority") == record.get("authority") and source["authority"] in AUTHORITIES,
            "review authority differs from acquisition")
    require(source.get("status") in STATUSES, "unsupported archive status; legal force is separate")
    require(safe_text(source.get("title")) and safe_url(source.get("url")), "unsafe title or URL")
    require(source["url"] == record.get("url"), "review URL differs from acquisition")
    require(safe_text(source.get("version")) and safe_text(source.get("language")), "review version and language required")
    require(source.get("language") != "UNKNOWN" and source.get("version") != "UNKNOWN", "unresolved language or version")
    review = source.get("review")
    require(isinstance(review, dict) and safe_text(review.get("reviewer"))
            and safe_text(review.get("notes")) and review.get("decision") == "APPROVE_ARCHIVE",
            "explicit source review required")
    require(review.get("reviewedSha256") == source.get("rawSha256"), "review digest mismatch")
    checks = review.get("checks", {})
    require(set(checks) == REVIEW_CHECKS and all(v == "PASS" for v in checks.values()),
            "incomplete source review")
    require(source.get("legalForce") == "UNVERIFIED", "import must not establish legal force")


def page_is_blank(path, page):
    """True only if the rendered page is entirely white: a scan, figure or stray mark is a real gap."""
    image = subprocess.run(["pdftoppm", "-r", "50", "-gray", "-f", str(page), "-l", str(page), str(path)],
                           capture_output=True, check=True, timeout=60).stdout
    header = re.match(rb"P5\s+(\d+)\s+(\d+)\s+255\s", image)
    require(header, "page could not be rendered for the blank page check")
    pixels = image[header.end():]
    return len(pixels) == int(header[1]) * int(header[2]) > 0 and not pixels.strip(b"\xff")


def require_blank_pages(path, notes, pages):
    """The pages without text must be exactly the reviewed ones, and each must render empty."""
    found = [re.match(r"Low/no text on physical PDF pages: ([0-9, ]+)\.", note) for note in notes]
    listed = [int(p) for match in found if match for p in match[1].split(",")]
    require(listed == pages, "pages without text differ from the reviewed blank pages")
    for page in pages:
        require(page_is_blank(path, page), f"page {page} is not blank")


def preflight_privacy(id_, ext, data, digest, source):
    """Reuse the archive's extraction and privacy checker; fail closed on gaps."""
    spec = importlib.util.spec_from_file_location("legal_personal_data", ROOT / "scripts/legal-personal-data.py")
    privacy = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(privacy)
    with tempfile.TemporaryDirectory() as temp:
        root = pathlib.Path(temp)
        archive = root / "legal-sources"
        archive.mkdir()
        name = id_ + "." + ext
        (archive / name).write_bytes(data)
        blocks, notes, status = privacy.index.load_source(root, {"id": id_, "file": name, "sha256": digest})
        require(status == expected_extraction(source) and bool(blocks),
                "candidate extraction incomplete; manual review required")
        pages = reviewed_blank_pages(source)
        if pages:
            require_blank_pages(archive / name, notes, pages)
        require(not privacy.flagged(*privacy.findings("\n".join(b.text for b in blocks))),
                "privacy screening failed; do not archive")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=pathlib.Path)
    parser.add_argument("--manifest", type=pathlib.Path, required=True)
    parser.add_argument("--run-id", required=True)
    parser.add_argument("--apply", action="store_true", help="write reviewed archive changes; otherwise preflight only")
    args = parser.parse_args()
    folder = args.folder
    manifest = json.loads(args.manifest.read_text())
    dt.date.fromisoformat(manifest["retrievedOn"])
    report = json.loads((folder / "acquisition-report.json").read_text())
    require(report.get("status") == "UNREVIEWED_CANDIDATES_ONLY", "unexpected acquisition report status")
    records = {row["id"]: row for row in report["results"]}
    require(len(records) == len(report["results"]), "duplicate acquisition record")
    approved = manifest["sources"]
    require(isinstance(approved, list) and 1 <= len(approved) <= 20, "reviewed batch must contain 1..20 sources")
    registry = ROOT / "scripts/legal-sources.ts"
    docs = ROOT / "docs/legal-sources.md"
    registry_text = registry.read_text()
    docs_text = docs.read_text()
    entries = []
    rows = []
    copies = []
    ids = set()
    for source in approved:
        id_ = source["id"]
        if not re.fullmatch(r"[a-z0-9-]+", id_) or id_ in ids:
            raise ValueError("invalid or duplicate ID")
        ids.add(id_)
        if "id: '" + id_ + "'" in registry_text or list((ROOT / "legal-sources").glob(id_ + ".*")):
            raise ValueError("source already present: " + id_)
        record = records[id_]
        validate_review(manifest, source, record, args.run_id)
        if record["outcome"] != "DOWNLOADED_UNREVIEWED" or record["file"] not in {id_ + ".html", id_ + ".pdf"}:
            raise ValueError("unexpected acquisition record: " + id_)
        candidate = folder / record["file"]
        require(candidate.is_file() and not candidate.is_symlink() and 0 < candidate.stat().st_size <= MAX_BYTES,
                "missing or invalid candidate file")
        raw = candidate.read_bytes()
        digest = hashlib.sha256(raw).hexdigest()
        if (digest != source["rawSha256"] or digest != record["sha256"]
                or len(raw) != source["rawBytes"] or len(raw) != record.get("bytes")):
            raise ValueError("reviewed hash or length differs: " + id_)
        ext = source["format"]
        if ext == "html":
            require(candidate.suffix == ".html" and re.search(rb"</html\s*>\s*$", raw, re.I), "invalid HTML candidate")
            data = raw
            how = "browser"
        elif ext == "pdf":
            require(candidate.suffix == ".pdf" and raw.startswith(b"%PDF-") and raw.rstrip().endswith(b"%%EOF"), "invalid PDF candidate")
            require(source.get("scope") == "INDIVIDUAL_DOCUMENT", "PDF must be a reviewed individual document; use ADR 0055 for Gazette excerpts")
            data = raw
            how = "browser"
        elif ext == "txt":
            require(candidate.suffix == ".html", "text extraction requires HTML candidate")
            parser = MainText()
            parser.feed(raw.decode("utf-8", errors="strict"))
            text = parser.text()
            if len(text) < 400:
                raise ValueError("text extraction too short: " + id_)
            data = text.encode("utf-8")
            # Existing fetch command does not support generic HTML-to-text extraction.
            # Mark as manually archived instead of claiming reproducible fetch hashes.
            how = "browser"
        else:
            raise ValueError("unexpected archive format")
        sha = hashlib.sha256(data).hexdigest()
        preflight_privacy(id_, ext, data, sha, source)
        path = ROOT / "legal-sources" / (id_ + "." + ext)
        copies.append((path, data))
        entries.append(render_registry_entry(source, sha))
        rows.append(f"| `{id_}` | [{source['title']}]({source['url']}) | {how} | "
                    f"{source['authority']} | {source['status']} | {len(data)} | `{sha}` |")
        print(id_, len(data), sha)
    marker = '  // Sources without a copy:'
    if registry_text.count(marker) != 1:
        raise ValueError("registry insertion point changed")
    section = (f"\n## Reviewed acquisition batch {manifest['retrievedOn']} (run {args.run_id})\n\n"
               f"Original acquisition: [Actions run {args.run_id}](https://github.com/wvsever/Flie/actions/runs/{args.run_id}). "
               "Source archive review only; legal force remains independently unverified.\n\n"
               "| File id | Source | How | Authority | Status | Bytes | SHA-256 |\n"
               "|---|---|---|---|---|---|---|\n" + "\n".join(rows) + "\n")
    if not args.apply:
        print("Preflight passed for", len(copies), "reviewed candidates; no archive writes")
        return
    for path, data in copies:
        path.write_bytes(data)
    registry.write_text(registry_text.replace(marker, "\n".join(entries) + "\n" + marker))
    docs.write_text(docs_text.rstrip() + "\n" + section)
    print("Imported", len(copies), "reviewed snapshots")


if __name__ == "__main__":
    main()

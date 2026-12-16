"""Import only reviewed artifact bytes, never execute downloaded content."""
import hashlib
import html
import json
import pathlib
import re
import sys
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "docs/legal-acquisition-reviewed-2026-12-07.json"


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


def ts_string(value):
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def main():
    folder = pathlib.Path(sys.argv[1])
    manifest_path = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else MANIFEST
    manifest = json.loads(manifest_path.read_text())
    day = manifest['retrievedOn']
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', day):
        raise ValueError('invalid review date')
    review_doc = 'legal-acquisition-review-' + day + '.md'
    if not (ROOT / 'docs' / review_doc).is_file():
        raise ValueError('missing review decisions')
    report = json.loads((folder / "acquisition-report.json").read_text())
    records = {row["id"]: row for row in report["results"]}
    approved = manifest["sources"]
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
        if record["outcome"] != "DOWNLOADED_UNREVIEWED" or record["file"] != id_ + ".html":
            raise ValueError("unexpected acquisition record: " + id_)
        raw = (folder / record["file"]).read_bytes()
        digest = hashlib.sha256(raw).hexdigest()
        if (digest != source["rawSha256"] or digest != record["sha256"]
                or len(raw) != source["rawBytes"]):
            raise ValueError("reviewed hash or length differs: " + id_)
        ext = source["format"]
        if ext == "html":
            data = raw
            how = "fetch"
        elif ext == "txt":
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
        path = ROOT / "legal-sources" / (id_ + "." + ext)
        copies.append((path, data))
        lines = ["  {", "    id: " + ts_string(id_) + ",",
                 "    title: " + ts_string(source["title"]) + ",",
                 "    url: " + ts_string(source["url"]) + ",",
                 "    how: " + ts_string(how) + ",",
                 "    authority: " + ts_string(source["authority"]) + ",",
                 "    status: " + ts_string(source["status"]) + ","]
        if ext == "html":
            lines.append("    ext: 'html',")
        lines.extend(["    sha256: '" + sha + "',", "  },"])
        entries.append("\n".join(lines))
        rows.append(f"| `{id_}` | [{source['title']}]({source['url']}) | {how} | "
                    f"{source['authority']} | {source['status']} | {len(data)} | `{sha}` |")
        print(id_, len(data), sha)
    marker = '  // Sources without a copy:'
    if registry_text.count(marker) != 1:
        raise ValueError("registry insertion point changed")
    section = (f"\n## Reviewed acquisition batch of {day}\n\n"
               f"See [review decisions]({review_doc}) and "
               f"[raw acquisition hashes]({manifest_path.name}). "
               f"The following copies were acquired from official publishers on {day}. "
               "HTML copies retain the acquired bytes; text-only guidance retains main-content text "
               "without website scripts, graphics or linked files. Its hash is of the saved text, "
               "not the original HTML. These sources have been identified and screened, not fully "
               "interpreted into legal rules.\n\n"
               "| File id | Source | How | Authority | Status | Bytes | SHA-256 |\n"
               "|---|---|---|---|---|---|---|\n" + "\n".join(rows) + "\n")
    for path, data in copies:
        path.write_bytes(data)
    registry.write_text(registry_text.replace(marker, "\n".join(entries) + "\n" + marker))
    docs.write_text(docs_text.rstrip() + "\n" + section)
    print("Imported", len(copies), "reviewed snapshots")


if __name__ == "__main__":
    main()

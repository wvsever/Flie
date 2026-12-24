#!/usr/bin/env python3
"""Deterministic offline legal navigation. Mechanical labels are not legal conclusions."""
import argparse
import collections
import concurrent.futures
import dataclasses
import functools
import gzip
import hashlib
import html
import json
import os
import pathlib
import re
import subprocess
import sys
import threading
import xml.etree.ElementTree as ET
import zipfile
import zlib
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "docs/legal-knowledge/generated"
WORKERS = int(os.environ.get("LEGAL_INDEX_WORKERS") or min(16, (os.cpu_count() or 4) * 2))
ID = re.compile(r"[a-z0-9][a-z0-9-]*\Z")
ARTICLE = re.compile(r"^art(?:icle|ikel)?\.?\s+(premier|eerste|[0-9]+(?:[./:-][0-9]+)*[a-z]*|[A-Z]+(?:\.[A-Z0-9]+)+(?:-[0-9]+)?)(?=$|[\s.,:;§(\u2013-])", re.I)
PARA = re.compile(r"^(§{1,2}\s*[0-9]+(?:er|bis|ter|quater)?|Absatz\s+[0-9]+)(?=$|[\s.,:;])", re.I)
REG = re.compile(r"^## (REG-[a-f0-9-]{36})\s*$", re.M)


@dataclasses.dataclass
class Block:
    text: str
    where: str
    page: int = 0
    line: int = 0
    article: str = ""
    version: str = ""
    start: str = ""
    end: str = ""
    heading: bool = False
    # Text as the original UTF-8-only extraction read it, set only where correct decoding differs.
    # It keeps committed passage ranges and IDs stable; readers always get `text`.
    historical: str = ""


def clean(text):
    return " ".join(text.split())


def sha(data):
    return hashlib.sha256(data).hexdigest()


class HtmlBlocks(HTMLParser):
    boundary = {"p", "div", "section", "article", "li", "tr", "br", "hr", "dt", "dd",
                "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "pre"}
    ignored = {"script", "style", "head", "noscript", "svg", "iframe", "template"}
    headings = {"h1", "h2", "h3", "h4", "h5", "h6"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.blocks, self.parts, self.skip = [], [], []
        self.line, self.heading = 1, False

    def flush(self):
        value = clean("".join(self.parts))
        if value:
            self.blocks.append(Block(value, f"HTML line {self.line}, block {len(self.blocks)+1}",
                                     line=self.line, heading=self.heading))
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if self.skip:
            if tag in self.ignored:
                self.skip.append(tag)
            return
        if tag in self.ignored:
            self.flush()
            self.skip.append(tag)
            return
        if tag in self.boundary:
            self.flush()
        if tag in self.headings:
            self.heading = True
        if tag in {"td", "th"}:
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if self.skip:
            if tag == self.skip[-1]:
                self.skip.pop()
            return
        if tag in self.boundary:
            self.flush()
        if tag in self.headings:
            self.heading = False

    def handle_data(self, data):
        if not self.skip:
            if not self.parts:
                self.line = self.getpos()[0]
            self.parts.append(data)


def html_blocks(value):
    parser = HtmlBlocks()
    parser.feed(value)
    parser.close()
    parser.flush()
    return parser.blocks


CODEX_BODY = {"ARTIKELEN", "TOEKOMSTIGE ARTIKELVERSIES"}
CODEX_HEADER = re.compile(r"\S.*?\(vanaf (\d{4}-\d{2}-\d{2})?(?: tot (\d{4}-\d{2}-\d{2}))?\)\Z")


def codex_text_dates(blocks):
    """Date the article versions of a Codex document that legal-sources.ts converted to plain text.

    The converter writes each version as a header line `<type> <number> (vanaf START[ tot END])`
    followed by its text, after an `ARTIKELEN` (or `TOEKOMSTIGE ARTIKELVERSIES`) line. Every block
    of the version carries the header's dates; END is the version's last day. Only the dates are
    set: passage boundaries and IDs do not change. Returns whether the text had that layout.
    """
    if not any(b.text == "INHOUDSTAFEL" for b in blocks[:6]):
        return False
    body, start, end, found = False, "", "", False
    for block in blocks:
        if block.text in CODEX_BODY:
            body, start, end = True, "", ""
            continue
        if not body:
            continue
        header = CODEX_HEADER.fullmatch(block.text)
        if header:
            start, end, found = header.group(1) or "", header.group(2) or "", True
        block.start, block.end = start, end
    return found


CACHE = ROOT / ".cache/legal-index"


def touch(path):
    """Mark a cache entry as used, so CI can drop the entries a full pass no longer reads."""
    try:
        os.utime(path)
    except OSError:
        pass


@functools.cache
def pdftotext_version():
    """Version banner of the pdftotext on PATH; poppler and xpdf lay out text differently."""
    run = subprocess.run(["pdftotext", "-v"], capture_output=True)
    return run.stdout + run.stderr


def pdf_text(path, raw):
    """pdftotext stdout, cached by content hash (the key also covers the pdftotext version and command line)."""
    key = sha(pdftotext_version() + b"\0pdftotext -layout -enc UTF-8\0" + raw)
    cached = CACHE / (key + ".txt")
    try:
        out = cached.read_bytes()
        touch(cached)
        return out
    except OSError:
        pass
    out = subprocess.run(["pdftotext", "-layout", "-enc", "UTF-8", str(path), "-"],
                         capture_output=True, timeout=180, check=True).stdout
    try:
        CACHE.mkdir(parents=True, exist_ok=True)
        tmp = cached.with_name(f"{key}.{os.getpid()}.{threading.get_ident()}.tmp")
        tmp.write_bytes(out)
        os.replace(tmp, cached)
    except OSError:
        pass
    return out


class TableRows(HTMLParser):
    """Rows of one HTML table as cell texts, with row and column spans filled in."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.rows, self.row, self.cell, self.depth = [], None, None, 0

    def handle_starttag(self, tag, attrs):
        if tag == "table":
            self.depth += 1
        if self.depth != 1:
            return
        if tag == "tr":
            self.row = []
        elif tag in {"td", "th"} and self.row is not None:
            spans = dict(attrs)
            span = lambda name: max(1, int(spans.get(name) or 1)) if str(spans.get(name) or 1).isdigit() else 1
            self.cell = {"text": [], "rows": span("rowspan"), "cols": span("colspan")}
        elif tag in HtmlBlocks.boundary and self.cell is not None:
            self.cell["text"].append(" ")

    def handle_endtag(self, tag):
        if self.depth == 1 and tag in {"td", "th"} and self.cell is not None:
            self.row.append(self.cell)
            self.cell = None
        elif self.depth == 1 and tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None
        if tag == "table":
            self.depth -= 1

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["text"].append(data)


def table_lines(table):
    """One line per table row, cells joined by " | ". A cell spanning rows is repeated in
    each row it covers; a cell spanning columns is followed by empty cells, so every row
    has its cells in the columns the publisher's layout gives them."""
    parser = TableRows()
    parser.feed(table)
    parser.close()
    pending, lines = {}, []
    for row in parser.rows:
        cells, column, queue = [], 0, list(row)
        while queue or column in pending:
            if column in pending:
                text, left = pending[column]
                cells.append(text)
                if left > 1:
                    pending[column] = (text, left - 1)
                else:
                    del pending[column]
                column += 1
                continue
            cell = queue.pop(0)
            text = clean("".join(cell["text"]))
            for offset in range(cell["cols"]):
                value = text if offset == 0 else ""
                cells.append(value)
                if cell["rows"] > 1:
                    pending[column + offset] = (value, cell["rows"] - 1)
            column += cell["cols"]
        line = " | ".join(cells).rstrip(" |")
        if line.replace("|", "").strip():
            lines.append(line)
    return lines


def codex_tables(value):
    """The article HTML with each top-level table replaced by one paragraph per row."""
    out, position = [], 0
    for match in re.finditer(r"<table\b", value, re.I):
        if match.start() < position:
            continue
        depth, end = 0, None
        for tag in re.finditer(r"<(/?)table\b[^>]*>", value[match.start():], re.I):
            depth += -1 if tag.group(1) else 1
            if depth == 0:
                end = match.start() + tag.end()
                break
        if end is None:
            break
        rows = table_lines(value[match.start():end])
        out.append(value[position:match.start()])
        out.append("".join("<p>" + html.escape(line) + "</p>" for line in rows))
        position = end
    out.append(value[position:])
    return "".join(out)


class HtmlCharset(HTMLParser):
    """Read actual pre-body meta declarations, not text in comments or scripts."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.declarations = []
        self.finished = False

    def handle_starttag(self, tag, attrs):
        if tag == "body":
            self.finished = True
        if self.finished or tag != "meta":
            return
        self.declarations.extend(value for key, value in attrs if key == "charset")
        if any(key == "http-equiv" and (value or "").strip().lower() == "content-type"
               for key, value in attrs):
            for key, value in attrs:
                if key == "content":
                    self.declarations.extend(re.findall(
                        r"\bcharset\s*=\s*['\"]?([a-zA-Z0-9._-]+)", value or "", re.I))

    def handle_endtag(self, tag):
        if tag == "head":
            self.finished = True


HTML_CHARSETS = {
    "utf-8": "utf-8", "utf8": "utf-8",
    "iso-8859-1": "iso-8859-1", "iso8859-1": "iso-8859-1",
    "latin1": "iso-8859-1", "latin-1": "iso-8859-1",
    "windows-1252": "cp1252", "cp1252": "cp1252",
    "us-ascii": "ascii", "ascii": "ascii",
}


# UTF-8 sequences for accented capitals, C1 controls and punctuation, such as "\u2019". Inside a page
# labelled ISO-8859-1 they mean that the page mixes encodings.
EMBEDDED_UTF8 = re.compile(rb"[\xc2\xc3][\x80-\x9f]|\xe2[\x80-\x84][\x80-\xbf]")


def decode_latin1_label(raw):
    """Decode as browsers must: the WHATWG Encoding Standard reads the label ISO-8859-1 as Windows-1252.

    The two differ only in bytes 0x80-0x9F: control characters in ISO-8859-1, but bullets, dashes, quotes
    and the euro sign in Windows-1252. Refuse those bytes where Windows-1252 leaves them undefined or
    where they may be UTF-8.
    """
    if re.search(rb"[\x80-\x9f]", raw) is None:
        return raw.decode("iso-8859-1")
    if EMBEDDED_UTF8.search(raw):
        raise ValueError("ambiguous HTML bytes: UTF-8 sequences under a legacy charset declaration")
    try:
        return raw.decode("cp1252")
    except UnicodeDecodeError:
        raise ValueError("ambiguous HTML bytes: undefined in Windows-1252") from None


def decode_archived_html(raw):
    """Strict, bounded declaration-based decoding of original archive bytes.

    Do not guess encodings from text, silently replace bytes or treat a
    contradictory legacy declaration as authority for valid non-ASCII UTF-8.
    Unsupported and conflicting declarations require manual inspection.
    """
    if raw.startswith((b"\xff\xfe", b"\xfe\xff", b"\x00\x00\xfe\xff")):
        raise ValueError("unsupported HTML byte order mark")
    parser = HtmlCharset()
    parser.feed(raw[:65536].decode("iso-8859-1"))
    declared = set()
    for name in parser.declarations:
        encoding = HTML_CHARSETS.get((name or "").strip().lower())
        if encoding is None:
            raise ValueError("unsupported HTML charset declaration")
        declared.add(encoding)
    if len(declared) > 1:
        raise ValueError("conflicting HTML charset declarations")
    encoding = next(iter(declared), "utf-8")
    if raw.startswith(b"\xef\xbb\xbf") and encoding != "utf-8":
        raise ValueError("HTML byte order mark conflicts with charset")
    if encoding == "utf-8":
        decoded = raw.decode("utf-8-sig")
    else:
        decoded = decode_latin1_label(raw) if encoding == "iso-8859-1" else raw.decode(encoding)
        try:
            utf8 = raw.decode("utf-8")
        except UnicodeDecodeError:
            pass
        else:
            if utf8 != decoded:
                raise ValueError("ambiguous HTML bytes and legacy charset declaration")
    # C1 characters betray a wrong legacy label. Valid UTF-8 decodes only one way, so there
    # they are the publisher's own (mis-typed) text, not a decoding doubt.
    if "\ufffd" in decoded or (encoding != "utf-8" and any("\x80" <= char <= "\x9f" for char in decoded)):
        raise ValueError("HTML text contains replacement or ambiguous control characters")
    return decoded


def historical_html(raw):
    """The text the committed passage index was segmented from; never evidence of the wording."""
    return raw.decode("utf-8-sig", errors="replace")


def corrected_html_blocks(raw):
    """Blocks with the text of the declared encoding on the ranges of the committed index.

    Decoding "§" correctly would start new paragraph ranges and so change passage IDs that current
    evidence and review histories cite. Each corrected block therefore keeps the historical text that
    `passages` segments on. Refuse uncertain encodings, and any correction that moves a block.
    """
    decoded, before = decode_archived_html(raw), historical_html(raw)
    blocks = html_blocks(decoded)
    if any("\ufffd" in block.text for block in blocks):
        raise ValueError("HTML text contains replacement characters")
    if decoded == before:
        return blocks
    legacy = html_blocks(before)
    if [(b.where, b.heading) for b in blocks] != [(b.where, b.heading) for b in legacy]:
        raise ValueError("HTML block structure changed; index migration required")
    return [dataclasses.replace(new, historical=old.text) if new.text != old.text else new
            for new, old in zip(blocks, legacy)]


ENCODING_REVIEW = "Text encoding needs review: "


def archived_html_blocks(raw):
    """Corrected blocks, or the historical ones with an explicit note where decoding is uncertain."""
    try:
        return corrected_html_blocks(raw), []
    except ValueError as error:
        reason = ("undeclared or invalid encoding" if isinstance(error, UnicodeDecodeError)
                  else "the archived copy itself holds replacement characters, so the lost characters need a new copy"
                  if "\ufffd".encode() in raw else str(error))
        return html_blocks(historical_html(raw)), [
            ENCODING_REVIEW + reason + ". Read affected characters (accents, §, °, €) in the official text."]


def audit_html_encodings(root):
    """Read-only migration inventory; never print archived text or alter evidence."""
    root = pathlib.Path(root)
    sources = [s for s in manifest(root) if (s.get("file") or "").endswith(".html")]
    evidence = collections.defaultdict(list)
    for path in sorted((root / "docs/legal-knowledge/propositions").glob("*.json")):
        proposal = json.loads(path.read_text(encoding="utf-8"))
        for e in proposal.get("evidence", []):
            evidence[e.get("sourceId")].append(e)
    results = []
    for source in sources:
        sid = source["id"]
        raw = (root / "legal-sources" / source["file"]).read_bytes()
        if sha(raw) != source.get("sha256"):
            raise ValueError("source hash differs: " + sid)
        row = {"sourceId": sid, "sourceSha256": source["sha256"],
               "currentEvidenceBindings": len(evidence[sid])}
        blocks, notes = archived_html_blocks(raw)
        corrected = sum(bool(block.historical) for block in blocks)
        row["status"] = ("ENCODING_REVIEW_REQUIRED" if notes else
                         "CORRECTED" if corrected else "UNCHANGED_DECODING")
        if corrected:
            texts = {p["id"]: passage_texts(blocks, p) for p in passages(source, blocks)}
            row["correctedBlocks"] = corrected
            row["historicalQuotations"] = row["unmatchedCurrentEvidence"] = 0
            for e in evidence[sid]:
                quote, (text, historical) = e.get("quote"), texts.get(e.get("passageId"), ("", ""))
                if e.get("sourceSha256") != source["sha256"] or not quote or (
                        quote not in text and quote not in historical):
                    row["unmatchedCurrentEvidence"] += 1
                elif quote not in text:
                    row["historicalQuotations"] += 1
        results.append(row)
    return {"schemaVersion": "1.1.0", "sources": len(results),
            "counts": dict(sorted(collections.Counter(r["status"] for r in results).items())),
            "rows": results}


def extract(path, raw):
    notes = []
    ext = path.suffix.lower()
    if ext == ".html":
        blocks, notes = archived_html_blocks(raw)
    elif ext == ".txt":
        blocks = [Block(clean(t), f"text line {i}", line=i)
                  for i, t in enumerate(raw.decode("utf-8-sig", errors="replace").splitlines(), 1)
                  if clean(t)]
        if codex_text_dates(blocks):
            notes.append("Codex text: version dates read from the converter's '(vanaf … tot …)' article headers; "
                         "they are publisher metadata, not legal applicability.")
    elif ext == ".pdf":
        pages = pdf_text(path, raw).decode("utf-8", errors="replace").split("\f")
        if pages and not pages[-1].strip():
            pages.pop()
        blocks, low = [], []
        for page, value in enumerate(pages, 1):
            if sum(c.isalnum() for c in value) < 20:
                low.append(page)
            for line, text in enumerate(value.splitlines(), 1):
                if clean(text):
                    blocks.append(Block(clean(text), f"PDF page {page}, extracted line {line}",
                                        page=page, line=line))
        if low:
            notes.append("Low/no text on physical PDF pages: " + ", ".join(map(str, low))
                         + ". Inspect visually (possibly scans, diagrams or blank pages).")
        notes.append("PDF line order is Poppler layout extraction, not printed line numbering; columns, footnotes and annexes require visual checking.")
    elif ext == ".json" and "Inhoud" not in json.loads(raw):
        # One Codex article version (`/api/WetgevingArtikelVersie/<id>`), such as an annex
        # kept for its tables: table rows become blocks with their spans filled in.
        version = json.loads(raw)
        article = str(version.get("ArtikelNummer") or "").strip().rstrip(".")
        kind = str(version.get("ArtikelType") or "").strip().upper()
        label = ("Bijlage " if kind.startswith("BIJLAGE") else "Art. ") + article if article else "Unnumbered Codex item"
        text = version.get("Tekst")
        if not isinstance(text, str) or not text.strip():
            raise ValueError("Codex article version without text")
        blocks = [Block(block.text, f"JSON /Tekst block {number}", article=label,
                        version=str(version.get("Id") or ""),
                        start=str(version.get("StartDatum") or ""),
                        end=str(version.get("EindDatum") or ""), heading=block.heading)
                  for number, block in enumerate(html_blocks(codex_tables(text)), 1)]
        notes.append("One Codex article version; each table row is one block with cells joined by ' | ', "
                     "a cell spanning rows repeated in each row and a cell spanning columns followed by empty cells. "
                     "Images are not indexed. Codex version IDs/dates are publisher metadata.")
    elif ext == ".json":
        content = json.loads(raw)["Inhoud"]
        # Current versions first, then the publisher's future versions (ADR 0056 amendment), so adding
        # future versions never moves a current passage. A future item has no ArtikelVersie wrapper.
        listed = [("ArtikelVersies", i, w["ArtikelVersie"], "/ArtikelVersie")
                  for i, w in enumerate(content["ArtikelVersies"])]
        listed += [("ToekomstigeArtikelVersies", i, w.get("ArtikelVersie", w), "/ArtikelVersie" if "ArtikelVersie" in w else "")
                   for i, w in enumerate(content.get("ToekomstigeArtikelVersies") or [])]
        blocks = []
        for group, index, version, wrapper in listed:
            article = str(version.get("ArtikelNummer") or "").rstrip(".")
            label = ("Art. " + article) if article else "Unnumbered Codex item"
            version_id = str(version.get("Id") or "")
            text = version.get("Tekst")
            if not isinstance(text, str) or not text.strip():
                notes.append(f"Codex version {version_id or index}: no article text.")
                continue
            for number, block in enumerate(html_blocks(text), 1):
                blocks.append(Block(block.text,
                    f"JSON /Inhoud/{group}/{index}{wrapper}/Tekst block {number}",
                    article=label, version=version_id,
                    start=str(version.get("StartDatum") or ""),
                    end=str(version.get("EindDatum") or ""), heading=block.heading))
        if content.get("ToekomstigeArtikelVersies"):
            notes.append("Future Codex versions (ToekomstigeArtikelVersies) follow the current ones; a start of "
                         "2900-01-01 is the publisher's placeholder for a date still to be set by the government or minister.")
        notes.append("Codex version IDs/dates are publisher metadata; date conditions and linked annexes are not interpreted.")
    elif ext == ".docx":
        with zipfile.ZipFile(path) as archive:
            document = ET.fromstring(archive.read("word/document.xml"))
        ns = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
        blocks = []
        for i, p in enumerate(document.iter(ns + "p"), 1):
            value = clean("".join(t.text or "" for t in p.iter(ns + "t")))
            if value:
                blocks.append(Block(value, f"DOCX document.xml paragraph {i}"))
        notes.append("DOCX physical paragraph order; headers, footers, images and layout not indexed.")
    elif ext == ".xlsx":
        blocks = xlsx_blocks(path)
        notes.append("XLSX cell values per row, joined with ' | '; formulas, formatting, hidden state and merged cells are not interpreted.")
    elif ext == ".zip":
        blocks, skipped = zip_blocks(path)
        if skipped:
            notes.append("ZIP members not indexed: " + ", ".join(skipped) + ".")
        notes.append("ZIP text members (XML, XSD, TXT, CSV) per line, in member-name order.")
    else:
        raise ValueError(f"unsupported archive type {ext}")
    return blocks, notes


ZIP_MEMBER_LIMIT = 32 * 1024 * 1024
SHEET_NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"


def zip_member(archive, info):
    """Bytes of one member, refusing one that unpacks beyond the limit."""
    if info.file_size > ZIP_MEMBER_LIMIT:
        raise ValueError(f"ZIP member {info.filename} is larger than {ZIP_MEMBER_LIMIT} bytes")
    with archive.open(info) as handle:
        data = handle.read(ZIP_MEMBER_LIMIT + 1)
    if len(data) > ZIP_MEMBER_LIMIT:
        raise ValueError(f"ZIP member {info.filename} unpacks beyond the limit")
    return data


def xlsx_blocks(path):
    """One block per non-empty spreadsheet row, as `cell | cell | ...`."""
    with zipfile.ZipFile(path) as archive:
        members = {i.filename: i for i in archive.infolist()}
        shared = []
        if "xl/sharedStrings.xml" in members:
            root = ET.fromstring(zip_member(archive, members["xl/sharedStrings.xml"]))
            for item in root.iter(SHEET_NS + "si"):
                shared.append("".join(t.text or "" for t in item.iter(SHEET_NS + "t")))
        sheets = sorted((n for n in members if re.fullmatch(r"xl/worksheets/sheet\d+\.xml", n)),
                        key=lambda n: int(re.search(r"(\d+)", n.rsplit("/", 1)[1]).group(1)))
        blocks = []
        for name in sheets:
            label = name.rsplit("/", 1)[1][:-4]
            root = ET.fromstring(zip_member(archive, members[name]))
            for row in root.iter(SHEET_NS + "row"):
                values = []
                for cell in row.iter(SHEET_NS + "c"):
                    kind = cell.get("t")
                    if kind == "inlineStr":
                        value = "".join(t.text or "" for t in cell.iter(SHEET_NS + "t"))
                    else:
                        node = cell.find(SHEET_NS + "v")
                        value = node.text if node is not None and node.text else ""
                        if kind == "s" and value.isdigit() and int(value) < len(shared):
                            value = shared[int(value)]
                    value = clean(value)
                    if value:
                        values.append(value)
                if values:
                    number = row.get("r") or "?"
                    blocks.append(Block(" | ".join(values), f"XLSX {label} row {number}",
                                        line=int(number) if number.isdigit() else 0))
    return blocks


def zip_blocks(path):
    """Lines of the text members of a ZIP archive; other members are only named."""
    blocks, skipped = [], []
    with zipfile.ZipFile(path) as archive:
        for info in sorted(archive.infolist(), key=lambda i: i.filename):
            if info.is_dir():
                continue
            if pathlib.PurePosixPath(info.filename).suffix.lower() not in (".xml", ".xsd", ".txt", ".csv"):
                skipped.append(info.filename)
                continue
            text = zip_member(archive, info).decode("utf-8-sig", errors="replace")
            for i, line in enumerate(text.splitlines(), 1):
                if clean(line):
                    blocks.append(Block(clean(line), f"ZIP {info.filename} line {i}", line=i))
    return blocks, skipped


def passages(source, blocks):
    article = paragraph = version = ""
    start, kind, rows = 0, "text-range", []
    segmented = [b.historical or b.text for b in blocks]

    def emit(end):
        if end <= start:
            return
        first, last = blocks[start], blocks[end - 1]
        # A passage that straddles two dated versions (an unsplit annex header) gets no dates.
        dates = {(b.start, b.end) for b in blocks[start:end]}
        version_start, version_end = dates.pop() if len(dates) == 1 else ("", "")
        locator = first.where if start + 1 == end else first.where + " — " + last.where
        key = "|".join([source["id"], source["sha256"], str(start), str(end),
                        article, paragraph, version, kind])
        rows.append({"id": "p-" + sha(key.encode())[:24], "source": source["id"],
                     "sourceSha256": source["sha256"], "authority": source["authority"],
                     "status": source["status"], "article": article, "paragraph": paragraph,
                     "kind": kind, "heading": segmented[start][:160] if first.heading else "",
                     "versionId": version, "versionStart": version_start,
                     "versionEnd": version_end, "firstBlock": start + 1, "lastBlock": end,
                     "locator": locator, "page": first.page, "line": first.line})

    for i, block in enumerate(blocks):
        text = segmented[i]
        detected = ARTICLE.match(text) if not block.article else None
        new_article = block.article or ("Art. " + detected.group(1).rstrip(".") if detected else "")
        body = text[detected.end():].lstrip(" .:-\u2013") if detected else text
        par = PARA.match(body)
        new_para = clean(par.group(1)) if par else ""
        new_version = bool(block.article and (new_article != article or block.version != version))
        if new_version or detected or new_para or block.heading or i - start >= 20:
            emit(i)
            start, kind = i, "text-range"
        if new_version:
            article, paragraph, version = new_article, "", block.version
            kind = "codex-article-version"
        elif detected:
            article, paragraph, version = new_article, "", ""
            kind = "article-candidate"
        if new_para:
            paragraph, kind = new_para, "paragraph-candidate"
        elif block.heading and not new_article:
            kind = "heading"
    emit(len(blocks))
    return rows


def passage_texts(blocks, row):
    """(correct text, historical text) of a passage; both equal unless its encoding was corrected."""
    segment = blocks[row["firstBlock"] - 1:row["lastBlock"]]
    return "\n".join(b.text for b in segment), "\n".join(b.historical or b.text for b in segment)


# Classification rubrics in the plain-text VLAREM II Codex consolidation
# have explicit dated headers but no ordinary article number. Keep passage
# IDs and canonical ranges unchanged; project corrected navigation at read time.
RUBRIC_HEADER = re.compile(r"^(?:Art\.?\s+)?Rubriek\s+", re.I)
RUBRIC_ROW = re.compile(r"^(\d+(?:\.\d+)*\.?)\s*\|")
# Codex uses a dated range of rubrics but the flattened table also contains
# local numbered lists and classification cells in the same first column.
RUBRIC_RANGE = re.compile(
    r"^(?:Art\.?\s+)?Rubriek\s+(\d+(?:\.\d+)*)\.?(?:\s+tot\s+(\d+(?:\.\d+)*)\.?)?\s+\(vanaf ",
    re.I,
)
ANNEX_HEADER = re.compile(
    r"^\[?BIJLAGE\s+(\d+(?:\.\d+)*)\.?(?:\s+(\d+°?)|\s*\(deel\s+(\d+)\))?(?=\s+\(vanaf )", re.I)
ANNEX_EXPLANATION_HEADER = re.compile(r"^Art\.?\s+Toelichting\s+\(vanaf ", re.I)
ANNEX_CLASSIFICATION_TITLE = re.compile(r"^BIJLAGE\s+1\.?\s+INDELINGSLIJST\s*$", re.I)
ANNEX_LOCATOR = re.compile(r"^Bijlage (\d+(?:\.\d+)*(?: \d+°?| deel \d+| Toelichting| Noot VOS)?) · vanaf ")
RUBRIC_VOS_NOTE = re.compile(
    r"^noot:\s*A\.\s*Maximale grenswaarden voor het VOS-gehalte van verven en vernissen$", re.I)


def annex_qualified_number(match):
    """Use one occurrence identity for heading and reference qualifiers."""
    return match[1] + (f" deel {match[3]}" if match[3] else f" {match[2]}" if match[2] else "")


def classification_title_follows(blocks, index):
    """Match the exact classification title in one or two consecutive blocks."""
    start = index + 1
    # Codex archives can split BIJLAGE 1. and INDELINGSLIJST into
    # separate lines. Do not skip intervening text or broaden the title.
    return any(ANNEX_CLASSIFICATION_TITLE.fullmatch(
        " ".join(block.text for block in blocks[start:start + size]))
        for size in (1, 2) if start + size <= len(blocks))


def rubric_position(number):
    return tuple(int(part) for part in number.rstrip(".").split("."))


def is_rubric_row(match, text, bounds, previous):
    """Distinguish a new root rubric from a local number in the flattened table.

    The dated block's first and last roots, plus the previously accepted full
    rubric, are structural navigation evidence, not legal dates or authority.
    """
    raw = match[1]
    position = rubric_position(raw)
    if len(position) != 1:
        return True
    # Numbered notes/subitems repeat earlier roots or restart at 1.
    if previous is not None and position <= previous:
        return False
    if bounds is not None:
        lower, upper = bounds
        if position < lower:
            return False
        if position[0] > upper[0]:
            # The archived 57 tot 63 block visibly includes roots 64 and 65.
            # Keep those consecutive rows navigable without extrapolating
            # that publisher label anomaly to arbitrary numbered subitems.
            if not (lower == (57,) and upper == (63,) and position in ((64,), (65,))
                    and previous is not None and position[0] == previous[0] + 1):
                return False
    if not raw.endswith("."):
        # A bare integer followed only by class/flag cells is not a rubric.
        # Genuine unpunctuated roots (e.g. 24, 63) have descriptive text.
        first_cell = text[match.end():].split("|", 1)[0]
        if not re.search(r"[^\W\d_]{2,}", first_cell):
            return False
    return True

def rubric_block_labels(source_id, blocks):
    """Return per-block (version occurrence, locator) or None, never legal force.

    Restrict this layout to the registered VLAREM II consolidation. Only an
    explicit dated rubric or numbered annex header activates it; any other
    version header ends it.
    """
    if not (source_id == "flemish-vlarem-ii-1995" or source_id.startswith("flemish-vlarem-ii-1995-")):
        return None
    labels = []
    active = None
    current = None
    bounds = previous = None
    for i, block in enumerate(blocks):
        header = CODEX_HEADER.fullmatch(block.text)
        if header or block.text in CODEX_BODY:
            active = current = None
            bounds = previous = None
            if header and RUBRIC_HEADER.match(block.text):
                active = (i, header[1] or "unknown", header[2] or "unspecified")
                if declared := RUBRIC_RANGE.match(block.text):
                    bounds = (rubric_position(declared[1]), rubric_position(declared[2] or declared[1]))
                current = (i, "Bijlage 1 · Versieblok " + block.text)
            elif header and (annex := ANNEX_HEADER.match(block.text)):
                number = annex_qualified_number(annex)
                current = (i, f"Bijlage {number} · vanaf {header[1] or 'unknown'} tot {header[2] or 'unspecified'}")
            elif (header and ANNEX_EXPLANATION_HEADER.match(block.text)
                  and classification_title_follows(blocks, i)):
                current = (i, f"Bijlage 1 Toelichting · vanaf {header[1] or 'unknown'} tot {header[2] or 'unspecified'}")
        elif active and previous == (65,) and RUBRIC_VOS_NOTE.fullmatch(block.text):
            # The classification-list VOS note follows rubric 65 but is not
            # a drainage-project rubric. Preserve its own navigation occurrence.
            current = (i, f"Bijlage 1 Noot VOS · vanaf {active[1]} tot {active[2]}")
            active = None
        elif active:
            match = RUBRIC_ROW.match(block.text)
            if match and is_rubric_row(match, block.text, bounds, previous):
                number = match[1].rstrip(".")
                previous = rubric_position(number)
                current = (active[0], f"Bijlage 1 · Rubriek {number} · vanaf {active[1]} tot {active[2]}")
        labels.append(current)
    return labels if any(labels) else None


def navigation_row(row, labels):
    """Correct a displayed locator without changing its digest-bound passage ID."""
    if labels is None:
        return row
    segment = labels[row["firstBlock"] - 1:row["lastBlock"]]
    corrected = list(dict.fromkeys(label[1] for label in segment if label is not None))
    if not corrected:
        return row
    if None in segment:
        corrected.insert(0, "Adjacent text (inspect original boundary)")
    rubric_locators = [label for label in corrected if label.startswith("Bijlage 1 · Rubriek ")
                       or label.startswith("Bijlage 1 · Versieblok ")]
    annex_locators = [label for label in corrected if ANNEX_LOCATOR.match(label)]
    result = {**row, "article": " / ".join(corrected), "paragraph": "",
              "legacyArticle": row["article"], "legacyParagraph": row["paragraph"],
              "locatorStatus": "ANNEX_NAVIGATION_PROJECTION" if annex_locators else "RUBRIC_NAVIGATION_PROJECTION"}
    if rubric_locators:
        result["rubricLocators"] = corrected if not annex_locators else rubric_locators
    if annex_locators:
        result["annexLocators"] = annex_locators
    return result


def readable_row(row, blocks):
    """Show a corrected heading; the committed row keeps the historical one."""
    first = blocks[row["firstBlock"] - 1]
    return {**row, "heading": first.text[:160]} if first.historical and row["heading"] else row


def md(value):
    value = clean(str(value))
    for char, replacement in [("&", "&amp;"), ("<", "&lt;"), (">", "&gt;"),
                              ("|", "&#124;"), ("[", "&#91;"), ("]", "&#93;"),
                              ("*", "&#42;"), ("_", "&#95;"), (chr(96), "&#96;")]:
        value = value.replace(char, replacement)
    return value


def jsonline(row):
    return json.dumps(row, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


PASSAGE_DROPPED = ("source", "sourceSha256", "authority", "status")


# Passage rows are stored per source in passages/<source-id>.jsonl without the fields that
# sources.jsonl already holds (source, sourceSha256, authority, status).
def read_passages(index_dir):
    """Yield full passage rows, files sorted by name, row order kept within a source."""
    sources = {}
    with (index_dir / "sources.jsonl").open(encoding="utf-8") as handle:
        for line in handle:
            if line.strip():
                row = json.loads(line)
                sources[row["id"]] = row
    for path in sorted((index_dir / "passages").glob("*.jsonl")):
        meta = sources.get(path.stem)
        if meta is None:
            raise ValueError(f"passage file for unknown source: {path.name}")
        with path.open(encoding="utf-8") as handle:
            for line in handle:
                if line.strip():
                    yield {**json.loads(line), "source": path.stem, "sourceSha256": meta.get("sha256"),
                           "authority": meta.get("authority"), "status": meta.get("status")}


def manifest(root=ROOT):
    data = json.loads(subprocess.check_output(["node", "scripts/legal-sources.ts", "manifest"], cwd=root))
    ids = set()
    for source in data:
        id_ = source["id"]
        if not ID.fullmatch(id_) or id_ in ids:
            raise ValueError("invalid or duplicate source ID: " + id_)
        ids.add(id_)
        if source.get("file"):
            file = pathlib.Path(source["file"])
            if file.name != source["file"] or file.stem != id_:
                raise ValueError("invalid archive filename: " + id_)
    return sorted(data, key=lambda x: x["id"])


@functools.cache
def extractor_digest():
    """Identifies the extraction code: this file and the Python version, whose html.parser it uses."""
    return sha(pathlib.Path(__file__).read_bytes() + b"\0" + sys.version.encode())


def cached_extract(path, raw, digest):
    """extract(path, raw), cached under CACHE by the extraction code, the file type, the content's SHA-256 and, for
    a PDF, the pdftotext version, so an entry can only stand for the same extraction. A failed extraction is not
    cached; an unreadable entry is recomputed and rewritten atomically."""
    ext = path.suffix.lower()
    key = sha("\0".join([extractor_digest(), ext, digest]).encode()
              + (b"\0" + pdftotext_version() if ext == ".pdf" else b""))
    cached = CACHE / f"extract-{extractor_digest()[:16]}-{key}.json.gz"
    try:
        rows, notes = json.loads(gzip.decompress(cached.read_bytes()))
        blocks = [Block(*row) for row in rows]
        touch(cached)
        return blocks, notes
    except (OSError, ValueError, TypeError, EOFError, zlib.error):
        pass
    blocks, notes = extract(path, raw)
    try:  # a failed write only costs the next run an extraction; it never fails this one
        CACHE.mkdir(parents=True, exist_ok=True)
        tmp = cached.with_name(f"{cached.name}.{os.getpid()}.{threading.get_ident()}.tmp")
        rows = [dataclasses.astuple(block) for block in blocks]
        tmp.write_bytes(gzip.compress(json.dumps([rows, notes], ensure_ascii=False).encode(), 6))
        os.replace(tmp, cached)
    except (OSError, ValueError):  # ValueError covers UnicodeEncodeError, e.g. a lone surrogate in a JSON source
        pass
    return blocks, notes


def prune_extractions(cache=None):
    """Delete cached extractions made by other extraction code (another legal-index.py or Python version), so a
    cache that is restored and saved again does not keep one full set per extractor version. Returns the count."""
    keep = f"extract-{extractor_digest()[:16]}-"
    removed = 0
    for entry in pathlib.Path(cache or CACHE).glob("extract-*"):
        if not entry.name.startswith(keep):
            entry.unlink(missing_ok=True)
            removed += 1
    return removed


def load_source(root, source):
    file = source.get("file")
    if not file:
        if source.get("sha256"):
            raise ValueError("registered copy missing: " + source["id"])
        return [], ["No archived copy; consult the registry and recheck date."], "NO_COPY"
    path = root / "legal-sources" / file
    raw = path.read_bytes()
    digest = sha(raw)
    if digest != source.get("sha256"):
        raise ValueError("source hash differs: " + source["id"])
    try:
        blocks, notes = cached_extract(path, raw, digest)
    except (ValueError, KeyError, TypeError, ET.ParseError, zipfile.BadZipFile,
            subprocess.SubprocessError, UnicodeError) as error:
        return [], ["Extraction failed (" + type(error).__name__ + "); open original and review manually."], "MANUAL_REVIEW"
    status = "EXTRACTED_WITH_GAPS" if any("Low/no text" in n or "no article text" in n for n in notes) else "EXTRACTED"
    return blocks, notes, status if blocks else "MANUAL_REVIEW"


def source_md(source, rows, notes, state, topics, recopy=None):
    id_, file = source["id"], source.get("file")
    out = ["# " + md(source["title"]), "", "[Back to generated index](../README.md)", "",
           f"- Source ID: {id_}", f"- Authority: {source['authority']}",
           f"- Registry status: {source['status']}", f"- Extraction: {state}",
           "- SHA-256: " + source.get("sha256", "not archived"),
           "- Recorded effective from: " + source.get("effectiveFrom", "unknown"),
           "- Recorded effective to: " + source.get("effectiveTo", "unknown"),
           "- Recheck after: " + source.get("recheckAfter", "not recorded"), ""]
    if file:
        out.append(f"[Original archived file](../../../../legal-sources/{file})")
    if source.get("recopyOf"):
        out.extend(["", f"New copy of [{source['recopyOf']}]({source['recopyOf']}.md), whose archived page lost characters. "
                    "Quote this copy in new evidence."])
    if recopy:
        out.extend(["", f"Lost characters are readable in the new copy [{recopy}]({recopy}.md). "
                    "This copy stays because existing evidence quotes it."])
    if topics:
        out.extend(["", "Explicit source-ID mentions in regulatory register: " +
                    ", ".join(f"[{t}](../topics/{t.lower()}.md)" for t in topics)])
    out.extend(["", "Navigation only. Article and paragraph labels are mechanical candidates, not verified legal interpretation. Read the original, including surrounding provisions and applicable versions.", ""])
    if notes:
        out.extend("- " + md(note) for note in notes)
        out.append("")
    if rows:
        out.extend(["| Passage | Article context | Paragraph context | Heading / kind | Original locator |",
                    "|---|---|---|---|---|"])
        for row in rows:
            anchor, locator = row["id"], md(row["locator"])
            if row["page"]:
                locator = f"[{locator}](../../../../legal-sources/{file}#page={row['page']})"
            elif row["line"] and file:
                locator = f"[{locator}](../../../../legal-sources/{file}#L{row['line']})"
            version = ("; version " + md(row["versionId"]) + " (" + md(row["versionStart"] or "?") +
                       " to " + md(row["versionEnd"] or "?") + ")") if row["versionId"] else ""
            out.append(f'| <a id="{anchor}"></a>{anchor} | {md(row["article"])}{version} | '
                       f'{md(row["paragraph"])} | {md(row["heading"]) or row["kind"]} | {locator} |')
    else:
        out.append("No machine-readable passages. Inspect the archived source or obtain the missing copy.")
    return "\n".join(out) + "\n"


def topics_for(root, sources):
    content = (root / "docs/regulations-details.md").read_text()
    matches = list(REG.finditer(content))
    ids = {s["id"] for s in sources}
    # Manifest IDs are ASCII tokens. Set intersection preserves the exact
    # boundary rule without repeatedly matching a huge regex alternation.
    pattern = re.compile(r"[a-z0-9-]+")
    topics, links = {}, collections.defaultdict(list)
    for index, match in enumerate(matches):
        section = content[match.end():matches[index + 1].start() if index + 1 < len(matches) else len(content)]
        title = re.search(r"^\*\*(.+?)\*\*", section, re.M)
        related = sorted(ids.intersection(pattern.findall(section)))
        topics[match.group(1)] = (title.group(1) if title else match.group(1), related)
        for id_ in related:
            links[id_].append(match.group(1))
    return topics, links


def ordered_load(root, sources):
    """Bound in-flight extraction results while retaining deterministic manifest order."""
    with concurrent.futures.ThreadPoolExecutor(max_workers=WORKERS) as pool:
        remaining = iter(sources)
        pending = collections.deque()
        for source in remaining:
            pending.append(pool.submit(load_source, root, source))
            if len(pending) >= WORKERS * 2:
                break
        while pending:
            result = pending.popleft().result()
            source = next(remaining, None)
            if source is not None:
                pending.append(pool.submit(load_source, root, source))
            yield result


def build(root=ROOT):
    sources = manifest(root)
    topics, links = topics_for(root, sources)
    files, index = {}, []
    passage_count = encoding_review = 0
    counts = collections.Counter()
    by_id = {s["id"]: s for s in sources}
    recopies = {s["recopyOf"]: s["id"] for s in sources if s.get("recopyOf")}
    # Extract concurrently but render and release each source in manifest order.
    for source, (blocks, notes, state) in zip(sources, ordered_load(root, sources)):
        id_ = source["id"]
        rows = passages(source, blocks) if blocks else []
        counts[state] += 1
        passage_count += len(rows)
        if rows:
            files[f"passages/{id_}.jsonl"] = "".join(
                jsonline({k: v for k, v in row.items() if k not in PASSAGE_DROPPED}) + "\n" for row in rows)
        files[f"sources/{id_}.md"] = source_md(source, rows, notes, state, links[id_], recopies.get(id_))
        uncertain = any(note.startswith(ENCODING_REVIEW) for note in notes)
        encoding_review += uncertain
        index.append({**({"encodingReview": True} if uncertain else {}), "id": id_, "title": source["title"], "authority": source["authority"],
                      "status": source["status"], "extraction": state, "passages": len(rows),
                      "sha256": source.get("sha256"), "file": source.get("file"), "topics": links[id_],
                      **({"recopyOf": source["recopyOf"]} if source.get("recopyOf") else {})})
    lines = ["# Generated legal source navigation", "", "[How to use this index](../README.md)", "",
             "Every registered source has its own page, including missing texts. Structural candidates are not reviewed legal conclusions. Source hashes tie locators to the exact archived version.", "",
             f"Sources: {len(sources)}. Passage ranges: {passage_count}.", "", "## Extraction status", ""]
    lines += [f"- {state}: {count}" for state, count in sorted(counts.items())]
    if encoding_review:
        lines.append(f"- Text encoding needs review (still searchable; see the source page): {encoding_review}")
    lines += ["", "## Regulatory topics", ""]
    for reg, (title, related) in topics.items():
        lines.append(f"- [{md(title)}](topics/{reg.lower()}.md) ({len(related)} explicitly linked sources)")
        topic = [f"# {md(title)}", "", "[Back to generated index](../README.md)", "",
                 f"[Regulatory register](../../../regulations-details.md#{reg.lower()})", "",
                 "Only explicit source-ID mentions are linked. Absence of a link does not mean a source is irrelevant. No inferred amendments or dependencies.", ""]
        topic += [f"- [{md(by_id[id_]['title'])}](../sources/{id_}.md)" for id_ in related]
        if not related:
            topic.append("No exact source ID detected in this register entry; use the full source list.")
        files[f"topics/{reg.lower()}.md"] = "\n".join(topic) + "\n"
    for authority in sorted({s["authority"] for s in sources}):
        lines += ["", "## " + authority, "", "| Source | Status | Extraction | Passages |", "|---|---|---|---:|"]
        for row in index:
            if row["authority"] == authority:
                lines.append(f"| [{md(row['title'])}](sources/{row['id']}.md) | {row['status']} | {row['extraction']} | {row['passages']} |")
    files["README.md"] = "\n".join(lines) + "\n"
    files["sources.jsonl"] = "".join(jsonline(row) + "\n" for row in index)
    files["coverage.json"] = json.dumps({"sources": len(sources), "passages": passage_count, "encodingReview": encoding_review,
                                         "extraction": dict(sorted(counts.items()))}, indent=2, sort_keys=True) + "\n"
    print(f"Indexed {len(sources)} sources, {passage_count} ranges: {dict(counts)}", file=sys.stderr)
    return files


def sync(files, output, check):
    expected = set(files)
    actual = {p.relative_to(output).as_posix() for p in output.rglob("*") if p.is_file()}
    changed = [name for name, value in files.items() if not (output / name).is_file()
               or (output / name).read_bytes() != value.encode("utf-8")]
    stale = actual - expected
    if check:
        if changed or stale:
            print(f"Legal index stale: {len(changed)} changed, {len(stale)} obsolete files", file=sys.stderr)
            print("\n".join(sorted(set(changed) | stale)[:25]), file=sys.stderr)
            return 1
    else:
        for name in stale:
            (output / name).unlink()
        for name in changed:
            path = output / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(files[name].encode("utf-8"))
    return 0


def search(root, query, source_id, limit):
    terms = [t.casefold() for t in query.split() if t]
    if not terms:
        raise ValueError("search requires nonempty terms")
    count = 0
    for source in manifest(root):
        if source_id and source["id"] != source_id:
            continue
        blocks, _, _ = load_source(root, source)
        labels = rubric_block_labels(source["id"], blocks)
        for canonical in passages(source, blocks):
            row = readable_row(navigation_row(canonical, labels), blocks)
            segment = blocks[row["firstBlock"] - 1:row["lastBlock"]]
            text = " ".join(block.text for block in segment)
            if all(term in (row["article"] + " " + row["paragraph"] + " " + text).casefold() for term in terms):
                positions = [text.casefold().find(term) for term in terms]
                first_hit = min((p for p in positions if p >= 0), default=0)
                offset = max(0, first_hit - 100)
                print(jsonline({**row,
                    "indexPath": f"docs/legal-knowledge/generated/sources/{source['id']}.md#{row['id']}",
                    "excerpt": text[offset:offset + 800]}))
                count += 1
                if count >= limit:
                    return
    if not count:
        print("No matching extracted ranges; inspect original or broaden query.", file=sys.stderr)


def render_passages(root, source_id, passage_ids):
    """Extract a source once, preserving the exact single-passage text and provenance."""
    wanted = set(passage_ids)
    if not wanted or len(wanted) != len(passage_ids) or len(wanted) > 50 or any(
            not re.fullmatch(r"p-[a-f0-9]{24}", pid) for pid in wanted):
        raise ValueError("expected 1 to 50 distinct passage IDs")
    for source in manifest(root):
        if source["id"] != source_id:
            continue
        blocks, _, _ = load_source(root, source)
        found = {}
        labels = rubric_block_labels(source_id, blocks)
        for canonical in passages(source, blocks):
            if canonical["id"] in wanted:
                row = readable_row(navigation_row(canonical, labels), blocks)
                lines = [jsonline(row)]
                lines.extend(f"{block.where}: {block.text}"
                             for block in blocks[row["firstBlock"] - 1:row["lastBlock"]])
                found[row["id"]] = "\n".join(lines) + "\n"
        if wanted != found.keys():
            raise ValueError("passage not found for this source version; regenerate the index")
        return found
    raise ValueError("unknown source ID")


def show_passage(root, source_id, passage_id):
    sys.stdout.write(render_passages(root, source_id, [passage_id])[passage_id])
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_mutually_exclusive_group(required=True)
    modes.add_argument("--build", action="store_true")
    modes.add_argument("--check", action="store_true")
    modes.add_argument("--audit-html-encodings", action="store_true",
                       help="inventory HTML migration candidates without modifying archives or indexes")
    modes.add_argument("--search")
    modes.add_argument("--passage")
    modes.add_argument("--passages", nargs="+", help="retrieve up to 50 ranges from one source")
    modes.add_argument("--prune-extractions", action="store_true",
                       help="delete cached extractions made by other extraction code")
    parser.add_argument("--source")
    parser.add_argument("--output-dir", type=pathlib.Path, help="existing output directory for --passages")
    parser.add_argument("--limit", type=int, default=30)
    args = parser.parse_args()
    if args.passages is not None:
        if not args.source or args.output_dir is None or not args.output_dir.is_dir():
            parser.error("--passages requires --source and an existing --output-dir")
        # Validate all requested ranges before emitting any files.
        for pid, text in render_passages(ROOT, args.source, args.passages).items():
            (args.output_dir / (pid + ".txt")).write_bytes(text.encode("utf-8"))
        return 0
    if args.output_dir is not None:
        parser.error("--output-dir requires --passages")
    if args.audit_html_encodings:
        print(json.dumps(audit_html_encodings(ROOT), ensure_ascii=False, sort_keys=True))
        return 0
    if args.prune_extractions:
        print(f"removed {prune_extractions()} cached extraction(s) of other extraction code")
        return 0
    if args.passage is not None:
        if not args.source:
            parser.error("--passage requires --source")
        return show_passage(ROOT, args.source, args.passage)
    if args.search is not None:
        if args.limit < 1:
            parser.error("--limit must be positive")
        search(ROOT, args.search, args.source, args.limit)
        return 0
    if not subprocess.run(["pdftotext", "-v"], capture_output=True).returncode == 0:
        raise RuntimeError("pdftotext is required")
    return sync(build(ROOT), OUT, args.check)


if __name__ == "__main__":
    sys.exit(main())

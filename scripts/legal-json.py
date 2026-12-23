#!/usr/bin/env python3
"""Export the existing legal navigation index as offline, source-linked JSON."""
import argparse
import collections
import dataclasses
import hashlib
import importlib.util
import json
import pathlib
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile
from html.parser import HTMLParser

SPEC = importlib.util.spec_from_file_location("legal_index", pathlib.Path(__file__).with_name("legal-index.py"))
index = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = index
SPEC.loader.exec_module(index)
VERSION = "1.0.0"
ROOT = index.ROOT


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False) + "\n").encode()


def digest(value):
    return hashlib.sha256(value).hexdigest()


def read_lines(path):
    with path.open(encoding="utf-8") as handle:
        return [json.loads(line) for line in handle if line.strip()]


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_bytes(data)
    temporary.replace(path)


class HtmlTables(HTMLParser):
    """Retain physical cells; never infer merged-cell grids or legal meaning."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables, self.stack = [], []

    def handle_starttag(self, tag, attrs):
        if tag == "table":
            table = {"locator": f"HTML line {self.getpos()[0]}", "rows": []}
            self.tables.append(table)
            self.stack.append([table, None, None])
        elif self.stack:
            frame = self.stack[-1]
            if tag == "tr":
                frame[1] = []
                frame[0]["rows"].append(frame[1])
                frame[2] = None
            elif tag in ("td", "th") and frame[1] is not None:
                attributes = dict(attrs)
                frame[2] = {"kind": tag, "text": "", "rowSpan": attributes.get("rowspan") or "1",
                            "colSpan": attributes.get("colspan") or "1"}
                frame[1].append(frame[2])
            elif tag == "br" and frame[2] is not None:
                frame[2]["text"] += " "

    def handle_data(self, data):
        if self.stack and self.stack[-1][2] is not None:
            self.stack[-1][2]["text"] += data

    def handle_endtag(self, tag):
        if not self.stack:
            return
        frame = self.stack[-1]
        if tag in ("td", "th") and frame[2] is not None:
            frame[2]["text"] = index.clean(frame[2]["text"])
            frame[2] = None
        elif tag == "tr":
            frame[1], frame[2] = None, None
        elif tag == "table":
            self.stack.pop()


def supplements(path, raw):
    """Additional publisher/physical structure, independent of indexed passage IDs."""
    ext = path.suffix.lower()
    result = {"tables": [], "publisherStructure": None}
    if ext == ".json":
        # Preserve native chapter, article, future version, attachment and date-condition metadata.
        result["publisherStructure"] = json.loads(raw)
    elif ext == ".html":
        parser = HtmlTables()
        try:
            parser.feed(index.decode_archived_html(raw))
        except ValueError:  # the document carries the extraction's encoding warning
            parser.feed(index.historical_html(raw))
        parser.close()
        result["tables"] = parser.tables
    elif ext == ".docx":
        with zipfile.ZipFile(path) as archive:
            document = ET.fromstring(archive.read("word/document.xml"))
        ns = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
        for number, table in enumerate(document.iter(ns + "tbl"), 1):
            rows = []
            for row in table.findall(ns + "tr"):
                cells = []
                for cell in row.findall(ns + "tc"):
                    paragraphs = ["".join(t.text or "" for t in p.iter(ns + "t"))
                                  for p in cell.findall(ns + "p")]
                    span = cell.find(ns + "tcPr/" + ns + "gridSpan")
                    merge = cell.find(ns + "tcPr/" + ns + "vMerge")
                    cells.append({"kind": "td", "text": index.clean(" ".join(paragraphs)),
                                  "colSpan": span.get(ns + "val", "1") if span is not None else "1",
                                  "verticalMerge": merge.get(ns + "val", "continue") if merge is not None else None})
                rows.append(cells)
            result["tables"].append({"locator": f"DOCX document.xml table {number}", "rows": rows})
    return result


def make_document(root, source, metadata, expected, fingerprint):
    blocks, notes, state = index.load_source(root, source)
    rows = index.passages(source, blocks) if blocks else []
    if rows != expected or state != metadata["extraction"]:
        raise ValueError(f"{source['id']}: committed index differs; regenerate legal-index.py --build")
    extra = {"tables": [], "publisherStructure": None}
    if source.get("file"):
        path = root / "legal-sources" / source["file"]
        raw = path.read_bytes()
        if digest(raw) != source["sha256"]:
            raise ValueError(f"{source['id']}: source hash differs")
        if state != "MANUAL_REVIEW":
            try:
                extra = supplements(path, raw)
            except (ValueError, KeyError, TypeError, ET.ParseError, zipfile.BadZipFile) as error:
                notes.append("Supplemental structure failed (" + type(error).__name__ + "); inspect original.")
    # Keep index state separate from conversion limitations; never promote legal review status.
    notes.append("Extracted text is whitespace-normalized; images, PDF table geometry, linked annexes and layout require original review.")
    if source.get("file", "").endswith(".docx"):
        notes.append("DOCX headers, footers, embedded objects and tracked changes require original review.")
    if source.get("file", "").endswith(".txt") and "\ufffd" in raw.decode("utf-8-sig", errors="replace"):
        notes.append("Replacement characters detected in UTF-8 decoding; verify original encoding.")
    passages = []
    for row in rows:
        segment = blocks[row["firstBlock"] - 1:row["lastBlock"]]
        text, historical = index.passage_texts(blocks, row)
        passages.append({**row, "text": text, **({"historicalText": historical} if historical != text else {}),
                         "blocks": [{"ordinal": n, "text": b.text, "locator": b.where,
                                     "page": b.page, "line": b.line, "article": b.article,
                                     "versionId": b.version, "versionStart": b.start,
                                     "versionEnd": b.end, "heading": b.heading}
                                    for n, b in enumerate(segment, row["firstBlock"])]})
    result = {"schemaVersion": VERSION, "documentId": source["id"], "source": source,
              "topics": metadata["topics"], "extraction": {"indexStatus": state,
                  "reviewStatus": "UNREVIEWED", "fingerprint": fingerprint, "warnings": notes},
              "passages": passages, "supplemental": extra}
    validate(result, source, metadata, expected, fingerprint)
    return result


def validate(document, source, metadata, expected, fingerprint):
    """Validate identities, complete contiguous extraction ranges and exact index compatibility."""
    if document["schemaVersion"] != VERSION or document["documentId"] != source["id"] or document["source"] != source:
        raise ValueError("document identity mismatch")
    extraction = document["extraction"]
    if (extraction["fingerprint"] != fingerprint or extraction["indexStatus"] != metadata["extraction"]
            or extraction["reviewStatus"] != "UNREVIEWED" or document["topics"] != metadata["topics"]):
        raise ValueError("document metadata mismatch")
    if len(document["passages"]) != len(expected) or len(expected) != metadata["passages"]:
        raise ValueError("passage count mismatch")
    seen, ordinal = set(), 1
    for passage, row in zip(document["passages"], expected):
        if {k: v for k, v in passage.items() if k not in ("text", "historicalText", "blocks")} != row:
            raise ValueError("passage index mismatch")
        if passage["id"] in seen or passage["firstBlock"] != ordinal:
            raise ValueError("duplicate or discontinuous passage")
        seen.add(passage["id"])
        blocks = passage["blocks"]
        if [b["ordinal"] for b in blocks] != list(range(ordinal, passage["lastBlock"] + 1)):
            raise ValueError("block range mismatch")
        if not blocks or any(not isinstance(b["text"], str) or not b["text"] or not b["locator"] for b in blocks):
            raise ValueError("empty text or locator")
        if passage["text"] != "\n".join(b["text"] for b in blocks):
            raise ValueError("passage text mismatch")
        ordinal = passage["lastBlock"] + 1


def tool_fingerprint():
    files = [pathlib.Path(__file__), pathlib.Path(index.__file__),
             ROOT / "docs/legal-knowledge/document.schema.json"]
    poppler = subprocess.run(["pdftotext", "-v"], capture_output=True, check=True)
    return digest(b"\0".join([*(p.read_bytes() for p in files), poppler.stdout, poppler.stderr,
                             sys.version.encode()]))


def build(root, output, shard=0, shards=1, force=False):
    if not 0 <= shard < shards:
        raise ValueError("shard must be between zero and shards - 1")
    sources = index.manifest(root)
    generated = root / "docs/legal-knowledge/generated"
    metadata_rows = read_lines(generated / "sources.jsonl")
    metadata = {r["id"]: r for r in metadata_rows}
    if len(metadata) != len(metadata_rows) or set(metadata) != {s["id"] for s in sources}:
        raise ValueError("source registry and index differ")
    passage_rows = collections.defaultdict(list)
    for row in index.read_passages(generated):
        if row["source"] not in metadata:
            raise ValueError("unknown indexed source")
        passage_rows[row["source"]].append(row)
    fingerprint = tool_fingerprint()
    # Separate output directory per shard prevents concurrent writes.
    output = output / f"shard-{shard}-of-{shards}"
    manifest_path = output / "manifest.json"
    previous = {}
    if manifest_path.exists() and not force:
        previous = {r["documentId"]: r for r in json.loads(manifest_path.read_bytes())["documents"]}
    records, reused = [], 0
    for source in sources:
        sid = source["id"]
        if int(digest(sid.encode()), 16) % shards != shard:
            continue
        meta, rows = metadata[sid], passage_rows[sid]
        if meta["sha256"] != source.get("sha256") or meta["file"] != source.get("file"):
            raise ValueError(f"{sid}: stale source index")
        if any(meta[key] != source[key] for key in ("title", "authority", "status")):
            raise ValueError(f"{sid}: stale source metadata")
        if source.get("file") and digest((root / "legal-sources" / source["file"]).read_bytes()) != source["sha256"]:
            raise ValueError(f"{sid}: source hash differs")
        key = digest(encoded([fingerprint, source, meta, rows]))
        path = output / "documents" / (sid + ".json")
        old = previous.get(sid, {})
        cached = False
        if not force and old.get("cacheKey") == key and path.is_file():
            payload = path.read_bytes()
            if digest(payload) == old.get("sha256"):
                try:
                    document = json.loads(payload)
                    validate(document, source, meta, rows, fingerprint)
                    cached = True
                    reused += 1
                except (ValueError, KeyError, TypeError):
                    pass
        if not cached:
            document = make_document(root, source, meta, rows, fingerprint)
            payload = encoded(document)
            write(path, payload)
        records.append({"documentId": sid, "path": f"documents/{sid}.json", "sha256": digest(payload),
                        "sourceSha256": source.get("sha256"), "cacheKey": key,
                        "indexStatus": meta["extraction"], "passages": len(rows)})
    current = {r["documentId"] for r in records}
    for path in (output / "documents").glob("*.json"):
        if path.stem not in current and index.ID.fullmatch(path.stem):
            path.unlink()
    manifest = {"schemaVersion": VERSION, "shard": shard, "shards": shards, "fingerprint": fingerprint,
                "documents": records, "sourceCount": len(records),
                "passageCount": sum(r["passages"] for r in records),
                "extraction": dict(collections.Counter(r["indexStatus"] for r in records))}
    write(manifest_path, encoded(manifest))
    print(f"Shard {shard}/{shards}: {len(records)} documents, {manifest['passageCount']} passages, {reused} reused")
    return manifest


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=pathlib.Path, default=ROOT / "dist/legal-json")
    parser.add_argument("--shard", type=int, default=0)
    parser.add_argument("--shards", type=int, default=1)
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()
    build(ROOT, args.output, args.shard, args.shards, args.force)


if __name__ == "__main__":
    main()

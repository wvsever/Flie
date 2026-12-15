#!/usr/bin/env python3
"""Stage digest-bound reviewed EU originals from existing acquisition artifacts.

No network, no legal-force inference, no edits to propositions or assessments.
This deliberately narrow importer rejects PDFs, consolidation and unreviewed sources.
Run on a clean dedicated branch; validate the result before publishing.
"""
import argparse
import hashlib
import html.parser
import json
import pathlib
import re
import subprocess
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[2]
ID = re.compile(r"[a-z0-9-]+")
CELEX = re.compile(r"3(\d{4})([RLD])(\d{4})")
HEX = re.compile(r"[a-f0-9]{64}")
KINDS = {"R": "verordening", "L": "richtlijn", "D": "besluit"}
ANCHOR = "const SOURCES: readonly LegalSource[] = [\n"

class Document(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.text = []
        self.images = []
        self.unsafe = False
        self.language = []
        self.marker = False
    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag in {"script", "iframe", "object", "embed", "form"} or any(k.startswith("on") for k in values):
            self.unsafe = True
        if tag == "img":
            self.images.append(values.get("src", ""))
        if "oj-hd-lg" in values.get("class", "").split():
            self.marker = True
    def handle_data(self, data):
        self.text.append(data)
        if self.marker and data.strip():
            self.language.append(data.strip())
    def handle_endtag(self, tag):
        if tag == "p":
            self.marker = False

def digest(data):
    return hashlib.sha256(data).hexdigest()

def validate(entry, result, raw):
    sid, celex = entry["id"], entry["celex"]
    m = CELEX.fullmatch(celex)
    if not ID.fullmatch(sid) or not m or not HEX.fullmatch(entry["sha256"]):
        raise ValueError("invalid review identity")
    year, kind, number = m.groups()
    canonical = f"https://publications.europa.eu/resource/celex/{celex}?language=nld"
    if (entry["review"] != "ARCHIVE_ORIGINAL_ONLY" or result.get("id") != sid
            or result.get("outcome") != "DOWNLOADED_UNREVIEWED"
            or result.get("authority") != "LEGISLATION"
            or result.get("url") != canonical or result.get("requestedLanguage") != "nld"
            or result.get("documentLanguage") != "NL"
            or result.get("contentType") != "application/xhtml+xml"
            or result.get("file") != sid + ".html"
            or result.get("bytes") != len(raw)
            or result.get("sha256") != entry["sha256"] or digest(raw) != entry["sha256"]):
        raise ValueError(f"{sid}: report/approval/bytes mismatch")
    final = urllib.parse.urlsplit(result.get("finalUrl", ""))
    if (final.scheme != "https" or final.netloc != "publications.europa.eu"
            or not final.path.startswith("/resource/cellar/")):
        raise ValueError(f"{sid}: unexpected final publisher")
    if len(raw) < 400 or len(raw) > 16 * 1024 * 1024:
        raise ValueError(f"{sid}: unexpected file size")
    source = raw.decode("utf-8-sig")
    if not re.search(r"</html>\s*$", source, re.I):
        raise ValueError(f"{sid}: missing document end")
    doc = Document()
    doc.feed(source)
    heading = " ".join(" ".join(doc.text).split())[:5000]
    pattern = rf"{KINDS[kind]}\s*(?:\((?:EU|EG)\)\s*)?{year}/{int(number)}(?:\b|/)"
    if ("publicatieblad van de europese unie" not in heading.lower()
            or "NL" not in doc.language or not re.search(pattern, heading, re.I)
            or doc.unsafe):
        raise ValueError(f"{sid}: document identity or safety check failed")
    if any(not (src == "europeanflag.gif" or src.startswith(("data:image/jpg;base64,", "data:image/jpeg;base64,", "data:image/png;base64,", "data:image/gif;base64,"))) for src in doc.images):
        raise ValueError(f"{sid}: unresolved image attachment")
    return canonical

def stage(root, approval, artifacts):
    plan = json.loads(approval.read_text(encoding="utf-8"))
    if plan.get("schemaVersion") != "1.0.0" or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", plan["reviewDate"]):
        raise ValueError("invalid approval manifest")
    registry_path = root / "scripts/legal-sources.ts"
    docs_path = root / "docs/legal-sources.md"
    checklist_path = root / "docs/texts-to-download.md"
    registry = registry_path.read_text(encoding="utf-8")
    docs = docs_path.read_text(encoding="utf-8")
    checklist = checklist_path.read_text(encoding="utf-8")
    existing = json.loads(subprocess.check_output(["node", "scripts/legal-sources.ts", "manifest"], cwd=root))
    ids = {x["id"]: x for x in existing}
    seen_ids, seen_celex, additions = set(), set(), []
    reports = {}
    for entry in plan["sources"]:
        sid, celex, run = entry["id"], entry["celex"], entry["runId"]
        if sid in seen_ids or celex in seen_celex or not isinstance(run, int) or run <= 0:
            raise ValueError("duplicate or invalid approval identity")
        seen_ids.add(sid)
        seen_celex.add(celex)
        folder = artifacts / str(run)
        if run not in reports:
            rows = json.loads((folder / "acquisition-report.json").read_text(encoding="utf-8"))["results"]
            reports[run] = {r["id"]: r for r in rows}
            if len(reports[run]) != len(rows):
                raise ValueError("duplicate acquisition result")
        result = reports[run][sid]
        if not ID.fullmatch(sid):
            raise ValueError("invalid source filename")
        candidate = folder / (sid + ".html")
        if candidate.is_symlink() or not candidate.is_file():
            raise ValueError("missing regular candidate")
        raw = candidate.read_bytes()
        url = validate(entry, result, raw)
        target = root / "legal-sources" / (sid + ".html")
        if sid in ids:
            old = ids[sid]
            if old.get("sha256") == entry["sha256"] and old.get("url") == url and target.is_file() and digest(target.read_bytes()) == entry["sha256"]:
                print(sid, "already imported")
                continue
            raise ValueError(f"{sid}: existing source cannot be overwritten")
        if any(celex.lower() in (x.get("url") or "").lower() or x.get("sha256") == entry["sha256"] for x in existing):
            raise ValueError(f"{sid}: existing manifestation; resolve duplicate manually")
        if any((root / "legal-sources").glob(sid + ".*")) or f"\x60{sid}\x60" in docs:
            raise ValueError(f"{sid}: conflicting archive or documentation")
        if any(c in entry["title"] for c in ("|", "\n", "\r")):
            raise ValueError("unsafe title")
        key = "**" + entry["title"]
        matches = [i for i, line in enumerate(checklist.splitlines()) if line.startswith("- [ ] " + key) and line[len("- [ ] " + key):].startswith(("**", " of "))]
        if len(matches) != 1:
            raise ValueError(f"{sid}: checklist target missing or ambiguous")
        additions.append((entry, result, url, target, raw, matches[0]))
    if not additions:
        return 0
    if registry.count(ANCHOR) != 1:
        raise ValueError("registry structure changed")
    new_entries, rows = [], []
    checklines = checklist.splitlines()
    for entry, result, url, target, raw, idx in additions:
        sid = entry["id"]
        title = entry["title"] + ", Dutch Official Journal original (not consolidated)"
        quote = json.dumps
        new_entries.append("  {\n    id: " + quote(sid) + ",\n    title: " + quote(title) + ",\n    url: " + quote(url) + ",\n    how: 'browser',\n    authority: 'LEGISLATION',\n    status: 'VERIFIED',\n    sha256: '" + entry["sha256"] + "',\n  },\n")
        rows.append(f"| \x60{sid}\x60 | [Publications Office]({url}), {title}; exact artifact bytes from [run {entry['runId']}](https://github.com/wvsever/Flie/actions/runs/{entry['runId']}); retrieved {plan['reviewDate']}; no legal-force conclusion | browser | LEGISLATION | VERIFIED | {len(raw):,} | \x60{entry['sha256']}\x60 |")
        note = f" *Archived {plan['reviewDate']}:* \x60{sid}\x60, Dutch original; legal interpretation, currency and transposition remain separate."
        if entry["completeOriginalRequest"]:
            checklines[idx] = checklines[idx].replace("- [ ]", "- [x]", 1) + note
        else:
            checklines[idx] += note + " Requested consolidated version or amendment chain remains open."
    for entry, result, url, target, raw, idx in additions:
        target.write_bytes(raw)
    registry_path.write_text(registry.replace(ANCHOR, ANCHOR + "".join(new_entries), 1), encoding="utf-8")
    docs_path.write_text(docs.rstrip() + "\n\n## Reviewed Dutch EU originals imported from acquisition artifacts\n\n| File id | Source and scope | Method | Authority | Status | Bytes | SHA-256 |\n| --- | --- | --- | --- | --- | ---: | --- |\n" + "\n".join(rows) + "\n", encoding="utf-8")
    checklist_path.write_text("\n".join(checklines) + "\n", encoding="utf-8")
    print(f"Staged {len(additions)} originals; run archive, privacy, navigation and evidence checks before commit.")
    return len(additions)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--approval", type=pathlib.Path, required=True)
    parser.add_argument("--artifacts", type=pathlib.Path, required=True)
    args = parser.parse_args()
    stage(ROOT, args.approval, args.artifacts)

if __name__ == "__main__":
    main()

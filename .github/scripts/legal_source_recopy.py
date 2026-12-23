"""Compare a fresh official copy with an archived copy whose characters were lost.

An archived HTML page saved through a wrong UTF-8 decoding holds U+FFFD where the publisher
had bytes such as "é", "§" or "°". Repeating that decoding on the fresh bytes must give the
archived page exactly when nothing else changed. This compares text only: it never approves a
copy, replaces an archived file or decides legal force.
"""
import collections
import hashlib
import importlib.util
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
ID = re.compile(r"[a-z0-9][a-z0-9-]{0,159}\Z")
HEX = re.compile(r"[0-9a-f]{64}\Z")
LOST = "\ufffd".encode()
STATUSES = ("IDENTICAL_EXCEPT_LOST_CHARACTERS", "SAME_EXTRACTED_TEXT", "TEXT_CHANGED", "NEW_COPY_UNREADABLE",
            "ORIGINAL_UNAVAILABLE")
MAX_LABELS = 200


def load_index():
    spec = importlib.util.spec_from_file_location("legal_index_recopy", ROOT / "scripts/legal-index.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


def binding(value):
    """{sourceId, sha256} of the damaged archived copy, or None when it is not a valid binding."""
    if (isinstance(value, dict) and set(value) == {"sourceId", "sha256"}
            and isinstance(value["sourceId"], str) and ID.fullmatch(value["sourceId"])
            and isinstance(value["sha256"], str) and HEX.fullmatch(value["sha256"])):
        return value
    return None


def damaged_original(root, registry_row, recopy_of, url):
    """Bytes of the registered damaged copy the binding names; None unless every condition holds."""
    bound = binding(recopy_of)
    if (bound is None or registry_row is None or registry_row.get("id") != bound["sourceId"]
            or registry_row.get("sha256") != bound["sha256"] or registry_row.get("url") != url
            or registry_row.get("recopyOf")):
        return None
    name = registry_row.get("file")
    if name != bound["sourceId"] + ".html":
        return None
    path = root / "legal-sources" / name
    if not path.is_file() or path.is_symlink():
        return None
    raw = path.read_bytes()
    return raw if hashlib.sha256(raw).hexdigest() == bound["sha256"] and LOST in raw else None


def newlines(raw):
    return raw.replace(b"\r\n", b"\n")


def articles(index, blocks):
    """Extracted text by article label. Repeated labels keep their order under one label."""
    rows = index.passages({"id": "x", "sha256": "", "authority": "", "status": ""}, blocks)
    found = collections.OrderedDict()
    for row in rows:
        text = "\n".join(b.text for b in blocks[row["firstBlock"] - 1:row["lastBlock"]])
        found.setdefault(row["article"] or "(outside articles)", []).append(text)
    return {label: "\n".join(texts) for label, texts in found.items()}


def compare(original, fresh, index=None):
    index = index or load_index()
    try:
        index.decode_archived_html(fresh)
    except (ValueError, LookupError):
        return {"status": "NEW_COPY_UNREADABLE"}
    damaged = index.historical_html(fresh)
    if newlines(damaged.encode()) == newlines(original):
        return {"status": "IDENTICAL_EXCEPT_LOST_CHARACTERS"}
    old_blocks = index.html_blocks(index.historical_html(original))
    new_blocks = index.html_blocks(damaged)
    if [b.text for b in old_blocks] == [b.text for b in new_blocks]:
        return {"status": "SAME_EXTRACTED_TEXT"}
    before, after = articles(index, old_blocks), articles(index, new_blocks)
    result = {"status": "TEXT_CHANGED"}
    for key, labels in (("changedArticles", [x for x in before if x in after and before[x] != after[x]]),
                        ("removedArticles", [x for x in before if x not in after]),
                        ("addedArticles", [x for x in after if x not in before])):
        result[key + "Count"] = len(labels)
        result[key] = [label[:80] for label in labels[:MAX_LABELS]]
    return result


def compact(value):
    """Bounded comparison metadata that may leave the runner; no legal text beyond article labels."""
    if not isinstance(value, dict) or value.get("status") not in STATUSES:
        return None
    result = {"status": value["status"]}
    for key in ("changedArticles", "removedArticles", "addedArticles"):
        labels, count = value.get(key), value.get(key + "Count")
        if (isinstance(labels, list) and len(labels) <= MAX_LABELS and type(count) is int and count >= len(labels)
                and all(isinstance(x, str) and len(x) <= 80 for x in labels)):
            result[key], result[key + "Count"] = labels, count
    return result


def compare_candidate(root, registry, source, fresh, index=None):
    """Comparison of one downloaded candidate that says which damaged copy it re-saves."""
    recopy_of = source.get("recopyOf")
    rows = [r for r in registry if isinstance(recopy_of, dict) and r.get("id") == recopy_of.get("sourceId")]
    original = damaged_original(root, rows[0] if len(rows) == 1 else None, recopy_of, source.get("url"))
    if original is None:
        return {"status": "ORIGINAL_UNAVAILABLE"}
    return compare(original, fresh, index)

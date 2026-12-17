"""Lossless navigation views of remote Factory contracts and immutable responses.

These are deliberately not request validators, review evidence or acceptance decisions.
"""
import argparse
import hashlib
import json
import pathlib
import re

FULL_RESPONSE_THRESHOLD = 8192
SUMMARY_LIMIT = 4096
MAX_FIELDS = 20
MAX_FILES = 8
SCALARS = frozenset({
    "baseCommit", "asOf", "allValid", "matchedPropositions", "eligible", "itemsTruncated",
    "packagesTruncated", "notQueuedTotal", "results", "invalidAssessments",
    "evidenceValidationPerformed", "stagedSubmissions", "confirmedCompleteness",
})


def compact_json(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), sort_keys=True)


def response_summary_path(request_id):
    return f"response-summaries/{request_id}.json"


def canonical_ranges(canonical):
    """Locate top-level and direct result fields in the executor's indent=1 JSON.

    Inclusive, one-based LF line numbers; never interpreted as a complete JSON
    document. A changed serialization format must not yield invented offsets.
    """
    lines = canonical.decode("utf-8").split("\n")
    starts = {1: [], 2: []}
    in_result = False
    result_end = None
    for number, line in enumerate(lines, 1):
        field = re.match(r'^ ("(?:[^"\\]|\\.)*"): ', line)
        if field:
            key = json.loads(field[1])
            starts[1].append((key, number))
            in_result = key == "result" and line.endswith("{")
        elif in_result and line in (" },", " }"):
            result_end = number
            in_result = False
        elif in_result:
            field = re.match(r'^  ("(?:[^"\\]|\\.)*"): ', line)
            if field:
                starts[2].append((json.loads(field[1]), number))
    def ranges(rows, end):
        return {key: [start, rows[i + 1][1] - 1 if i + 1 < len(rows) else end]
                for i, (key, start) in enumerate(rows[:MAX_FIELDS]) if len(key) <= 64}
    return ranges(starts[1], len(lines) - 2), ranges(starts[2], result_end - 1) if result_end else {}


def response_summary(response, canonical):
    """Return bounded navigation metadata for a large canonical response, or None.

    Never remove content from the canonical response. Counts are descriptive only.
    No legal text, findings, attestations, fences or submission payloads are copied.
    """
    if len(canonical) <= FULL_RESPONSE_THRESHOLD:
        return None
    result = response.get("result")
    result = result if isinstance(result, dict) else {}
    files = response.get("files", [])
    errors = response.get("errors", [])
    view = {
        "viewVersion": "1.0.0",
        "requestId": response["requestId"],
        "operation": response["operation"],
        "status": response["status"],
        "requestSha256": response["requestSha256"],
        "executorCommit": response["execution"]["executorCommit"],
        "canonical": {
            "path": f"responses/{response['requestId']}.json",
            "sha256": hashlib.sha256(canonical).hexdigest(),
            "bytes": len(canonical),
        },
        "resultFieldCount": len(result),
        "fileCount": len(files),
        "errorCount": len(errors),
        "notice": "Navigation only. Retrieve all required canonical fields, bindings, diagnostics and evidence before a decision or dependent request.",
    }
    view["responseRanges"], view["resultRanges"] = canonical_ranges(canonical)
    # Bound variable metadata independently of the size and shape of an operation.
    view["resultCounts"] = {
        key: len(value) for key, value in sorted(result.items())[:MAX_FIELDS]
        if len(key) <= 64 and isinstance(value, (list, dict))
    }
    view["selectedScalars"] = {
        key: value for key, value in sorted(result.items())
        if key in SCALARS and (type(value) in (bool, int) or value is None
                              or (isinstance(value, str) and len(value) <= 64))
    }
    view["filePreview"] = [
        item for item in files[:MAX_FILES] if len(item.get("path", "")) <= 200
    ]
    view["errorCodePreview"] = [
        item["code"] for item in errors[:MAX_FILES] if len(item.get("code", "")) <= 80
    ]
    raw = (compact_json(view) + "\n").encode()
    # Preserve the line locators before expendable previews whenever possible.
    for key in ("filePreview", "resultCounts", "selectedScalars", "errorCodePreview",
                "resultRanges", "responseRanges"):
        if len(raw) <= SUMMARY_LIMIT:
            break
        view.pop(key)
        raw = (compact_json(view) + "\n").encode()
    # Invalid request filenames are not expected to need a summary; never block
    # a canonical response even if navigation metadata itself cannot be bounded.
    return raw if len(raw) <= SUMMARY_LIMIT else None


def shared_context_view(files):
    """Optional compact reading view of canonical context Markdown, never a new evidence source.

    Only identical rendered quotations with identical source heading and passage
    IDs are shared across documents. Keep all other lines (including reasons,
    scope, truncation notices and missing evidence). Canonical files are untouched.
    """
    if len(files) < 2:
        return None
    documents = {path: raw.decode("utf-8").split("\n") for path, raw in files.items()}
    occurrences = {}
    for path, lines in documents.items():
        for i in range(4, len(lines)):
            heading, blank, why, gap, quote = lines[i - 4:i + 1]
            if not (heading.startswith("### ") and not blank and why.startswith("Why: ")
                    and not gap and quote.startswith("> ") and len(quote) >= 256):
                continue
            passages = re.search(r"\. Passages: (p-[0-9a-f]{24}(?:, p-[0-9a-f]{24})*)\.", why)
            if passages is None:
                continue
            key = (heading, passages[1], quote)
            occurrences.setdefault(key, []).append((path, i))
    replacements = {}
    duplicates = 0
    for positions in occurrences.values():
        if len({path for path, _ in positions}) < 2:
            continue
        first_path, first_line = positions[0]
        label = f"S{len(replacements) + 1}"
        locator = f"{first_path}:{first_line + 1}"
        replacements[positions[0]] = (
            f"Shared excerpt {label} (canonical {locator}):\n\n"
            + documents[first_path][first_line])
        for pos in positions[1:]:
            replacements[pos] = f"Read identical shared excerpt {label} above (canonical {locator})."
            duplicates += 1
    if not duplicates:
        return None
    parts = ["# Shared legal context (navigation view)\n\n"
             "Read every proposition section and each referenced shared excerpt. Only exactly identical "
             "rendered quotations from the same source and passage IDs are shared. Original context files "
             "remain canonical; their line numbers are one-based. Excerpts and omissions are not proof of "
             "completeness. Retrieve full authoritative passages before deciding or attesting.\n"]
    for path, lines in documents.items():
        parts.append(f"\n---\n\nCanonical context: {path}\n\n"
                     + "\n".join(replacements.get((path, i), line) for i, line in enumerate(lines)))
    raw = "".join(parts).encode("utf-8")
    original_bytes = sum(len(data) for data in files.values())
    if len(raw) >= original_bytes:
        return None
    return raw, {"file": "context/shared.md", "bytes": len(raw), "originalBytes": original_bytes,
                 "bytesSaved": original_bytes - len(raw), "duplicateExcerpts": duplicates}


def render_request_index(schema):
    """Generate an exact line-oriented index from the canonical request schema."""
    operations = schema["properties"]["operation"]["enum"]
    parameters = {}
    for rule in schema["allOf"]:
        operation = rule["if"]["properties"]["operation"]["const"]
        parameter = rule["then"]["properties"]["parameters"]
        expected = {"if": {"properties": {"operation": {"const": operation}}},
                    "then": {"properties": {"parameters": parameter}}}
        if rule != expected:
            raise ValueError(f"unsupported conditional schema for {operation}")
        if operation in parameters:
            raise ValueError(f"duplicate operation {operation}")
        parameters[operation] = parameter
    if set(parameters) != set(operations) or len(operations) != len(parameters):
        raise ValueError("request schema operation/parameter mismatch")
    envelope = {key: value for key, value in schema.items() if key != "allOf"}
    lines = [
        "# Remote request schema — targeted retrieval",
        "",
        "Generated from [request.schema.json](request.schema.json). The canonical schema and executor remain authoritative.",
        "",
        "Read lines 6–9 for the common envelope and operation line map, then the exact operation line. Resolve relative schema references against the canonical schema. Pin all reads to one commit.",
        "```text",
        compact_json(envelope),
        "operation line map: " + " | ".join(f"{op}={12 + i}" for i, op in enumerate(operations)),
        "```",
        "",
        "```text",
    ]
    lines.extend(compact_json({"operation": op, "parameters": parameters[op]}) for op in operations)
    lines.extend(["```", ""])
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="refuse a stale generated index")
    args = parser.parse_args()
    root = pathlib.Path(__file__).resolve().parents[2]
    folder = root / "docs/legal-knowledge/review/remote"
    content = render_request_index(json.loads((folder / "request.schema.json").read_text(encoding="utf-8")))
    target = folder / "request-schema-index.md"
    if args.check:
        if not target.is_file() or target.read_text(encoding="utf-8") != content:
            parser.exit(1, "request schema index is stale; regenerate it\n")
    else:
        target.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    main()

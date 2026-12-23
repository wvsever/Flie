#!/usr/bin/env python3
"""Export a blind review bundle for a set of propositions (ADR 0058 amendment, LR5).

The bundle holds, for each proposition: its JSON without `review` and `secondOpinions` (other reviewers'
conclusions), its digest, the current digests of its material dependencies, and the text of every cited passage
with the neighbouring passages of the same source as context. A reviewer reads this one file instead of searching
the archive, and does not see what other sessions concluded. Standard library only; reads, never writes the corpus.

Usage: legal-review-package.py --ids ID... [--context 1] [--lean] [--checks CHECKS.json] --output FILE.md
       legal-review-package.py --package QUEUE.json --package-id lp-... --output FILE.md
"""
import argparse
import hashlib
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from legalfactory import queue  # noqa: E402

PROP_DIR = ROOT / "docs/legal-knowledge/propositions"
HIDDEN = ("review", "secondOpinions")
MATERIAL = {"DEPENDS_ON", "EXCEPTION_TO", "DEFINES"}


def find(pid):
    path = PROP_DIR / f"{pid}.json"
    if path.is_file():
        return path
    matches = sorted(PROP_DIR.glob(f"{pid}*.json"))
    if len(matches) != 1:
        raise SystemExit(f"cannot resolve {pid}: {len(matches)} matches")
    return matches[0]


def passage_order(sid):
    path = ROOT / "docs/legal-knowledge/generated/passages" / f"{sid}.jsonl"
    if not path.is_file():
        return []
    return [json.loads(line)["id"] for line in path.read_text().splitlines() if line.strip()]


LONG = 6000   # characters; a longer passage is shown as windows around the quotations
WINDOW = 1500


def excerpt(text, quotes):
    """Whole passage when short; otherwise merged windows around each quotation, so reviewers read what matters."""
    if len(text) <= LONG:
        return text
    spans = []
    for q in quotes:
        at = text.find(q)
        if at >= 0:
            spans.append([max(0, at - WINDOW), min(len(text), at + len(q) + WINDOW)])
    if not spans:
        return text[:LONG] + f"\n[... {len(text) - LONG} more characters]"
    spans.sort()
    merged = [spans[0]]
    for s, e in spans[1:]:
        if s <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], e)
        else:
            merged.append([s, e])
    parts = [f"[... {merged[0][0]} characters before]"] if merged[0][0] else []
    for n, (s, e) in enumerate(merged):
        if n:
            parts.append(f"[... {s - merged[n - 1][1]} characters]")
        parts.append(text[s:e])
    if merged[-1][1] < len(text):
        parts.append(f"[... {len(text) - merged[-1][1]} characters after]")
    return "\n".join(parts)


def _passage_window(review, archive, orders, prop, context, any_cited=False):
    """[(sid, passage, cited?)] for one proposition: each cited passage with `context` neighbours, in order, once.

    cited? is true for the passage whose window added it (the original layout); with any_cited, for any passage
    that some evidence item of the proposition cites."""
    out, seen = [], set()
    for ev in prop.get("evidence", []):
        sid, cited = ev["sourceId"], ev["passageId"]
        # setdefault eagerly evaluates its default, even on a cache hit.
        if sid not in orders:
            order = passage_order(sid)
            positions = {}
            for at, passage_id in enumerate(order):
                positions.setdefault(passage_id, at)
            orders[sid] = (order, positions)
        order, positions = orders[sid]
        at = positions.get(cited, -1)
        window = order[max(0, at - context):at + context + 1] if at >= 0 else [cited]
        for pas in window:
            if (sid, pas) not in seen:
                seen.add((sid, pas))
                out.append((sid, pas, pas == cited))
    if not any_cited:
        return out
    cited_set = {(ev["sourceId"], ev["passageId"]) for ev in prop.get("evidence", [])}
    return [(sid, pas, (sid, pas) in cited_set) for sid, pas, _ in out]


def _quotes(prop):
    quotes = {}
    for ev in prop.get("evidence", []):
        quotes.setdefault((ev["sourceId"], ev["passageId"]), []).append(ev.get("quote", ""))
    return quotes


def _passage_text(archive, sid, pas, quotes):
    try:
        text = archive.text(sid, pas)
    except (KeyError, ValueError, OSError) as error:
        return f"[passage not available: {error}]", False
    shown = excerpt(text, [archive.corrected(sid, pas, q) for q in quotes])
    return shown, shown != text


def _dependencies(review, prop):
    deps = {}
    for rel in prop.get("relationships", []):
        if rel.get("type") in MATERIAL:
            try:
                deps[rel["target"]] = review.proposition_digest(review.read(find(rel["target"])))
            except SystemExit as error:
                deps[rel["target"]] = f"UNRESOLVED ({error})"
    return deps


def lean_value(value):
    """The value without empty strings, lists, objects and nulls, and without evidence source hashes (lean bundle)."""
    if isinstance(value, dict):
        out = {}
        for k, v in value.items():
            if k == "sourceSha256":
                continue
            v = lean_value(v)
            if v not in ("", [], {}, None):
                out[k] = v
        return out
    if isinstance(value, list):
        return [lean_value(v) for v in value]
    return value


HEADER = ["# Blind review bundle", "",
          "Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open "
          "`docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these "
          "IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may "
          "contain prior reviewer commentary; never attest blindness after seeing such conclusions.", ""]


def checks_section(checks):
    """Bundle section with check entries the orchestrator ran once for this wave (copy them into `checks`)."""
    return ["## Checks run by the orchestrator", "",
            "The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the "
            "result's `checks` array and do not run the two checks yourself.", "", "```json",
            json.dumps(checks, ensure_ascii=False, indent=1), "```", ""]


def bundle(ids, context=1, lean=False, checks=None, navigation=None):
    """The bundle as Markdown. `lean` prints compact record JSON without empty fields or source hashes, and every
    passage once in a shared section at the end; the default layout is unchanged."""
    review = queue.review_module()
    archive = review.Archive(ROOT)
    orders, out = {}, list(HEADER)
    # Record ranges at construction time, never by interpreting headings inside legal text.
    counted, line = 0, 1

    def next_line():
        nonlocal counted, line
        line += sum(part.count("\n") + 1 for part in out[counted:])
        counted = len(out)
        return line

    if navigation is not None:
        navigation.update({"headerLines": [1, next_line() - 1], "members": [], "passages": []})
    if checks is not None:
        start = next_line()
        out += checks_section(checks)
        if navigation is not None:
            navigation["checksLines"] = [start, next_line() - 1]
    shared = {}  # (sid, passage) -> {"cited": bool, "by": [ids], "quotes": [...]}, in first-seen order
    for pid in ids:
        prop = review.read(find(pid))
        digest = review.proposition_digest(prop)
        deps = _dependencies(review, prop)
        shown = {k: v for k, v in prop.items() if k not in HIDDEN}
        start = next_line() if navigation is not None else None
        out += [f"## {prop['id']}", "", f"- inputSha256: `{digest}`",
                f"- dependencyDigests: `{json.dumps(deps, sort_keys=True)}`"]
        window = _passage_window(review, archive, orders, prop, context, any_cited=lean)
        quotes = _quotes(prop)
        def locate_member():
            if navigation is not None:
                navigation["members"].append({"id": prop["id"], "inputSha256": digest,
                                              "lines": [start, next_line() - 1],
                                              "passages": [[sid, pas] for sid, pas, _ in window]})

        if lean:
            out += ["- passages: " + ", ".join(f"{sid}/{pas} ({'cited' if c else 'context'})" for sid, pas, c in window),
                    "", "```json", json.dumps(lean_value(shown), ensure_ascii=False, separators=(",", ":")), "```", ""]
            locate_member()
            for sid, pas, cited in window:
                entry = shared.setdefault((sid, pas), {"cited": False, "by": [], "quotes": []})
                entry["cited"] = entry["cited"] or cited
                entry["by"].append(prop["id"])
                entry["quotes"] += quotes.get((sid, pas), [])
            continue
        out += ["", "```json", json.dumps(shown, ensure_ascii=False, indent=1), "```", ""]
        locate_member()
        for sid, pas, cited in window:
            passage_start = next_line() if navigation is not None else None
            text, cut = _passage_text(archive, sid, pas, quotes.get((sid, pas), []))
            mark = "cited" if cited else "context"
            if cut:
                mark += "; excerpt; retrieve the complete passage with source.passages"
            out += [f"### {sid} {pas} ({mark})", "", "```text", text.strip(), "```", ""]
            if navigation is not None:
                navigation["passages"].append({"sourceId": sid, "passageId": pas, "members": [prop["id"]],
                                               "lines": [passage_start, next_line() - 1]})
    if lean and shared:
        start = next_line() if navigation is not None else None
        out += ["## Passages", "",
                "Each passage once. Evidence source hashes and empty fields are left out of the records above; "
                "`legal-review.py check` verifies the hashes.", ""]
        if navigation is not None:
            navigation["sharedHeaderLines"] = [start, next_line() - 1]
        for (sid, pas), entry in shared.items():
            passage_start = next_line() if navigation is not None else None
            text, cut = _passage_text(archive, sid, pas, entry["quotes"])
            mark = ("cited" if entry["cited"] else "context") + " by " + ", ".join(entry["by"])
            if cut:
                mark += "; excerpt; retrieve the complete passage with source.passages"
            out += [f"### {sid} {pas} ({mark})", "", "```text", text.strip(), "```", ""]
            if navigation is not None:
                navigation["passages"].append({"sourceId": sid, "passageId": pas, "members": entry["by"],
                                               "lines": [passage_start, next_line() - 1]})
    return "\n".join(out) + "\n"


def with_findings(ids, result_paths):
    """(kept, left out): the IDs that have at least one finding, of any severity, at their current digest in the
    given review results. An improver needs only those (LR5 cost trial, change D)."""
    review = queue.review_module()
    return select_with_findings(ids, result_paths,
                                {pid: review.proposition_digest(review.read(find(pid))) for pid in ids})


def select_with_findings(ids, result_paths, current):
    """with_findings over given current digests {id: sha256}. A blocked item counts as flagged."""
    flagged = set()
    for path in result_paths:
        result = json.loads(pathlib.Path(path).read_text())
        if result.get("phase") == "IMPROVEMENT":
            raise SystemExit(f"{path}: give review results, not an improvement")
        for item in result.get("items", []):
            pid = item.get("propositionId")
            if pid in current and item.get("inputSha256") == current[pid] and item.get("findings"):
                flagged.add(pid)
        for blocked in result.get("blocked", []):
            if blocked.get("propositionId") in current:
                flagged.add(blocked["propositionId"])
    return [i for i in ids if i in flagged], [i for i in ids if i not in flagged]


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--ids", nargs="*", default=[])
    parser.add_argument("--package", help="queue or package JSON file")
    parser.add_argument("--package-id")
    parser.add_argument("--context", type=int, default=1)
    parser.add_argument("--output", required=True)
    parser.add_argument("--index-output", help="optional byte-bound navigation index of the generated bundle")
    parser.add_argument("--lean", action="store_true", help="compact records and each passage once (LR5 cost trial)")
    parser.add_argument("--checks", help="JSON file from `legal-factory.py precheck`: print those check entries for "
                                         "reviewers to copy instead of running the checks")
    parser.add_argument("--with-findings", nargs="+", metavar="RESULT",
                        help="keep only propositions with a finding at their current digest in these review results "
                             "(improver bundles)")
    parser.add_argument("--scope", help="with --ids: derive the package ID from this scope and the members' digests "
                                        "(pilot.package_id, protocol 1.1.0) and print it")
    args = parser.parse_args(argv)
    ids = list(args.ids)
    if args.package:
        data = json.loads(pathlib.Path(args.package).read_text())
        packages = data.get("packages", [data])
        chosen = [p for p in packages if p.get("packageId") == args.package_id] if args.package_id else packages
        for p in chosen:
            ids += [m["id"] if isinstance(m, dict) else m for m in p.get("members", [])]
    if not ids:
        parser.error("no propositions selected")
    if args.with_findings:
        ids, left = with_findings(ids, args.with_findings)
        if left:
            print(f"left out without findings: {' '.join(left)}")
        if not ids:
            parser.error("no selected proposition has a finding")
    checks = json.loads(pathlib.Path(args.checks).read_text()) if args.checks else None
    navigation = {} if args.index_output else None
    data = bundle(ids, args.context, lean=args.lean, checks=checks, navigation=navigation).encode("utf-8")
    pathlib.Path(args.output).write_bytes(data)
    if navigation is not None:
        navigation.update({"viewVersion": "1.0.0", "sha256": hashlib.sha256(data).hexdigest(),
                           "bytes": len(data), "lineCount": data.count(b"\n"),
                           "notice": "Navigation only: one-based inclusive LF lines. Read all assigned records, "
                                     "checks and material evidence; expand excerpts using original sources."})
        pathlib.Path(args.index_output).write_text(json.dumps(navigation, ensure_ascii=False,
                                                             separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{len(ids)} propositions -> {args.output}")
    if args.scope:
        print(derived_package_id(args.scope, ids))


def derived_package_id(scope, ids, protocol_version="1.1.0"):
    """The package ID of an ad-hoc package (re-reviews): the same canonical form as queue packages."""
    from legalfactory import pilot
    review = queue.review_module()
    members = [(pid, review.proposition_digest(review.read(find(pid)))) for pid in ids]
    return pilot.package_id(scope, members, protocol_version)


if __name__ == "__main__":
    main()

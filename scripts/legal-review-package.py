#!/usr/bin/env python3
"""Export a blind review bundle for a set of propositions (ADR 0058 amendment, LR5).

The bundle holds, for each proposition: its JSON without `review` and `secondOpinions` (other reviewers'
conclusions), its digest, the current digests of its material dependencies, and the text of every cited passage
with the neighbouring passages of the same source as context. A reviewer reads this one file instead of searching
the archive, and does not see what other sessions concluded. Standard library only; reads, never writes the corpus.

Usage: legal-review-package.py --ids ID... [--context 1] --output FILE.md
       legal-review-package.py --package QUEUE.json --package-id lp-... --output FILE.md
"""
import argparse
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


def bundle(ids, context=1):
    review = queue.review_module()
    archive = review.Archive(ROOT)
    orders, out = {}, ["# Blind review bundle", "",
                       "Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open "
                       "`docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these "
                       "IDs before your own assessment is written.", ""]
    for pid in ids:
        prop = review.read(find(pid))
        digest = review.proposition_digest(prop)
        deps = {}
        for rel in prop.get("relationships", []):
            if rel.get("type") in MATERIAL:
                try:
                    deps[rel["target"]] = review.proposition_digest(review.read(find(rel["target"])))
                except SystemExit as error:
                    deps[rel["target"]] = f"UNRESOLVED ({error})"
        shown = {k: v for k, v in prop.items() if k not in HIDDEN}
        out += [f"## {prop['id']}", "", f"- inputSha256: `{digest}`",
                f"- dependencyDigests: `{json.dumps(deps, sort_keys=True)}`", "", "```json",
                json.dumps(shown, ensure_ascii=False, indent=1), "```", ""]
        seen = set()
        quotes = {}
        for ev in prop.get("evidence", []):
            quotes.setdefault((ev["sourceId"], ev["passageId"]), []).append(ev.get("quote", ""))
        for ev in prop.get("evidence", []):
            sid, cited = ev["sourceId"], ev["passageId"]
            order = orders.setdefault(sid, passage_order(sid))
            at = order.index(cited) if cited in order else -1
            window = order[max(0, at - context):at + context + 1] if at >= 0 else [cited]
            for pas in window:
                if (sid, pas) in seen:
                    continue
                seen.add((sid, pas))
                try:
                    text = archive.text(sid, pas)
                except (KeyError, ValueError, OSError) as error:
                    text = f"[passage not available: {error}]"
                mark = "cited" if pas == cited else "context"
                shown_text = excerpt(text, quotes.get((sid, pas), []))
                if shown_text != text:
                    mark += f", excerpt; full text: grep docs/legal-knowledge/generated/sources/{sid}.md"
                out += [f"### {sid} {pas} ({mark})", "", "```text", shown_text.strip(), "```", ""]
    return "\n".join(out) + "\n"


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--ids", nargs="*", default=[])
    parser.add_argument("--package", help="queue or package JSON file")
    parser.add_argument("--package-id")
    parser.add_argument("--context", type=int, default=1)
    parser.add_argument("--output", required=True)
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
    pathlib.Path(args.output).write_text(bundle(ids, args.context))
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

"""Conservative, offline source dependency discovery; never a legal-force or readiness verdict."""
import argparse
import collections
import hashlib
import importlib.util
import json
import os
import pathlib
import re
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
INDEX = ROOT / "scripts/legal-index.py"
SPEC = importlib.util.spec_from_file_location("dependency_legal_index", INDEX)
idx = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = idx
SPEC.loader.exec_module(idx)
AUTHORITIES = {"LEGISLATION", "CAO"}
MONTHS = {}
for names in ("januari februari maart april mei juni juli augustus september oktober november december",
              "janvier février mars avril mai juin juillet août septembre octobre novembre décembre",
              "january february march april may june july august september october november december",
              "januar februar märz april mai juni juli august september oktober november dezember"):
    MONTHS.update({m: i for i, m in enumerate(names.split(), 1)})
DATE = r"(\d{1,2})(?:er|e|st|nd|rd|th|\.)?\s+(" + "|".join(MONTHS) + r")\s+([12]\d{3})"
KINDS = {
    "royal-decree": r"koninklijk besluit|arrêté royal|royal decree|königlicher erlass",
    "ministerial": r"ministerieel besluit|arrêté ministériel|ministerial (?:decree|order)",
    "regional-decree": r"besluit van de (?:vlaamse|waalse|brusselse) regering|arrêté du gouvernement|(?:flemish|walloon|brussels) government decree",
    "act": r"programmawet|wet|loi|act|law|gesetz",
    "decree": r"decreet|décret|dekret|decree",
    "ordinance": r"ordonnantie|ordonnance|ordinance",
    "cao": r"collectieve arbeidsovereenkomst|convention collective de travail|collective (?:labour )?agreement|cao|cct",
}
DATED = re.compile(r"\b(" + "|".join("(?:" + x + ")" for x in KINDS.values()) +
                   r")\s+(?:van|du|de|of|vom)\s+" + DATE, re.I)
EU = re.compile(r"\b(regulation|règlement|verordening|verordnung|directive|richtlijn|richtlinie|decision|décision|besluit)"
                r"(?:\s+(?:delegated|implementing|délégué|d'exécution|gedelegeerde|uitvoerings))?"
                r"\s*(?:\((?:EU|UE|EG|EC|CE|EEC|CEE)\)\s*)?(?:n[°o.]?\s*)?"
                r"(\d{2,4})/(\d{1,4})(?:/(EU|UE|EG|EC|CE|EEC|CEE))?", re.I)
CAO = re.compile(r"\b(?:cao|cct|collectieve arbeidsovereenkomst|convention collective de travail|collective (?:labour )?agreement)"
                 r"\s+(?:n(?:r|o|°)\.?\s*)?(\d+(?:bis|ter)?)\b", re.I)
PROVISION = re.compile(r"\b(art(?:ikel(?:en)?|icles?|\.?)|annex(?:e|es)?|bijlage[n]?|anhang)\s+"
                       r"([IVXLCDM]+(?:\.\d+)?|\d+(?:[./-]\d+)*(?:bis|ter|quater|[a-z])?)"
                       r"(?:\s*(§\s*\d+(?:er|bis)?))?(?![\w./-])", re.I)
CUES = {
    "AMENDS": r"wijzig\w*|modifi\w*|amend\w*|änder\w*",
    "REPLACES": r"vervang\w*|remplac\w*|replac\w*|ersetz\w*",
    "REPEALS": r"opgeheven|opheffing|abrog\w*|repeal\w*|aufgehoben",
    "IMPLEMENTS": r"ter uitvoering van|in uitvoering van|en exécution de|portant exécution|implement\w*|transpos\w*|omzetting",
    "COMMENCEMENT": r"in werking tre\w*|treedt in werking|entrée en vigueur|entre en vigueur|enter\w* into force|inkrafttreten",
    "APPLICATION": r"van toepassing (?:met ingang|vanaf)|s'applique à partir|applicable à partir|shall apply from|applies from",
    "TRANSITIONAL": r"overgangsbepaling\w*|overgangsregeling\w*|disposition[s]? transitoire[s]?|transitional|übergangsbestimmung\w*",
    "DEFINITION": r"wordt verstaan|verstaan onder|on entend par|au sens de|in de zin van|means|as defined in|im sinne",
    "DELEGATED_ACT": r"gedelegeerd\w*|délégué\w*|delegated",
    "IMPLEMENTING_ACT": r"uitvoeringshandeling\w*|uitvoeringsverordening\w*|acte[s]? d.exécution|règlement d.exécution|implementing act|implementing regulation",
    "EXCEPTION": r"onverminderd|in afwijking van|behoudens|met uitzondering van|sans préjudice|par dérogation|à l.exception|subject to|notwithstanding",
}
CUES = {k: re.compile(r"\b(?:" + v + r")\b", re.I) for k, v in CUES.items()}
OPERATIVE = re.compile(r"\b(?:overeenkomstig|bedoeld in|conformément à|visé à|prévu à|pursuant to|in accordance with|referred to in|gemäß)\b", re.I)
EXTERNAL = re.compile(r"^\s*(?:,?\s*§\s*\d+\s*)?(?:van (?:de|het)|du|de la|de l['’]|of the|des)\b", re.I)


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def identities(text):
    """Literal instrument references; no fuzzy title match or guessed version."""
    out = []
    for m in DATED.finditer(text):
        kind = next(k for k, v in KINDS.items() if re.fullmatch(v, m[1], re.I))
        key = f"{kind}:{m[4]}-{MONTHS[m[3].lower()]:02}-{int(m[2]):02}"
        out.append((m.start(), m.end(), key))
    for m in EU.finditer(text):
        k = ("regulation" if m[1].lower() in {"regulation", "règlement", "verordening", "verordnung"}
             else "directive" if m[1].lower() in {"directive", "richtlijn", "richtlinie"} else "decision")
        a, b = m[2], m[3]
        # Preserve historical numbering order; do not guess a two-digit year.
        out.append((m.start(), m.end(), f"eu-{k}:{a}/{b}"))
    for m in CAO.finditer(text):
        out.append((m.start(), m.end(), "cao-number:" + m[1].lower()))
    return sorted(out)


def alias_index(sources):
    aliases = collections.defaultdict(set)
    for s in sources:
        if s["authority"] not in AUTHORITIES:
            continue
        # The first instrument in a title is its own identity only if the title starts with it
        # (or a jurisdiction qualifier); never index later citations in amending titles.
        title = s.get("title", "")
        for start, _, key in identities(title):
            prefix = title[:start].strip().lower()
            if prefix in {"", "the", "belgian", "federal", "national", "eu", "flemish", "walloon", "brussels"}:
                aliases[key].add(s["id"])
    return aliases


def scan_passage(row, text):
    # A passage can span multiple clauses; semicolons/newlines limit cue association.
    # Do not cut at article abbreviations or decimal numbers.
    edges = []
    for clause in re.split(r"[;\n]|(?<=[.!?])\s+(?=[A-ZÀ-Ü])", text):
        refs = identities(clause)
        provisions = list(PROVISION.finditer(clause))
        cues = [k for k, regex in CUES.items() if regex.search(clause)]
        # Literal citation and relationship semantics are independent. Multiple cues
        # or instruments leave the relationship assignment uncertain.
        refs_with_locator = []
        attached = set()
        for start, end, key in refs:
            previous = [p for p in provisions if p.end() <= start and
                        EXTERNAL.match(clause[p.end():start]) and start - p.end() < 80]
            p = previous[-1] if previous else None
            if p:
                attached.add(p.start())
            refs_with_locator.append((start, end, key, p.group(0) if p else None))
        for p in provisions:
            if p.start() in attached:
                continue
            # Article heading is not a self-reference.
            if p.start() == 0 and p.group(0).casefold().rstrip(".") == row.get("article", "").casefold().rstrip("."):
                continue
            suffix = clause[p.end():]
            external = bool(EXTERNAL.match(suffix))
            refs_with_locator.append((p.start(), p.end(), None if external else "self", p.group(0)))
        if not refs_with_locator and cues:
            # Date/definition/transition clauses without a named instrument still
            # matter as provision-level signals, not guessed external instruments.
            refs_with_locator.append((0, len(clause), "self", None))
        for start, end, key, locator in refs_with_locator:
            types = cues or ["ANNEX_REFERENCE" if locator and re.match(r"annex|bijlage|anhang", locator, re.I)
                             else "ARTICLE_REFERENCE" if locator else "SOURCE_REFERENCE"]
            for kind in types:
                explicit = bool(key and (key != "self" or locator) and len(types) == 1
                                and (len(refs_with_locator) == 1 or not cues))
                operative = bool(cues or OPERATIVE.search(clause))
                edges.append({"from": {"sourceId": row["source"], "sourceSha256": row["sourceSha256"],
                                       "passageId": row["id"], "article": row.get("article"),
                                       "paragraph": row.get("paragraph"), "versionId": row.get("versionId"),
                                       "locator": row.get("locator")},
                              "targetKey": key, "targetProvision": locator, "relationship": kind,
                              "basis": "EXPLICIT" if explicit else "INFERRED_OR_UNCERTAIN",
                              "confidence": "HIGH" if explicit and not cues else "MEDIUM" if explicit else "LOW",
                              "materiality": "POTENTIALLY_MATERIAL" if operative else "UNKNOWN",
                              "evidence": {"quote": clause, "citation": clause[start:end]}})
    return edges


def scan_source(root, source, cache):
    path = root / "legal-sources" / source["file"]
    # Verify archive bytes even on cache hits, rather than trusting stale registry metadata.
    actual = digest(path.read_bytes())
    if actual != source["sha256"]:
        raise ValueError("archive digest mismatch")
    fingerprint = digest(pathlib.Path(__file__).read_bytes() + idx.extractor_digest().encode()
                         + (idx.pdftotext_version() if path.suffix.lower() == ".pdf" else b""))
    key = digest(encode([source["id"], actual, fingerprint, source["authority"], source["status"]]).encode())
    target = cache / (key + ".json")
    try:
        stored = json.loads(target.read_text(encoding="utf-8"))
        if stored["key"] == key:
            return stored["edges"], stored["state"], True
    except (OSError, ValueError, KeyError, TypeError):
        pass
    blocks, _, state = idx.load_source(root, source)
    edges = []
    for row in idx.passages(source, blocks):
        for block in blocks[row["firstBlock"] - 1:row["lastBlock"]]:
            if not block.heading:
                edges.extend(scan_passage(row, block.text))
    if state == "EXTRACTED":
        cache.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=cache, delete=False, mode="w", encoding="utf-8") as f:
            json.dump({"key": key, "edges": edges, "state": state}, f, ensure_ascii=False)
        os.replace(f.name, target)
    return edges, state, False


def resolve(edge, aliases, sources):
    key = edge["targetKey"]
    ids = ([edge["from"]["sourceId"]] if key == "self" else sorted(aliases.get(key, ())))
    # Multiple copies may represent different versions; do not pick one.
    status = ("UNRESOLVED_SOURCE_IDENTITY" if not key or len(ids) > 1 else
              "TARGET_NOT_IN_REGISTRY" if not ids else
              "TARGET_NOT_ARCHIVED" if not sources[ids[0]].get("file") else "RESOLVED_SOURCE")
    out = dict(edge, target={"sourceId": ids[0] if len(ids) == 1 else None,
                            "candidateSourceIds": ids, "provision": edge["targetProvision"],
                            "resolution": status})
    out["id"] = "sd-" + digest(encode(edge).encode())[:24]
    return out


def project(edges, propositions):
    """Candidate routing, not mandatory dependencies: bind exact passage AND source digest."""
    by_passage = collections.defaultdict(list)
    by_target = collections.defaultdict(list)
    for e in edges:
        origin = e["from"]
        by_passage[(origin["sourceId"], origin["sourceSha256"], origin["passageId"])].append(e)
        if e["target"]["sourceId"] and e["relationship"] in {"AMENDS", "REPLACES", "REPEALS", "IMPLEMENTS"}:
            by_target[e["target"]["sourceId"]].append(e)
    results = []
    for p in propositions:
        found = {}
        for evidence in p.get("evidence", []):
            sid = evidence.get("sourceId")
            key = (sid, evidence.get("sourceSha256"), evidence.get("passageId"))
            for e in by_passage.get(key, []):
                quote = evidence.get("quote", "")
                direct = bool(quote and e["evidence"]["citation"] in quote and e["materiality"] == "POTENTIALLY_MATERIAL")
                found[e["id"]] = {"edgeId": e["id"], "evidenceId": evidence.get("id"),
                                  "materiality": "REVIEW_MATERIAL_CANDIDATE" if direct else "UNKNOWN",
                                  "basis": "CITED_PASSAGE"}
            for e in by_target.get(sid, []):
                found.setdefault(e["id"], {"edgeId": e["id"], "evidenceId": evidence.get("id"),
                                           "materiality": "UNKNOWN", "basis": "INBOUND_INSTRUMENT_REFERENCE"})
        results.append({"propositionId": p["id"], "candidates": [found[k] for k in sorted(found)]})
    return results


def discover(root=ROOT, source_ids=None, proposition_ids=None):
    root = pathlib.Path(root)
    registry = root / "docs/legal-knowledge/generated/sources.jsonl"
    sources = {s["id"]: s for s in map(json.loads, registry.read_text(encoding="utf-8").splitlines())}
    aliases = alias_index(sources.values())
    diagnostics, edges, counts = [], {}, collections.Counter()
    for sid, s in sorted(sources.items()):
        if s["authority"] not in AUTHORITIES or (source_ids is not None and sid not in source_ids):
            continue
        if not s.get("file") or not s.get("sha256"):
            diagnostics.append({"sourceId": sid, "code": "SOURCE_NOT_ARCHIVED"})
            continue
        try:
            candidates, state, hit = scan_source(root, s, root / ".cache/legal-context/dependencies")
            counts["reused" if hit else "analysed"] += 1
        except (OSError, ValueError) as err:
            diagnostics.append({"sourceId": sid, "code": "SOURCE_SCAN_FAILED", "detail": str(err)})
            continue
        if state != "EXTRACTED":
            diagnostics.append({"sourceId": sid, "code": state})
        for candidate in candidates:
            edge = resolve(candidate, aliases, sources)
            edges[edge["id"]] = edge
    ordered = [edges[k] for k in sorted(edges)]
    for e in ordered:
        if e["target"]["resolution"] != "RESOLVED_SOURCE":
            diagnostics.append({"edgeId": e["id"], "sourceId": e["from"]["sourceId"],
                                "code": e["target"]["resolution"]})
    props = []
    if proposition_ids is not None:
        for pid in proposition_ids:
            p = root / "docs/legal-knowledge/propositions" / (pid + ".json")
            props.append(json.loads(p.read_text(encoding="utf-8")))
    return {"schemaVersion": "1.0.0", "registrySha256": digest(registry.read_bytes()),
            "scope": sorted(source_ids) if source_ids is not None else "ALL_LEGISLATION_AND_CAO",
            "edges": ordered, "diagnostics": diagnostics, "propositions": project(ordered, props),
            "processing": dict(counts), "note": "Mechanical candidates only; no dependency or absence is legally established."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=pathlib.Path, default=ROOT)
    parser.add_argument("--source", action="append")
    parser.add_argument("--proposition", action="append")
    parser.add_argument("--output", type=pathlib.Path, required=True)
    args = parser.parse_args()
    args.output.write_text(encode(discover(args.root, args.source, args.proposition)) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()

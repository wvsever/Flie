"""Conservative, offline source dependency discovery; never a legal-force or readiness verdict."""
import argparse
import collections
import datetime
import hashlib
import importlib.util
import json
import os
import pathlib
import re
import sys
import tempfile
from urllib.parse import parse_qs, urlsplit

ROOT = pathlib.Path(__file__).resolve().parents[2]
# This file is also invoked directly by the dependency discovery workflow.
if str(ROOT / "scripts") not in sys.path:
    sys.path.insert(0, str(ROOT / "scripts"))
from legalfactory import sourcecoverage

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
    "regional-decree": r"besluit van de (?:vlaamse|waalse|brusselse) regering|arrêté du gouvernement(?: wallon| flamand| bruxellois)?|(?:flemish|walloon|brussels) government decree",
    "act": r"programmawet|wet|loi|act|law|gesetz",
    "decree": r"decreet|décret|dekret|decree",
    "ordinance": r"ordonnantie|ordonnance|ordinance",
    "cao": r"collectieve arbeidsovereenkomst|convention collective de travail|collective (?:labour )?agreement|cao|cct",
}
DATED = re.compile(r"\b(" + "|".join("(?:" + x + ")" for x in KINDS.values()) +
                   r")\s+(?:van|du|de|of|vom)\s+" + DATE, re.I)
EU = re.compile(r"\b(?:gedelegeerde\s+|uitvoerings)?(regulation|règlement|verordening|verordnung|directive|richtlijn|richtlinie|decision|décision|besluit)"
                r"(?:\s+(?:delegated|implementing|délégué|d'exécution|gedelegeerde|uitvoerings))?"
                r"\s*(?:\((?:EU|UE|EG|EC|CE|EEC|CEE)\)\s*)?(?:n[°o.]?\s*)?"
                r"(\d{2,4})/(\d{1,4})(?:/(EU|UE|EG|EC|CE|EEC|CEE))?", re.I)
CAO = re.compile(r"\b(?:cao|cct|collectieve arbeidsovereenkomst|convention collective de travail|collective (?:labour )?agreement)"
                 r"\s+(?:n(?:r|o|°)\.?\s*)?(\d+(?:bis|ter)?)\b", re.I)
# Sector agreements have many same-day registrations, even within one PC.
# A dated citation and a deposit identifier are different kinds of evidence.
SECTOR_VALUE = r"\d{3}(?:\.\d{2})?"
SECTOR_PREFIX = re.compile(r"\b(?:PC|PSC|CP|SCP)\s+(" + SECTOR_VALUE + r")\s+$", re.I)
SECTOR_TITLE = re.compile(r"^(?:PC|PSC|CP|SCP)\s+(" + SECTOR_VALUE + r")\s+"
                          r"(?:cao|cct|collective agreement|agreement|collectieve arbeidsovereenkomst|"
                          r"convention collective de travail)\s+(?:of|van|du|de)\s+" + DATE, re.I)
REGISTRATION = re.compile(r"(?<![\w/])(\d{4,6})\s*/\s*CO\s*/\s*(" + SECTOR_VALUE +
                          r")(?![\w/]|\.\d)", re.I)
DEPOSIT_TITLE = re.compile(r"\(\s*deposit\s+(\d{4,6})\s*(?:[,)]|$)", re.I)


def dated_key(kind, day, month, year):
    return f"{kind}:{year}-{MONTHS[month.lower()]:02}-{int(day):02}"


def registration_key(number, sector):
    return f"cao-registration:{number}/co/{sector}"


def sector_date_key(key, sector):
    return f"{key}:sector:{sector}"


def direct_registration(text, end):
    """Only an immediately parenthesized identifier qualifies this date.

    A later registration in the same clause may identify the amending
    agreement, not the earlier agreement named as the amendment target.
    """
    prefix = re.match(r"\s*\(\s*", text[end:])
    if prefix:
        number = REGISTRATION.match(text, end + prefix.end())
        if number and re.match(r"\s*\)", text[number.end():]):
            return number
    return None


PROVISION = re.compile(r"\b(art(?:ikel(?:en)?|icles?|\.?)|annex(?:e|es)?|bijlage[n]?|anhang)\s+"
                       r"([IVXLCDM]+(?:\.\d+)?|\d+(?:[./-]\d+)*(?:bis|ter|quater|[a-z])?)"
                       r"(?:\s*,?\s*(§\s*\d+(?:er|bis)?))?(?![\w/-]|\.[\w])", re.I)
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
# A reference can carry paragraph/ordinal qualifiers before its instrument name.
# Keep these qualifiers within the citation, not as evidence of a self-reference.
PROVISION_QUALIFIERS = r"(?:\s*,?\s*(?:§\s*\d+(?:er|bis)?|[a-z]+(?:de|ste)\s+lid|lid\s+\d+(?:bis|ter)?|\d+[°º]))*"
EXTERNAL = re.compile(r"^" + PROVISION_QUALIFIERS +
                      r"\s*,?\s*(?:van (?:de|het)|du|de la|de l['’]|of the|des)\b\s*", re.I)
COORDINATED = re.compile(PROVISION_QUALIFIERS +
                         r"\s*(?:,\s*(?:(?:en|of|et|ou|and|or)\s+)?|(?:en|of|et|ou|and|or)\s+)\s*", re.I)
# Instrument-first references use an explicit punctuation boundary, not a
# nearest-instrument heuristic. An explicit self qualifier takes precedence.
INSTRUMENT_FIRST = re.compile(r"\s*[,:]\s*")
SELF_QUALIFIER = re.compile(r"^" + PROVISION_QUALIFIERS +
                            r"\s*,?\s*(?:van (?:dit|deze)|du présent|de la présente|of this|dieses|dieser)\b", re.I)


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


NUMAC = re.compile(r"\bNUMAC\s*[:=]?\s*(\d{4}[A-Za-z0-9]\d{5})\b", re.I)
CELEX_VALUE = r"(?:3\d{4}[RLD]\d{4}|0\d{4}[RLD]\d{4}-\d{8})"
CELEX = re.compile(r"\bCELEX\s*[:=]?\s*(" + CELEX_VALUE + r")(?![\w(-])", re.I)
PUBLISHER_URL = re.compile(
    r"https://(?:www\.)?ejustice\.just\.fgov\.be/eli/[^\s<>\"';,]+|"
    r"https://(?:eur-lex\.europa\.eu|publications\.europa\.eu)/[^\s<>\"';,]+", re.I)


def publisher_key(url):
    """Exact identifiers from supported official URL forms, not fuzzy title aliases."""
    u = urlsplit(url)
    if u.scheme != "https" or u.username or u.password:
        return None
    if u.hostname in {"www.ejustice.just.fgov.be", "ejustice.just.fgov.be"}:
        identity = sourcecoverage.instrument({"authority": "LEGISLATION", "url": url})
        if identity:
            return "numac:" + identity.rsplit(":", 1)[-1]
    if u.hostname in {"eur-lex.europa.eu", "publications.europa.eu"}:
        candidates = parse_qs(u.query).get("uri", []) + [u.path.rstrip("/").rsplit("/", 1)[-1]]
        for candidate in candidates:
            m = re.fullmatch(r"(?:CELEX:)?(" + CELEX_VALUE + r")", candidate, re.I)
            if m:
                return "celex:" + m[1].upper()
        m = re.fullmatch(r"/eli/(reg|dir|dec)/(\d{4})/(\d{1,4})/oj(?:/[a-z]{3})?/?", u.path, re.I)
        if m:
            return "celex:3" + m[2] + {"reg": "R", "dir": "L", "dec": "D"}[m[1].lower()] + m[3].zfill(4)
    return None


def identities(text):
    """Literal instrument references; no fuzzy title match or guessed version."""
    out = []
    url_spans = []
    for m in PUBLISHER_URL.finditer(text):
        literal = m[0].rstrip(".)]")
        end = m.start() + len(literal)
        url_spans.append((m.start(), end))
        key = publisher_key(literal)
        if key:
            out.append((m.start(), end, key))
    for regex, prefix in ((NUMAC, "numac:"), (CELEX, "celex:")):
        for m in regex.finditer(text):
            if not any(start <= m.start() < end for start, end in url_spans):
                out.append((m.start(), m.end(), prefix + m[1].upper()))
    qualified_registrations = set()
    for m in DATED.finditer(text):
        kind = next(k for k, v in KINDS.items() if re.fullmatch(v, m[1], re.I))
        key = dated_key(kind, m[2], m[3], m[4])
        start, end = m.start(), m.end()
        if kind == "cao":
            sector = SECTOR_PREFIX.search(text[:start])
            if sector:
                key = sector_date_key(key, sector[1])
                start = sector.start()
            registration = direct_registration(text, end)
            if registration:
                key += ":" + registration_key(*registration.groups())
                end = registration.end() + re.match(r"\s*\)", text[registration.end():]).end()
                qualified_registrations.add(registration.start())
        out.append((start, end, key))
    for m in REGISTRATION.finditer(text):
        if m.start() not in qualified_registrations:
            out.append((m.start(), m.end(), registration_key(*m.groups())))
    for m in EU.finditer(text):
        k = ("regulation" if m[1].lower() in {"regulation", "règlement", "verordening", "verordnung"}
             else "directive" if m[1].lower() in {"directive", "richtlijn", "richtlinie"} else "decision")
        a, b = m[2], m[3]
        # Preserve historical numbering order; do not guess a two-digit year.
        out.append((m.start(), m.end(), f"eu-{k}:{a}/{b}"))
    for m in CAO.finditer(text):
        # A deposit ID following CAO is not a national agreement number.
        if REGISTRATION.match(text, m.start(1)):
            continue
        out.append((m.start(), m.end(), "cao-number:" + m[1].lower()))
    return sorted(out)


def alias_index(sources, manifest_rows=()):
    aliases = collections.defaultdict(set)
    registered = {row["id"]: row for row in manifest_rows}
    for s in sources:
        if s["authority"] not in AUTHORITIES:
            continue
        # Bind official URL aliases to the same registered archive snapshot.
        row = registered.get(s["id"])
        if (row and row.get("authority") == s["authority"]
                and row.get("sha256") == s.get("sha256")
                and row.get("file") == s.get("file")):
            key = publisher_key(row.get("url") or "")
            if key:
                aliases[key].add(s["id"])
        # The first instrument in a title is its own identity only if the title starts with it
        # (or a jurisdiction qualifier); never index later citations in amending titles.
        title = s.get("title", "")
        # A leading sector-qualified CAO title names its own agreement.
        # Never alias dates/registrations of instruments named later in
        # amendment titles. Registration aliases require explicit deposit
        # metadata, an immediate parenthesized identifier, or a single
        # parenthesized identifier before any other dated instrument.
        sector_title = SECTOR_TITLE.match(title) if s["authority"] == "CAO" else None
        if sector_title:
            sector = sector_title[1]
            date = dated_key("cao", *sector_title.groups()[1:])
            scoped = sector_date_key(date, sector)
            aliases[date].add(s["id"])
            aliases[scoped].add(s["id"])
            tail = title[sector_title.end():]
            deposits = list(DEPOSIT_TITLE.finditer(tail))
            numbers = list(REGISTRATION.finditer(tail))
            registration = direct_registration(title, sector_title.end())
            number = None
            if (len(deposits) == 1 and not numbers):
                number = deposits[0][1]
            elif registration and registration[2] == sector:
                number = registration[1]
            elif (not deposits and len(numbers) == 1 and numbers[0][2] == sector
                  and re.search(r"\(\s*$", tail[:numbers[0].start()])
                  and re.match(r"\s*[,)]", tail[numbers[0].end():])
                  and not dates_in(tail[:numbers[0].start()])):
                number = numbers[0][1]
            if number is not None:
                registered_key = registration_key(number, sector)
                for key in (registered_key, date + ":" + registered_key,
                            scoped + ":" + registered_key):
                    aliases[key].add(s["id"])
            continue
        for start, _, key in identities(title):
            prefix = title[:start].strip().lower()
            if (not key.startswith(("numac:", "celex:", "cao-registration:"))
                    and prefix in {"", "the", "belgian", "federal", "national", "eu", "flemish", "walloon", "brussels"}):
                aliases[key].add(s["id"])
    return aliases


def dates_in(text):
    dates = set()
    for m in re.finditer(DATE, text, re.I):
        try:
            dates.add(datetime.date(int(m[3]), MONTHS[m[2].lower()], int(m[1])).isoformat())
        except ValueError:
            continue
    for m in re.finditer(r"\b[12]\d{3}-\d{2}-\d{2}\b", text):
        try:
            dates.add(datetime.date.fromisoformat(m[0]).isoformat())
        except ValueError:
            continue
    return sorted(dates)


def jurisdiction(source):
    # This is an identity hint, not a legal applicability determination.
    title = source.get("title", "").casefold()
    if re.match(r"(?:the )?(?:flemish|walloon|brussels|german-speaking)\b", title):
        return "REGIONAL_OR_COMMUNITY"
    if re.match(r"(?:the )?(?:royal decree|federal|belgian act)\b", title):
        return "FEDERAL"
    if re.match(r"(?:regulation|directive|decision)\b", title) and EU.match(title):
        return "EU"
    return "UNKNOWN"


def coordinated_provisions(clause, provisions, index):
    """Only propagate an instrument across an explicit uninterrupted provision list."""
    first = index
    while first and COORDINATED.fullmatch(
            clause[provisions[first - 1].end():provisions[first].start()]):
        first -= 1
    return provisions[first:index + 1]


def scan_passage(row, text):
    # A passage can span multiple clauses; semicolons/newlines limit cue association.
    # Do not cut at article abbreviations or decimal numbers.
    edges = []
    for clause in re.split(r"[;\n]|(?<!Art\.)(?<!art\.)(?<=[.!?])\s+(?=[A-ZÀ-Ü])", text):
        refs = identities(clause)
        provisions = list(PROVISION.finditer(clause))
        cues = [k for k, regex in CUES.items() if regex.search(clause)]
        # Literal citation and relationship semantics are independent. Multiple cues
        # or instruments leave the relationship assignment uncertain.
        refs_with_locator = []
        attached = set()
        external_members = set()
        for i, p in enumerate(provisions):
            if EXTERNAL.match(clause[p.end():]):
                external_members.update(member.start() for member in
                                        coordinated_provisions(clause, provisions, i))
        for start, end, key in refs:
            # Attach only when the literal instrument follows directly. An extra
            # name or abbreviation (e.g. KLIP-) cannot be proved by a date alone.
            previous = [i for i, p in enumerate(provisions) if p.end() <= start and
                        EXTERNAL.fullmatch(clause[p.end():start]) and start - p.end() < 80]
            if previous:
                for p in coordinated_provisions(clause, provisions, previous[-1]):
                    attached.add(p.start())
                    refs_with_locator.append((start, end, key, p.group(0)))
            else:
                # A dated/numbered instrument followed directly by a locator
                # also forms an explicit citation (e.g. a preamble). A compound
                # name such as EXAMPLE-decreet is not a verified date alias.
                following = [i for i, p in enumerate(provisions) if end <= p.start()
                             and INSTRUMENT_FIRST.fullmatch(clause[end:p.start()])]
                if following:
                    i = following[0]
                    members = [provisions[i]]
                    for p in provisions[i + 1:]:
                        if not COORDINATED.fullmatch(clause[members[-1].end():p.start()]):
                            break
                        members.append(p)
                    # A trailing qualifier may bind the whole list to a different
                    # instrument (or explicitly to this instrument). Do not
                    # overwrite that stronger evidence with the preceding name.
                    suffix = clause[members[-1].end():]
                    if (not EXTERNAL.match(suffix) and not SELF_QUALIFIER.match(suffix)
                            and not any(p.start() in attached or p.start() in external_members
                                        for p in members)):
                        target_key = None if start and clause[start - 1] in "-‐‑–" else key
                        for p in members:
                            attached.add(p.start())
                            refs_with_locator.append((start, p.end(), target_key, p.group(0)))
                        continue
                refs_with_locator.append((start, end, key, None))
        for p in provisions:
            if p.start() in attached:
                continue
            # Article heading is not a self-reference.
            if p.start() == 0 and p.group(0).casefold().rstrip(".") == row.get("article", "").casefold().rstrip("."):
                continue
            refs_with_locator.append((p.start(), p.end(),
                                      None if p.start() in external_members else "self", p.group(0)))
        if not refs_with_locator and cues:
            # Date/definition/transition clauses without a named instrument still
            # matter as provision-level signals, not guessed external instruments.
            refs_with_locator.append((0, len(clause), "self", None))
        for start, end, key, locator in refs_with_locator:
            # A bare registration is identity evidence, not proof that the
            # agreement it identifies is the subject of nearby amendment cues.
            types = (["SOURCE_REFERENCE"] if key and key.startswith("cao-registration:") and not locator else
                     cues or ["ANNEX_REFERENCE" if locator and re.match(r"annex|bijlage|anhang", locator, re.I)
                              else "ARTICLE_REFERENCE" if locator else "SOURCE_REFERENCE"])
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
                              "mentionedDates": dates_in(clause) if kind in {"COMMENCEMENT", "APPLICATION", "TRANSITIONAL"} else [],
                              "evidence": {"quote": clause, "citation": clause[start:end]}})
    return edges


def scan_source(root, source, cache):
    path = root / "legal-sources" / source["file"]
    # Verify archive bytes even on cache hits, rather than trusting stale registry metadata.
    raw = path.read_bytes()
    actual = digest(raw)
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
    if path.suffix.lower() == ".html":
        # Strictly decoded evidence may only reuse existing passage ranges
        # when the correction does not change their structural identity.
        # Fail explicitly rather than present corrupt text or new locators.
        blocks = idx.dependency_html_blocks(raw, source)
        state = "EXTRACTED" if blocks else "MANUAL_REVIEW"
    else:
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


def paragraph_key(value):
    return re.sub(r"\s+", "", value or "").casefold()


def provision_catalog(root, source):
    """Candidate locators bound to the indexed archive snapshot, never legal versions.

    Compact passage rows omit sourceSha256, but their IDs incorporate it. Recheck
    that binding using the existing legal-index passage identity contract.
    """
    sid = source["id"]
    path = root / "docs/legal-knowledge/generated/passages" / (sid + ".jsonl")
    if not path.is_file() or source.get("extraction") != "EXTRACTED":
        return None
    catalog = collections.defaultdict(list)
    try:
        archive = root / "legal-sources" / source["file"]
        if digest(archive.read_bytes()) != source["sha256"]:
            return None
        count = 0
        with path.open(encoding="utf-8") as f:
            for line in f:
                row = json.loads(line)
                count += 1
                key = "|".join([sid, source["sha256"], str(row["firstBlock"] - 1),
                                str(row["lastBlock"]), row["article"], row["paragraph"],
                                row["versionId"], row["kind"]])
                if row["id"] != "p-" + digest(key.encode())[:24]:
                    return None
                for label in (row["article"], row.get("heading", "")):
                    match = PROVISION.match(label or "")
                    if match:
                        kind = "annex" if re.match(r"annex|bijlage|anhang", match[1], re.I) else "article"
                        locator = (kind, match[2].casefold())
                        catalog[locator].append(row["id"])
                        para = paragraph_key(row["paragraph"])
                        if para and kind == "article":
                            catalog[locator + (para,)].append(row["id"])
        if count != source.get("passages"):
            return None
    except (OSError, ValueError, KeyError, TypeError):
        return None
    return catalog


def resolve(edge, aliases, sources, catalog_for=None):
    key = edge["targetKey"]
    ids = ([edge["from"]["sourceId"]] if key == "self" else sorted(aliases.get(key, ())))
    # Multiple copies may represent different versions; do not pick one.
    status = ("UNRESOLVED_SOURCE_IDENTITY" if not key or len(ids) > 1 else
              "TARGET_NOT_IN_REGISTRY" if not ids else
              "TARGET_NOT_ARCHIVED" if not sources[ids[0]].get("file") else "RESOLVED_SOURCE")
    out = dict(edge, target={"sourceId": ids[0] if len(ids) == 1 else None,
                            "candidateSourceIds": ids, "provision": edge["targetProvision"],
                            "resolution": status})
    target = out["target"]
    target["sourceSha256"] = sources[ids[0]].get("sha256") if len(ids) == 1 else None
    origin_jurisdiction = jurisdiction(sources.get(edge["from"]["sourceId"], {}))
    target_jurisdiction = jurisdiction(sources[ids[0]]) if len(ids) == 1 else "UNKNOWN"
    out["jurisdictionInteraction"] = {
        "from": origin_jurisdiction, "to": target_jurisdiction,
        "type": "REGIONAL_FEDERAL" if {origin_jurisdiction, target_jurisdiction} ==
        {"REGIONAL_OR_COMMUNITY", "FEDERAL"} else "UNKNOWN_OR_OTHER",
    }
    target["provisionResolution"] = "NOT_SPECIFIED"
    target["candidatePassageIds"] = []
    if edge["targetProvision"]:
        target["provisionResolution"] = "UNVERIFIED"
        if status == "RESOLVED_SOURCE" and catalog_for:
            match = PROVISION.match(edge["targetProvision"])
            catalog = catalog_for(ids[0])
            if catalog is None:
                target["provisionResolution"] = "TARGET_PROVISION_INDEX_UNVERIFIED"
            elif match and not edge["targetProvision"][match.end():].strip():
                kind = "annex" if re.match(r"annex|bijlage|anhang", match[1], re.I) else "article"
                locator = (kind, match[2].casefold())
                if match[3]:
                    locator += (paragraph_key(match[3]),)
                target["candidatePassageIds"] = sorted(set(catalog.get(locator, [])))
                target["provisionResolution"] = ("CANDIDATE_LOCATORS" if target["candidatePassageIds"]
                                                 else "TARGET_PROVISION_NOT_INDEXED")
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
        cited_ranks = {}
        # Prefer literal citation evidence to other evidence from the same
        # passage; retain a stable evidence ID when candidates are equally strong.
        for evidence in sorted(p.get("evidence", []), key=lambda item: item.get("id") or ""):
            sid = evidence.get("sourceId")
            key = (sid, evidence.get("sourceSha256"), evidence.get("passageId"))
            for e in by_passage.get(key, []):
                quote = evidence.get("quote", "")
                citation = e["evidence"]["citation"]
                matches = bool(quote and citation and citation in quote)
                rank = 2 if matches else 1
                if rank <= cited_ranks.get(e["id"], 0):
                    continue
                cited_ranks[e["id"]] = rank
                direct = matches and e["materiality"] == "POTENTIALLY_MATERIAL"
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
    manifest_rows = idx.manifest(root)
    aliases = alias_index(sources.values(), manifest_rows)
    diagnostics, edges, counts = [], {}, collections.Counter()
    catalogs = {}

    def catalog_for(sid):
        if sid not in catalogs:
            catalogs[sid] = provision_catalog(root, sources[sid])
        return catalogs[sid]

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
            edge = resolve(candidate, aliases, sources, catalog_for)
            edges[edge["id"]] = edge
    ordered = [edges[k] for k in sorted(edges)]
    for e in ordered:
        if e["target"]["resolution"] != "RESOLVED_SOURCE":
            diagnostics.append({"edgeId": e["id"], "sourceId": e["from"]["sourceId"],
                                "code": e["target"]["resolution"]})
        if e["target"]["provisionResolution"] in {"TARGET_PROVISION_NOT_INDEXED",
                                                    "TARGET_PROVISION_INDEX_UNVERIFIED"}:
            diagnostics.append({"edgeId": e["id"], "sourceId": e["from"]["sourceId"],
                                "code": e["target"]["provisionResolution"]})
    props = []
    if proposition_ids is not None:
        for pid in proposition_ids:
            p = root / "docs/legal-knowledge/propositions" / (pid + ".json")
            props.append(json.loads(p.read_text(encoding="utf-8")))
    return {"schemaVersion": "1.0.0", "registrySha256": digest(registry.read_bytes()),
            "manifestSha256": digest(encode(manifest_rows).encode()),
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

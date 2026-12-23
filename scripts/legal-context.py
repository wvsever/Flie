#!/usr/bin/env python3
"""Full legal context for writing a proposition (ADR 0059).

A research package names a few signal passages of one source. Read alone, they miss what usually changes the rule:
the rest of the article, its neighbours, the instrument's scope and definition articles, other articles of the same
instrument that refer to it (often to derogate from it), and other archived texts that cite the article (amending
acts, implementing decrees, sector agreements, guidance). This script gathers those parts into one bundle.

Everything is found mechanically from archived text: article labels, article references and citations of the
instrument's date. A bundle is a reading list, not a legal conclusion. A part that is not found may still exist, so
an empty section never proves that no exception, amendment or derogation exists.

Usage:
  python3 scripts/legal-context.py --package rq-...            bundle for a research package
  python3 scripts/legal-context.py --source ID --passage p-... bundle for one or more passages (repeat --passage)
  python3 scripts/legal-context.py --proposition lk-...        bundle for the passages an existing record cites
  python3 scripts/legal-context.py --propositions lk-... lk-... --output-dir DIR   separate bundles, shared inputs
  python3 scripts/legal-context.py --build-cache                build the cross-source citation cache only

The first run extracts every archived source (about two minutes) and caches the result under .cache/legal-context/,
keyed by the source manifest, so later bundles take seconds."""
import argparse
import collections
import concurrent.futures
import dataclasses
import functools
import gzip
import hashlib
import importlib.util
import json
import pathlib
import re
import sys
from urllib.parse import parse_qs, urlsplit

from legalfactory import source_dependencies

ROOT = pathlib.Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("legal_index", pathlib.Path(__file__).with_name("legal-index.py"))
legal_index = importlib.util.module_from_spec(SPEC)
sys.modules.setdefault(SPEC.name, legal_index)
SPEC.loader.exec_module(legal_index)

CACHE = ROOT / ".cache/legal-context"
PROPOSITIONS = ROOT / "docs/legal-knowledge/propositions"
RESEARCH = ROOT / "docs/legal-knowledge/research"
CACHE_VERSION = "6-annex-explanation-layout"

MONTHS = {
    # Dutch, French, German, English month names → month number
    **{m: i + 1 for i, m in enumerate("januari februari maart april mei juni juli augustus september oktober "
                                      "november december".split())},
    **{m: i + 1 for i, m in enumerate("janvier février mars avril mai juin juillet août septembre octobre "
                                      "novembre décembre".split())},
    **{m: i + 1 for i, m in enumerate("januar februar märz april mai juni juli august september oktober "
                                      "november dezember".split())},
    **{m: i + 1 for i, m in enumerate("january february march april may june july august september october "
                                      "november december".split())},
    "fevrier": 2, "aout": 8, "decembre": 12, "maerz": 3,
}
MONTH = "|".join(sorted(MONTHS, key=len, reverse=True))
DATE = re.compile(r"\b([0-9]{1,2})(?:er|e|st|nd|rd|th|\.)?\s+(" + MONTH + r")\s+([12][0-9]{3})\b", re.I)
# Instrument words that may stand before a cited date ("koninklijk besluit van 28 november 1969", "loi du ...").
INSTRUMENT = re.compile(
    r"(wet|besluit|decreet|ordonnantie|programmawet|wetboek|overeenkomst|cao|loi|arr[êe]t[ée]|d[ée]cret|ordonnance|"
    r"code|convention|cct|gesetz|erlass|verordnung|dekret|act|decree|order|agreement|regulation|verordening|"
    r"règlement|reglement|richtlijn|directive)\b[^.;]{0,60}$", re.I)
# Justel amendment markers: <W 2023-12-22/06, art. 92 ...> and older <W 20-07-1978, art. 1>.
ID_DATE = re.compile(r"(?<![0-9])([12][0-9]{3})-([01][0-9])-([0-3][0-9])(?![0-9])")
SUFFIX = (r"(?:bis|ter|quater|quinquies|sexies|septies|octies|novies|nonies|decies|undecies|duodecies|terdecies|"
          r"quaterdecies|quinquiesdecies|sexiesdecies|septiesdecies|octiesdecies)?(?:/[0-9]+)?")
NUMBER = r"(?:[IVXL]+\.)?[0-9]+(?:\.[0-9]+)*(?:-[0-9]+)?" + SUFFIX
REFERENCE = re.compile(r"\b(?:art(?:ikel(?:en)?|icles?|\.|s\.)?)\s*(" + NUMBER + r")((?:\s*(?:,|en|et|und|and|tot|à)\s*"
                       + NUMBER + r")*)", re.I)
EXTERNAL = re.compile(r"^[^.;]{0,25}\b(van (de|het)|de la|du|de l'|des|of the|des Gesetzes)\b[^.;]{0,80}?[12][0-9]{3}",
                      re.I)
DEROGATION = re.compile(r"(afwijking|afwijkend|dérogation|déroge|abweichend|derogat|niet van toepassing|"
                        r"ne s'applique pas|n'est pas applicable|uitgezonderd|met uitzondering|à l'exception|excepté|sauf|"
                        r"behoudens|onverminderd|sans préjudice|unbeschadet|notwithstanding|by way of exception|"
                        r"except|vrijgesteld|dispens|exempt)", re.I)
SCOPE = re.compile(r"(toepassingsgebied|champ d'application|is van toepassing op|zijn van toepassing op|s'applique|"
                   r"s'appliquent|verstaan onder|wordt verstaan|on entend par|il faut entendre|in de zin van (dit|deze)|"
                   r"au sens du présent|au sens de la présente|begriffsbestimmung|für die anwendung|for the purposes of|"
                   r"definities|définitions|definitions|scope)", re.I)
GUIDANCE = {"INSTRUCTION", "SECONDARY", "FORM", "PARLIAMENTARY"}
# Words that name an instrument of each type in Dutch, French, German and English, keyed by a word in the English
# source title. A citation counts only when the word before its date fits the cited instrument's type.
TYPES = [
    (re.compile(r"\bministerial (decree|order)", re.I), r"ministerieel besluit|arr[êe]t[ée] minist[ée]riel|ministerial"),
    (re.compile(r"\broyal decree", re.I), r"koninklijk besluit|arr[êe]t[ée] royal|k\.?b\.?|a\.?r\.?|royal decree|königlich"),
    (re.compile(r"\bordinance", re.I), r"ordonnantie|ordonnance|ordinance"),
    (re.compile(r"(collective (labour )?agreement|\bcao\b|\bpc ?124\b)", re.I),
     r"overeenkomst|cao|convention|cct|agreement"),
    (re.compile(r"\b(code|wetboek)\b", re.I), r"wetboek|code|gesetzbuch"),
    (re.compile(r"\b(government|flemish|walloon|brussels)\b.*\bdecree|\bdecree of the", re.I),
     r"besluit|arr[êe]t[ée]|decreet|d[ée]cret|decree|erlass"),
    (re.compile(r"\bdecree\b", re.I), r"decreet|d[ée]cret|dekret|decree|besluit|arr[êe]t[ée]"),
    (re.compile(r"\b(act|law)\b", re.I), r"wet|loi|gesetz|act|law"),
]


def type_words(source):
    """Regex of the words that can name this instrument when another text cites it, or None if unknown."""
    title = source.get("title", "")
    for pattern, words in TYPES:
        if pattern.search(title):
            return re.compile(r"(" + words + r")\b[^.;]{0,60}$", re.I)
    return None


@dataclasses.dataclass
class Unit:
    """Contiguous passages of one article (or one unlabelled passage) in source order."""
    source: str
    index: int
    article: str
    passages: list
    text: str


def article_number(label):
    """'Art. 34bis' → '34bis'; 'Art. I.2-25' → 'i.2-25'; ranges from tables of contents ('Art. 9-12') → ''."""
    match = re.match(r"art(?:icle|ikel)?\.?\s+(.+)", label or "", re.I)
    if not match:
        return ""
    value = match.group(1).strip().rstrip(".").lower()
    if re.fullmatch(r"[0-9]+-[0-9]+", value):
        return ""
    return value


def units_of(source_id, rows, texts):
    """Group passage rows (source order) into article units; unlabelled passages stay one unit each."""
    units = []
    for row in rows:
        text = texts.get(row["id"], "")
        label = row.get("article") or ""
        if label and units and units[-1].article == label:
            units[-1].passages.append(row["id"])
            units[-1].text = (units[-1].text + " " + text).strip()
        else:
            units.append(Unit(source_id, len(units), label, [row["id"]], text))
    return units


def projected_context_units(source_id, rows, blocks, labels):
    """Split only the navigation view at annex and rubric boundaries, not evidence ranges.

    A canonical passage may overlap multiple locators; retain its ID in every
    intersecting unit. Each unit contains only the blocks within its locator.
    """
    if labels is None:
        texts = {r["id"]: " ".join(b.text for b in blocks[r["firstBlock"] - 1:r["lastBlock"]]) for r in rows}
        return units_of(source_id, rows, texts)
    units = []
    previous = None
    for row in rows:
        pid = row["id"]
        start, end = row["firstBlock"] - 1, row["lastBlock"]
        i = start
        while i < end:
            label = labels[i]
            j = i + 1
            while j < end and labels[j] == label:
                j += 1
            article = label[1] if label else row.get("article") or ""
            key = ("annex", label) if label else ("legacy", article or pid)
            text = " ".join(b.text for b in blocks[i:j])
            if units and key == previous:
                if pid not in units[-1].passages:
                    units[-1].passages.append(pid)
                units[-1].text = (units[-1].text + " " + text).strip()
            else:
                units.append(Unit(source_id, len(units), article, [pid], text))
            previous = key
            i = j
    return units


def annex_number(label):
    match = legal_index.ANNEX_LOCATOR.match(label or "")
    return match[1] if match else ""


ANNEX_REFERENCE = re.compile(
    r"\b(?:bijlage|annexe)\s+(\d+(?:\.\d+)*)(?:[.,]?\s+(\d+°?)(?![\d°]|\.\d)|\.?\s*\(deel\s+(\d+)\))?", re.I)


# Ordinary articles may cite annexes of a different instrument. Only a
# literal self-instrument qualifier establishes the narrow new navigation path.
OWN_ANNEX_REFERENCE = re.compile(
    r"\s*\.?\s+(?:(?:bij|van)\s+(?:dit|deze)\s+(?:besluit|reglement|decreet|wet|ordonnantie|titel)"
    r"|(?:du\s+présent|de\s+la\s+présente)\s+(?:arrêté|décret|loi|ordonnance|règlement))\b", re.I)


# A plural enumeration shares one instrument qualifier at the end. Match
# the whole literal list rather than treating the first number as singular
# or assigning a qualifier to only its last member. Qualified subsections
# retain the separate singular grammar above.
ANNEX_ENUMERATION = re.compile(
    r"\b(?:bijlagen|annexes)\s+(\d+(?:\.\d+)*(?:(?:\s*,\s*(?:(?:en|et)\s+)?"
    r"|\s+(?:en|et)\s+)\d+(?:\.\d+)*)+)", re.I)


def own_enumerated_annex_numbers(text):
    for match in ANNEX_ENUMERATION.finditer(text):
        if OWN_ANNEX_REFERENCE.match(text, match.end()):
            yield from re.findall(r"\d+(?:\.\d+)*", match[1])


# Chapter-qualified citations have their own scope; a bare annex locator
# cannot establish that the requested chapter exists in the archived version.
ANNEX_CHAPTER_REFERENCE = re.compile(
    r"\b(?:bijlage|annexe)\s+(\d+(?:\.\d+)*)\.?(?:\s*,\s*|\s+)"
    r"((?:hoofdstuk(?:ken)?|chapitres?)\s+(?:\d+(?:\.\d+)*|[IVX]+\b)"
    r"(?:(?:\s*,\s*(?:(?:en|of|et|ou)\s+)?|\s+(?:en|of|et|ou)\s+)"
    r"(?:\d+(?:\.\d+)*|[IVX]+\b))*)", re.I)
NAMED_INSTRUMENT = re.compile(
    r"[\s.,]*(?:\([^)]*\)\s*)?(?:(?:van|bij|uit)\s+(?:de|het|dat|die)\b|du\b|des\b|de\s+la\b|de\s+l['’])", re.I)


def chapter_annex_references(text):
    """(annex, chapter scope, own?) of chapter-qualified annex citations; own is false when none is named.

    A citation without an instrument is own only if the text attributes the same annex number to its
    own instrument elsewhere. Citations of another named instrument are left out."""
    found = []
    for match in ANNEX_CHAPTER_REFERENCE.finditer(text):
        end = match.end()
        if text[end:end + 1] == ",":
            end += 1
        own = bool(OWN_ANNEX_REFERENCE.match(text, end))
        if own or not NAMED_INSTRUMENT.match(text, match.end()):
            found.append((match[1], " ".join(match[2].split()), own))
    attributed = {number for number, _, own in found if own}
    return [(number, scope, number in attributed) for number, scope, _ in found]


ANNEX_PLACEHOLDER = re.compile(r"\s*\[?bijlage\s+\d+(?:\.\d+)*\S*(?:\s+\d+°?)?(?:\s*\([^)]*\))*[\s.…\[\]]*", re.I)


def placeholder_note(unit):
    """An annex heading followed only by an ellipsis: repealed or left out, so not evidence of its content."""
    return ("; the archived text is only a placeholder without provisions"
            if ANNEX_PLACEHOLDER.fullmatch(unit.text) and re.search(r"\.\.\.|…", unit.text) else "")


def annex_reference_number(match):
    return legal_index.annex_qualified_number(match)


# Preserve explicitly attributed compound table scope without claiming that
# the annex/part projection indexes columns or contains the requested values.
ANNEX_COLUMN_PART_REFERENCE = re.compile(
    r"\bbijlage\s+(\d+(?:\.\d+)*)\.?(?:\s*,\s*|\s+)"
    r"(kolom\s+\d+\s+van\s+(?:deel|delen)\s+"
    r"(\d+(?:(?:\s*,\s*(?:(?:en|of)\s+)?|\s+(?:en|of)\s+)\d+)*))", re.I)


def own_column_part_annex_references(text):
    for match in ANNEX_COLUMN_PART_REFERENCE.finditer(text):
        end = match.end()
        if text[end:end + 1] == ",":
            end += 1
        if OWN_ANNEX_REFERENCE.match(text, end):
            yield match[1], " ".join(match[2].split()), tuple(re.findall(r"\d+", match[3]))


def rubric_number(label):
    match = re.match(r"^Bijlage 1 · Rubriek (\d+(?:\.\d+)*) · ", label or "")
    return match[1] if match else ""


RUBRIC_REFERENCE = re.compile(r"\b(?:sub)?rubriek(?:en)?\s+(\d+(?:\.\d+)*)", re.I)


def navigation_only(unit):
    """Recognise bare article labels and reference-only concordance rows, not operative text."""
    if not unit.article or not article_number(unit.article):
        return False
    remainder = REFERENCE.sub("", unit.text)
    return bool(REFERENCE.search(unit.text)) and not re.sub(r"[\s.,;:()–—-]+", "", remainder)


def matching_articles(units, number):
    """Keep distinct substantive occurrences; a trailing table label must not shadow the law."""
    return [u for u in units if article_number(u.article) == number and not navigation_only(u)]


def references(text):
    """Article numbers a text refers to, each with its match offset; a reference to another act is marked external."""
    out = []
    for match in REFERENCE.finditer(text):
        tail = text[match.end():match.end() + 140]
        external = bool(EXTERNAL.match(tail))
        numbers = [match.group(1)] + re.findall(NUMBER, match.group(2) or "")
        for number in numbers:
            out.append((number.lower(), match.start(), external))
    return out


def external_citations(text):
    """(article number, cited date, words before the date) for references to an article of another dated instrument,
    as in 'artikel 30bis van de wet van 27 juni 1969'."""
    out = []
    for number, offset, external in references(text):
        if not external:
            continue
        window = text[offset:offset + 220]
        match = DATE.search(window)
        if match:
            key = date_key(match.group(3), MONTHS[match.group(2).lower()], match.group(1))
            if key:
                out.append((number, key, window[max(0, match.start() - 80):match.start()]))
    return out


def date_key(year, month, day):
    try:
        y, m, d = int(year), int(month), int(day)
    except ValueError:
        return ""
    if not (1 <= m <= 12 and 1 <= d <= 31):
        return ""
    return f"{y:04d}-{m:02d}-{d:02d}"


def cited_dates(text):
    """Dates of instruments a text cites: '<type> van/du D Month YYYY' and Justel amendment markers."""
    keys = set()
    for match in DATE.finditer(text):
        if INSTRUMENT.search(text[max(0, match.start() - 80):match.start()]):
            key = date_key(match.group(3), MONTHS[match.group(2).lower()], match.group(1))
            if key:
                keys.add(key)
    keys.update(amendment_dates(text))
    keys.discard("")
    return keys


# Preserve the complete annotation, including the dossier suffix, article and any
# version/commencement notes. A Justel dossier is NOT a NUMAC.
AMENDMENT_MARKER = re.compile(
    r"<\s*(?:(?:ingevoegd bij|inséré par|gewijzigd bij|modifié par)\s+)?"
    r"(?P<kind>[A-Z][A-Za-z]{0,6})\s+"
    r"(?:(?P<iso>[12]\d{3}-\d{2}-\d{2})(?:/(?P<suffix>\d{2}))?"
    r"|(?P<old>\d{1,2}-\d{1,2}-[12]\d{3}))\s*(?:,[^<>]*)?>")
MARKER_KINDS = {"W": ("act", "FEDERAL"), "L": ("act", "FEDERAL"),
                "KB": ("royal-decree", "FEDERAL"), "AR": ("royal-decree", "FEDERAL")}


def amendment_markers(text):
    """Literal Justel annotations; retain distinct same-day dossiers and articles."""
    markers = []
    for match in AMENDMENT_MARKER.finditer(text):
        kind = match["kind"].upper()
        if match["iso"]:
            day = date_key(*match["iso"].split("-"))
        else:
            d, m, y = match["old"].split("-")
            day = date_key(y, m, d)
        if not day:
            continue
        suffix = match["suffix"]
        markers.append({"marker": match[0], "kind": kind, "date": day,
                        "dossier": f"{day}/{suffix}" if suffix else None})
    return markers


def amendment_dates(text):
    """Dates in Justel amendment markers only: the acts that changed this text."""
    return {marker["date"] for marker in amendment_markers(text)}


def amendment_identity(marker, source):
    """Conservative archive identity, never an assertion of legal force.

    The dependency scanner supplies kind/date and jurisdiction hints. Only an
    explicit publisher dossier (or literal NUMAC in the annotation) can establish
    identity; the dossier suffix must never be converted into a guessed NUMAC.
    """
    expected = MARKER_KINDS.get(marker["kind"])
    if (not expected or source.get("authority") != "LEGISLATION"
            or source.get("status") not in {"VERIFIED", "FUTURE_EFFECTIVE", "SUPERSEDED"}
            or not source.get("file")):
        return False
    kind, jurisdiction = expected
    if source_dependencies.jurisdiction(source) not in {jurisdiction, "UNKNOWN"}:
        return False
    title = source.get("title", "")
    own_keys = {key for start, _, key in source_dependencies.identities(title)
                if title[:start].strip().lower() in {"", "the", "belgian", "federal", "national"}}
    if f"{kind}:{marker['date']}" not in own_keys:
        return False
    url = source.get("url") or ""
    parsed = urlsplit(url)
    if (parsed.scheme != "https" or parsed.username or parsed.password
            or parsed.hostname not in {"www.ejustice.just.fgov.be", "ejustice.just.fgov.be"}):
        return False
    query = parse_qs(parsed.query)
    # List/search pages identify other instruments, not the archived act itself.
    if parsed.path == "/cgi_loi/article.pl" and marker["dossier"] and "arrexec" not in query:
        dossier = marker["dossier"].replace("-", "").replace("/", "")
        if (query.get("cn_search") == [dossier]
                and query.get("view_numac") in (None, [dossier], [dossier + "nl"], [dossier + "fr"],
                                                [dossier + "de"])):
            return True
    # NUMAC is an independent explicit publisher identifier, not the dossier.
    literal_numacs = {key for _, _, key in source_dependencies.identities(marker["marker"].split(";")[0])
                      if key.startswith("numac:")}
    publisher = source_dependencies.publisher_key(url)
    return len(literal_numacs) == 1 and publisher in literal_numacs


def resolve_amendment(marker, article, candidates, sources):
    candidates = sorted(set(candidates))
    exact = [sid for sid in candidates if amendment_identity(marker, sources[sid])]
    status = "EXACT" if len(exact) == 1 else "AMBIGUOUS" if exact else "UNVERIFIED" if candidates else "MISSING"
    return {**marker, "article": article, "identityStatus": status,
            "archived": exact if status == "EXACT" else [],
            "identityCandidates": exact if status == "AMBIGUOUS" else [],
            "dateCandidates": [sid for sid in candidates if sid not in exact]}


def version_identity_keys(source):
    """Explicit publisher identities only; date, type and similar titles are not identity.

    For registered Codex copies, a literal Gazette NUMAC annotation may bridge
    the Codex document ID to its Justel original. Never derive a NUMAC from
    an identifier, a cited instrument, or a filename.
    """
    if source.get("authority") not in {"LEGISLATION", "CAO"}:
        return set()
    url = source.get("url") or ""
    parsed = urlsplit(url)
    if parsed.scheme != "https" or parsed.username or parsed.password:
        return set()
    keys = set()
    publisher = source_dependencies.publisher_key(url)
    if publisher:
        keys.add(publisher)
    canonical = source_dependencies.sourcecoverage.instrument(source)
    if canonical and canonical.startswith("EU:CELEX:"):
        keys.add("celex:" + canonical.rsplit(":", 1)[-1])
    if parsed.hostname == "codex.opendata.api.vlaanderen.be":
        match = re.fullmatch(r"/api/WetgevingDocument/(\d+)/VolledigDocument/?", parsed.path)
        if match:
            keys.add("codex-document:" + match[1])
            if source.get("status") in {"VERIFIED", "FUTURE_EFFECTIVE", "SUPERSEDED"}:
                annotations = re.findall(r"\(Gazette [^();]*?,\s*NUMAC\s+(\d{4}[A-Za-z0-9]\d{5})\)",
                                         source.get("title", ""), re.I)
                if len(annotations) == 1:
                    keys.add("numac:" + annotations[0].upper())
    elif parsed.hostname == "codex.vlaanderen.be":
        match = re.fullmatch(r"/portals/codex/documenten/(\d+)\.html", parsed.path, re.I)
        if match:
            keys.add("codex-document:" + match[1])
    return keys


def same_instrument_version(left, right):
    """Require a shared explicit identity and reject conflicting identities."""
    a, b = version_identity_keys(left), version_identity_keys(right)
    if not a.intersection(b):
        return False
    for namespace in ("numac:", "codex-document:"):
        x = {k for k in a if k.startswith(namespace)}
        y = {k for k in b if k.startswith(namespace)}
        if x and y and x.isdisjoint(y):
            return False
    return True


def own_dates(source):
    """The instrument's own date: the first date in its title, else a date in its ID."""
    for match in DATE.finditer(source.get("title", "")):
        key = date_key(match.group(3), MONTHS[match.group(2).lower()], match.group(1))
        if key:
            return {key}
    keys = {date_key(*m.groups()) for m in ID_DATE.finditer(source["id"])}
    keys.discard("")
    return keys


def mentions_article(text, number, dates=None, words=None):
    """Offsets where a text refers to article `number`. With `dates`, only references followed by one of those dates
    (another instrument citing this one) count; otherwise only references not marked external (same instrument)."""
    hits = []
    for ref, offset, external in references(text):
        if ref != number:
            continue
        if dates is None:
            if not external:
                hits.append(offset)
        else:
            window = text[offset:offset + 220]
            for match in DATE.finditer(window):
                key = date_key(match.group(3), MONTHS[match.group(2).lower()], match.group(1))
                before = window[max(0, match.start() - 80):match.start()]
                if key in dates and (words or INSTRUMENT).search(before):
                    hits.append(offset)
                    break
    return hits


def excerpt(text, offset, size):
    start = max(0, offset - size // 3)
    return ("…" if start else "") + text[start:start + size] + ("…" if start + size < len(text) else "")


def clip(text, size):
    return text if len(text) <= size else text[:size] + " …[cut; read the original]"


# ---------------------------------------------------------------------------- cache


def _extract(source):
    blocks, _, state = legal_index.load_source(ROOT, source)
    rows = legal_index.passages(source, blocks) if blocks else []
    labels = legal_index.rubric_block_labels(source["id"], blocks)
    units = projected_context_units(source["id"], rows, blocks, labels)
    compact = [{"id": r["id"], "article": legal_index.navigation_row(r, labels)["article"],
                "kind": r["kind"]} for r in rows]
    data = [{"article": u.article, "passages": u.passages, "text": u.text} for u in units]
    return source["id"], compact, data, state


def cache_dir(sources):
    # Navigation is projected by legal-index.py; changing that implementation
    # must invalidate extracted units even if the context version is unchanged.
    index_digest = hashlib.sha256(pathlib.Path(legal_index.__file__).read_bytes()).hexdigest()
    digest = hashlib.sha256((CACHE_VERSION + index_digest + json.dumps(
        [(s["id"], s.get("sha256")) for s in sources])).encode()).hexdigest()[:16]
    return CACHE / digest


def build_cache(sources, workers=None):
    """Extract every source once; store per-source units and an index of which units cite which dates."""
    folder = cache_dir(sources)
    if (folder / "mentions.json").exists():
        return folder
    (folder / "units").mkdir(parents=True, exist_ok=True)
    mentions = {}
    with concurrent.futures.ProcessPoolExecutor(max_workers=workers or legal_index.WORKERS) as pool:
        for sid, rows, data, _ in pool.map(_extract, sources, chunksize=4):
            with gzip.open(folder / "units" / (sid + ".json.gz"), "wt", encoding="utf-8") as handle:
                json.dump({"rows": rows, "units": data}, handle)
            for i, unit in enumerate(data):
                for key in cited_dates(unit["text"]):
                    mentions.setdefault(key, []).append([sid, i])
    (folder / "mentions.json").write_text(json.dumps(mentions, sort_keys=True))
    return folder


def load_units(folder, source_id):
    path = folder / "units" / (source_id + ".json.gz")
    if not path.exists():
        return [], []
    with gzip.open(path, "rt", encoding="utf-8") as handle:
        data = json.load(handle)
    return data["rows"], [Unit(source_id, i, u["article"], u["passages"], u["text"]) for i, u in enumerate(data["units"])]


# ---------------------------------------------------------------------------- bundle


def records_by_passage(folder=PROPOSITIONS):
    index = {}
    for path in sorted(pathlib.Path(folder).glob("lk-*.json")):
        prop = json.loads(path.read_text(encoding="utf-8"))
        if (prop.get("lifecycle") or {}).get("state") in {"SUPERSEDED", "SPLIT", "MERGED", "REJECTED"}:
            continue
        for evidence in prop.get("evidence", []):
            index.setdefault(evidence.get("passageId"), set()).add((prop["id"], prop.get("kind", ""),
                                                                     prop.get("title", "")))
    return index


def gather(targets, sources, load, mentions, limits=None):
    """Collect the context parts for target passages.

    targets: {source_id: [passage_id]}; sources: {id: manifest row}; load(source_id) → (rows, units);
    mentions: {date: [[source_id, unit_index]]}. Returns a dict of sections, each a list of entries."""
    lim = {"neighbours": 1, "scope": 3, "inbound": 12, "outbound": 8, "external": 14, "cited": 10, "versions": 6,
           **(limits or {})}
    dates_by_source = {}
    for other in sources.values():
        for key in own_dates(other):
            dates_by_source.setdefault(key, []).append(other["id"])

    def article_units(other_sid, number):
        _, other_units = load(other_sid)
        return matching_articles(other_units, number)
    out = {"target": [], "neighbours": [], "scope": [], "inbound": [], "outbound": [], "external": [], "cited": [],
           "versions": [],
           "amendedBy": [], "externalMore": [], "linked": [], "missing": [], "omitted": []}
    seen = set()
    omitted = {}
    per_source_counts = {}

    def add(section, unit, why, offset=None):
        key = (unit.source, unit.index)
        if key in seen:
            return False
        seen.add(key)
        out[section].append({"source": unit.source, "article": unit.article, "passages": unit.passages,
                             "authority": sources.get(unit.source, {}).get("authority", ""),
                             "why": why, "text": unit.text, "offset": offset})
        return True

    def add_limited(section, unit, why, offset=None, target_source=None):
        key = (unit.source, unit.index)
        if key in seen:
            return False
        # These sections originally had a per-target-source budget. Keep it so
        # one large instrument cannot starve the scope of another target.
        counter = (section, target_source)
        count = per_source_counts.get(counter, 0) if target_source else len(out[section])
        if count >= lim[section]:
            omitted.setdefault(key, {"section": section, "source": unit.source, "article": unit.article,
                                     "passages": unit.passages, "why": why})
            return False
        added = add(section, unit, why, offset)
        if added and target_source:
            per_source_counts[counter] = count + 1
        return added

    # Reserve every assigned article before discovering supporting context. Otherwise a
    # cross-reference from an earlier source can consume a later target's full-text slot.
    assigned = {}
    for sid, pids in sorted(targets.items()):
        _, units = load(sid)
        if not units:
            out["missing"].append(f"{sid}: no extracted text in the archive (read the original or record it as unread)")
            continue
        by_passage = {}
        for u in units:
            for p in u.passages:
                by_passage.setdefault(p, []).append(u.index)
        wanted = [units[i] for i in sorted({i for p in pids for i in by_passage.get(p, [])})]
        out["missing"] += [f"{sid}: passage {p} not in this source version" for p in pids if p not in by_passage]
        for unit in wanted:
            why = ("assigned passage overlaps annex locator; full mechanical annex, rubric or version header"
                   if unit.article.startswith("Bijlage ") else "assigned passage, whole article")
            add("target", unit, why)
        assigned[sid] = (units, wanted)

    for sid, (units, wanted) in assigned.items():
        numbers = sorted({article_number(u.article) for u in wanted} - {""})
        own = own_dates(sources.get(sid, {"id": sid}))
        words = type_words(sources.get(sid, {}))
        # Rubrics are not article numbers. Resolve literal classification references
        # and hierarchical parent labels separately, retaining every candidate
        # version and explicitly marking unavailable references.
        rubric_targets = {rubric_number(u.article) for u in wanted} - {""}
        if rubric_targets:
            rubric_units = {}
            for unit in units:
                number = rubric_number(unit.article)
                if number:
                    rubric_units.setdefault(number, []).append(unit)
            parents = {".".join(n.split(".")[:i]) for n in rubric_targets for i in range(1, len(n.split(".")))}
            explicit = {m[1] for u in wanted for m in RUBRIC_REFERENCE.finditer(u.text)}
            for number in sorted((parents | explicit) - rubric_targets):
                if number in explicit and number not in rubric_units:
                    out["missing"].append(f"{sid}: cited rubric {number} not resolved in the extracted text")
                for candidate in rubric_units.get(number, []):
                    add_limited("outbound", candidate, f"annex rubric {number} (parent or literal reference; verify version)",
                                target_source=sid)
            for number in sorted(rubric_targets):
                for candidate in rubric_units.get(number, []):
                    add_limited("versions", candidate, "another archived occurrence of the rubric; verify version",
                                target_source=sid)
        annex_targets = {annex_number(u.article) for u in wanted} - {""}
        # A body-only assignment must not suppress a clearly self-instrument
        # annex reference. Preserve the existing candidate discovery for annex
        # assignments; do not broaden body-only discovery to foreign or
        # identity-ambiguous references.
        explicit = set()
        chapter_scopes = collections.defaultdict(set)
        unattributed = set()
        for unit in wanted:
            chapter_starts = {m.start() for m in ANNEX_CHAPTER_REFERENCE.finditer(unit.text)}
            explicit.update(annex_reference_number(m) for m in ANNEX_REFERENCE.finditer(unit.text)
                            if m.start() not in chapter_starts
                            and (annex_targets or OWN_ANNEX_REFERENCE.match(unit.text, m.end())))
            explicit.update(own_enumerated_annex_numbers(unit.text))
            for number, scope, attributed in chapter_annex_references(unit.text):
                if attributed:
                    chapter_scopes[number].add(scope)
                else:
                    unattributed.add((number, scope))
        for number, scope in sorted(unattributed):
            out["missing"].append(
                f"{sid}: annex {number}, {scope} is cited without naming an instrument; "
                "not resolved; check whether it is this instrument's own annex")
        if annex_targets or explicit or chapter_scopes:
            annex_units = collections.defaultdict(list)
            for unit in units:
                number = annex_number(unit.article)
                if number:
                    annex_units[number].append(unit)
            for number, scopes in sorted(chapter_scopes.items()):
                # The navigation projection indexes annex versions, not chapter
                # boundaries. Preserve the literal scope, even when a candidate
                # exists or was already reserved as a target. A placeholder
                # is never evidence that the requested chapter was retrieved.
                scope = "; ".join(sorted(scopes))
                out["missing"].append(
                    f"{sid}: cited annex {number}, {scope} not resolved at chapter level; "
                    "annex-level locators are candidates only; retrieve and verify the original chapter and version")
                for candidate in annex_units.get(number, []):
                    add_limited("outbound", candidate,
                                f"literal annex {number}, {scope} reference; annex-level locator only "
                                "(chapter unresolved; verify instrument and version)" + placeholder_note(candidate),
                                target_source=sid)
            for number in sorted(explicit - annex_targets):
                # An unqualified annex reference may identify a collection of
                # numbered subsections, not interchangeable archived versions.
                candidates = list(annex_units.get(number, []))
                if " " not in number:
                    candidates.extend(unit for key, units_ in annex_units.items()
                                      if key.startswith(number + " ") for unit in units_)
                if not candidates:
                    out["missing"].append(f"{sid}: cited annex {number} not resolved in the extracted text")
                for candidate in candidates:
                    add_limited("outbound", candidate, f"literal annex {number} reference; verify instrument and version" + placeholder_note(candidate),
                                target_source=sid)
            for number in sorted(annex_targets):
                for candidate in annex_units.get(number, []):
                    add_limited("versions", candidate, "another archived occurrence of the annex; verify version",
                                target_source=sid)
        # A compound column/part reference has a narrower scope than any
        # parent or part locator. Preserve the literal scope and unresolved
        # column diagnostic even if another reference already reserved a unit.
        table_scopes = collections.defaultdict(dict)
        for unit in wanted:
            for number, scope, parts in own_column_part_annex_references(unit.text):
                table_scopes[number][scope] = parts
        if table_scopes:
            table_units = collections.defaultdict(list)
            for unit in units:
                number = annex_number(unit.article)
                if number:
                    table_units[number].append(unit)
            for number, scopes in sorted(table_scopes.items()):
                scope = "; ".join(sorted(scopes))
                out["missing"].append(
                    f"{sid}: cited annex {number}, {scope} not resolved at column/part level; "
                    "annex and part locators are candidates only; retrieve and verify the original table and version")
                locators = {number} | {f"{number} deel {part}" for parts in scopes.values() for part in parts}
                for locator in sorted(locators):
                    for candidate in table_units.get(locator, []):
                        add_limited("outbound", candidate,
                                    f"literal annex {number}, {scope} reference; annex or part locator only "
                                    "(column/part scope unresolved; verify instrument and version)",
                                    target_source=sid)
        # Same instrument: articles that refer to the target article (derogations first), and articles it refers to.
        inbound = []
        for unit in units:
            if navigation_only(unit):
                continue
            for number in numbers:
                hits = mentions_article(unit.text, number)
                if hits and article_number(unit.article) != number:
                    derog = any(DEROGATION.search(unit.text[max(0, h - 120):h + 160]) for h in hits)
                    inbound.append((0 if derog else 1, unit.index, unit, number, hits[0], derog))
        for _, _, unit, number, offset, derog in sorted(inbound, key=lambda x: x[:2]):
            add_limited("inbound", unit, f"{'derogates from or limits' if derog else 'refers to'} art. {number} of this instrument",
                        offset, target_source=sid)
        refs = []
        for unit in wanted:
            refs += [r for r, _, external in references(unit.text) if not external and r not in numbers]
        for number in list(dict.fromkeys(refs)):
            candidates = matching_articles(units, number)
            if not candidates:
                out["missing"].append(f"{sid}: cited art. {number} not resolved in the extracted text")
            for candidate in candidates:
                add_limited("outbound", candidate, f"article cited by the target (art. {number})")
        # Articles of other instruments that the target cites ('artikel 30bis van de wet van 27 juni 1969'): the
        # binding text behind guidance, or the act a decree implements. Binding sources first.
        cited = []
        for unit in wanted:
            for number, key, before in external_citations(unit.text):
                resolved = False
                for other_sid in dates_by_source.get(key, []):
                    other = sources[other_sid]
                    words = type_words(other)
                    if other_sid == sid or (words and not words.search(before)):
                        continue
                    for found_unit in article_units(other_sid, number):
                        rank = 1 if other.get("authority") in GUIDANCE else 0
                        cited.append((rank, other_sid, number, found_unit))
                        resolved = True
                if not resolved:
                    out["missing"].append(f"{sid}: cited art. {number} of instrument dated {key} not resolved")
        for rank, other_sid, number, found_unit in sorted(cited, key=lambda x: x[:3]):
            add_limited("cited", found_unit, f"art. {number} of another instrument, cited by the target",
                        target_source=sid)
        # A shared date/type only discovers candidates; explicit identity is mandatory.
        for other_sid in sorted({other for key in own for other in dates_by_source.get(key, [])}):
            if other_sid == sid or not same_instrument_version(sources[sid], sources[other_sid]):
                continue
            for number in sorted(numbers):
                for found_unit in article_units(other_sid, number):
                    add_limited("versions", found_unit,
                                "same article in an explicitly identity-linked archive copy; verify version")
        # Neighbouring articles (or neighbouring passages when the source has no article labels).
        for unit in wanted:
            for step in range(1, lim["neighbours"] + 1):
                for j in (unit.index - step, unit.index + step):
                    if 0 <= j < len(units):
                        add("neighbours", units[j], "neighbouring article" if units[j].article else "neighbouring passage")
        # Scope and definition articles of the same instrument.
        for unit in units:
            if article_number(unit.article) and SCOPE.search(unit.text[:400]):
                add_limited("scope", unit, "scope or definitions of the instrument", target_source=sid)
        # Pointers: archived instruments the target passages cite, that this instrument cites, or that cite it.
        def resolve(keys_with_text):
            found = {}
            for text in keys_with_text:
                for match in DATE.finditer(text):
                    key = date_key(match.group(3), MONTHS[match.group(2).lower()], match.group(1))
                    before = text[max(0, match.start() - 80):match.start()]
                    for other_sid in dates_by_source.get(key, []):
                        words = type_words(sources[other_sid])
                        if other_sid != sid and (words.search(before) if words else INSTRUMENT.search(before)):
                            found[other_sid] = found.get(other_sid, 0) + 1
            return found
        in_target = resolve(u.text for u in wanted)
        in_source = resolve(u.text for u in units)
        citing = {}
        for key in own:
            for other_sid, _ in mentions.get(key, []):
                if other_sid != sid:
                    citing[other_sid] = citing.get(other_sid, 0) + 1
        for other_sid in sorted(set(in_target) | set(in_source) | set(citing)):
            out["linked"].append({"source": other_sid, "authority": sources[other_sid].get("authority", ""),
                                  "title": sources[other_sid].get("title", ""), "citedByTarget": in_target.get(other_sid, 0),
                                  "citedByInstrument": in_source.get(other_sid, 0), "citesInstrument": citing.get(other_sid, 0)})
        # Justel annotations are not resolved by date alone.
        for unit in wanted:
            for marker in amendment_markers(unit.text):
                candidates = [s for s in dates_by_source.get(marker["date"], []) if s != sid]
                out["amendedBy"].append(resolve_amendment(marker, unit.article, candidates, sources))
        # Other archived texts citing this instrument and the target article.
        found = []
        for key in sorted(own):
            for other_sid, index in mentions.get(key, []):
                if other_sid == sid:
                    continue
                _, other_units = load(other_sid)
                if index >= len(other_units):
                    continue
                unit = other_units[index]
                for number in numbers:
                    hits = mentions_article(unit.text, number, dates={key}, words=words)
                    if hits:
                        derog = any(DEROGATION.search(unit.text[max(0, h - 160):h + 220]) for h in hits)
                        auth = sources.get(other_sid, {}).get("authority", "")
                        rank = (0 if derog else 1, 1 if auth in GUIDANCE else 0)
                        found.append((rank, other_sid, index, unit, number, hits[0], derog, auth))
        for rank, other_sid, index, unit, number, offset, derog, auth in sorted(found, key=lambda x: x[:3]):
            why = (f"{'derogates from, amends or limits' if derog else 'cites'} art. {number} of this instrument"
                   + (" (guidance, not law)" if auth in GUIDANCE else ""))
            add_limited("external", unit, why, offset)
    # A candidate shown in any section need not also be fetched as an omission.
    out["omitted"] = [entry for key, entry in sorted(omitted.items()) if key not in seen]
    out["missing"] = sorted(set(out["missing"]))
    extra = {}
    for item in out["omitted"]:
        if item["section"] == "external":
            extra[item["source"]] = extra.get(item["source"], 0) + 1
    out["externalMore"] = [{"source": s, "units": n} for s, n in sorted(extra.items())]
    return out


def render(bundle, records, title, budget=60000):
    """Markdown bundle within a character budget; target articles are never cut below 12,000 characters."""
    lines = [f"# Legal context: {title}", "",
             "Mechanical reading list, not a legal conclusion. Read every part before writing a proposition. A part "
             "that is not listed may still exist: an empty section does not prove that no exception, amendment or "
             "derogation exists. Quote only from the original versions, and record what you could not read in "
             "limitations. Retrieve full passages with source.passages; use source.context or source.search for "
             "additional scope, exceptions, amendments and cross-references. Budget omissions are reading locators, "
             "not permission to skip material evidence. Annex and rubric navigation may split a canonical passage "
             "across multiple locators; retrieve the unchanged original passage ID before quoting.", ""]
    sizes = {"target": 12000, "neighbours": 3000, "scope": 2500, "inbound": 2000, "outbound": 2500, "external": 1600,
             "cited": 4000, "versions": 4000}
    headings = {"target": "Target articles (whole article or marked excerpt)",
                "inbound": "Same instrument: articles that refer to the target",
                "external": "Other archived texts that cite the target article",
                "outbound": "Same instrument: articles the target cites",
                "cited": "Other instruments: articles the target cites",
                "versions": "Other archived versions or copies of this instrument",
                "scope": "Scope and definition articles",
                "neighbours": "Neighbouring articles"}
    used = sum(len(x) for x in lines)
    for section in ["target", "cited", "inbound", "external", "versions", "outbound", "scope", "neighbours"]:
        entries = bundle[section]
        lines += [f"## {headings[section]}", ""]
        if not entries:
            lines += ["None found mechanically.", ""]
        for entry in entries:
            size = sizes[section]
            if section != "target" and used > budget:
                lines.append(f"- {entry['source']} {entry['article'] or ''} ({', '.join(entry['passages'])}): "
                             f"{entry['why']}. Not shown: budget reached; retrieve all listed passages with source.passages.")
                continue
            text = (excerpt(entry["text"], entry["offset"], size) if entry.get("offset") is not None
                    else clip(entry["text"], size))
            linked = sorted({r for p in entry["passages"] for r in records.get(p, ())})
            head = (f"### {entry['source']} · {entry['article'] or 'unlabelled passage'} · {entry['authority']}\n\n"
                    f"Why: {entry['why']}. Passages: {', '.join(entry['passages'])}.")
            if linked:
                head += " Existing records: " + "; ".join(f"{i} ({k})" for i, k, _ in linked[:6]) + "."
            block = head + "\n\n> " + text.replace("\n", " ") + "\n"
            lines.append(block)
            used += len(block)
    lines += ["## Acts that amended the target text (Justel markers)", ""]
    if not bundle["amendedBy"]:
        lines.append("None found mechanically.")
    for item in bundle["amendedBy"]:
        lines.append(f"- {item['date']} ({item['article']}): `{item['marker']}`")
        if item["identityStatus"] == "EXACT":
            lines.append("  - Publisher identity matched: " + ", ".join(item["archived"])
                         + " (legal force not established).")
        elif item["identityStatus"] == "AMBIGUOUS":
            lines.append("  - Ambiguous publisher identity; verify archive version: "
                         + ", ".join(item["identityCandidates"]))
        else:
            lines.append("  - Authoritative amendment identity not resolved; retrieve the original.")
        if item["dateCandidates"]:
            lines.append("  - Unverified date-only candidates (not confirmed amendments): "
                         + ", ".join(item["dateCandidates"]))
    lines += ["", "## Linked archived instruments (check each for exceptions, derogations and later versions)", "",
              "Cited by the target passages first, then cited by this instrument, then citing it. Counts are mechanical "
              "date-and-type matches, not verified links.", ""]
    linked = sorted(bundle["linked"], key=lambda x: (-x["citedByTarget"], -x["citedByInstrument"] - x["citesInstrument"],
                                                     x["source"]))
    for item in linked[:40]:
        lines.append(f"- {item['source']} ({item['authority']}): {item['title'][:110]}. Cited by target "
                     f"{item['citedByTarget']}, by this instrument {item['citedByInstrument']}; cites it "
                     f"{item['citesInstrument']}.")
    if len(linked) > 40:
        lines.append(f"- {len(linked) - 40} additional instrument locators: "
                     + ", ".join(item["source"] for item in linked[40:]))
    if not linked:
        lines.append("None found mechanically.")
    lines += ["", "## Further archived texts citing the target article (not shown)", ""]
    lines += [f"- {x['source']}: {x['units']} more passage(s)" for x in bundle["externalMore"]] or ["None."]
    if bundle.get("omitted"):
        lines += ["", "## Additional context omitted by collection limits", "",
                  "Retrieve every material passage with source.passages before concluding that context is complete."]
        for item in bundle["omitted"]:
            lines.append(f"- Context omitted: {item['section']}: {item['source']} {item['article']} "
                         f"({', '.join(item['passages'])}): {item['why']}.")
    if bundle["missing"]:
        lines += ["", "## Not available", ""] + [f"- {m}" for m in bundle["missing"]]
    return "\n".join(lines) + "\n"


# ---------------------------------------------------------------------------- inputs


def package_targets(package_id, folder=RESEARCH):
    for path in sorted(pathlib.Path(folder).glob("legal-research-*.md")):
        text = path.read_text(encoding="utf-8")
        start = text.find("## " + package_id)
        if start < 0:
            continue
        body = text[start:].split("\n## ")[0]
        source = re.search(r"\(\.\./generated/sources/([a-z0-9-]+)\.md\)", body)
        passages = re.findall(r"`(p-[0-9a-f]{24})`", body)
        if source and passages:
            return {source.group(1): passages}
    raise ValueError("research package not found: " + package_id)


def proposition_targets(prop):
    targets = {}
    for evidence in prop.get("evidence", []):
        if evidence.get("sourceId") and evidence.get("passageId"):
            targets.setdefault(evidence["sourceId"], [])
            if evidence["passageId"] not in targets[evidence["sourceId"]]:
                targets[evidence["sourceId"]].append(evidence["passageId"])
    return targets


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--package")
    mode.add_argument("--proposition")
    mode.add_argument("--propositions", nargs="+", help="generate separate Markdown bundles with shared inputs")
    mode.add_argument("--source")
    mode.add_argument("--build-cache", action="store_true")
    parser.add_argument("--passage", action="append", default=[])
    parser.add_argument("--budget", type=int, default=60000, help="approximate character budget of the bundle")
    parser.add_argument("--json", action="store_true", help="print the sections as JSON instead of Markdown")
    parser.add_argument("--output-dir", type=pathlib.Path, help="existing output directory for --propositions")
    args = parser.parse_args(argv)
    if args.propositions:
        if args.json or not args.output_dir or not args.output_dir.is_dir():
            parser.error("--propositions requires an existing --output-dir and Markdown output")
        if (len(set(args.propositions)) != len(args.propositions) or
                any(not re.fullmatch(r"lk-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}", pid) for pid in args.propositions)):
            parser.error("--propositions requires distinct full proposition IDs")
    elif args.output_dir:
        parser.error("--output-dir requires --propositions")
    manifest = legal_index.manifest(ROOT)
    sources = {s["id"]: s for s in manifest}
    folder = build_cache(manifest)
    if args.build_cache:
        print(folder)
        return 0

    def targets_for(pid):
        prop = json.loads((PROPOSITIONS / (pid + ".json")).read_text(encoding="utf-8"))
        return proposition_targets(prop)

    if args.propositions:
        jobs = [(targets_for(pid), pid) for pid in args.propositions]
    elif args.package:
        jobs = [(package_targets(args.package), args.package)]
    elif args.proposition:
        jobs = [(targets_for(args.proposition), args.proposition)]
    else:
        if not args.passage:
            parser.error("--source requires at least one --passage")
        jobs = [({args.source: args.passage}, args.source)]
    unknown = sorted({sid for targets, _ in jobs for sid in targets if sid not in sources})
    if unknown:
        raise ValueError("unknown source ID: " + ", ".join(unknown))
    mentions = json.loads((folder / "mentions.json").read_text())
    # Bound memory across the batch; no cache is reused across CLI invocations.

    @functools.lru_cache(maxsize=32 if args.propositions else None)
    def load(sid):
        return load_units(folder, sid)

    records = None
    for targets, title in jobs:
        bundle = gather(targets, sources, load, mentions)
        if args.json:
            print(json.dumps(bundle, ensure_ascii=False, indent=1))
            continue
        if records is None:
            records = records_by_passage()
        output = render(bundle, records, title, args.budget)
        if args.propositions:
            (args.output_dir / (title + ".md")).write_bytes(output.encode("utf-8"))
        else:
            sys.stdout.write(output)
    return 0


if __name__ == "__main__":
    sys.exit(main())

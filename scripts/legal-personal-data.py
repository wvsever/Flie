"""Reject archived legal sources that hold personal data of private persons (ADR 0055).

The archive is public. Official Gazette editions also publish notices about private
persons (guardianship, bankruptcy, estates) and national register numbers; the project
keeps only the pages it needs. This check re-extracts every archived copy and looks for
Belgian national register numbers with a valid check digit and for wording that only
appears in such notices. It prints source IDs and counts, never the matched text.

Usage:
  python3 scripts/legal-personal-data.py --check
"""
import argparse
import heapq
import importlib.util
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("legal_index", ROOT / "scripts/legal-index.py")
index = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = index
spec.loader.exec_module(index)

# YY.MM.DD-SSS.CC as printed, or eleven digits right after the words that introduce one.
NRN_LABELS = (("rijksregister", r"\w*"), ("registre national", ""),
              ("nationalregister", r"\w*"), ("NN", ""), ("INSZ", ""), ("NISS", ""))
NRN = re.compile(
    r"(?<![\d.])(\d{2})\.(\d{2})\.(\d{2})[-.](\d{3})\.(\d{2})(?!\d|\.\d)"
    r"|(?:" + "|".join(re.escape(prefix) + suffix for prefix, suffix in NRN_LABELS)
    + r")\W{0,20}(\d{2})(\d{2})(\d{2})(\d{3})(\d{2})(?!\d)",
    re.IGNORECASE,
)
NRN_DATE_PREFIX = re.compile(r"\d{2}\.")

# Wording of individual notices, not of the legislation that governs them.
# Each rule has a literal ASCII prefix, used both to build the full regex and
# to locate candidate start positions. The suffix retains the original rule.
NOTICE_RULES = (
    ("datum faillissement", ""),
    ("date de la faillite", ""),
    ("rechter-commissaris", r"\s*:"),
    ("juge", r"[- ]commissaire\s*:"),
    ("curator", r"\s*:"),
    ("curateur", r"\s*:"),
    ("vredegerecht van het ", r"(eerste |tweede |derde )?kanton"),
    ("justice de paix du ", r"(premier |deuxième |second |troisième )?canton"),
    ("friedensgericht des kantons", ""),
    ("beschermde persoon", r"\s*:"),
    ("personne prot", r"égée\s*:"),
    ("bewindvoerder over de ", r"(persoon|goederen)\s*:"),
    ("administrateur de la personne et des biens", r"\s*:"),
    ("onbeheerde nalatenschap van", ""),
    ("succession vacante de", ""),
)
NOTICE = re.compile("|".join(re.escape(prefix) + suffix for prefix, suffix in NOTICE_RULES), re.IGNORECASE)

# Copies archived before this check, recorded in the risk register as awaiting the owner's
# decision: source ID -> SHA-256 of the copy. Any other copy, or a changed copy, must pass.
KNOWN = {
    "brussels-lez-gazette-2022-07-11": "3483117977a423515e97247516897082621c1847019cc1bdcec7b07810ac3b9c",
    "flemish-lez-annex-gazette-2017-05-09": "2788a896316a0dfb1416a0db083ada8cf61c15adf5080d52a10419cc19b2fc53",
    "gazette-1999-05-21-works-signalling-annexes": "eaaf5ffff2eb3e0864d2acf80ec4080957dd1f973c9d9ec72ef97cf39b12cbac",
    "gazette-2025-04-29-codt-r-iv-1-1": "fed08797bf63b2667f85ffed3c828e9c35fc703df7f89aae4c3fba767236cb66",
}

NOTICE_LIMIT = 3


def valid_nrn(groups):
    yy, mm, dd, serial, check = groups[:5] if groups[0] else groups[5:]
    if not (0 <= int(mm) <= 12 and 0 <= int(dd) <= 31):
        return False
    base = int(yy + mm + dd + serial)
    return int(check) in (97 - base % 97, 97 - (2000000000 + base) % 97)


def prefix_positions(text, prefix):
    """Yield overlapping literal starts, including the second N in NNN."""
    start = text.find(prefix)
    while start >= 0:
        yield start
        start = text.find(prefix, start + 1)


def candidate_matches(regex, text, streams):
    """Preserve the full regex's leftmost, non-overlapping matching semantics."""
    end = 0
    for start in heapq.merge(*streams):
        if start < end:
            continue
        match = regex.match(text, start)
        if match:
            end = match.end()
            yield match


def findings(text):
    """Counts only; skip impossible start positions, never skip a full rule."""
    # Python's Unicode IGNORECASE also matches these non-ASCII variants of
    # ASCII letters. Keep positions unchanged (not casefold(), which expands
    # some characters); the original regex still decides every actual match.
    folded = text.replace("İ", "i").replace("ı", "i").replace("ſ", "s").replace("K", "k").lower()
    nrn_starts = [(m.start() for m in NRN_DATE_PREFIX.finditer(text))]
    nrn_starts.extend(prefix_positions(folded, prefix.lower()) for prefix, _ in NRN_LABELS)
    notice_starts = [prefix_positions(folded, prefix) for prefix, _ in NOTICE_RULES]
    nrn = sum(1 for m in candidate_matches(NRN, text, nrn_starts) if valid_nrn(m.groups()))
    notices = sum(1 for _ in candidate_matches(NOTICE, text, notice_starts))
    return nrn, notices


def flagged(nrn, notices):
    return nrn > 0 or notices >= NOTICE_LIMIT


def check(root=ROOT, known=KNOWN):
    problems, waived = [], []
    for source in index.manifest(root):
        if not source.get("file"):
            continue
        blocks, _, _ = index.load_source(root, source)
        nrn, notices = findings("\n".join(b.text for b in blocks))
        if not flagged(nrn, notices):
            continue
        line = f"{source['id']}: {nrn} national register numbers, {notices} notice markers"
        if source["id"] in known and known[source["id"]] == source.get("sha256"):
            waived.append(line)
        else:
            problems.append(line)
    return problems, waived


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", required=True)
    parser.parse_args()
    problems, waived = check()
    for line in waived:
        print("awaiting owner decision (risk register):", line)
    for line in problems:
        print("personal data:", line, file=sys.stderr)
    if problems:
        print("Archive only the pages the project needs; see ADR 0055 and scripts/legal-pdf-excerpt.py.",
              file=sys.stderr)
        sys.exit(1)
    print("legal-personal-data: ok")


if __name__ == "__main__":
    main()

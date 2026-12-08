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
NRN = re.compile(
    r"(?<![\d.])(\d{2})\.(\d{2})\.(\d{2})[-.](\d{3})\.(\d{2})(?!\d|\.\d)"
    r"|(?:rijksregister\w*|registre national|nationalregister\w*|NN|INSZ|NISS)\W{0,20}"
    r"(\d{2})(\d{2})(\d{2})(\d{3})(\d{2})(?!\d)",
    re.IGNORECASE,
)

# Wording of individual notices, not of the legislation that governs them.
NOTICE = re.compile(
    "|".join([
        r"datum faillissement",
        r"date de la faillite",
        r"rechter-commissaris\s*:",
        r"juge[- ]commissaire\s*:",
        r"curator\s*:",
        r"curateur\s*:",
        r"vredegerecht van het (eerste |tweede |derde )?kanton",
        r"justice de paix du (premier |deuxième |second |troisième )?canton",
        r"friedensgericht des kantons",
        r"beschermde persoon\s*:",
        r"personne protégée\s*:",
        r"bewindvoerder over de (persoon|goederen)\s*:",
        r"administrateur de la personne et des biens\s*:",
        r"onbeheerde nalatenschap van",
        r"succession vacante de",
    ]),
    re.IGNORECASE,
)

# Copies archived before this check, recorded in the risk register as awaiting the owner's
# decision: source ID -> SHA-256 of the copy. Any other copy, or a changed copy, must pass.
KNOWN = {
    "brussels-lez-gazette-2022-07-11": "3483117977a423515e97247516897082621c1847019cc1bdcec7b07810ac3b9c",
    "brussels-roadworks-decree-2019-gazette-annexes": "b7257ce8cfc334ec6168da6ca7b3066460437f117d0db94cb5cfb417208f8150",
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


def findings(text):
    """Counts only: valid national register numbers and notice markers."""
    nrn = sum(1 for m in NRN.finditer(text) if valid_nrn(m.groups()))
    notices = len(NOTICE.findall(text))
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

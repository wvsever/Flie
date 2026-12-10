"""Copy a DOCX with the person names in its file properties cleared (ADR 0055).

Clears dc:creator and cp:lastModifiedBy (docProps/core.xml), Manager and Company
(docProps/app.xml) and the w:author and w:initials attributes of comments and tracked
changes in word/*.xml. Every other member is copied unchanged, with a fixed timestamp, so
the same input always gives the same bytes. Prints which properties were cleared, never
their values.

Usage:
  python3 scripts/legal-docx-clean.py in.docx out.docx
"""
import re
import sys
import zipfile

FIXED_TIME = (2000, 1, 1, 0, 0, 0)
PROPERTIES = {
    "docProps/core.xml": ["dc:creator", "cp:lastModifiedBy"],
    "docProps/app.xml": ["Manager", "Company"],
}
ATTRIBUTES = ["w:author", "w:initials"]


def clean(name, data, cleared):
    if name in PROPERTIES:
        text = data.decode("utf-8")
        for tag in PROPERTIES[name]:
            pattern = re.compile(rf"(<{tag}(?:\s[^>]*)?>)([^<]*)(</{tag}>)")
            if any(m.group(2).strip() for m in pattern.finditer(text)):
                cleared.append(f"{name} {tag}")
            text = pattern.sub(r"\1\3", text)
        return text.encode("utf-8")
    if name.startswith("word/") and name.endswith(".xml"):
        text = data.decode("utf-8")
        for attribute in ATTRIBUTES:
            pattern = re.compile(rf'{attribute}="[^"]+"')
            count = len(pattern.findall(text))
            if count:
                cleared.append(f"{name} {attribute} x{count}")
            text = pattern.sub(f'{attribute}=""', text)
        return text.encode("utf-8")
    return data


def main(source, target):
    cleared = []
    with zipfile.ZipFile(source) as zin, zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            member = zipfile.ZipInfo(info.filename, FIXED_TIME)
            member.compress_type = zipfile.ZIP_DEFLATED
            member.external_attr = info.external_attr
            zout.writestr(member, clean(info.filename, zin.read(info.filename), cleared))
    print("cleared:", ", ".join(cleared) or "nothing")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])

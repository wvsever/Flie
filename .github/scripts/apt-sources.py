"""Limit apt on a CI runner to the Ubuntu archive before installing system packages.

GitHub's Ubuntu runner images ship extra package repositories (for example packages.microsoft.com). `apt-get update`
fails as a whole when one of them is unavailable: on 13 December 2026 packages.microsoft.com answered 403 and apt
refused it as "no longer signed", which failed `playwright install --with-deps` although every package Chromium
needs comes from the Ubuntu archive (CI run 49164526632). Jobs that only need Ubuntu packages therefore disable the
other source files on their throwaway runner.

Only whole source files are disabled (moved to sources.list.d.disabled/); nothing is added, no key is touched and
signature checking stays on, so apt still verifies every index and package it downloads. A source file is kept when
every URI in it is an Ubuntu archive or the runner's Ubuntu mirror list. The main /etc/apt/sources.list is kept as is.
apt also gets bounded download retries (Acquire::Retries).

Usage: sudo python3 apt-sources.py [--root /]   (prints what it disabled)
"""
import os
import pathlib
import re
import sys
from urllib.parse import urlsplit

UBUNTU_HOSTS = re.compile(r"(?:[a-z0-9-]+\.)*(?:archive|security|ports|esm)\.ubuntu\.com\Z|"
                          r"(?:[a-z0-9-]+\.)*archive\.canonical\.com\Z")
URI = re.compile(r"\b(?:mirror\+file|https?|mirror\+https?):\S+")
MIRROR_LISTS = {"/etc/apt/apt-mirrors.txt"}
RETRIES = 'Acquire::Retries "3";\nAcquire::http::Timeout "30";\nAcquire::https::Timeout "30";\n'


def ubuntu_only(text):
    """True when every URI of an apt source file points at the Ubuntu archive."""
    uris = URI.findall("\n".join(line.split("#", 1)[0] for line in text.splitlines()))
    for uri in uris:
        if uri.startswith("mirror+file:"):
            if uri[len("mirror+file:"):] not in MIRROR_LISTS:
                return False
            continue
        host = (urlsplit(uri.removeprefix("mirror+")).hostname or "").lower()
        if not UBUNTU_HOSTS.fullmatch(host):
            return False
    return True


def restrict(root="/"):
    """Disable non-Ubuntu source files under root; returns the disabled file names."""
    base = pathlib.Path(root, "etc/apt")
    parts, disabled_dir = base / "sources.list.d", base / "sources.list.d.disabled"
    disabled = []
    if parts.is_dir():
        for path in sorted(parts.iterdir()):
            if not path.is_file() or path.suffix not in {".list", ".sources"}:
                continue
            if ubuntu_only(path.read_text(encoding="utf-8", errors="replace")):
                continue
            disabled_dir.mkdir(exist_ok=True)
            os.replace(path, disabled_dir / path.name)
            disabled.append(path.name)
    conf = base / "apt.conf.d"
    if conf.is_dir():
        (conf / "80-ci-retries").write_text(RETRIES, encoding="utf-8")
    return disabled


def main(argv):
    root = argv[argv.index("--root") + 1] if "--root" in argv else "/"
    disabled = restrict(root)
    print("apt: disabled non-Ubuntu sources: " + (", ".join(disabled) if disabled else "none"))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

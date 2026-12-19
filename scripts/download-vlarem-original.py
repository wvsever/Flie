#!/usr/bin/env python3
"""Archive original Codex JSON without replacing the existing evidence text."""
import datetime
import hashlib
import json
from pathlib import Path
from urllib.request import Request, urlopen

BASE = "https://codex.opendata.api.vlaanderen.be/api"
NUMAC = 1995035883
ROOT = Path(__file__).resolve().parents[1] / "legal-sources"

def fetch(url):
    with urlopen(Request(url, headers={"Accept": "application/json"}), timeout=180) as response:
        return response.read()

def main():
    detail = json.loads(fetch(f"{BASE}/WetgevingDocument/numac/{NUMAC}"))
    if int(detail["Numac"]) != NUMAC:
        raise ValueError("Unexpected NUMAC")
    url = f"{BASE}/WetgevingDocument/{int(detail['Id'])}/VolledigDocument"
    raw = fetch(url)
    document = json.loads(raw)
    if int(document["Document"]["Numac"]) != NUMAC or not document.get("Inhoud"):
        raise ValueError("Unexpected or empty document")
    digest = hashlib.sha256(raw).hexdigest()
    target = ROOT / f"flemish-vlarem-ii-1995-{digest}.json"
    target.write_bytes(raw)
    target.with_suffix(".metadata.json").write_text(json.dumps({
        "url": url, "numac": NUMAC, "sha256": digest,
        "retrievedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "bytes": len(raw)
    }, indent=2) + "\n", encoding="utf-8")
    print(target)

if __name__ == "__main__":
    main()

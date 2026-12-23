"""Canonical reviewed-source registry entries using the locked repository formatter.

Format only a synthetic TypeScript array, never the existing registry or archive.
The same renderer is used to prepare and independently verify exact insertions.
"""
import os
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]


def ts_string(value):
    if not isinstance(value, str) or re.search(r"[\x00-\x1f\x7f\u2028\u2029|]", value):
        raise ValueError("UNSAFE_REGISTRY_FIELD")
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def render_registry_entry(source, archive_sha256):
    if not re.fullmatch(r"[0-9a-f]{64}", archive_sha256):
        raise ValueError("INVALID_ARCHIVE_DIGEST")
    fields = [("id", source["id"]), ("title", source["title"]), ("url", source["url"]),
              ("how", "browser"), ("authority", source["authority"]), ("status", source["status"])]
    if source["format"] in {"html", "pdf"}:
        fields.append(("ext", source["format"]))
    fields.append(("sha256", archive_sha256))
    if "recopyOf" in source:
        fields.append(("recopyOf", source["recopyOf"]["sourceId"]))
    prefix, suffix = "const sources = [\n", "];\n"
    entry = "  {\n" + "".join("    " + key + ": " + ts_string(value) + ",\n"
                              for key, value in fields) + "  },\n"
    env = {key: value for key, value in os.environ.items()
           if key not in {"GH_TOKEN", "GITHUB_TOKEN"}}
    formatted = subprocess.run(
        [str(ROOT / "node_modules/.bin/prettier"), "--config", str(ROOT / ".prettierrc"),
         "--parser", "typescript"], input=prefix + entry + suffix, encoding="utf-8",
        stdout=subprocess.PIPE, check=True, timeout=30, cwd=ROOT, env=env).stdout
    if not formatted.startswith(prefix) or not formatted.endswith(suffix):
        raise ValueError("UNEXPECTED_REGISTRY_FORMAT")
    return formatted[len(prefix):-len(suffix)].removesuffix("\n")

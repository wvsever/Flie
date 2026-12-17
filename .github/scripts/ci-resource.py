"""Advisory resource diagnostics for trusted CI commands; no dependency or credentials."""
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import time

# Only numeric fields and fixed labels are emitted, never command arguments or paths.
LABEL = re.compile(r"[A-Za-z0-9][A-Za-z0-9 _-]{0,80}\Z")
FIELDS = ("userSeconds", "systemSeconds", "peakRssKiB", "fsInputBlocks", "fsOutputBlocks")
FORMAT = "%U %S %M %I %O"
CACHE_PATHS = {
    "npm": (Path.home() / ".npm",),
    "playwright": (Path.home() / ".cache/ms-playwright",),
    "static": (Path("node_modules/.cache/prettier"), Path("node_modules/.cache/tsc")),
    "legal-extraction": (Path(".cache/legal-index"),),
    "legal-evidence": (Path(".cache/legal-review/passes.json"),),
    "factory": (Path("docs/legal-knowledge/review/.cache"), Path(".cache/legal-context"),
                Path(".cache/legal-index")),
}


def emit(marker, row):
    try:
        print(marker + json.dumps(row, sort_keys=True), flush=True)
    except OSError:
        pass


def parse_metrics(text):
    # GNU time may prepend its own signal/exit diagnostic. Only accept the final numeric line.
    lines = text.strip().splitlines()
    if not lines or not re.fullmatch(r"\d+(?:\.\d+)? \d+(?:\.\d+)? \d+ \d+ \d+", lines[-1]):
        return None
    values = lines[-1].split()
    return dict(zip(FIELDS, [float(values[0]), float(values[1]), *map(int, values[2:])]))


def normalized_exit(code):
    return 128 - code if code < 0 else code


def profile(label, command):
    label = label if LABEL.fullmatch(label) else "other"
    start = time.monotonic()
    metrics = None
    path = None
    wrapper = Path("/usr/bin/time")
    try:
        if wrapper.is_file() and os.access(wrapper, os.X_OK):
            try:
                fd, path = tempfile.mkstemp(prefix="flie-ci-time-")
                os.close(fd)
            except OSError:
                path = None
        if path is not None:
            # GNU time forwards the command exit code. Never retry a command because profiling failed.
            result = subprocess.run([str(wrapper), "-f", FORMAT, "-o", path, "--", *command])
            try:
                metrics = parse_metrics(Path(path).read_text(encoding="utf-8")[:4096])
            except (OSError, UnicodeError):
                pass
        else:
            result = subprocess.run(command)
        return normalized_exit(result.returncode)
    finally:
        if path is not None:
            try:
                os.unlink(path)
            except OSError:
                pass
        row = {"label": label, "wallSeconds": round(time.monotonic() - start, 3),
               "exitCode": normalized_exit(result.returncode) if "result" in locals() else None,
               "resources": metrics}
        emit("CI resource timing v1: ", row)


def cache_state(hit, matched):
    if hit == "true":
        return "exact"
    if matched == "true":
        return "partial" if hit == "false" else "restored_unknown"
    return "miss" if matched == "false" or hit == "false" else "unknown"


def cache_report(family, hit, matched):
    if family not in CACHE_PATHS:
        return
    sizes = []
    deadline = time.monotonic() + 3
    for path in CACHE_PATHS[family]:
        if not path.exists():
            sizes.append(0)
            continue
        try:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise TimeoutError
            result = subprocess.run(["du", "-sk", "--", str(path)], capture_output=True,
                                    timeout=remaining, check=True, text=True)
            sizes.append(int(result.stdout.split()[0]))
        except (OSError, subprocess.SubprocessError, ValueError, IndexError):
            sizes.append(None)
    try:
        free = shutil.disk_usage(".").free
    except OSError:
        free = None
    # setup-node reports whether a cache was restored, not its exact key match.
    state = ("restored_unknown" if hit == "true" else "miss" if hit == "false" else "unknown") if family == "npm" else cache_state(hit, matched)
    emit("CI cache diagnostic v1: ", {"family": family, "state": state,
                                       "localAllocatedKiB": sum(sizes) if None not in sizes else None,
                                       "workspaceFreeBytes": free})


def main(argv):
    if len(argv) >= 4 and argv[0] == "run" and argv[2] == "--":
        return profile(argv[1], argv[3:])
    if len(argv) == 4 and argv[0] == "cache":
        cache_report(*argv[1:])
        return 0
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

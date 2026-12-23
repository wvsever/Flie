"""Run the repository formatting check and, when it fails, print the exact correction.

Authors without a local checkout cannot run Prettier, so a bare file name costs them another
failed CI run. The check itself is unchanged: this only explains a failure and never edits a file.
"""
import difflib
from pathlib import Path
import re
import subprocess
import sys

MAX_FILES = 20
MAX_LINES = 400
ANSI = re.compile(r"\x1b\[[0-9;]*m")


def failing_paths(output, root):
    """Files Prettier reported as `[warn] path`; its closing summary line is not a file."""
    found = re.findall(r"^\[warn\] (.+)$", ANSI.sub("", output), re.MULTILINE)
    return [path for path in found if (root / path).is_file()]


def correction(prettier, path, root, command=subprocess.run):
    done = command([*prettier, "--", path], cwd=root, capture_output=True, text=True)
    if done.returncode != 0:
        return [f"{path}: Prettier cannot format this file; see its error above"]
    before = (root / path).read_text(encoding="utf-8")
    return list(difflib.unified_diff(before.splitlines(), done.stdout.splitlines(),
                                     f"a/{path}", f"b/{path}", lineterm=""))


def explain(prettier, paths, root, command=subprocess.run):
    if not paths:
        return
    print("Apply this correction, or run `npm run format`:", flush=True)
    lines = [line for path in paths[:MAX_FILES] for line in correction(prettier, path, root, command)]
    print("\n".join(lines[:MAX_LINES]), flush=True)
    if len(paths) > MAX_FILES or len(lines) > MAX_LINES:
        print("Correction shortened; run `npm run format` for all of it", flush=True)


def check(argv, prettier, root, command=subprocess.run):
    """Run one Prettier check, echo its output and return its exit code."""
    done = command(argv, cwd=root, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(done.stdout, end="", flush=True)
    if done.returncode != 0:
        explain(prettier, failing_paths(done.stdout, root), root, command)
    return done.returncode


if __name__ == "__main__":
    sys.exit(check(["npm", "run", "format:check"], ["node", "node_modules/prettier/bin/prettier.cjs"],
                   Path.cwd()))

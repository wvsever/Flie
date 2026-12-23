"""Check only verified changed files in reduced legal CI using the root lockfile."""
import importlib.util
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import tempfile
import time

diff_spec = importlib.util.spec_from_file_location("ci_format_diff", Path(__file__).with_name("ci-format-diff.py"))
diff = importlib.util.module_from_spec(diff_spec)
diff_spec.loader.exec_module(diff)


def locked_prettier(package, lock):
    version = package["devDependencies"]["prettier"]
    entry = lock["packages"]["node_modules/prettier"]
    if (lock["lockfileVersion"] != 3 or entry["version"] != version
            or lock["packages"][""]["devDependencies"]["prettier"] != version
            or not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version)
            or not entry["resolved"].startswith("https://registry.npmjs.org/prettier/")
            or not entry["integrity"].startswith("sha512-")
            or any(entry.get(key) for key in ("dependencies", "optionalDependencies", "peerDependencies"))
            or entry["bin"] != {"prettier": "bin/prettier.cjs"}):
        raise ValueError("Unsupported Prettier lock entry; full dependency installation required")
    root = {"name": "flie-ci-formatter", "version": "0.0.0", "devDependencies": {"prettier": version}}
    return root, dict(root, lockfileVersion=3, requires=True,
                      packages={"": root, "node_modules/prettier": entry})


def paths_from_manifest(manifest, root):
    paths = json.loads(manifest)
    if not isinstance(paths, list) or not all(isinstance(p, str) for p in paths):
        raise ValueError("Invalid changed-file manifest")
    if len(set(paths)) != len(paths):
        raise ValueError("Duplicate changed paths")
    for path in paths:
        p = PurePosixPath(path)
        file = root / path
        if (p.is_absolute() or ".." in p.parts or p.as_posix() != path
                or not file.is_file() or file.is_symlink()
                or not file.resolve().is_relative_to(root.resolve())):
            raise ValueError(f"Invalid or missing changed file: {path!r}")
    return paths


def run(root, manifest, expected_head, command=subprocess.run):
    if not re.fullmatch(r"[0-9a-f]{40}", expected_head):
        raise ValueError("Missing verified checkout SHA")
    actual = command(["git", "rev-parse", "HEAD"], cwd=root, check=True,
                     capture_output=True, text=True).stdout.strip()
    if actual != expected_head:
        raise ValueError("Formatting checkout differs from classified tree")
    if manifest == "ALL":
        # Oversized, verified legal changes still require full formatting.
        # Never interpret an absent or malformed manifest as an empty list.
        print("Large legal change: checking repository-wide formatting", flush=True)
        command(["python3", str(root / ".github/scripts/ci-retry.py"), "--", "npm", "ci"],
                cwd=root, check=True)
        command(["npm", "run", "format:check"], cwd=root, check=True)
        return
    paths = paths_from_manifest(manifest, root)
    print(f"Changed-file formatting candidates: {len(paths)}", flush=True)
    if not paths:
        return
    package = json.loads((root / "package.json").read_text(encoding="utf-8"))
    lock = json.loads((root / "package-lock.json").read_text(encoding="utf-8"))
    try:
        package, lock = locked_prettier(package, lock)
    except (ValueError, KeyError, TypeError, AttributeError):
        print("Unsupported standalone Prettier lock; running full formatting check", flush=True)
        command(["python3", str(root / ".github/scripts/ci-retry.py"), "--", "npm", "ci"],
                cwd=root, check=True)
        command(["npm", "run", "format:check"], cwd=root, check=True)
        return
    with tempfile.TemporaryDirectory(prefix="flie-prettier-") as directory:
        target = Path(directory)
        (target / "package.json").write_text(json.dumps(package), encoding="utf-8")
        (target / "package-lock.json").write_text(json.dumps(lock), encoding="utf-8")
        start = time.monotonic()
        command(["python3", str(root / ".github/scripts/ci-retry.py"), "--",
                 "npm", "ci", "--prefix", directory, "--ignore-scripts", "--no-audit",
                 "--no-fund", "--workspaces=false", "--include=dev"], cwd=root, check=True)
        print(f"Prettier-only installation: {time.monotonic() - start:.2f}s", flush=True)
        start = time.monotonic()
        # Explicit paths retain Prettier's normal ignore/config resolution.
        # JSONL is not supported by Prettier; legal validators still check it.
        prettier = ["node", str(target / "node_modules/prettier/bin/prettier.cjs")]
        for offset in range(0, len(paths), 100):
            files = ["--ignore-unknown", "--", *["./" + p for p in paths[offset:offset + 100]]]
            try:
                command([*prettier, "--check", *files], cwd=root, check=True)
            except subprocess.CalledProcessError:
                listed = command([*prettier, "--list-different", *files], cwd=root,
                                 capture_output=True, text=True).stdout or ""
                diff.explain(prettier, [p for p in listed.splitlines() if (root / p).is_file()], root, command)
                raise
        print(f"Changed-file Prettier: {time.monotonic() - start:.2f}s", flush=True)


if __name__ == "__main__":
    run(Path.cwd(), os.environ["FORMAT_PATHS"], os.environ["FORMAT_HEAD"])

"""Change guard for the review factory (ADR 0058 amendment, point 5). Reads git, writes nothing, no network.

Compares the merge base of a ref and HEAD (or the working tree) with the new state, looking at changed files only.
It refuses what silently destroys review history or lets a stale improver overwrite a newer revision:

(a) an existing production or experimental trial result file is modified, renamed or deleted
    (results are append-only; added files are fine);
(b) a proposition file is deleted (retire it with lifecycle, never by deletion);
(c) the digest of a proposition that has any factory result item referencing it changed, and the change is not a
    chain of IMPROVEMENT items added in this change that leads from the digest at base to the new digest
    (item.inputSha256 == digest now at base ... item.outputSha256 == new digest). A stale improver that read an
    older revision starts its chain at a digest that is no longer the base's, so a merge of concurrent edits fails;
(d) an existing lifecycle.successorIds entry or a SUPERSEDES / SPLIT_FROM / MERGED_FROM relationship is removed;
(e) an existing secondOpinions entry is removed or altered, or the formal `review` is removed, or replaced
    while the old one still binds the record's new digest (an old review whose propositionSha256 no longer
    matches the new digest is stale history; replacing it with a new review is allowed).
"""
import json
import pathlib
import subprocess

from . import history_reconciliation, queue, repair_publication

RESULTS = queue.RESULTS
TRIALS = "docs/legal-knowledge/review/trials"
PROPS = queue.PROP_DIR
REPLACEMENT = ("SUPERSEDES", "SPLIT_FROM", "MERGED_FROM")


class GuardError(Exception):
    """The guard could not run (bad ref, no merge base); not a verdict."""


def _git(root, *args, input=None):
    done = subprocess.run(["git", *args], cwd=root, input=input, capture_output=True)
    if done.returncode:
        raise GuardError(f"git {args[0]} failed: {done.stderr.decode(errors='replace').strip()[:300]}")
    return done.stdout


class Reader:
    """Read many files of one revision with a single git process, or of the working tree."""

    def __init__(self, root, rev):
        self.root, self.rev = pathlib.Path(root), rev

    def read_many(self, paths):
        paths = list(paths)
        if self.rev is None:
            return {p: (self.root / p).read_bytes() if (self.root / p).is_file() else None for p in paths}
        if not paths:
            return {}
        if any("\n" in p or "\r" in p for p in paths):  # would desynchronise the batch protocol: fail closed
            raise GuardError("a changed path contains a line break; rename it")
        raw = _git(self.root, "cat-file", "--batch", input="".join(f"{self.rev}:{p}\n" for p in paths).encode())
        out, pos = {}, 0
        for p in paths:
            end = raw.index(b"\n", pos)
            header = raw[pos:end].split()
            pos = end + 1
            if header[-1] == b"missing":
                out[p] = None
                continue
            size = int(header[2])
            out[p] = raw[pos:pos + size]
            pos += size + 1
        return out

    def list_dir(self, directory):
        if self.rev is None:
            d = self.root / directory
            return sorted(f"{directory}/{p.name}" for p in d.glob("*.json")) if d.is_dir() else []
        names = _git(self.root, "ls-tree", "--name-only", self.rev, f"{directory}/").decode().split("\n")
        return sorted(n for n in names if n.endswith(".json"))


def changed_files(root, base_commit, worktree, head="HEAD"):
    args = ["diff", "--name-status", "--no-renames", "-z", base_commit] + ([] if worktree else [head])
    parts = _git(root, *args).decode().split("\0")
    changes = [(parts[i], parts[i + 1]) for i in range(0, len(parts) - 1, 2)]
    if worktree:  # files not yet added to git are new in the working tree too
        untracked = _git(root, "ls-files", "--others", "--exclude-standard", "-z").decode().split("\0")
        changes += [("A", path) for path in untracked if path]
    return changes


def _json(raw):
    try:
        return json.loads(raw) if raw is not None else None
    except ValueError:
        return None


def _replacement_edges(record):
    return {(r.get("type"), r.get("target")) for r in (record.get("relationships") or []) if r.get("type") in REPLACEMENT}


def _successors(record):
    life = record.get("lifecycle")
    return set(life.get("successorIds", [])) if isinstance(life, dict) else set()


def _improvement_edges(entries):
    """{propositionId: {inputSha256: {outputSha256}}} from IMPROVEMENT result items."""
    out = {}
    for result in entries:
        if not isinstance(result, dict) or result.get("phase") != "IMPROVEMENT":
            continue
        for item in result.get("items") or []:
            if isinstance(item, dict) and item.get("inputSha256") and item.get("outputSha256"):
                out.setdefault(item.get("propositionId"), {}).setdefault(item["inputSha256"], set()).add(item["outputSha256"])
    return out


def _reaches(edges, start, goal):
    seen, todo = set(), [start]
    while todo:
        node = todo.pop()
        if node == goal:
            return True
        if node not in seen:
            seen.add(node)
            todo.extend(edges.get(node, ()))
    return False


def _referenced(entries):
    ids = set()
    for result in entries:
        if isinstance(result, dict):
            ids |= {i.get("propositionId") for i in result.get("items") or [] if isinstance(i, dict)}
            ids |= {b.get("propositionId") for b in result.get("blocked") or [] if isinstance(b, dict)}
    return ids


def run(root, base, worktree=False, head="HEAD"):
    """Returns (problems, number of changed files looked at). head: the commit to judge (default HEAD); it is read
    with git plumbing only, so a remote executor can judge a branch without checking it out."""
    root = pathlib.Path(root)
    if worktree and head != "HEAD":
        raise GuardError("--worktree judges the working tree; it cannot be combined with another head")
    mb = _git(root, "merge-base", base, head).decode().strip()
    if not mb:
        raise GuardError(f"no merge base of {base} and {head} (shallow clone? fetch the base branch with its history)")
    changes = changed_files(root, mb, worktree, head)
    problems = []
    old, new = Reader(root, mb), Reader(root, None if worktree else head)

    added_results = []
    for status, path in changes:
        production = path.startswith(RESULTS + "/")
        trial = path.startswith(TRIALS + "/") and "/results/" in path[len(TRIALS) + 1:]
        assessment = path.startswith("docs/legal-knowledge/review/assessments/") and path.endswith(".json")
        if assessment and status != "A":
            problems.append(f"(a) assessment file {path} changed; assessments are append-only history")
        temporal = path.startswith("docs/legal-knowledge/review/temporal-attestations/") and path.endswith(".json")
        if temporal and status != "A":
            problems.append(f"(a) temporal attestation file {path} changed; attestations are append-only history")
        if path.startswith(repair_publication.DIRECTORY + "/"):
            if status != "A":
                problems.append(f"(a) repair file {path} changed; repair receipts are append-only")
            else:
                try:
                    record = _json(new.read_many([path])[path])
                    if path != repair_publication.path_for(record):
                        raise ValueError("repair filename does not match content digest")
                except (ValueError, KeyError, TypeError) as error:
                    problems.append(f"(a) invalid repair receipt {path}: {error}")
        if path.startswith(history_reconciliation.DIRECTORY + "/"):
            if status != "A":
                problems.append(f"(a) reconciliation file {path} changed; reconciliation is append-only")
            else:
                try:
                    record = _json(new.read_many([path])[path])
                    history_reconciliation.validate_shape(record)
                    expected = f"{history_reconciliation.DIRECTORY}/{history_reconciliation.record_id(record)}.json"
                    if path != expected:
                        raise ValueError("reconciliation filename does not match content digest")
                except (ValueError, KeyError, TypeError) as error:
                    problems.append(f"(a) invalid reconciliation {path}: {error}")
        if production or trial:
            if status == "A":
                if production:
                    added_results.append(path)
            else:
                kind = {"M": "modified", "D": "deleted"}.get(status[0], "changed")
                problems.append(f"(a) result file {path} was {kind}; results are append-only history")
    for status, path in changes:
        if status == "D" and path.startswith(PROPS + "/"):
            problems.append(f"(b) proposition file {path} was deleted; retire a record with lifecycle instead")

    modified = [p for s, p in changes if s == "M" and p.startswith(PROPS + "/") and p.endswith(".json")]
    if modified:
        review = queue.review_module()
        before, after = old.read_many(modified), new.read_many(modified)
        all_results = [_json(r) for r in new.read_many(new.list_dir(RESULTS)).values()]
        referenced = _referenced(all_results)
        edges = _improvement_edges(_json(r) for r in new.read_many(added_results).values())
        for path in modified:
            a, b = _json(before[path]), _json(after[path])
            if not isinstance(a, dict) or not isinstance(b, dict):
                continue
            pid = a.get("id") or pathlib.Path(path).stem
            lost = sorted(_successors(a) - _successors(b))
            if lost:
                problems.append(f"(d) {pid}: successorIds removed: {', '.join(lost)}")
            lost = sorted(_replacement_edges(a) - _replacement_edges(b))
            if lost:
                problems.append(f"(d) {pid}: replacement relationship removed: "
                                f"{', '.join(f'{t} {x}' for t, x in lost)}")
            digest_a, digest_b = review.proposition_digest(a), review.proposition_digest(b)
            if pid in referenced and digest_a != digest_b and not _reaches(edges.get(pid, {}), digest_a, digest_b):
                problems.append(f"(c) {pid}: digest changed {digest_a[:12]} -> {digest_b[:12]} without an IMPROVEMENT "
                                f"result added in this change that read {digest_a[:12]} and wrote {digest_b[:12]}; "
                                f"a stale improver may have overwritten a newer revision")
            ra, rb = a.get("review"), b.get("review")
            if ra is not None:
                if rb is None and ra.get("propositionSha256") == digest_b:
                    problems.append(f"(e) {pid}: the formal review was removed while it still binds the record")
                elif rb != ra and ra.get("propositionSha256") == digest_b:
                    problems.append(f"(e) {pid}: the formal review was replaced while the old one still binds the "
                                    f"record")
            for opinion in a.get("secondOpinions") or []:
                if opinion not in (b.get("secondOpinions") or []):
                    problems.append(f"(e) {pid}: a second opinion by {opinion.get('reviewer')} was removed or altered")
    return problems, len(changes)

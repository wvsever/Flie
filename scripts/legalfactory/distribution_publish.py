"""Trusted main-only publication of immutable legal knowledge. No deployment or resource creation."""
import argparse
import datetime
import json
import os
import pathlib
import re
import urllib.error
import urllib.parse
import urllib.request

from . import distribution as d


def validate(version, objects):
    """Check the complete reachable graph and all content-addressed bindings before any write."""
    visited = set()
    propositions = set()

    def load(key):
        if not isinstance(key, str) or not d.DIGEST.fullmatch(key):
            raise ValueError("invalid object locator")
        raw = objects[key]
        if len(raw) > d.MAX_OBJECT_BYTES or d.sha(raw) != key:
            raise ValueError("invalid object bytes")
        visited.add(key)
        return json.loads(raw)

    manifest = load(version)
    if (manifest["schema"] != d.SCHEMA or manifest["domain"] != "construction"
            or not re.fullmatch(r"[a-f0-9]{40}", manifest["baseCommit"])
            or not all(d.DIGEST.fullmatch(manifest[k]) for k in ("corpusDigest", "sourceRegistryDigest"))
            or not manifest["trustedRetrievalVersion"] or not manifest["applicabilityVersion"]):
        raise ValueError("invalid manifest provenance")
    date = manifest["asOf"]
    if datetime.date.fromisoformat(date).isoformat() != date:
        raise ValueError("invalid manifest date")
    seen_kinds, pages = set(), 0
    for part in manifest["partitions"]:
        kind = part["kind"]
        if not d.KIND.fullmatch(kind) or kind in seen_kinds:
            raise ValueError("invalid or duplicate partition")
        seen_kinds.add(kind)
        pages += len(part["pages"])
        if pages > d.MAX_PAGES:
            raise ValueError("page budget exceeded")
        for locator in part["pages"]:
            entries = load(locator)
            if not isinstance(entries, list) or not 1 <= len(entries) <= d.PAGE_SIZE:
                raise ValueError("invalid page")
            for row in entries:
                pid = row["id"]
                if not d.ID.fullmatch(pid) or pid in propositions or not d.DIGEST.fullmatch(row["digest"]):
                    raise ValueError("invalid or duplicate proposition")
                propositions.add(pid)
                detail = load(row["detailDigest"])
                if (row["kind"] != kind or any(detail[k] != row[k] for k in
                        ("id", "digest", "kind", "title", "actor", "jurisdiction"))
                        or detail["applicability"] != "UNKNOWN" or not detail["sourceReferences"]
                        or not detail["verifiedScope"]):
                    raise ValueError("detail binding mismatch")
                approved = detail.get("approvedEvaluation")
                if approved is not None:
                    from . import applicability
                    mapping, proof = approved["mapping"], approved["provenance"]
                    applicability.check_mapping(mapping)
                    if (approved["engineVersion"] != applicability.VERSION or approved["asOf"] != date
                            or mapping["propositionId"] != pid or mapping["propositionDigest"] != row["digest"]
                            or proof["propositionDigest"] != row["digest"]
                            or proof["baseCommit"] != manifest["baseCommit"]
                            or proof["corpusDigest"] != manifest["corpusDigest"]
                            or proof["sourceRegistryDigest"] != manifest["sourceRegistryDigest"]
                            or proof["policyVersion"] != manifest["policyVersion"]
                            or proof["mappingDigest"] != applicability.digest(mapping)):
                        raise ValueError("approved evaluation binding mismatch")
    if visited != set(objects):
        raise ValueError("unreachable distribution objects")
    return date


def publish(store, version, objects):
    date = validate(version, objects)
    current = store.version(version)
    if current is not None and (current["revoked"] or current["as_of"] != date):
        raise ValueError("version revoked or date mismatch")
    created = reused = uploaded_bytes = 0
    # Manifest last; registry registration only after all objects are verified.
    for digest in sorted(objects, key=lambda key: (key == version, key)):
        raw = objects[digest]
        existing = store.read(digest)
        if existing is None:
            store.put(digest, raw)
            existing = store.read(digest)
            created += 1
            uploaded_bytes += len(raw)
        else:
            reused += 1
        if existing != raw:
            raise ValueError("remote object integrity mismatch")
    store.register(version, date)
    current = store.version(version)
    if current != {"as_of": date, "revoked": 0}:
        raise ValueError("registration refused or concurrently revoked")
    return {"version": version, "asOf": date, "createdObjects": created, "reusedObjects": reused,
            "uploadedBytes": uploaded_bytes, "bundleBytes": sum(map(len, objects.values()))}


def revoke(store, version, date):
    if not d.DIGEST.fullmatch(version) or datetime.date.fromisoformat(date).isoformat() != date:
        raise ValueError("invalid revocation identity")
    store.revoke(version, date)
    if store.version(version) != {"as_of": date, "revoked": 1}:
        raise ValueError("revocation not verified")
    return {"version": version, "asOf": date, "revoked": True}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        # Never forward a bearer token to another host.
        return None


class Cloudflare:
    """Narrow Cloudflare REST adapter. All credentials stay in the process environment."""
    def __init__(self):
        account = os.environ["CLOUDFLARE_ACCOUNT_ID"]
        database = os.environ["FLIE_LEGAL_D1_ID"]
        bucket = os.environ["FLIE_LEGAL_R2_BUCKET"]
        self.token = os.environ["CLOUDFLARE_API_TOKEN"]
        if (not re.fullmatch(r"[a-f0-9]{32}", account)
                or not re.fullmatch(r"[a-f0-9-]{36}", database)
                or not re.fullmatch(r"[a-z0-9][a-z0-9-]{1,61}[a-z0-9]", bucket)
                or not self.token):
            raise ValueError("invalid publisher configuration")
        base = "https://api.cloudflare.com/client/v4/accounts/" + account
        self.d1 = base + "/d1/database/" + database + "/query"
        self.r2 = base + "/r2/buckets/" + bucket + "/objects/"
        self.opener = urllib.request.build_opener(NoRedirect())

    def request(self, method, url, data=None, missing=False):
        headers = {"Authorization": "Bearer " + self.token}
        if data is not None:
            headers["Content-Type"] = "application/octet-stream" if method == "PUT" else "application/json"
        request = urllib.request.Request(url, data=data, method=method, headers=headers)
        try:
            with self.opener.open(request, timeout=60) as response:
                raw = response.read(d.MAX_OBJECT_BYTES + 1)
                if len(raw) > d.MAX_OBJECT_BYTES:
                    raise ValueError("Cloudflare response exceeds limit")
                return raw
        except urllib.error.HTTPError as error:
            if missing and error.code == 404:
                return None
            raise ValueError("Cloudflare request failed: HTTP " + str(error.code)) from None

    def object_url(self, digest):
        if not d.DIGEST.fullmatch(digest):
            raise ValueError("invalid object digest")
        return self.r2 + urllib.parse.quote("legal/v2/objects/" + digest, safe="")

    def read(self, digest):
        return self.request("GET", self.object_url(digest), missing=True)

    def put(self, digest, raw):
        if d.sha(raw) != digest:
            raise ValueError("upload digest mismatch")
        result = json.loads(self.request("PUT", self.object_url(digest), raw))
        if result.get("success") is not True:
            raise ValueError("R2 upload failed")

    def query(self, sql, *params):
        result = json.loads(self.request("POST", self.d1, d.encode({"sql": sql, "params": list(params)})))
        if result.get("success") is not True or len(result.get("result", [])) != 1:
            raise ValueError("D1 query failed")
        result = result["result"][0]
        if result.get("success") is not True:
            raise ValueError("D1 statement failed")
        return result["results"]

    def version(self, version):
        rows = self.query("SELECT as_of, revoked FROM legal_knowledge_versions WHERE version = ?", version)
        if len(rows) > 1:
            raise ValueError("duplicate version")
        return rows[0] if rows else None

    def register(self, version, date):
        self.query("INSERT OR IGNORE INTO legal_knowledge_versions(version, as_of, revoked) VALUES (?, ?, 0)",
                   version, date)

    def revoke(self, version, date):
        self.query("INSERT INTO legal_knowledge_versions(version, as_of, revoked) VALUES (?, ?, 1) "
                   "ON CONFLICT(version) DO UPDATE SET revoked=1 WHERE as_of=excluded.as_of", version, date)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", required=True)
    parser.add_argument("--as-of", required=True)
    parser.add_argument("--operation", choices=("publish", "revoke"), required=True)
    parser.add_argument("--version", default="")
    args = parser.parse_args()
    root = pathlib.Path(args.root).resolve()
    if (os.environ.get("GITHUB_ACTIONS") != "true" or os.environ.get("GITHUB_REF") != "refs/heads/main"
            or os.environ.get("GITHUB_EVENT_NAME") != "workflow_dispatch"
            or os.environ.get("GITHUB_SHA") != d._git(root, "rev-parse", "HEAD")
            or os.environ.get("FLIE_LEGAL_PUBLICATION_AUTHORIZED") != "true"
            or d._git(root, "status", "--porcelain", "--untracked-files=all")):
        parser.error("authorized clean main workflow_dispatch required")
    if args.operation == "publish":
        if args.version:
            parser.error("publish must build its own fresh version")
        version, objects = d.build(root, args.as_of)
        result = publish(Cloudflare(), version, objects)
    else:
        result = revoke(Cloudflare(), args.version, args.as_of)
    print(json.dumps(result, sort_keys=True))


if __name__ == "__main__":
    main()

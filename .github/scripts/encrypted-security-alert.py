"""Owner-only, encrypted single-alert lookup. No plaintext in public outputs."""

import base64
import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest

REPO = "wvsever/Flie"
ISSUE = 944
OWNER_ID = 160867286
# Initial owner request, posted before installation. Future requests use comments.
BOOTSTRAP_COMMENT = "7881711294"
MAX_ALERT = 256 * 1024


def run(args, data=None):
    return subprocess.run(
        args, input=data, capture_output=True, check=True, timeout=60,
    ).stdout


def api(endpoint):
    return json.loads(run(["gh", "api", "-H",
                           "X-GitHub-Api-Version: 2022-11-28", endpoint]))


def parse_request(comment):
    if (comment.get("user", {}).get("id") != OWNER_ID
            or comment.get("author_association") != "OWNER"
            or comment.get("issue_url") !=
            f"https://api.github.com/repos/{REPO}/issues/{ISSUE}"):
        raise ValueError("Unauthorized request")
    match = re.fullmatch(r"/security-alert ([1-9][0-9]{0,9}) ([A-Za-z0-9+/=]{100,8192})",
                         comment.get("body", ""))
    if not match:
        raise ValueError("Invalid request")
    return int(match[1]), base64.b64decode(match[2], validate=True)


def encrypt(payload, certificate):
    # All certificate and OpenSSL diagnostics are captured, not logged.
    with tempfile.TemporaryDirectory() as directory:
        cert = Path(directory) / "recipient.pem"
        cert.write_bytes(run(["openssl", "x509", "-inform", "DER", "-outform", "PEM"],
                             certificate))
        run(["openssl", "x509", "-in", str(cert), "-checkend", "0", "-noout"])
        pubkey = run(["openssl", "x509", "-in", str(cert), "-pubkey", "-noout"])
        details = run(["openssl", "rsa", "-pubin", "-text", "-noout"], pubkey)
        bits = re.search(rb"Public-Key: \(([0-9]+) bit\)", details)
        if not bits or int(bits[1]) not in (3072, 4096):
            raise ValueError("Require RSA 3072 or 4096 recipient")
        return run([
            "openssl", "cms", "-encrypt", "-binary", "-aes-256-gcm",
            "-outform", "DER", "-recip", str(cert),
            "-keyopt", "rsa_padding_mode:oaep",
            "-keyopt", "rsa_oaep_md:sha256",
            "-keyopt", "rsa_mgf1_md:sha256",
        ], payload)


def main():
    if os.environ.get("GITHUB_REPOSITORY") != REPO or (
        os.environ.get("GITHUB_REF") != "refs/heads/main"
    ):
        raise ValueError("Unexpected repository or branch")
    event = json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text())
    if event.get("repository", {}).get("owner", {}).get("id") != OWNER_ID:
        raise ValueError("Unexpected owner")
    event_name = os.environ["GITHUB_EVENT_NAME"]
    if event_name == "push":
        comment_id = BOOTSTRAP_COMMENT
    elif event_name == "issue_comment":
        if event.get("sender", {}).get("id") != OWNER_ID:
            raise ValueError("Unexpected sender")
        comment_id = str(event["comment"]["id"])
    elif event_name == "workflow_dispatch":
        if event.get("sender", {}).get("id") != OWNER_ID:
            raise ValueError("Unexpected sender")
        comment_id = os.environ.get("REQUEST_COMMENT_ID", "")
    else:
        raise ValueError("Unexpected trigger")
    if not re.fullmatch(r"[1-9][0-9]{0,19}", comment_id):
        raise ValueError("Invalid request identity")
    comment = api(f"repos/{REPO}/issues/comments/{comment_id}")
    if str(comment.get("id")) != comment_id:
        raise ValueError("Request identity mismatch")
    number, certificate = parse_request(comment)
    alert = api(f"repos/{REPO}/code-scanning/alerts/{number}")
    if type(alert.get("number")) is not int or alert["number"] != number:
        raise ValueError("Alert identity mismatch")
    payload = json.dumps({
        "schema_version": 1, "repository": REPO, "request_comment_id": comment_id,
        "retrieved_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "alert": alert,
    }, ensure_ascii=True).encode()
    if len(payload) > MAX_ALERT:
        raise ValueError("Alert exceeds bounded size")
    encrypted = encrypt(payload, certificate)
    encoded = base64.b64encode(encrypted).decode("ascii")
    # Only encrypted CMS bytes and their transport digest are public.
    chunks = [encoded[i:i+2000] for i in range(0, len(encoded), 2000)]
    print(f"ENCRYPTED_ALERT_BEGIN {comment_id} {len(chunks)} "
          f"{hashlib.sha256(encrypted).hexdigest()}")
    for index, chunk in enumerate(chunks):
        print(f"ENCRYPTED_ALERT_CHUNK {index} {chunk}")
    print("ENCRYPTED_ALERT_COMPLETE")


class Tests(unittest.TestCase):
    def test_owner_binding(self):
        comment = {
            "user": {"id": OWNER_ID}, "author_association": "OWNER",
            "issue_url": f"https://api.github.com/repos/{REPO}/issues/{ISSUE}",
            "body": "/security-alert 53 " + base64.b64encode(b"a" * 100).decode(),
        }
        self.assertEqual(parse_request(comment), (53, b"a" * 100))
        for change in ({"user": {"id": 0}}, {"author_association": "MEMBER"},
                       {"issue_url": "https://example.invalid"}, {"body": "/security-alert -1"}):
            with self.assertRaises(ValueError):
                parse_request(comment | change)

    def test_encrypted_round_trip(self):
        with tempfile.TemporaryDirectory() as directory:
            key = str(Path(directory) / "key.pem")
            cert = str(Path(directory) / "cert.pem")
            run(["openssl", "req", "-x509", "-newkey", "rsa:3072", "-nodes",
                 "-keyout", key, "-out", cert, "-days", "1",
                 "-subj", "/CN=synthetic-test"])
            der = run(["openssl", "x509", "-in", cert, "-outform", "DER"])
            payload = b'{"alert":{"number":53,"message":"synthetic private data"}}'
            encrypted = encrypt(payload, der)
            self.assertNotIn(payload, encrypted)
            decrypted = run(["openssl", "cms", "-decrypt", "-binary", "-inform", "DER",
                             "-recip", cert, "-inkey", key], encrypted)
            self.assertEqual(decrypted, payload)

    def test_invalid_certificate_rejected(self):
        with self.assertRaises(subprocess.CalledProcessError):
            encrypt(b"synthetic", b"invalid")


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        unittest.main(argv=[sys.argv[0]])
    else:
        try:
            main()
        except Exception:
            # No exception arguments, API bodies or plaintext are printed.
            print("ENCRYPTED_ALERT_LOOKUP_FAILED", file=sys.stderr)
            sys.exit(1)

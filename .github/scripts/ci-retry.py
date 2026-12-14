"""Run a CI command with bounded retries for transient infrastructure failures only.

Usage: ci-retry.py [--attempts N] [--delay SECONDS] -- command [args...]

The command's output is streamed and also scanned. A failed attempt is retried, after an exponential backoff
(delay, 2*delay, 4*delay ...), only when its output matches a known transient download or package-mirror failure
(DNS, connection reset, timeouts, HTTP 403/429/5xx from a registry or mirror). Any other failure, such as a lockfile
mismatch, a failed integrity check or a test failure, is returned at once: a retry would not change it.

When every attempt failed transiently the script reports an error annotation titled "Infrastructure failure", which
the merge queue reads to tell runner and network trouble from validation failures. Nothing here weakens a check:
signatures and integrity hashes are verified by apt and npm as before, and the exit code of the command is kept.

Standard library only.
"""
import re
import subprocess
import sys
import time

INFRA_TITLE = "Infrastructure failure"

# Download, mirror and runner faults. Deliberately narrow: an unknown failure is not retried.
TRANSIENT = re.compile("|".join([
    r"\bE(?:CONNRESET|CONNREFUSED|TIMEDOUT|AI_AGAIN|NETUNREACH|HOSTUNREACH|PIPE|SOCKETTIMEOUT)\b",
    r"socket hang up",
    r"network (?:timeout|error)",
    r"Temporary failure (?:in name )?resolution",
    r"Temporary failure resolving",
    r"Could not resolve host",
    r"Could not connect to",
    r"Connection (?:timed out|reset by peer|refused)",
    r"Failed to fetch https?://\S+\s+(?:403|408|429|5\d\d)\b",
    r"Hash Sum mismatch",  # a mirror serving a file mid-sync; apt verifies and refuses, a later fetch succeeds
    r"Mirror sync in progress",
    r"Unable to fetch some archives",
    r"\b(?:npm (?:ERR!|error)) (?:code|errno) (?:E5\d\d|E429|E403|ECONNRESET|ETIMEDOUT|EAI_AGAIN)\b",
    r"\b(?:502|503|504) (?:Bad Gateway|Service Unavailable|Gateway Time-?out)\b",
    r"Download failed: server returned code (?:403|408|429|5\d\d)",
    r"Failed to download (?:Chromium|chromium|Chrome|browser)",
    r"read ECONNRESET",
    r"unexpected EOF",
]), re.IGNORECASE)


def transient(output):
    """The first transient-failure line in the output, or None."""
    match = TRANSIENT.search(output)
    if not match:
        return None
    start = output.rfind("\n", 0, match.start()) + 1
    end = output.find("\n", match.end())
    return output[start:end if end >= 0 else len(output)].strip()[:300]


def run_once(command):
    process = subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    captured = []
    for raw in iter(process.stdout.readline, b""):
        sys.stdout.buffer.write(raw)
        sys.stdout.flush()
        captured.append(raw.decode("utf-8", errors="replace"))
    return process.wait(), "".join(captured)


def escape(text):
    # Workflow command data must not contain raw newlines or percent signs.
    return text.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")


def main(argv, run=run_once, sleep=time.sleep):
    attempts, delay = 3, 10.0
    while argv and argv[0] != "--":
        flag = argv.pop(0)
        if flag == "--attempts":
            attempts = max(1, min(6, int(argv.pop(0))))
        elif flag == "--delay":
            delay = max(0.0, min(120.0, float(argv.pop(0))))
        else:
            print(f"unknown option {flag}", file=sys.stderr)
            return 2
    if not argv or len(argv) < 2:
        print("usage: ci-retry.py [--attempts N] [--delay SECONDS] -- command [args...]", file=sys.stderr)
        return 2
    command = argv[1:]
    label = " ".join(command)
    for attempt in range(1, attempts + 1):
        code, output = run(command)
        if code == 0:
            if attempt > 1:
                print(f"::notice title=Recovered after retry::{escape(label)} succeeded on attempt {attempt}")
            return 0
        cause = transient(output)
        if cause is None:
            # Not an infrastructure fault: report the command's own failure unchanged.
            return code
        if attempt == attempts:
            print(f"::error title={INFRA_TITLE}::{escape(label)} failed {attempts} times with a transient "
                  f"download or mirror error: {escape(cause)}")
            return code
        wait = delay * 2 ** (attempt - 1)
        print(f"::warning title=Transient failure::attempt {attempt} of {attempts} of {escape(label)} failed "
              f"({escape(cause)}); retrying in {wait:.0f} s")
        sleep(wait)
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

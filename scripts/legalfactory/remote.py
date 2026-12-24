"""Remote execution interface of the legal review factory (ADR 0060).

An AI session that can only commit files through a GitHub connector writes a JSON request to its own request branch.
GitHub Actions runs this module against the latest main: it checks the request against an explicit operation
allowlist, runs the existing factory code (queue, claim ledger, bundles, validation, guard, metrics) and stores a
JSON response on the response branch, where any session reads it as an ordinary file.

Nothing here calls a model, uses a secret beyond the workflow's own token, runs a command named by a request or
writes to main. Request payloads, proposition text and legal documents are untrusted data: every parameter is checked
against a fixed type and pattern, and external programs run only with argument lists built from checked values."""
import collections
import concurrent.futures
import copy
import datetime
import hashlib
import json
import os
import pathlib
import re
import shlex
import subprocess
import sys
import tempfile
import threading
import time

from . import acquisition, claims, contextview, guard, history_reconciliation, improvement, pilot, protocol, queue, results as results_mod, temporal_attestation
from . import defect_intake, issueadmission, issueclaims, repair_publication, resource_telemetry, review_preparation
from .remotestore import AlreadyExists, git_env

SCHEMA_VERSION = "1.0.0"
SUPPORTED_SCHEMAS = ("1.0.0",)
REQUEST_DIR = "factory-requests"
REQUEST_PREFIX = "legal-factory/requests/"
RESPONSE_BRANCH = "legal-factory/responses"
PUBLISH_PREFIX = "legal-factory/publish/"
CLAIMS_BRANCH = "legal-factory/claims"
MAX_REQUEST_BYTES = 4 * 1024 * 1024
MAX_PUBLICATION_SUBMISSIONS = 50
MAX_EXPANDED_PUBLICATION_RECORDS = 200
REQUEST_ID = re.compile(r"fr-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\Z")
SESSION = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]{3,63}\Z")  # also a git branch name component
REQUEST_FILE = re.compile(REQUEST_DIR + r"/(fr-[0-9a-f-]{36})\.json\Z")
SCOPE_TOKEN = re.compile(r"(P0|P1|P2|P3|UNKNOWN|(REG|Q|D|LEG)-[a-f0-9-]{36})\Z")
LABEL = re.compile(r"[a-z0-9][a-z0-9.-]{0,63}\Z")
SOURCE_ID = re.compile(r"[a-z0-9][a-z0-9._-]{0,159}\Z")
BATCH = re.compile(r"p[0-9]-[0-9]{3}\Z")
RESULT_FILE = re.compile(r"lp-[a-f0-9]{24}-(INITIAL_REVIEW|IMPROVEMENT|FINAL_REVIEW)-[A-Za-z0-9_.:-]{4,128}\.json\Z")
REPORT = re.compile(r"[a-z0-9][a-z0-9.-]{0,80}\.md\Z")
STATUSES = ("OK", "INVALID", "NOT_FOUND", "CONFLICT", "STALE", "FAILED", "ERROR")
REVIEW_PHASES = ("INITIAL_REVIEW", "FINAL_REVIEW")


class Refusal(Exception):
    """A request that is answered with a non-OK status (never an infrastructure failure)."""

    def __init__(self, status, code, message, result=None):
        super().__init__(message)
        self.status, self.code, self.message, self.result = status, code, message, result


def invalid(message, code="INVALID_PARAMETER"):
    return Refusal("INVALID", code, message)


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def dumps(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, indent=1) + "\n").encode()


def pretty(value):
    """The repository's JSON layout before Prettier (two spaces, key order kept)."""
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()


def utc_now():
    return datetime.datetime.now(datetime.timezone.utc)


def stamp(moment):
    return moment.astimezone(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def response_path(request_id):
    return f"responses/{request_id}.json"


def verified_temporal_publication(ex, path, att):
    """Authenticate a pinned-main sidecar against the trusted write-once store.

    The accepted submission binds the exact bytes, identity and reviewer. The
    atomic publication marker and successful prepare response bind publication.
    A staged submission or a hand-added file alone can never authorize reuse.
    """
    ident = path.stem
    try:
        if temporal_attestation.attestation_id(att) != ident:
            return False
        rel = path.relative_to(ex.root).as_posix()
        if rel != f"{temporal_attestation.DIRECTORY}/{ident}.json":
            return False
        marker = ex.store.read(f"staged-temporal/{ident}")
        if marker is None:
            return False
        rid = marker.decode()
        if not REQUEST_ID.fullmatch(rid):
            return False
        publication_marker = ex.store.read(f"publications/{rid}")
        if publication_marker is None:
            return False
        pubid = publication_marker.decode()
        if not REQUEST_ID.fullmatch(pubid):
            return False
        response = ex.stored_response(pubid)
        if not response or response.get("operation") != "publish.prepare" or response.get("status") != "OK":
            return False
        result = response["result"]
        checks = result.get("checks", [])
        if (rel not in result.get("changedFiles", []) or not checks
                or any(c.get("exitCode") != 0 for c in checks + result.get("steps", []))):
            return False
        submitted = ex.stored_response(rid)
        fence = (submitted or {}).get("result", {}).get("fence")
        if type(fence) is not int or fence < 1:
            return False
        if "submissionRequestIds" in result and rid not in result["submissionRequestIds"]:
            return False
        blob = accepted_temporal(ex, rid, ident)
        return json.loads(blob) == att
    except (Refusal, ValueError, KeyError, TypeError, AttributeError):
        return False


def stored_response_files(response):
    """Canonical response plus optional bounded navigation sidecar, stored atomically."""
    request_id = response["requestId"]
    canonical = dumps(response)
    files = {response_path(request_id): canonical}
    summary = contextview.response_summary(response, canonical)
    if summary is not None:
        files[contextview.response_summary_path(request_id)] = summary
    return files


def response_file(request_id, name):
    return f"responses/{request_id}/{name}"


# ---- parameter checks ------------------------------------------------------------------------------------------

def _check(value, kind, name):
    """kind: a callable (value -> value) raising Refusal, or a tuple of allowed literal values."""
    if isinstance(kind, tuple):
        if value not in kind:
            raise invalid(f"{name} must be one of {', '.join(map(str, kind))}")
        return value
    return kind(value, name)


def params(given, required=None, optional=None):
    required, optional = required or {}, optional or {}
    if not isinstance(given, dict):
        raise invalid("parameters must be an object")
    extra = set(given) - set(required) - set(optional)
    missing = set(required) - set(given)
    if extra or missing:
        raise invalid(f"parameters: missing {sorted(missing)} unexpected {sorted(extra)}")
    out = {}
    for name, kind in {**required, **optional}.items():
        if name in given:
            out[name] = _check(given[name], kind, name)
    return out


def integer(low, high):
    def check(value, name):
        if isinstance(value, bool) or not isinstance(value, int) or not low <= value <= high:
            raise invalid(f"{name} must be an integer from {low} to {high}")
        return value
    return check


def number(low, high):
    def check(value, name):
        if isinstance(value, bool) or not isinstance(value, (int, float)) or not low <= value <= high:
            raise invalid(f"{name} must be a number from {low} to {high}")
        return value
    return check


def boolean(value, name):
    if not isinstance(value, bool):
        raise invalid(f"{name} must be true or false")
    return value


def pattern(regex, what):
    def check(value, name):
        if not isinstance(value, str) or not regex.fullmatch(value):
            raise invalid(f"{name} must be {what}")
        return value
    return check


def text(limit):
    def check(value, name):
        if not isinstance(value, str) or not value.strip() or len(value) > limit or any(
                ord(c) < 32 and c not in "\t" for c in value):
            raise invalid(f"{name} must be one line of text of at most {limit} characters")
        return value
    return check


def id_list(regex, what, low=1, high=25):
    def check(value, name):
        if (not isinstance(value, list) or not low <= len(value) <= high or len(set(map(str, value))) != len(value)
                or not all(isinstance(v, str) and regex.fullmatch(v) for v in value)):
            raise invalid(f"{name} must list {low} to {high} distinct {what}")
        return value
    return check


def date(value, name):
    try:
        if not isinstance(value, str) or len(value) != 10:
            raise ValueError
        datetime.date.fromisoformat(value)
    except ValueError:
        raise invalid(f"{name} must be a YYYY-MM-DD date") from None
    return value


def scope(value, name):
    if not isinstance(value, str) or len(value) > 2000:
        raise invalid(f"{name} must be 'all' or a comma list of priorities and register IDs")
    tokens = [t.strip() for t in value.split(",") if t.strip()]
    if value.strip() != "all" and (not tokens or not all(SCOPE_TOKEN.fullmatch(t) for t in tokens)):
        raise invalid(f"{name} must be 'all' or a comma list of priorities and register IDs")
    return value


def obj(value, name):
    if not isinstance(value, dict):
        raise invalid(f"{name} must be an object")
    return value


PROP_IDS = id_list(protocol.PROP_ID, "proposition IDs (lk-...)")
PROP_IDS_50 = id_list(protocol.PROP_ID, "proposition IDs (lk-...)", high=50)
PASSAGE_IDS = id_list(protocol.PASSAGE, "passage IDs (p-...)", high=50)
REGISTER_IDS = id_list(protocol.REGISTER, "register IDs", high=25)
PACKAGE = pattern(protocol.PACKAGE, "a package ID (lp- and 24 hex)")
REQUEST_REF = pattern(REQUEST_ID, "a request ID (fr- and a UUID v4)")
FENCE = integer(1, 2 ** 53)


# ---- request -----------------------------------------------------------------------------------------------------

def validate_request(raw, file_name, branch_session):
    """Parse and check one request. Returns the request dict or raises Refusal (INVALID)."""
    if len(raw) > MAX_REQUEST_BYTES:
        raise invalid(f"request is larger than {MAX_REQUEST_BYTES} bytes", "REQUEST_TOO_LARGE")
    try:
        request = json.loads(raw.decode("utf-8"))
    except (UnicodeDecodeError, ValueError) as error:
        raise invalid(f"request is not UTF-8 JSON: {error}", "MALFORMED_REQUEST") from None
    if not isinstance(request, dict):
        raise invalid("request must be a JSON object", "MALFORMED_REQUEST")
    allowed = {"schemaVersion", "requestId", "sessionId", "operation", "parameters", "baseCommit", "createdAt",
               "actor", "note"}
    required = {"schemaVersion", "requestId", "sessionId", "operation", "parameters", "baseCommit", "createdAt"}
    if set(request) - allowed or required - set(request):
        raise invalid(f"request: missing {sorted(required - set(request))} unexpected {sorted(set(request) - allowed)}",
                      "MALFORMED_REQUEST")
    if request["schemaVersion"] not in SUPPORTED_SCHEMAS:
        raise invalid(f"unsupported schemaVersion; supported: {', '.join(SUPPORTED_SCHEMAS)}", "UNSUPPORTED_SCHEMA")
    if not isinstance(request["requestId"], str) or not REQUEST_ID.fullmatch(request["requestId"]):
        raise invalid("requestId must be fr- followed by a lowercase UUID v4", "MALFORMED_REQUEST")
    if file_name != f"{request['requestId']}.json":
        raise invalid(f"file name must be {request['requestId']}.json", "MALFORMED_REQUEST")
    if request["sessionId"] != branch_session:
        raise invalid("sessionId must equal the request branch's session (legal-factory/requests/<sessionId>)",
                      "SESSION_MISMATCH")
    if not isinstance(request["baseCommit"], str) or not protocol.COMMIT.fullmatch(request["baseCommit"]):
        raise invalid("baseCommit must be a full 40-character commit ID", "MALFORMED_REQUEST")
    try:
        protocol._when(request["createdAt"], "createdAt")
    except protocol.ProtocolError as error:
        raise invalid(str(error), "MALFORMED_REQUEST") from None
    if request["operation"] not in OPERATIONS:
        raise invalid(f"operation {request['operation']!r} is not in the allowlist", "UNKNOWN_OPERATION")
    if "actor" in request:
        actor = request["actor"]
        if (not isinstance(actor, dict) or set(actor) - {"family", "model"} or "family" not in actor
                or actor["family"] not in protocol.FAMILIES
                or ("model" in actor and not (isinstance(actor["model"], str) and 0 < len(actor["model"]) <= 80))):
            raise invalid(f"actor must be {{family, model?}} with family one of {', '.join(protocol.FAMILIES)}",
                          "MALFORMED_REQUEST")
    if "note" in request:
        text(500)(request["note"], "note")
    if not isinstance(request["parameters"], dict):
        raise invalid("parameters must be an object", "MALFORMED_REQUEST")
    return request


# ---- tool runner -------------------------------------------------------------------------------------------------

class Tools:
    """Runs the repository's own Python scripts with a checked argument list; never a shell."""

    SCRIPTS = {"legal-context.py", "legal-review-package.py", "legal-index.py", "legal-review.py", "legal-factory.py",
               "legal-factory-remote.py"}

    def __init__(self, root, timeout=1500):
        self.root, self.timeout = pathlib.Path(root), timeout

    def run(self, script, *args, cwd=None):
        if script not in self.SCRIPTS or any(not isinstance(a, str) or "\0" in a for a in args):
            raise ValueError("tool or argument not allowed")
        # The remote CLI also exposes mutation commands. Only its fixed,
        # read-only report invocation belongs in the executor tool runner.
        if script == "legal-factory-remote.py" and (len(args) != 9 or
                args[0] != "--remote" or args[2] != "--main" or args[4] != "report" or
                args[5] != "--hours" or args[7] != "--sample-limit"):
            raise ValueError("remote tool invocation must be a read-only report")
        base = pathlib.Path(cwd or self.root)
        started = time.monotonic()
        done = subprocess.run([sys.executable, str(base / "scripts" / script), *args], cwd=base, capture_output=True,
                              timeout=self.timeout)
        return {"exitCode": done.returncode, "stdout": done.stdout.decode("utf-8", errors="replace"),
                "stderr": done.stderr.decode("utf-8", errors="replace"),
                "seconds": round(time.monotonic() - started, 1)}


def tail(value, limit=4000):
    return value if len(value) <= limit else "[...]\n" + value[-limit:]


# ---- executor ----------------------------------------------------------------------------------------------------

class Executor:
    """Processes requests against the main checkout at `root`.

    ledger_factory() -> claims.Ledger (the shared branch ledger); store: remotestore.Store (responses);
    snapshot(validated) -> queue snapshot; validator(proposition) raises on an invalid record; checks(worktree) ->
    publication check entries; formatter(paths, cwd) formats written JSON. All injectable for tests."""

    def __init__(self, root, ledger_factory, store, *, snapshot=None, validator=None, digest_fn=None, tools=None,
                 now=utc_now, run_info=None, remote="origin", main_ref="main", publish_checks=None, formatter=None,
                 repository=None, measure_resources=False):
        self.measure_resources = measure_resources
        self.root = pathlib.Path(root)
        self.ledger_factory, self.store = ledger_factory, store
        self._snapshot_fn = snapshot
        self._snapshots = {}
        self._member_digests = {}
        self._active_rejected_members = set()
        self._prepared_review_checks = None
        self._remediation_reports = improvement.RunReports()
        self._staged_cache = {}
        self._assessment_context = None
        self._assessment_validation_cache = None
        self.quality_report_reuse_enabled = False
        self._quality_report_receipt = None
        self._validator = validator
        self.digest_fn = digest_fn or queue.review_module().proposition_digest
        self.tools = tools or Tools(self.root)
        self.now = now
        self.run_info = run_info or {}
        self.remote, self.main_ref = remote, main_ref
        self.publish_checks = publish_checks or self.default_publish_checks
        self.formatter = formatter
        self.repository = repository

    # -- shared state -------------------------------------------------------------------------------------------
    def snapshot(self, validated=True):
        """Snapshot of the main checkout, computed once per run. Validated: explicit evidence and graph verdicts."""
        if validated not in self._snapshots:
            if self._snapshot_fn:
                self._snapshots[validated] = self._snapshot_fn(validated)
            elif validated:
                snap = self.snapshot(False)
                graph_ok, _ = queue.validate_graph(snap["raw"])
                evidence_ok = queue.validate_evidence(self.root, snap["raw"], snap["sources"], snap["digestFn"])
                self._snapshots[validated] = queue.revalidate(snap, graph_ok, evidence_ok)
            else:
                self._snapshots[validated] = queue.snapshot(self.root, with_commit=True)
        return self._snapshots[validated]

    def assessment_context(self, snap):
        """Read-only LR7 inputs for the pinned main snapshot. Never cache claims or staged results."""
        from . import policy, quality
        if self._assessment_context is None or self._assessment_context[0] is not snap:
            schema, domains = quality.load_contract(self.root)
            policies = policy.load(self.root / quality.REVIEW / "policy")
            passages = quality.index_passages(self.root)
            indexed = {f"{queue.RESULTS}/{name}": result for name, result in snap["results"]}
            digests = {i: r["digest"] for i, r in snap["records"].items()}
            incoming = quality.dependency_incoming(snap["raw"])
            self._assessment_context = (snap, (schema, domains, policies, passages, indexed, digests, incoming))
        return self._assessment_context[1]

    def validator(self):
        if self._validator is None:
            from . import record
            validate, _ = record.default_validator(self.root)
            self._validator = lambda p: validate(p, lambda path: (self.root / path).is_file())
        return self._validator

    def git(self, *args, cwd=None, check=True, input=None):
        done = subprocess.run(["git", *args], cwd=cwd or self.root, capture_output=True, env=git_env(), input=input)
        if check and done.returncode:
            raise RuntimeError(f"git {args[0]} failed: {done.stderr.decode(errors='replace').strip()[:300]}")
        return done.stdout.decode(errors="replace").strip()

    def default_publish_checks(self, worktree, base_ref):
        return default_publish_checks(self, worktree, base_ref)

    def head(self):
        try:
            return self.git("rev-parse", "HEAD")
        except RuntimeError:
            return None

    # -- entry point --------------------------------------------------------------------------------------------
    def process(self, raw, file_name, branch_session, request_commit=None, branch_problem=None):
        """Answer one request. Returns (response, files {store path: bytes}). Never raises for a bad request."""
        self.pending_publication = None
        started = self.now()
        resource_start = resource_telemetry.snapshot() if self.measure_resources else None
        request_id = file_name[:-5] if file_name.endswith(".json") else file_name
        response = {"schemaVersion": SCHEMA_VERSION, "requestId": request_id, "sessionId": branch_session,
                    "operation": None, "requestSha256": sha256(raw), "status": "OK", "errors": [], "result": {},
                    "files": []}
        files = {}
        try:
            if branch_problem:
                raise Refusal("INVALID", "REQUEST_BRANCH_NOT_CLEAN", branch_problem)
            request = validate_request(raw, file_name, branch_session)
            response["operation"] = request["operation"]
            handler, _ = OPERATIONS[request["operation"]]
            try:
                if request["operation"] == "defects.report":
                    result, out_files = handler(self, request, request["parameters"], request_commit=request_commit)
                else:
                    result, out_files = handler(self, request, request["parameters"])
            except claims.ReplayedRequest:
                # The durable ledger won a same-request race after preflight.
                # Re-enter the handler's replay path; never repeat the mutation.
                result, out_files = handler(self, request, request["parameters"])
            response["result"] = result
            # a name starting with "/" is a store path of its own (staged submissions); others go under the response
            files = {(name[1:] if name.startswith("/") else response_file(request_id, name)): data
                     for name, data in sorted(out_files.items())}
        except Refusal as refusal:
            response["status"] = refusal.status
            response["errors"].append({"code": refusal.code, "message": refusal.message})
            if refusal.result:
                response["result"] = refusal.result
        except (claims.PushRejected, claims.ReplayedRequest) as error:
            # Exhausted CAS contention is retryable infrastructure, not an
            # immutable semantic refusal. Leave the original request unanswered.
            raise claims.LedgerError(str(error)) from error
        except claims.ConflictError as error:  # includes StaleError
            response["status"] = "STALE" if isinstance(error, claims.StaleError) else "CONFLICT"
            response["errors"].append({"code": type(error).__name__, "message": str(error)})
        except subprocess.TimeoutExpired as error:  # answered, so a slow request never blocks its branch for good
            response["status"] = "FAILED"
            response["errors"].append({"code": "TIMEOUT", "message": f"a tool ran longer than {error.timeout:.0f} s; "
                                                                     "ask for fewer records or a smaller budget"})
        except (claims.LedgerError, OSError, subprocess.SubprocessError):
            raise  # infrastructure: leave the request unanswered so the next run retries it
        except Exception as error:  # a defect in a handler: answer, so a session is not left waiting forever
            response["status"] = "ERROR"
            response["errors"].append({"code": "EXECUTOR_ERROR", "message": f"{type(error).__name__}: {error}"[:500]})
        response["files"] = [{"path": p, "sha256": sha256(d), "bytes": len(d)} for p, d in sorted(files.items())]
        response["execution"] = {
            "executorCommit": self.head(), "requestCommit": request_commit, "startedAt": stamp(started),
            "completedAt": stamp(self.now()), **{k: v for k, v in self.run_info.items() if v}}
        resource_usage = resource_telemetry.finish(resource_start)
        if resource_usage is not None:
            response["execution"]["resourceUsage"] = resource_usage
        return response, files

    def answer(self, raw, file_name, branch_session, request_commit=None, branch_problem=None, lane="all"):
        """process() and store the response with its files in one write-once commit. Returns the response, or None
        when the request had already been answered (by this or a concurrent run) or belongs to another lane."""
        request_id = file_name[:-5]
        if lane != "all" and lane_of(raw) != lane:
            return None
        if self.store.exists(response_path(request_id)):
            return None
        started = time.monotonic()
        response, files = self.process(raw, file_name, branch_session, request_commit, branch_problem)
        process_seconds = round(max(0, time.monotonic() - started), 3)
        files.update(stored_response_files(response))

        def observe_discarded():
            # A canonical response appearing after process() is different from
            # an admission skip. Measure discarded handler work, not a second
            # durable mutation. The optional digest comparison uses the exact
            # refreshed tree and never influences the existing collision result.
            if os.environ.get("GITHUB_ACTIONS") != "true":
                return
            same_digest = None
            try:
                winner = self.stored_response(request_id)
                if isinstance(winner, dict) and isinstance(winner.get("requestSha256"), str):
                    same_digest = winner["requestSha256"] == response["requestSha256"]
            except (claims.LedgerError, OSError, subprocess.SubprocessError, ValueError, TypeError):
                pass
            op = response.get("operation")
            dispatched = isinstance(op, str) and op in OPERATIONS
            row = {"operation": op if dispatched else "unknown", "handlerDispatched": dispatched,
                   "sameRequestDigest": same_digest, "processSeconds": process_seconds}
            try:
                print("Factory discarded response v1: " + json.dumps(row, sort_keys=True),
                      file=sys.stderr, flush=True)
            except OSError:
                pass

        try:
            if self.pending_publication and response["status"] == "OK":
                branch, commit, base, expected_head = self.pending_publication

                def recheck_main():
                    if remote_branch_tip(self, self.main_ref) != base:
                        raise claims.LedgerError("main advanced before atomic publication; retry original request")

                self.store.write(files, f"respond {request_id} OK", publication=(branch, commit),
                                 before_push=recheck_main, publication_expected_head=expected_head)
            else:
                self.store.write(files, f"respond {request_id} {response['status']}")
        except AlreadyExists as clash:
            self.store.refresh()
            if self.store.exists(response_path(request_id)):
                observe_discarded()
                return None  # a concurrent run answered it
            # another request staged or published the same thing first: answer CONFLICT without those files
            response["status"] = "CONFLICT"
            response["result"] = None
            response["errors"] = [{"code": "ALREADY_STORED", "message": f"{clash}: another request stored this first; "
                                                                        "nothing was stored for this request"}]
            response["files"] = []
            try:
                self.store.write(stored_response_files(response), f"respond {request_id} CONFLICT")
            except AlreadyExists:
                self.store.refresh()
                if self.store.exists(response_path(request_id)):
                    observe_discarded()
                    return None
                raise
        return response

    # -- helpers ------------------------------------------------------------------------------------------------
    def ledger(self, request):
        led = self.ledger_factory()
        led.request_id = request["requestId"]
        led.request_digest = sha256(dumps(request))
        return led

    def current_digests(self):
        return {i: r["digest"] for i, r in self.snapshot(False)["records"].items()}

    def member_digests(self, ids):
        """Only requested canonical proposition files on the pinned main checkout.
        Reuse the full projection when already available (or injected by a test/client).
        A misnamed record fails closed; this is a digest lookup, not legal eligibility."""
        ids = list(ids)
        if self._snapshot_fn is not None or False in self._snapshots:
            records = self.snapshot(False)["records"]
            return {i: records[i]["digest"] if i in records else None for i in ids}
        review = queue.review_module()
        for pid in ids:
            if not isinstance(pid, str) or not protocol.PROP_ID.fullmatch(pid):
                raise ValueError("invalid proposition identifier")
            if pid in self._member_digests:
                continue
            path = self.root / queue.PROP_DIR / f"{pid}.json"
            if not path.is_file():
                self._member_digests[pid] = None
                continue
            record = review.read(path)
            if record["id"] != pid:
                raise claims.LedgerError(f"misnamed proposition file for {pid}; cannot bind its digest")
            self._member_digests[pid] = review.proposition_digest(record)
            if ((record.get("review") or {}).get("decision") == "REJECTED"
                    and (record.get("lifecycle") or {}).get("state", "ACTIVE") == "ACTIVE"):
                self._active_rejected_members.add(pid)
        return {i: self._member_digests[i] for i in ids}

    def active_rejected_members(self, ids):
        """Read formal decisions on this pinned checkout, independently of semantic digests."""
        ids = list(ids)
        if self._snapshot_fn is not None or False in self._snapshots:
            records = self.snapshot(False)["records"]
            return sorted(i for i in ids if records.get(i, {}).get("status") == "REJECTED"
                          and records[i]["lifecycle"] == "ACTIVE")
        self.member_digests(ids)
        return sorted(set(ids) & self._active_rejected_members)

    def member_base_commit(self):
        if self._snapshot_fn is not None or False in self._snapshots:
            return self.snapshot(False)["baseCommit"]
        return queue.base_commit(self.root)

    def stored_json(self, request_id, name):
        raw = self.store.read(response_file(request_id, name))
        return json.loads(raw) if raw is not None else None

    def stored_response(self, request_id):
        raw = self.store.read(response_path(request_id))
        return json.loads(raw) if raw is not None else None

    def find_package(self, request, p):
        """The package named by packageId, from the queue, package or plan file of an earlier response
        (queueRequestId), or else from a fresh default queue."""
        package_id = p["packageId"]
        if "queueRequestId" in p:
            earlier = self.stored_response(p["queueRequestId"])
            if earlier is None:
                raise Refusal("NOT_FOUND", "QUEUE_NOT_FOUND", f"no response {p['queueRequestId']} to take the package "
                                                             f"from")
            for name in ("queue.json", "package.json", "plan.json"):
                data = self.stored_json(p["queueRequestId"], name)
                if data is None:
                    continue
                for pack in data.get("packages", [data]) + data.get("recheckPackages", []):
                    if pack.get("packageId") == package_id:
                        # Old immutable ten-member rejected-inclusive queues predate
                        # the allocation marker. Preserve their package IDs, but
                        # never bypass the current exclusive claim policy.
                        if (name == "queue.json" and earlier.get("operation") == "queue.build"
                                and lr7c_queue(data)):
                            return dict(pack, exclusiveLR7C=True)
                        return pack
            raise Refusal("NOT_FOUND", "PACKAGE_NOT_FOUND", f"{package_id} is not in the files of {p['queueRequestId']}")
        built = queue.build_queue(self.snapshot(True), "all", 20, 25, protocol.CURRENT_PROTOCOL_VERSION)
        for pack in built["packages"]:
            if pack["packageId"] == package_id:
                return pack
        raise Refusal("NOT_FOUND", "PACKAGE_NOT_FOUND", f"{package_id} is not in the current default queue; give "
                                                        "queueRequestId, or rebuild the queue: digests may have changed")

    def require_live_claim(self, request, package_id, fence, role=None):
        led = self.ledger_factory()
        now = self.now()
        for claim in led.load()["claims"]:
            if (claim["packageId"] == package_id and claim["session"] == request["sessionId"]
                    and claim["state"] in claims.ACTIVE):
                if claim.get("fence") != fence:
                    raise Refusal("CONFLICT", "STALE_FENCE", f"fence {fence} is no longer valid for this claim")
                if claims._parse(claim["expiresAt"]) <= now:
                    raise Refusal("CONFLICT", "LEASE_EXPIRED", "the lease expired; claim the package again")
                if role and claim["role"] != role:
                    raise Refusal("CONFLICT", "WRONG_ROLE", f"this submission needs a {role} claim, not "
                                                            f"{claim['role']}")
                return claim
        raise Refusal("CONFLICT", "NO_LIVE_CLAIM", f"{request['sessionId']} holds no live claim on {package_id}")

    @staticmethod
    def live_claim_view(claim, now):
        """Return a usable lease view from one pinned ledger snapshot, never a later fence."""
        if claim["state"] not in claims.ACTIVE or claims._parse(claim["expiresAt"]) <= now:
            return None
        view = {k: claim.get(k) for k in ("packageId", "session", "role", "state", "fence", "expiresAt",
                                          "attempt", "members")}
        if claim.get("exclusiveLR7C"):
            view["exclusiveLR7C"] = True
        if "preparedPool" in claim:
            view["preparedPool"] = claim["preparedPool"]
        if "adversarialBinding" in claim:
            view["adversarialBinding"] = claim["adversarialBinding"]
        if "reconciliationTargetDigests" in claim:
            view["reconciliationTargetDigests"] = claim["reconciliationTargetDigests"]
        if "findingTargets" in claim:
            view["findingTargets"] = claim["findingTargets"]
            view["findingTargetsSha256"] = queue.sha(claim["findingTargets"])
        return view

    def claim_view(self, led, package_id, session, fence):
        for claim in led.load()["claims"]:
            if (claim["packageId"] == package_id and claim["session"] == session
                    and claim.get("fence") == fence):
                return self.live_claim_view(claim, self.now())
        return None

    def staged_results(self):
        """Result files staged by earlier submissions and not yet in main: [(file name, result)]."""
        # Reuse parsed results only for the exact blob identities in the current response snapshot.
        # The store is append-only, but keying by blob rather than name also handles a pruned/rebuilt tree.
        out = []
        current = {}
        inventory = [(path, sha) for path, sha in sorted(self.store.blobs("submissions").items())
                     if path.endswith("/result.json")]
        self.store.prefetch_blobs((sha for _, sha in inventory if sha not in self._staged_cache),
                                  purpose="staged-results")
        for path, sha in inventory:
            if sha not in self._staged_cache:
                result = json.loads(self.store.read_blob(sha))
                self._staged_cache[sha] = (results_mod.RESULT_NAME.format(
                    package=result["packageId"], phase=result["phase"], session=result["actor"]["sessionId"]), result)
            current[sha] = self._staged_cache[sha]
            out.append(current[sha])
        self._staged_cache = current
        return out


# ---- operations: queue and packages -------------------------------------------------------------------------------

def lr7c_queue(data):
    """The existing agent contract: rejected-inclusive packages capped at ten.
    Other ordinary queues retain intentional overlapping independent reviews.
    """
    maximum = data.get("maxSize")
    return (data.get("includeRejected") is True and type(maximum) is int
            and 1 <= maximum <= 10)


def staged_lr7c_coverage(ex, snap, wanted, *, same_day=None, digests=None):
    """Scheduling suppression only, never legal approval or temporal validity.

    Count complete REASSESSMENT sidecars bound to accepted immutable receipts,
    globally across reviewer sessions and UTC dates. Revalidate exact source,
    dependency and policy bindings against pinned main, including retained
    published submissions. A reviewed member of a partially blocked package
    can count, but an unreviewed member cannot. Unknown dimensions count as
    explicitly assessed, not as legally qualified. Never project historical
    legal force onto today: temporal verification is a separate operation.
    Optionally collect the legacy same-day diagnostic as a strict subset.
    """
    if not wanted:
        return set()
    from . import quality
    covered = set()
    # The executor may have read an older immutable response tree earlier in
    # this run. Refresh before deciding eligibility across all sessions.
    ex.store.refresh()
    staged = ex.staged_results()
    # Avoid loading the full pinned corpus until an authenticated overlapping review requires it.
    if digests is None:
        digests = {pid: snap["records"].get(pid, {}).get("digest") for pid in wanted}
    # Read expensive assessment inputs only if a candidate intersects the scope.
    candidates = []
    for name, result in staged:
        if result.get("phase") not in REVIEW_PHASES:
            continue
        if result.get("reviewPurpose") == "ADVERSARIAL":
            continue
        hits = {i["propositionId"] for i in result["items"]
                if i["propositionId"] in wanted
                and i["inputSha256"] == digests.get(i["propositionId"])}
        if hits:
            candidates.append((name, result, hits))
    if not candidates:
        return covered
    # Hydrate exact immutable markers and receipts in bounded batches instead
    # of one promisor-remote fetch per historical submission.
    ex.store.prefetch_paths((f"staged-names/{name}" for name, _, _ in candidates),
                            purpose="lr7c-markers")
    bound_candidates = []
    for name, result, hits in candidates:
        try:
            marker = ex.store.read(f"staged-names/{name}")
            rid = marker.decode() if marker else ""
            if REQUEST_ID.fullmatch(rid):
                bound_candidates.append((name, result, hits, rid))
        except (ValueError, TypeError, UnicodeError, OSError):
            continue
    ex.store.prefetch_paths((response_path(rid) for _, _, _, rid in bound_candidates),
                            purpose="lr7c-receipts")
    authenticated = []
    assessment_paths = []
    for name, result, hits, rid in bound_candidates:
        try:
            receipt = ex.stored_response(rid)
            meta = (receipt or {}).get("result") or {}
            if (not receipt or receipt.get("requestId") != rid or receipt.get("status") != "OK"
                    or receipt.get("operation") != "submit.result"
                    or meta.get("publicationMode") not in {"BULK_CANDIDATE", "EXPLICIT"}
                    or meta.get("resultFile") != name or meta.get("phase") != result["phase"]
                    or meta.get("packageId") != result["packageId"] or type(meta.get("fence")) is not int
                    or meta.get("reviewerSession") != result["actor"]["sessionId"]
                    or receipt.get("sessionId") != result["actor"]["sessionId"]
                    or not meta.get("assessments")):
                continue
            if json.loads(repair_bound_file(ex, receipt, f"submissions/{rid}/result.json")) != result:
                continue
            # Only receipt-listed, syntactically valid assessment IDs are
            # prefetched. Binding, identity and legal checks still run below.
            aids = [aid for aid in meta["assessments"] if isinstance(aid, str)
                    and re.fullmatch(r"qa-[a-f0-9]{64}", aid)]
            assessment_paths.extend(f"submissions/{rid}/assessments/{aid}.json" for aid in aids)
            authenticated.append((name, result, hits, rid, receipt, aids))
        except (Refusal, ValueError, KeyError, TypeError, UnicodeError, OSError):
            continue
    if not authenticated:
        return covered
    ex.store.prefetch_paths(assessment_paths, purpose="lr7c-assessments")
    if snap is None:
        snap = ex.snapshot(False)
    writers = protocol.writer_index(results_mod.plain(snap["results"]) + [r for _, r in staged])
    ctx = None
    today = ex.now().date()
    for name, result, hits, rid, receipt, aids in authenticated:
        try:
            completed = protocol._instant(result["completedAt"]).date()
            if completed > today:
                continue
            remaining = hits - covered
            if same_day is not None and completed == today:
                remaining |= hits - same_day
            if not remaining:
                continue
            for aid in aids:
                a = json.loads(repair_bound_file(ex, receipt, f"submissions/{rid}/assessments/{aid}.json"))
                pid = a.get("propositionId")
                if (pid not in remaining or a.get("lifecycleStage") != "REASSESSMENT"
                        or quality.day(a["asOf"]) > today or a.get("provenance") != "INDEPENDENT_SEMANTIC"
                        or (pid in covered and a["asOf"] != today.isoformat())
                        or a.get("resultReference") != f"{queue.RESULTS}/{name}"
                        or a.get("propositionDigest") != snap["records"].get(pid, {}).get("digest")
                        or set(a.get("dimensions", {})) != set(quality.DIMENSIONS)
                        or "construction" not in a.get("productRelevance", {})
                        or quality.assessment_id(a) != aid):
                    continue
                if ctx is None:
                    ctx = ex.assessment_context(snap)
                schema, domains, policies, passages, main_results, digests, incoming = ctx
                indexed = {**main_results, f"{queue.RESULTS}/{name}": result}
                if not quality.validate_assessment(
                        a, schema, domains, snap["raw"], digests, snap["sources"], indexed, policies, passages,
                        writers=protocol.indexed_writers(writers, pid, a["propositionDigest"]), incoming=incoming):
                    covered.add(pid)
                    if same_day is not None and a["asOf"] == today.isoformat():
                        same_day.add(pid)
            if wanted <= covered and (same_day is None or wanted <= same_day):
                break
        except (Refusal, ValueError, KeyError, TypeError, UnicodeError, OSError):
            # Unreadable/invalid evidence cannot suppress a new reassessment.
            continue
    return covered


def exclusive_lr7c_candidates(ex, request, snap, selected_scope):
    """Compute eligible membership once; package grouping is unnecessary here."""
    wanted = set(queue.eligible_records(snap, selected_scope, include_rejected=True))
    ledger = ex.ledger(request).load()
    active = {m["id"] for c in ledger["claims"] if ex.live_claim_view(c, ex.now()) is not None
              for m in c["members"]} & wanted
    same_day = set()
    staged = staged_lr7c_coverage(ex, snap, wanted - active, same_day=same_day)
    eligible = wanted - active - staged
    return eligible, {"mode": "EXCLUSIVE_LR7C", "ledgerRevision": ledger["revision"],
                      "eligibleBeforeAllocation": len(wanted), "activeExcluded": len(active),
                      "acceptedReassessmentsExcluded": len(staged),
                      "sameDayReassessmentsExcluded": len(same_day),
                      "historicalReassessmentsExcluded": len(staged - same_day),
                      "eligibleAfterAllocation": len(eligible)}


def op_queue_build(ex, request, given):
    p = params(given, optional={"scope": scope, "size": integer(1, 25), "maxSize": integer(1, 25),
                                "includeRejected": boolean, "prepareFirst": boolean})
    size = p.get("size", 20)
    max_size = p.get("maxSize", 10 if p.get("includeRejected") and size <= 10 else 25)
    if size > max_size:
        raise invalid("size must not exceed maxSize")
    started = time.monotonic()
    snap = ex.snapshot(True)
    snapshot_seconds = time.monotonic() - started
    allocation_started = time.monotonic()
    selected_scope = p.get("scope", "all")
    include_rejected = p.get("includeRejected", False)
    allocation = None
    excluded = ()
    if lr7c_queue({"includeRejected": include_rejected, "maxSize": max_size}):
        eligible, allocation = exclusive_lr7c_candidates(ex, request, snap, selected_scope)
        excluded = set(snap["records"]) - eligible
    built = queue.build_queue(snap, selected_scope, size, max_size,
                              protocol.CURRENT_PROTOCOL_VERSION, include_rejected=include_rejected,
                              exclude_ids=excluded)
    if allocation is not None:
        for k in built["packages"]:
            k["exclusiveLR7C"] = True
        built["allocation"] = allocation
    allocation_seconds = time.monotonic() - allocation_started
    preparation_started = time.monotonic()
    summary = [{"packageId": k["packageId"], "workId": k["workId"], "priority": k["priority"], "size": k["size"],
                "regulatoryIds": k["regulatoryIds"]} for k in built["packages"]]
    result = {"snapshot": built["snapshot"], "scope": built["scope"], "packages": summary}
    files = {"queue.json": queue.dump(built)}
    if allocation is not None:
        result["allocation"] = allocation
    if p.get("prepareFirst"):
        # Preparation is deliberately read-only; a concurrent claim remains possible.
        active = {m["id"] for claim in ex.ledger_factory().load()["claims"]
                  if ex.live_claim_view(claim, ex.now()) is not None
                  for m in claim["members"]}
        candidate = next((k for k in built["packages"]
                          if not active.intersection(m["id"] for m in k["members"])), None)
        if candidate is not None:
            prepared, prepared_files = op_bundle_review(ex, request, {
                "propositionIds": [m["id"] for m in candidate["members"]],
                "includeChecks": True, "prepared": True})
            prepared["preparation"]["packageId"] = candidate["packageId"]
            result["preparedReview"] = prepared
            files.update(prepared_files)
        else:
            result["preparedReview"] = None
    if os.environ.get("GITHUB_ACTIONS") == "true":
        try:
            print("Factory queue discovery phases v1: " + json.dumps({
                "snapshotSeconds": round(snapshot_seconds, 3),
                "allocationSeconds": round(allocation_seconds, 3),
                "preparationSeconds": round(time.monotonic() - preparation_started, 3),
                "packages": len(built["packages"]), "exclusive": allocation is not None,
                "prepareFirst": bool(p.get("prepareFirst"))}, sort_keys=True),
                file=sys.stderr, flush=True)
        except OSError:
            pass
    return result, files



# ---- shared, prepared ordinary LR7-C review pool --------------------------------------------------------------

PREPARED_POOL_SESSION = "flie-prepared-review-pool"
PREPARED_POOL_TARGET = 20
PREPARED_POOL_MAX_TARGET = 40
PREPARED_POOL_HISTORY = 32
PREPARED_POOL_CONTEXT_BATCH = 4
PREPARED_POOL_SECONDS = 480
PREPARED_POOL_BYTES = 32 * 1024 * 1024
PREPARED_POOL_MARKER = re.compile(r"[0-9]{8}T[0-9]{12}Z-(fr-[a-f0-9-]{36})\.json\Z")


def pool_directory(base):
    if not isinstance(base, str) or not protocol.COMMIT.fullmatch(base):
        raise claims.LedgerError("prepared pool requires a pinned main commit")
    return f"prepared-pools/{base}"


def pool_refusal(message):
    return Refusal("CONFLICT", "PREPARED_POOL_NOT_BOUND", message)


def pool_package(package):
    """Minimal immutable membership, independent of changes to neighboring packages."""
    return {key: package[key] for key in ("packageId", "scope", "protocolVersion", "priority",
                                          "rank", "members", "size")} | {"exclusiveLR7C": True}


def pool_latest(ex, base):
    directory = pool_directory(base)
    names = sorted(ex.store.names(directory), reverse=True)
    if not names:
        return None
    match = PREPARED_POOL_MARKER.fullmatch(names[0])
    if not match or not REQUEST_ID.fullmatch(match[1]):
        raise pool_refusal("invalid prepared pool marker")
    rid = match[1]
    receipt = ex.stored_response(rid)
    if (not receipt or receipt.get("requestId") != rid or receipt.get("sessionId") != PREPARED_POOL_SESSION
            or receipt.get("operation") != "queue.preparePool" or receipt.get("status") != "OK"
            or receipt.get("execution", {}).get("executorCommit") != base):
        raise pool_refusal("prepared pool lacks an accepted canonical receipt")
    manifest = json.loads(repair_bound_file(ex, receipt, f"{directory}/{names[0]}"))
    if (manifest != receipt.get("result") or manifest.get("baseCommit") != base
            or manifest.get("requestId") != rid or not isinstance(manifest.get("entries"), list)
            or len(manifest["entries"]) > PREPARED_POOL_MAX_TARGET):
        raise pool_refusal("prepared pool manifest differs from its accepted receipt")
    if manifest.get("asOf") != ex.now().date().isoformat():
        return None
    seen = set()
    for entry in manifest["entries"]:
        pack = entry["package"]
        members = pack["members"]
        ids = {m["id"] for m in members}
        if (not REQUEST_ID.fullmatch(entry["preparedRequestId"])
                or pack["scope"] != "all" or pack["exclusiveLR7C"] is not True
                or pack["protocolVersion"] != protocol.CURRENT_PROTOCOL_VERSION
                or not 1 <= len(members) <= 10 or len(ids) != len(members)
                or pack["size"] != len(members) or seen & ids
                or any(not protocol.PROP_ID.fullmatch(m["id"]) or not protocol.SHA.fullmatch(m["digest"])
                       for m in members)
                or pack["packageId"] != queue.package_id("all", [(m["id"], m["digest"]) for m in members],
                                                        pack["protocolVersion"])):
            raise pool_refusal("invalid or overlapping prepared package membership")
        seen.update(ids)
    return manifest


def pool_compatible(ex, original, base):
    """Allow reuse only for byte-identical legal inputs and explicit application-only changes."""
    if not isinstance(original, str) or not protocol.COMMIT.fullmatch(original):
        return False
    if original == base:
        return True
    key = (original, base)
    cache = getattr(ex, "_pool_compatibility", None)
    if cache is None:
        cache = ex._pool_compatibility = {}
    if key not in cache:
        ancestry = subprocess.run(["git", "merge-base", "--is-ancestor", original, base],
                                  cwd=ex.root, env=git_env(), capture_output=True)
        changed = subprocess.run(["git", "diff", "--name-only", "--no-renames", "-z", original, base],
                                 cwd=ex.root, env=git_env(), capture_output=True)
        allowed = (b"frontend/", b"backend/", b"database/", b"assets/")
        cache[key] = (ancestry.returncode == 0 and changed.returncode == 0
                      and all(p.startswith(allowed) for p in changed.stdout.split(b"\x00") if p))
    return cache[key]


def pool_current(ex, base):
    """Prefer current manifest; otherwise search bounded compatible first-parent history."""
    current = pool_latest(ex, base)
    if current is not None:
        return current
    known = ex.store.names("prepared-pools")
    if not known:
        return None
    ancestors = ex.git("rev-list", "--first-parent", "--max-count=" + str(PREPARED_POOL_HISTORY), base).splitlines()
    for previous in ancestors[1:]:
        if previous in known and pool_compatible(ex, previous, base):
            manifest = pool_latest(ex, previous)
            if manifest is not None:
                return manifest
    return None


def pool_demand(data, now):
    """Count live/recent distinct reviewers and actual package acquisition demand."""
    since = now - datetime.timedelta(hours=1)
    sessions = set()
    acquisitions = 0
    for claim in data["claims"]:
        if not claim.get("exclusiveLR7C") or claim.get("role") != "REVIEWER":
            continue
        recent = since <= claims._parse(claim["claimedAt"]) <= now
        live = claim.get("state") in claims.ACTIVE and claims._parse(claim["expiresAt"]) > now
        if recent:
            acquisitions += 1
        if recent or live:
            sessions.add(claim["session"])
    return len(sessions), acquisitions


def pool_target(data, now):
    """Bounded buffer sized by reviewer concurrency and trailing-hour acquisition demand."""
    reviewers, acquisitions = pool_demand(data, now)
    # A busy reviewer can consume multiple packages per hour. Keep up to
    # ninety minutes of measured demand without increasing the hard cap.
    return min(PREPARED_POOL_MAX_TARGET,
               max(PREPARED_POOL_TARGET, 2 * reviewers, (3 * acquisitions + 1) // 2))


def pool_low_water(data, now, target):
    """Begin replenishment earlier when demand reaches fifteen packages/hour."""
    _, acquisitions = pool_demand(data, now)
    return (2 * target + 2) // 3 if acquisitions >= 15 else (target + 1) // 2


def pool_available(ex, manifest, data):
    """Read-only admission inventory; never replaces allocation-time checks."""
    if not manifest or not manifest["entries"]:
        return []
    active = {m["id"] for c in data["claims"] if ex.live_claim_view(c, ex.now()) is not None
              for m in c["members"]}
    candidates = [e for e in manifest["entries"]
                  if not active.intersection(m["id"] for m in e["package"]["members"])]
    digests = ex.member_digests({m["id"] for e in candidates for m in e["package"]["members"]})
    candidates = [e for e in candidates if all(digests.get(m["id"]) == m["digest"]
                                                for m in e["package"]["members"])]
    wanted = {m["id"] for e in candidates for m in e["package"]["members"]}
    covered = staged_lr7c_coverage(ex, None, wanted, digests=digests)
    return [e for e in candidates if not covered.intersection(m["id"] for m in e["package"]["members"])]


def pool_prepared_reference(ex, base, entry):
    """Authenticate an original preparation, including when a refill carries it forward."""
    pack = entry["package"]
    rid = entry["preparedRequestId"]
    receipt = ex.stored_response(rid)
    original = (receipt or {}).get("execution", {}).get("executorCommit")
    if (not receipt or receipt.get("requestId") != rid or receipt.get("sessionId") != PREPARED_POOL_SESSION
            or receipt.get("status") != "OK" or receipt.get("operation") != "queue.preparePool"
            or not pool_compatible(ex, original, base)
            or receipt.get("result", {}).get("baseCommit") != original
            or receipt.get("result", {}).get("asOf") != ex.now().date().isoformat()
            or entry not in receipt.get("result", {}).get("entries", [])):
        raise pool_refusal("prepared package is not in its original accepted receipt")
    prefix = f"packages/{pack['packageId']}/"
    path = lambda name: response_file(rid, prefix + name)
    # Bind metadata and navigation before issuing a lease. The agent must
    # still retrieve the exact bundle and every material passage.
    review = json.loads(repair_bound_file(ex, receipt, path("review.json")))
    nav = json.loads(repair_bound_file(ex, receipt, path("review-bundle-index.json")))
    prepared = review.get("preparation", {})
    bound = [f for f in receipt.get("files", []) if f.get("path") == path("review-bundle.md")]
    if (prepared.get("baseCommit") != original or prepared.get("packageId") != pack["packageId"]
            or {m["id"]: m["digest"] for m in review.get("members", [])} !=
            {m["id"]: m["digest"] for m in pack["members"]}
            or len(bound) != 1 or bound[0].get("sha256") != nav.get("sha256")
            or bound[0].get("bytes") != nav.get("bytes")):
        raise pool_refusal("prepared review membership, snapshot or navigation binding changed")
    return {"requestId": rid, "packageId": pack["packageId"], "baseCommit": original,
            **({"allocationBaseCommit": base} if original != base else {}),
            "bundlePath": path("review-bundle.md"), "bundleSha256": nav["sha256"],
            "bundleBytes": nav["bytes"], "indexPath": path("review-bundle-index.json"),
            "reviewPath": path("review.json"), "contextPrefix": path("context/"),
            "passagePrefix": path("passages/"), "states": prepared["states"],
            "knownReviewExposure": review.get("knownReviewExposure", [])}


def pool_context_prefetch(ex, packs):
    """Build the same per-proposition context bytes with one bounded CLI invocation.

    Only used within the current pinned pool refill, with the default context
    budget. No cross-executor cache or reuse of validation results. If a batch
    fails, the caller falls back to ordinary per-package preparation.
    """
    ids = list(dict.fromkeys(m["id"] for pack in packs for m in pack["members"]))
    if not ids:
        return {}
    with tempfile.TemporaryDirectory() as temp:
        tool_output(ex.tools.run("legal-context.py", "--propositions", *ids, "--output-dir", temp,
                                 "--budget", "24000"), "legal-context.py for prepared pool batch")
        return {pid: (pathlib.Path(temp) / (pid + ".md")).read_bytes() for pid in ids}


def op_prepare_pool(ex, request, given):
    p = params(given, optional={"target": integer(1, PREPARED_POOL_MAX_TARGET)})
    if request["sessionId"] != PREPARED_POOL_SESSION:
        raise invalid("shared pool preparation uses the dedicated Factory session")
    base = ex.member_base_commit()
    if request["baseCommit"] != base or ex.head() != base:
        raise Refusal("STALE", "PREPARATION_STALE", "rebuild the pool from current main")
    target = p.get("target", PREPARED_POOL_TARGET)
    old = pool_current(ex, base)
    started = time.monotonic()
    snap = ex.snapshot(True)
    eligible, allocation = exclusive_lr7c_candidates(ex, request, snap, "all")
    eligibility_seconds = time.monotonic() - started
    # Preserve still-eligible preparations even if repacking adjacent work
    # would shift package boundaries. Never carry a stale or partially claimed
    # package forward, and never reserve a lease at preparation time.
    carry = []
    used = set()
    for entry in (old or {}).get("entries", []):
        pack = entry["package"]
        ids = {m["id"] for m in pack["members"]}
        if ids <= eligible and not ids & used:
            carry.append(entry)
            used.update(ids)
    grouping_started = time.monotonic()
    fresh = queue.build_queue(snap, "all", 10, 10, protocol.CURRENT_PROTOCOL_VERSION,
                              include_rejected=True, exclude_ids=(set(snap["records"]) - eligible) | used)
    candidates = [(entry["package"], entry) for entry in carry] + [
        (pool_package(pack), None) for pack in fresh["packages"]]
    candidates.sort(key=lambda pair: (pair[0]["rank"], queue.ORDER.index(pair[0]["priority"]),
                                      min(queue._key(snap["records"][m["id"]]) for m in pair[0]["members"])))
    grouping_seconds = time.monotonic() - grouping_started
    entries, files, skipped = [], {}, []
    count = size = reused = 0
    limited = False
    context_batch = {}
    context_batch_enabled = True
    context_batches = context_batch_packages = context_batch_failures = 0
    context_batch_seconds = 0.0
    for index, (pack, prior) in enumerate(candidates):
        if len(entries) >= target:
            break
        if prior is not None:
            # Authenticate carry-over against its original receipt; it is
            # never a substitute for acquisition-time current coverage.
            pool_prepared_reference(ex, base, prior)
            entries.append(prior)
            reused += 1
            continue
        if time.monotonic() - started >= PREPARED_POOL_SECONDS and count:
            limited = True
            break
        if context_batch_enabled and not all(m["id"] in context_batch for m in pack["members"]):
            # Bound speculative work to the remaining target and at most four
            # packages. Amortize corpus/mentions loading without changing bytes.
            upcoming = [p for p, existing in candidates[index:index + target - len(entries)]
                        if existing is None][:PREPARED_POOL_CONTEXT_BATCH]
            context_batch = {}
            if len(upcoming) > 1:
                batch_started = time.monotonic()
                try:
                    context_batch = pool_context_prefetch(ex, upcoming)
                    context_batches += 1
                    context_batch_packages += len(upcoming)
                except (Refusal, OSError):
                    context_batch_failures += 1
                    context_batch_enabled = False
                finally:
                    context_batch_seconds += time.monotonic() - batch_started
        try:
            review, payloads = op_bundle_review(ex, request, {
                "propositionIds": [m["id"] for m in pack["members"]],
                "includeChecks": True, "prepared": True}, prefetched_context=context_batch)
        except Refusal as error:
            skipped.append({"packageId": pack["packageId"], "code": error.code})
            continue
        review["preparation"]["packageId"] = pack["packageId"]
        payloads["review.json"] = dumps(review)
        added = sum(map(len, payloads.values()))
        if size + added > PREPARED_POOL_BYTES:
            limited = True
            break
        prefix = f"packages/{pack['packageId']}/"
        files.update({prefix + name: raw for name, raw in payloads.items()})
        entries.append({"package": pack, "preparedRequestId": request["requestId"]})
        size += added
        count += 1
    manifest = {"requestId": request["requestId"], "baseCommit": base,
                "asOf": ex.now().date().isoformat(), "targetPackages": target,
                "entries": entries, "preparedPackages": count, "reusedPackages": reused,
                "eligiblePropositions": len(eligible), "preparedPropositions": sum(e["package"]["size"] for e in entries),
                "payloadBytes": size, "budgetLimited": limited, "skipped": skipped[:20],
                "skippedCount": len(skipped), "legalApproval": False}
    marker = f"{pool_directory(base)}/{ex.now().strftime('%Y%m%dT%H%M%S%fZ')}-{request['requestId']}.json"
    files["/" + marker] = dumps(manifest)
    if os.environ.get("GITHUB_ACTIONS") == "true":
        print("Factory prepared pool v1: " + json.dumps(
            {k: v for k, v in manifest.items() if k not in {"entries", "skipped"}}
            | {"seconds": round(time.monotonic() - started, 3),
               "eligibilitySeconds": round(eligibility_seconds, 3),
               "groupingSeconds": round(grouping_seconds, 3),
               "activeExcluded": allocation["activeExcluded"],
               "acceptedReassessmentsExcluded": allocation["acceptedReassessmentsExcluded"],
               "sameDayReassessmentsExcluded": allocation["sameDayReassessmentsExcluded"],
               "historicalReassessmentsExcluded": allocation["historicalReassessmentsExcluded"],
               "contextBatches": context_batches, "contextBatchPackages": context_batch_packages,
               "contextBatchFailures": context_batch_failures,
               "contextBatchSeconds": round(context_batch_seconds, 3)}, sort_keys=True), flush=True)
    return manifest, files


def op_next_prepared(ex, request, given):
    p = params(given, optional={"ttl": integer(60, claims.MAX_TTL)})
    started = time.monotonic()
    phases, counts = {}, {}

    def report(outcome):
        if os.environ.get("GITHUB_ACTIONS") == "true":
            try:
                print("Factory prepared allocation v1: " + json.dumps({
                    "outcome": outcome, "requestId": request["requestId"],
                    "seconds": round(time.monotonic() - started, 3), **phases, **counts},
                    sort_keys=True), flush=True)
            except OSError:
                pass

    led = ex.ledger(request)
    again = replayed(ex, led, request)
    if again:
        report("REPLAY")
        return again, {}
    base = ex.member_base_commit()
    empty = {"claim": None, "leaseUsable": False, "poolStatus": "POOL_EMPTY", "poolRefillSuggested": True,
             "fallback": {"operation": "queue.build", "parameters": {
                 "scope": "all", "size": 10, "maxSize": 10, "includeRejected": True, "prepareFirst": True}}}
    phase_started = time.monotonic()
    manifest = pool_current(ex, base)
    phases["manifestSeconds"] = round(time.monotonic() - phase_started, 3)
    counts["poolPackages"] = len(manifest["entries"]) if manifest else 0
    if not manifest or not manifest["entries"]:
        report("NO_CURRENT_POOL" if not manifest else "EMPTY_MANIFEST")
        return empty, {}
    phase_started = time.monotonic()
    data = led.load()
    live = [c for c in data["claims"] if ex.live_claim_view(c, ex.now()) is not None]
    if any(c["session"] == request["sessionId"] for c in live):
        report("SESSION_ALREADY_HAS_CLAIM")
        raise Refusal("CONFLICT", "SESSION_ALREADY_HAS_CLAIM", "finish or release the existing claim before allocating")
    active = {m["id"] for c in live for m in c["members"]}
    candidates = [e for e in manifest["entries"]
                  if not active.intersection(m["id"] for m in e["package"]["members"])]
    phases["claimFilterSeconds"] = round(time.monotonic() - phase_started, 3)
    counts["availablePackages"] = len(candidates)
    if not candidates:
        report("ALL_CLAIMED")
        return empty, {}
    phase_started = time.monotonic()
    wanted = {m["id"] for e in candidates for m in e["package"]["members"]}
    digests = ex.member_digests(wanted)
    covered = staged_lr7c_coverage(ex, None, wanted, digests=digests)
    phases["coverageSeconds"] = round(time.monotonic() - phase_started, 3)
    counts["coveredPropositions"] = len(covered)
    counts["coveredPackagesSkipped"] = counts["digestPackagesSkipped"] = 0
    eligible_count = sum(not covered.intersection(m["id"] for m in e["package"]["members"])
                         and all(digests.get(m["id"]) == m["digest"]
                                 for m in e["package"]["members"]) for e in candidates)
    counts["eligiblePackages"] = eligible_count
    target = pool_target(data, ex.now())
    counts["targetPackages"] = target
    low_water = pool_low_water(data, ex.now(), target)
    counts["lowWaterPackages"] = low_water
    from . import quality
    for entry in candidates:
        pack = entry["package"]
        if covered.intersection(m["id"] for m in pack["members"]):
            counts["coveredPackagesSkipped"] += 1
            continue
        if any(digests.get(m["id"]) != m["digest"] for m in pack["members"]):
            counts["digestPackagesSkipped"] += 1
            continue
        phase_started = time.monotonic()
        reference = pool_prepared_reference(ex, base, entry)
        blockers = quality.package_binding_blockers(ex.root, pack["members"])
        phases["bindingSeconds"] = round(time.monotonic() - phase_started, 3)
        if remote_branch_tip(ex, ex.main_ref) != base:
            report("MAIN_CHANGED")
            raise Refusal("STALE", "PREPARATION_STALE", "main changed before prepared allocation")
        counts["remainingPackages"] = max(0, eligible_count - 1)
        refill = counts["remainingPackages"] < low_water
        # Persist the exact preparation reference and refill hint in the same
        # exclusive claim transaction, so a response lost after acquisition can
        # be replayed without losing the low-water wake.
        allocation = dict(pack, preparedPool=reference, poolRefillSuggested=refill)
        phase_started = time.monotonic()
        revision = led.retrying(lambda: led.claim(allocation, request["sessionId"], "REVIEWER",
                                                  p.get("ttl", 3600), data["revision"], base))
        view = ex.claim_view(led, pack["packageId"], request["sessionId"], led.last_fence)
        phases["ledgerSeconds"] = round(time.monotonic() - phase_started, 3)
        counts["allocatedPropositions"] = pack["size"] if view else 0
        report("ALLOCATED" if view else "LEASE_UNUSABLE")
        return {"revision": revision, "fence": led.last_fence, "claim": view,
                "leaseUsable": view is not None, "replayed": False, "poolStatus": "ALLOCATED",
                "poolRefillSuggested": refill, "preparedReview": reference, "evidenceBindingBlockers": blockers}, {}
    report("NO_ELIGIBLE_PACKAGE")
    return empty, {}


def op_packages_define(ex, request, given):
    """A package for explicit IDs (a follow-up or spot check of records that are no longer queued), with the same
    identity rule as legal-review-package.py --scope (pilot.package_id, protocol 1.1.0)."""
    p = params(given, required={"propositionIds": PROP_IDS}, optional={"label": pattern(LABEL, "a short label")})
    digests = ex.member_digests(p["propositionIds"])
    missing = [i for i in p["propositionIds"] if digests[i] is None]
    if missing:
        raise Refusal("NOT_FOUND", "PROPOSITION_NOT_FOUND", f"unknown propositions: {', '.join(missing)}")
    package_scope = "remote:" + p.get("label", "follow-up")
    members = [{"id": i, "digest": digests[i]} for i in sorted(p["propositionIds"])]
    version = protocol.CURRENT_PROTOCOL_VERSION
    package = {"packageId": pilot.package_id(package_scope, [(m["id"], m["digest"]) for m in members], version),
               "scope": package_scope, "protocolVersion": version, "members": members, "size": len(members),
               "baseCommit": ex.member_base_commit()}
    from . import quality
    return {"package": package, "evidenceBindingBlockers": quality.package_binding_blockers(ex.root, members)}, {
        "package.json": dumps(package)}


def research_batch_ids(root, batch, raw):
    path = pathlib.Path(root) / "docs/legal-knowledge/research" / f"legal-research-{batch}.md"
    if not path.is_file():
        raise Refusal("NOT_FOUND", "BATCH_NOT_FOUND", f"no research assignment {batch}")
    passages = set(re.findall(r"p-[a-f0-9]{24}", path.read_text(encoding="utf-8")))
    return {pid for pid, prop in raw.items() if any(e.get("passageId") in passages for e in prop.get("evidence", []))}


def open_findings(snap):
    """{id: [finding summaries]} of findings left OPEN by review results on each record's current digest."""
    out = {}
    for name, result in snap["results"]:
        for item in result["items"]:
            rec = snap["records"].get(item["propositionId"])
            if not rec or item["inputSha256"] != rec["digest"] or result["phase"] == "IMPROVEMENT":
                continue
            for f in item["findings"]:
                if f["resolution"] == "OPEN":
                    out.setdefault(item["propositionId"], []).append(
                        {"result": name, "finding": f["id"], "severity": f["severity"], "code": f["code"]})
    return out


def final_review_work(ex, request, wanted, ledger):
    now = ex.now()
    current = ex.current_digests()
    occupied = {m["id"] for c in ledger["claims"] for m in c["members"]
                if (c["state"] in claims.ACTIVE and protocol._instant(c["expiresAt"]) > now)
                or (c["state"] == "BLOCKED" and current.get(m["id"]) == m["digest"])}
    try:
        return queue.final_review_work(ex.snapshot(True), wanted, request["sessionId"], occupied)
    except ValueError as error:
        raise Refusal("FAILED", "FINAL_REVIEW_DISCOVERY_REFUSED", str(error)) from None


def op_packages_find(ex, request, given):
    p = params(given, optional={"queueRequestId": REQUEST_REF, "propositionIds": PROP_IDS_50,
                                "registerIds": REGISTER_IDS, "priorities": id_list(re.compile(r"P[0-3]|UNKNOWN"),
                                                                                  "priorities", high=5),
                                "researchBatch": pattern(BATCH, "a research batch such as p1-002"),
                                "withOpenFindings": boolean, "pendingFinalReview": boolean,
                                "adversarialCandidates": boolean, "adversarialPackages": boolean,
                                "limit": integer(1, 200)})
    snap = ex.snapshot(True)
    records = snap["records"]
    wanted = set(records)
    if "propositionIds" in p:
        wanted &= set(p["propositionIds"])
    if "registerIds" in p:
        wanted &= {i for i, r in records.items() if set(r["regulatoryIds"]) & set(p["registerIds"])}
    if "priorities" in p:
        wanted &= {i for i, r in records.items() if r["priority"] in p["priorities"]}
    if "researchBatch" in p:
        wanted &= research_batch_ids(ex.root, p["researchBatch"], snap["raw"])
    findings = open_findings(snap)
    if p.get("withOpenFindings"):
        wanted &= set(findings)
    if p.get("adversarialPackages"):
        if (p.get("adversarialCandidates") or p.get("pendingFinalReview") or p.get("withOpenFindings")
                or "queueRequestId" in p):
            raise invalid("adversarialPackages cannot include historical finding filters or other discovery modes")
        packages = adversarial_work(ex, request, wanted, ex.ledger(request).load(), min(p.get("limit", 10), 50))
        return ({"packages": packages, "hint": "claim as REVIEWER; use bundle.review without prior findings"},
                {"queue.json": dumps({"packages": packages})})
    if p.get("adversarialCandidates"):
        if p.get("pendingFinalReview") or "queueRequestId" in p:
            raise invalid("adversarialCandidates discovers current work; omit pendingFinalReview and queueRequestId")
        from . import quality
        now = ex.now()
        report = quality.build(ex.root, now.date().isoformat(), ex.ledger(request).load(), now.isoformat(),
                               evidence_cache=_quality_cache(ex), assessment_cache=_assessment_cache(ex))
        if report["invalidAssessments"] or report["invalidResults"]:
            raise Refusal("FAILED", "ADVERSARIAL_DISCOVERY_REFUSED", "invalid published assessments or results")
        rows = [row for row in report["adversarialDiscovery"] if row["propositionId"] in wanted]
        limit = p.get("limit", 50)
        return ({"baseCommit": report["baseCommit"], "asOf": report["asOf"],
                 "matchedPropositions": len(rows),
                 "eligible": sum(row["eligibleForTargetedDiscovery"] for row in rows),
                 "items": rows[:limit], "itemsTruncated": len(rows) > limit,
                 "hint": "diagnostic only; not a claimable package or blind reviewer bundle"},
                {"adversarial-candidates.json": dumps({"baseCommit": report["baseCommit"],
                                                       "asOf": report["asOf"], "items": rows})})
    if p.get("pendingFinalReview"):
        if "queueRequestId" in p:
            raise invalid("pendingFinalReview discovers current work; omit queueRequestId")
        data = final_review_work(ex, request, wanted, ex.ledger(request).load())
        limit = p.get("limit", 50)
        packages = data["packages"]
        return ({"matchedPropositions": len(data["items"]), "packages": packages[:limit],
                "packagesTruncated": len(packages) > limit, "items": data["items"][:limit],
                "itemsTruncated": len(data["items"]) > limit,
                "hint": "use claims.claim with REVIEWER and this response as queueRequestId; discovery is not approval"},
               {"queue.json": dumps(data)})
    if "queueRequestId" in p:
        data = ex.stored_json(p["queueRequestId"], "queue.json")
        if data is None:
            raise Refusal("NOT_FOUND", "QUEUE_NOT_FOUND", f"no queue file in response {p['queueRequestId']}")
        packages = data["packages"]
        if lr7c_queue(data):  # the claim policy of the original queue follows its packages into this response
            packages = [dict(k, exclusiveLR7C=True) for k in packages]
    else:
        packages = queue.build_queue(snap, "all", 20, 25, protocol.CURRENT_PROTOCOL_VERSION)["packages"]
    matches, matched, placed = [], [], set()
    for pack in packages:
        hit = sorted({m["id"] for m in pack["members"]} & wanted)
        if hit:
            placed.update(hit)
            matched.append(pack)
            matches.append({"packageId": pack["packageId"], "priority": pack["priority"], "size": pack["size"],
                            "matchingMembers": hit, "openFindings": sum(len(findings.get(i, [])) for i in hit)})
    limit = p.get("limit", 50)
    unqueued = [{"id": i, "factoryReady": records[i]["ready"], "lifecycle": records[i]["lifecycle"],
                 "formalStatus": records[i]["status"], "reasons": records[i]["reasons"][:5],
                 "openFindings": findings.get(i, [])}
                for i in sorted(wanted - placed)]
    return {"matchedPropositions": len(wanted), "packages": matches[:limit], "packagesTruncated": len(matches) > limit,
            "notQueued": unqueued[:limit], "notQueuedTotal": len(unqueued),
            "hint": "a record that is not queued (for example factory-ready) can be re-examined in a package made "
                    "with packages.define; claim a listed package with this response as queueRequestId"}, {
                        "queue.json": dumps({"packages": matched[:limit]})}


# ---- operations: claims -------------------------------------------------------------------------------------------

def replayed(ex, led, request):
    data = led.load()
    if request["requestId"] in data.get("expireReceipts", {}):
        raise Refusal("CONFLICT", "REQUEST_ID_REUSED", "this requestId was used by another request; use a new UUID")
    claim, entry = led.find_request(request["requestId"], data)
    if claim is None:
        return None
    if (entry.get("actor") != request["sessionId"] or
            ("requestDigest" in entry and entry["requestDigest"] != sha256(dumps(request)))):
        raise Refusal("CONFLICT", "REQUEST_ID_REUSED", "this requestId was used by another request; use a new UUID")
    if entry.get("to") == "STALE":
        raise Refusal("STALE", "STALE", "the claim was marked STALE by this request",
                      {"replayed": True, "packageId": claim["packageId"], "state": claim["state"]})
    answer = {"replayed": True, "packageId": claim["packageId"], "fence": claim.get("fence"),
              "state": entry["to"], "currentState": claim["state"], "at": entry["at"]}
    if request["operation"] in ("claims.claim", "claims.renew", "claims.nextPrepared"):
        # A committed historical acquisition/renewal does not imply the
        # lease survived the interruption. Never advertise a later attempt.
        view = ex.live_claim_view(claim, ex.now())
        if view is None:
            raise Refusal("CONFLICT", "REPLAY_LEASE_INACTIVE",
                          "the original request succeeded, but its lease is no longer usable; rediscover work",
                          {**answer, "claim": None, "leaseUsable": False})
        answer.update(claim=view, leaseUsable=True)
        if request["operation"] == "claims.nextPrepared":
            if "preparedPool" not in view:
                raise pool_refusal("replayed allocation has no durable preparation binding")
            # A claim recorded before the hint was persisted wakes the refill
            # job, which rechecks current inventory before preparing anything.
            answer.update(preparedReview=view["preparedPool"], poolStatus="ALLOCATED",
                          poolRefillSuggested=claim.get("poolRefillSuggested", True))
    return answer


def adversarial_work(ex, request, wanted, ledger, limit):
    from . import policy, quality
    now = ex.now()
    as_of = now.date().isoformat()
    report = quality.build(ex.root, as_of, ledger, now.isoformat(), evidence_cache=_quality_cache(ex))
    if report["invalidAssessments"] or report["invalidResults"]:
        raise Refusal("FAILED", "ADVERSARIAL_DISCOVERY_REFUSED", "invalid published assessments or results")
    snap = ex.snapshot(False)
    current = policy.current(policy.load(ex.root / quality.REVIEW / "policy"))
    known = results_mod.plain(snap["results"]) + [r for _, r in ex.staged_results()]
    return quality.adversarial_packages(
        [row for row in report["adversarialDiscovery"] if row["propositionId"] in wanted],
        snap, current, as_of, request["sessionId"], limit, known)


def verify_adversarial_binding(ex, snap, binding):
    from . import policy, quality
    try:
        current = policy.current(policy.load(ex.root / quality.REVIEW / "policy"))
        expected = quality.adversarial_binding(snap, binding["propositionId"], current, binding["asOf"])
    except (ValueError, KeyError) as error:
        raise Refusal("STALE", "ADVERSARIAL_BINDING_CHANGED", str(error)) from None
    if expected != binding:
        raise Refusal("STALE", "ADVERSARIAL_BINDING_CHANGED", "proposition, dependency, source or policy changed")


def prepared_claim_reference(ex, request, p, package, base):
    """Reuse a canonical preparation across runners, never across changed snapshots.
    Only a pre-claim response belonging to this session is eligible here.
    """
    rid = p["preparedRequestId"]
    response = ex.stored_response(rid)
    if (not response or response.get("requestId") != rid or response.get("status") != "OK"
            or response.get("sessionId") != request["sessionId"]):
        raise Refusal("CONFLICT", "PREPARATION_NOT_BOUND", "no accepted preparation for this session")
    operation = response.get("operation")
    result = response.get("result") or {}
    if operation == "queue.build":
        result = result.get("preparedReview") or {}
    elif operation != "bundle.review":
        raise invalid("preparedRequestId must identify a prepared review or queue response")
    prepared = result.get("preparation") or {}
    members = {m["id"]: results_mod.member_digest(m) for m in package["members"]}
    if (prepared.get("packageId") != package["packageId"]
            or prepared.get("baseCommit") != base
            or response.get("execution", {}).get("executorCommit") != base
            or {m["id"]: m["digest"] for m in result.get("members", [])} != members):
        raise Refusal("STALE", "PREPARATION_STALE", "package members or pinned executor snapshot changed")
    index_path = response_file(rid, "review-bundle-index.json")
    bundle_path = response_file(rid, "review-bundle.md")
    nav = json.loads(repair_bound_file(ex, response, index_path))
    bound = [f for f in response.get("files", []) if f.get("path") == bundle_path]
    if (len(bound) != 1 or bound[0].get("sha256") != nav.get("sha256")
            or bound[0].get("bytes") != nav.get("bytes")):
        raise Refusal("CONFLICT", "PREPARATION_NOT_BOUND", "bundle index and manifest disagree")
    return {"requestId": rid, "baseCommit": base, "packageId": package["packageId"],
            "bundleSha256": nav["sha256"], "states": prepared["states"]}


def op_claim(ex, request, given):
    p = params(given, required={"packageId": PACKAGE, "role": claims.ROLES},
               optional={"ttl": integer(60, claims.MAX_TTL), "queueRequestId": REQUEST_REF,
                         "preparedRequestId": REQUEST_REF})
    led = ex.ledger(request)
    again = replayed(ex, led, request)
    if again:
        return again, {}
    package = ex.find_package(request, p)
    # Ordinary explicit packages need only their member digests. Specialized
    # packages retain the existing full projection and acquisition-time checks.
    ordinary = package.get("scope", "").startswith("remote:")
    current = (ex.member_digests(m["id"] for m in package["members"]) if ordinary else ex.current_digests())
    changed = sorted(m["id"] for m in package["members"] if current.get(m["id"]) != results_mod.member_digest(m))
    if changed:
        raise Refusal("STALE", "PACKAGE_STALE", f"{len(changed)} member digest(s) changed since the package was built; "
                                                f"rebuild the queue", {"changed": changed})
    if p["role"] == "IMPROVER" and not package.get("scope", "").startswith("remediation:"):
        rejected = ex.active_rejected_members(m["id"] for m in package["members"])
        if rejected:
            raise Refusal("CONFLICT", "REMEDIATION_CLAIM_REQUIRED",
                          "active rejected records require a finding-bound remediation.plan package",
                          {"propositionIds": rejected})
    if package.get("scope", "").startswith("adversarial:"):
        if p["role"] != "REVIEWER":
            raise invalid("adversarial packages require independent REVIEWER claims")
        work = adversarial_work(ex, request, {m["id"] for m in package["members"]}, led.load(), 10)
        if not any(k["packageId"] == package["packageId"] and k == package for k in work):
            raise Refusal("CONFLICT", "ADVERSARIAL_PACKAGE_CHANGED", "rediscover adversarial review work")
    if package.get("scope", "").startswith("reconciliation:"):
        if p["role"] != "REVIEWER":
            raise invalid("reconciliation requires an independent REVIEWER claim")
        checked, _ = op_reconciliation_define(ex, request, {"targets": package["selectors"]})
        if checked["package"]["packageId"] != package["packageId"]:
            raise Refusal("STALE", "RECONCILIATION_PACKAGE_CHANGED", "redefine against current main")
    if package.get("scope", "").startswith("temporal:"):
        if p["role"] != "REVIEWER":
            raise invalid("temporal packages require an independent REVIEWER claim")
        checked, _ = op_temporal_define(ex, request, {"assessmentIds": package["assessmentIds"]},
                                        prepare_evidence=False)
        if checked["package"]["packageId"] != package["packageId"]:
            raise Refusal("STALE", "TEMPORAL_PACKAGE_CHANGED", "redefine the temporal package against current main")
    if package.get("scope", "").startswith("final-review:"):
        if p["role"] != "REVIEWER":
            raise invalid("final review packages require an independent REVIEWER claim")
        work = final_review_work(ex, request, {m["id"] for m in package["members"]}, led.load())
        if not any(k["packageId"] == package["packageId"] for k in work["packages"]):
            raise Refusal("CONFLICT", "FINAL_REVIEW_CHANGED", "rediscover independent final review work",
                          {"items": work["items"]})
    if package.get("scope", "").startswith("source-recheck:"):
        if p["role"] != "REVIEWER":
            raise invalid("source recheck packages require an independent REVIEWER claim")
        try:
            recheck = improvement.plan_rejected(ex.root, ex.snapshot(True), package,
                                                [m["id"] for m in package["members"]],
                                                package["assessmentAsOf"], led.load(), ex.now(),
                                                run_reports=ex._remediation_reports,
                                                authenticate_reconciliation=reconciliation_authenticator(ex))
        except ValueError as error:
            raise Refusal("FAILED", "REMEDIATION_PLAN_REFUSED", str(error)) from None
        if not any(k["packageId"] == package["packageId"] for k in recheck["recheckPackages"]):
            raise Refusal("CONFLICT", "SOURCE_RECHECK_CHANGED", "replan the source recheck")
    if package.get("scope", "").startswith("remediation:"):
        if p["role"] != "IMPROVER":
            raise invalid("LR7-D remediation packages require an IMPROVER claim")
        # Re-evaluate the authoritative assessment and claims at acquisition time.
        try:
            claim_now = ex.now()
            recheck = improvement.plan_rejected(ex.root, ex.snapshot(True), package,
                                                [m["id"] for m in package["members"]],
                                                claim_now.date().isoformat(), led.load(), claim_now,
                                                run_reports=ex._remediation_reports,
                                                authenticate_reconciliation=reconciliation_authenticator(ex))
        except ValueError as error:
            raise Refusal("FAILED", "REMEDIATION_PLAN_REFUSED", str(error)) from None
        if (recheck["counts"]["RECHECK"] or
                package.get("findingTargets") != improvement.finding_targets(recheck["items"])):
            raise Refusal("CONFLICT", "REMEDIATION_HANDOFF_CHANGED", "replan the rejected records and finding scope",
                          {"items": recheck["items"]})
    allocation_revision = None
    if package.get("exclusiveLR7C"):
        if p["role"] != "REVIEWER":
            raise invalid("exclusive LR7-C queue packages require REVIEWER; use remediation for improvements")
        # A previously issued queue may be stale even while member digests
        # are unchanged. Recheck durable coverage before claiming.
        # Fence the ledger revision before refreshing durable coverage. If a
        # concurrent completion releases a claim, rediscover rather than admit
        # using a response snapshot taken before that completion.
        allocation_revision = led.load()["revision"]
        wanted = {m["id"] for m in package["members"]}
        covered = staged_lr7c_coverage(ex, ex.snapshot(False), wanted)
        if covered:
            raise Refusal("CONFLICT", "LR7C_ALREADY_REASSESSED",
                          "rediscover work: package contains accepted unchanged reassessments",
                          {"propositionIds": sorted(covered)})
    from . import quality
    evidence_blockers = quality.package_binding_blockers(ex.root, package["members"])
    base = ex.member_base_commit() if ordinary else ex.snapshot(False)["baseCommit"]
    preparation = None
    if "preparedRequestId" in p:
        if p["role"] != "REVIEWER" or package.get("scope", "").startswith(
                ("adversarial:", "temporal:", "reconciliation:", "remediation:")):
            raise invalid("preparedRequestId is only supported for ordinary semantic review claims")
        preparation = prepared_claim_reference(ex, request, p, package, base)
    revision = led.retrying(lambda: led.claim(package, request["sessionId"], p["role"], p.get("ttl", 3600), allocation_revision, base))
    view = ex.claim_view(led, package["packageId"], request["sessionId"], led.last_fence)
    result = {"revision": revision, "fence": led.last_fence, "claim": view,
              "leaseUsable": view is not None, "replayed": False, "evidenceBindingBlockers": evidence_blockers}
    if p["role"] == "IMPROVER":
        # Early notice only: submit.result decides, because the severity of the findings is not known yet.
        result["waitingReviews"] = waiting_reviews(ex, {m["id"]: results_mod.member_digest(m)
                                                        for m in package["members"]})
    if preparation is not None:
        result["preparedReview"] = preparation
    return result, {}


def op_renew(ex, request, given):
    p = params(given, required={"packageId": PACKAGE, "fence": FENCE}, optional={"ttl": integer(60, claims.MAX_TTL)})
    led = ex.ledger(request)
    again = replayed(ex, led, request)
    if again:
        return again, {}
    revision = led.retrying(lambda: led.heartbeat(p["packageId"], request["sessionId"], p.get("ttl"), None, p["fence"]))
    view = ex.claim_view(led, p["packageId"], request["sessionId"], p["fence"])
    return {"revision": revision, "claim": view, "leaseUsable": view is not None, "replayed": False}, {}


def op_release(ex, request, given):
    p = params(given, required={"packageId": PACKAGE, "fence": FENCE}, optional={"reason": text(200)})
    led = ex.ledger(request)
    again = replayed(ex, led, request)
    if again:
        return again, {}
    revision = led.retrying(lambda: led.release(p["packageId"], request["sessionId"], p.get("reason", "released"),
                                                None, p["fence"]))
    return {"revision": revision, "state": "QUEUED", "replayed": False}, {}


def own_improvements(ex, led, request, package_id, current):
    """An improver's claim pins the digests it read; its own recorded improvement then changes them. A member whose
    current digest was written by this session's IMPROVEMENT of this package, from the pinned digest, counts as
    unchanged for completion. Any other change still makes the claim STALE."""
    claim = next((c for c in led.load()["claims"] if c["packageId"] == package_id and c["session"] ==
                  request["sessionId"] and c["state"] in claims.ACTIVE and c["role"] == "IMPROVER"), None)
    if claim is None:
        return current
    adjusted = dict(current)
    known = results_mod.plain(ex.snapshot(False)["results"]) + [r for _, r in ex.staged_results()]
    for member in claim["members"]:
        pid, pinned = member["id"], member["digest"]
        for r in known:
            if (r["phase"] == "IMPROVEMENT" and r["packageId"] == package_id
                    and r["actor"]["sessionId"] == request["sessionId"]):
                for i in r["items"]:
                    if i["propositionId"] == pid and i["inputSha256"] == pinned and i["outputSha256"] == current.get(pid):
                        adjusted[pid] = pinned
    return adjusted


def completion_from_submission(ex, request, p):
    """Bind completion to a durable, accepted review at this exact claim fence.
    This is not a two-ref atomic transaction. A lost acknowledgement is recovered
    through the normal immutable request and ledger replay path.
    """
    rid = p["submissionRequestId"]
    response = ex.stored_response(rid)
    meta = (response or {}).get("result") or {}
    if (not response or response.get("requestId") != rid or response.get("status") != "OK"
            or response.get("operation") != "submit.result"
            or response.get("sessionId") != request["sessionId"]
            or meta.get("reviewerSession") != request["sessionId"]
            or meta.get("packageId") != p["packageId"] or meta.get("fence") != p["fence"]
            or meta.get("phase") not in REVIEW_PHASES):
        raise Refusal("CONFLICT", "COMPLETION_SUBMISSION_NOT_BOUND", "no accepted review at this session/package/fence")
    name = meta.get("resultFile")
    if (not isinstance(name, str) or not RESULT_FILE.fullmatch(name)
            or ex.store.read(f"staged-names/{name}") != rid.encode()):
        raise Refusal("CONFLICT", "COMPLETION_SUBMISSION_NOT_BOUND", "missing immutable submission marker")
    result = json.loads(repair_bound_file(ex, response, f"submissions/{rid}/result.json"))
    claim = ex.require_live_claim(request, p["packageId"], p["fence"], "REVIEWER")
    assigned = {m["id"] for m in claim["members"]}
    blocked = sorted(b["propositionId"] for b in result["blocked"])
    if (result["actor"]["sessionId"] != request["sessionId"] or result["actor"]["role"] != "REVIEWER"
            or result["packageId"] != p["packageId"] or result["phase"] != meta["phase"]
            or set(result["assigned"]) != assigned
            or set(blocked) | {i["propositionId"] for i in result["items"]} != assigned
            or ("blocked" in p and sorted(p["blocked"]) != blocked)):
        raise Refusal("CONFLICT", "COMPLETION_SUBMISSION_NOT_BOUND", "completion coverage differs from staged result")
    return blocked


def op_complete(ex, request, given):
    p = params(given, required={"packageId": PACKAGE, "fence": FENCE},
               optional={"blocked": id_list(protocol.PROP_ID, "proposition IDs", low=0, high=50),
                         "submissionRequestId": REQUEST_REF})
    led = ex.ledger(request)
    again = replayed(ex, led, request)
    if again:
        return again, {}
    blocked = (completion_from_submission(ex, request, p) if "submissionRequestId" in p
               else p.get("blocked", []))
    current = own_improvements(ex, led, request, p["packageId"], ex.current_digests())
    revision = led.retrying(lambda: led.complete(p["packageId"], request["sessionId"], current, blocked,
                                                 None, fence=p["fence"], advance=True))
    result = {"revision": revision, "replayed": False}
    if "submissionRequestId" in p:
        result.update(submissionRequestId=p["submissionRequestId"], blocked=blocked)
    return result, {}


def op_status(ex, request, given):
    p = params(given, optional={"packageId": PACKAGE})
    led = ex.ledger_factory()
    data = led.load()
    status = led.status(ex.now(), data=data)
    if "packageId" in p:
        status = {k: [r for r in v if r["packageId"] == p["packageId"]] for k, v in status.items()}
    mine = [{k: c.get(k) for k in ("packageId", "role", "state", "fence", "expiresAt", "attempt")}
            for c in data["claims"] if c["session"] == request["sessionId"]]
    return {"status": status, "summary": led.summary(data=data), "ownClaims": mine}, {}


def op_expire(ex, request, given):
    params(given)
    led = ex.ledger(request)
    data = led.load()
    receipt = data.get("expireReceipts", {}).get(request["requestId"])
    claim, _ = led.find_request(request["requestId"], data)
    if claim is not None or (receipt is not None and receipt["requestDigest"] != led.request_digest):
        raise Refusal("CONFLICT", "REQUEST_ID_REUSED", "this requestId was used by another request; use a new UUID")
    if receipt is not None:
        return {"revision": receipt["revision"], "requeued": receipt["requeued"]}, {}
    revision = led.retrying(lambda: led.expire_stale())
    return {"revision": revision, "requeued": led.last_expired}, {}


# ---- operations: bundles and sources ------------------------------------------------------------------------------

def tool_output(run, what):
    if run["exitCode"] != 0:
        raise Refusal("FAILED", "TOOL_FAILED", f"{what} failed with exit status {run['exitCode']}: "
                                               f"{tail(run['stderr'] or run['stdout'], 800)}")
    return run["stdout"]


def package_ids(ex, request, p):
    if "propositionIds" in p:
        return p["propositionIds"]
    if "packageId" in p:
        return [m["id"] for m in ex.find_package(request, p)["members"]]
    raise invalid("give propositionIds or packageId")


def op_bundle_context(ex, request, given, *, prefetched=None):
    p = params(given, optional={"propositionIds": PROP_IDS, "packageId": PACKAGE, "queueRequestId": REQUEST_REF,
                                "budget": integer(1000, 400000)})
    ids = package_ids(ex, request, p)
    digests = ex.member_digests(ids)
    files, index = {}, []
    for pid in ids:
        if digests[pid] is None:
            raise Refusal("NOT_FOUND", "PROPOSITION_NOT_FOUND", f"unknown proposition {pid}")
    budget = ["--budget", str(p.get("budget", 24000))]
    if prefetched is not None and p.get("budget", 24000) == 24000 and all(pid in prefetched for pid in ids):
        files.update({f"context/{pid}.md": prefetched[pid] for pid in ids})
    elif len(ids) == 1:
        pid = ids[0]
        out = tool_output(ex.tools.run("legal-context.py", "--proposition", pid, *budget), f"legal-context.py for {pid}")
        files[f"context/{pid}.md"] = out.encode()
    elif ids:
        with tempfile.TemporaryDirectory() as temp:
            tool_output(ex.tools.run("legal-context.py", "--propositions", *ids, "--output-dir", temp, *budget),
                        "legal-context.py for batch")
            for pid in ids:
                files[f"context/{pid}.md"] = (pathlib.Path(temp) / (pid + ".md")).read_bytes()
    for pid in ids:
        path = f"context/{pid}.md"
        index.append({"id": pid, "digest": digests[pid], "file": path, "bytes": len(files[path])})
    result = {"bundles": index, "note": "a context bundle is a mechanical reading list, not a legal conclusion; an empty "
                                         "section never proves that no exception, amendment or derogation exists"}
    shared = contextview.shared_context_view(files)
    if shared is not None:
        raw, metadata = shared
        files[metadata["file"]] = raw
        result["sharedContext"] = metadata
    return result, files


def op_bundle_review(ex, request, given, *, prefetched_context=None):
    p = params(given, optional={"propositionIds": PROP_IDS, "packageId": PACKAGE, "queueRequestId": REQUEST_REF,
                                "lean": boolean, "withFindingsFrom": id_list(RESULT_FILE, "result file names", high=10),
                                "includeChecks": boolean, "fence": FENCE, "prepared": boolean,
                                "contextBudget": integer(1000, 400000), "prefetchLimit": integer(1, 50)})
    prepared = p.get("prepared", False)
    if not prepared and ("contextBudget" in p or "prefetchLimit" in p):
        raise invalid("contextBudget and prefetchLimit require prepared=true")
    if prepared and ("withFindingsFrom" in p or ("packageId" in p and "propositionIds" in p)):
        raise invalid("prepared review requires one selection and no previous findings")
    package = None
    if "packageId" in p:
        # A pool allocation deliberately does not appear in the ordinary queue
        # or its queue.json files. A live, fenced REVIEWER claim is the durable
        # membership authority for refreshing this package on a new main.
        claim = (ex.require_live_claim(request, p["packageId"], p["fence"], "REVIEWER")
                 if prepared and "fence" in p else None)
        reference = claim.get("preparedPool") if claim else None
        if reference is not None:
            if ("queueRequestId" in p and p["queueRequestId"] != reference["requestId"]):
                raise pool_refusal("queueRequestId differs from the claimed preparation")
            package = {"packageId": claim["packageId"], "members": claim["members"]}
        else:
            package = ex.find_package(request, p)
        if package.get("scope", "").startswith("adversarial:"):
            if "propositionIds" in p or "withFindingsFrom" in p or p.get("includeChecks") or "fence" not in p:
                raise invalid("adversarial bundle requires a live fence and no prior conclusions or alternate IDs")
            claim = claim or ex.require_live_claim(request, package["packageId"], p["fence"], "REVIEWER")
            if claim.get("adversarialBinding") != package["adversarialBinding"]:
                raise invalid("adversarial bundle must match the claimed binding")
            verify_adversarial_binding(ex, ex.snapshot(False), claim["adversarialBinding"])
    ids = p["propositionIds"] if "propositionIds" in p else (
        [m["id"] for m in package["members"]] if package is not None else package_ids(ex, request, p))
    digests = ex.member_digests(ids)
    if prepared and package is not None:
        if any(digests.get(m["id"]) != results_mod.member_digest(m) for m in package["members"]):
            raise Refusal("STALE", "PACKAGE_STALE", "prepare a fresh package before review")
    with tempfile.TemporaryDirectory() as temp:
        out = pathlib.Path(temp) / "bundle.md"
        index = pathlib.Path(temp) / "bundle-index.json"
        args = ["--ids", *ids, "--output", str(out), "--index-output", str(index)]
        if p.get("lean", True):
            args.append("--lean")
        if "withFindingsFrom" in p:
            paths = []
            for name in p["withFindingsFrom"]:
                path = ex.root / queue.RESULTS / name
                if not path.is_file():
                    raise Refusal("NOT_FOUND", "RESULT_NOT_FOUND", f"no result file {name} in main")
                paths.append(str(path))
            args += ["--with-findings", *paths]
        checks = None
        if p.get("includeChecks"):
            # Reuse successful deterministic checks only inside this pinned executor.
            if prepared and ex._prepared_review_checks is not None:
                checks = ex._prepared_review_checks
            else:
                checks = precheck(ex)
                if prepared and all(c["result"] == "PASS" for c in checks):
                    ex._prepared_review_checks = checks
            (pathlib.Path(temp) / "checks.json").write_text(json.dumps(checks), encoding="utf-8")
            args += ["--checks", str(pathlib.Path(temp) / "checks.json")]
        tool_output(ex.tools.run("legal-review-package.py", *args), "legal-review-package.py")
        data = out.read_bytes()
        index_data = index.read_bytes()
    records = [queue.review_module().read(ex.root / queue.PROP_DIR / f"{pid}.json")
               for pid in ids if digests[pid] is not None]
    exposure = sorted(record["id"] for record in records if review_preparation.exposed_review(record))
    result = {"members": [{"id": i, "digest": digests[i]} for i in ids if digests[i] is not None],
              "checks": checks, "blind": "withFindingsFrom" not in p and not exposure,
              "knownReviewExposure": exposure,
              "note": "review and secondOpinions are hidden; digest-bearing text remains intact. "
                      "No detected exposure does not prove blindness; attest truthfully."}
    files = {"review-bundle.md": data, "review-bundle-index.json": index_data}
    if prepared:
        context, context_files = op_bundle_context(ex, request, {
            "propositionIds": ids, "budget": p.get("contextBudget", 24000)}, prefetched=prefetched_context)
        navigation = json.loads(index_data)
        article_leads = review_preparation.same_article_leads(ex.root, records)
        selected, omitted = review_preparation.passage_leads(
            records, navigation, context_files, p.get("prefetchLimit", 50), article_leads)
        # An absent locator must not prevent retrieval of the available evidence.
        known = passage_sources(ex.root, selected)
        missing = [pid for pid in selected if pid not in known]
        available = [pid for pid in selected if pid in known]
        passage_files = {}
        if available:
            _, passage_files = source_passage_files(ex, available, known)
        files.update(context_files)
        files.update(passage_files)
        result["preparation"] = dict(
            review_preparation.diagnostics(records, navigation, context_files, missing, omitted, checks),
            baseCommit=ex.member_base_commit(), packageId=p.get("packageId"),
            context=context, candidatePassageCount=len(selected) + len(omitted),
            prefetchedPassageIds=available, prefetchedBytes=sum(map(len, passage_files.values())),
            contextBytes=sum(map(len, context_files.values())), sameArticleCandidateIds=article_leads,
            temporalCuePassageIds=review_preparation.temporal_passage_leads(passage_files))
    return result, files


PASSAGES = "docs/legal-knowledge/generated/passages"


def passage_sources(root, ids):
    """{passage ID: source ID} for the IDs found in the per-source passage files."""
    wanted, found = set(ids), {}
    if not wanted:
        return found
    candidates = re.compile("|".join(re.escape(pid) for pid in sorted(wanted)))
    for path in sorted((pathlib.Path(root) / PASSAGES).glob("*.jsonl")):
        with open(path, encoding="utf-8") as handle:
            for line in handle:
                if candidates.search(line):
                    pid = json.loads(line).get("id")
                    if pid in wanted and pid not in found:
                        found[pid] = path.stem
                        if len(found) == len(wanted):
                            return found
    return found


def op_source_passages(ex, request, given):
    p = params(given, required={"passageIds": PASSAGE_IDS})
    sources = passage_sources(ex.root, p["passageIds"])
    return source_passage_files(ex, p["passageIds"], sources)


def source_passage_files(ex, ids, sources):
    """Read passages using the already resolved source map from this pinned checkout."""
    files = {}
    missing = [i for i in ids if i not in sources]
    if missing:
        raise Refusal("NOT_FOUND", "PASSAGE_NOT_FOUND", f"not in the passage index: {', '.join(missing)}")
    groups = {}
    for passage in ids:
        groups.setdefault(sources[passage], []).append(passage)
    for source, ids in groups.items():
        if len(ids) == 1:
            passage = ids[0]
            run = ex.tools.run("legal-index.py", "--passage", passage, "--source", source)
            if run["exitCode"] != 0:
                raise Refusal("NOT_FOUND", "PASSAGE_NOT_FOUND", f"{passage}: {tail(run['stderr'] or run['stdout'], 300)}")
            files[f"passages/{passage}.txt"] = run["stdout"].encode()
        else:
            with tempfile.TemporaryDirectory() as temp:
                run = ex.tools.run("legal-index.py", "--passages", *ids, "--source", source, "--output-dir", temp)
                if run["exitCode"] != 0:
                    raise Refusal("NOT_FOUND", "PASSAGE_NOT_FOUND", f"{source}: {tail(run['stderr'] or run['stdout'], 300)}")
                for passage in ids:
                    files[f"passages/{passage}.txt"] = (pathlib.Path(temp) / (passage + ".txt")).read_bytes()
    return {"passages": sorted(files)}, files


def op_source_context(ex, request, given):
    p = params(given, required={"sourceId": pattern(SOURCE_ID, "a registered source ID"),
                                "passageIds": id_list(protocol.PASSAGE, "passage IDs (p-...)", high=20)},
               optional={"budget": integer(1000, 400000)})
    if p["sourceId"] not in ex.snapshot(False)["sources"]:
        raise Refusal("NOT_FOUND", "SOURCE_NOT_FOUND", f"{p['sourceId']} is not in the source registry")
    args = ["--source", p["sourceId"]]
    for passage in p["passageIds"]:
        args += ["--passage", passage]
    if "budget" in p:
        args += ["--budget", str(p["budget"])]
    out = tool_output(ex.tools.run("legal-context.py", *args), "legal-context.py")
    return {"file": "source-context.md", "bytes": len(out),
            "note": "surrounding provisions, definitions, amendments and cross-references found mechanically"}, \
        {"source-context.md": out.encode()}


def op_source_dependencies(ex, request, given):
    from . import source_dependencies
    p = params(given, required={"sourceIds": id_list(SOURCE_ID, "source IDs", high=10)},
               optional={"propositionIds": PROP_IDS})
    snap = ex.snapshot(False)
    for sid in p["sourceIds"]:
        if sid not in snap["sources"]:
            raise Refusal("NOT_FOUND", "SOURCE_NOT_FOUND", sid)
    for pid in p.get("propositionIds", []):
        if pid not in snap["records"]:
            raise Refusal("NOT_FOUND", "PROPOSITION_NOT_FOUND", pid)
    report = source_dependencies.discover(ex.root, p["sourceIds"], p.get("propositionIds"))
    return {"file": "dependencies.json", "edges": len(report["edges"]),
            "diagnostics": len(report["diagnostics"])}, {"dependencies.json": dumps(report)}


def op_source_acquire(ex, request, given):
    p = params(given, required={"sourceIds": id_list(acquisition.SOURCE_ID, "approved acquisition IDs",
                                                    high=acquisition.MAX_SOURCES)})
    absent = acquisition.unchecked_out_manifests(ex.root)
    if absent:
        raise Refusal("FAILED", "ACQUISITION_MANIFESTS_NOT_CHECKED_OUT",
                      "The executor's checkout lacks approved manifests; nothing was queued: " + ", ".join(absent))
    bindings = acquisition.approved_bindings(ex.root)
    missing = sorted(set(p["sourceIds"]) - bindings.keys())
    if missing:
        raise Refusal("INVALID", "SOURCE_NOT_FETCH_APPROVED",
                      "No unambiguous fetch-approved dated manifest for: " + ", ".join(missing))
    intent = {"schemaVersion": SCHEMA_VERSION, "requestId": request["requestId"],
              "sessionId": request["sessionId"], "createdAt": stamp(ex.now()),
              "executorCommit": ex.head(), "sourceIds": p["sourceIds"],
              "sourceBindings": {sid: bindings[sid] for sid in p["sourceIds"]}}
    return {"state": "QUEUED", "sourceIds": p["sourceIds"],
            "receiptPath": acquisition.receipt_path(request["requestId"]),
            "notice": "Intent accepted; no download or archive approval yet."}, {
                "/" + acquisition.intent_path(request["requestId"]): acquisition.encode(intent)}


def acquisition_status(ex, request_id):
    intent = ex.store.read(acquisition.intent_path(request_id))
    if intent is None:
        raise Refusal("NOT_FOUND", "ACQUISITION_NOT_FOUND", "no accepted acquisition intent")
    intent = acquisition.check_intent(json.loads(intent), request_id)
    receipt = ex.store.read(acquisition.receipt_path(request_id))
    if receipt is None:
        return {"requestId": request_id, "state": "QUEUED", "sourceIds": intent["sourceIds"]}
    return json.loads(receipt)


def op_source_acquire_status(ex, request, given):
    p = params(given, required={"acquisitionRequestId": REQUEST_REF})
    return acquisition_status(ex, p["acquisitionRequestId"]), {}


def op_source_candidate_read(ex, request, given):
    p = params(given, required={"acquisitionRequestId": REQUEST_REF,
                                "sourceId": pattern(acquisition.SOURCE_ID, "an acquisition source ID")})
    status = acquisition_status(ex, p["acquisitionRequestId"])
    row = next((r for r in status.get("sources", []) if r["sourceId"] == p["sourceId"]), None)
    if row is None:
        raise Refusal("NOT_FOUND", "CANDIDATE_NOT_AVAILABLE", "no recorded candidate attempt for source")
    return {"requestId": p["acquisitionRequestId"], **row,
            "notice": "Use the recorded Actions run and artifact name to retrieve original bytes; "
                      "availability and independent review are not implied."}, {}


def op_source_search(ex, request, given):
    p = params(given, required={"query": text(200)},
               optional={"sourceId": pattern(SOURCE_ID, "a registered source ID"), "limit": integer(1, 50)})
    args = ["--search=" + p["query"], "--limit", str(p.get("limit", 20))]
    if "sourceId" in p:
        args += ["--source", p["sourceId"]]
    out = tool_output(ex.tools.run("legal-index.py", *args), "legal-index.py --search")
    return {"file": "search.txt"}, {"search.txt": out.encode()}


def op_improvement_plan(ex, request, given):
    p = params(given, required={"packageId": PACKAGE},
               optional={"queueRequestId": REQUEST_REF, "followUp": id_list(protocol.PROP_ID, "IDs", low=0)})
    package = ex.find_package(request, p)
    try:
        plan = improvement.plan(ex.snapshot(True), package, p.get("followUp", []))
    except ValueError as error:
        raise Refusal("FAILED", "PLAN_REFUSED", str(error)) from None
    return {"counts": plan["counts"], "packages": plan["packages"], "items": plan["items"]}, {"plan.json": dumps(plan)}


def op_remediation_plan(ex, request, given):
    p = params(given, required={"packageId": PACKAGE, "selectedIds": id_list(protocol.PROP_ID, "IDs"),
                               "asOf": date}, optional={"queueRequestId": REQUEST_REF})
    if p["asOf"] > ex.now().date().isoformat():
        raise invalid("asOf cannot lie in the future")
    # Discovery input pins are deliberately not visible to find_package or claims.claim.
    package = None
    if "queueRequestId" in p:
        previous = ex.stored_response(p["queueRequestId"])
        if previous and previous["status"] == "OK" and previous["operation"] == "remediation.discover":
            data = ex.stored_json(p["queueRequestId"], "plan.json") or {}
            package = next((k for k in data.get("planningPackages", [])
                            if k["packageId"] == p["packageId"]), None)
    if package is not None:
        if p["asOf"] != package["assessmentAsOf"] or not set(p["selectedIds"]) <= package["findingTargetHashes"].keys():
            raise invalid("discovery planning requires the pinned assessment date and selected member IDs")
    else:
        package = ex.find_package(request, p)
    try:
        plan = improvement.plan_rejected(ex.root, ex.snapshot(True), package, p["selectedIds"],
                                         p["asOf"], ex.ledger(request).load(), ex.now(),
                                         run_reports=ex._remediation_reports,
                                         authenticate_reconciliation=reconciliation_authenticator(ex))
    except ValueError as error:
        raise Refusal("FAILED", "REMEDIATION_PLAN_REFUSED", str(error)) from None
    if "findingTargetHashes" in package:
        changed = sorted(i["id"] for i in plan["items"]
                         if i["route"] != "IMPROVE" or queue.sha(improvement.finding_targets([i])) !=
                         package["findingTargetHashes"][i["id"]])
        if changed:
            raise Refusal("CONFLICT", "REMEDIATION_DISCOVERY_CHANGED",
                          "rediscover candidates before planning changed findings or eligibility", {"changed": changed})
    return {"counts": plan["counts"], "packages": plan["packages"], "items": plan["items"],
            "recheckPackages": plan["recheckPackages"]}, {"plan.json": dumps(plan)}


def op_remediation_discover(ex, request, given):
    """Find source-bound rechecks and current material correction candidates without making claims."""
    p = params(given, required={"asOf": date}, optional={"sourceIds": id_list(SOURCE_ID, "source IDs", high=50)})
    if p["asOf"] > ex.now().date().isoformat():
        raise invalid("asOf cannot lie in the future")
    snap = ex.snapshot(True)
    try:
        plan = improvement.plan_rejected(ex.root, snap, None, None, p["asOf"], ex.ledger(request).load(), ex.now(),
                                         run_reports=ex._remediation_reports,
                                         authenticate_reconciliation=reconciliation_authenticator(ex))
    except ValueError as error:
        raise Refusal("FAILED", "REMEDIATION_PLAN_REFUSED", str(error)) from None
    data = improvement.source_recheck.discovery(plan, p.get("sourceIds"))
    # An explicit source filter retains its original source-only contract.
    extra = {}
    if "sourceIds" not in p:
        data["remediationCandidates"] = improvement.remediation_candidates(plan, snap["records"])
        extra["remediationCandidateCount"] = len(data["remediationCandidates"])
        data["planningPackages"] = improvement.discovery_planning_packages(data["remediationCandidates"], p["asOf"])
        extra["planningPackageCount"] = len(data["planningPackages"])
    return {**extra, "affectedPropositions": len(data["items"]),
            "dispatchablePropositions": len(data["dispatchablePropositionIds"]),
            "nonDispatchablePropositions": len(data["nonDispatchablePropositionIds"]),
            "recheckPackages": data["recheckPackages"],
            "sourceIds": data["sourceIds"], "matchedSourceIds": data["matchedSourceIds"],
            "allIndexedSources": data["allIndexedSources"]}, {"plan.json": dumps(data)}


# ---- operations: validation and checks ----------------------------------------------------------------------------

def precheck(ex):
    entries = []
    for kind, script, args in (("EVIDENCE", "legal-review.py", ["check", "--blind"]), ("GRAPH", "legal-factory.py",
                                                                                     ["graph"])):
        run = ex.tools.run(script, *args)
        entries.append({"command": "python3 scripts/" + " ".join([script] + args),
                        "result": "PASS" if run["exitCode"] == 0 else "FAIL", "kind": kind, "seconds": run["seconds"],
                        "detail": f"run by the remote factory executor at {ex.head() or 'an unknown commit'}"})
    return entries


def op_precheck(ex, request, given):
    params(given)
    entries = precheck(ex)
    return {"checks": entries, "allPassed": all(e["result"] == "PASS" for e in entries)}, {}


def check_proposition(ex, proposition, raw_corpus, *, current_graph_problems=None):
    """(digest, problems) of one proposition against the archive validator and the graph with it replaced."""
    problems = []
    try:
        digest = ex.digest_fn(proposition)
    except Exception as error:  # noqa: BLE001 - malformed input is a validation failure
        return None, [f"digest: {type(error).__name__}: {error}"]
    try:
        ex.validator()(proposition)
    except Exception as error:  # noqa: BLE001 - the validator raises on any defect
        problems.append(f"validator: {error}"[:1000])
    try:
        if current_graph_problems is not None:
            # Only for records checked in exactly the corpus this index was built from.
            problems += current_graph_problems.get(proposition["id"], [])
        else:
            from . import graph
            corpus = dict(raw_corpus)
            corpus[proposition["id"]] = proposition
            checked = graph.check_graph(corpus)
            problems += [f"graph: {e['code']}: {e['message']}" for e in checked["errors"] if e["id"] == proposition["id"]]
    except ImportError:
        problems.append("graph: not validated")
    return digest, problems


def submitted_graph_problems(raw_corpus, submitted):
    """Graph errors by record ID with every submitted record in place; None when the graph check is unavailable."""
    try:
        from . import graph
    except ImportError:
        return None  # check_proposition then reports that the graph was not validated
    problems = {}
    for error in graph.check_graph({**raw_corpus, **submitted})["errors"]:
        problems.setdefault(error["id"], []).append(f"graph: {error['code']}: {error['message']}")
    return problems


def op_validate_propositions(ex, request, given):
    p = params(given, optional={"propositionIds": PROP_IDS_50, "propositions": obj})
    if ("propositionIds" in p) == ("propositions" in p):
        raise invalid("give either propositionIds or propositions")
    snap = ex.snapshot(False)
    rows = []
    if "propositionIds" in p:
        candidates = []
        for pid in p["propositionIds"]:
            if pid not in snap["raw"]:
                raise Refusal("NOT_FOUND", "PROPOSITION_NOT_FOUND", f"unknown proposition {pid}")
            candidates.append(snap["raw"][pid])
    else:
        if not 1 <= len(p["propositions"]) <= 25:
            raise invalid("propositions must hold 1 to 25 records keyed by ID")
        candidates = []
        for pid, prop in p["propositions"].items():
            if not protocol.PROP_ID.fullmatch(pid) or not isinstance(prop, dict) or prop.get("id") != pid:
                raise invalid(f"propositions[{pid!r}] must be a proposition whose id is its key")
            candidates.append(prop)
    # Every current-ID candidate is the very same object already in the corpus.
    # A complete graph check per candidate would therefore repeat identical work.
    # Caller-supplied replacements must still be checked in their own hypothetical graph.
    current_graph_problems = None
    if "propositionIds" in p:
        try:
            from . import graph
            current_graph_problems = {}
            for error in graph.check_graph(snap["raw"])["errors"]:
                current_graph_problems.setdefault(error["id"], []).append(
                    f"graph: {error['code']}: {error['message']}")
        except ImportError:
            current_graph_problems = None
    for prop in candidates:
        digest, problems = check_proposition(ex, prop, snap["raw"],
                                             current_graph_problems=current_graph_problems)
        current = snap["records"].get(prop["id"], {}).get("digest")
        rows.append({"id": prop["id"], "digest": digest, "currentDigest": current, "valid": not problems,
                     "problems": problems})
    return {"propositions": rows, "allValid": all(r["valid"] for r in rows),
            "note": "the validator checks the schema, exact quotations against archived passages, evidence links, "
                    "version dates and register links; it is not a legal review"}, {}


def op_validate_digests(ex, request, given):
    p = params(given, required={"propositionIds": PROP_IDS_50})
    return {"digests": ex.member_digests(p["propositionIds"]),
            "digestVersion": protocol.DIGEST_VERSION, "baseCommit": ex.member_base_commit()}, {}


def op_validate_results(ex, request, given):
    p = params(given, optional={"packageId": PACKAGE, "queueRequestId": REQUEST_REF})
    entries, errors = results_mod.load_results(ex.root / queue.RESULTS)
    problems = [f"{e['file']}: {e['error']}" for e in errors] + results_mod.reconcile(entries)["errors"]
    stale = []
    blockers = []
    if "packageId" in p:
        rec = results_mod.reconcile(entries, ex.find_package(request, p))
        problems += [e for e in rec["errors"] if e not in problems]
        stale = rec["stale"]
        selected = [(name, result) for name, result in entries if result["packageId"] == p["packageId"]
                    and (result["protocolVersion"] != "1.0.0" or result.get("sourceSnapshot"))]
        if selected:
            from . import quality
            snap = ex.snapshot(False)
            digests = {pid: row["digest"] for pid, row in snap["records"].items()}
            passages = quality.index_passages(ex.root)
            for name, result in selected:
                blockers.extend({"resultFile": name, **detail} for detail in
                                quality.declared_result_blockers(result, snap["raw"], digests, snap["sources"], passages))
    return {"validFiles": len(entries), "invalidFiles": len(errors), "problems": problems[:500], "stale": stale[:500],
            "ok": not problems, "bindingBlockers": blockers[:500], "bindingBlockerCount": len(blockers),
            "bindingCheckScope": "package" if "packageId" in p else "not-requested"}, {}


def op_validate_graph(ex, request, given):
    p = params(given, optional={"limit": integer(1, 500)})
    from . import graph
    raw = ex.snapshot(False)["raw"]
    checked = graph.check_graph(raw)
    register = graph.check_register(raw, graph.load_register(ex.root))
    limit = p.get("limit", 100)
    report = {"relationships": checked, "register": register}
    errors = checked["errors"] + register["errors"]
    return {"stats": checked["stats"], "errors": errors[:limit], "errorCount": len(errors),
            "warningCount": len(checked["warnings"]) + len(register["warnings"]), "ok": not errors}, \
        {"graph.json": dumps(report)}


def op_duplicates(ex, request, given):
    p = params(given, optional={"threshold": number(0.3, 1.0), "propositionIds": PROP_IDS_50})
    from . import graph
    found = graph.similarity_candidates(ex.snapshot(False)["raw"], p.get("threshold", 0.5))
    pairs = found["pairs"]
    if "propositionIds" in p:
        pairs = [r for r in pairs if set(r["ids"]) & set(p["propositionIds"])]
    return {"pairs": pairs[:200], "pairCount": len(pairs), "skippedBuckets": found["skippedBuckets"],
            "note": "advisory only; a different period, party or exception is not a duplicate and nothing is merged"}, {}


def op_impact(ex, request, given):
    p = params(given, optional={"propositionIds": PROP_IDS_50, "sourceIds": id_list(SOURCE_ID, "source IDs", high=50),
                                "drift": boolean})
    from . import graph
    snap = ex.snapshot(False)
    sources = list(p.get("sourceIds", []))
    drifted = []
    if p.get("drift"):
        drifted = sorted(graph.drift(snap["raw"], {k: v["sha256"] for k, v in snap["sources"].items()}))
        sources += drifted
    if not sources and "propositionIds" not in p:
        raise invalid("give propositionIds, sourceIds or drift")
    rows = graph.source_impact(snap["raw"], sources) if sources else []
    by_ids = graph.impact(snap["raw"], p["propositionIds"]) if "propositionIds" in p else []
    return {"driftedSources": drifted, "sourceImpact": rows[:1000], "propositionImpact": by_ids[:1000],
            "note": "a reason to review again, never a legal conclusion"}, {}


def op_stale(ex, request, given):
    p = params(given, optional={"priorities": id_list(re.compile(r"P[0-3]|UNKNOWN"), "priorities", high=5),
                                "limit": integer(1, 1000)})
    records = ex.snapshot(True)["records"]
    rows = [{"id": i, "priority": r["priority"], "staleReview": r["stale"], "sourceDrift": r["sourceDrift"],
             "factoryReady": r["ready"]}
            for i, r in sorted(records.items()) if (r["stale"] or r["sourceDrift"]) and r["lifecycle"] == "ACTIVE"
            and ("priorities" not in p or r["priority"] in p["priorities"])]
    return {"records": rows[:p.get("limit", 200)], "total": len(rows)}, {}


# ---- operations: structured validation (ADR 0060 amendment, 13 December 2026) -------------------------------------
#
# Deterministic and read-only: no ledger, no staging, no publication, no repository script run as a subprocess.
# Branch data is fetched into a private ref and read with git plumbing; main's code judges it.

PROP_IDS_200 = id_list(protocol.PROP_ID, "proposition IDs (lk-...)", high=200)
HEX64 = re.compile(r"[a-f0-9]{64}\Z")
BRANCH_NAME = re.compile(r"[A-Za-z0-9][A-Za-z0-9._/-]{0,199}\Z")
VALIDATION_CHECKS = ("schema", "evidence", "graph")
BRANCH_CHECKS = ("schema", "evidence", "graph", "results", "history")


def branch_name(value, name):
    """A branch name git accepts (`git check-ref-format`) within a narrow pattern: no option, refspec or revision
    syntax can pass."""
    if (not isinstance(value, str) or not BRANCH_NAME.fullmatch(value) or ".." in value or "//" in value
            or value.endswith(("/", ".")) or "/." in value
            or any(part.endswith(".lock") for part in value.split("/"))
            or subprocess.run(["git", "check-ref-format", f"refs/heads/{value}"], capture_output=True).returncode):
        raise invalid(f"{name} must be a branch name (letters, digits, ., _, - and /)")
    return value


def digest_map(value, name):
    if (not isinstance(value, dict) or not 1 <= len(value) <= 200
            or not all(isinstance(k, str) and protocol.PROP_ID.fullmatch(k) and isinstance(v, str)
                       and HEX64.fullmatch(v) for k, v in value.items())):
        raise invalid(f"{name} must map 1 to 200 proposition IDs to 64-hex digests")
    return value


def check_list(allowed):
    def check(value, name):
        if (not isinstance(value, list) or not value or len(set(map(str, value))) != len(value)
                or not all(v in allowed for v in value)):
            raise invalid(f"{name} must list distinct checks of {', '.join(allowed)}")
        return value
    return check


def validation_context(ex):
    if getattr(ex, "_validation", None) is None:
        from . import validation
        ex._validation = validation.Context(ex.root, validator=ex._validator, digest_fn=ex.digest_fn)
    return ex._validation


def main_commit(ex):
    try:
        return ex.git("rev-parse", "--verify", f"{ex.main_ref}^{{commit}}")
    except RuntimeError:
        return ex.snapshot(False).get("baseCommit") or ex.head()


def records_to_validate(ex, p):
    """[(proposition, current digest or None)] from propositionIds (main) or inline propositions (data)."""
    if ("propositionIds" in p) == ("propositions" in p):
        raise invalid("give either propositionIds or propositions")
    snap = ex.snapshot(False)
    if "propositionIds" in p:
        missing = [i for i in p["propositionIds"] if i not in snap["raw"]]
        if missing:
            raise Refusal("NOT_FOUND", "PROPOSITION_NOT_FOUND", f"unknown proposition {missing[0]}"
                          + (f" and {len(missing) - 1} more" if len(missing) > 1 else ""))
        return [(snap["raw"][i], snap["records"][i]["digest"]) for i in p["propositionIds"]], "main"
    props = p["propositions"]
    if not 1 <= len(props) <= 25:
        raise invalid("propositions must hold 1 to 25 records keyed by ID")
    out = []
    for key, prop in props.items():
        if not protocol.PROP_ID.fullmatch(key) or not isinstance(prop, dict) or prop.get("id") != key:
            raise invalid(f"propositions[{key!r}] must be a proposition whose id is its key")
        out.append((prop, snap["records"].get(key, {}).get("digest")))
    return out, "inline"


def stale_check(rows, response):
    stale = [d for r in rows for d in r["diagnostics"] if d["code"] == "STALE_DIGEST"]
    if stale:
        raise Refusal("STALE", "STALE_DIGEST", f"{len(stale)} record(s) no longer have the expected digest; the "
                      "result describes the current records", result=response)
    return response


def validation_answer(ex, request, rows, subject, extra_diagnostics=(), extra_binding=None, **fields):
    from . import validation
    snap = ex.snapshot(False)
    main = main_commit(ex)
    notes = list(extra_diagnostics)
    if request.get("baseCommit") and main and request["baseCommit"] != main:
        notes.append(validation.diag("INFO", "BASE_COMMIT_NOT_MAIN", "binding", f"the request was written against "
                                     f"{request['baseCommit'][:12]}; main is {main[:12]}",
                                     "compare the binding's digests with what you read"))
    result = {"binding": validation.binding(validation_context(ex), main, ex.head(), subject, rows,
                                            snap["sourcesDigest"], extra_binding),
              "summary": validation.summary(rows, notes), "allValid": all(r["valid"] for r in rows)
              and not any(d["severity"] == "ERROR" for d in notes),
              "propositions": rows, "diagnostics": notes, **fields,
              "note": "deterministic checks of schema, archived evidence, graph and history with this repository's "
                      "code at the executor commit; not a legal review, and no substitute for required CI"}
    return stale_check(rows, result), {}


def op_validate_records(ex, request, given, checks, default_checks=VALIDATION_CHECKS):
    from . import validation
    p = params(given, optional={"propositionIds": PROP_IDS_200, "propositions": obj, "expectedDigests": digest_map,
                                **({"checks": check_list(VALIDATION_CHECKS)} if checks is None else {})})
    chosen = tuple(p.get("checks", default_checks)) if checks is None else checks
    candidates, kind = records_to_validate(ex, p)
    expected = p.get("expectedDigests", {})
    corpus = ex.snapshot(False)["raw"]
    ctx = validation_context(ex)
    rows = validation.validate_records(ctx, candidates, corpus, chosen, expected, remember=kind == "main")
    ctx.flush()
    subject = {"kind": kind, "checks": list(chosen)}
    if kind == "inline":
        subject["inputSha256"] = validation.sha256(given["propositions"])
    return validation_answer(ex, request, rows, subject, unmatched_expectations(expected, rows))


def op_validate_schema(ex, request, given):
    return op_validate_records(ex, request, given, ("schema",))


def op_validate_evidence(ex, request, given):
    return op_validate_records(ex, request, given, ("evidence",))


def op_validate_proposition(ex, request, given):
    return op_validate_records(ex, request, given, None)


class FetchedRef:
    """A branch or pull-request head fetched into refs/factory-validate/<requestId>, removed afterwards."""

    def __init__(self, ex, request, p):
        self.ex, self.p = ex, p
        self.ref = f"refs/factory-validate/{request['requestId']}"
        self.source = (f"refs/heads/{p['branch']}" if "branch" in p else f"refs/pull/{p['pullRequest']}/head")

    def __enter__(self):
        try:
            return self._fetch()
        except BaseException:
            self.__exit__()  # __exit__ does not run when __enter__ raises: never leave the private ref behind
            raise

    def _fetch(self):
        done = subprocess.run(["git", "fetch", "--quiet", "--no-tags", self.ex.remote, f"+{self.source}:{self.ref}"],
                              cwd=self.ex.root, capture_output=True, env=git_env())
        if done.returncode:
            err = done.stderr.decode(errors="replace")
            if "couldn't find remote ref" in err or "not our ref" in err:
                raise Refusal("NOT_FOUND", "BRANCH_NOT_FOUND", f"{self.source} does not exist")
            if "invalid refspec" in err or "not a valid ref" in err or "bad revision" in err:
                raise Refusal("INVALID", "INVALID_PARAMETER", f"{self.source} is not a valid ref")
            raise claims.LedgerError(f"git fetch failed: {err.strip()[:300]}")
        self.commit = self.ex.git("rev-parse", f"{self.ref}^{{commit}}")
        if "commit" in self.p and self.p["commit"] != self.commit:
            raise Refusal("STALE", "BRANCH_MOVED", f"{self.source} is at {self.commit}, not {self.p['commit']}; "
                                                   "validate the current commit or push the one you meant")
        return self

    def __exit__(self, *exc):
        self.ex.git("update-ref", "-d", self.ref, check=False)


def branch_params(given, extra):
    p = params(given, optional={"branch": branch_name, "pullRequest": integer(1, 10 ** 7),
                                "commit": pattern(protocol.COMMIT, "a full 40-character commit ID"), **extra})
    if ("branch" in p) == ("pullRequest" in p):
        raise invalid("give either branch or pullRequest")
    if "branch" in p and p["branch"].startswith(("legal-factory/responses", "legal-factory/claims")):
        raise invalid("the response and claims branches hold no propositions")
    return p


def changed_count(view):
    return sum(1 for rec in view["records"].values() if rec is not None)


def record_checks_truncated(chosen, count, limit):
    return any(c in VALIDATION_CHECKS for c in chosen) and count > limit


def unmatched_expectations(expected, rows):
    """Diagnostics for expectedDigests keys that name no validated record: their staleness was not checked."""
    from . import validation
    seen = {r["propositionId"] for r in rows}
    return [validation.diag("ERROR", "EXPECTATION_NOT_CHECKED", "binding", f"expectedDigests names {pid}, which this "
                            "request did not validate", "list it in propositionIds, or drop it from expectedDigests",
                            propositionId=pid) for pid in sorted(set(expected) - seen)]


def op_validate_branch(ex, request, given):
    from . import validation
    p = branch_params(given, {"checks": check_list(BRANCH_CHECKS), "limit": integer(1, 500),
                              "expectedDigests": digest_map})
    chosen = tuple(p.get("checks", BRANCH_CHECKS))
    limit = p.get("limit", 200)
    snap = ex.snapshot(False)
    ctx = validation_context(ex)
    with FetchedRef(ex, request, p) as fetched:
        try:
            view = validation.branch_view(ex.root, ex.main_ref, fetched.commit, snap["raw"])
        except ValueError as error:
            raise Refusal("INVALID", "BRANCH_UNRELATED", str(error)) from None
        paths = [path for _, path in view["changed"]]
        kinds = validation.classify(paths)
        notes = []
        for path in view["misnamed"]:
            notes.append(validation.diag("ERROR", "MISNAMED_PROPOSITION", "schema", f"{path} is not "
                                         "propositions/<id>.json for the id it holds",
                                         "name every proposition file lk-<uuid>.json after its own id", path=path))
        for path in view["unsafe"]:
            notes.append(validation.diag("ERROR", "UNSAFE_PATH", "schema", f"a changed path contains a line break: "
                                         f"{path!r}", "rename the file", path=path))
        if record_checks_truncated(chosen, changed_count(view), limit):
            notes.append(validation.diag("ERROR", "INCOMPLETE", "binding", f"only {limit} of "
                                         f"{changed_count(view)} changed propositions were validated",
                                         "raise limit (up to 500) or validate the rest with validate.proposition"))
        for path in view["unreadable"]:
            notes.append(validation.diag("ERROR", "NOT_JSON", "schema", f"{path} is not a JSON object",
                                         "write the proposition as JSON", path=path))
        for path in view["mainAlsoChanged"]:
            notes.append(validation.diag("WARNING", "MAIN_CHANGED_SAME_FILE", "binding", f"main also changed {path} "
                                         "since the merge base", "merge the latest main and validate again",
                                         path=path))
        if "archive" in kinds:
            notes.append(validation.diag("WARNING", "ARCHIVE_CHANGED_ON_BRANCH", "evidence", "the branch changes "
                                         "archived sources, the passage index or the register; evidence was "
                                         "validated against main's archive",
                                         "evidence errors about sources the branch adds or changes are expected "
                                         "here; required CI validates the branch's own archive"))
        changed = sorted((pid, rec) for pid, rec in view["records"].items() if rec is not None)
        record_checks = tuple(c for c in chosen if c in VALIDATION_CHECKS)
        expected = p.get("expectedDigests", {})
        rows = []
        if record_checks:
            rows = validation.validate_records(ctx, [(rec, snap["records"].get(pid, {}).get("digest"))
                                                     for pid, rec in changed[:limit]],
                                               view["corpus"], record_checks, expected)
        results = validation.changed_results(ex.root, fetched.commit, view["changed"]) if "results" in chosen else []
        for row in results:
            notes += row["diagnostics"]
        history = []
        if "history" in chosen:
            try:
                history, _ = validation.history_diagnostics(ex.root, ex.main_ref, fetched.commit)
            except guard.GuardError as error:
                history = [validation.diag("ERROR", "HISTORY_NOT_CHECKED", "history", str(error),
                                           "fetch main with its history and retry")]
            notes += history
        subject = {"kind": "branch", "ref": fetched.source, "commit": fetched.commit, "mergeBase": view["mergeBase"],
                   "checks": list(chosen)}
        notes += unmatched_expectations(expected, rows)
        return validation_answer(
            ex, request, rows, subject, notes,
            changedFiles=len(paths), changeKinds=kinds, changedPropositions=len(changed),
            deletedPropositions=sorted(pid for pid, rec in view["records"].items() if rec is None),
            truncated=max(0, len(changed) - limit) if record_checks else 0, results=results,
            historyOk=not any(d["severity"] == "ERROR" for d in history) if "history" in chosen else None)


def op_validate_history(ex, request, given):
    """Review-history rules: on a branch (guard rules a to e), or for inline corrections against main's records."""
    from . import validation
    if "propositions" in given:
        p = params(given, required={"propositions": obj})
        candidates, _ = records_to_validate(ex, p)
        snap = ex.snapshot(False)
        rows = [validation.record_history(snap["raw"].get(prop["id"]), prop, snap["results"], current)
                for prop, current in candidates]
        subject = {"kind": "inline", "checks": ["history"], "inputSha256": validation.sha256(given["propositions"])}
        return validation_answer(ex, request, rows, subject)
    p = branch_params(given, {})
    with FetchedRef(ex, request, p) as fetched:
        try:
            history, count = validation.history_diagnostics(ex.root, ex.main_ref, fetched.commit)
        except guard.GuardError as error:
            raise Refusal("INVALID", "HISTORY_NOT_CHECKED", str(error)) from None
        base = ex.git("merge-base", ex.main_ref, fetched.commit)
        subject = {"kind": "branch", "ref": fetched.source, "commit": fetched.commit, "mergeBase": base,
                   "checks": ["history"]}
        return validation_answer(ex, request, [], subject, history, changedFiles=count,
                                 historyOk=not any(d["severity"] == "ERROR" for d in history))


# ---- operations: submission ---------------------------------------------------------------------------------------

REVIEW_HOLD = datetime.timedelta(hours=24)


def waiting_reviews(ex, digests, known=None, raw=None, exempt=()):
    """Reviews that a correction of the records in `digests` would waste: {id: {"resultFiles", "reviewers"}}.

    A record waits while an accepted PASS of its current digest is not on main yet, while such a PASS of a record that
    depends on it is not on main yet (only with `raw`, main's records), or while a reviewer holds a live claim on it.
    It never waits once a review of that digest objects: the digest cannot be accepted, so a correction is due. An
    accepted review holds a record for at most 24 hours, so a review that is never published cannot block corrections.
    """
    staged, now = ex.staged_results(), ex.now()
    known = known if known is not None else [r for _, r in staged]
    objected = {i["propositionId"] for r in known if r["phase"] in REVIEW_PHASES for i in r["items"]
                if i["inputSha256"] == digests.get(i["propositionId"]) and protocol.is_objection(i)}
    free = set(exempt) | objected
    held = {}

    def hold(pid, field, value):
        if pid in digests and pid not in free:
            row = held.setdefault(pid, {"resultFiles": [], "reviewers": []})
            if value not in row[field]:
                row[field].append(value)

    for name, result in staged:
        if (result["phase"] not in REVIEW_PHASES or now - claims._parse(result["completedAt"]) > REVIEW_HOLD
                or (ex.root / queue.RESULTS / name).exists()):
            continue
        for item in result["items"]:
            pid = item["propositionId"]
            if protocol.is_objection(item):
                continue
            if item["inputSha256"] == digests.get(pid):
                hold(pid, "resultFiles", name)
            record = (raw or {}).get(pid)
            bound = {t: d for t, d in item.get("dependencyDigests", {}).items() if d == digests.get(t)}
            if record and bound and ex.digest_fn(record) == item["inputSha256"]:
                for edge in record.get("relationships", []):
                    if edge["type"] in protocol.DEPENDENCY_TYPES and edge["target"] in bound:
                        hold(edge["target"], "resultFiles", name)
    for claim in ex.ledger_factory().load()["claims"]:
        if (claim["role"] == "REVIEWER" and claim["state"] in claims.ACTIVE
                and claims._parse(claim["expiresAt"]) > now):
            for member in claim["members"]:
                if results_mod.member_digest(member) == digests.get(member["id"]):
                    hold(member["id"], "reviewers", claim["session"])
    return held


def op_submit_result(ex, request, given):
    """Validate and stage one review or improvement result (and, for an improvement, the corrected propositions).
    Staging does not change main; publish.prepare turns staged submissions into a pull-request branch."""
    p = params(given, required={"fence": FENCE, "result": obj},
               optional={"propositions": obj, "assessments": assessment_list})
    result = p["result"]
    try:
        protocol.validate_result(result)
    except protocol.ProtocolError as error:
        raise Refusal("INVALID", "RESULT_INVALID", str(error)) from None
    if results_mod._future(result, ex.now()):
        raise Refusal("INVALID", "RESULT_INVALID", "startedAt or completedAt lies in the future; record real times")
    if result["actor"]["sessionId"] != request["sessionId"]:
        raise Refusal("INVALID", "SESSION_MISMATCH", "actor.sessionId must be the requesting session")
    phase = result["phase"]
    role = "IMPROVER" if phase == "IMPROVEMENT" else "REVIEWER"
    claim = ex.require_live_claim(request, result["packageId"], p["fence"], role)
    if claim.get("exclusiveTemporal"):
        raise invalid("temporal claims submit only temporal attestations, never semantic review results")
    if claim.get("reconciliationTargetDigests"):
        raise invalid("reconciliation claims submit only reconciliation records, never semantic review results")
    adversarial = claim.get("adversarialBinding")
    if bool(adversarial) != (result.get("reviewPurpose") == "ADVERSARIAL"):
        raise invalid("adversarial result purpose must match the live claim")
    if adversarial:
        from . import quality
        verify_adversarial_binding(ex, ex.snapshot(False), adversarial)
        if (result["policyVersion"] != adversarial["policyVersion"]
                or result["actor"]["family"] not in adversarial["eligibleFamilies"]):
            raise invalid("adversarial result reviewer family or policy does not match the assignment")
        for item in result["items"]:
            attestation = item.get("attestation", {})
            if "blind" not in attestation or (adversarial["requiresBlind"] and not attestation["blind"]):
                raise invalid("adversarial result requires explicit blindness attestation under the assigned policy")
        try:
            quality.require_adversarial_sidecars(result, p.get("assessments") or [])
        except ValueError as error:
            raise invalid(str(error)) from None
    members = {m["id"]: m["digest"] for m in claim["members"]}
    if sorted(result["assigned"]) != sorted(members):
        raise Refusal("INVALID", "ASSIGNMENT_MISMATCH", "assigned must list exactly the claimed package's members")
    name = results_mod.RESULT_NAME.format(package=result["packageId"], phase=phase, session=request["sessionId"])
    data = pretty(result)
    staged_results = ex.staged_results()
    for staged_name, staged in staged_results:
        if staged_name == name:
            if pretty(staged) == data:
                raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{name} is already staged with the same content",
                              {"resultFile": name, "duplicateOfIdenticalContent": True})
            raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{name} is already staged with other content; results "
                                                              "are append-only")
    if (ex.root / queue.RESULTS / name).exists():
        raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{name} is already in main; results are append-only")
    snap = ex.snapshot(False)
    current = {i: r["digest"] for i, r in snap["records"].items()}
    stale = sorted({i["propositionId"] for i in result["items"]
                    if i["inputSha256"] != members.get(i["propositionId"])
                    or i["inputSha256"] != current.get(i["propositionId"])}
                   | {b["propositionId"] for b in result["blocked"]
                      if "inputSha256" in b and b["inputSha256"] != current.get(b["propositionId"])})
    if stale:
        raise Refusal("STALE", "DIGEST_CHANGED", f"{len(stale)} record(s) were read at a digest that is not current",
                      {"stale": stale})
    # The formal decision is not part of the semantic digest. A legacy or
    # previously valid ordinary claim cannot edit a record now formally rejected.
    # Preserve the claim/history; the holder can release it or report blocked work.
    if phase == "IMPROVEMENT" and not claim.get("findingTargets"):
        rejected = ex.active_rejected_members(i["propositionId"] for i in result["items"])
        if rejected:
            raise Refusal("CONFLICT", "REMEDIATION_CLAIM_REQUIRED",
                          "active rejected records require a finding-bound remediation claim",
                          {"propositionIds": rejected})
    if result["protocolVersion"] != "1.0.0" or result.get("sourceSnapshot"):
        from . import quality
        passages = (ex.assessment_context(snap)[3] if p.get("assessments")
                    else quality.index_passages(ex.root) if phase in REVIEW_PHASES and
                    result["protocolVersion"] != "1.0.0" else {})
        blockers = quality.declared_result_blockers(result, snap["raw"], current, snap["sources"], passages)
        if blockers:
            raise Refusal("STALE", "RESULT_EVIDENCE_BINDING_INVALID", "asserted result bindings are not current",
                          {"blockers": blockers})
    files = {}
    known = results_mod.plain(snap["results"]) + [r for _, r in staged_results]
    if phase in REVIEW_PHASES:
        exposed = sorted(i["propositionId"] for i in result["items"]
                         if i.get("attestation", {}).get("blind")
                         and review_preparation.exposed_review(snap["raw"].get(i["propositionId"], {})))
        if exposed:
            raise Refusal("INVALID", "BLINDNESS_EXPOSURE",
                          "digest-bearing text contains known prior review commentary; attest non-blind or block",
                          {"propositionIds": exposed})
        if p.get("propositions"):
            raise invalid("a review submits findings only; corrections are an IMPROVEMENT under an IMPROVER claim")
        # Rebuild from the complete current main + staged result population for each submission.
        # A cached main-only index would miss a newly staged improvement and weaken independence.
        writers_index = protocol.writer_index(known)
        own = [i["propositionId"] for i in result["items"]
               if request["sessionId"] in protocol.indexed_writers(writers_index, i["propositionId"], i["inputSha256"])]
        if own:
            raise Refusal("CONFLICT", "SELF_REVIEW", "a reviewer may not review a digest it wrote: "
                                                     + ", ".join(sorted(own)))
        for qa_id, a in check_assessments(ex, snap, result, name, writers_index, p.get("assessments") or []):
            files[f"/submissions/{request['requestId']}/assessments/{qa_id}.json"] = pretty(a)
    elif p.get("assessments"):
        raise invalid("assessments describe a review; an IMPROVEMENT result carries none")
    if phase not in REVIEW_PHASES:
        try:
            improvement.validate_claim_mapping(result, claim)
        except ValueError as error:
            raise Refusal("INVALID", "FINDING_MAPPING_INVALID", str(error)) from None
        corrections = p.get("propositions") or {}
        outputs = {i["propositionId"]: i["outputSha256"] for i in result["items"]}
        changed = {i["propositionId"] for i in result["items"] if i["outputSha256"] != i["inputSha256"]}
        created = {s for i in result["items"] for s in i.get("successorIds", []) if s not in snap["raw"]}
        # The digest leaves lifecycle out, so a replaced parent can change without changing its digest.
        replaced = {i["propositionId"] for i in result["items"] if created & set(i.get("successorIds", []))}
        serious = {i["propositionId"] for i in result["items"]
                   if any(f["severity"] in protocol.BLOCKING for f in i["findings"])}
        held = waiting_reviews(ex, {pid: current[pid] for pid in changed | replaced}, known, snap["raw"], serious)
        if held:
            raise Refusal("CONFLICT", "REVIEW_WAITING",
                          f"{len(held)} record(s) have a passing review that is not on main yet, or a reviewer at work; "
                          "changing them now would waste it. Correct them after that review is on main, or list them as "
                          "blocked and submit the others. A CRITICAL or MAJOR finding is never held",
                          {"held": held})
        if set(corrections) != changed | created | replaced:
            raise invalid("propositions must hold exactly the records whose outputSha256 differs from inputSha256, "
                          "the successorIds that are not in main and the records they replace")
        for pid, prop in sorted(corrections.items()):
            if not isinstance(prop, dict) or prop.get("id") != pid:
                raise invalid(f"propositions[{pid}] must be the corrected record with that id")
            if pid in created and (prop.get("review") is not None or "secondOpinions" in prop):
                raise invalid(f"propositions[{pid}] is a new successor; it cannot carry a review or second opinions")
        # A parent and its successors point at each other, so the graph must hold all of them at once.
        graph_problems = submitted_graph_problems(snap["raw"], corrections)
        for pid, prop in sorted(corrections.items()):
            digest, problems = check_proposition(ex, prop, snap["raw"], current_graph_problems=graph_problems)
            if pid in outputs and digest != outputs[pid]:
                raise Refusal("INVALID", "OUTPUT_DIGEST_MISMATCH", f"{pid}: the submitted record has digest {digest}, "
                                                                   f"not outputSha256 {outputs[pid]}")
            if problems:
                raise Refusal("FAILED", "PROPOSITION_INVALID", f"{pid}: " + "; ".join(problems)[:1500],
                              {"id": pid, "problems": problems})
            files[f"/submissions/{request['requestId']}/propositions/{pid}.json"] = pretty(prop)
        overreach = {i["propositionId"]: problems for i in result["items"] if i["propositionId"] in changed
                     for problems in [start_date_scope_problems(i, snap["raw"].get(i["propositionId"]),
                                                                 corrections[i["propositionId"]])] if problems}
        if overreach:
            raise Refusal("INVALID", "CHANGE_OUTSIDE_FINDINGS",
                          "a correction whose findings all target /legalValidity may change only the start date, "
                          "its quotations, limitations and review metadata; rebuild the record from the current "
                          "main version",
                          {"records": overreach})
    # Long evidence validation must not turn a once-live fence into a valid late submission.
    ex.require_live_claim(request, result["packageId"], p["fence"], role)
    files[f"/submissions/{request['requestId']}/result.json"] = data  # staged in the response's write-once commit
    files[f"/staged-names/{name}"] = request["requestId"].encode()  # a concurrent duplicate collides here
    bulk_candidate = phase in REVIEW_PHASES and not result["blocked"] and len(result["items"]) == len(result["assigned"])
    return {"resultFile": name, "phase": phase, "packageId": result["packageId"],
            "fence": p["fence"], "reviewerSession": request["sessionId"] if role == "REVIEWER" else None,
            "corrections": sorted(p.get("propositions") or {}),
            "assessments": sorted(pathlib.PurePosixPath(f).stem for f in files if "/assessments/" in f),
            "staged": sorted(f[1:] for f in files),
            "publicationMode": "BULK_CANDIDATE" if bulk_candidate else "EXPLICIT",
            "next": ("Complete the claim; leave the accepted result staged for scheduled bulk publication "
                     "unless bulk is disabled or an urgent explicit publication is needed." if bulk_candidate else
                     "publish.prepare with submissionRequestIds to open a pull request branch")}, files


# Fields a start-date correction may touch: the date, its quotations, review metadata and the
# limitations that explain it (improvers record what was checked there).
START_DATE_FIELDS = frozenset({"legalValidity", "evidence", "review", "schemaVersion", "limitations"})


def _evidence_refs(value):
    """Evidence IDs named by evidenceIds lists anywhere in value."""
    if isinstance(value, dict):
        found = set(value.get("evidenceIds") or []) if isinstance(value.get("evidenceIds"), list) else set()
        for child in value.values():
            found |= _evidence_refs(child)
        return found
    if isinstance(value, list):
        return set().union(*map(_evidence_refs, value)) if value else set()
    return set()


def start_date_scope_problems(item, before, after):
    """A correction that names only /legalValidity findings must leave the rest of the record as main has it.

    Guards against a lost update: a correction built from an older copy of the record carries the current
    input digest yet silently restores fields that a later correction changed. Quotations that the rest of
    the record cites must stay byte-for-byte; quotations only the old start date cited may go."""
    paths = [f.get("path") or "" for f in item.get("findings", [])]
    if not isinstance(before, dict) or not paths or not all(
            p == "/legalValidity" or p.startswith("/legalValidity/") for p in paths):
        return []
    problems = [f"/{key} changed" for key in sorted(set(before) | set(after))
                if key not in START_DATE_FIELDS and before.get(key) != after.get(key)]
    cited = _evidence_refs({k: v for k, v in before.items() if k not in {"legalValidity", "evidence"}})
    old = {e.get("id"): e for e in before.get("evidence") or [] if isinstance(e, dict)}
    new = {e.get("id"): e for e in after.get("evidence") or [] if isinstance(e, dict)}
    problems += [f"/evidence {ident} changed or removed" for ident in sorted(cited & set(old))
                 if new.get(ident) != old[ident]]
    return problems


def assessment_list(value, name):
    if not isinstance(value, list) or not 1 <= len(value) <= 50 or not all(isinstance(a, dict) for a in value):
        raise invalid(f"{name} must list 1 to 50 LR7 assessment objects")
    return value


def check_assessments(ex, snap, result, name, writers_index, assessments):
    """LR7 quality assessments of the submitted review (quality-assessment.schema.json). Each must name this result
    (resultReference, resultSha256), its reviewer session and a reviewed digest, and be fresh against main: the
    same checks the projection applies. A refusal for a stale binding carries the expected digests."""
    if not assessments:
        return []
    from . import quality
    schema, domains, policies, passages, main_results, digests, incoming = ex.assessment_context(snap)
    reference = f"{queue.RESULTS}/{name}"
    # Overlay only this result without mutating the shared pinned main context.
    indexed = {**main_results, reference: result}
    registry = snap["sources"]
    raw = snap["raw"]
    out, seen = [], set()
    stages_by_pid = {}
    for n, a in enumerate(assessments):
        where = f"assessments[{n}]"
        try:
            if a.get("resultReference") != reference:
                raise ValueError(f"resultReference must be {reference}")
            pid = a.get("propositionId")
            digest = a.get("propositionDigest")
            writers = (protocol.indexed_writers(writers_index, pid, digest)
                       if pid in raw and isinstance(digest, str) else set())
            blockers = []
            stale = quality.validate_assessment(a, schema, domains, raw, digests, registry, indexed, policies,
                                                passages, writers=writers, incoming=incoming, blocker_details=blockers)
            stage = a.get("lifecycleStage")
            if stage is not None:
                if stages_by_pid.setdefault(pid, stage) != stage:
                    raise ValueError("conflicting lifecycle stages for the same proposition and result")
        except (ValueError, KeyError, TypeError, protocol.ProtocolError) as error:
            raise Refusal("INVALID", "ASSESSMENT_INVALID", f"{where}: {error}"[:1500]) from None
        if stale:
            item = next(i for i in result["items"] if i["propositionId"] == pid)
            expected = quality.dependencies(raw, digests, pid, [x for x in [
                a["dimensions"].get("uniqueness", {}).get("canonicalId")] if x] + list(item.get("dependencyDigests", {})),
                                            incoming=incoming)
            refs = {e for d in list(a["dimensions"].values()) + list(a["productRelevance"].values())
                    for e in d["evidenceRefs"] if e.startswith("p-")}
            sources = (quality.source_binding(raw, registry, {pid, *expected}, result, refs, passages)
                       if refs <= passages.keys() else None)
            raise Refusal("STALE", "ASSESSMENT_NOT_FRESH", f"{where}: {', '.join(stale)}",
                          {"propositionId": pid, "reasons": stale, "expectedDependencyDigests": expected,
                           "expectedSourceDigests": sources, "blockers": blockers})
        qa_id = quality.assessment_id(a)
        if qa_id in seen or (ex.root / quality.ASSESSMENTS / f"{qa_id}.json").exists():
            raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{where}: {qa_id} is already submitted")
        seen.add(qa_id)
        out.append((qa_id, a))
    return out


TEMPORAL_ASSESSMENT_IDS = id_list(re.compile(r"qa-[a-f0-9]{64}\Z"), "quality assessment IDs", high=10)
TEMPORAL_ID = re.compile(r"ta-[a-f0-9]{64}\Z")


def temporal_context(root, snap, attestations=()):
    from . import policy, quality
    registry = queue.read_sources(root)
    snapshots = {}
    for att in attestations:
        epochs = att.get("epochs")
        if isinstance(epochs, dict):
            for group in epochs.values():
                if isinstance(group, list):
                    for epoch in group:
                        if isinstance(epoch, dict) and isinstance(epoch.get("evidence"), list):
                            for binding in epoch["evidence"]:
                                if isinstance(binding, dict) and isinstance(binding.get("passageId"), str):
                                    snapshots[binding["passageId"]] = None
    passages = quality.index_passages(root, snapshots)
    schema, domains = quality.load_contract(root)
    indexed = {f"{queue.RESULTS}/{name}": result for name, result in snap["results"]}
    policies = policy.load(root / quality.REVIEW / "policy")
    digests = {pid: rec["digest"] for pid, rec in snap["records"].items()}
    return schema, domains, indexed, registry, snapshots, policies, digests, passages


def temporal_original(root, snap, ident, context):
    from . import quality
    schema, domains, indexed, registry, _, policies, digests, passages = context
    try:
        path = root / quality.ASSESSMENTS / f"{ident}.json"
        a = json.loads(path.read_bytes())
        quality.require(ident == quality.assessment_id(a), "assessment identity mismatch")
        stale = quality.validate_assessment(a, schema, domains, snap["raw"], digests, registry, indexed,
                                            policies, passages)
    except FileNotFoundError:
        raise Refusal("NOT_FOUND", "ASSESSMENT_NOT_FOUND", ident) from None
    except (ValueError, KeyError, TypeError, protocol.ProtocolError) as error:
        raise Refusal("INVALID", "ASSESSMENT_INVALID", str(error)[:1500]) from None
    if stale:
        raise Refusal("STALE", "ASSESSMENT_NOT_FRESH", ", ".join(stale), {"assessmentId": ident, "reasons": stale})
    return a


def op_temporal_define(ex, request, given, *, prepare_evidence=True):
    """Pin explicit immutable historical assessments, at most one per proposition and ten per package."""
    p = params(given, required={"assessmentIds": TEMPORAL_ASSESSMENT_IDS},
               optional={"sourceLeadLimit": integer(1, 10)})
    snap = ex.snapshot(False)
    ctx = temporal_context(ex.root, snap)
    selected = [temporal_original(ex.root, snap, ident, ctx) for ident in sorted(p["assessmentIds"])]
    members = sorted(({"id": a["propositionId"], "digest": a["propositionDigest"]} for a in selected),
                     key=lambda m: m["id"])
    if len({m["id"] for m in members}) != len(members):
        raise invalid("select at most one historical assessment per proposition")
    as_of = ex.now().date().isoformat()
    if any(a["asOf"] >= as_of for a in selected):
        raise invalid("select historical assessments from before the requested verification date")
    if any(a["reviewerSession"] == request["sessionId"] for a in selected):
        raise Refusal("CONFLICT", "SELF_REVIEW", "temporal reviewer must be distinct from original reviewer")
    scope = "temporal:" + queue.sha({"assessmentIds": sorted(p["assessmentIds"]), "asOf": as_of})
    version = protocol.CURRENT_PROTOCOL_VERSION
    package = {"scope": scope, "packageId": pilot.package_id(scope, [(m["id"], m["digest"]) for m in members], version),
               "protocolVersion": version, "members": members, "size": len(members),
               "baseCommit": snap["baseCommit"], "assessmentIds": sorted(p["assessmentIds"]), "asOf": as_of}
    result = {"package": package}
    artifacts = {"package.json": dumps(package)}
    if prepare_evidence:
        manifest = temporal_attestation.prepare_review(ex.root, snap, package, selected, ctx)
        artifacts["temporal-review.json"] = dumps(manifest)
        result["temporalReview"] = {"artifact": "temporal-review.json",
                                    "manifestSha256": manifest["manifestSha256"],
                                    "assessmentCount": len(manifest["assessments"]),
                                    "preparationBlockerCount": sum(len(a["preparationBlockers"])
                                                                   for a in manifest["assessments"]),
                                    "semanticApproval": False}
        if "sourceLeadLimit" in p:
            leads = temporal_attestation.prepare_source_leads(ex.root, manifest, p["sourceLeadLimit"])
            artifacts["temporal-source-leads.json"] = dumps(leads)
            result["temporalSourceLeads"] = {
                "artifact": "temporal-source-leads.json",
                "leadSha256": leads["leadSha256"],
                "scannedSourceCount": len(leads["scannedSourceIds"]),
                "skippedSourceCount": len(leads["skippedSources"]),
                "semanticApproval": False,
            }
    return result, artifacts


def temporal_list(value, name):
    if not isinstance(value, list) or not 1 <= len(value) <= 10 or not all(isinstance(a, dict) for a in value):
        raise invalid(f"{name} must list 1 to 10 temporal attestation objects")
    return value


def check_temporal_payloads(root, snap, attestations, now):
    """Revalidate original semantic freshness and evidence against the exact checked-out snapshot."""
    from . import quality
    ctx = temporal_context(root, snap, attestations)
    _, _, indexed, registry, snapshots, policies, digests, _ = ctx
    schema = json.loads((root / quality.REVIEW / "temporal-attestation.schema.json").read_bytes())
    for att in attestations:
        try:
            quality.validate_schema(att, schema)
            a = temporal_original(root, snap, att["assessmentId"], ctx)
            if quality.day(att["verifiedOn"]) > now.date():
                raise ValueError("verification date lies in the future")
            if protocol._instant(indexed[att["verificationResultReference"]]["completedAt"]) > now:
                raise ValueError("linked review completion lies in the future")
            reasons = temporal_attestation.validate(att, schema, a, indexed, registry, snapshots, policies,
                                                    digests, now.date().isoformat())
        except (ValueError, KeyError, TypeError, protocol.ProtocolError) as error:
            raise Refusal("INVALID", "TEMPORAL_ATTESTATION_INVALID", str(error)[:1500]) from None
        stale = set(reasons) & {"PROPOSITION_DIGEST_CHANGED", "DEPENDENCY_DIGEST_CHANGED_OR_MISSING",
                                "POLICY_CHANGED", "SOURCE_DIGEST_CHANGED_OR_MISSING", "TEMPORAL_EVIDENCE_UNVERIFIED"}
        if stale:
            raise Refusal("STALE", "TEMPORAL_BINDING_CHANGED", ", ".join(sorted(stale)),
                          {"assessmentId": att["assessmentId"], "reasons": sorted(stale)})


def op_submit_temporal(ex, request, given):
    """Stage exact reviewer-authored temporal payloads; do not create or alter semantic review results."""
    p = params(given, required={"packageId": PACKAGE, "fence": FENCE, "attestations": temporal_list})
    claim = ex.require_live_claim(request, p["packageId"], p["fence"], "REVIEWER")
    if not claim.get("exclusiveTemporal"):
        raise invalid("submit.temporal requires an exclusive temporal verification claim")
    attestations = p["attestations"]
    if sorted(a.get("assessmentId", "") for a in attestations) != claim["temporalAssessmentIds"]:
        raise invalid("attestations must account for exactly the claimed assessments")
    members = {m["id"]: m["digest"] for m in claim["members"]}
    if ({a.get("propositionId"): a.get("propositionDigest") for a in attestations} != members
            or any(a.get("reviewerSession") != request["sessionId"] for a in attestations)):
        raise invalid("attestation digests and reviewer must match the exclusive claim")
    snap = ex.snapshot(False)
    for att in attestations:
        try:
            temporal_attestation.require_fenced_bindings(att)
        except ValueError as error:
            raise invalid(str(error)) from None
    check_temporal_payloads(ex.root, snap, attestations, ex.now())
    files, ids = {}, []
    for att in attestations:
        ident = temporal_attestation.attestation_id(att)
        if (ex.root / temporal_attestation.DIRECTORY / f"{ident}.json").exists() or ex.store.exists(f"staged-temporal/{ident}"):
            raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{ident} is already staged or published")
        ids.append(ident)
        files[f"/submissions/{request['requestId']}/temporal/{ident}.json"] = pretty(att)
        files[f"/staged-temporal/{ident}"] = request["requestId"].encode()
    # Check the fence again after evidence validation, inside the existing serialized writer lane.
    ex.require_live_claim(request, p["packageId"], p["fence"], "REVIEWER")
    return {"packageId": p["packageId"], "fence": p["fence"], "reviewerSession": request["sessionId"],
            "attestations": sorted(ids), "next": "publish.prepare with submissionRequestIds"}, files


def accepted_temporal(ex, rid, ident):
    """Verify the exact write-once accepted submission, including the response's byte digest."""
    if not TEMPORAL_ID.fullmatch(ident):
        raise invalid("bad temporal attestation identifier")
    response = ex.stored_response(rid)
    path = f"submissions/{rid}/temporal/{ident}.json"
    blob = ex.store.read(path)
    marker = ex.store.read(f"staged-temporal/{ident}")
    if (response is None or response.get("operation") != "submit.temporal" or response.get("status") != "OK"
            or ident not in response["result"]["attestations"] or marker != rid.encode() or blob is None
            or not any(f["path"] == path and f["sha256"] == sha256(blob) for f in response["files"])):
        raise Refusal("CONFLICT", "TEMPORAL_SUBMISSION_NOT_BOUND", f"{ident} has no matching accepted submission")
    att = json.loads(blob)
    if (type(response["result"].get("fence")) is not int or response["result"]["fence"] < 1
            or temporal_attestation.attestation_id(att) != ident
            or att["reviewerSession"] != response["result"]["reviewerSession"]
            or response["sessionId"] != att["reviewerSession"]):
        raise Refusal("CONFLICT", "TEMPORAL_SUBMISSION_NOT_BOUND", f"{ident} content or reviewer mismatch")
    return blob


def check_temporal_publication(ex, wt, paths, publication_id, submission_ids=None):
    """Verify the complete accepted payload set, including files already present in main.

    Recovery receives the original request's explicit submission IDs; normal sync
    reads the immutable publication response. Older responses fall back to markers.
    """
    recovering = submission_ids is not None
    if submission_ids is None:
        response = ex.stored_response(publication_id)
        if response and response.get("operation") == "publish.prepare" and response.get("status") == "OK":
            submission_ids = response["result"].get("submissionRequestIds")
            if submission_ids is None and not paths and "changedFiles" in response["result"] and not any(
                    p.startswith(temporal_attestation.DIRECTORY + "/") for p in response["result"]["changedFiles"]):
                return
        if submission_ids is None:
            submission_ids = [path.rsplit("/", 1)[-1] for path in ex.store.list("publications")
                              if ex.store.read(path) == publication_id.encode()]
    expected = {}
    for rid in submission_ids:
        response = ex.stored_response(rid)
        if not response or response.get("status") != "OK" or response.get("operation") not in (
                "submit.result", "submit.temporal", "submit.reconciliation", "submit.repair"):
            raise Refusal("CONFLICT", "TEMPORAL_SUBMISSION_NOT_BOUND", rid)
        if response["operation"] != "submit.temporal":
            continue
        if not recovering and ex.store.read(f"publications/{rid}") != publication_id.encode():
            raise Refusal("CONFLICT", "TEMPORAL_SUBMISSION_NOT_BOUND", rid)
        for ident in response["result"]["attestations"]:
            rel = f"{temporal_attestation.DIRECTORY}/{ident}.json"
            if rel in expected:
                raise Refusal("CONFLICT", "TEMPORAL_SUBMISSION_NOT_BOUND", f"duplicate {rel}")
            expected[rel] = accepted_temporal(ex, rid, ident)
    if set(paths) - expected.keys():
        raise Refusal("CONFLICT", "TEMPORAL_SUBMISSION_NOT_BOUND", "unexpected temporal publication paths")
    pending = []
    for rel, blob in sorted(expected.items()):
        path = wt / rel
        if path.is_symlink() or not path.is_file() or json.loads(path.read_bytes()) != json.loads(blob):
            raise Refusal("CONFLICT", "TEMPORAL_SUBMISSION_NOT_BOUND", f"{rel} missing or differs from accepted payload")
        # Already merged immutable history needs no freshness recheck on an
        # otherwise idempotent sync; pending changes still must be revalidated.
        if rel in paths:
            pending.append(json.loads(blob))
    if pending:
        check_temporal_payloads(wt, queue.snapshot(wt), pending, ex.now())


def op_reconciliation_define(ex, request, given):
    try:
        p = params(given, required={"targets": history_reconciliation.selectors})
        snap = ex.snapshot(False)
        targets = history_reconciliation.targets(ex.root, snap, p["targets"], request["sessionId"])
    except (ValueError, KeyError, TypeError, OSError) as error:
        raise invalid(str(error)) from None
    bindings = {t["propositionId"]: queue.sha(t) for t in targets}
    members = [{"id": t["propositionId"], "digest": t["propositionDigest"]} for t in targets]
    scope = "reconciliation:" + queue.sha(bindings)
    version = protocol.CURRENT_PROTOCOL_VERSION
    package = {"scope": scope, "packageId": pilot.package_id(scope, [(m["id"], m["digest"]) for m in members], version),
               "protocolVersion": version, "members": members, "size": len(members), "baseCommit": snap["baseCommit"],
               "selectors": p["targets"], "reconciliationTargetDigests": bindings}
    manifest = {"purpose": "INDEPENDENT_RECONCILIATION_REQUIRED", "semanticApproval": False,
                "packageId": package["packageId"], "targets": targets}
    return {"package": package, "manifestSha256": queue.sha(manifest)}, {
        "package.json": dumps(package), "reconciliation-review.json": dumps(manifest)}


def op_reconciliation_evidence(ex, request, given):
    p = params(given, required={"passages": reconciliation_list})
    selected = p["passages"]
    if (any(set(e) != {"passageId", "provision"} or not isinstance(e["passageId"], str)
            or not protocol.PASSAGE.fullmatch(e["passageId"])
            or not history_reconciliation.nonblank(e["provision"]) for e in selected)
            or len({e["passageId"] for e in selected}) != len(selected)):
        raise invalid("select distinct passage IDs and explicit provision names")
    try:
        bindings = history_reconciliation.evidence_bindings(ex.root, selected)
    except (ValueError, KeyError, TypeError, OSError) as error:
        raise Refusal("INVALID", "RECONCILIATION_EVIDENCE_INVALID", str(error)[:1500]) from None
    result = {"evidence": [bindings[e["passageId"]] for e in selected], "semanticApproval": False}
    return result, {"reconciliation-evidence.json": dumps(result)}


def reconciliation_list(value, name):
    if not isinstance(value, list) or not 1 <= len(value) <= 10 or not all(isinstance(r, dict) for r in value):
        raise invalid(f"{name} must list 1 to 10 reconciliation records")
    return value


def check_reconciliation_records(root, snap, records, now):
    try:
        history_reconciliation.validate_records(root, snap, records, now.date().isoformat())
    except (ValueError, KeyError, TypeError, OSError) as error:
        raise Refusal("INVALID", "RECONCILIATION_BINDING_INVALID", str(error)[:1500]) from None


def op_submit_reconciliation(ex, request, given):
    p = params(given, required={"packageId": PACKAGE, "fence": FENCE, "records": reconciliation_list})
    claim = ex.require_live_claim(request, p["packageId"], p["fence"], "REVIEWER")
    if not claim.get("reconciliationTargetDigests"):
        raise invalid("submit.reconciliation requires an exclusive reconciliation claim")
    records = p["records"]
    lease_marker = f"reconciliation-claims/{p['packageId']}/{p['fence']}"
    if ex.store.exists(lease_marker):
        raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", "this reconciliation fence already has an accepted submission")
    try:
        for record in records:
            history_reconciliation.validate_shape(record)
        bindings = {r["target"]["propositionId"]: queue.sha(r["target"]) for r in records}
        if len(bindings) != len(records) or bindings != claim["reconciliationTargetDigests"]:
            raise ValueError("records must account for exactly the claimed target digests")
        if any(r["reviewerSession"] != request["sessionId"] or r["packageId"] != p["packageId"]
               or r["fence"] != p["fence"] or r["reviewerFamily"] != request.get("actor", {}).get("family")
               for r in records):
            raise ValueError("reviewer, family, package and fence must match the request")
    except (ValueError, KeyError, TypeError) as error:
        raise invalid(str(error)) from None
    check_reconciliation_records(ex.root, ex.snapshot(False), records, ex.now())
    files, ids = {}, []
    for record in records:
        ident = history_reconciliation.record_id(record)
        if ((ex.root / history_reconciliation.DIRECTORY / f"{ident}.json").exists()
                or ex.store.exists(f"staged-reconciliation/{ident}")):
            raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{ident} is already staged or published")
        ids.append(ident)
        files[f"/submissions/{request['requestId']}/reconciliation/{ident}.json"] = pretty(record)
        files[f"/staged-reconciliation/{ident}"] = request["requestId"].encode()
    ex.require_live_claim(request, p["packageId"], p["fence"], "REVIEWER")
    files[f"/{lease_marker}"] = request["requestId"].encode()
    return {"packageId": p["packageId"], "fence": p["fence"], "reviewerSession": request["sessionId"],
            "reconciliations": sorted(ids), "next": "publish.prepare with submissionRequestIds"}, files


def accepted_reconciliation(ex, rid, ident):
    if not history_reconciliation.ID.fullmatch(ident):
        raise invalid("bad reconciliation identifier")
    response = ex.stored_response(rid)
    path = f"submissions/{rid}/reconciliation/{ident}.json"
    blob = ex.store.read(path)
    marker = ex.store.read(f"staged-reconciliation/{ident}")
    if (response is None or response.get("operation") != "submit.reconciliation" or response.get("status") != "OK"
            or ident not in response["result"]["reconciliations"] or marker != rid.encode() or blob is None
            or not any(f["path"] == path and f["sha256"] == sha256(blob) for f in response["files"])):
        raise Refusal("CONFLICT", "RECONCILIATION_SUBMISSION_NOT_BOUND", ident)
    record = json.loads(blob)
    result = response["result"]
    if (history_reconciliation.record_id(record) != ident
            or record["reviewerSession"] != result["reviewerSession"] or response["sessionId"] != record["reviewerSession"]
            or record["packageId"] != result["packageId"] or record["fence"] != result["fence"]
            or ex.store.read(f"reconciliation-claims/{record['packageId']}/{record['fence']}") != rid.encode()):
        raise Refusal("CONFLICT", "RECONCILIATION_SUBMISSION_NOT_BOUND", ident)
    return blob


def check_reconciliation_publication(ex, wt, paths, publication_id, submission_ids=None):
    recovering = submission_ids is not None
    if submission_ids is None:
        response = ex.stored_response(publication_id)
        if response and response.get("operation") == "publish.prepare" and response.get("status") == "OK":
            submission_ids = response["result"].get("submissionRequestIds")
            if submission_ids is None and not paths and "changedFiles" in response["result"] and not any(
                    p.startswith(history_reconciliation.DIRECTORY + "/") for p in response["result"]["changedFiles"]):
                return
        if submission_ids is None:
            submission_ids = [p.rsplit("/", 1)[-1] for p in ex.store.list("publications")
                              if ex.store.read(p) == publication_id.encode()]
    expected = {}
    for rid in submission_ids:
        response = ex.stored_response(rid)
        if not response or response.get("status") != "OK" or response.get("operation") not in (
                "submit.result", "submit.temporal", "submit.reconciliation", "submit.repair"):
            raise Refusal("CONFLICT", "RECONCILIATION_SUBMISSION_NOT_BOUND", rid)
        if response["operation"] != "submit.reconciliation":
            continue
        if not recovering and ex.store.read(f"publications/{rid}") != publication_id.encode():
            raise Refusal("CONFLICT", "RECONCILIATION_SUBMISSION_NOT_BOUND", rid)
        for ident in response["result"]["reconciliations"]:
            rel = f"{history_reconciliation.DIRECTORY}/{ident}.json"
            if rel in expected:
                raise Refusal("CONFLICT", "RECONCILIATION_SUBMISSION_NOT_BOUND", f"duplicate {rel}")
            expected[rel] = accepted_reconciliation(ex, rid, ident)
    if set(paths) - expected.keys():
        raise Refusal("CONFLICT", "RECONCILIATION_SUBMISSION_NOT_BOUND", "unexpected reconciliation paths")
    pending = []
    for rel, blob in sorted(expected.items()):
        path = wt / rel
        if path.is_symlink() or not path.is_file() or json.loads(path.read_bytes()) != json.loads(blob):
            raise Refusal("CONFLICT", "RECONCILIATION_SUBMISSION_NOT_BOUND", f"{rel} missing or modified")
        if rel in paths:
            pending.append(json.loads(blob))
    if pending:
        check_reconciliation_records(wt, queue.snapshot(wt), pending, ex.now())


def reconciliation_authenticator(ex):
    return lambda path, record: verified_reconciliation_publication(ex, path, record)


def verified_reconciliation_publication(ex, path, record):
    try:
        ident = path.stem
        rel = path.relative_to(ex.root).as_posix()
        if rel != f"{history_reconciliation.DIRECTORY}/{ident}.json":
            return False
        rid = ex.store.read(f"staged-reconciliation/{ident}").decode()
        if not REQUEST_ID.fullmatch(rid):
            return False
        pubid = ex.store.read(f"publications/{rid}").decode()
        if not REQUEST_ID.fullmatch(pubid):
            return False
        response = ex.stored_response(pubid)
        if not response or response.get("operation") != "publish.prepare" or response.get("status") != "OK":
            return False
        result = response["result"]
        checks = result.get("checks", [])
        return bool(rel in result.get("changedFiles", []) and rid in result.get("submissionRequestIds", [])
                    and checks and all(c.get("exitCode") == 0 for c in checks + result.get("steps", []))
                    and json.loads(accepted_reconciliation(ex, rid, ident)) == record)
    except (Refusal, ValueError, KeyError, TypeError, AttributeError):
        return False


# ---- controlled evidence binding repair (no historical assessment reuse) -------------------------------------------

REPAIR_ASSESSMENT = pattern(re.compile(r"qa-[a-f0-9]{64}\Z"), "quality assessment ID")
REPAIR_REQUEST = pattern(REQUEST_ID, "Factory request ID")


def repair_inputs(ex, ids, *, errors=None):
    from . import evidence_binding_repair as repair
    try:
        return repair.load_inputs_many(ex.root, ids, snap=ex.snapshot(False), errors=errors)
    except (ValueError, KeyError, TypeError, protocol.ProtocolError) as error:
        raise Refusal("INVALID", "REPAIR_INPUT_INVALID", str(error)[:1500]) from None


def op_repair_prepare(ex, request, given):
    """Read-only diagnostic proposals; a candidate is never an approval."""
    from . import evidence_binding_repair as repair
    p = params(given, required={"assessmentIds": TEMPORAL_ASSESSMENT_IDS})
    proposals, rows, errors = {}, [], {}
    loaded = repair_inputs(ex, p["assessmentIds"], errors=errors)
    for ident, diagnostic in sorted(errors.items()):
        rows.append({"assessmentId": ident, "status": "INVALID_ASSESSMENT", **diagnostic})
    for ident, inputs in loaded.items():
        try:
            proposal = repair.prepare(*inputs)
        except (ValueError, KeyError, TypeError, protocol.ProtocolError) as error:
            rows.append({"assessmentId": ident, "status": "INVALID_ASSESSMENT",
                         "code": "ASSESSMENT_INVALID", "message": str(error)[:1500]})
            continue
        proposals[ident] = proposal
        status = ("REASSESSMENT_REQUIRED" if proposal["evidenceBlockers"] else
                  "TECHNICAL_CANDIDATE" if proposal["technicalDefects"] else "NO_REPAIR_NEEDED")
        rows.append({"assessmentId": ident, "propositionId": proposal["propositionId"],
                     "proposalId": repair.proposal_id(proposal), "status": status,
                     "technicalDefects": proposal["technicalDefects"], "evidenceBlockers": proposal["evidenceBlockers"]})
    counts = {status: sum(row["status"] == status for row in rows) for status in (
        "TECHNICAL_CANDIDATE", "REASSESSMENT_REQUIRED", "NO_REPAIR_NEEDED", "INVALID_ASSESSMENT")}
    return ({"baseCommit": ex.head(), "items": sorted(rows, key=lambda row: row["assessmentId"]),
             "requestedAssessments": len(p["assessmentIds"]), "counts": counts, "semanticApproval": False},
            {"repair-proposals.json": dumps(proposals)})


def repair_bound_file(ex, response, path):
    """Read only bytes authenticated by a successful immutable response."""
    raw = ex.store.read(path)
    matches = [f for f in response.get("files", []) if f.get("path") == path]
    if (raw is None or len(matches) != 1 or matches[0].get("sha256") != sha256(raw)
            or matches[0].get("bytes") != len(raw)):
        raise Refusal("CONFLICT", "REPAIR_ARTIFACT_NOT_BOUND", path)
    return raw


def accepted_repair_review(ex, request, rid):
    """Require a modern, fenced review accepted by the executor and published in pinned main."""
    response = ex.stored_response(rid)
    def refuse(message):
        return Refusal("CONFLICT", "REPAIR_REVIEW_NOT_PUBLISHED", message)
    if not response or response.get("requestId") != rid or response.get("operation") != "submit.result" or response.get("status") != "OK":
        raise refuse("no successful review submission")
    meta = response.get("result", {})
    name, fence = meta.get("resultFile"), meta.get("fence")
    if (not isinstance(name, str) or not RESULT_FILE.fullmatch(name)
            or meta.get("phase") not in REVIEW_PHASES or type(fence) is not int or fence < 1
            or response.get("sessionId") != request["sessionId"] or meta.get("reviewerSession") != request["sessionId"]):
        raise refuse("review submission lacks the independent reviewer's explicit accepted fence")
    if ex.store.read(f"staged-names/{name}") != rid.encode():
        raise refuse("missing or mismatched immutable result marker")
    blob = repair_bound_file(ex, response, f"submissions/{rid}/result.json")
    result = json.loads(blob)
    actor = result.get("actor", {})
    if (result.get("phase") != meta["phase"] or result.get("packageId") != meta.get("packageId")
            or actor.get("role") != "REVIEWER" or actor.get("sessionId") != request["sessionId"]
            or result.get("protocolVersion") != protocol.CURRENT_PROTOCOL_VERSION):
        raise refuse("staged result identity or protocol mismatch")
    publication = ex.store.read(f"publications/{rid}")
    pubid = publication.decode() if publication else ""
    if not REQUEST_ID.fullmatch(pubid):
        raise refuse("review is staged but has no accepted publication")
    published = ex.stored_response(pubid)
    if (not published or published.get("requestId") != pubid
            or published.get("operation") != "publish.prepare" or published.get("status") != "OK"):
        raise refuse("missing successful publication response")
    pub = published.get("result", {})
    reference = f"{queue.RESULTS}/{name}"
    checks = pub.get("checks", [])
    if (rid not in pub.get("submissionRequestIds", []) or reference not in pub.get("changedFiles", [])
            or not checks or any(c.get("exitCode") != 0 for c in checks + pub.get("steps", []))):
        raise refuse("publication lacks exact submission, file or successful checks")
    path = ex.root / reference
    if path.is_symlink() or not path.is_file() or json.loads(path.read_bytes()) != result:
        raise refuse("exact published review is not present in the pinned main tree")
    return reference, result, {"submissionRequestId": rid, "publicationRequestId": pubid, "fence": fence,
                               "reviewerSession": request["sessionId"], "verificationCommit": ex.head()}


def op_repair_verify(ex, request, given):
    """Revalidate a stored proposal and publish a receipt in the immutable response store."""
    from . import evidence_binding_repair as repair
    p = params(given, required={"proposalRequestId": REPAIR_REQUEST, "assessmentId": REPAIR_ASSESSMENT,
                               "verificationSubmissionId": REPAIR_REQUEST})
    rid, ident = p["proposalRequestId"], p["assessmentId"]
    response = ex.stored_response(rid)
    if (not response or response.get("requestId") != rid or response.get("operation") != "repair.prepare"
            or response.get("status") != "OK"):
        raise Refusal("NOT_FOUND", "REPAIR_PROPOSAL_NOT_FOUND", rid)
    proposals = json.loads(repair_bound_file(ex, response, response_file(rid, "repair-proposals.json")))
    proposal = proposals.get(ident)
    if not proposal:
        raise Refusal("NOT_FOUND", "REPAIR_PROPOSAL_NOT_FOUND", ident)
    reference, result, binding = accepted_repair_review(ex, request, p["verificationSubmissionId"])
    inputs = repair_inputs(ex, [ident])[ident]
    try:
        # The main-tree result must be the same object indexed by the repair validator.
        repair.require(inputs[1].get(reference) == result, "verification result is not indexed in main")
        item = repair.review_item(result, proposal["propositionId"], proposal["propositionDigest"])
        attestation = item.get("attestation", {})
        repair.require(attestation.get("evidenceRead") is True and attestation.get("contextRead") is True,
                       "repair reviewer must explicitly attest reading evidence and context")
        receipt = repair.verify(proposal, *inputs, reference)
    except (ValueError, KeyError, TypeError, protocol.ProtocolError) as error:
        raise Refusal("STALE", "REPAIR_EQUIVALENCE_NOT_VERIFIED", str(error)[:1500]) from None
    return {"repairId": receipt["repairId"], "proposalId": receipt["proposalId"], "assessmentId": ident,
            "publicationBinding": binding, "proposalRequestId": rid, "assessmentReuseAuthorized": False,
            "findingClosureAuthorized": False}, {"repair-receipt.json": dumps(receipt)}


def verified_repair_record(ex, verification_id):
    """Construct the only publishable sidecar from a trusted successful repair.verify response."""
    response = ex.stored_response(verification_id)
    if (not response or response.get("requestId") != verification_id
            or response.get("operation") != "repair.verify" or response.get("status") != "OK"):
        raise Refusal("NOT_FOUND", "REPAIR_VERIFICATION_NOT_FOUND", verification_id)
    try:
        meta = response["result"]
        receipt = json.loads(repair_bound_file(ex, response, response_file(verification_id, "repair-receipt.json")))
        record = {"schemaVersion": "1.0.0", "verificationRequestId": verification_id,
                  "proposalRequestId": meta["proposalRequestId"], "publicationBinding": meta["publicationBinding"],
                  "receipt": receipt}
        ident = repair_publication.validate_shape(record)
        if (ident != meta["repairId"] or receipt["proposalId"] != meta["proposalId"]
                or receipt["proposal"]["assessmentId"] != meta["assessmentId"]
                or response["sessionId"] != receipt["verificationReviewerSession"]
                or meta["assessmentReuseAuthorized"] is not False or meta["findingClosureAuthorized"] is not False):
            raise ValueError("verification response does not bind the exact receipt")
        return record
    except (ValueError, KeyError, TypeError) as error:
        raise Refusal("CONFLICT", "REPAIR_VERIFICATION_NOT_BOUND", str(error)[:1500]) from None


def check_repair_records(root, records):
    try:
        repair_publication.revalidate(root, records)
    except (ValueError, KeyError, TypeError, FileNotFoundError, protocol.ProtocolError) as error:
        raise Refusal("STALE", "REPAIR_PUBLICATION_BINDING_CHANGED", str(error)[:1500]) from None


def op_submit_repair(ex, request, given):
    """Stage an already verified fenced review receipt, never create a new semantic attestation."""
    p = params(given, required={"verificationRequestId": REPAIR_REQUEST})
    record = verified_repair_record(ex, p["verificationRequestId"])
    receipt = record["receipt"]
    if request["sessionId"] != receipt["verificationReviewerSession"]:
        raise Refusal("CONFLICT", "REPAIR_REVIEWER_MISMATCH", "only the accepted independent reviewer may stage")
    ident = repair_publication.validate_shape(record)
    marker = f"staged-repair/{ident}"
    if ex.store.exists(marker) or (ex.root / repair_publication.path_for(record)).exists():
        raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{ident} already staged or published")
    check_repair_records(ex.root, [record])
    return {"repairs": [ident], "verificationRequestId": p["verificationRequestId"],
            "reviewerSession": request["sessionId"], "next": "publish.prepare with submissionRequestIds"}, {
        f"/submissions/{request['requestId']}/repair/{ident}.json": pretty(record),
        f"/{marker}": request["requestId"].encode()}


def accepted_repair(ex, rid, ident):
    if not repair_publication.ID.fullmatch(ident):
        raise invalid("invalid repair identifier")
    response = ex.stored_response(rid)
    path = f"submissions/{rid}/repair/{ident}.json"
    if (not response or response.get("requestId") != rid or response.get("operation") != "submit.repair"
            or response.get("status") != "OK" or response.get("result", {}).get("repairs") != [ident]
            or ex.store.read(f"staged-repair/{ident}") != rid.encode()):
        raise Refusal("CONFLICT", "REPAIR_SUBMISSION_NOT_BOUND", ident)
    blob = repair_bound_file(ex, response, path)
    record = json.loads(blob)
    expected = verified_repair_record(ex, response["result"]["verificationRequestId"])
    if (record != expected or repair_publication.validate_shape(record) != ident
            or response["sessionId"] != record["receipt"]["verificationReviewerSession"]
            or response["result"]["reviewerSession"] != response["sessionId"]):
        raise Refusal("CONFLICT", "REPAIR_SUBMISSION_NOT_BOUND", ident)
    return blob


def check_repair_publication(ex, wt, paths, publication_id, submission_ids=None):
    recovering = submission_ids is not None
    if submission_ids is None:
        response = ex.stored_response(publication_id)
        if response and response.get("operation") == "publish.prepare" and response.get("status") == "OK":
            submission_ids = response["result"].get("submissionRequestIds")
            if submission_ids is None and not paths and "changedFiles" in response["result"] and not any(
                    p.startswith(repair_publication.DIRECTORY + "/") for p in response["result"]["changedFiles"]):
                return
        if submission_ids is None:
            submission_ids = [p.rsplit("/", 1)[-1] for p in ex.store.list("publications")
                              if ex.store.read(p) == publication_id.encode()]
    expected = {}
    for rid in submission_ids:
        response = ex.stored_response(rid)
        if not response or response.get("status") != "OK" or response.get("operation") not in (
                "submit.result", "submit.temporal", "submit.reconciliation", "submit.repair"):
            raise Refusal("CONFLICT", "REPAIR_SUBMISSION_NOT_BOUND", rid)
        if response["operation"] != "submit.repair":
            continue
        if not recovering and ex.store.read(f"publications/{rid}") != publication_id.encode():
            raise Refusal("CONFLICT", "REPAIR_SUBMISSION_NOT_BOUND", rid)
        for ident in response["result"]["repairs"]:
            rel = f"{repair_publication.DIRECTORY}/{ident}.json"
            if rel in expected:
                raise Refusal("CONFLICT", "REPAIR_SUBMISSION_NOT_BOUND", f"duplicate {rel}")
            expected[rel] = accepted_repair(ex, rid, ident)
    if set(paths) - expected.keys():
        raise Refusal("CONFLICT", "REPAIR_SUBMISSION_NOT_BOUND", "unexpected repair paths")
    pending = []
    for rel, blob in sorted(expected.items()):
        path = wt / rel
        if path.is_symlink() or not path.is_file() or json.loads(path.read_bytes()) != json.loads(blob):
            raise Refusal("CONFLICT", "REPAIR_SUBMISSION_NOT_BOUND", f"{rel} missing or modified")
        if rel in paths:
            pending.append(json.loads(blob))
    if pending:
        check_repair_records(wt, pending)


def authenticated_repair(ex, path, record):
    try:
        ident = repair_publication.validate_shape(record)
        rel = path.relative_to(ex.root).as_posix()
        if path.is_symlink() or rel != repair_publication.path_for(record):
            return False
        rid = ex.store.read(f"staged-repair/{ident}").decode()
        if not REQUEST_ID.fullmatch(rid):
            return False
        pubid = ex.store.read(f"publications/{rid}").decode()
        if not REQUEST_ID.fullmatch(pubid):
            return False
        response = ex.stored_response(pubid)
        if not response or response.get("operation") != "publish.prepare" or response.get("status") != "OK":
            return False
        result = response["result"]
        checks = result.get("checks", [])
        return bool(rel in result.get("changedFiles", []) and rid in result.get("submissionRequestIds", [])
                    and checks and all(c.get("exitCode") == 0 for c in checks + result.get("steps", []))
                    and json.loads(accepted_repair(ex, rid, ident)) == record)
    except (Refusal, ValueError, KeyError, TypeError, AttributeError):
        return False


def op_repair_report(ex, request, given):
    """Inventory sidecars; bound freshness work separately from publication authentication."""
    p = params(given, optional={"freshnessLimit": integer(0, 100)})
    limit = p.get("freshnessLimit", 10)
    rows, pending = [], []
    for path in sorted((ex.root / repair_publication.DIRECTORY).glob("*.json")):
        row = {"repairId": path.stem, "authenticated": False, "freshness": "NOT_CHECKED"}
        rows.append(row)
        try:
            if path.is_symlink():
                raise ValueError("repair sidecar must not be a symbolic link")
            record = json.loads(path.read_bytes())
            ident = repair_publication.validate_shape(record)
            if path.stem != ident:
                raise ValueError("repair file identity mismatch")
            row["assessmentId"] = record["receipt"]["proposal"]["assessmentId"]
            row["propositionId"] = record["receipt"]["proposal"]["propositionId"]
        except (ValueError, KeyError, TypeError, FileNotFoundError) as error:
            row["freshness"] = "INVALID"
            row["blocker"] = str(error)[:500]
            continue
        if not authenticated_repair(ex, path, record):
            continue
        row["authenticated"] = True
        if len(pending) < limit:
            pending.append((row, record))
    for start in range(0, len(pending), 10):
        group = pending[start:start + 10]
        try:
            check_repair_records(ex.root, [r for _, r in group])
        except Refusal:
            for row, record in group:
                try:
                    check_repair_records(ex.root, [record])
                    row["freshness"] = "CURRENT"
                except Refusal as error:
                    row["freshness"] = "BLOCKED_OR_STALE"
                    row["blocker"] = error.message
        else:
            for row, _ in group:
                row["freshness"] = "CURRENT"
    current = [r for r in rows if r["authenticated"] and r["freshness"] == "CURRENT"]
    counts = {"publishedRepairRecords": len(rows),
              "authenticatedRepairRecords": sum(r["authenticated"] for r in rows),
              "authenticatedCurrentRepairRecords": len(current),
              "affectedCurrentAssessments": len({r["assessmentId"] for r in current}),
              "affectedCurrentPropositions": len({r["propositionId"] for r in current}),
              "authenticatedNotFreshnessChecked": sum(r["authenticated"] and r["freshness"] == "NOT_CHECKED" for r in rows),
              "invalidRepairRecords": sum(r["freshness"] == "INVALID" for r in rows),
              "restorationAuthorizedByRepairs": 0}
    report = {"baseCommit": ex.head(), "counts": counts, "records": rows, "freshnessLimit": limit,
              "assessmentReuseAuthorized": False, "findingClosureAuthorized": False}
    return {k: v for k, v in report.items() if k != "records"}, {"repair-report.json": dumps(report)}


# ---- operations: publication --------------------------------------------------------------------------------------

def run_check(ex, cwd, name, script, *args):
    run = ex.tools.run(script, *args, cwd=cwd)
    return {"name": name, "command": "python3 scripts/" + " ".join((script,) + args), "exitCode": run["exitCode"],
            "seconds": run["seconds"], "output": tail(run["stdout"] + run["stderr"], 3000)}


# A publication sweep already permits multiple independent worktrees. Allow at
# most one additional validation worker per process, not one per publication.
_PUBLICATION_CHECK_SLOT = threading.BoundedSemaphore(1)


def default_publish_checks(ex, worktree, base_ref):
    """Run every check on the same prepared worktree; preserve the report order.
    Structural checks are read-only. Keep evidence and quality checks together
    and sequential because they can share validation caches. The worktree is
    never committed or removed until both groups have completed."""
    def structural():
        return [run_check(ex, worktree, "guard", "legal-factory.py", "guard", "--base", base_ref, "--worktree"),
                run_check(ex, worktree, "results", "legal-factory.py", "validate"),
                run_check(ex, worktree, "graph", "legal-factory.py", "graph"),
                run_check(ex, worktree, "navigation index", "legal-factory.py", "navindex", "--check")]

    def semantic():
        # The authoritative validator still checks all records and recomputes
        # exact input keys, global inventory and temporal diagnostics. Reuse
        # only successful per-record receipts, never whole publication verdicts.
        return [run_check(ex, worktree, "evidence", "legal-review.py", "check", "--blind",
                          "--validation-cache", queue.EVIDENCE_CACHE),
                assessment_check(ex, worktree)]

    if not _PUBLICATION_CHECK_SLOT.acquire(blocking=False):
        return structural() + semantic()
    try:
        with concurrent.futures.ThreadPoolExecutor(max_workers=1) as pool:
            future = pool.submit(semantic)
            rows = structural()
            return rows + future.result()
    finally:
        _PUBLICATION_CHECK_SLOT.release()


def check_fresh_publication(root, paths, stage):
    """Refuse newly stale sidecars without rejecting unrelated historical evidence gaps."""
    from . import quality
    assessments = [path for path in paths if path.startswith(quality.ASSESSMENTS + "/") and path.endswith(".json")]
    result_paths = [path for path in paths if path.startswith(queue.RESULTS + "/") and path.endswith(".json")]
    blockers = quality.fresh_publication_blockers(root, assessments, result_paths)
    if blockers:
        raise Refusal("STALE", "PUBLICATION_EVIDENCE_BINDING_INVALID",
                      f"{stage}: {len(blockers)} evidence binding blocker(s); nothing was pushed",
                      {"stage": stage, "blockers": blockers})


def live_objections(result, digests):
    """Propositions whose current digest this review objects to or could not review; readiness must keep seeing them."""
    found = {i["propositionId"] for i in result.get("items", [])
             if i["inputSha256"] == digests.get(i["propositionId"]) and protocol.is_objection(i)}
    for b in result.get("blocked", []):
        current = digests.get(b["propositionId"])
        if b.get("inputSha256", current) == current:
            found.add(b["propositionId"])
    return sorted(found)


def withhold_stale_reviews(ex, wt, base_ref, paths):
    """Drop outdated review files from a bulk publication, or change nothing.

    One such file used to block every other review of its publication. Only a publication of nothing but new ordinary
    initial or final review results and their quality assessments qualifies. Two kinds of file can be left out:
    - an assessment of a proposition that itself changed on main. It says nothing about the current revision. Its
      result stays: that file is history for the changed proposition and still counts for the others it reviews;
    - a result whose dependency digest changed, together with its own assessments, which must all be outdated too. A
      result with an objection to a current proposition is never withheld: readiness would no longer see it.
    A withheld file is never edited or published and stays staged as evidence. Every remaining file passes the complete
    publication checks. Returns the withheld rows.
    """
    from . import quality
    paths = [path for path in paths if path]
    if not all(path.startswith((queue.RESULTS + "/", quality.ASSESSMENTS + "/")) and path.endswith(".json")
               for path in paths):
        return []
    assessments = [path for path in paths if path.startswith(quality.ASSESSMENTS + "/")]
    results = [path for path in paths if path.startswith(queue.RESULTS + "/")]
    if any(not RESULT_FILE.fullmatch(pathlib.PurePosixPath(path).name) or "-IMPROVEMENT-" in path for path in results):
        return []
    blockers = quality.fresh_publication_blockers(wt, assessments, results)
    codes = collections.defaultdict(set)
    for b in blockers:
        codes[b.get("resultPath") or b.get("assessmentPath")].add(b.get("code"))
    if not codes or not codes.keys() <= set(paths):
        return []
    dependency = {"REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED", "DEPENDENCY_DIGEST_CHANGED_OR_MISSING"}
    stale_results = {path for path in results if path in codes}
    if (any(codes[path] != {"REVIEW_DEPENDENCY_BINDING_MISSING_OR_CHANGED"} for path in stale_results)
            or len(stale_results) == len(results)):
        return []
    owners = {}
    for path in assessments:
        if "ASSESSMENT_INVALID" in codes.get(path, ()):
            return []
        owners[path] = json.loads((wt / path).read_bytes())["resultReference"]
        changed = "PROPOSITION_DIGEST_CHANGED" in codes.get(path, ())
        if owners[path] in stale_results:
            if not changed and not codes.get(path, set()) & dependency:
                return []  # still current: it may hold an adverse value that readiness has to see
        elif path in codes and not changed:
            return []
    stale = sorted(stale_results | {path for path in assessments if path in codes})
    if ex.git("ls-tree", "-r", "--name-only", base_ref, "--", *stale, cwd=wt):
        return []  # never remove a file that main already holds
    digests = {pid: record["digest"] for pid, record in queue.snapshot(wt)["records"].items()}
    for path in stale_results | {owners[path] for path in stale if path in owners}:
        if path not in results:
            return []
        result = json.loads((wt / path).read_bytes())
        if (result.get("phase") not in REVIEW_PHASES or result.get("reviewPurpose") == "ADVERSARIAL"
                or (path in stale_results and live_objections(result, digests))):
            return []
    ex.git("rm", "--quiet", "--", *stale, cwd=wt)
    ex.git("commit", "--quiet", "--no-verify", "-m",
           f"Withhold {len(stale)} outdated review file(s)\n\n"
           "A proposition they assess or rely on changed on main after the review, so it needs a new review.\n\n"
           + "\n".join(f"- {pathlib.PurePosixPath(path).name}" for path in stale), cwd=wt)
    return [{**({"assessmentPath": path, "resultPath": owners[path]} if path in owners else {"resultPath": path}),
             "blockers": [b for b in blockers if (b.get("resultPath") or b.get("assessmentPath")) == path]}
            for path in stale]


def assessment_check(ex, worktree):
    """Every committed LR7 assessment must stay valid with the published results (exit 1 on an invalid one)."""
    with tempfile.TemporaryDirectory() as out:
        return run_check(ex, worktree, "quality assessments", "legal-factory.py", "quality-assessment", "--as-of",
                         ex.now().date().isoformat(), "--output", out)


EXTRACTION_CACHE = ".cache/legal-index"
_EVIDENCE_RECEIPT_LOCK = threading.Lock()


def retain_evidence_receipts(root, worktree):
    """Merge successful exact-input validation receipts from a private worktree.

    Each publisher validates against its own copy; do not share a writable cache
    between concurrent check subprocesses. Retain only canonical receipt pairs
    and replace the runner's cache atomically. A receipt for an older record or
    toolchain can only cause a miss, because the authoritative validator
    recomputes the complete key on each read. Cache errors are non-authoritative.
    """
    source = pathlib.Path(worktree) / queue.EVIDENCE_CACHE
    target = pathlib.Path(root) / queue.EVIDENCE_CACHE

    def read_receipts(path):
        try:
            if path.is_symlink() or not path.is_file():
                return {}
            data = json.loads(path.read_bytes())
            if not isinstance(data, dict):
                return {}
            return {pid: key for pid, key in data.items()
                    if protocol.PROP_ID.fullmatch(pid) and isinstance(key, str)
                    and re.fullmatch(r"[a-f0-9]{64}", key)}
        except (OSError, ValueError, TypeError):
            return {}

    fresh = read_receipts(source)
    if not fresh:
        return
    with _EVIDENCE_RECEIPT_LOCK:
        previous = read_receipts(target)
        merged = {**previous, **fresh}
        if merged == previous:
            return
        try:
            target.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.NamedTemporaryFile(dir=target.parent, prefix=".evidence-receipts-",
                                             delete=False) as out:
                temp = pathlib.Path(out.name)
                try:
                    out.write(json.dumps(merged, sort_keys=True).encode())
                    out.flush()
                    temp.replace(target)
                finally:
                    temp.unlink(missing_ok=True)
        except OSError:
            pass  # never turn a valid publication into a failure for a cache


def share_extraction_cache(root, worktree):
    """Point the worktree's pdftotext cache at the main checkout's. Entries are keyed by the SHA-256 of the
    pdftotext version, command line and PDF bytes and written atomically, and a worktree runs only main's code on
    main's archived sources (see publishable), so sharing them cannot change a result: it only spares the evidence
    check from re-extracting every archived PDF (about a minute per publication)."""
    source = pathlib.Path(root) / EXTRACTION_CACHE
    target = pathlib.Path(worktree) / EXTRACTION_CACHE
    try:
        source.mkdir(parents=True, exist_ok=True)
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.exists() and not target.is_symlink():
            target.symlink_to(source.resolve(), target_is_directory=True)
    except OSError:
        pass  # without the shared cache the checks still run, only slower


class Worktree:
    def __init__(self, ex, ref):
        self.ex, self.ref = ex, ref

    def __enter__(self):
        self.temp = tempfile.TemporaryDirectory()
        self.path = pathlib.Path(self.temp.name) / "wt"
        self.ex.git("worktree", "add", "--detach", str(self.path), self.ref)
        cache = self.ex.root / "docs/legal-knowledge/review/.cache"
        if cache.is_dir():  # reuse evidence-validation passes; the cache is keyed per record and validator
            target = self.path / "docs/legal-knowledge/review/.cache"
            target.parent.mkdir(parents=True, exist_ok=True)
            subprocess.run(["cp", "-r", str(cache), str(target)], check=False)
        share_extraction_cache(self.ex.root, self.path)
        return self.path

    def __exit__(self, *exc):
        self.ex.git("worktree", "remove", "--force", str(self.path), check=False)
        self.temp.cleanup()


LOCAL_CACHES = ("docs/legal-knowledge/review/.cache", EXTRACTION_CACHE)


def status_paths(ex, cwd):
    """Changed and untracked paths of a worktree (porcelain -z: 'XY path' entries), without the local caches the
    executor puts there, which are never committed even where .gitignore does not cover them."""
    done = subprocess.run(["git", "status", "--porcelain", "-z", "--untracked-files=all"], cwd=cwd, capture_output=True,
                          env=git_env(), check=True)
    paths = (entry[3:] for entry in done.stdout.decode().split("\0") if len(entry) > 3)
    return sorted(path for path in paths if not path.startswith(LOCAL_CACHES))


def format_files(ex, cwd, paths):
    if ex.formatter and paths:
        ex.formatter(paths, cwd)


def commit_publication(ex, cwd, message, paths):
    """Prepare a local commit only. Executor.answer publishes it atomically with the response."""
    ex.git("add", "--", *paths, cwd=cwd)
    ex.git("commit", "--quiet", "--no-verify", "-m", message, cwd=cwd)
    return ex.git("rev-parse", "HEAD", cwd=cwd)


def remote_branch_tip(ex, branch):
    out = ex.git("ls-remote", "--heads", ex.remote, f"refs/heads/{branch}")
    return out.split()[0] if out else None


def compare_url(ex, branch):
    if not ex.repository:
        return None
    return f"https://github.com/{ex.repository}/compare/{ex.main_ref}...{branch}?expand=1"


def accepted_result_payloads(ex, rid, response):
    """Read ordinary staged artifacts only from the accepted response's exact inventory."""
    def refuse():
        raise Refusal("CONFLICT", "RESULT_SUBMISSION_NOT_BOUND",
                      "Staged result inventory or content differs from accepted response")

    prefix = f"submissions/{rid}/"
    result = response["result"]
    corrections = result.get("corrections", [])
    assessments = result.get("assessments", [])
    if (len(set(corrections)) != len(corrections) or len(set(assessments)) != len(assessments)):
        refuse()
    expected = {prefix + "result.json"}
    expected.update(prefix + f"propositions/{ident}.json" for ident in corrections)
    expected.update(prefix + f"assessments/{ident}.json" for ident in assessments)
    files = [entry for entry in response.get("files", []) if entry["path"].startswith(prefix)]
    if len(files) != len(expected) or {entry["path"] for entry in files} != expected:
        refuse()
    if set(ex.store.list(prefix.rstrip("/"))) != expected:
        refuse()
    bound = {}
    for entry in files:
        raw = ex.store.read(entry["path"])
        if raw is None or entry.get("sha256") != sha256(raw) or entry.get("bytes") != len(raw):
            refuse()
        bound[entry["path"]] = raw
    return (bound[prefix + "result.json"],
            {ident: bound[prefix + f"propositions/{ident}.json"] for ident in corrections},
            {ident: bound[prefix + f"assessments/{ident}.json"] for ident in assessments})


def check_legacy_result_publication(ex, wt, paths, submission_ids, record=False):
    """Authenticate ordinary result and assessment payloads before recovering legacy markers.

    Formatting may change whitespace and object key ordering. Compare canonical JSON,
    not unformatted bytes, after authenticating the retained bytes against the response.
    Record mode may generate review metadata on propositions; its corrections still
    need the exact accepted legal digest.
    """
    expected = {}
    corrections = {}
    def refuse(message):
        raise Refusal("CONFLICT", "RESULT_SUBMISSION_NOT_BOUND", message)

    def bind(response, source, target, destination):
        raw = ex.store.read(source)
        matches = [f for f in response.get("files", []) if f.get("path") == source]
        if (target in destination or raw is None or len(matches) != 1
                or matches[0].get("sha256") != sha256(raw)
                or matches[0].get("bytes") != len(raw)):
            refuse("Missing, duplicate or unbound staged publication payload")
        destination[target] = raw

    for rid in submission_ids:
        response = ex.stored_response(rid)
        if response["operation"] != "submit.result":
            continue
        result = response["result"]
        prefix = f"submissions/{rid}/"
        name = result["resultFile"]
        bind(response, prefix + "result.json", f"{queue.RESULTS}/{name}", expected)
        for ident in result.get("assessments", []):
            bind(response, prefix + f"assessments/{ident}.json",
                 f"docs/legal-knowledge/review/assessments/{ident}.json", expected)
        for ident in result.get("corrections", []):
            bind(response, prefix + f"propositions/{ident}.json",
                 f"{queue.PROP_DIR}/{ident}.json", corrections)

    actual = {p for p in paths if p.startswith((queue.RESULTS + "/",
              "docs/legal-knowledge/review/assessments/"))}
    if actual != set(expected):
        refuse("Legacy publication result or assessment inventory differs from accepted submissions")
    if not record:
        actual_props = {p for p in paths if p.startswith(queue.PROP_DIR + "/") and not generated_index(p)}
        if actual_props != set(corrections):
            refuse("Legacy publication correction inventory differs from accepted submissions")
    for rel, raw in sorted({**expected, **corrections}.items()):
        path = wt / rel
        try:
            if path.is_symlink() or not path.is_file():
                refuse("Legacy publication payload is not a regular file")
            observed, accepted = json.loads(path.read_bytes()), json.loads(raw)
            if record and rel in corrections:
                equal = ex.digest_fn(observed) == ex.digest_fn(accepted)
            else:
                equal = dumps(observed) == dumps(accepted)
            if not equal:
                refuse("Legacy publication payload differs from accepted submission")
        except (ValueError, UnicodeError):
            refuse("Legacy publication payload is not valid JSON")


def op_publish_prepare(ex, request, given):
    p = params(given, required={"submissionRequestIds": id_list(REQUEST_ID, "request IDs", high=MAX_PUBLICATION_SUBMISSIONS)},
               optional={"record": boolean, "report": pattern(REPORT, "a report file name such as remote-2026-12-12.md"),
                         "title": text(120)})
    branch = PUBLISH_PREFIX + request["requestId"]
    tip = remote_branch_tip(ex, branch)
    if tip:  # compatibility with the old non-atomic executor
        ex.git("fetch", "--quiet", "--no-tags", "--no-write-fetch-head", ex.remote, tip)
        # Bind recovery to the exact original commit metadata, not an arbitrary
        # occurrence of the request UUID somewhere in branch history.
        message = ex.git("show", "-s", "--format=%B", tip).splitlines()
        marker = f"Published by the remote factory executor for request {request['requestId']}."
        submissions = f"Submissions: {', '.join(p['submissionRequestIds'])}"
        parents = ex.git("show", "-s", "--format=%P", tip).split()
        if len(parents) == 1 and marker in message and submissions in message:
            foreign = [path for path in ex.git("diff", "--name-only", "--no-renames", "-z",
                                               parents[0], tip).split("\0") if path and not publishable(path)]
            if foreign:
                raise Refusal("CONFLICT", "BRANCH_NOT_PUBLISHABLE", "orphan publication changes forbidden paths")
            for rid in p["submissionRequestIds"]:
                response = ex.stored_response(rid)
                if (response is None or response.get("status") != "OK" or
                        response.get("operation") not in ("submit.result", "submit.temporal", "submit.reconciliation", "submit.repair")):
                    raise Refusal("NOT_FOUND", "SUBMISSION_NOT_FOUND", f"{rid} is not an accepted Factory submission")
                earlier = ex.store.read(f"publications/{rid}")
                if earlier is not None:
                    raise Refusal("CONFLICT", "ALREADY_PUBLISHED", f"{rid} already has a publication marker")
            recovered_paths = ex.git("diff", "--name-only", "--no-renames", "-z",
                                     parents[0], tip).split("\0")
            temporal_paths = [path for path in recovered_paths if path.startswith(temporal_attestation.DIRECTORY + "/")]
            with Worktree(ex, tip) as recovered:
                check_legacy_result_publication(ex, recovered, recovered_paths, p["submissionRequestIds"],
                                                record=p.get("record", False))
                check_fresh_publication(recovered, recovered_paths, "publish.prepare.recovery")
                check_temporal_publication(ex, recovered, temporal_paths, request["requestId"], p["submissionRequestIds"])
                reconciliation_paths = [path for path in recovered_paths if path.startswith(history_reconciliation.DIRECTORY + "/")]
                check_reconciliation_publication(ex, recovered, reconciliation_paths, request["requestId"], p["submissionRequestIds"])
                repair_paths = [path for path in recovered_paths if path.startswith(repair_publication.DIRECTORY + "/")]
                check_repair_publication(ex, recovered, repair_paths, request["requestId"], p["submissionRequestIds"])
            title = message[0]
            body = (f"Recovered legacy Factory publication {request['requestId']} on {parents[0][:12]}.\n\n"
                    f"Submissions: {', '.join(p['submissionRequestIds'])}\n\n"
                    "Required CI and independent review gates still apply.")
            return {"branch": branch, "commit": tip, "baseCommit": parents[0], "replayed": True,
                    "submissionRequestIds": p["submissionRequestIds"],
                    "compareUrl": compare_url(ex, branch), "pullRequest": {
                        "title": title, "head": branch, "base": ex.main_ref, "body": body}}, {
                        f"/publications/{rid}": request["requestId"].encode() for rid in p["submissionRequestIds"]}
        raise Refusal("CONFLICT", "BRANCH_EXISTS", f"{branch} exists without matching publication metadata")
    staged, assessments, temporal, reconciliations, repairs = [], [], [], [], []
    for rid in p["submissionRequestIds"]:
        response = ex.stored_response(rid)
        if response is None or response.get("operation") not in ("submit.result", "submit.temporal", "submit.reconciliation", "submit.repair") or response.get("status") != "OK":
            raise Refusal("NOT_FOUND", "SUBMISSION_NOT_FOUND", f"{rid} is not an accepted Factory submission")
        earlier = ex.store.read(f"publications/{rid}")
        if earlier is not None:
            raise Refusal("CONFLICT", "ALREADY_PUBLISHED", f"{rid} was published by {earlier.decode()}; use "
                                                           f"publish.sync on that publication",
                          {"publicationRequestId": earlier.decode(), "branch": PUBLISH_PREFIX + earlier.decode()})
        if response["operation"] == "submit.repair":
            for ident in response["result"]["repairs"]:
                repairs.append((rid, ident, accepted_repair(ex, rid, ident)))
            continue
        if response["operation"] == "submit.reconciliation":
            for ident in response["result"]["reconciliations"]:
                reconciliations.append((rid, ident, accepted_reconciliation(ex, rid, ident)))
            continue
        if response["operation"] == "submit.temporal":
            for ident in response["result"]["attestations"]:
                temporal.append((rid, ident, accepted_temporal(ex, rid, ident)))
            continue
        result_raw, props, bound_assessments = accepted_result_payloads(ex, rid, response)
        assessments.extend(("docs/legal-knowledge/review/assessments/" + ident + ".json", raw)
                           for ident, raw in bound_assessments.items())
        staged.append((rid, response["result"]["resultFile"], result_raw, props))
    # Preserve the legacy ten-submission contract. Expanded publications must
    # also fit a record budget, so a larger ID limit cannot create unbounded work.
    if len(p["submissionRequestIds"]) > 10:
        record_count = (sum(len(set(json.loads(raw)["assigned"]) | set(props)) for _, _, raw, props in staged)
                        + len(temporal) + len(reconciliations) + len(repairs))
        if record_count > MAX_EXPANDED_PUBLICATION_RECORDS:
            raise invalid(f"expanded publication exceeds {MAX_EXPANDED_PUBLICATION_RECORDS} records")
    # Pin the exact base object, not a shared remote-tracking ref that another
    # publication worker can move while this worker validates.
    base_ref = remote_branch_tip(ex, ex.main_ref)
    if base_ref is None:
        raise claims.LedgerError("main not available for publication")
    ex.git("fetch", "--quiet", "--no-tags", "--no-write-fetch-head", ex.remote, base_ref)
    with Worktree(ex, base_ref) as wt:
        main_commit = ex.git("rev-parse", "HEAD", cwd=wt)
        digests = {}

        def main_digest(pid):
            if pid not in digests:
                path = wt / queue.PROP_DIR / f"{pid}.json"
                digests[pid] = ex.digest_fn(json.loads(path.read_bytes())) if path.is_file() else None
            return digests[pid]

        written, outdated = [], []
        for rid, name, raw, props in staged:
            result = json.loads(raw)
            target = wt / queue.RESULTS / name
            if target.exists():
                raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{name} is already in main")
            # The gate reads a review per record, so one changed record does not hold back the others. The accepted
            # file is published unchanged; for the changed records it is history only.
            for item in result["items"]:
                for pid in (item["propositionId"], *item.get("dependencyDigests", {})):
                    main_digest(pid)
            usable = (protocol.current_items(result, digests)
                      if result["phase"] in REVIEW_PHASES and result.get("reviewPurpose") != "ADVERSARIAL"
                      and not ex.stored_response(rid)["result"].get("assessments") else set())
            left = sorted({item["propositionId"] for item in result["items"]} - usable)
            if usable and left:
                outdated.append({"resultFile": name, "propositionIds": left})
            for item in result["items"]:  # stale-session protection against the latest main
                now = main_digest(item["propositionId"])
                if now != item["inputSha256"] and not usable:
                    raise Refusal("STALE", "DIGEST_CHANGED", f"{item['propositionId']} changed in main after the "
                                                             f"submission {rid}; review the new revision",
                                  {"id": item["propositionId"], "current": now, "read": item["inputSha256"]})
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(raw)
            written.append(str(target.relative_to(wt)))
            edited = {item["propositionId"] for item in result["items"]}
            for pid, blob in props.items():
                path = wt / queue.PROP_DIR / f"{pid}.json"
                if pid not in edited and path.exists():  # a new successor never replaces an existing record
                    raise Refusal("CONFLICT", "SUCCESSOR_EXISTS", f"successor {pid} of submission {rid} already exists",
                                  {"id": pid})
                path.write_bytes(blob)
                digests.pop(pid, None)  # a later submission of this publication is checked against the new text
                written.append(str(path.relative_to(wt)))
        for rel, blob in assessments:  # append-only history; content-addressed names
            path = wt / rel
            if path.exists():
                raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{rel} is already in main")
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(blob)
            written.append(rel)
        if temporal:
            check_temporal_payloads(wt, queue.snapshot(wt), [json.loads(blob) for _, _, blob in temporal], ex.now())
            for _, ident, blob in temporal:
                path = wt / temporal_attestation.DIRECTORY / f"{ident}.json"
                if path.exists():
                    raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{ident} already exists in main")
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(blob)
                written.append(str(path.relative_to(wt)))
        if reconciliations:
            check_reconciliation_records(wt, queue.snapshot(wt),
                                         [json.loads(blob) for _, _, blob in reconciliations], ex.now())
            for _, ident, blob in reconciliations:
                path = wt / history_reconciliation.DIRECTORY / f"{ident}.json"
                if path.exists():
                    raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{ident} already exists in main")
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(blob)
                written.append(str(path.relative_to(wt)))
        if repairs:
            for _, ident, blob in repairs:
                path = wt / repair_publication.DIRECTORY / f"{ident}.json"
                if path.exists():
                    raise Refusal("CONFLICT", "DUPLICATE_SUBMISSION", f"{ident} already exists in main")
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(blob)
                written.append(str(path.relative_to(wt)))
        format_files(ex, wt, written)
        check_fresh_publication(wt, written, "publish.prepare")
        if repairs:
            check_repair_publication(ex, wt, [p for p in written if p.startswith(repair_publication.DIRECTORY + "/")],
                                     request["requestId"], p["submissionRequestIds"])
        if reconciliations:
            check_reconciliation_publication(ex, wt,
                [p for p in written if p.startswith(history_reconciliation.DIRECTORY + "/")],
                request["requestId"], p["submissionRequestIds"])
        steps = []
        if any(props for _, _, _, props in staged):
            steps.append(run_check(ex, wt, "navigation index (regenerate)", "legal-factory.py", "navindex"))
        if p.get("record"):
            args = ["record", "--results", queue.RESULTS]
            if "report" in p:
                args += ["--report", f"docs/legal-knowledge/research-results/{p['report']}"]
            steps.append(run_check(ex, wt, "record", "legal-factory.py", *args))
        checks = ex.publish_checks(wt, base_ref)
        changed = status_paths(ex, wt)
        ok = all(c["exitCode"] == 0 for c in steps + checks)
        summary = {"branch": branch, "baseCommit": main_commit, "checks": checks, "steps": steps,
                   "changedFiles": sorted(changed), **({"outdated": outdated} if outdated else {})}
        if not ok:
            raise Refusal("FAILED", "PUBLICATION_CHECKS_FAILED", "deterministic checks failed; nothing was pushed",
                          summary)
        retain_evidence_receipts(ex.root, wt)
        sessions = sorted({json.loads(raw)["actor"]["sessionId"] for _, _, raw, _ in staged}
                          | {json.loads(blob)["reviewerSession"] for _, _, blob in temporal + reconciliations}
                          | {json.loads(blob)["receipt"]["verificationReviewerSession"] for _, _, blob in repairs})
        title = p.get("title") or f"Legal factory: publish {len(staged)} result(s), {len(temporal)} temporal and {len(reconciliations)} reconciliation and {len(repairs)} repair record(s)"
        message = (f"{title}\n\nPublished by the remote factory executor for request {request['requestId']}.\n"
                   f"Submissions: {', '.join(p['submissionRequestIds'])}\nSessions: {', '.join(sessions)}\n")
        # Validation is bound to the exact main tree. Retry the original request rather than
        # publishing a branch validated against a superseded tree.
        if remote_branch_tip(ex, ex.main_ref) != main_commit:
            raise claims.LedgerError("main advanced during publication checks; retry the same request")
        commit = commit_publication(ex, wt, message, changed)
        ex.pending_publication = (branch, commit, main_commit, "")
    body = (f"Remote factory publication {request['requestId']} on main {main_commit[:12]}.\n\n"
            + "\n".join(f"- `{name}` (submission {rid})" for rid, name, _, _ in staged)
            + "\n" + "\n".join(f"- `{ident}` (temporal submission {rid})" for rid, ident, _ in temporal)
            + "\n" + "\n".join(f"- `{ident}` (reconciliation submission {rid})" for rid, ident, _ in reconciliations)
            + "\n" + "\n".join(f"- `{ident}` (repair submission {rid})" for rid, ident, _ in repairs)
            + "".join(f"\n\n`{row['resultFile']}` no longer counts for {len(row['propositionIds'])} record(s) that "
                      "changed, or whose dependency changed, after the review; they need a new review."
                      for row in outdated)
            + "\n\nDeterministic checks run by the executor: "
            + ", ".join(f"{c['name']} exit {c['exitCode']}" for c in checks)
            + ".\nThis is reviewed research, not a compliance rule. Required CI and review gates still apply.")
    markers = {f"/publications/{rid}": request["requestId"].encode() for rid in p["submissionRequestIds"]}
    return {**summary, "commit": commit, "compareUrl": compare_url(ex, branch), "replayed": False,
            "submissionRequestIds": p["submissionRequestIds"], "pullRequest": {
        "title": title, "head": branch, "base": ex.main_ref, "body": body}}, markers


def generated_index(path):
    return path == "docs/legal-knowledge/propositions/README.md" or path.startswith(
        "docs/legal-knowledge/review/navigation/")


PUBLISHABLE = ("docs/legal-knowledge/propositions/", "docs/legal-knowledge/review/results/",
               "docs/legal-knowledge/review/assessments/", "docs/legal-knowledge/research-results/")


def publishable(path):
    """A path a publication branch may change. Anything else (scripts, policy, workflows) is refused before any of
    the branch's files is run, so a pushed publication branch cannot bring its own code into the executor."""
    if path.startswith(repair_publication.DIRECTORY + "/"):
        candidate = pathlib.PurePosixPath(path)
        return (str(candidate.parent) == repair_publication.DIRECTORY and candidate.suffix == ".json"
                and bool(repair_publication.ID.fullmatch(candidate.stem)))
    if path.startswith(history_reconciliation.DIRECTORY + "/"):
        candidate = pathlib.PurePosixPath(path)
        return (str(candidate.parent) == history_reconciliation.DIRECTORY and candidate.suffix == ".json"
                and bool(history_reconciliation.ID.fullmatch(candidate.stem)))
    if path.startswith(temporal_attestation.DIRECTORY + "/"):
        candidate = pathlib.PurePosixPath(path)
        return (str(candidate.parent) == temporal_attestation.DIRECTORY and candidate.suffix == ".json"
                and bool(TEMPORAL_ID.fullmatch(candidate.stem)))
    return path.startswith(PUBLISHABLE) or generated_index(path)


def op_publish_sync(ex, request, given):
    """Merge the latest main into a publication branch (never a force push), regenerate the navigation index if
    both sides changed it, and re-run the checks."""
    commit_id = pattern(protocol.COMMIT, "a full 40-character commit ID")
    p = params(given, required={"publicationRequestId": REQUEST_REF},
               optional={"expectedHead": commit_id, "expectedBase": commit_id})
    bound = "expectedHead" in p or "expectedBase" in p
    if bound and ("expectedHead" not in p or "expectedBase" not in p
                  or request["baseCommit"] != p["expectedBase"]):
        raise invalid("expectedHead and expectedBase must be supplied together and match the request base")
    branch = PUBLISH_PREFIX + p["publicationRequestId"]
    head = remote_branch_tip(ex, branch)
    if not head:
        raise Refusal("NOT_FOUND", "BRANCH_NOT_FOUND", f"{branch} does not exist")
    actual_base = remote_branch_tip(ex, ex.main_ref)
    if actual_base is None:
        raise claims.LedgerError("main not available for publication sync")
    # Reject stale fenced work before fetching objects or creating a worktree.
    if bound and actual_base != p["expectedBase"]:
        raise Refusal("STALE", "SYNC_BASE_CHANGED", "main no longer matches the batch base; nothing was pushed")
    if bound and head != p["expectedHead"]:
        raise Refusal("STALE", "SYNC_HEAD_CHANGED", "publication head no longer matches; nothing was pushed")
    # Pin both objects rather than shared remote-tracking refs.
    ex.git("fetch", "--quiet", "--no-tags", "--no-write-fetch-head", ex.remote, actual_base, head)
    base_ref = actual_base
    with Worktree(ex, head) as wt:
        before = ex.git("rev-parse", "HEAD", cwd=wt)
        if bound and before != p["expectedHead"]:
            raise Refusal("STALE", "SYNC_HEAD_CHANGED", "publication head no longer matches; nothing was pushed")
        done = subprocess.run(["git", "merge", "--no-edit", "-m", f"Merge {ex.main_ref} into {branch}", base_ref],
                              cwd=wt, capture_output=True, env=git_env())
        if done.returncode:
            conflicts = ex.git("diff", "--name-only", "--diff-filter=U", cwd=wt).splitlines()
            if conflicts and all(generated_index(c) for c in conflicts):
                # only the generated navigation index conflicts: take main's and regenerate it below
                ex.git("checkout", "--theirs", "--", *conflicts, cwd=wt)
                ex.git("add", "--", *conflicts, cwd=wt)
                ex.git("commit", "--quiet", "--no-verify", "--no-edit", cwd=wt)
            else:
                ex.git("merge", "--abort", cwd=wt, check=False)
                raise Refusal("CONFLICT", "MERGE_CONFLICT", "main conflicts with the publication branch; nothing was "
                                                            "pushed", {"conflicts": conflicts})
        foreign = [path for path in ex.git("diff", "--name-only", "--no-renames", "-z", base_ref, "HEAD",
                                           cwd=wt).split("\0") if path and not publishable(path)]
        if foreign:
            raise Refusal("CONFLICT", "BRANCH_NOT_PUBLISHABLE", f"{branch} changes {len(foreign)} file(s) a publication "
                                                                f"may not change (first: {foreign[0]}); nothing was run",
                          {"paths": foreign[:50]})
        changed_paths = ex.git("diff", "--name-only", "--no-renames", "-z", base_ref, "HEAD",
                               cwd=wt).split("\0")
        withheld = withhold_stale_reviews(ex, wt, base_ref, changed_paths)
        if withheld:
            changed_paths = ex.git("diff", "--name-only", "--no-renames", "-z", base_ref, "HEAD",
                                   cwd=wt).split("\0")
        check_fresh_publication(wt, changed_paths, "publish.sync")
        temporal_paths = [path for path in changed_paths if path.startswith(temporal_attestation.DIRECTORY + "/")]
        check_temporal_publication(ex, wt, temporal_paths, p["publicationRequestId"])
        reconciliation_paths = [p for p in changed_paths if p.startswith(history_reconciliation.DIRECTORY + "/")]
        check_reconciliation_publication(ex, wt, reconciliation_paths, p["publicationRequestId"])
        repair_paths = [p for p in changed_paths if p.startswith(repair_publication.DIRECTORY + "/")]
        check_repair_publication(ex, wt, repair_paths, p["publicationRequestId"])
        steps = [run_check(ex, wt, "navigation index (regenerate)", "legal-factory.py", "navindex")]
        regenerated = status_paths(ex, wt)
        checks = ex.publish_checks(wt, base_ref)
        if not all(c["exitCode"] == 0 for c in steps + checks):
            raise Refusal("FAILED", "PUBLICATION_CHECKS_FAILED", "checks failed after the merge; nothing was pushed",
                          {"checks": checks, "steps": steps})
        retain_evidence_receipts(ex.root, wt)
        if regenerated:
            ex.git("add", "--", *regenerated, cwd=wt)
            ex.git("commit", "--quiet", "--no-verify", "-m", "Regenerate the proposition navigation index", cwd=wt)
        after = ex.git("rev-parse", "HEAD", cwd=wt)
        # A no-op is still a validation of exact refs. Do not report a stale
        # head/base as successfully synchronized merely because nothing changed.
        if remote_branch_tip(ex, ex.main_ref) != actual_base:
            if bound:
                raise Refusal("STALE", "SYNC_BASE_CHANGED", "main advanced during batch sync; nothing was pushed")
            raise claims.LedgerError("main advanced during publication sync; retry the same request")
        if remote_branch_tip(ex, branch) != before:
            if bound:
                raise Refusal("STALE", "SYNC_HEAD_CHANGED", "publication advanced during batch sync; nothing was pushed")
            raise claims.LedgerError("publication advanced during sync; retry the same request")
        if after != before:
            # Commit the validated fast-forward and its immutable response together.
            # A crash before answer() cannot leave a moved head with no response.
            ex.pending_publication = (branch, after, actual_base, before)
    return {"branch": branch, "before": before, "after": after, "baseCommit": actual_base,
            "merged": after != before, "checks": checks, **({"withheld": withheld} if withheld else {})}, {}


# ---- operations: metrics ------------------------------------------------------------------------------------------

def op_metrics(ex, request, given):
    p = params(given, optional={"asOf": date, "coverage": boolean})
    from . import coverage, graph, metrics, runs
    snap = ex.snapshot(True)
    summary = queue.validate_graph(snap["raw"])[1]
    plain = results_mod.plain(snap["results"])
    duplicates = len(graph.similarity_candidates(snap["raw"])["pairs"])
    register = graph.check_register(snap["raw"], graph.load_register(ex.root))
    register = None if register["stats"] == "unknown" else {"errors": len(register["errors"]),
                                                            "warnings": len(register["warnings"])}
    run_list, _ = runs.load_runs(ex.root / runs.RUNS_DIR)
    cov = None
    files = {}
    if p.get("coverage", True):
        cov = coverage.build_coverage(ex.root, snap["raw"], plain, {i: r["digest"] for i, r in snap["records"].items()},
                                      p.get("asOf"))
        files["coverage-report.json"] = coverage.dumps(cov)
        files["coverage-report.md"] = coverage.markdown(cov).encode()
    report = metrics.build_metrics(snap, plain, summary, duplicates, p.get("asOf"), runs=run_list or None,
                                   passage_coverage=cov, register=register)
    files["metrics.json"] = metrics.dumps(report)
    files["metrics.md"] = metrics.markdown(report).encode()
    led = ex.ledger_factory()
    staged = ex.staged_results()
    return {"overall": report["overall"], "claims": led.summary(), "stagedSubmissions": len(staged),
            "baseCommit": snap["baseCommit"]}, files


# ---- operations: LR7 quality and retrieval (read-only) ------------------------------------------------------------

MODE_LIST = id_list(re.compile(r"ACTIONABLE|CONTEXTUAL|HISTORICAL|RESTRICTED|EXCLUDED"), "retrieval modes", high=5)
DOMAIN = pattern(re.compile(r"[a-z][a-z-]{1,40}\Z"), "a domain name from quality-domains.json")
WHERE_KEY = re.compile(r"[a-zA-Z][a-zA-Z-]{1,40}\Z")
WHERE_VALUE = re.compile(r"[A-Z_]{2,40}\Z")


def _where(value, name):
    if (not isinstance(value, dict) or len(value) > 10
            or not all(WHERE_KEY.fullmatch(k) and isinstance(v, str) and WHERE_VALUE.fullmatch(v) for k, v in value.items())):
        raise invalid(f"{name} must map up to 10 dimensions or domains to an upper-case value")
    return value


def _quality_cache(ex):
    # The queue and quality projection use the same content-bound evidence validator.
    # Share its pass receipts (not reports or live ledger state) with the Factory
    # workflow cache, which already restores docs/legal-knowledge/review/.cache.
    path = ex.root / queue.EVIDENCE_CACHE
    path.parent.mkdir(parents=True, exist_ok=True)
    return path


def _assessment_cache(ex):
    from . import quality
    if getattr(ex, "_assessment_validation_cache", None) is None:
        ex._assessment_validation_cache = quality.AssessmentValidationCache()
    return ex._assessment_validation_cache


def op_quality_report(ex, request, given):
    p = params(given, required={"asOf": date}, optional={"validateEvidence": boolean,
                                                         "temporalCandidatesOnly": boolean,
                                                         "reconciliationsOnly": boolean})
    from . import quality, rejection_inventory
    if p.get("temporalCandidatesOnly") and p.get("reconciliationsOnly"):
        raise invalid("quality report output modes are mutually exclusive")
    if p.get("temporalCandidatesOnly") and not p.get("validateEvidence", True):
        raise invalid("temporalCandidatesOnly requires evidence validation")
    if p.get("reconciliationsOnly") and not p.get("validateEvidence", True):
        raise invalid("reconciliationsOnly requires evidence validation")
    report = quality.build(ex.root, p["asOf"], evidence_cache=_quality_cache(ex) if p.get("validateEvidence", True) else None,
                           assessment_cache=_assessment_cache(ex),
                           authenticate_temporal=lambda path, att: verified_temporal_publication(ex, path, att),
                           authenticate_reconciliation=reconciliation_authenticator(ex))
    if p.get("temporalCandidatesOnly"):
        from . import temporal_discovery
        candidates = temporal_discovery.discover(report)
        files = {"temporal-review-candidates.json": rejection_inventory.stable(candidates).encode()}
    elif p.get("reconciliationsOnly"):
        history = report["historyReconciliations"]
        if not report["evidenceValidationPerformed"] or not history["publicationAuthenticationPerformed"]:
            raise invalid("reconciliationsOnly requires authenticated evidence-validating projection")
        focused = {"schemaVersion": "1.0.0", "baseCommit": report["baseCommit"],
                   "asOf": report["asOf"], "evidenceValidationPerformed": True,
                   "historyReconciliations": history,
                   "currentSamePhaseDisagreementTargets": report["summary"]["currentSamePhaseDisagreementTargets"],
                   "remainingUnreconciledSamePhaseTargets": report["summary"]["remainingUnreconciledSamePhaseTargets"],
                   "semanticApproval": False}
        files = {"history-reconciliation-projection.json": rejection_inventory.stable(focused).encode()}
    else:
        # The full projection is machine-readable, not a human-facing
        # report. Preserve every field and stable ordering, without the
        # potentially very large pretty-print whitespace overhead on GitHub.
        projection = (json.dumps(report, ensure_ascii=False, sort_keys=True,
                                 separators=(",", ":"), allow_nan=False) + "\n").encode()
        files = {"quality-projection.json": projection,
                 "quality-baseline.md": quality.markdown(report).encode()}
        files.update(quality.history_report_files(report))
    result = {"summary": {k: v for k, v in report["summary"].items() if isinstance(v, int)},
              "invalidAssessments": len(report["invalidAssessments"]), "baseCommit": report["baseCommit"],
              "evidenceValidationPerformed": report["evidenceValidationPerformed"]}
    if p.get("temporalCandidatesOnly"):
        result["temporalCandidates"] = {k: v for k, v in candidates.items() if k != "candidates"}
    elif p.get("reconciliationsOnly"):
        result["historyReconciliations"] = {"publicationAuthenticationPerformed": True,
                                            "counts": history["counts"],
                                            "file": "history-reconciliation-projection.json"}
    return result, files


# Retain at most one encoded full projection per dedicated read-only sweep.
# Never reuse across runners, main commits, dates or evidence modes.
QUALITY_REPORT_CACHE_BYTES = 96 * 1024 * 1024


def op_quality_report_with_reuse(ex, request, given):
    # Focused output modes and non-evidence-validated reports keep their
    # existing independent execution. A future option is not implicitly cached.
    if (not ex.quality_report_reuse_enabled or not isinstance(given, dict)
            or set(given) - {"asOf", "validateEvidence", "temporalCandidatesOnly"}
            or given.get("validateEvidence", True) is not True
            or given.get("temporalCandidatesOnly", False) is not False
            or not isinstance(given.get("asOf"), str)):
        return op_quality_report(ex, request, given)
    head = ex.head()
    rid = request.get("requestId")
    if not head or not isinstance(rid, str) or not REQUEST_ID.fullmatch(rid):
        return op_quality_report(ex, request, given)
    key = (head, given["asOf"])
    # The corpus is pinned by the recovery worker. The response ref can
    # advance independently, including publication of previously absent
    # authentication markers. Refresh it before checking the exact read set.
    ex.store.refresh()
    receipt = ex._quality_report_receipt
    if receipt is not None and receipt["key"] == key:
        if ex.store.path_entries(receipt["inputs"]) == receipt["inputs"]:
            result = copy.deepcopy(receipt["result"])
            result["projectionReuse"] = {
                "computedForRequestId": receipt["requestId"],
                "baseCommit": head,
                "computedAgainstStoreCommit": receipt["storeCommit"],
                "checkedAgainstStoreCommit": ex.store.tip,
                "authenticationPathsRechecked": len(receipt["inputs"]),
                "freshValidationExecuted": False,
            }
            return result, dict(receipt["files"])
    ex._quality_report_receipt = None
    tip = ex.store.tip
    with ex.store.capture_reads() as trace:
        result, files = op_quality_report(ex, request, given)
    # Cache only successful validated output from one immutable authentication
    # snapshot. Missing paths are included: a later marker invalidates a
    # negative result. Do not retain oversized projections in memory.
    if (result.get("baseCommit") == head and result.get("evidenceValidationPerformed") is True
            and ex.head() == head and ex.store.tip == tip and trace["tips"] <= {tip}
            and sum(map(len, files.values())) <= QUALITY_REPORT_CACHE_BYTES):
        ex._quality_report_receipt = {
            "key": key, "requestId": rid, "storeCommit": tip,
            "inputs": ex.store.path_entries(trace["paths"]),
            "result": copy.deepcopy(result), "files": dict(files),
        }
    return result, files


def op_source_coverage(ex, request, given):
    p = params(given, required={"asOf": date}, optional={"validateEvidence": boolean})
    from . import quality, sourcecoverage
    cache = _quality_cache(ex)
    projection = quality.build(ex.root, p["asOf"], evidence_cache=cache if p.get("validateEvidence", True) else None,
                               assessment_cache=_assessment_cache(ex))
    report = sourcecoverage.build(ex.root, projection, cache_dir=ex.root / ".cache" / "legal-quality" / "source-coverage")
    return {"baseCommit": report["baseCommit"], "metrics": report["metrics"],
            "confirmedCompleteness": report["confirmedCompleteness"]}, sourcecoverage.files(report)


def op_retrieval_query(ex, request, given):
    p = params(given, required={"asOf": date},
               optional={"domain": DOMAIN, "modes": MODE_LIST, "text": text(200), "actor": text(120),
                         "authority": pattern(re.compile(r"[A-Z_]{2,40}"), "an authority type"),
                         "jurisdiction": text(40), "priorities": id_list(re.compile(r"P[0-3]|UNKNOWN"), "priorities", high=5),
                         "registerIds": REGISTER_IDS, "sourceId": pattern(SOURCE_ID, "a registered source ID"),
                         "where": _where, "propositionIds": PROP_IDS_50, "limit": integer(1, 500),
                         "navigate": pattern(protocol.PROP_ID, "a proposition ID"), "counts": boolean,
                         "full": boolean, "trusted": boolean, "diagnostics": boolean,
                         "contextFacts": id_list(re.compile(r"[^\\x00-\\x1f]{1,300}"), "context facts", high=50)})
    from . import retrieval
    if p.get("trusted"):
        from . import quality, trusted_retrieval
        if not all(p.get(k) for k in ("actor", "jurisdiction", "contextFacts")):
            raise invalid("trusted retrieval requires actor, jurisdiction and contextFacts")
        if set(p) - {"asOf", "domain", "actor", "jurisdiction", "contextFacts", "sourceId",
                     "text", "propositionIds", "limit", "trusted", "diagnostics"}:
            raise invalid("unsupported trusted retrieval filter")
        report = quality.build(ex.root, p["asOf"], evidence_cache=_quality_cache(ex),
                               assessment_cache=_assessment_cache(ex),
                               authenticate_temporal=lambda path, att: verified_temporal_publication(ex, path, att),
                               authenticate_reconciliation=reconciliation_authenticator(ex))
        domain = p.get("domain", "construction")
        if domain not in report["domains"]:
            raise invalid("unknown trusted retrieval domain")
        summary, found = trusted_retrieval.query(
            ex.root, report, domain, p["actor"], p["jurisdiction"], p["contextFacts"],
            source=p.get("sourceId"), text=p.get("text"), ids=p.get("propositionIds"),
            limit=p.get("limit", 50), diagnostics=p.get("diagnostics", False))
        return dict(summary, results=len(found), file="results.jsonl"), {"results.jsonl": retrieval.jsonl(found)}
    if "contextFacts" in p or "diagnostics" in p:
        raise invalid("contextFacts and diagnostics require trusted retrieval")
    meta, rows = retrieval.build(ex.root, p["asOf"], evidence_cache=_quality_cache(ex))
    domain = p.get("domain", "construction")
    if domain not in meta["domains"]:
        raise invalid(f"domain must be one of {', '.join(sorted(meta['domains']))}")
    if p.get("navigate"):
        found = retrieval.neighbours(rows, p["navigate"])
        if found is None:
            raise invalid(f"unknown proposition {p['navigate']}")
        return dict(meta, neighbours=found), {}
    committed = tuple(meta.get("committedDomains", retrieval.COMMITTED))
    summary = dict(meta, **retrieval.counts(rows, p["asOf"], domain, committed), notice=retrieval.NOTICE)
    if p.get("counts"):
        return summary, {}
    modes = tuple(p.get("modes", retrieval.DEFAULT_MODES))
    found = retrieval.query(rows, p["asOf"], domain, modes, p.get("text"), p.get("actor"), p.get("authority"),
                            p.get("jurisdiction"), p.get("priorities"), p.get("registerIds"), p.get("sourceId"),
                            p.get("where"), p.get("propositionIds"), p.get("limit", 50), committed)
    out = found if p.get("full") else [retrieval.compact(r) for r in found]
    return dict(summary, results=len(found), modesAsked=list(modes), file="results.jsonl"), {"results.jsonl": retrieval.jsonl(out)}



# ---- independently reviewed research-side rule mappings ---------------------------------------------------------------

def mapping_inputs(ex, as_of):
    from . import quality, semantic_mapping
    report = quality.build(ex.root, as_of, evidence_cache=_quality_cache(ex),
                           assessment_cache=_assessment_cache(ex),
                           authenticate_temporal=lambda path, att: verified_temporal_publication(ex, path, att),
                           authenticate_reconciliation=reconciliation_authenticator(ex))
    return semantic_mapping.inventory(ex.root, report)


def op_mapping_discover(ex, request, given):
    from . import semantic_mapping
    p = params(given, required={"asOf": date}, optional={"limit": integer(1, 50)})
    report = semantic_mapping.discover(mapping_inputs(ex, p["asOf"]), p.get("limit", 10))
    return {k: v for k, v in report.items() if k != "candidates"}, {"mapping-candidates.json": dumps(report)}


def op_mapping_prepare(ex, request, given):
    from . import applicability, semantic_mapping
    p = params(given, required={"asOf": date, "mapping": obj})
    try:
        proposal = semantic_mapping.proposal(mapping_inputs(ex, p["asOf"]), p["mapping"], request["sessionId"])
    except (ValueError, KeyError, TypeError, AttributeError) as error:
        raise invalid(str(error)[:1500]) from None
    return {"proposalDigest": applicability.digest(proposal), "mappingDigest": proposal["mappingDigest"],
            "semanticApproval": False}, {"mapping-proposal.json": dumps(proposal)}


def read_mapping_proposal(ex, rid):
    from . import applicability
    response = ex.stored_response(rid)
    if not response or response.get("requestId") != rid or response.get("operation") != "mapping.prepare" or response.get("status") != "OK":
        raise invalid("no accepted mapping proposal")
    proposal = json.loads(repair_bound_file(ex, response, response_file(rid, "mapping-proposal.json")))
    if (proposal["authorSession"] != response["sessionId"]
            or applicability.digest(proposal) != response["result"]["proposalDigest"]
            or proposal["mappingDigest"] != response["result"]["mappingDigest"]):
        raise invalid("mapping proposal binding mismatch")
    return proposal, response["execution"]["completedAt"]


def mapping_receipt(ex, proposal_id, submission_id, reviewer, as_of):
    from . import applicability, semantic_mapping
    proposal, prepared_at = read_mapping_proposal(ex, proposal_id)
    reference, result, binding = accepted_repair_review(ex, {"sessionId": reviewer}, submission_id)
    try:
        reasoning = semantic_mapping.review(proposal, result, reviewer, prepared_at, as_of)
        inputs = mapping_inputs(ex, as_of)
        a = semantic_mapping.check_candidate(inputs, proposal["mapping"])
        if (a["assessmentResultDigest"] != proposal["assessmentResultDigest"]
                or inputs[0]["policyVersion"] != proposal["policyVersion"]):
            raise ValueError("assessment or policy changed")
        if reviewer in protocol.writers([r for _, r in rejection_inventory_results(ex)], proposal["mapping"]["propositionId"],
                                       proposal["mapping"]["propositionDigest"]):
            raise ValueError("reviewer authored proposition revision")
    except (ValueError, KeyError, TypeError, AttributeError) as error:
        raise Refusal("STALE", "SEMANTIC_EQUIVALENCE_NOT_VERIFIED", str(error)[:1500]) from None
    return {"proposalRequestId": proposal_id, "verificationSubmissionId": submission_id,
            "proposalDigest": applicability.digest(proposal), "mappingDigest": proposal["mappingDigest"],
            "reviewerSession": reviewer, "reviewReference": reference, "reviewResultDigest": queue.sha(result),
            "reviewPublication": {k: v for k, v in binding.items() if k != "verificationCommit"},
            "reasoning": reasoning, "policyVersion": proposal["policyVersion"],
            "runtimeActivationAuthorized": False}, proposal


def rejection_inventory_results(ex):
    from . import rejection_inventory
    entries, errors = rejection_inventory._load_results(ex.root)
    if errors:
        raise ValueError("invalid result history")
    return entries


def op_mapping_verify(ex, request, given):
    p = params(given, required={"proposalRequestId": REQUEST_REF, "verificationSubmissionId": REQUEST_REF,
                               "asOf": date})
    receipt, _ = mapping_receipt(ex, p["proposalRequestId"], p["verificationSubmissionId"],
                                 request["sessionId"], p["asOf"])
    return {"mappingDigest": receipt["mappingDigest"], "reviewerSession": receipt["reviewerSession"],
            "runtimeActivationAuthorized": False}, {"mapping-receipt.json": dumps(receipt)}


def op_mapping_evaluate(ex, request, given):
    from . import applicability
    p = params(given, required={"verificationRequestId": REQUEST_REF, "asOf": date, "facts": obj})
    unknown = {"state": "UNKNOWN", "compliance": "UNKNOWN", "asOf": p["asOf"],
               "runtimeActivationAuthorized": False}
    rid = p["verificationRequestId"]
    response = ex.stored_response(rid)
    if not response or response.get("operation") != "mapping.verify" or response.get("requestId") != rid or response.get("status") != "OK":
        return dict(unknown, reason="NO_AUTHENTICATED_MAPPING_RECEIPT"), {}
    try:
        saved = json.loads(repair_bound_file(ex, response, response_file(rid, "mapping-receipt.json")))
        if saved["reviewerSession"] != response["sessionId"]:
            raise ValueError("receipt reviewer mismatch")
        fresh, proposal = mapping_receipt(ex, saved["proposalRequestId"], saved["verificationSubmissionId"],
                                          saved["reviewerSession"], p["asOf"])
        if fresh != saved or saved["mappingDigest"] != response["result"]["mappingDigest"]:
            raise ValueError("receipt changed")
        evaluated = applicability.evaluate_mapping(proposal["mapping"], p["facts"], p["asOf"])
        result = dict(unknown, **evaluated)
        result["provenance"] = {"verificationRequestId": rid, "baseCommit": ex.head(),
                                "propositionId": proposal["mapping"]["propositionId"],
                                "propositionDigest": proposal["mapping"]["propositionDigest"],
                                "assessmentId": proposal["mapping"]["assessmentId"],
                                "assessmentResultDigest": proposal["assessmentResultDigest"],
                                "sourceDigests": proposal["mapping"]["sourceDigests"],
                                "dependencyDigests": proposal["mapping"]["dependencyDigests"],
                                "evidence": proposal["mapping"]["evidence"], **saved}
        return result, {}
    except (Refusal, ValueError, KeyError, TypeError, AttributeError, OSError):
        return dict(unknown, reason="MAPPING_RECEIPT_INVALID_OR_STALE"), {}


# ---- allowlist ----------------------------------------------------------------------------------------------------

def op_executor_report(ex, request, given):
    p = params(given, optional={"hours": integer(1, 168), "sampleLimit": integer(1, 200)})
    run = ex.tools.run("legal-factory-remote.py", "--remote", ex.remote, "--main", ex.main_ref, "report",
                       "--hours", str(p.get("hours", 6)), "--sample-limit", str(p.get("sampleLimit", 100)))
    report = json.loads(tool_output(run, "executor report"))
    return report, {"executor-report.json": pretty(report)}


def op_defect_report(ex, request, given, *, request_commit=None):
    """Report a reproducible operational defect without changing a legal claim.

    Only own requests present at the pinned request-branch commit can be cited.
    Missing responses may be reported, but are explicitly distinguished from
    an authenticated executor response. All evidence is locator-only.
    """
    def issue_numbers(value, name):
        if (not isinstance(value, list) or not 1 <= len(value) <= 20
                or any(type(n) is not int or not 1 <= n <= 2 ** 31 - 1 for n in value)
                or len(set(value)) != len(value)):
            raise invalid(f"{name} must list 1 to 20 distinct issue numbers")
        return value

    def redacted_text(limit):
        def check(value, name):
            value = text(limit)(value, name)
            if re.search(r"https?://|github_pat_|gh[pousr]_|-----BEGIN|bearer\s+", value, re.IGNORECASE):
                raise invalid(f"{name} must contain redacted diagnostic text, not URLs or credentials")
            return value
        return check

    p = params(given, required={
        "component": pattern(re.compile(r"[a-zA-Z][a-zA-Z0-9.-]{1,63}"), "a Factory component or operation"),
        "defectKey": pattern(re.compile(r"[a-z0-9][a-z0-9-]{2,79}"), "a stable lowercase defect slug"),
        "title": redacted_text(120), "expected": redacted_text(600),
        "actual": redacted_text(600), "reproduction": redacted_text(800),
        "impact": redacted_text(400),
        "evidenceRequestIds": id_list(REQUEST_ID, "own Factory request IDs", high=5)},
        optional={"action": ("FIND", "REPORT"), "existingIssueNumber": integer(1, 2 ** 31 - 1),
                  "distinctFrom": issue_numbers})
    if p["component"] not in OPERATIONS and p["component"] not in {"executor", "workflow", "merge-queue"}:
        raise invalid("unknown affected Factory component")
    if p["component"] == "defects.report":
        # Reports may diagnose intake itself through the executor component,
        # but must not cite a recursive reporting request as sole evidence.
        raise invalid("use executor for defect-intake infrastructure problems")
    if "existingIssueNumber" in p and "distinctFrom" in p:
        raise invalid("choose an existing issue or explicitly distinguish possible duplicates, not both")
    if not isinstance(request_commit, str) or not re.fullmatch(r"[a-f0-9]{40}", request_commit):
        raise Refusal("FAILED", "DEFECT_EVIDENCE_UNAVAILABLE", "pinned request branch commit required")
    evidence = []
    for rid in sorted(p["evidenceRequestIds"]):
        if rid == request["requestId"]:
            raise invalid("a defect report cannot cite itself")
        path = f"{request_commit}:{REQUEST_DIR}/{rid}.json"
        size = ex.git("cat-file", "-s", path, check=False)
        if not size.isdigit() or int(size) > MAX_REQUEST_BYTES:
            raise invalid("evidence request not present on this session's pinned request branch")
        prior_raw = ex.git("show", path, check=False)
        # git() strips whitespace; validation of the envelope uses parsed JSON.
        # For a response digest comparison read the original blob bytes.
        prior = validate_request(prior_raw.encode(), rid + ".json", request["sessionId"])
        if prior["operation"] == "defects.report":
            raise invalid("cite the underlying Factory operation, not another defect report")
        receipt = ex.stored_response(rid)
        row = {"requestId": rid, "operation": prior["operation"], "status": "RESPONSE_NOT_OBSERVED",
               "requestCommit": request_commit}
        if receipt is not None:
            raw = subprocess.run(["git", "cat-file", "blob", path], cwd=ex.root,
                                 capture_output=True, env=git_env(), check=True).stdout
            if (receipt.get("requestId") != rid or receipt.get("sessionId") != request["sessionId"]
                    or receipt.get("operation") != prior["operation"] or receipt.get("requestSha256") != sha256(raw)
                    or receipt.get("status") not in STATUSES):
                raise Refusal("CONFLICT", "DEFECT_EVIDENCE_BINDING_MISMATCH",
                              "evidence response does not bind to the exact own request")
            row["status"] = receipt["status"]
            commit = receipt.get("execution", {}).get("executorCommit")
            if isinstance(commit, str) and re.fullmatch(r"[a-f0-9]{40}", commit):
                row["executorCommit"] = commit
            run_id = receipt.get("execution", {}).get("runId")
            if isinstance(run_id, str) and re.fullmatch(r"[0-9]{1,20}", run_id):
                row["runId"] = run_id
        evidence.append(row)
    if p["component"] in OPERATIONS and not any(e["operation"] == p["component"] for e in evidence):
        raise invalid("cite at least one own request for the affected operation")
    if os.environ.get("GITHUB_ACTIONS") != "true":
        raise Refusal("FAILED", "ISSUE_TRANSPORT_UNAVAILABLE", "issue intake runs only in hosted Actions")
    try:
        api = defect_intake.GitHub(ex.repository, os.environ.get("FACTORY_ISSUE_TOKEN"))
        result = defect_intake.intake(api, p, evidence)
    except defect_intake.IntakeError as error:
        raise Refusal("FAILED", str(error),
                      "issue intake could not establish a safe outcome; inspect duplicates before any new report") from None
    return result, {}


def issue_exclusions(value, name):
    if (not isinstance(value, list) or not 1 <= len(value) <= 100
            or any(type(v) is not int or not 1 <= v <= 2147483647 for v in value)
            or len(set(value)) != len(value)):
        raise invalid(f"{name} must list 1 to 100 distinct issue numbers")
    return value


def op_issue(ex, request, given):
    operation = request["operation"].split(".", 1)[1]
    required = {"issue": integer(1, 2147483647)}
    optional = {}
    if operation == "claim":
        optional["issue"] = required.pop("issue")
        optional["excludeIssues"] = issue_exclusions
    if operation in ("renew", "release", "submit"):
        required["fence"] = integer(1, 2147483647)
    if operation in ("claim", "renew"):
        optional["ttl"] = integer(60, claims.MAX_TTL)
    if operation == "submit":
        required.update(pullRequest=integer(1, 2147483647),
                        headSha=pattern(re.compile(r"[0-9a-f]{40}"), "a commit SHA"))
        optional["resolution"] = pattern(re.compile(r"(?:COMPLETE|PARTIAL)"), "COMPLETE or PARTIAL")
        optional["previousHeadSha"] = pattern(re.compile(r"[0-9a-f]{40}"), "a commit SHA")
    p = params(given, required, optional)
    ledger = issueclaims.IssueLedger(
        claims.GitBackend(ex.root, ex.remote, branch="legal-factory/issue-claims"), ex.now,
        base=ex.main_ref.removeprefix("refs/heads/"))
    if operation == "status":
        return ledger.status(p["issue"]), {}
    if "excludeIssues" in p and "issue" in p:
        raise invalid("excludeIssues is only available for automatic issue allocation")
    result = ledger.transition(operation, p.get("issue"), request["sessionId"], request["requestId"],
                               sha256(dumps(request)), fence=p.get("fence"), ttl=p.get("ttl", 3600),
                               pull_request=p.get("pullRequest"), head_sha=p.get("headSha"),
                               resolution=p.get("resolution", "COMPLETE"),
                               previous_head_sha=p.get("previousHeadSha"),
                               exclude_issues=p.get("excludeIssues", ()))
    if operation == "submit" and ledger.base == "main":
        issueadmission.after_submit(result["claim"], ledger.backend.read)
    return result, {}


OPERATIONS = {
    "issues.claim": (op_issue, "exclusive GitHub issue claim"),
    "issues.renew": (op_issue, "exclusive GitHub issue renew"),
    "issues.release": (op_issue, "exclusive GitHub issue release"),
    "issues.submit": (op_issue, "exclusive GitHub issue submit"),
    "issues.status": (op_issue, "exclusive GitHub issue status"),
    "defects.report": (op_defect_report, "find duplicate Factory defects and report operational evidence"),
    "mapping.discover": (op_mapping_discover, "discover verified candidates for manual semantic mapping"),
    "mapping.prepare": (op_mapping_prepare, "retain a digest-bound candidate mapping for independent review"),
    "mapping.verify": (op_mapping_verify, "authenticate a fenced independent semantic review and retain a receipt"),
    "mapping.evaluate": (op_mapping_evaluate, "evaluate an authenticated fresh mapping receipt without runtime activation"),
    "queue.build": (op_queue_build, "build the deterministic review queue"),
    "queue.preparePool": (op_prepare_pool, "prepare shared LR7-C packages without claiming them"),
    "claims.nextPrepared": (op_next_prepared, "allocate one prepared exclusive LR7-C REVIEWER package"),
    "packages.find": (op_packages_find, "find packages by proposition, register, priority, batch or open finding"),
    "packages.define": (op_packages_define, "define a package for explicit records (follow-up or spot check)"),
    "claims.claim": (op_claim, "claim a package as REVIEWER or IMPROVER; returns the fencing token"),
    "claims.renew": (op_renew, "renew a lease"),
    "claims.release": (op_release, "release a claim"),
    "claims.complete": (op_complete, "complete a claim; STALE if a member digest changed"),
    "claims.status": (op_status, "claim status, fences and own claims"),
    "claims.expire": (op_expire, "requeue expired leases"),
    "bundle.context": (op_bundle_context, "full legal context bundles per proposition"),
    "bundle.review": (op_bundle_review, "blind review bundle (or findings-only improver bundle)"),
    "source.passages": (op_source_passages, "original passages by ID"),
    "source.context": (op_source_context, "surrounding provisions, definitions, amendments and cross-references"),
    "source.dependencies": (op_source_dependencies, "discover candidate legal source dependencies"),
    "source.search": (op_source_search, "search the archived legal sources"),
    "source.acquire": (op_source_acquire, "queue approved legal source acquisition"),
    "source.acquire.status": (op_source_acquire_status, "read durable acquisition attempt status"),
    "source.candidate.read": (op_source_candidate_read, "locate original candidate artifact and digest"),
    "improvement.plan": (op_improvement_plan, "findings-only improvement routing for a package"),
    "remediation.plan": (op_remediation_plan, "explicit LR7-D rejected-record remediation routing"),
    "remediation.discover": (op_remediation_discover, "source-specific LR7-D reassessment discovery"),
    "submit.result": (op_submit_result, "validate and stage a review result or an improvement with corrections"),
    "reconciliation.define": (op_reconciliation_define, "pin exact current same-phase disagreement histories"),
    "reconciliation.evidence": (op_reconciliation_evidence, "prepare exact authoritative archive and passage bindings"),
    "submit.reconciliation": (op_submit_reconciliation, "stage independent fenced history reconciliation records"),
    "repair.prepare": (op_repair_prepare, "prepare up to ten immutable evidence binding repair proposals"),
    "repair.verify": (op_repair_verify, "validate and retain a receipt bound to a fenced published review"),
    "submit.repair": (op_submit_repair, "stage exact independently verified repair receipt"),
    "repair.report": (op_repair_report, "report authenticated main-tree repair coverage with bounded freshness checks"),
    "temporal.define": (op_temporal_define, "pin up to ten historical assessments for exclusive temporal verification"),
    "submit.temporal": (op_submit_temporal, "validate and stage exact independent temporal attestation payloads"),
    "validate.propositions": (op_validate_propositions, "schema, exact quotation, evidence and graph checks"),
    "validate.digests": (op_validate_digests, "current proposition digests"),
    "validate.results": (op_validate_results, "validate committed review results"),
    "validate.graph": (op_validate_graph, "relationship and register consistency"),
    "checks.precheck": (op_precheck, "the EVIDENCE and GRAPH check entries reviewers copy into results"),
    "checks.duplicates": (op_duplicates, "advisory duplicate candidates"),
    "checks.impact": (op_impact, "records affected by changed propositions or sources (drift)"),
    "checks.stale": (op_stale, "records with stale reviews or changed sources"),
    "publish.prepare": (op_publish_prepare, "build, check and push a pull-request branch from staged submissions"),
    "publish.sync": (op_publish_sync, "merge the latest main into a publication branch and re-run the checks"),
    "metrics.report": (op_metrics, "readiness, coverage, findings and progress metrics"),
    "executor.report": (op_executor_report, "durable executor backlog, latency and operation throughput"),
    "validate.schema": (op_validate_schema, "proposition contract check with structured diagnostics"),
    "validate.evidence": (op_validate_evidence, "per-evidence source, passage, quotation and date diagnostics"),
    "validate.proposition": (op_validate_proposition, "schema, evidence and graph diagnostics for 1 to 200 records"),
    "validate.branch": (op_validate_branch, "validate a branch or pull request's legal changes with main's code"),
    "validate.history": (op_validate_history, "review-history guard on a branch, or for inline corrections"),
    "source.coverage": (op_source_coverage, "Known legal source coverage and dependency blockers"),
    "quality.report": (op_quality_report_with_reuse, "LR7 quality projection: dimensions, relevance, conflicts and review status"),
    "retrieval.query": (op_retrieval_query, "LR7 retrieval: propositions by domain, mode, date, actor and quality"),
}

# Claim/submission transitions share a single writer. Publications read immutable accepted submissions and
# write distinct publication branches; a separate single-writer group protects publication markers/replay.
# Never run an all-lane worker concurrently with these two writer groups.
PUBLICATION = frozenset({"publish.prepare", "publish.sync"})
SERIALIZED = frozenset({"issues.claim", "issues.renew", "issues.release", "issues.submit", "issues.status",
                        "claims.claim", "claims.nextPrepared", "claims.renew", "claims.release", "claims.complete", "claims.expire",
                        "submit.result", "submit.temporal", "submit.reconciliation", "submit.repair", "defects.report"})
READ_ONLY = frozenset(OPERATIONS) - SERIALIZED - PUBLICATION
ISSUE_OPERATIONS = frozenset({"issues.claim", "issues.renew", "issues.release", "issues.submit", "issues.status"})
LANES = ("all", "read-only", "serialized", "publication", "issue", "core")


def dedicated_issue_lane():
    # The workflow definition comes from the pushed request commit. Older
    # definitions have no issue job; keep their original serialized routing
    # until refreshed. New definitions set this for every router and worker.
    return os.environ.get("FACTORY_DEDICATED_ISSUE_LANE") == "true"

# Only explicitly audited handlers that never need PDF extraction or evidence caches.
# Package definition performs advisory source/passage binding checks, so it
# requires the checked-out generated source registry and passage shards.
# executor.report reads Git metadata, immutable request/response blobs and the
# claim ledger; it never extracts archives or validates evidence.
# source.acquire reads only the dated manifests directly under docs/, which every sparse
# checkout of a docs/ subfolder contains; it refuses to answer if one is not checked out.
LIGHTWEIGHT_READ_ONLY = frozenset({"claims.status", "validate.digests",
                                   "source.acquire", "source.acquire.status", "source.candidate.read",
                                   "executor.report"})


def lightweight_read_only(raw):
    try:
        operation = json.loads(raw).get("operation") if len(raw) <= MAX_REQUEST_BYTES else None
    except (ValueError, AttributeError, UnicodeDecodeError):
        return False
    return isinstance(operation, str) and operation in LIGHTWEIGHT_READ_ONLY


def lane_of(raw):
    """The lane that answers a request: serialized for state-changing operations, read-only for everything else,
    including requests too malformed to name an operation (they are refused without touching shared state)."""
    try:
        operation = json.loads(raw).get("operation") if len(raw) <= MAX_REQUEST_BYTES else None
    except (ValueError, AttributeError, UnicodeDecodeError):
        operation = None
    if isinstance(operation, str):
        if operation in PUBLICATION:
            return "publication"
        if operation in ISSUE_OPERATIONS and dedicated_issue_lane():
            return "issue"
        if operation in SERIALIZED:
            return "serialized"
    return "read-only"

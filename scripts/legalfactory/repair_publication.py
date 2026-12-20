"""Append-only evidence repair publication records. Never authorize assessment reuse."""
import re

from . import protocol, queue

DIRECTORY = "docs/legal-knowledge/review/evidence-repairs"
ID = re.compile(r"er-[a-f0-9]{64}\Z")
REQUEST = re.compile(r"fr-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\Z")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def matches(regex, value):
    return isinstance(value, str) and bool(regex.fullmatch(value))


def validate_shape(record):
    """Check identity and non-authorizing contract, not trusted publication provenance."""
    from . import evidence_binding_repair as repair
    require(isinstance(record, dict) and set(record) == {
        "schemaVersion", "verificationRequestId", "proposalRequestId", "publicationBinding", "receipt"
    } and record["schemaVersion"] == "1.0.0", "invalid repair publication record")
    require(all(matches(REQUEST, record[k]) for k in ("verificationRequestId", "proposalRequestId")),
            "invalid repair request identity")
    binding, receipt = record["publicationBinding"], record["receipt"]
    require(isinstance(binding, dict) and set(binding) == {
        "submissionRequestId", "publicationRequestId", "fence", "reviewerSession", "verificationCommit"
    }, "invalid review publication binding")
    require(all(matches(REQUEST, binding[k]) for k in ("submissionRequestId", "publicationRequestId"))
            and matches(protocol.COMMIT, binding["verificationCommit"])
            and type(binding["fence"]) is int and binding["fence"] > 0
            and isinstance(binding["reviewerSession"], str) and bool(binding["reviewerSession"]),
            "invalid accepted review fence or identity")
    require(isinstance(receipt, dict) and set(receipt) == {
        "schemaVersion", "proposalId", "proposal", "verificationResultReference",
        "verificationResultSha256", "verificationReviewerSession", "verificationCompletedAt",
        "status", "assessmentReuseAuthorized", "findingClosureAuthorized", "repairId"
    }, "invalid repair receipt contract")
    require(receipt["schemaVersion"] == repair.VERSION
            and receipt["status"] == "INDEPENDENT_EQUIVALENCE_ATTESTED"
            and receipt["assessmentReuseAuthorized"] is False
            and receipt["findingClosureAuthorized"] is False
            and receipt["verificationReviewerSession"] == binding["reviewerSession"]
            and matches(protocol.SHA, receipt["verificationResultSha256"]), "invalid receipt or authorization")
    proposal = receipt["proposal"]
    require(isinstance(proposal, dict)
            and proposal.get("schemaVersion") == repair.VERSION
            and matches(re.compile(r"qa-[a-f0-9]{64}\Z"), proposal.get("assessmentId"))
            and matches(protocol.PROP_ID, proposal.get("propositionId"))
            and matches(protocol.SHA, proposal.get("propositionDigest"))
            and isinstance(proposal.get("technicalDefects"), list) and bool(proposal["technicalDefects"])
            and proposal.get("evidenceBlockers") == []
            and receipt["proposalId"] == repair.proposal_id(proposal), "invalid or blocked repair proposal")
    require(matches(ID, receipt["repairId"]) and receipt["repairId"] ==
            "er-" + queue.sha({k: v for k, v in receipt.items() if k != "repairId"}), "repair ID mismatch")
    return receipt["repairId"]


def path_for(record):
    return f"{DIRECTORY}/{validate_shape(record)}.json"


def revalidate(root, records):
    """Recompute exact proposal and receipt on the publication tree. Historical drift is not repair."""
    from . import evidence_binding_repair as repair
    for record in records:
        validate_shape(record)
    ids = sorted({r["receipt"]["proposal"]["assessmentId"] for r in records})
    inputs = repair.load_inputs_many(root, ids)
    for record in records:
        receipt = record["receipt"]
        proposal = receipt["proposal"]
        require(receipt == repair.verify(proposal, *inputs[proposal["assessmentId"]],
                                        receipt["verificationResultReference"]),
                "repair receipt no longer matches the exact evidence and review")

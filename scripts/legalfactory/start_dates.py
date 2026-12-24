"""Recognize a record that differs from an earlier revision only by an added, sourced start date (ADR 0058).

Pure function over one proposition. Nothing here trusts what an improver says about its change: the earlier revision is
rebuilt by removing the date, and the caller compares the digest of the result with the digest that was reviewed."""

START_DATES = ("entryIntoForce", "applicationFrom")
ALLOWED = {"verifiedOn", "publication", "applicationUntil", *START_DATES}
# Not part of the digest, so a reference in them cannot keep date evidence in the rebuilt revision.
UNBOUND = {"review", "secondOpinions", "schemaVersion", "priority", "lifecycle"}


def _evidence_ids(value):
    """Every evidence ID that `value` refers to, at any depth."""
    if isinstance(value, dict):
        own = value.get("evidenceIds")
        out = set(own) if isinstance(own, list) else set()
        return out.union(*(_evidence_ids(v) for k, v in value.items() if k != "evidenceIds"))
    if isinstance(value, list):
        return set().union(*(_evidence_ids(v) for v in value))
    return set()


def without_start_date(proposition):
    """The proposition without `legalValidity` and without evidence that only `legalValidity` cites, or None when the
    dates do more than state a start: an end date, repeal, interval or transitional rule needs the full review."""
    validity = proposition.get("legalValidity")
    if not isinstance(validity, dict) or not set(validity) <= ALLOWED:
        return None
    if not any((validity.get(k) or {}).get("status") == "KNOWN" for k in START_DATES):
        return None
    if (validity.get("applicationUntil") or {}).get("status") == "KNOWN":
        return None
    base = {k: v for k, v in proposition.items() if k != "legalValidity"}
    dated = _evidence_ids(validity)
    used = _evidence_ids({k: v for k, v in base.items() if k not in UNBOUND | {"evidence"}})
    base["evidence"] = [e for e in base.get("evidence", []) if e["id"] in used or e["id"] not in dated]
    return base

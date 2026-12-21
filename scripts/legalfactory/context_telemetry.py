"""Advisory context telemetry from accepted, request-digest-bound Factory receipts.

A preparation warning is not a blocked reviewer. An accepted blocked item is
not proof that its session stopped, and a subsequent review is not legal approval.
No source excerpts, free-text reasons or session identifiers are reported.
"""
import collections
import datetime
import re

from . import claims

BLOCK_REASON_PREFIX = "LEGISLATIVE_CONTEXT_INCOMPLETE:"
PROP = re.compile(r"lk-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}")
DIGEST = re.compile(r"[a-f0-9]{64}")
CONTEXT_STATES = {"CONTEXT_INCOMPLETE", "SOURCE_MISSING"}
KNOWN_STATES = CONTEXT_STATES | {"READY_FOR_REVIEW", "INDEPENDENCE_BLOCKED", "CHECKS_UNVERIFIED"}


def member_key(pid, digest):
    if isinstance(pid, str) and PROP.fullmatch(pid) and isinstance(digest, str) and DIGEST.fullmatch(digest):
        return pid, digest
    return None


class ContextTelemetry:
    """Collect a bounded sample; callers must first verify the original request SHA."""

    def __init__(self):
        self.events = {}

    def observe(self, request, response, published):
        if (response.get("status") != "OK" or request.get("requestId") != response.get("requestId")
                or request.get("operation") != response.get("operation")
                or request.get("sessionId") != response.get("sessionId")
                or not isinstance(request.get("sessionId"), str)):
            return
        operation = response.get("operation")
        result = response.get("result")
        if not isinstance(result, dict):
            return
        session = request["sessionId"]
        rid = request["requestId"]
        if operation in {"claims.claim", "claims.nextPrepared"}:
            claim, prepared = result.get("claim"), result.get("preparedReview")
            if (result.get("replayed") is not False or result.get("leaseUsable") is not True
                    or not isinstance(claim, dict) or claim.get("role") != "REVIEWER"
                    or claim.get("session") != session or not isinstance(prepared, dict)
                    or prepared.get("packageId") != claim.get("packageId")):
                return
            states = prepared.get("states")
            members = claim.get("members")
            if (not isinstance(states, list) or not states or any(s not in KNOWN_STATES for s in states)
                    or not isinstance(members, list) or not members):
                return
            keys = [member_key(m.get("id"), m.get("digest")) for m in members]
            if None in keys or len(set(keys)) != len(keys):
                return
            ref = prepared.get("requestId")
            if not isinstance(ref, str):
                return
            self.events[rid] = (published, "allocation", session, {
                "members": tuple(sorted(keys)), "states": set(states), "reference": ref})
        elif operation == "submit.result":
            submitted = request.get("parameters", {}).get("result", {})
            if (not isinstance(submitted, dict) or submitted.get("phase") not in {"INITIAL_REVIEW", "FINAL_REVIEW"}
                    or submitted.get("phase") != result.get("phase")
                    or submitted.get("packageId") != result.get("packageId")
                    or submitted.get("actor", {}).get("sessionId") != session
                    or submitted.get("actor", {}).get("role") != "REVIEWER"
                    or result.get("reviewerSession") != session
                    or not isinstance(submitted.get("items"), list)
                    or not isinstance(submitted.get("blocked"), list)):
                return
            reviewed = set()
            blocked, unbound, other = [], 0, 0
            for item in submitted["items"]:
                key = member_key(item.get("propositionId"), item.get("inputSha256"))
                if key:
                    reviewed.add(key)
            for item in submitted["blocked"]:
                reason = item.get("reason")
                if not (isinstance(reason, str) and reason.startswith(BLOCK_REASON_PREFIX)
                        and reason[len(BLOCK_REASON_PREFIX):].strip()):
                    other += 1
                    continue
                key = member_key(item.get("propositionId"), item.get("inputSha256"))
                if key is None:
                    unbound += 1
                else:
                    blocked.append(key)
            self.events[rid] = (published, "submission", session, {
                "reviewed": reviewed, "blocked": blocked, "unbound": unbound, "other": other})

    def report(self):
        allocations = 0
        warning_allocations = 0
        warning_sessions, warning_members, blocked_sessions = set(), set(), set()
        state_counts = collections.Counter()
        incomplete_preparations, ready_preparations = {}, {}
        last_block, last_review = {}, {}
        submissions = reviewed_items = blocked_items = unbound = other = 0
        for published, kind, session, event in self.events.values():
            if kind == "allocation":
                allocations += 1
                for state in event["states"]:
                    state_counts[state] += 1
                members, ref = event["members"], event["reference"]
                if event["states"] & CONTEXT_STATES:
                    warning_allocations += 1
                    warning_sessions.add(session)
                    warning_members.update(members)
                    refs = incomplete_preparations.setdefault(members, {})
                    refs[ref] = min(refs.get(ref, published), published)
                elif event["states"] == {"READY_FOR_REVIEW"}:
                    refs = ready_preparations.setdefault(members, {})
                    refs[ref] = max(refs.get(ref, published), published)
            else:
                submissions += 1
                reviewed_items += len(event["reviewed"])
                blocked_items += len(event["blocked"]) + event["unbound"]
                unbound += event["unbound"]
                other += event["other"]
                if event["blocked"] or event["unbound"]:
                    blocked_sessions.add(session)
                for key in event["blocked"]:
                    last_block[key] = max(last_block.get(key, published), published)
                for key in event["reviewed"]:
                    last_review[key] = max(last_review.get(key, published), published)
        # Exact same proposition digest, strictly later receipt publication.
        # Ties are ambiguous; never assert recovery on equal Git timestamps.
        recovered = {key for key, at in last_block.items() if last_review.get(key, at) > at}
        # Preparation recovery is a mechanical observation, not verified legal completeness.
        refreshed = sum(any(new != old and ready_at > incomplete_at
                            for old, incomplete_at in refs.items()
                            for new, ready_at in ready_preparations.get(members, {}).items())
                        for members, refs in incomplete_preparations.items())
        denominator = reviewed_items + blocked_items + other
        return {
            "preparedReviewerAllocationsObserved": allocations,
            "allocationsWithContextWarnings": warning_allocations,
            "allocationStates": dict(sorted(state_counts.items())),
            "distinctSessionsAllocatedWithContextWarnings": len(warning_sessions),
            "distinctMemberDigestsInWarningPackages": len(warning_members),
            "memberDigestSetsWithLaterReadyPreparation": refreshed,
            "acceptedReviewSubmissionsObserved": submissions,
            "acceptedReviewedItems": reviewed_items,
            "reportedContextBlockedItems": blocked_items,
            "reportedContextBlockedItemsWithoutDigest": unbound,
            "otherOrUnclassifiedBlockedItems": other,
            "distinctSessionsReportingContextBlockers": len(blocked_sessions),
            "distinctContextBlockedMemberDigests": len(last_block),
            "contextBlockedMemberDigestsWithLaterAcceptedReview": len(recovered),
            "contextBlockedMemberDigestsWithoutLaterObservedReview": len(last_block) - len(recovered),
            "contextBlockedItemFraction": round(blocked_items / denominator, 6) if denominator else None,
            "currentlyStoppedAgents": None,
            "actualReviewSecondsLost": None,
            "coverage": "Bounded digest-bound accepted receipt sample; counts are not fleet totals. "
                        "A package warning can affect only some members. Unclassified legacy reasons remain unknown. "
                        "Later accepted review is recovery of observed review work, not legal approval. "
                        "No heartbeat or measured agent idle time is available.",
        }


def live_review_claims(ledger, now):
    """Pinned ledger snapshot; a renewal is not an agent heartbeat.

    Do not infer agent liveness, reallocate work or treat warning flags as
    reviewer-reported blockers. Count active leases separately from expired ones.
    """
    def epoch(value):
        if not isinstance(value, str):
            return None
        try:
            dt = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
            return dt.timestamp() if dt.tzinfo is not None else None
        except (ValueError, OverflowError):
            return None

    live, warned, unknown, blind, aged, expired = [], [], [], [], [], 0
    warning_ages = []
    for claim in ledger["claims"]:
        if claim.get("role") != "REVIEWER" or not claim.get("exclusiveLR7C"):
            continue
        if claim.get("state") not in claims.ACTIVE:
            continue
        expires = epoch(claim.get("expiresAt"))
        if expires is None:
            continue
        if expires <= now:
            expired += 1
            continue
        live.append(claim)
        prepared = claim.get("preparedPool")
        states = prepared.get("states") if isinstance(prepared, dict) else None
        has_warning = False
        if not isinstance(states, list) or not states:
            unknown.append(claim)
        else:
            if "INDEPENDENCE_BLOCKED" in states:
                blind.append(claim)
            if CONTEXT_STATES.intersection(states):
                warned.append(claim)
                has_warning = True
        last = epoch(claim.get("heartbeatAt"))
        if last is not None and last <= now:
            age = now - last
            aged.append(age)
            if has_warning:
                warning_ages.append(age)
    return {
        "ledgerRevision": ledger["revision"],
        "liveExclusiveLR7CReviewerClaims": len(live),
        "distinctLiveReviewerSessions": len({c["session"] for c in live}),
        "liveAssignedMemberCount": sum(len(c["members"]) for c in live),
        "liveClaimsWithPreparationContextWarnings": len(warned),
        "liveClaimsWithUnknownPreparationState": len(unknown),
        "liveClaimsWithIndependenceWarnings": len(blind),
        "liveWarningMemberCount": sum(len(c["members"]) for c in warned),
        "expiredButNotTransitionedReviewerClaims": expired,
        "leaseActivityAgeSamples": len(aged),
        "liveClaimsWithoutLeaseActivityFor30Minutes": sum(age >= 1800 for age in aged),
        "liveWarningClaimsWithoutLeaseActivityFor30Minutes": sum(age >= 1800 for age in warning_ages),
        "oldestLeaseActivityAgeSeconds": round(max(aged), 2) if aged else None,
        "currentlyStoppedAgents": None,
        "coverage": "Pinned ledger, exclusive LR7-C reviewer leases only. Preparation flags are historical "
                    "at allocation; lease activity is acquisition or renewal, not a model heartbeat. "
                    "No inference of agent inactivity or legal completeness.",
    }

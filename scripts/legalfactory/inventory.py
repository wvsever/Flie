"""LR7-A read-only inventory of formally REJECTED propositions (quality-dimensions.md, "Legacy rejection reconciliation").

Pins the base commit and every record's current digest, priority, lifecycle, decision and notes, and adds a
mechanical *triage suggestion* of the rejection reason from the decision notes. A suggestion is never a legal finding,
never an approval and never changes a record; only an independent assessment (quality.py) verifies a category.
Unmatched or ambiguous notes stay UNKNOWN. Deterministic: no clock, no network, no model calls."""
import collections
import json
import re

from . import quality
from .priority import ORDER

INVENTORY_VERSION = "1.0.0"
OUTPUT = "docs/legal-knowledge/review/quality/rejected-inventory.json"

# Ordered cues: (category, label, regex). Every matching category is recorded; a single matching category is the
# suggestion, several distinct categories make the suggestion AMBIGUOUS (reported as UNKNOWN).
CUES = [
    ("EVIDENCE_DEFECT", "quotation or source defect",
     r"\b(does not match|do not match|not (?:found|present) in the (?:saved|archived)|misquot|quote is (?:wrong|inexact|incorrect)"
     r"|could not be (?:read|verified|found)|not archived|source (?:is )?missing|extraction (?:error|garbled))"),
    ("INCORRECT_INTERPRETATION", "interpretation defect",
     r"\b(misread|misstat|incorrect(?:ly)?|wrong(?:ly)?|overstat|not what the text says|the text does not (?:say|require|impose)"
     r"|inaccurate|mischaracteri)"),
    ("DUPLICATE", "duplicate", r"\b(duplicat|already covered by|same (?:rule|duty|claim) as|repeats? (?:proposition|lk-))"),
    ("COMPOUND", "compound", r"\b(compound|should be split|several separate (?:duties|obligations))"),
    ("HISTORICAL_ONLY", "historical",
     r"\b(long[- ]past|past (?:start|transitional|application)? ?dates?|expired|no longer applies|repealed|historical|lapsed"
     r"|transitional (?:rule|period) (?:that )?ended|ended in \d{4})"),
    ("NON_SUBSTANTIVE", "non-substantive",
     r"\b(terminolog|only (?:renumber|reword|rename|moves?)|quorum|internal (?:procedure|rule|organisation|voting)"
     r"|empowers? (?:the )?(?:King|Government|Minister|Commission)|only empowers|power to the (?:King|Government)"
     r"|citation|entry into force of the (?:act|decree) itself|editorial)"),
    ("ACTOR_OUTSIDE_DOMAIN", "actor outside the company",
     r"\b(binds? (?:only )?(?:the )?(?:authorit|administration|King|Government|Member States?|Commission|manufacturer|"
     r"supplier|importer|operator|institution|municipal|notified bod|reporter|certif|distributor)|"
     r"(?:manufacturer|supplier|importer)s?(?:'| and)? |type[- ]approval|placing on the market|placed on the market|"
     r"places? (?:on|it on) the market|addressed to (?:the )?authorit|officials?\b|for the operator of|duty falls on|"
     r"binds? (?:only )?(?:those|the|national|network|recognised|participants)|binds others|binds only|"
     r"(?:for|on) the (?:Agency|agency|minister|Minister|Government|authority), not|not (?:for )?the contractor|"
     r"operators? only|expert)"),
    ("OUTSIDE_PRODUCT_SCOPE", "outside the product domain",
     r"\b(of no use to|gives? (?:a|the) company (?:running Flie )?nothing|not (?:relevant|applicable) to (?:a|the) "
     r"(?:construction|company)|does not (?:use|do|operate|perform)|never done by|outside (?:the )?(?:scope|EPB entry)|"
     r"outside the register entry|not (?:for )?a (?:construction |field-service )?company|is not one|which a construction company is not)"),
]
_COMPILED = [(c, label, re.compile(rx, re.I)) for c, label, rx in CUES]
# Relevance-only categories that commonly co-occur; together they still suggest one relevance reason.
_RELEVANCE = {"OUTSIDE_PRODUCT_SCOPE", "ACTOR_OUTSIDE_DOMAIN", "NON_SUBSTANTIVE", "HISTORICAL_ONLY"}
_DEFECTS = {"EVIDENCE_DEFECT", "INCORRECT_INTERPRETATION", "DUPLICATE", "COMPOUND"}
QUOTE_OK = re.compile(r"\b(quotes? (?:is |are )?(?:exact|accurate|correct)|quoted (?:exactly|correctly)|quotes? match"
                      r"|quote matches|is quoted correctly|are quoted exactly)", re.I)


def suggest(notes):
    """(suggested category, matched categories, quotation confirmed by the original reviewer's notes)."""
    text = " ".join(str(notes or "").split())
    matched = [c for c, _, rx in _COMPILED if rx.search(text)]
    quote_ok = bool(QUOTE_OK.search(text))
    defects = [c for c in matched if c in _DEFECTS]
    # "the quote is exact" next to a relevance reason is not a defect cue that the note retracts
    if defects:
        category = defects[0] if len(set(defects)) == 1 and not (set(matched) & _RELEVANCE) else "UNKNOWN"
        if category == "UNKNOWN" and len(set(defects)) == 1 and not quote_ok:
            category = defects[0]
    elif matched:
        relevance = [c for c in matched if c in _RELEVANCE]
        # precedence among relevance reasons: the most specific reason first
        for c in ("NON_SUBSTANTIVE", "HISTORICAL_ONLY", "ACTOR_OUTSIDE_DOMAIN", "OUTSIDE_PRODUCT_SCOPE"):
            if c in relevance:
                category = c
                break
    else:
        category = "UNKNOWN"
    return category, matched, quote_ok


def build(snap, projection=None, base_commit=None):
    """The inventory dict. snap: queue snapshot; projection: quality.project_corpus output (verified categories)."""
    rows = []
    for pid in sorted(snap["records"]):
        rec = snap["records"][pid]
        if rec["status"] != "REJECTED":
            continue
        review = snap["raw"][pid].get("review") or {}
        category, matched, quote_ok = suggest(review.get("notes"))
        q = (projection or {}).get(pid) or {}
        rej = q.get("rejection") or {}
        rows.append({
            "id": pid, "digest": rec["digest"], "priority": rec["gatePriority"], "lifecycle": rec["lifecycle"],
            "decision": {"reviewer": review.get("reviewer"), "reviewedOn": review.get("reviewedOn"),
                         "bindsCurrentDigest": review.get("propositionSha256") == rec["digest"]},
            "regulatoryIds": rec["regulatoryIds"],
            "suggestion": {"category": category, "cues": matched, "quotationConfirmedInNotes": quote_ok},
            "verified": {"category": rej.get("category", "UNKNOWN"), "verified": bool(rej.get("verified")),
                         "legalDefect": rej.get("legalDefect"), "assessments": rej.get("sources", [])},
            "factoryReady": rec["ready"], "sourceDrift": bool(rec["sourceDrift"]),
        })
    by = collections.Counter
    out = {
        "inventoryVersion": INVENTORY_VERSION, "baseCommit": base_commit,
        "note": "Triage suggestions are mechanical readings of the formal decision notes, never legal findings or "
                "approvals. Only independent assessments verify a category. Original REJECTED decisions are unchanged.",
        "counts": {
            "rejected": len(rows),
            "byPriority": {k: v for k, v in sorted(by(r["priority"] for r in rows).items(), key=lambda kv: ORDER.index(kv[0]))},
            "suggested": dict(sorted(by(r["suggestion"]["category"] for r in rows).items())),
            "verified": dict(sorted(by(r["verified"]["category"] for r in rows if r["verified"]["verified"]).items())),
            "verifiedRecords": sum(1 for r in rows if r["verified"]["verified"]),
            "unknownAfterVerification": sum(1 for r in rows if not r["verified"]["verified"]
                                            and r["suggestion"]["category"] == "UNKNOWN"),
            "decisionBindsCurrentDigest": sum(1 for r in rows if r["decision"]["bindsCurrentDigest"]),
        },
        "records": rows,
    }
    return out


def dumps(inventory):
    return (json.dumps(inventory, ensure_ascii=False, sort_keys=True, indent=1) + "\n").encode()


def categories():
    return list(quality.REJECTION_CATEGORIES)

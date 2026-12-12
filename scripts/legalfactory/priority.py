"""Review priority by product relevance (orchestration.md), derived from regulatory register links.

A proposition's own `priority` field (schema 1.2.0) overrides the derived value for ordering review work
(`priority_of`), but never lowers the readiness gate (`gate_priority`: the stricter of explicit and derived).
Priority is never a judgment of legal severity or applicability."""

REG = {
    # P0: attendance, declaration of works, withholding and chain liability, PC 124 pay and working time
    "REG-2c4bad74-a7af-4510-89b3-81d0c6065a48": "P0",  # CIAW and CIaO attendance
    "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819": "P0",  # Declaration of works and Catena
    "REG-d2071c64-671b-403c-ba2f-cf46b0781181": "P0",  # Invoice withholding and joint liability (RSZ/RSVZ/fiscal)
    "REG-f8914123-76ae-408a-ad42-755998d8c635": "P0",  # Employment, PC 124 and mobility (pay, working time)
    # P1: holidays and unemployment, safety, subcontracting, invoicing, privacy, contracts
    "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd": "P1",
    "REG-780d9ef1-f339-41fe-8732-1c158757b304": "P1",
    "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2": "P1",
    "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740": "P1",
    "REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66": "P1",
    "REG-632154b9-1590-46b5-90ea-d48b126b1246": "P1",
    "REG-019a5498-2f02-43db-8529-6529811af2ee": "P1",
    "REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd": "P1",
    "REG-600e2dda-9c52-4d23-9743-554e20fddcca": "P1",
    "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4": "P1",
    "REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d": "P1",
    "REG-96ac678f-1845-4ae9-9916-89baa3ad985f": "P1",
    "REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9": "P1",  # Construction disputes: interim measures, penalty payments, expertise
    # P2: environment, permits, soil, waste, energy, subsidies and site-level regional rules
    "REG-21d350fa-36ce-433c-9ee8-9e67afa27362": "P2",
    "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c": "P2",
    "REG-1cc2f949-a294-424f-92f2-1da01744e317": "P2",
    "REG-13bb05c1-4dc9-4261-abea-04c747b06c05": "P2",  # Flanders soil investigation and remediation duties
    "REG-a72cab9c-7b96-411c-93f5-a0770ae45bca": "P2",
    "REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a": "P2",
    "REG-156e4988-c82a-4661-955d-4c6d0841d0a4": "P2",
    "REG-a369e077-a654-4e3f-b307-d2831aaaa87f": "P2",
    "REG-4819b631-7f3c-4896-8dbc-69b6f477665c": "P2",
    "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b": "P2",
    "REG-7fa5f48d-be81-400a-8c53-247abdcbb326": "P2",
    "REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc": "P2",
    "REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62": "P2",
    # P3: product, chemical, machinery, installation and vehicle technical rules; supporting research
    "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8": "P3",
    "REG-8e5fec06-2c21-4866-a437-72607cea98c9": "P3",
    "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4": "P3",
    "REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067": "P3",
    "REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46": "P3",
    "REG-e969177c-6815-4727-8dd5-6e1d6b6f2274": "P3",
    "REG-08eb28ef-900f-4ffa-bde0-51784be06bad": "P3",
    "REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7": "P3",
    "REG-dc47db23-f224-4393-98da-28d731891051": "P3",
}
ORDER = ("P0", "P1", "P2", "P3", "UNKNOWN")


def priority_of(proposition):
    """(level, rationale, derived). Explicit 1.2.0 `priority` wins; else the highest level of its register links."""
    own = proposition.get("priority")
    if isinstance(own, dict) and own.get("level") in ORDER:
        return own["level"], own.get("rationale", ""), False
    levels = sorted((REG[r], r) for r in proposition.get("regulatoryIds", []) if r in REG)
    if not levels:
        return "UNKNOWN", "no regulatory register link with a mapped priority", True
    level, reg = levels[0]
    return level, f"derived from register link {reg}", True


def _derived(proposition):
    levels = sorted(REG[r] for r in proposition.get("regulatoryIds", []) if r in REG)
    return levels[0] if levels else "UNKNOWN"


def gate_priority(proposition):
    """Level the readiness gate applies: the stricter (lower P-number) of the explicit and the derived level.
    UNKNOWN never overrides a derived level, and an explicit level never lowers the gate (ADR 0058, decision 4)."""
    own = proposition.get("priority")
    explicit = own["level"] if isinstance(own, dict) and own.get("level") in ORDER else "UNKNOWN"
    return min(explicit, _derived(proposition), key=ORDER.index)

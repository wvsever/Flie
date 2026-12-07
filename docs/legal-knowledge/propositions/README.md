# Authored legal research propositions

Each JSON file is a source-backed research proposition, not a regulatory rule. See the [schema](../proposition.schema.json) and [review workflow](../README.md#from-candidate-signals-to-reviewed-research-propositions).

| Proposition | Status |
|---|---|
| [GIPOD user registration timing](lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b.json) | PROPOSED |
| [GIPOD update after a change in information](lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac.json) | PROPOSED |

Create a UUID v4 prefixed with lk- for each new proposition. Set review to null until the separate research review has been recorded. Never use an empty exceptions list to assert absence of exceptions. Keep raw quotes in the source language. Use the existing regulatory register for authoritative project interpretations and effective dates. Do not copy unreviewed propositions into application code.

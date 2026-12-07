# Authored legal research propositions

Each JSON file is a source-backed research proposition, not a regulatory rule. See the [schema](../proposition.schema.json) and [review workflow](../README.md#from-candidate-signals-to-reviewed-research-propositions).

| Proposition | Status |
|---|---|
| [GIPOD user registration timing](lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b.json) | PROPOSED |
| [GIPOD update after a change in information](lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac.json) | PROPOSED |
| [AREI amendment removes specified domestic residual-current device sealing provisions](lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a.json) | PROPOSED |
| [AREI conforming installation conformity report records endorsed plans and next visit deadline](lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85.json) | PROPOSED |
| [AREI conforming periodic control report records renewed endorsement of plans](lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9.json) | PROPOSED |
| [Brussels LEZ authority designation changes to Atlas.brussels fiscal services](lk-79580889-f2a1-4f41-9581-ad14854a4f64.json) | PROPOSED |
| [Brussels LEZ article 7 terminology amended in Dutch and French](lk-017923ae-3e37-4479-a166-ff289ba72610.json) | PROPOSED |

Create a UUID v4 prefixed with lk- for each new proposition. Set review to null until the separate research review has been recorded. Never use an empty exceptions list to assert absence of exceptions. Keep raw quotes in the source language. Use the existing regulatory register for authoritative project interpretations and effective dates. Do not copy unreviewed propositions into application code.

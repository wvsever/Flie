# Legal source coverage reporting

ADR 0061 diagnostic projection. Run the existing quality-assessment command with an explicit date and evidence validation, then:

    python3 scripts/legal-factory.py source-coverage --projection /tmp/lr7/quality-projection.json --output /tmp/source-coverage

Remote Factory operation: `source.coverage` with `{"asOf":"2026-12-15","validateEvidence":true}`. Returns JSON and Markdown artifacts. CI consumes the existing evidence-validated LR7-D projection and reuses a content-addressed passage-count cache. No changes to the archive, assessment history or readiness gates.

All percentages have explicit populations; zero denominators return null. An exact NUMAC or CELEX publisher identifier is counted once; unidentifiable records remain unknown. Source rows, versions and instruments are distinct units. Downloaded means registered copy present, indexed means matching registered digest and passage count; it does not certify legal force. Explicit passage review outcomes must match a current proposition digest and source snapshot, and BLOCKED does not count as reviewed. Primary evidence coverage requires a current authoritative evidence binding, PASS and COMPLETE. The amendment and implementing-link indicators measure existing proposition graph links, not completeness of a legislative chain. Neither an empty graph nor 100% measured coverage establishes legal completeness.

Cross-date temporal coverage counts assessments actually reusable across dates, not all potential valid intervals. Conflict and blocker counts represent recorded observations on current digests, not independently established absence of defects. The priority list reports directly affected and potentially dependent propositions separately; unidentified source labels remain unresolved and are not merged by title similarity. Construction and candidate-sector populations depend on LR7 relevance classifications, not guessed subject matter.

Limitations: NUMAC and CELEX extraction is intentionally conservative; other official identifier systems need verified mappings. Until source dependency discovery and granular blocker metadata are available, missing source/version bindings and existing relationship links are proxies; source-level amendment-chain completeness and implementing-legislation completeness remain UNKNOWN. No assertion is made that all applicable legislation has been found.

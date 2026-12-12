# Acquisition retry handoff — 12 December 2026

[Original acquisition run](https://github.com/wvsever/Flie/actions/runs/47888290821) · [Original artifact](https://github.com/wvsever/Flie/actions/runs/47888290821/artifacts/16089663133) · [Retry manifest](legal-acquisition-retry-2026-12-07.json)

Reconciled against main `6e6a2f3eaf72a97bc7c36907c6b818dd05e721bd`. Three targets are already archived and extracted on main: `eu-waste-shipment-regulation-2024-1157`, `public-procurement-award-royal-decree-2017-04-18` and `fps-employment-accident-record-model-i-6-1`. Do not duplicate these. The obsolete PDF and DOCX acquisition experiments have been removed from this PR; the narrowly scoped Cellar HTTPS redirect and content negotiation fixes remain.

The five remaining HTML files were recovered from the original artifact, SHA-256 and length checked against its report, and screened for document identity using their displayed title and text. The four EU documents are English original Official Journal versions, not asserted to be current consolidations. The Wallex document matches the procurement remedies Act of 17 June 2013 in French. This is a limited acquisition review, not a provision-level legal review or approval for permanent import. The Wallex HTML includes website scripts: archive only after the normal security/reuse checks and safe-content review.

| Candidate | Bytes | SHA-256 |
|---|---:|---|
| `eu-directive-2024-869` | 97616 | `a404d65e0ac04103d6757bc19e34373da3377054a64f9e4d1d5d7822c335160d` |
| `eu-asbestos-directive-2023-2668` | 145955 | `b300c20134dfcb99ebf9ca3f48bd4f553fb66c164aa35c96333dfeb814396f0b` |
| `eu-building-energy-directive-2024-1275` | 669647 | `f3a12984a6ea227b1618e6dc15e4c9320f91d448215636ac9780d845d004536a` |
| `eu-ecodesign-regulation-2024-1781` | 822919 | `6437b8c619c6fb7731f5feb15be11243f2ed6fe69795e5bfe3a7ea94058733bf` |
| `public-procurement-remedies-act-2013` | 238753 | `05613e012b8c8b3930e41e6451c175411e683597a46f45080abd18de002db423` |

The existing read-only workflow can recreate candidate files if the original artifact expires. Compare any recreated bytes with the original hashes; differences require review. The acquisition report is not an authoritative source register. Do not mark the five documents saved or alter propositions or generated indexes until permanent copies are verified and registered through the normal archive procedure. No extraction pipeline changes are included here.

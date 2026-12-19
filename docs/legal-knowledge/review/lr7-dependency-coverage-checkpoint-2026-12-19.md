# LR7 legislative dependency coverage checkpoint — 19 December 2026

Independent diagnostic and acquisition-candidate handoff, not a quality assessment or a temporal attestation. No proposition, claim, finding, retrieval classification or Factory contract is changed.

## Reproducible baseline

Factory [run 50490562413](https://github.com/wvsever/Flie/actions/runs/50490562413) executed against `e1971056362024c2b005d8ae8ee82d06a2843d5e`, request commit `a5903d8406aca2e7496b4680f49b119b4b6bcf92`. All four requests returned OK. Canonical coverage [response](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-51eb781a-54b3-4f01-8b64-121926190001.json); coverage JSON SHA-256 `7bc93a758603e386bf2e3f3b82718f8fd559ca8ad5e837a71f0411119e57147f`. Corpus digest `501fac5a656ce1a06484daf74dc0f424cae64b62fc43b64c1dbf846737f269b3`.

| Metric | Baseline |
|---|---:|
| Recorded propositions | 8,502 |
| Source-blocked propositions | 4,216 |
| Unknown blocker state | 4,286 |
| Registered source rows | 1,353 |
| Confirmed distinct authoritative instrument identifiers | 377 |
| Downloaded / indexed source rows | 1,347 / 1,339 |
| Reviewed indexed passages | 3,021 / 165,587 |
| Recorded dependency pairs | 631 / 650 |
| Explicit unresolved references | 19 |
| Recorded amendment pairs | 3 / 3 |
| Recorded implementing pairs | 5 / 7 |

Unresolved references: 16 DEPENDS_ON, 1 EXCEPTION_TO, 2 IMPLEMENTS. No missing proposition targets reported. These counts describe the recorded graph, not the unknown universe of applicable legislation. A complete recorded graph cannot establish legal completeness. The source-discovery requests [0002](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-51eb781a-54b3-4f01-8b64-121926190002.json) and [0003](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-51eb781a-54b3-4f01-8b64-121926190003.json) returned 2,766 and 7,100 candidate edges, 1,432 and 3,068 diagnostics, respectively. Neither counts verified legal relationships or distinct defects.

## Targeted handoff

Reconciled main `5903ab46e39c3525a36e51c2aeb2434a19d3eefb` and 22 open PRs, particularly #828 (Dimona source reviews), #831 (timeline candidates), #834 (restoration prioritization), #836 (amendment impact), and #841 (assessment restoration). The original P0/P1 cohort has 96 pinned IDs; 33 were under active claims at ledger revision 752. Avoid duplicating active temporal/reassessment scopes. Ledger revision 764 contained no CLAIMED row with the selected waste proposition as a member. No claim is acquired for this read-only source navigation and acquisition-candidate publication.

The baseline identifies 67 propositions in a VLAREM II source-blocker label concerning authentic applicable text, commencement/amendment chain and transitions. This is potential group impact, not the number restored by the selected instruments. The chosen explicit unresolved reference is a concrete waste-classification dependency in an overlapping source group; it is not asserted to be in the original P0/P1 cohort or to unblock those 67 propositions.

### Exact archived origin

- Proposition: `lk-fb1e71d5-7358-4e5d-b203-776d1cec766f`, Git blob `7a5b357729388616c8e30ca6f1428b76f08409e7` at the reconciled main.
- Source: `flemish-vlarem-ii-1995`, SHA-256 `1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c`.
- Origin passage `p-b6ae9bc4729b2375707e2c79`, art. 5.2.1.9 § 2, indexed version start 2017-02-23, version ID absent, no verified end date. Archived text lines 22281–22287 read directly; the text explicitly cites Regulation (EU) 1357/2014 for the flammable or explosive nature of stored waste.
- Scope and exception references: art. 5.2.1.1 §§ 1 and 6, indexed passages `p-577faf214a349a9bf2fde6ea` and `p-5df3a91da09e0d979d427f31`. These remain scope-review candidates; no final applicability decision.

### Authoritative external navigation

| Relationship | Origin | Target | Status |
|---|---|---|---|
| Classification dependency | VLAREM II art. 5.2.1.9 § 2 | [Regulation 1357/2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32014R1357), Annex | Explicit archived citation; target archive digest absent |
| Annex replacement | Regulation 1357/2014 art. 1 | [Directive 2008/98/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32008L0098), Annex III | Official instrument identity and relationship located; both target archive bindings absent |
| Definition dependency | Directive 2008/98/EC art. 3(2) | Annex III | Official original text located; current version and archive binding absent |
| Subsequent amendment | [Regulation 2017/997](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32017R0997), art. 1 and annex | Directive 2008/98/EC Annex III (HP 14 and note below HP 15) | Official relationship located; not assumed to change HP 1 or HP 3 |

The exact source IDs/titles and instrument numbers were not found in the inspected generated registry or existing dated acquisition manifests. Three original English instruments are proposed in [the dated acquisition manifest](../../legal-acquisition-2026-12-19.json). English official texts were selected for consistent identity verification; do not treat language selection as a Belgian applicability conclusion. Raw bytes, target passage IDs, version digests, corrigenda, later amendments and current applicability have not been independently established. Publisher access challenges occurred during some direct retrievals; do not bypass them. The identified source `flemish-heritage-subsidy-amendment-2026-04-03` already exists for NUMAC 2026003125 and must not be blindly reacquired on the strength of old blocker labels.

## Remaining work

Three acquisition candidates, four documented relationships at differing evidence levels, one explicit origin proposition; zero newly published digest-bound verified relationship attestations, zero new archive imports, zero confirmed restored assessments, zero finding closures and zero retrieval promotions. Other 18 explicit unresolved references remain outstanding, including energy implementing provisions, Limosa sanctions, youth-worker decrees, asbestos and fire-safety exceptions. The four eco-cheque references point to a deposit notice, not the missing collective agreement itself. Existing sources for energy provisions must be inspected at the correct provision/version before assuming missing documents.

The acquisition workflow on trusted main may retrieve candidate bytes only after manifest admission. Independent reviewed import and passage indexing remain required. Then reassess affected records through the existing Factory protocol and obtain current fences where applicable. Do not close findings or promote retrieval from this report. Completeness remains UNKNOWN. Remote connector session cannot execute repository CI locally; required CI remains authoritative.

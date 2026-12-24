# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f

- inputSha256: `89ea8c4c2c215842e4d510bdd56d896b36c11644f6a58553f0b5d90f1a85ec94`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-d62301eff0c3b72fe1bbbf7d (cited), vat-royal-decrees-fisconet-collection-2026-02/p-926ec19f939e8d7d607f8755 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d077c922aba9d9755e9b4838 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-734546405ce9600e54e180c8 (context), vat-royal-decrees-fisconet-collection-2026-02/p-886aa7a529549d362c631375 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f","kind":"exception","title":"Royal decree no. 1 art. 18 (from 1 January 2025): VAT returns are filed electronically, but taxable persons without the necessary IT means are exempt for as long as they lack them, under rules set by the Minister of Finance","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-926ec19f939e8d7d607f8755","quote":"déposent cette déclaration par voie électronique."},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d077c922aba9d9755e9b4838","quote":"§ 2. Les assujettis visés au paragraphe 1er, sont dispensés de l'obligation du dépôt par voie électronique"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d077c922aba9d9755e9b4838","quote":"aussi longtemps qu'ils ne disposent pas des moyens informatiques nécessaires pour remplir cette obligation."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d62301eff0c3b72fe1bbbf7d","quote":"à partir du 01.01.2025"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d62301eff0c3b72fe1bbbf7d","quote":"(Le texte de l’AR n° 1, article 18, est remplacé (Art. 6, AR 29.09.2024, M.B. 23.10.2024, p. 123175, Numac : 2024009309) à partir du 01.01.2025"}],"actor":{"text":"Taxable persons required to file periodic VAT returns.","evidenceIds":["e1"]},"action":{"text":"File electronically unless exempt for lack of IT means.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Exemption lasts as long as the necessary IT means are lacking; modalities set by the Minister of Finance or delegate.","evidenceIds":["e3"]}],"timing":[{"text":"Article replaced from 1 January 2025 according to the publisher.","evidenceIds":["e4"]}],"limitations":["Research package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","For Flie: background only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"Art. 18 of royal decree no. 1 was replaced from 1 January 2025. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8bbe4614-a722-427e-b476-ca6842222e8c

- inputSha256: `94c312916e2bb30badf3a706420d28b6e9fffb736485f38e238456bf717c67ce`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-fe090a5d81134fceca139677 (context), vat-royal-decrees-fisconet-collection-2026-02/p-c26ed4ae00b39bb169dce113 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-09420b714085cd3c15e25d21 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-85b534265e488859d1d215a0 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-90fe391b6845b4b53871b24a (context), vat-royal-decrees-fisconet-collection-2026-02/p-12c2b92b55f4c509713c7f87 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0ec2033c55d7e4d080bcb9ed (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a108d29ece0f283ac43a266a (context), vat-royal-decree-2025-12-17/p-ae205c02d328b3d8a088b5f0 (context), vat-royal-decree-2025-12-17/p-cf14228dc669c540e518421a (cited), vat-royal-decree-2025-12-17/p-564281cf9565cc72d64ef499 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8bbe4614-a722-427e-b476-ca6842222e8c","kind":"financial","title":"Small-enterprise VAT exemption scheme, exit (royal decree no. 19 of 15 December 2024, art. 6): a taxable person that stops being subject to the scheme under art. 5 may exercise its right to deduct by revision on goods and services not yet used and on capital goods still usable within the VAT Code art. 48 § 2 period (capital goods: the non-deducted tax less one fifth, one fifteenth or one twenty-fifth per elapsed year), provided it keeps a detailed inventory and list; the revision is made in a periodic return filed before the end of the third calendar year after the year the tax became chargeable (goods and services) or after the year of the change (capital goods)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c26ed4ae00b39bb169dce113","quote":"§ 1er. L'assujetti qui cesse d'être soumis au régime de la franchise de taxe conformément à l'article 5, peut"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c26ed4ae00b39bb169dce113","quote":"exercer son droit à déduction par voie de révision pour :"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c26ed4ae00b39bb169dce113","quote":"encore utilisables et que la période fixée par l'article 48, § 2, du Code ou en exécution de cette"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c26ed4ae00b39bb169dce113","quote":"égal à la taxe qui n'a pu être déduite, diminué d'un cinquième, d'un quinzième ou d'un vingt-cinquième suivant"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c26ed4ae00b39bb169dce113","quote":"janvier de l'année au cours de laquelle les biens d'investissement ont été mis en service jusqu'au 31 décembre"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c26ed4ae00b39bb169dce113","quote":"s'appliquer que moyennant le respect de l'article 3 de l'arrêté royal n° 3, du 10 décembre 1969, relatif aux"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-09420b714085cd3c15e25d21","quote":"§ 2. La révision est subordonnée à la tenue d'un inventaire des biens et des services non encore utilisés au"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-09420b714085cd3c15e25d21","quote":"moment du changement et d'un relevé des biens d'investissement encore utilisables à ce moment."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-09420b714085cd3c15e25d21","quote":"date et le numéro de la facture d'achat ou du document d'importation, la base sur laquelle ils ont été imposés"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-85b534265e488859d1d215a0","quote":"§ 3. L'assujetti procède à la révision visée au paragraphe 1er, alinéa 1er, 1°, dans une déclaration visée à"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-85b534265e488859d1d215a0","quote":"l'article 53, § 1er, alinéa 1er, 2°, du Code, déposée avant l'expiration de la troisième année civile qui suit celle"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-85b534265e488859d1d215a0","quote":"durant laquelle la taxe à déduire est devenue exigible."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-85b534265e488859d1d215a0","quote":"L'assujetti procède à la révision visée au paragraphe 1er, alinéa 1er, 2°, dans une déclaration visée à l'article"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-85b534265e488859d1d215a0","quote":"laquelle le changement de régime de taxation a eu lieu."},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2033c55d7e4d080bcb9ed","quote":"Le présent arrêté entre en vigueur le 1er janvier 2025."},{"id":"e16","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-cf14228dc669c540e518421a","quote":"Art. 26. In artikel 2 van het koninklijk besluit nr. 19 van 15 december 2024"}],"actor":{"text":"A taxable person that stops being subject to the small-enterprise exemption scheme under art. 5.","evidenceIds":["e1"]},"action":{"text":"May exercise its right to deduct by revision for goods and services other than capital goods not yet used at the change, and for capital goods that remain at the change.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Capital goods qualify only if still usable and the revision period of VAT Code art. 48 § 2 has not expired; revisions follow VAT Code arts. 45-49 and require compliance with art. 3 of royal decree no. 3 (deduction documents).","evidenceIds":["e3","e6"]},{"text":"The revision is subject to keeping an inventory of goods and services not yet used at the change and a list of capital goods still usable then; both documents state in detail the goods and services subject to revision, the date and number of the purchase invoice or import document, the taxable amount and the amount to revise (art. 6 § 2).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Goods and services other than capital goods: the revision is made in a periodic VAT return (VAT Code art. 53 § 1, first paragraph, 2°) filed before the end of the third calendar year after the year in which the tax to deduct became chargeable (art. 6 § 3, first paragraph).","evidenceIds":["e10","e11","e12"]},{"text":"Capital goods: the revision is made in such a return filed before the end of the third calendar year after the year in which the change of regime took place (art. 6 § 3, second paragraph).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"For capital goods, the revision equals the tax that could not be deducted, reduced by one fifth, one fifteenth or one twenty-fifth (by type of good under art. 9 of royal decree no. 3) per year elapsed from 1 January of the year of first use to 31 December of the year before the change.","evidenceIds":["e4","e5"]}],"limitations":["Split on 2026-12-11 from lk-6807eb91-0481-43fd-b0e1-6a09fc8923b6 (see relationships): its exit-revision part (art. 6). Evidence e1-e6 are that record's e5-e10; e7-e14 add art. 6 § 2 (inventory and list) and § 3 (deadlines), read in the archived collection.","Royal decree no. 19 of 15 December 2024 in the FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 11 December 2026 and later amendments were not verified.","Related: lk-29be79a8 and lk-493207d0 describe VAT Code art. 48 revision periods (5, 15 and 25 years) from other sources. VAT Code arts. 45-49 and 53 and royal decree no. 3 arts. 3 and 9 are not quoted here.","For Flie: revision of deductions is accounting work outside Flie's scope; Flie should not compute it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6807eb91-0481-43fd-b0e1-6a09fc8923b6","evidenceIds":["e1","e2"],"note":"Atomic successor: the optional deduction by revision on exit from the small-enterprise scheme (art. 6), separated from the mandatory revision on entry (art. 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16"],"note":"Art. 15 of royal decree no. 19 of 15 December 2024: in force on 1 January 2025. The collection shows no amendment of art. 6; the royal decree of 17 December 2025 changed only art. 2. The provisions of the VAT Code to which the decree refers are not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf

- inputSha256: `55619e1ca1ae173f73a8df75f3326afab3d539e877e81246734a76a392796245`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-00dac75f1624c9be75cba1d6 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0ec2d1ee093a5bb4aabaca61 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-0eaec7aadc958b2549b1ccb9 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-57c6b5103bd6faf10055fc39 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f61030a762c0417fc5cf1fa5 (context), vat-royal-decrees-fisconet-collection-2026-02/p-12c2b92b55f4c509713c7f87 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0ec2033c55d7e4d080bcb9ed (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a108d29ece0f283ac43a266a (context), vat-royal-decree-2025-12-17/p-ae205c02d328b3d8a088b5f0 (context), vat-royal-decree-2025-12-17/p-cf14228dc669c540e518421a (cited), vat-royal-decree-2025-12-17/p-564281cf9565cc72d64ef499 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf","kind":"obligation","title":"Small-enterprise VAT exemption scheme, entry (royal decree no. 19 of 15 December 2024, art. 4): a taxable person that, under art. 3 § 2, stops being subject to the normal VAT scheme or the flat-rate scheme of VAT Code art. 56 must revise the deductions made on goods and services not yet used and on capital goods still usable whose deduction is subject to revision (entry counts as loss of taxable-person status under VAT Code art. 49, 3°); the amount is calculated from a detailed inventory and list, and the revision is made in the periodic return for the last month before the change","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2d1ee093a5bb4aabaca61","quote":"procède à la révision des déductions qu'il a opérées des taxes"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2d1ee093a5bb4aabaca61","quote":"1° les biens et les services autres que les biens d'investissement, non encore utilisés au moment du"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2d1ee093a5bb4aabaca61","quote":"2° les biens d'investissement qui subsistent lors de ce changement, pour autant que ces biens soient"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2d1ee093a5bb4aabaca61","quote":"Le passage au régime de la franchise de taxe est assimilé à la perte de la qualité d'assujetti au sens de l'article"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2d1ee093a5bb4aabaca61","quote":"§ 1er. L'assujetti qui, conformément à l'article 3, § 2, cesse d'être soumis au régime normal de la taxe ou au"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0eaec7aadc958b2549b1ccb9","quote":"§ 2. Le montant des taxes à reverser conformément au paragraphe 1er est calculé sur la base d'un"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0eaec7aadc958b2549b1ccb9","quote":"inventaire des biens et des services non encore utilisés au moment du changement et d'un relevé des biens"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0eaec7aadc958b2549b1ccb9","quote":"date et le numéro de la facture d'achat ou du document d'importation, la base sur laquelle ils ont été imposés"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-57c6b5103bd6faf10055fc39","quote":"§ 3. L'assujetti procède à la révision visée au paragraphe 1er lors du dépôt de la déclaration visée à l'article"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-57c6b5103bd6faf10055fc39","quote":"53, § 1er, alinéa 1er, 2°, du Code relative aux opérations du dernier mois qui précède le changement de régime"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2033c55d7e4d080bcb9ed","quote":"Le présent arrêté entre en vigueur le 1er janvier 2025."},{"id":"e12","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-cf14228dc669c540e518421a","quote":"Art. 26. In artikel 2 van het koninklijk besluit nr. 19 van 15 december 2024"}],"actor":{"text":"A taxable person that, under art. 3 § 2, stops being subject to the normal VAT scheme or to the flat-rate scheme of VAT Code art. 56 and enters the small-enterprise exemption scheme.","evidenceIds":["e5","e4"]},"action":{"text":"Revises the deductions it made of the VAT on goods and services other than capital goods not yet used at the change, and on capital goods that remain, are still usable and whose initial deduction is subject to revision.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Entry into the scheme is treated as loss of taxable-person status within VAT Code art. 49, 3°.","evidenceIds":["e4"]},{"text":"The VAT to repay is calculated on the basis of an inventory of goods and services not yet used at the change and a list of capital goods still usable then; both documents state in detail the goods and services subject to revision, the date and number of the purchase invoice or import document, the taxable amount and the amount to revise (art. 4 § 2).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"The revision is made when filing the periodic VAT return (VAT Code art. 53 § 1, first paragraph, 2°) for the operations of the last month before the change of regime (art. 4 § 3).","evidenceIds":["e9","e10"]}],"limitations":["Split on 2026-12-11 from lk-6807eb91-0481-43fd-b0e1-6a09fc8923b6 (see relationships): its entry-revision part (art. 4). Evidence e1-e4 are that record's e1-e4; e5-e10 add art. 4 § 1 opening words, § 2 (inventory and list) and § 3 (timing), read in the archived collection.","Royal decree no. 19 of 15 December 2024 in the FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 11 December 2026 and later amendments were not verified.","Related: lk-29be79a8 and lk-493207d0 describe VAT Code art. 48 revision periods (5, 15 and 25 years) from other sources. VAT Code arts. 49 and 53 are not quoted here.","For Flie: revision of deductions is accounting work outside Flie's scope; Flie should not compute it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6807eb91-0481-43fd-b0e1-6a09fc8923b6","evidenceIds":["e1","e4"],"note":"Atomic successor: the mandatory revision on entry into the small-enterprise scheme (art. 4), separated from the optional deduction by revision on exit (art. 6)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11","e12"],"note":"Art. 15 of royal decree no. 19 of 15 December 2024: in force on 1 January 2025. The collection shows no amendment of art. 4; the royal decree of 17 December 2025 changed only art. 2. The provisions of the VAT Code to which the decree refers are not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99edbac4-62e1-47e8-894f-c93a9328aa33

- inputSha256: `962a50e36e2a3f7ea89ab0b0b850b4e03ca182f7d19cc6326a9173e4aef238f5`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-6b38349fb1e5e3c75fad3c5b (context), vat-royal-decrees-fisconet-collection-2026-02/p-a10b5b6735402d17bda51f67 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-0f8dbb3b51254e1e73b4dc75 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-933a0baf6e2c9b11b0c72d87 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-17c7f5aef5ac2e98f4c50ad1 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-ac5f886d2114156d8364118a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2d8a581b0476774a2be1b8c7 (context), vat-royal-decrees-fisconet-collection-2026-02/p-616a65b6f976ce6a738d4c43 (context), vat-royal-decrees-fisconet-collection-2026-02/p-3820e3de9af52566c7a96c63 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-187e2c6f98c855544256f744 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0a95f1e04a54622d294a635e (context), vat-royal-decrees-fisconet-collection-2026-02/p-d61907f21a1bddf1964c8952 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-9836aec6d682991b1d265be3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99edbac4-62e1-47e8-894f-c93a9328aa33","kind":"deadline","title":"Annual listing of VAT-registered customers, filing rules (royal decree no. 23 of 9 December 2009, arts. 1 § 3, 2 and 4): taxable persons that file periodic VAT returns file the listing electronically (exempt while they or their agent lack the IT means), others choose electronic or paper filing on the official form; a taxable person that stops making taxed supplies or loses its status, a VAT unit that does so (for the listings of all its members), or a VAT-unit member that ceases activity, files within three months; the listing is completed by a declaration whether the annual intra-Community statement must be filed","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a10b5b6735402d17bda51f67","quote":"§ 3. Lorsqu’un assujetti visé au paragraphe 1er, n’effectue plus que des opérations exemptées par l’article"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a10b5b6735402d17bda51f67","quote":"44 du Code, n’ouvrant aucun droit à déduction ou qu’il perd cette qualité, la liste de cet assujetti doit être"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a10b5b6735402d17bda51f67","quote":"déposée dans les trois mois de cette modification ou de cette perte."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a10b5b6735402d17bda51f67","quote":"Lorsqu’un membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code, cesse son activité, la liste de ce"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-933a0baf6e2c9b11b0c72d87","quote":"§ 1er. Les personnes visées à l’article 53quinquies, du Code, qui sont tenues au dépôt de la déclaration visée"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-933a0baf6e2c9b11b0c72d87","quote":"alinéa 1er, 6°, du Code, doivent déposer la liste par voie électronique."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-933a0baf6e2c9b11b0c72d87","quote":"Ceux-ci sont dispensés de l’obligation du dépôt par voie électronique aussi longtemps qu’ils, ou le cas échéant,"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-933a0baf6e2c9b11b0c72d87","quote":"la personne qui est mandatée pour le dépôt de la liste susvisée, ne disposent pas de moyens informatiques"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-17c7f5aef5ac2e98f4c50ad1","quote":"sur un support papier."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ac5f886d2114156d8364118a","quote":"1° qui ne déposent pas la liste par voie électronique, doivent utiliser la formule qui leur est procurée par"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ac5f886d2114156d8364118a","quote":"2° qui déposent la liste par voie électronique, doivent transmettre les informations prévues à l’annexe au"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3820e3de9af52566c7a96c63","quote":"font connaître qu’ils sont tenus au dépôt du relevé intracommunautaire annuel visé à l’article 5, § 2, de l’arrêté"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a10b5b6735402d17bda51f67","quote":"Lorsqu’une unité T.V.A. au sens de l’article 4, § 2, du Code, n’effectue plus que des opérations exemptées par"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a10b5b6735402d17bda51f67","quote":"l’article 44 du Code, n’ouvrant aucun droit à déduction ou qu’elle perd la qualité d’assujetti, les listes des"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a10b5b6735402d17bda51f67","quote":"membres de cette unité T.V.A. doivent être déposées dans les trois mois de cette modification ou de cette"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d61907f21a1bddf1964c8952","quote":"(Le texte de AR n° 23, article 1er, § 1er, alinéa 1er, est modifié à partir du 16.05.2014"},{"id":"e17","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0f8dbb3b51254e1e73b4dc75","quote":"(Le texte de l’AR n° 23, article 2, § 3, 1°, est modifié à partir du 16.05.2014"},{"id":"e18","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-3820e3de9af52566c7a96c63","quote":"(Le texte de AR n° 23, article 4, est applicable à partir du 01.01.2010"}],"actor":{"text":"Persons referred to in VAT Code art. 53quinquies who must file the annual customer listing.","evidenceIds":["e5"]},"action":{"text":"File the listing electronically when they file periodic VAT returns (or are VAT-unit members), otherwise electronically or on the official paper form; electronic filers transmit the information of the annex.","evidenceIds":["e5","e6","e9","e10","e11"]},"conditions":[{"text":"Exemption from electronic filing as long as the person or its authorised agent lacks the necessary IT means.","evidenceIds":["e7","e8"]},{"text":"Taxable persons covered by art. 5 § 2 of royal decree no. 50 complete the listing with a declaration stating whether or not they must file the annual intra-Community statement.","evidenceIds":["e12"]}],"timing":[{"text":"Within three months after the taxable person starts making only art. 44 exempt supplies without deduction right or loses taxable-person status, and within three months after a VAT-unit member ceases its activity.","evidenceIds":["e1","e2","e3","e4"]},{"text":"When a VAT unit (VAT Code art. 4 § 2) starts making only art. 44 exempt supplies without deduction right or loses taxable-person status, the listings of its members are filed within three months of that change or loss.","evidenceIds":["e13","e14","e15"]}],"limitations":["Research package rq-d19e87fc61175cb2430874e92b8c5bd2, rq-dca2b8c6c799a3be4ca2eb3433a746cf (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-a10b5b6735402d17bda51f67, p-933a0baf6e2c9b11b0c72d87, p-17c7f5aef5ac2e98f4c50ad1, p-ac5f886d2114156d8364118a, p-3820e3de9af52566c7a96c63.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","Art. 4 applies from 1 January 2010 per the collection's note; the decree was last amended from 1 January 2025 per the collection's heading.","For Flie: no filing by Flie; at most a reminder for the office that the listing of the previous year is due before 31 March, labelled as information.","LR5 improvement 2026-12-11: added the VAT-unit case of art. 1 § 3, second paragraph (review lp-d182aebca78816e92df516d1).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-16","evidenceIds":["e16","e17","e18"],"note":"Arts. 1 and 2 of royal decree no. 23 were last amended from 16 May 2014; art. 4 applies from 1 January 2010. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8

- inputSha256: `0f50a166bcd74dfcfe821bbf5548f82e595bdaa4358457f293b8fcbb06113577`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-3f49c5899f49f06861f56c38 (context), vat-royal-decrees-fisconet-collection-2026-02/p-a9bddad07d235ca6a7cb96cb (cited), vat-royal-decrees-fisconet-collection-2026-02/p-578c4e604b1d1f2e3b211bea (context), vat-royal-decrees-fisconet-collection-2026-02/p-0f390e4c5995c09737bb206b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-680066fde90e2ee5cf1adb99 (context), vat-royal-decrees-fisconet-collection-2026-02/p-7e2c19031979aec54c1e49c4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-80acf6e4d4edb91939e84532 (context), vat-royal-decrees-fisconet-collection-2026-02/p-663bd22d9201a436ebe0c775 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0e235c663bf2c6532ecb2c5b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-293343abd95003a9fa6da9fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8","kind":"obligation","title":"Royal decree no. 10, arts. 1-3 and 7bis (unofficial FisconetPlus coordination): before starting a taxable activity a person declares it to the VAT administration (name, legal form, addresses of registered, administrative and operating seats, activity, start date, expected turnover); changes such as a new, moved or closed operating seat or establishment, a changed activity or address are declared within one month, and so is stopping all taxable activity; data already given to the Crossroads Bank for Enterprises need not be repeated","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a9bddad07d235ca6a7cb96cb","quote":"Toute personne doit, avant d'exercer une activité économique qui lui donne la qualité d'assujetti à la taxe sur\nla valeur ajoutée, en faire la déclaration au service compétent de l'administration en charge de la taxe sur la\nvaleur ajoutée dont il relève."},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a9bddad07d235ca6a7cb96cb","quote":"Cette déclaration mentionne notamment : la dénomination et la forme juridique sous lesquelles le déclarant\nexerce son activité économique, selon le cas l'adresse du siège social ou du domicile, l'adresse du siège\nadministratif principal et du siège d'exploitation du déclarant, une description précise de l'activité économique,\nla date de début de l'activité économique qui sera exercée et une évaluation du chiffre d'affaires qui sera\nréalisé."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a9bddad07d235ca6a7cb96cb","quote":"Est dispensée de la déclaration prévue à l'alinéa 1er, la personne qui effectue exclusivement dans l'exercice\nde son activité économique des opérations exemptées par application de l'article 44 du Code ne lui ouvrant\naucun droit à déduction"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0f390e4c5995c09737bb206b","quote":"qui crée, déplace ou\nsupprime un siège administratif, un siège d'exploitation ou un établissement professionnel"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0f390e4c5995c09737bb206b","quote":"doit en faire la déclaration, dans un délai d'un mois, au\nservice compétent de l'administration dont il relève."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7e2c19031979aec54c1e49c4","quote":"qui cesse d'exercer toute activité économique lui\ndonnant la qualité d'assujetti, doit, dans un délai d'un mois, en faire la déclaration au service compétent de\nl'administration dont il relève."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0e235c663bf2c6532ecb2c5b","quote":"ne doivent être fournis que pour autant qu'ils n'ont pas déjà\nété communiqués à la Banque-Carrefour des Entreprises"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0e235c663bf2c6532ecb2c5b","quote":"fournis au service compétent de l'administration dont l'assujetti relève par l'entremise d'un guichet-"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a9bddad07d235ca6a7cb96cb","quote":"Lorsque le déclarant n'est pas établi en Belgique et qu'il ne fait pas agréer un représentant responsable, cette\ndéclaration mentionne, en outre, une adresse en Belgique"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0f390e4c5995c09737bb206b","quote":"(Le texte de l’AR n° 10, article 2, alinéa 1er est modifié (Art. 5, AR 26.10.2022, M.B. 10.11.2022 - Ed. 2, p. 82151, Numac : 2022042522) et\nl’alinéa 4 est modifié (Art. 20, AR 26.10.2022) à partir du 01.12.2022"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a9bddad07d235ca6a7cb96cb","quote":"(Le texte de l’AR n° 10, article 1er, alinéa 5, est remplacé et un alinéa 6 est inséré à partir du 05.12.2019"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7e2c19031979aec54c1e49c4","quote":"(Le texte de l’AR n° 10, article 3, est modifié à partir du 22.07.2019"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0e235c663bf2c6532ecb2c5b","quote":"(Le texte de l’AR n° 10, article 7bis, est modifié à partir du 22.07.2019"}],"actor":{"text":"Any person that will carry out an economic activity making it a VAT taxable person, and every taxable person bound by that declaration.","evidenceIds":["e1"]},"action":{"text":"Declares the start of the activity to the competent VAT service beforehand, declares listed changes within one month and declares the cessation of all taxable activity within one month.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The start declaration states at least the name and legal form, the registered office or domicile, the main administrative seat and operating seat, a precise description of the activity, the start date and an estimate of turnover; a declarant not established in Belgium without an approved responsible representative also gives a Belgian address for its books.","evidenceIds":["e2","e9"]},{"text":"Changes to declare include creating, moving or closing an administrative seat, operating seat or professional establishment and other changes listed in art. 2, among them a change of domicile, registered office, name, legal form or activity (not quoted here).","evidenceIds":["e4"]},{"text":"Information already communicated to the Crossroads Bank for Enterprises need not be given again, and may be given through an approved enterprise counter.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"A person carrying out only VAT Code art. 44 exempt operations without any right of deduction is exempt from the start declaration (autonomous groups of persons excepted).","evidenceIds":["e3"]}],"timing":[{"text":"Start: before the activity begins. Changes and cessation: within one month.","evidenceIds":["e1","e5","e6"]}],"limitations":["Research package rq-3ae7e33a891ef2cdaaba8c67e2613871 (batch P1-069). Assigned passages p-a9bddad07d235ca6a7cb96cb, p-0f390e4c5995c09737bb206b, p-7e2c19031979aec54c1e49c4, p-0e235c663bf2c6532ecb2c5b.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 10 of 29 December 1992 on options, prior notifications and start, change and stop declarations; art. 1 is marked as amended from 5 December 2019, art. 2 from 1 December 2022, arts. 3 and 7bis from 22 July 2019. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","Whether a temporary construction site counts as an 'operating seat' or 'professional establishment' to be declared is not stated in these passages and was not established; Flie must not infer it. The Crossroads Bank for Enterprises (KBO/BCE) registration rules are in other sources (see REG-96ac678f-1845-4ae9-9916-89baa3ad985f for working partners) and were not read here.","For Flie: company settings could hold the VAT number and seat addresses as company-entered data; Flie never files these declarations.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-01","evidenceIds":["e10","e11","e12","e13"],"note":"Art. 2 of royal decree no. 10 was last amended from 1 December 2022, the latest start among the quoted articles; arts. 1, 3 and 7bis were last amended in 2019. The royal decree of 17 December 2025 changed only the title of this decree. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362

- inputSha256: `8f300f14d9e7796309ef7ae18243b25f7844cd795aef4547a03b5201f8234ed5`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-20b7901263eb5300fb10baaa (context), vat-royal-decrees-fisconet-collection-2026-02/p-ce8b6db284a904adddad75ad (cited), vat-royal-decrees-fisconet-collection-2026-02/p-df8f59c2d84faff3b2361d1c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-144ed38296a072e99966473b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-53fd94ef5541285442385a47 (context), vat-royal-decrees-fisconet-collection-2026-02/p-722da58b90fc79a8fcf8dd74 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-de83694f0fa12237cd8aa2a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362","kind":"obligation","title":"Royal decree no. 1 art. 15 §§ 1, 2 and 4 (text from 10 January 2026): registers are identified by the taxable person's name and VAT number; entries rely on dated supporting documents; paper entries are made without delay, in date order, without gaps, and corrections leave the original legible; daily receipts are recorded per day, with a separate entry for goods above EUR 500 per unit including VAT unless the supporting documents state the nature of the goods sold (then a global daily entry suffices), and per rate where rates differ","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ce8b6db284a904adddad75ad","quote":"Texte actuel, à partir du 10.01.2026"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-df8f59c2d84faff3b2361d1c","quote":"sont identifiés par le nom ou la dénomination sociale de l'assujetti"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-144ed38296a072e99966473b","quote":"§2 Les inscriptions relatives à la comptabilité s'appuient sur des pièces justificatives, datées et"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-144ed38296a072e99966473b","quote":"Les inscriptions dans les registres tenus sous forme papier sont faites sans retard, par ordre de dates, sans"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-144ed38296a072e99966473b","quote":"blanc ni lacune; en cas de rectification, l'écriture primitive doit rester lisible;"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-722da58b90fc79a8fcf8dd74","quote":"§4 Par siège d'exploitation, le montant total des recettes de chaque journée est inscrit au jour le jour dans"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-722da58b90fc79a8fcf8dd74","quote":"recettes provenant de la livraison des biens dont le prix par unité commerciale usuelle, excède 500 EUR , y"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-722da58b90fc79a8fcf8dd74","quote":"L'inscription distincte visée à l'alinéa 2 peut être remplacée par une inscription globale journalière lorsque les"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-722da58b90fc79a8fcf8dd74","quote":"documents justificatifs qui doivent être établis, portent, outre la recette, l'indication précise de la nature des"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-722da58b90fc79a8fcf8dd74","quote":"Lorsque les recettes sont soumises à des taux différents, elles sont inscrites par taux. Dans les cas qu'ils"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-722da58b90fc79a8fcf8dd74","quote":"déterminent et aux conditions qu'ils fixent, le Ministre des Finances peuvent cependant déroger à cette"}],"actor":{"text":"Taxable persons keeping VAT registers.","evidenceIds":["e2"]},"action":{"text":"Identify registers, base entries on dated supporting documents and record entries in order without gaps, keeping corrections legible.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Daily receipts are recorded per day per establishment; a separate entry with the nature of goods for goods above EUR 500 per unit including VAT.","evidenceIds":["e6","e7"]},{"text":"Receipts subject to different rates are recorded per rate; the Minister of Finance may, in cases and on conditions the Minister sets, allow recording without distinction by rate with formulas to split them (art. 15 § 4, fourth paragraph).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"The separate entry for goods above EUR 500 may be replaced by a global daily entry when the supporting documents that must be drawn up state, besides the receipt, the precise nature of the goods sold (art. 15 § 4, third paragraph).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Text from 10 January 2026 according to the publisher.","evidenceIds":["e1"]}],"quantities":[{"text":"EUR 500 per usual commercial unit including VAT.","evidenceIds":["e7"]}],"limitations":["Research package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","The EUR 500 threshold agrees with the guidance proposition lk-687789ed-2829-454a-8fe8-2083193b1790 (circular, not law).","For Flie: the principle that corrections leave the original legible matches Flie's append-only corrections; Flie does not keep the VAT registers.","LR5 improvement 2026-12-11: added the global-daily-entry alternative and the per-rate rule of art. 15 § 4 (review lp-d182aebca78816e92df516d1).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e1"],"note":"Art. 15 of royal decree no. 1 is printed in its text from 10 January 2026; the royal decree of 17 December 2025 changed § 4 from that date. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a55fcf40-d233-499e-b897-16f38378f7e1

- inputSha256: `85a846076af9765b601a75afcfa84dc7a915c57f868566f08f3c9816fcb07402`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-156703b218d5747d00fabb28 (context), vat-royal-decrees-fisconet-collection-2026-02/p-bf58c95e76004ac465b08951 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-27495ce1cd8f9cfedce4e55e (cited), vat-royal-decrees-fisconet-collection-2026-02/p-23858374abc1962b82b72d7c (context), vat-royal-decrees-fisconet-collection-2026-02/p-1334563f216c95a4dc37e062 (context), vat-royal-decrees-fisconet-collection-2026-02/p-35b94e8d7fdb419df8028c26 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-95cd01ac0861d72a1ba3fab2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a55fcf40-d233-499e-b897-16f38378f7e1","kind":"financial","title":"Non-proportional VAT fines for the annual customer listing (royal decree no. 44 of 9 July 2012, annex section 1, IV, 1, as in the FisconetPlus collection): non-filing EUR 3,000 per listing; late filing up to three months EUR 50 for a nil listing, otherwise EUR 25 per customer (minimum EUR 75, maximum EUR 1,500), up to nine months EUR 150 for a nil listing, otherwise EUR 75 per customer (minimum EUR 225, maximum EUR 2,250), more than nine months EUR 3,000 per listing; missing data EUR 150 per item (maximum EUR 1,350); wrong data EUR 25 per item (minimum EUR 50, maximum EUR 750) when correct data follow within two months of filing, otherwise EUR 50 per item (maximum EUR 1,200); not following the filing procedure EUR 400 per listing","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bf58c95e76004ac465b08951","quote":"1. Liste annuelle des clients assujettis à la T.V.A. visée à l’article 53quinquies du Code"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"c) retard de plus de 9 mois 3.000 EUR par liste"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"a) données manquantes 150 EUR par donnée manquante"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"avec un maximum de 1.350 EUR"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"- données exactes communiquées 25 EUR par donnée erronée avec un"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"dans les deux mois suivant la date de minimum de 50 EUR et un maximum"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"- autres cas 50 EUR par donnée erronée avec un"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"maximum de 1.200 EUR"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"c) non-respect de la procédure de dépôt 400 EUR par liste"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"225 EUR et un maximum de"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"2.250 EUR"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"dépôt effective de 750 EUR"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bf58c95e76004ac465b08951","quote":"b) retard de maximum 9 mois - liste néant : 150 EUR"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bf58c95e76004ac465b08951","quote":"A. Non-dépôt 3.000 EUR par liste"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bf58c95e76004ac465b08951","quote":"a) retard de maximum 3 mois - liste néant : 50 EUR"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bf58c95e76004ac465b08951","quote":"- autre liste : 25 EUR par client à"},{"id":"e17","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bf58c95e76004ac465b08951","quote":"75 EUR et un maximum de\n1.500 EUR"},{"id":"e18","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bf58c95e76004ac465b08951","quote":"- autre liste : 75 EUR par client à"},{"id":"e19","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-27495ce1cd8f9cfedce4e55e","quote":"reprendre avec un minimum de\n225 EUR et un maximum de"},{"id":"e20","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-35b94e8d7fdb419df8028c26","quote":"Dernièrement modifié à partir du 10.01.2026 par :"}],"actor":{"text":"A person required to file the annual listing of VAT-registered customers (VAT Code art. 53quinquies).","evidenceIds":["e1"]},"action":{"text":"Is liable to the listed non-proportional fines for late filing, missing or wrong data and failure to follow the filing procedure.","evidenceIds":["e2","e3","e5","e7","e9"]},"quantities":[{"text":"Non-filing: EUR 3,000 per listing.","evidenceIds":["e14"]},{"text":"Late by up to 3 months: nil listing EUR 50; other listing EUR 25 per customer to be listed, minimum EUR 75, maximum EUR 1,500.","evidenceIds":["e15","e16","e17"]},{"text":"Late by more than 9 months: EUR 3,000 per listing. Late by up to 9 months: nil listing EUR 150; other listing EUR 75 per customer to be listed, minimum EUR 225, maximum EUR 2,250.","evidenceIds":["e2","e13","e18","e19","e10","e11"]},{"text":"Missing data: EUR 150 per missing item, maximum EUR 1,350.","evidenceIds":["e3","e4"]},{"text":"Wrong data: EUR 25 per wrong item (minimum EUR 50, maximum EUR 750) if correct data are communicated within two months of the actual filing date; otherwise EUR 50 per wrong item, maximum EUR 1,200.","evidenceIds":["e5","e6","e12","e7","e8"]},{"text":"Not following the filing procedure: EUR 400 per listing.","evidenceIds":["e9"]}],"limitations":["Research package rq-d2274a9d594fac146491c3e36cc6d630 (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-27495ce1cd8f9cfedce4e55e; context passages p-bf58c95e76004ac465b08951.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","The heading and the first tiers (non-filing, up to 3 and up to 9 months late, with per-customer amounts) are in context passage p-bf58c95e76004ac465b08951, outside this batch; only its heading is cited here. The cells of this fine table are split over several extracted lines; read the PDF before relying on any amount.","Royal decree no. 44 sets non-proportional fines; reductions and remission practice were not researched. Force of these amounts on 8 December 2026 was not verified.","For Flie: Flie must not present fines as a consequence of its own data; at most it can explain why the office should not miss the deadline.","LR5 improvement 2026-12-11: added non-filing and the up-to-3-month and up-to-9-month late-filing tiers from context passage p-bf58c95e76004ac465b08951 (review lp-d182aebca78816e92df516d1); the amounts were read in the extracted lines, whose table cells are split over several lines; check the PDF before relying on any amount.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e20"],"note":"Start of the coordinated text of royal decree no. 44 as archived: the collection says that it was last amended from 10 January 2026. It prints no separate note at section 1, IV, 1, so the date of these fines themselves is not shown; they are probably older, perhaps from 1 July 2012, when the decree began to apply. An earlier wording may have applied before 10 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7

- inputSha256: `70826780fd80049b10fa82e05ae22c1e9f23e7d93bbfdb0b244d7e67ccf7f130`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-f1d26290804d93f6727e87b8 (context), vat-royal-decrees-fisconet-collection-2026-02/p-05bcadac666584c0a4a40630 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2751ae5641d558e23cf9830e (context), vat-royal-decrees-fisconet-collection-2026-02/p-2fe66730fd0af7b74db8cb88 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-bb8f8964263d3191a50cf0e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7","kind":"obligation","title":"Information on newly constructed buildings for VAT (royal decree no. 58 of 28 May 2019, art. 2): the owner communicates the information requested under art. 1 electronically, unless the owner or its agent lacks the IT means or the online application is not yet available; in that case the owner uses the administration's form, sent to the VAT service where the building is located","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-05bcadac666584c0a4a40630","quote":"Arrêté royal n° 58, du 28 mai 2019, relatif à la communication des informations relatives aux bâtiments"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2fe66730fd0af7b74db8cb88","quote":"Les informations visées à l'article 1er sont communiquées par voie électronique."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2fe66730fd0af7b74db8cb88","quote":"Le propriétaire est dispensé de communiquer ces informations par voie électronique :"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2fe66730fd0af7b74db8cb88","quote":"a) aussi longtemps qu'il ou le cas échéant, la personne mandatée pour la communication de ces"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2fe66730fd0af7b74db8cb88","quote":"b) aussi longtemps que l'application en ligne spécifique prévue pour la communication des informations"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2fe66730fd0af7b74db8cb88","quote":"d'un formulaire qui est mis à disposition par l'administration, au service de l'administration en charge de la"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2fe66730fd0af7b74db8cb88","quote":"valeur ajoutée dans le ressort duquel le bâtiment se situe."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2fe66730fd0af7b74db8cb88","quote":"(Le texte de l’AR n° 58, article 2, est inséré à partir du 30.06.2019"}],"actor":{"text":"The owner of a newly constructed building (royal decree no. 58).","evidenceIds":["e1","e3"]},"action":{"text":"Communicates the requested building information electronically, or on the administration's form to the VAT service where the building is located when exempt from electronic communication.","evidenceIds":["e2","e6","e7"]},"exceptions":[{"text":"Exempt from electronic communication as long as the owner or its authorised agent lacks the IT means, or as long as the specific online application is not available.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-7db7a5cb759ddb90b8115a8cc58c5008 (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-2fe66730fd0af7b74db8cb88; context passages p-05bcadac666584c0a4a40630.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","Art. 1 (context passage p-2751ae5641d558e23cf9830e, outside this batch) says the owner who received a request answers within three months of notification of the cadastral income, giving among others the type of works, the VAT rate applied and the construction cost excluding VAT; it is not claimed here.","The duty is the owner's, not the contractor's.","For Flie: a client may ask its contractor for the VAT rates and amounts invoiced for a new building; an office export of invoiced works per site would help, but Flie must not answer the administration for the owner.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e8"],"note":"Art. 2 of royal decree no. 58 applies from 30 June 2019. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad13d54f-21bf-4522-8020-cecfd08d380e

- inputSha256: `c28db62a98632ced133579c0cb5fed237bda0c996fe3d1ea1047f1ad4f9d7fb9`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-45d1b0f74cc66202ce60c73c (context), vat-royal-decrees-fisconet-collection-2026-02/p-98cbd67b3fde659582ef7fb9 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d37cf1bd8bde23b707a6c930 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-52e55df1d7f6824558e2de61 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a898c4b72e645f463a8586e6 (context), vat-royal-decrees-fisconet-collection-2026-02/p-f8fb6fddcce0bbc4f89040b3 (context), vat-royal-decrees-fisconet-collection-2026-02/p-57701bb9e32be04ea684252f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a1582a0b752cf074d28c633e (context), vat-royal-decrees-fisconet-collection-2026-02/p-2e578e0140336ebd75296f2f (context), vat-royal-decrees-fisconet-collection-2026-02/p-462a347aad2c7a07d37d9e1e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ad13d54f-21bf-4522-8020-cecfd08d380e","kind":"obligation","title":"Royal decree no. 1 art. 1: a taxable person must issue an invoice to private individuals for listed supplies located in Belgium, including immovable works and related operations of art. 20, § 2, supplies and services for the erection of a building under VAT Code art. 64, § 4, goods clearly for business use, and vehicle parts and repair work above EUR 125 including VAT","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-98cbd67b3fde659582ef7fb9","quote":"pour des personnes physiques qui les destinent à leur usage privé, émet"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-98cbd67b3fde659582ef7fb9","quote":"une facture lorsque ces opérations ont lieu en Belgique conformément aux articles 14, 14bis, 15 et 21bis du"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d37cf1bd8bde23b707a6c930","quote":"3° les opérations énumérées à l'article 20, § 2;"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d37cf1bd8bde23b707a6c930","quote":"4° les livraisons de biens et les prestations de services destinées à l'érection d'un bâtiment visé à l'article"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d37cf1bd8bde23b707a6c930","quote":"6° les livraisons de biens qui, eu égard à leur nature, à leur conditionnement, aux quantités vendues ou"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-52e55df1d7f6824558e2de61","quote":"l'exécution de ces travaux, lorsque le prix, y compris la taxe sur la valeur ajoutée, excède 125 euros;"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-52e55df1d7f6824558e2de61","quote":"Par dérogation à l'alinéa 1er, l'assujetti visé à l'article 50, § 4, du Code est dispensé d'émettre une facture pour"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-57701bb9e32be04ea684252f","quote":"§ 2. Est visé tout travail immobilier au sens de l'article 19 § 2, du Code."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-57701bb9e32be04ea684252f","quote":"1° toute opération comportant à la fois la fourniture et la fixation à un bâtiment :"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-98cbd67b3fde659582ef7fb9","quote":"2025005169) à partir du 01.01.2026 (Art. 6, AR 08.07.2025))"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-98cbd67b3fde659582ef7fb9","quote":"pas exemptées en vertu de l'article 44 du Code et qui ne sont pas visées à l'article 135, paragraphe 1, points"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-98cbd67b3fde659582ef7fb9","quote":"Code, ou lorsque, avant l'opération, la taxe est exigible par application des articles 17, § 1er, alinéa 3 et 22bis,"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-98cbd67b3fde659582ef7fb9","quote":"(Le texte de l’AR n° 1, article 1er, alinéa 1er, phrase liminaire, est remplacé (Art. 2, AR 08.07.2025, M.B.14.07.2025, p. 59264, Numac:\n2025005169) à partir du 01.01.2026"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-462a347aad2c7a07d37d9e1e","quote":"(Le texte de l’AR n° 1, article 20, § 4, est remplacé (Art. 2, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du\n01.01.2024"}],"actor":{"text":"Taxable person supplying the listed goods or services to natural persons for their private use.","evidenceIds":["e1"]},"action":{"text":"Issues an invoice when the operation takes place in Belgium (or tax becomes chargeable on an advance payment).","evidenceIds":["e2","e12"]},"conditions":[{"text":"The supply is not exempt under VAT Code art. 44, is not covered by art. 135(1)(a) to (g) of Directive 2006/112/EC, and is one of the listed operations.","evidenceIds":["e11"]},{"text":"Listed operations include those of art. 20, § 2 (every immovable work within VAT Code art. 19, § 2 and the assimilated operations listed there, such as operations combining supply and fixing to a building) and supplies and services for the erection of a building under VAT Code art. 64, § 4.","evidenceIds":["e3","e4","e8","e9"]},{"text":"Also goods that by nature, packaging, quantity or price are clearly for business use, and work on motor vehicles above EUR 125 including VAT.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"A taxable person referred to in VAT Code art. 50, § 4 is exempt from invoicing its services.","evidenceIds":["e7"]}],"timing":[{"text":"Opening sentence of the first paragraph replaced from 1 January 2026 by the royal decree of 8 July 2025, according to the publisher.","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 125 including VAT for vehicle parts and work.","evidenceIds":["e6"]}],"limitations":["Research package rq-3f20b871da3d171396f9af57567016fd.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Passage p-57701bb9e32be04ea684252f (art. 20, § 2, package rq-803fece22a71c738b9c6bbb5a51f1d98) is cited only to resolve the reference to immovable works. VAT Code arts. 19, § 2 and 64, § 4 were not read in this batch.","For Flie: a construction company doing immovable work for a private customer must invoice; Flie may prepare invoice data from work orders but the company issues and is responsible for the invoice.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e14"],"note":"The opening words of art. 1 of royal decree no. 1 were replaced from 1 January 2026; art. 20, quoted for the reference to immovable works, was last amended from 1 January 2024. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765

- inputSha256: `51e347f6775dd0e94073d81b92b4b820ad1d43ba5ddb7545ecfdb52d67ce53fe`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-36bcb768e578a0a1872ca877 (context), vat-royal-decrees-fisconet-collection-2026-02/p-83d1750e2b2cd5df2bee4707 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-56fe009f53243df727ab8517 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-21322ac1b8a1a7ae397945fe (cited), vat-royal-decrees-fisconet-collection-2026-02/p-609b535de5fe9c1030654d8d (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d22d214535ec3afbd9f8624c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-11d875105a4c87c159752bb1 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-841b9503ad022da7d393a8ec (cited), vat-royal-decrees-fisconet-collection-2026-02/p-c5899e618853237f61a31ba7 (context), vat-royal-decrees-fisconet-collection-2026-02/p-fac7463bce81f3c010b7c7eb (context), vat-royal-decrees-fisconet-collection-2026-02/p-279f497ff9391795468044f3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-b43e77550d19e867f0b3aea1 (context), vat-royal-decree-1-1992/p-b3c9d01c36045a0e38047004 (context), vat-royal-decree-1-1992/p-b17c53f79182b071f00b9b6a (cited), vat-royal-decree-1-1992/p-1270458cc91fdabdb63a2033 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765","kind":"reference","title":"Royal decree no. 1 annex II: description of the VAT return grids, including grids 01-03 for Belgian operations at 6, 12 and 21 percent, grid 45 for operations where the customer owes the tax (including art. 20 construction reverse charge), grid 87 for incoming such operations, grids 81-83 for purchases and grids 71-72 for the balance","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-83d1750e2b2cd5df2bee4707","quote":"DESCRIPTION DES GRILLES"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-83d1750e2b2cd5df2bee4707","quote":"(AR n° 1, Annexe II, est remplacé à partir du 10.04.2021 (Art. 3, AR 16.02.2017, M.B. 23.02.2017, p. 30566))"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-56fe009f53243df727ab8517","quote":"Grille [00] : montant des opérations localisées en Belgique et soumises à un régime particulier"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-21322ac1b8a1a7ae397945fe","quote":"Grille [01]: opérations soumises au taux de 6 p.c."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-21322ac1b8a1a7ae397945fe","quote":"Grille [02]: opérations soumises au taux de 12 p.c."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-21322ac1b8a1a7ae397945fe","quote":"Grille [03] : opérations soumises au taux de 21 p.c."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-609b535de5fe9c1030654d8d","quote":"- des articles 20, 20bis et 20terde l'arrêté royal n° 1 du 29 décembre 1992"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-609b535de5fe9c1030654d8d","quote":"Grille [45] : base d'imposition des opérations localisées en Belgique pourlesquelles la taxe"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d22d214535ec3afbd9f8624c","quote":"Grille [49]: montant {T.V.A. non comprise) des notes de crédit délivrées et des autres"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-11d875105a4c87c159752bb1","quote":"Grille [83]: montant {T.V.A. déductible non comprise) des achats de biensd'investissement."},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-841b9503ad022da7d393a8ec","quote":"- des articles 20, 20bis et 20terde l'arrêté royal n° 1 du 29 décembre 1992"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-279f497ff9391795468044f3","quote":"Grille [71] : montant de la taxe due à l'Etat: grille [XX] - grille [YY]."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-279f497ff9391795468044f3","quote":"Grille [72] : montant des sommes dues par l'Etat : grille [YY] - grille [XX]."},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d22d214535ec3afbd9f8624c","quote":"Grille [81] : montant (T.VA. déductible non comprise) des achats de marchandises, matières"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-11d875105a4c87c159752bb1","quote":"Grille [82] : montant (T.VA. déductible non comprise) des achats de biens ouservices divers."},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-11d875105a4c87c159752bb1","quote":"Grille [87] : base d'imposition des autres opérations à l'entrée localisées enBelgique pour"},{"id":"e17","sourceId":"vat-royal-decree-1-1992","passageId":"p-b17c53f79182b071f00b9b6a","quote":"(1)<KB 2021-03-29/01, art. 3, 047; Inwerkingtreding : 10-04-2021>"}],"actor":{"text":"Taxable person completing the periodic VAT return.","evidenceIds":["e1"]},"action":{"text":"Reports amounts in the grids described in annex II.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Grids 01-03: base of Belgian operations at 6, 12 and 21 percent where the declarant owes the tax; grid 45: operations where the customer owes the tax, including under arts. 20-20ter; grid 49: credit notes issued.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Incoming side: purchases of goods for resale and materials (grid 81), other goods and services (grid 82) and capital goods (grid 83), and incoming operations under arts. 20-20ter where the declarant owes the tax (grid 87); balance in grid 71 or 72.","evidenceIds":["e14","e15","e10","e16","e11","e12","e13"]}],"timing":[{"text":"Annex II replaced from 10 April 2021 according to the publisher note, which cites a royal decree of 16 February 2017 published 23 February 2017 with a page number matching the 2021 annex I note; the reference appears inconsistent and was not checked.","evidenceIds":["e2"]}],"limitations":["Research package rq-9107e257f62923254dc9907d2f323cb2.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Grid 87 is described in passages p-11d875105a4c87c159752bb1 (context) and p-841b9503ad022da7d393a8ec. The text extraction has typos (for example \"pourlesquelles\", \"20terde\"); quotes reproduce the extracted text.","For Flie: an invoice export could tag amounts by VAT rate and reverse-charge status to help the company's accountant; Flie does not prepare VAT returns.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-10","evidenceIds":["e17"],"note":"Justel: annex II of royal decree no. 1 was replaced by art. 3 of the royal decree of 29 March 2021, in force on 10 April 2021. The FisconetPlus note gives the same date but cites another decree by mistake. The archived texts show no later amendment of annex II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80

- inputSha256: `d0eab956a4b752c0b33c1ec0cf1b2a53049a4a9751c0db2dd629751f055f7c61`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-6959de7b7d423e3b36ddac47 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-c558476cebd12ed42f8ce441 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-1e6611ce1a4471fa0b251fa4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-356fc8a60f945f949721fe48 (context), vat-royal-decrees-fisconet-collection-2026-02/p-53065ea051cf19f98fa5b77b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80","kind":"obligation","title":"Royal decree no. 1 art. 10: a taxable person with deductible activity must draw up, on the day of the operation and in two copies signed by both parties, a document for goods and services for its business received from a non-taxable person or a taxable person not required to invoice, unless the other party provides a document which it then completes","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c558476cebd12ed42f8ce441","quote":"exonérées par l'article 44 du Code ne lui ouvrant aucun droit à déduction établit en deux exemplaires, un"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c558476cebd12ed42f8ce441","quote":"document, le jour même de l'opération, pour les biens et les services destinés à son activité économique, qui"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c558476cebd12ed42f8ce441","quote":"lui sont fournis, à titre onéreux ou à titre gratuit, par un non-assujetti ou par un assujetti qui n'est pas tenu"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c558476cebd12ed42f8ce441","quote":"Ce document est signé, pour accord, par les parties contractantes, avec mention de la qualité des signataires;"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e6611ce1a4471fa0b251fa4","quote":"§ 2. L'assujetti est dispensé d'établir le document visé au paragraphe 1er, lorsqu'un document lui est délivré"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e6611ce1a4471fa0b251fa4","quote":"Le cas échéant, l'assujetti complète ce dernier document par les mentions visées au paragraphe 1er, alinéa 2."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6959de7b7d423e3b36ddac47","quote":"est remplacé et § 2, est modifié, à partir du 01.01.2013"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6959de7b7d423e3b36ddac47","quote":"(Le texte de l’AR n° 1, article 10, § 1er, alinéa 1er, est remplacé et § 2, est modifié, à partir du 01.01.2013"}],"actor":{"text":"Taxable person (other than one with only exempt art. 44 operations without deduction) receiving goods or services for its business from a non-taxable person or a taxable person not required to invoice.","evidenceIds":["e1","e3"]},"action":{"text":"Draws up a purchase document in two copies on the day of the operation, signed by both parties, one copy to the supplier.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"Not required when the other party provides a document; the taxable person then completes it with the prescribed mentions.","evidenceIds":["e5","e6"]}],"timing":[{"text":"§ 1, first paragraph replaced and § 2 amended from 1 January 2013 according to the publisher.","evidenceIds":["e7"]}],"limitations":["Research package rq-3f20b871da3d171396f9af57567016fd.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","For Flie: no direct feature; relevant if a company buys material from private persons.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e8"],"note":"Art. 10 of royal decree no. 1 was last amended from 1 January 2013. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681

- inputSha256: `fb34c4bebfa0af5d9c54050eceaad304edca3d5bb49e2ae58ded08f872f49fff`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-4f0afa0903e42dd7193f21b2 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-22cb47d7be0d6079d982f379 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a39d4832e58bf3afb3c5614c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d9fa86dc23d3f5d8fa1721c4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d84d07348b269d31734bb4e3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d7e109bf8e8f2f14e6227cad (cited), vat-royal-decrees-fisconet-collection-2026-02/p-719881b53eecd15d789c9c14 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-cc16a8a9818fd26a4f44f971 (context), vat-royal-decrees-fisconet-collection-2026-02/p-549b1b31f2b7d58e2803c1e5 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-57ad66ddceb784b5d27cbce1 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0b19bc9e1a46a8e061e9e88a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681","kind":"deadline","title":"Royal decree no. 15, arts. 14-20 (unofficial FisconetPlus coordination): when the VAT administration wants an expert valuation of the normal value of immovable works on a new building (VAT Code arts. 19, § 2 and 36, § 1, b)), it notifies the client within two years of the notification of the building's cadastral income; the experts value the works as of 1 January of the year the building was first occupied; the person asked to pay extra VAT may itself request an expertise","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22cb47d7be0d6079d982f379","quote":"au maître de l’ouvrage auquel les services ont été fournis"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22cb47d7be0d6079d982f379","quote":"à l’assujetti dans le cas prévu à l’article 19, § 2, alinéa 1er ,1°, du Code."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d9fa86dc23d3f5d8fa1721c4","quote":"La notification de la demande d'expertise doit être faite dans les deux ans à compter du jour de la notification\ndu revenu cadastral du bâtiment auquel se rapportent les services à évaluer."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d9fa86dc23d3f5d8fa1721c4","quote":"L'expertise ne peut plus être demandée par le chef de l'office de contrôle lorsqu'une demande d'expertise a\ndéjà été introduite conformément à l'article 19 du présent arrêté."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d84d07348b269d31734bb4e3","quote":"indique la valeur normale que\nl'Administration leur attribue, le montant des taxes et des amendes qu'elle réclame"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d84d07348b269d31734bb4e3","quote":"Cette époque est le 1er janvier\nde l'année au cours de laquelle a eu lieu l'occupation totale ou partielle du bâtiment auquel les services se\nrapportent."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d7e109bf8e8f2f14e6227cad","quote":"Les articles 4 à 13, à l'exception de l'article 9, alinéas 1er et 2 sont applicables à la demande d'expertise\norganisée par la présente section"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-719881b53eecd15d789c9c14","quote":"que par la\npersonne qui est requise, amiablement ou sur base d'un registre de perception et recouvrement, de payer une\ntaxe complémentaire"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-549b1b31f2b7d58e2803c1e5","quote":"La demande d'expertise désigne les biens ou les services à expertiser et indique, conformément aux articles\n3 et 16, l'époque à laquelle les experts doivent se placer pour faire leur estimation."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a39d4832e58bf3afb3c5614c","quote":"§ 2. Par dérogation au paragraphe 1er, lorsque des travaux immobiliers sont relatifs à l’achèvement d’un"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a39d4832e58bf3afb3c5614c","quote":"ces travaux est introduite par le fonctionnaire indiqué à l’article 1er, en même temps que la demande"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a39d4832e58bf3afb3c5614c","quote":"d’expertise relative au bien inachevé."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-719881b53eecd15d789c9c14","quote":"(Le texte de AR n° 15, article 18, 1er alinéa, est modifié à partir du 01.04.2019"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4f0afa0903e42dd7193f21b2","quote":"(Le texte de l’AR n° 15, article 14, est remplacé à partir du 01.01.2011"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d9fa86dc23d3f5d8fa1721c4","quote":"(Le texte de l’AR n° 15, article 15, est applicable à partir du 01.01.1971"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d84d07348b269d31734bb4e3","quote":"(Le texte de l’AR n° 15, article 16, est applicable à partir du 01.01.1971"},{"id":"e17","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d7e109bf8e8f2f14e6227cad","quote":"(Le texte de l’AR n° 15, article 17, est applicable à partir du 01.01.1971"},{"id":"e18","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-549b1b31f2b7d58e2803c1e5","quote":"(Le texte de l’AR n° 15, article 20, est modifié à partir du 01.01.2011"}],"actor":{"text":"VAT administration (head of the control office) seeking the normal value of immovable works; the request is addressed to the client (maître de l'ouvrage) who received the works, or to the taxable person in the self-supply case of VAT Code art. 19, § 2, first paragraph, 1° (art. 14, context passage).","evidenceIds":["e1","e2"]},"action":{"text":"Notifies an expertise request naming the works, the normal value the administration attributes, the VAT and fines it claims, and the reference date for the valuation.","evidenceIds":["e5","e6"]},"conditions":[{"text":"The administration can no longer request an expertise once the person concerned has itself requested one under art. 19.","evidenceIds":["e4"]},{"text":"The person asked to pay additional VAT because the taxed amount is below normal value may itself request an expertise (art. 18, context passage); that request names the goods or services and the reference date under arts. 3 and 16.","evidenceIds":["e8","e9"]},{"text":"The procedural rules of arts. 4 to 13 (experts, costs, court challenge) apply, except art. 9, first and second paragraphs.","evidenceIds":["e7"]}],"exceptions":[{"text":"By derogation from art. 14 § 1, where the immovable works complete a building (VAT Code art. 1 § 9, 1°) acquired with payment of VAT, the expertise request for those works is filed by the official of art. 1 together with the expertise request for the unfinished building (art. 14 § 2).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Notification within two years from the notification of the cadastral income of the building to which the works relate.","evidenceIds":["e3"]},{"text":"Valuation date: 1 January of the year in which the building was wholly or partly occupied.","evidenceIds":["e6"]}],"limitations":["Research package rq-24c3683a29880b391135e54a751ac56f (batch P1-069). Assigned passages p-d84d07348b269d31734bb4e3, p-d7e109bf8e8f2f14e6227cad, p-549b1b31f2b7d58e2803c1e5; art. 15 (p-d9fa86dc23d3f5d8fa1721c4) is in package rq-3ae7e33a891ef2cdaaba8c67e2613871. Arts. 14 and 18 (p-22cb47d7be0d6079d982f379, p-719881b53eecd15d789c9c14) were read as context and are not in this batch.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 15 of 3 June 1970 organising the expertise of VAT Code art. 59, § 2; arts. 16-17 apply from 1 January 1971 and art. 20 is marked as amended from 1 January 2011. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","VAT Code arts. 19, § 2, 36, § 1, b) and 59, § 2 (when the normal value is the minimum taxable amount for works on buildings) are not archived in this collection and were not read; this proposition records only the procedure. Costs and the one-month court challenge (arts. 12-13) are recorded in the companion proposition on the building-transfer expertise.","For Flie: a construction company's prices for works on a new building may later be compared with normal value at the client's side. Keeping work orders, hours and materials per site helps the company explain its price; Flie must not present this as a valuation.","LR5 improvement 2026-12-11: added the art. 14 § 2 derogation as an exception (review lp-d182aebca78816e92df516d1); art. 1 of the decree (which official) was not restated.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e13","e14","e15","e16","e17","e18"],"note":"Art. 18 of royal decree no. 15 was last amended from 1 April 2019, the latest start among the quoted articles; arts. 14 and 20 date from 1 January 2011 and arts. 15 to 17 from 1 January 1971. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0359b09-0c1d-498d-8475-8036f02a1a57

- inputSha256: `531e2aa1bba9a6b4bf063b3458d2b4d817e6184645fd80435a7f991b894f685c`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-4d309f92922becc147baf14d (context), vat-royal-decrees-fisconet-collection-2026-02/p-1a4ead069a026d0273f14e08 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-97fc90bc33dede10851de471 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-425d154bd25a568aae4bc71b (context), vat-royal-decrees-fisconet-collection-2026-02/p-195396a029e75dc5ff5bcbcf (cited), vat-royal-decrees-fisconet-collection-2026-02/p-7004de46774f91931a718dfd (cited), vat-royal-decrees-fisconet-collection-2026-02/p-60bf91e08965d9541e065e9c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a4987e055e89668a0f219879 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-bee1ed69f974c9307bff7088 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0359b09-0c1d-498d-8475-8036f02a1a57","kind":"financial","title":"Royal decree no. 14, arts. 1, 4 and 5 (unofficial FisconetPlus coordination): a person who occasionally makes, with VAT, an operation under VAT Code art. 8 or art. 44 § 3, 1°, a) or b), third indent (transfer of a building or part of one with its land, or a real right on it), having stated this in the first deed, may deduct the VAT on the building's erection or acquisition and related costs only when filing the special declaration for that sale, provided it then holds the invoices; a resulting credit is refunded, and VAT not deducted then can be reclaimed until the end of the third calendar year after the cause","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1a4ead069a026d0273f14e08","quote":"autre que l'assujetti qui effectue de manière\nhabituelle dans le cadre de son activité économique de telles opérations, a pour cette opération, la qualité\nd'assujetti, à condition qu'elle informe son cocontractant de son intention d'effectuer l'opération avec\napplication de la taxe, par une mention insérée dans le premier acte"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-195396a029e75dc5ff5bcbcf","quote":"peut déduire de la taxe due sur les opérations visées à cet article, les\ntaxes ayant grevé les opérations définies à l’article 9, § 2, alinéa 2, de l’arrêté royal n° 3 relatif aux déductions\npour l’application de la taxe sur la valeur ajoutée ainsi que les taxes grevant les biens et les services en rapport\ndirect avec cette opération."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-195396a029e75dc5ff5bcbcf","quote":"le droit à déduction concernant les taxes payées ou dues\navant le moment fixé à l’article 2, alinéa 2, ne prend naissance qu’à ce moment."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-195396a029e75dc5ff5bcbcf","quote":"Pour exercer son droit à déduction, l’assujetti doit être en possession, au moment où il dépose la déclaration\nprévue à l’article 2, des factures ou documents visés à l’article 3 de l’arrêté royal n° 3."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-60bf91e08965d9541e065e9c","quote":"Lorsque les données de cette déclaration font apparaître comme résultat final une somme due par l'Etat, cette\nsomme est restituée à l'assujetti"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a4987e055e89668a0f219879","quote":"la restitution de la taxe dont la déduction n'a pu être opérée peut être\nobtenue avant l'expiration de la troisième année civile qui suit celle durant laquelle la cause de restitution est\nintervenue."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-97fc90bc33dede10851de471","quote":"La déclaration visée à l'alinéa 1er est déposée dans le mois suivant le moment où la taxe est devenue exigible\nsur la totalité de la base d'imposition de l'opération concernée."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1a4ead069a026d0273f14e08","quote":"(Le texte de AR n° 14, Article 1, est remplacé (Art. 15, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du\n01.01.2024"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-97fc90bc33dede10851de471","quote":"(Le texte de AR n° 14, article 2, est remplacé (Art. 16, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du\n01.01.2024"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-195396a029e75dc5ff5bcbcf","quote":"(Le texte de AR n° 14, Article 4, alinéa 1er, est modifié à partir du 27.05.2019"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7004de46774f91931a718dfd","quote":"(Le texte de AR n° 14, article 5, est modifié à partir du 01.01.2011"}],"actor":{"text":"A person who is not habitually engaged in such operations and who sells a building (or part of one) with its land, or creates or transfers a real right on it, with VAT under VAT Code art. 8 or art. 44, § 3, 1°, a) or b), third indent, having announced this in the first deed (art. 1, context passage).","evidenceIds":["e1"]},"action":{"text":"May deduct, from the VAT due on that operation, the VAT on the erection or acquisition of the building (royal decree no. 3, art. 9, § 2, second paragraph) and on goods and services directly related to it.","evidenceIds":["e2"]},"conditions":[{"text":"The right to deduct VAT paid or due earlier arises only when the special declaration is due, and the person must hold the invoices or documents at the time it files that declaration.","evidenceIds":["e3","e4"]},{"text":"A credit shown by the declaration is refunded under royal decree no. 4, art. 12; the declaration counts as the refund request.","evidenceIds":["e5"]}],"timing":[{"text":"The special declaration is filed within a month after VAT has become chargeable on the whole taxable amount (art. 2, context passage).","evidenceIds":["e7"]},{"text":"VAT that could not be deducted in the declaration (for example missing invoices) can be reclaimed by a request to the control office before the end of the third calendar year after the cause.","evidenceIds":["e6"]}],"limitations":["Research package rq-3ae7e33a891ef2cdaaba8c67e2613871 (batch P1-069). Assigned passages p-195396a029e75dc5ff5bcbcf, p-60bf91e08965d9541e065e9c, p-a4987e055e89668a0f219879; arts. 1-2 (p-1a4ead069a026d0273f14e08, p-97fc90bc33dede10851de471, replaced from 1 January 2024) were read as context and are not in this batch.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 14 of 3 June 1970 on transfers of buildings and real rights on them; art. 4 is marked as amended from 27 May 2019. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","VAT Code arts. 8 and 44, § 3 (what counts as a new building and when the option applies) were not read. Royal decree no. 4 art. 12 was not read.","For Flie: the contractor's client may be such an occasional seller who needs all construction invoices at the time of the sale. Flie could let the office export a client's invoice list or work history per site, but this is a convenience, not a VAT service.","LR5 improvement 2026-12-11: replaced 'new building' in the title by the operations the decree's art. 1 names, because VAT Code arts. 8 and 44 § 3 (which buildings qualify) were not read (review lp-d182aebca78816e92df516d1).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e8","e9","e10","e11"],"note":"Arts. 1 and 2 of royal decree no. 14 were replaced from 1 January 2024; art. 4 was last amended from 27 May 2019 and art. 5 from 1 January 2011. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29

- inputSha256: `30567e644d36073a023cbde4d8db78277c742b150aa9af169d96cc429a1cb47b`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-7da88ede51fe167636aec589 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-255d4ddb29b77465a890d61c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-fb79836f1b103af5f0c631e9 (context), vat-royal-decrees-fisconet-collection-2026-02/p-86efa6224332982415dfaf06 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-277b80c76b455d3d6f5d4ec9 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-bcdc49c8de793f4b067a797d (cited), vat-royal-decrees-fisconet-collection-2026-02/p-c6ca823133735c4ec07991b7 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-ebf2a9fbe3fb8a6307033e73 (context), vat-royal-decrees-fisconet-collection-2026-02/p-b0ef905d878e7201e69c55aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29","kind":"exception","title":"Royal decree no. 7 on imports, art. 19 (unofficial FisconetPlus coordination): investment goods and equipment of a business that definitively stops its activity outside the EU to carry on a similar activity in the EU, and has declared its start, can be imported free of VAT if used in the business for at least twelve months before, used for the same purposes, suited to the business, and imported within twelve months; non-productive vehicles, fuel and stocks are excluded, and so are transfers that are only a merger or absorption","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-255d4ddb29b77465a890d61c","quote":"les biens\nd'investissement et autres biens d'équipement appartenant à des entreprises qui cessent définitivement leur\nactivité dans le pays tiers ou territoire tiers de provenance pour venir exercer une activité similaire dans la\nCommunauté et qui ont déclaré, au préalable, le commencement de cette activité aux autorités compétentes"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-86efa6224332982415dfaf06","quote":"ont été effectivement utilisés dans l'entreprise\npendant au moins douze mois avant la date de la cessation de l'activité"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-86efa6224332982415dfaf06","quote":"sont destinés à être utilisés aux mêmes usages après ce transfert"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-86efa6224332982415dfaf06","quote":"sont en rapport avec la nature et l'importance de l'entreprise."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-277b80c76b455d3d6f5d4ec9","quote":"a pour cause ou pour objet une fusion avec une entreprise établie\ndans la Communauté ou une absorption par une telle entreprise sans qu'il y ait création d'une activité nouvelle."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bcdc49c8de793f4b067a797d","quote":"les moyens de transport n'ayant pas le caractère d'instruments de production ou de services"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bcdc49c8de793f4b067a797d","quote":"les combustibles et les stocks de matières premières ou de produits ouvrés ou semi-ouvrés"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c6ca823133735c4ec07991b7","quote":"importés avant l'expiration d'un délai de douze mois à compter\nde la date de cessation de l'activité de l'entreprise dans le pays tiers ou territoire tiers de provenance."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-86efa6224332982415dfaf06","quote":"sont destinés à l'exercice d'une activité non exonérée"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7da88ede51fe167636aec589","quote":"(Le texte de l’AR n° 7, article 19, est remplacé à partir du 24.07.2015"}],"actor":{"text":"Business that definitively stops its activity in a non-EU country to carry on a similar activity in the EU and has declared the start of that activity beforehand.","evidenceIds":["e1"]},"action":{"text":"May import its investment goods and other equipment free of VAT.","evidenceIds":["e1"]},"conditions":[{"text":"The goods were actually used in the business for at least twelve months before it stopped abroad (special cases aside), will be used for the same purposes and for a non-exempt activity, and fit the nature and size of the business.","evidenceIds":["e2","e3","e4","e9"]}],"exceptions":[{"text":"Excluded: transport means that are not instruments of production or services, food provisions, fuel and stocks of raw materials or (semi-)finished products; and businesses whose transfer is only a merger with or absorption by an EU business without a new activity.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Import within twelve months of the end of the activity abroad, special cases aside.","evidenceIds":["e8"]}],"limitations":["Research package rq-1c2e8033862969bc68c1faa64e9ea775 (batch P1-069). Assigned passages p-255d4ddb29b77465a890d61c, p-86efa6224332982415dfaf06, p-277b80c76b455d3d6f5d4ec9, p-bcdc49c8de793f4b067a797d, p-c6ca823133735c4ec07991b7.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 7 of 29 December 1992 on imports. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","The parallel customs-duty relief (Regulation (EC) No 1186/2009) was not read. Art. 19 § 2 (agricultural holdings) was not assigned and not read.","For Flie: rarely relevant; no product change.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-07-24","evidenceIds":["e10"],"note":"Art. 19 of royal decree no. 7 was replaced from 24 July 2015 by the royal decree of 29 June 2015. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5

- inputSha256: `ab5839125899b3269a88c1ea35e5f86e83fcf65355a33b9bd292bacb57a0866a`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-de5f6849b888be2d58f68b10 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-aa8ab428529402b7f5f8c299 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-abfce7c59e4454e5bda6bd17 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4726a9a1291493ce98611e26 (context), vat-royal-decrees-fisconet-collection-2026-02/p-aaafa831ba8a8344d6634189 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5","kind":"obligation","title":"Royal decree no. 1 art. 9 §§ 1-2: a taxable person (or non-taxable legal person) that owes the tax as customer, including under the construction reverse charge of art. 20, and does not yet hold the invoice, must draw up its own document at the latest on the 15th day of the month after the month the tax became chargeable, with prescribed mentions","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aa8ab428529402b7f5f8c299","quote":"qui sont redevables de la taxe conformément à l'article 51, § 1er, 2° et § 2, alinéa 1er, du Code, ou"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aa8ab428529402b7f5f8c299","quote":"aux articles 20, 20bis ou 20ter, établissent un document au plus tard le quinzième jour du mois qui suit celui"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aa8ab428529402b7f5f8c299","quote":"lorsqu'ils ne sont pas encore en possession de la"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aa8ab428529402b7f5f8c299","quote":"§ 1er Sauf dans le cas où la facture doit être émise par le cocontractant au nom et pour le compte de"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-abfce7c59e4454e5bda6bd17","quote":"1° la date à laquelle le document est établi;"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-abfce7c59e4454e5bda6bd17","quote":"6° l’indication, par taux, de la base d’imposition et le montant total des taxes dues;"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-abfce7c59e4454e5bda6bd17","quote":"7° une référence au contrat ou à tout autre document établi dans les relations entre les parties"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-de5f6849b888be2d58f68b10","quote":"est modifié à partir du 01.01.2016"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-de5f6849b888be2d58f68b10","quote":"(Le texte de l’AR n° 1, article 9, § 1er, est modifié à partir du 01.01.2016"}],"actor":{"text":"Taxable person or non-taxable legal person liable for the tax as customer under VAT Code art. 51, § 1, 2° and § 2, first paragraph, or under arts. 20, 20bis or 20ter.","evidenceIds":["e1","e2"]},"action":{"text":"Draws up a document with the prescribed mentions (date, parties, VAT number, base and tax per rate, reference to the contract, entry number in the purchase register).","evidenceIds":["e2","e5","e6","e7"]},"conditions":[{"text":"Only when the customer does not yet hold the invoice for the operation.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not when the invoice must be issued by the customer on behalf of the supplier (self-billing).","evidenceIds":["e4"]}],"timing":[{"text":"At the latest on the 15th day of the month after the month in which the tax became chargeable; § 1 amended from 1 January 2016 according to the publisher.","evidenceIds":["e2","e8"]}],"limitations":["Research package rq-3f20b871da3d171396f9af57567016fd.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Relevant to a construction company as customer of subcontracted immovable work under art. 20. VAT Code art. 51 was not read.","For Flie: no direct feature; the company's accounting handles this document.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e9"],"note":"Art. 9 of royal decree no. 1 was last amended from 1 January 2016 (§ 1). The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c4a31f43-af74-4637-996c-a7a5572ca6df

- inputSha256: `3c2de0e132b7d285b0164cf6e18553c404b4d94d707aee8592b62cd6033bccf1`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-2261853efaba55d4d8a53076 (context), vat-royal-decrees-fisconet-collection-2026-02/p-d0cfdf7e2abf3c7031513aef (cited), vat-royal-decrees-fisconet-collection-2026-02/p-6a5d5d6400a175e6f923d49f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-bbbbf1fa1ae63b9dbcd2b28d (cited), vat-royal-decrees-fisconet-collection-2026-02/p-63ff3c1f9d60238358300545 (context), vat-royal-decrees-fisconet-collection-2026-02/p-d543198a6886aaa1056a9c27 (context), vat-royal-decrees-fisconet-collection-2026-02/p-565de93bd89afcff39512b01 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-80b8aeb073ed214964a87d6d (cited), vat-royal-decrees-fisconet-collection-2026-02/p-49d6fa5738b14ffad7f298e9 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-20b7901263eb5300fb10baaa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4a31f43-af74-4637-996c-a7a5572ca6df","kind":"obligation","title":"Royal decree no. 1 art. 14 §§ 1-2 (text from 10 January 2026): taxable persons keep accounts suited to their activity, including at least a purchase register, a sales register (invoices, documents and corrective documents) and, per establishment, a receipts journal for operations without invoice, subject to the derogations of §§ 3-5 (flat-rate scheme: no journal; small-enterprise scheme: no purchase and sales registers if invoices are numbered in an unbroken series and the § 5 register is kept; exempt-only and agricultural-scheme taxable persons: only the § 5 register)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d0cfdf7e2abf3c7031513aef","quote":"Texte à partir du 10.01.2026"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6a5d5d6400a175e6f923d49f","quote":"§ 1er Les assujettis doivent tenir une comptabilité appropriée à l'étendue de leurs activités en vue de"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bbbbf1fa1ae63b9dbcd2b28d","quote":"1° un facturier d'entrée dans lequel ils inscrivent les factures et documents relatifs à leur activité"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bbbbf1fa1ae63b9dbcd2b28d","quote":"2° un facturier de sortie, dans lequel ils inscrivent les factures, les documents visés aux articles 2, 3, 6 et"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bbbbf1fa1ae63b9dbcd2b28d","quote":"3° un journal, par siège d'exploitation, dans lequel s'inscrivent les recettes relatives aux opérations pour"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bbbbf1fa1ae63b9dbcd2b28d","quote":"à l'exception de ceux qui effectuent exclusivement des opérations visées"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-565de93bd89afcff39512b01","quote":"§ 3. Par dérogation au paragraphe 2, 3°, les assujettis qui bénéficient du régime forfaitaire établi par"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-565de93bd89afcff39512b01","quote":"l'article 56, du Code, sont dispensés de la tenue du journal."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-80b8aeb073ed214964a87d6d","quote":"§ 4. Les assujettis visés à l'article 56ter du Code sont dispensés de la tenue des registres visés au"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-80b8aeb073ed214964a87d6d","quote":"classement qu'ils leur assignent lors de leur réception, de leur émission ou de leur établissement et qu'ils"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-80b8aeb073ed214964a87d6d","quote":"tiennent le registre visé au paragraphe 5."},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-49d6fa5738b14ffad7f298e9","quote":"§ 5. Par dérogation au paragraphe 2, les assujettis qui effectuent exclusivement des opérations exemptées"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-49d6fa5738b14ffad7f298e9","quote":"bénéficient du régime agricole visé à l’article 57 du Code doivent tenir un registre dans lequel ils inscrivent les"}],"actor":{"text":"Taxable persons.","evidenceIds":["e2"]},"action":{"text":"Keep accounts with at least a purchase register, a sales register and a receipts journal per establishment.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"Not those that only perform operations of VAT Code arts. 8 and 8bis.","evidenceIds":["e6"]},{"text":"Taxable persons under the flat-rate scheme of VAT Code art. 56 are dispensed from keeping the receipts journal (art. 14 § 3).","evidenceIds":["e7","e8"]},{"text":"Taxable persons under the small-enterprise exemption scheme of VAT Code art. 56ter are dispensed from the purchase and sales registers when they keep the invoices and documents (or their duplicates) in an unbroken series of filing numbers assigned on receipt, issue or drawing up, and keep the register of § 5 (art. 14 § 4).","evidenceIds":["e9","e10","e11"]},{"text":"By derogation from § 2, taxable persons that only make operations exempt under VAT Code art. 44 without any right to deduct, and those under the agricultural scheme of VAT Code art. 57, keep a single register of the invoices and documents for operations on which they owe the tax under the provisions listed in § 5 (art. 14 § 5).","evidenceIds":["e12","e13"]}],"timing":[{"text":"Text from 10 January 2026 according to the publisher.","evidenceIds":["e1"]}],"limitations":["Research package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","For Flie: bookkeeping stays in the company's accounting software; Flie's exports are input, not the VAT registers.","LR5 improvement 2026-12-11: added the §§ 3-5 derogations of art. 14 as exceptions and qualified the title (review lp-d182aebca78816e92df516d1). § 6 (non-taxable legal persons keep the § 5 register) is outside this record's actor and not restated.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e1"],"note":"Art. 14 of royal decree no. 1 is printed in its text from 10 January 2026. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-royal-decrees-fisconet-collection-2026-02 p-d62301eff0c3b72fe1bbbf7d (cited by lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f)

```text
Article 18
(Le texte de l’AR n° 1, article 18, est remplacé (Art. 6, AR 29.09.2024, M.B. 23.10.2024, p. 123175, Numac : 2024009309) à partir du 01.01.2025
(Art. 22, alinéa 1er, AR 29.09.2024))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-926ec19f939e8d7d607f8755 (cited by lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f)

```text
§ 1er. Les assujettis tenus au dépôt de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du Code,
déposent cette déclaration par voie électronique.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d077c922aba9d9755e9b4838 (cited by lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f)

```text
§ 2. Les assujettis visés au paragraphe 1er, sont dispensés de l'obligation du dépôt par voie électronique
aussi longtemps qu'ils ne disposent pas des moyens informatiques nécessaires pour remplir cette obligation.
Le ministre des Finances ou son délégué règle les modalités d'application de cette dispense.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-734546405ce9600e54e180c8 (context by lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f)

```text
§ 3. Les assujettis tenus au dépôt des déclarations visées aux articles 17, paragraphes 1er, 2, et 4 et 17ter:
a) qui ne déposent pas ces déclarations par voie électronique, utilisent les formulaires qui sont mis à leur
disposition par l'administration et dont le modèle figure à l'annexe I au présent arrêté en ce qui
concerne la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du Code, et à l'annexe III en ce qui
concerne la déclaration visée à l'article 53ter, 1°, du Code. La description des grilles de la déclaration
dont le modèle figure à l'annexe I précitée, fait l'objet de l'annexe II au présent arrêté ;
b) qui déposent ces déclarations par voie électronique, transmettent selon les modalités fixées par le
ministre des Finances ou son délégué, les mêmes données que celles contenues dans la déclaration
visée sous a).
```

### vat-royal-decrees-fisconet-collection-2026-02 p-886aa7a529549d362c631375 (context by lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f)

```text
Article 17ter
- AR n°1 / 18 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
(Le texte de l’AR n° 1, article 17ter, est inséré (Art. 5, AR 29.09.2024, M.B. 23.10.2024, p. 123175, Numac : 2024009309) à partir du 01.01.2025
(Art. 22, alinéa 1er, AR 29.09.2024))
La personne tenue au dépôt de la déclaration visée à l'article 53ter, 1°, du Code, remet cette déclaration au
service indiqué par le ministre des Finances ou son délégué, au plus tard le vingt-cinquième jour qui suit la
période à laquelle elle se rapporte.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fe090a5d81134fceca139677 (context by lk-8bbe4614-a722-427e-b476-ca6842222e8c)

```text
Article 6
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c26ed4ae00b39bb169dce113 (cited by lk-8bbe4614-a722-427e-b476-ca6842222e8c)

```text
§ 1er. L'assujetti qui cesse d'être soumis au régime de la franchise de taxe conformément à l'article 5, peut
exercer son droit à déduction par voie de révision pour :
1° les biens et les services autres que les biens d'investissement, non encore utilisés au moment du
changement de régime de taxation ;
2° les biens d'investissement qui subsistent lors de ce changement, pour autant que ces biens soient
encore utilisables et que la période fixée par l'article 48, § 2, du Code ou en exécution de cette
disposition, ne soit pas encore expirée.
La révision à opérer en ce qui concerne les biens d'investissement visés à l'alinéa 1er, 2°, est d'un montant
égal à la taxe qui n'a pu être déduite, diminué d'un cinquième, d'un quinzième ou d'un vingt-cinquième suivant
la distinction faite d'après la nature du bien conformément à l'article 9 de l'arrêté royal n° 3, du 10 décembre
1969, relatif aux déductions pour l'application de la taxe sur la valeur ajoutée, par année écoulée depuis le 1er
janvier de l'année au cours de laquelle les biens d'investissement ont été mis en service jusqu'au 31 décembre
de l'année qui précède celle au cours de laquelle intervient le changement de régime d'imposition.
Les révisions visées à l'alinéa 1er s'opèrent en tenant compte des articles 45 à 49 du Code et ne peuvent
s'appliquer que moyennant le respect de l'article 3 de l'arrêté royal n° 3, du 10 décembre 1969, relatif aux
déductions pour l'application de la taxe sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-09420b714085cd3c15e25d21 (cited by lk-8bbe4614-a722-427e-b476-ca6842222e8c)

```text
§ 2. La révision est subordonnée à la tenue d'un inventaire des biens et des services non encore utilisés au
moment du changement et d'un relevé des biens d'investissement encore utilisables à ce moment.
Les documents visés à l'alinéa 1er indiquent, de façon détaillée, les biens et les services sujets à révision, la
date et le numéro de la facture d'achat ou du document d'importation, la base sur laquelle ils ont été imposés
à la taxe sur la valeur ajoutée et le montant à revoir.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-85b534265e488859d1d215a0 (cited by lk-8bbe4614-a722-427e-b476-ca6842222e8c)

```text
§ 3. L'assujetti procède à la révision visée au paragraphe 1er, alinéa 1er, 1°, dans une déclaration visée à
l'article 53, § 1er, alinéa 1er, 2°, du Code, déposée avant l'expiration de la troisième année civile qui suit celle
durant laquelle la taxe à déduire est devenue exigible.
L'assujetti procède à la révision visée au paragraphe 1er, alinéa 1er, 2°, dans une déclaration visée à l'article
53, § 1er, alinéa 1er, 2°, du Code, déposée avant l'expiration de la troisième année civile qui suit celle durant
laquelle le changement de régime de taxation a eu lieu.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-90fe391b6845b4b53871b24a (context by lk-8bbe4614-a722-427e-b476-ca6842222e8c)

```text
Article 7
- AR n° 19 / 4 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 19 (2024) -
Les informations visées à l'article 56quinquies, § 2, du Code sont transmises par voie électronique au moyen
d'une application internet déterminée par le ministre des Finances.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-12c2b92b55f4c509713c7f87 (context by lk-8bbe4614-a722-427e-b476-ca6842222e8c, lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Article 14
L'arrêté royal n° 19, du 29 juin 2014, relatif au régime de la franchise de taxe sur la valeur ajoutée en faveur
des petites entreprises est abrogé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0ec2033c55d7e4d080bcb9ed (cited by lk-8bbe4614-a722-427e-b476-ca6842222e8c, lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Article 15
Le présent arrêté entre en vigueur le 1er janvier 2025.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a108d29ece0f283ac43a266a (context by lk-8bbe4614-a722-427e-b476-ca6842222e8c, lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Article 16
Le ministre qui a les Finances dans ses attributions est chargé de l'exécution du présent arrêté.
- AR n° 19 / 7 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
Arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée et déterminant la
répartition des biens et des services selon ces taux
Exécution de l'article 37 du Code de la TVA.
Dernièrement modifié par :
*14 FEVRIER 2026. - Arrêté royal modifiant l'arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée et déterminant
la répartition des biens et des services selon ces taux en ce qui concerne la réforme de certains taux de T.V.A. dans le cadre de l'accord budgétaire
pluriannuel, Numac : 2026001322
* 10 FEVRIER 2026. - Loi portant des dispositions diverses en matière de taxe sur la valeur ajoutée, Numac: 2026001291
```

### vat-royal-decree-2025-12-17 p-ae205c02d328b3d8a088b5f0 (context by lk-8bbe4614-a722-427e-b476-ca6842222e8c, lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Art. 25. In het opschrift van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 29 juni 2021, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-cf14228dc669c540e518421a (cited by lk-8bbe4614-a722-427e-b476-ca6842222e8c, lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Art. 26. In artikel 2 van het koninklijk besluit nr. 19 van 15 december 2024 met betrekking tot de vrijstellingsregeling van belasting over de toegevoegde waarde in het voordeel van kleine ondernemingen, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-564281cf9565cc72d64ef499 (context by lk-8bbe4614-a722-427e-b476-ca6842222e8c, lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Art. 27. In artikel 8 van het koninklijk besluit nr. 22 van 15 september 1970 met betrekking tot de bijzondere regeling voor landbouwondernemers inzake belasting over de toegevoegde waarde, vervangen bij het koninklijk van 27 december 2021 en laatstelijk gewijzigd bij het koninklijk besluit van 15 december 2024, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decrees-fisconet-collection-2026-02 p-00dac75f1624c9be75cba1d6 (context by lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Article 4
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0ec2d1ee093a5bb4aabaca61 (cited by lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
§ 1er. L'assujetti qui, conformément à l'article 3, § 2, cesse d'être soumis au régime normal de la taxe ou au
régime forfaitaire établi par l'article 56 du Code, procède à la révision des déductions qu'il a opérées des taxes
ayant grevé :
1° les biens et les services autres que les biens d'investissement, non encore utilisés au moment du
changement de régime de taxation ;
2° les biens d'investissement qui subsistent lors de ce changement, pour autant que ces biens soient
encore utilisables à ce moment et pour lesquels la déduction initiale est sujette à révision.
Le passage au régime de la franchise de taxe est assimilé à la perte de la qualité d'assujetti au sens de l'article
49, 3°, du Code.
- AR n° 19 / 2 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 19 (2024) -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0eaec7aadc958b2549b1ccb9 (cited by lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
§ 2. Le montant des taxes à reverser conformément au paragraphe 1er est calculé sur la base d'un
inventaire des biens et des services non encore utilisés au moment du changement et d'un relevé des biens
d'investissement encore utilisables à ce moment.
Les documents visés à l'alinéa 1er indiquent, de façon détaillée, les biens et les services sujets à révision, la
date et le numéro de la facture d'achat ou du document d'importation, la base sur laquelle ils ont été imposés
à la taxe sur la valeur ajoutée et le montant à revoir.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-57c6b5103bd6faf10055fc39 (cited by lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
§ 3. L'assujetti procède à la révision visée au paragraphe 1er lors du dépôt de la déclaration visée à l'article
53, § 1er, alinéa 1er, 2°, du Code relative aux opérations du dernier mois qui précède le changement de régime
de taxation.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f61030a762c0417fc5cf1fa5 (context by lk-93bdd46d-c7ea-4698-9d95-fd075790dfaf)

```text
Article 5
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6b38349fb1e5e3c75fad3c5b (context by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
§ 2. Pour l’application du paragraphe 1er, la liste ne doit contenir que les opérations pour lesquelles
l’assujetti ou le membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code, doit, soit émettre une facture
ou le document visé à l’article 53, § 3, du Code, à son client, soit recevoir de son client le document visé par
l’article 4 de l’arrêté royal n° 22 relatif au régime particulier applicable aux exploitants agricoles en matière de
taxe sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a10b5b6735402d17bda51f67 (cited by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
§ 3. Lorsqu’un assujetti visé au paragraphe 1er, n’effectue plus que des opérations exemptées par l’article
44 du Code, n’ouvrant aucun droit à déduction ou qu’il perd cette qualité, la liste de cet assujetti doit être
déposée dans les trois mois de cette modification ou de cette perte.
Lorsqu’une unité T.V.A. au sens de l’article 4, § 2, du Code, n’effectue plus que des opérations exemptées par
l’article 44 du Code, n’ouvrant aucun droit à déduction ou qu’elle perd la qualité d’assujetti, les listes des
membres de cette unité T.V.A. doivent être déposées dans les trois mois de cette modification ou de cette
perte.
Lorsqu’un membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code, cesse son activité, la liste de ce
membre doit être déposée dans les trois mois de la cessation.
- AR n° 23 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 23 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0f8dbb3b51254e1e73b4dc75 (cited by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
Article 2
(Le texte de l’AR n° 23, article 2, § 3, 1°, est modifié à partir du 16.05.2014 (Art. 20, AR 24.01.2015, M.B. 20.02.2015, Ed. 2, p. 13872))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-933a0baf6e2c9b11b0c72d87 (cited by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
§ 1er. Les personnes visées à l’article 53quinquies, du Code, qui sont tenues au dépôt de la déclaration visée
à l’article 53, § 1er, alinéa 1er, 2°, du Code, ainsi que les membres d’une unité T.V.A. visés à l’article 50, § 1er,
alinéa 1er, 6°, du Code, doivent déposer la liste par voie électronique.
Ceux-ci sont dispensés de l’obligation du dépôt par voie électronique aussi longtemps qu’ils, ou le cas échéant,
la personne qui est mandatée pour le dépôt de la liste susvisée, ne disposent pas de moyens informatiques
nécessaires pour remplir cette obligation.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-17c7f5aef5ac2e98f4c50ad1 (cited by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
§ 2. Les personnes visées à l’article 53quinquies, du Code, qui ne sont pas tenues au dépôt de la déclaration
visée à l’article 53, § 1er, alinéa 1er, 2°, du Code, à l’exception des membres d’une unité T.V.A. visés au
paragraphe 1er, alinéa 1er, choisissent de déposer la liste visée à l’article 1er, soit par voie électronique, soit
sur un support papier.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-ac5f886d2114156d8364118a (cited by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
§ 3. Les personnes visées à l’article 53quinquies, du Code :
1° qui ne déposent pas la liste par voie électronique, doivent utiliser la formule qui leur est procurée par
l’administration en charge de la taxe sur la valeur ajoutée, et dont le modèle figure à l’annexe au présent
arrêté. Elles déposent cette liste au service indiqué par le Ministre des Finances;
2° qui déposent la liste par voie électronique, doivent transmettre les informations prévues à l’annexe au
présent arrêté. Elles déposent cette liste à l’adresse électronique créée à cet effet par le Ministre des
Finances ou son délégué.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2d8a581b0476774a2be1b8c7 (context by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
§ 4. Le Ministre des Finances ou son délégué règle les modalités d’application du présent article.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-616a65b6f976ce6a738d4c43 (context by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
Article 3
(Le texte de AR n° 23, article 3, est abrogé (Art. 8, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac : 2024011655) à partir du 01.01.2025
(Art. 16, AR 15.12.2024))
(Abrogé)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-3820e3de9af52566c7a96c63 (cited by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
Article 4
(Le texte de AR n° 23, article 4, est applicable à partir du 01.01.2010 (AR 09.12.2009, M.B. 17.12.2009))
Les assujettis visés à l’article 5, § 2, de l’arrêté royal n° 50 relatif au relevé à la T.V.A. des opérations
intracommunautaires, sont tenus de compléter la liste visée à l’article 1er, par une déclaration par laquelle ils
font connaître qu’ils sont tenus au dépôt du relevé intracommunautaire annuel visé à l’article 5, § 2, de l’arrêté
royal n° 50 précité ou qu’ils ne sont pas tenus au dépôt de ce relevé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-187e2c6f98c855544256f744 (context by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
Article 5
(Le texte de AR n° 23, article 5, est applicable à partir du 01.01.2010 (AR 09.12.2009, M.B. 17.12.2009))
Les personnes visées à l’article 53quinquies, du Code, tiennent des comptes clients ou tous autres documents
permettant de satisfaire aux prescriptions du présent arrêté et au contrôle du respect de celles-ci.
- AR n° 23 / 2 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 23 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0a95f1e04a54622d294a635e (context by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
Article 14
(Le texte de l’AR n° 22, article 14, est applicable à partir du 01.01.1971 (Art. 98, L 03.07.1969))
Notre Ministre des Finances est chargé de l’exécution du présent arrêté.
- AR n° 22 / 6 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 23 -
Arrêté royal n° 23, du 9 décembre 2009, relatif à la liste annuelle des clients assujettis à la T.V.A.
Exécution des articles 53quinquies et 53 octies du Code de la TVA.
Coordination officieuse, n° 5 - Dernièrement modifié à partir du 01.01.2025 (AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac :
2024011655)
L’arrêté royal du 9 décembre 2009 remplace, à partir du 01.01.2010, l'arrêté royal n° 23 du 29 décembre
1992 réglant les modalités d'application de l'article 53quinquies du Code de la taxe sur la valeur ajoutée.
(AR 09.12.2009, M.B. 17.12.2009)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d61907f21a1bddf1964c8952 (cited by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
Article 1
(Le texte de AR n° 23, article 1er, § 1er, alinéa 1er, est modifié à partir du 16.05.2014 (Art. 20, AR 24.01.2015, M.B. 20.02.2015 – Ed. 2, p.
13872))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-9836aec6d682991b1d265be3 (context by lk-99edbac4-62e1-47e8-894f-c93a9328aa33)

```text
§ 1er. Les personnes visées à l’article 53quinquies, du Code, sont tenues de déposer auprès de
l’administration en charge de la taxe sur la valeur ajoutée, chaque année avant le 31 mars, une liste contenant,
pour chaque client qui doit être identifié à la T.V.A. en vertu de l’article 50 du Code, à l’exception des personnes
morales non assujetties et des clients assujettis qui effectuent exclusivement des opérations exemptées de
la taxe en vertu de l’article 44 du Code, et auquel ils ont livré des biens ou fourni des services au cours de
l’année précédente, les indications suivantes :
1° le numéro d’identification à la T.V.A. de ce client assujetti ou le sous-numéro d’identification à la T.V.A.
de tout client, membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code;
2° le montant total, taxe non comprise, des biens qui lui ont été livrés et des services qui lui ont été fournis;
3° le montant total de la taxe qui lui a été portée en compte.
Lorsqu’aucune opération visée par la liste n’a été effectuée, les personnes visées à l’alinéa 1er sont tenues
d’en informer l’administration selon les modalités fixées par le Ministre des Finances ou son délégué.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-3f49c5899f49f06861f56c38 (context by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Article 4
(Le texte de l'AR n° 9, article 4 est applicable à partir du 01.01.1971 (AR 12.03.1970, M.B. 18.03.1970))
Notre Ministre des Finances est chargé de l’exécution du présent arrêté.
- AR n° 9 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 10 -
Arrêté royal n° 10, du 29 décembre 1992, relatif aux modalités d'exercice des options, aux notifications
préalables et aux déclarations de commencement, de changement et de cessation d'activité en matière de
taxe sur la valeur ajoutée
(L’intitulé de l’AR n° 10, est modifiée à partir du 01.07.2021 (Art. 13, M.B. 01.07.2021, Ed. 1, p. 66782, Numac : 2021042537) et encore modifié
à partir du 10.01.2026 (Art.25 , AR 17.12.2025, M.B. 31.12.2025, pg. 99228, Numac: 2025009888)
Exécution des articles 15, § 5 ; 25ter, § 1er ; 53, § 1er, alinéa 1er, 1° ; 53bis, 53octies du Code de la TVA
Dernièrement modifié à partir du 10.01.2026 par :
- 17 décembre 2025. - Arrêté royal modifiant les arrêtés royaux nos 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 et 59 en matière de taxe sur la
valeur ajoutée, p. 99208, Numac: 2025009888
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a9bddad07d235ca6a7cb96cb (cited by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Article 1
(Le texte de l’AR n° 10, article 1er, alinéa 5, est remplacé et un alinéa 6 est inséré à partir du 05.12.2019 (Art. 8, AR 07.11.2019, M.B. 25.11.2019,
p. 108072))
Toute personne doit, avant d'exercer une activité économique qui lui donne la qualité d'assujetti à la taxe sur
la valeur ajoutée, en faire la déclaration au service compétent de l'administration en charge de la taxe sur la
valeur ajoutée dont il relève.
Cette déclaration mentionne notamment : la dénomination et la forme juridique sous lesquelles le déclarant
exerce son activité économique, selon le cas l'adresse du siège social ou du domicile, l'adresse du siège
administratif principal et du siège d'exploitation du déclarant, une description précise de l'activité économique,
la date de début de l'activité économique qui sera exercée et une évaluation du chiffre d'affaires qui sera
réalisé.
Lorsque le déclarant n'est pas établi en Belgique et qu'il ne fait pas agréer un représentant responsable, cette
déclaration mentionne, en outre, une adresse en Belgique où les livres et documents que le déclarant est tenu
de conserver en vertu de l'article 60 du Code seront communiqués à toute réquisition des agents de
l'administration en charge de la taxe sur la valeur ajoutée, conformément à l'article 61, § 1er, du Code.
Est dispensée de la déclaration prévue à l'alinéa 1er, la personne qui effectue exclusivement dans l'exercice
de son activité économique des opérations exemptées par application de l'article 44 du Code ne lui ouvrant
aucun droit à déduction, à l'exception des groupements autonomes de personnes visés à l'article 44, § 2bis,
du Code.
Le groupement autonome de personnes visé à l'article 44, § 2bis, du Code est également tenu, conformément
```

### vat-royal-decrees-fisconet-collection-2026-02 p-578c4e604b1d1f2e3b211bea (context by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
à l'article 44, § 2bis, alinéas 3 et 4, du Code, de communiquer au service compétent de l'administration en
charge de la taxe sur la valeur ajoutée, sur papier ou sous format électronique, une liste reprenant le nom, la
forme juridique, l'adresse, le numéro d'entreprise et la nature de l'activité de ses membres, dans le mois qui
suit le commencement de son activité.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0f390e4c5995c09737bb206b (cited by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Article 2
(Le texte de l’AR n° 10, article 2, alinéa 1er est modifié (Art. 5, AR 26.10.2022, M.B. 10.11.2022 - Ed. 2, p. 82151, Numac : 2022042522) et
l’alinéa 4 est modifié (Art. 20, AR 26.10.2022) à partir du 01.12.2022)
Tout assujetti tenu à la déclaration prévue à l'article 1er qui change de domicile ou de siège social, qui modifie
la dénomination ou la forme juridique sous lesquelles il exerce son activité économique, qui crée, déplace ou
supprime un siège administratif, un siège d'exploitation ou un établissement professionnel, qui modifie en
- AR n° 10 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 10 -
tout ou en partie son activité économique, qui modifie l'adresse de communication visée à l'article 61, § 1er,
alinéa 6, du Code, qui est tenu de communiquer au moyen de ce cette déclaration, conformément au Code ou
à ses arrêtés d'exécution, certaines informations relatives à son activité économique, ou qui n'effectue plus
que des opérations exonérées par l'article 44 du Code, doit en faire la déclaration, dans un délai d'un mois, au
service compétent de l'administration dont il relève.
Par dérogation à l'alinéa 1er, le groupement autonome de personnes visé à l'article 44, § 2bis, alinéa 3, du
Code, informe, conformément à l'article 44, § 2bis, alinéa 3, du Code, sur papier ou sous format électronique,
le service compétent de l'administration du seul changement de tout ou partie de son activité économique
dans le mois qui suit cet évènement. En cas d'adhésion ou de retrait d'un membre d'un groupement autonome
de personnes visé à l'article 44, § 2bis, du Code, ou de modification de l'activité de l'un de ses membres, le
groupement en informe, conformément à l'article 44, § 2bis, alinéas 3 et 4, du Code, sur papier ou sous format
électronique, le même service dans le mois qui suit cet évènement.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-680066fde90e2ee5cf1adb99 (context by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Tout assujetti ayant droit à la restitution prévue à l’article 8 1 de l’arrêté royal n° 4, précité, et n’ayant pas
encore communiqué à l’administration ses données bancaires, y compris l’IBAN et le BIC, doit reprendre ces
données dans la déclaration visée à l’alinéa 1er.
Toute modification des données bancaires communiquées à l’administration conformément à l’alinéa 3 ou
l’article 1er doit se faire selon les modalités prévues à l’alinéa 1er.
Pour la restitution de l’excédent visé à l’article 8 1 de l’arrêté royal n° 4, précité, cette modification a effet le
premier jour du deuxième mois qui suit la période à laquelle se rapporte cet excédent, lorsque cette
modification est introduite avant la fin du mois qui suit cette même période.
Le Ministre des Finances ou son délégué peuvent dispenser, dans les cas qu'ils déterminent, de la déclaration
prévue à l'alinéa 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7e2c19031979aec54c1e49c4 (cited by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Article 3
(Le texte de l’AR n° 10, article 3, est modifié à partir du 22.07.2019 (Art. 2, AR 28.06.2019, M.B. 12.07.2019, p. 70370))
Tout assujetti tenu à la déclaration prévue à l'article 1er qui cesse d'exercer toute activité économique lui
donnant la qualité d'assujetti, doit, dans un délai d'un mois, en faire la déclaration au service compétent de
l'administration dont il relève.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-80acf6e4d4edb91939e84532 (context by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Article 4
(Le texte de l’AR n° 10, article 4, §§ 1 et 2, est modifié à partir du 01.12.2022 (Art. 6, AR 26.10.2022, M.B. 10.11.2022 - Ed. 2, p. 82151, Numac
: 2022042522))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-663bd22d9201a436ebe0c775 (context by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
§ 3. L'assujetti visé au paragraphe 2 déclare selon les modalités de déclaration de l'option visées au
paragraphe 2, alinéas 1er et 2, le dépassement du seuil de 10.000 euros visé à l'article 15, § 2, alinéa 2, 3°,
du Code, dès la première opération, considérée pour sa totalité, par laquelle le seuil est dépassé et la date à
partir de laquelle a eu lieu ce dépassement.
Toutefois, l'assujetti est dispensé de cette déclaration lorsqu'une telle déclaration a été faite au cours de
l'année civile précédente ou lorsqu'au cours d'une des deux années civiles précédentes ou au cours de cette
même année, l'option visée au présent article a été appliquée.
Le ministre des Finances ou son délégué détermine la forme et la manière dont la déclaration est effectuée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0e235c663bf2c6532ecb2c5b (cited by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Article 7bis
(Le texte de l’AR n° 10, article 7bis, est modifié à partir du 22.07.2019 (Art. 6, AR 28.06.2019, M.B. 12.07.2019))
Les renseignements visés aux articles 1er, 2 et 3 ne doivent être fournis que pour autant qu'ils n'ont pas déjà
été communiqués à la Banque-Carrefour des Entreprises visée à la loi du 16 janvier 2003 portant création
d'une Banque-Carrefour des Entreprises, modernisation du registre de commerce, création de guichets-
entreprises agréés et portant diverses dispositions. Les renseignements visés peuvent également être
- AR n° 10 / 4 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 10 -
fournis au service compétent de l'administration dont l'assujetti relève par l'entremise d'un guichet-
entreprise agréé conformément à la loi précitée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-293343abd95003a9fa6da9fa (context by lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8)

```text
Article 7ter
(Le texte de l’AR n°10, article 7ter, est remplacé à partir du 01.07.2021 (Art. 15, AR 29.06.2021, M.B. 01.07.2021, p. 66782, Numac :
2021042537))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-20b7901263eb5300fb10baaa (context by lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362, lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
§ 6. Les personnes morales non assujetties doivent tenir le registre visé au § 5.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-ce8b6db284a904adddad75ad (cited by lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362)

```text
Article 15
Texte actuel, à partir du 10.01.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-df8f59c2d84faff3b2361d1c (cited by lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362)

```text
§ 1er Les registres tenus sous forme papier qui font partie de la comptabilité forment, chacun dans sa
fonction, une série continue ; au plus tard au moment de leur emploi, ils sont identifiés par la spécification de
cette fonction, leur place dans cette série, le nom ou la dénomination sociale de l'assujetti, du membre de
l'unité T.V.A. au sens de l'article 4, § 2, du Code ou de la personne morale non assujettie et son numéro
d'identification à la T.V.A., visé à l'article 50, du Code. Les registres tenus au moyen d'un système électronique
sont identifiés par le nom ou la dénomination sociale de l'assujetti, du membre de l'unité T.V.A. au sens de
l'article 4, § 2, du Code ou de la personne morale non assujettie et son numéro d'identification à la T.V.A., visé
à l'article 50 du Code.
Les registres visés à l'article 14, tenus sous forme papier, peuvent l'être sur feuilles mobiles, à l'exception du
journal des recettes et du registre centralisateur visés au paragraphe 2, 3°, de cet article. Les feuilles mobiles
doivent être numérotées au plus tard au moment de l'emploi de ces feuilles.
Les feuilles du journal des recettes et du registre centralisateur visés à l'article 14, § 2, 3° tenus sous forme
papier, doivent être numérotées au plus tard au moment de l'emploi de ces registres.
Le journal des recettes doit couvrir les opérations effectuées au cours d'une période égale à douze mois.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-144ed38296a072e99966473b (cited by lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362)

```text
§2 Les inscriptions relatives à la comptabilité s'appuient sur des pièces justificatives, datées et
conservées, selon le cas, en original ou en copie.
En cas d'application de l'article 14, § 2, 3°, alinéa 3, les tickets de caisse enregistrés dans la caisse
enregistreuse électronique constitueront ces pièces justificatives.
Les inscriptions dans les registres tenus sous forme papier sont faites sans retard, par ordre de dates, sans
blanc ni lacune; en cas de rectification, l'écriture primitive doit rester lisible; les totaux de chaque page sont
reportés en haut de la page suivante.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-53fd94ef5541285442385a47 (context by lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362)

```text
§3 Les inscriptions dans les registres, visées à l'article 14, § 2, 1° et 2° et §§ 5 et 6, comportent
notamment:
a) le numéro d'ordre attribué à la facture ou au document;
- AR n°1 / 15 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
b) la date de la facture ou du document;
c) le nom ou la dénomination sociale du cocontractant;
d) par facture ou par document et, lorsque c'est nécessaire, par taux, la base d'imposition et le montant
de la taxe correspondante;
e) le prix de l'opération lorsque celle-ci n'est pas imposable;
f) une ventilation en vue de l'établissement des déclarations visées aux articles 53, § 1er, alinéa 1er, 2° ,
et 53ter, 1°, du Code, ainsi que, à la fin de chaque période de déclaration, par grille de déclaration, le
montant total de la période;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-722da58b90fc79a8fcf8dd74 (cited by lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362)

```text
§4 Par siège d'exploitation, le montant total des recettes de chaque journée est inscrit au jour le jour dans
le journal des recettes ou est enregistré au jour le jour par l'utilisation de la caisse enregistreuse électronique
visée à l'article 14, § 2, 3°, alinéa 3.
Une inscription distincte, avec indication de la nature des biens vendus, est cependant nécessaire pour les
recettes provenant de la livraison des biens dont le prix par unité commerciale usuelle, excède 500 EUR , y
compris la taxe sur la valeur ajoutée.
L'inscription distincte visée à l'alinéa 2 peut être remplacée par une inscription globale journalière lorsque les
documents justificatifs qui doivent être établis, portent, outre la recette, l'indication précise de la nature des
biens vendus.
Lorsque les recettes sont soumises à des taux différents, elles sont inscrites par taux. Dans les cas qu'ils
déterminent et aux conditions qu'ils fixent, le Ministre des Finances peuvent cependant déroger à cette
prescription en autorisant l'inscription des recettes sans distinction selon le taux de taxe et l'utilisation de
formules appropriées pour la ventilation de ces recettes par taux.
En outre, selon le cas, dans le seul journal des recettes ou dans le registre centralisateur, sont inscrits, par
taux, à la fin de chaque période de déclaration, le montant total de la base d'imposition ainsi que le montant
total de la taxe correspondante, relatifs à la période .
```

### vat-royal-decrees-fisconet-collection-2026-02 p-de83694f0fa12237cd8aa2a8 (context by lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362)

```text
Article 16
(Le texte de l’AR n° 1, article 16, § 1, est remplacé à partir du 01.07.2021 (Art. 2, AR 29.06.2021, M.B. 01.07.2021, p. 66782, Numac :
2021042537))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-156703b218d5747d00fabb28 (context by lk-a55fcf40-d233-499e-b897-16f38378f7e1)

```text
23.10.2024, p. 123175, Numac : 2024009309) à partir du 01.01.2025 (Art. 22, alinéa 1er, AR 29.09.2024). 2. L’intitulé de la
rubrique est modifié (Art. 9, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac : 2024011655) également à partir du
01.01.2025 (Art. 16, AR 15.12.2024))
A. Non-dépôt 1.000 EUR par déclaration
B. Dépôt tardif 100 EUR par déclaration et par mois
de retard (1) avec un maximum de
1.000 EUR
C. Non remplie correctement Par déclaration :
- Irrégularités purement acci-
dentelles : 80 EUR
- Autres irrégularités : 500 EUR
(1) Toute fraction de mois est comptée pour un mois entier.
- AR n° 44 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 44 (2012) -
D. Non-respect de la procédure de dépôt 400 EUR par déclaration
E. (Abrogé)
III. Autres déclarations
A. Non-dépôt 500 EUR par déclaration
B. Dépôt tardif 100 EUR par déclaration et par mois
de retard (1) avec un maximum de
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bf58c95e76004ac465b08951 (cited by lk-a55fcf40-d233-499e-b897-16f38378f7e1)

```text
500 EUR
C. Non remplie correctement Par déclaration :
- Irrégularités purement acci-
dentelles : 80 EUR
- Autres irrégularités : 300 EUR
D. Non-respect de la procédure de dépôt 200 EUR par déclaration
E. Non-utilisation du formulaire de paiement fourni par 50 EUR par paiement
l’administration ou de la communication structurée
notifiée par celle-ci
IV. Listes et relevés
1. Liste annuelle des clients assujettis à la T.V.A. visée à l’article 53quinquies du Code
A. Non-dépôt 3.000 EUR par liste
B. Dépôt tardif Par liste :
a) retard de maximum 3 mois - liste néant : 50 EUR
- autre liste : 25 EUR par client à
reprendre avec un minimum de
75 EUR et un maximum de
1.500 EUR
b) retard de maximum 9 mois - liste néant : 150 EUR
- autre liste : 75 EUR par client à
```

### vat-royal-decrees-fisconet-collection-2026-02 p-27495ce1cd8f9cfedce4e55e (cited by lk-a55fcf40-d233-499e-b897-16f38378f7e1)

```text
reprendre avec un minimum de
225 EUR et un maximum de
2.250 EUR
c) retard de plus de 9 mois 3.000 EUR par liste
C. Irrégularités
a) données manquantes 150 EUR par donnée manquante
avec un maximum de 1.350 EUR
b) données erronées
- AR n° 44 / 4 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 44 (2012) -
- données exactes communiquées 25 EUR par donnée erronée avec un
dans les deux mois suivant la date de minimum de 50 EUR et un maximum
dépôt effective de 750 EUR
- autres cas 50 EUR par donnée erronée avec un
maximum de 1.200 EUR
c) non-respect de la procédure de dépôt 400 EUR par liste
2. Relevé des opérations intracommunautaires visé à l’article 53sexies, § 1er, du Code
(AR n° 44, annexe, section 1re, IV, 2. est remplacé à partir du 01.01.2020 (Art. 7, AR 11.12.2019, M.B. 23.12.2019, p.
116136))
A. Non-dépôt - partie 1 : 3.000 EUR
```

### vat-royal-decrees-fisconet-collection-2026-02 p-23858374abc1962b82b72d7c (context by lk-a55fcf40-d233-499e-b897-16f38378f7e1)

```text
- partie 2 : 1.500 EUR
B. Dépôt tardif Par document :
a) retard de maximum 2 mois - partie 1 : 25 EUR par personne
à reprendre
- partie 2 : 15 EUR par personne
à reprendre
avec un minimum de 75 EUR et un
maximum de 1.500 EUR
b) retard de maximum 6 mois - partie 1 : 75 EUR par personne
à reprendre
- partie 2 : 45 EUR par personne
à reprendre
avec un minimum de 225 EUR et un
maximum de 2.250 EUR
c) retard de plus de 6 mois - partie 1 : 3.000 EUR
- partie 2 : 1.500 EUR
C. Irrégularités
a) données manquantes - partie 1 : 150 EUR par donnée
manquante
- partie 2 : 50 EUR par donnée
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1334563f216c95a4dc37e062 (context by lk-a55fcf40-d233-499e-b897-16f38378f7e1)

```text
2. au prix ou aux accessoires du prix.
A) Irrégularités purement accidentelles (14) voir tableau G, VIII, 2
B) Autres irrégularités 50 p.c. de la taxe due sur
l'opération avec un minimum de
50 EUR
3. au nom et à l'adresse de la personne dans le chef de qui la taxe
due pour l'importation doit être acquittée.
A) Irrégularités purement accidentelles (14) néant
B) Autres irrégularités 50 p.c. de la taxe due sur
l'opération avec un minimum de
50 EUR
TABLEAU J
______
AMENDES APPLICABLES EN CAS D'INFRACTIONS
VISEES A L'ARTICLE 71 DU CODE
Indication dans les documents présentés pour justifier une exportation, 10 p.c. de la taxe qui aurait été
soit d'une quantité de biens supérieure à la quantité réellement due, calculée conformément à
exportée, soit d'un prix ou d'une valeur supérieurs au prix réel ou à la l'article 71 du Code, avec un
valeur réelle des biens exportés, soit de biens exportés sous une fausse minimum de 50 EUR
dénomination
```

### vat-royal-decrees-fisconet-collection-2026-02 p-35b94e8d7fdb419df8028c26 (cited by lk-a55fcf40-d233-499e-b897-16f38378f7e1)

```text
- AR n° 41 / 22 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 44 (2012) -
Arrêté royal n° 44, du 9 juillet 2012, fixant le montant des amendes fiscales non proportionnelles en matière
de taxe sur la valeur ajoutée
Exécution de l'article 70, § 4, alinéa 1er du Code de la TVA.
Dernièrement modifié à partir du 10.01.2026 par :
- 17 décembre 2025. - Arrêté royal modifiant les arrêtés royaux nos 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 et 59 en matière de taxe sur la
valeur ajoutée, p. 99208, Numac: 2025009888
Cet arrêté royal remplace, à partir du 01.07.2012 l’arrêté royal n° 44, du 21 octobre 1993, fixant le
montant des amendes fiscales non proportionnelles en matière de taxe sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-95cd01ac0861d72a1ba3fab2 (context by lk-a55fcf40-d233-499e-b897-16f38378f7e1)

```text
Article 1
(Le texte de l’AR n° 44, dd. 09.07.2012, article 1, est applicable à partir du 01.07.2012 (Art. 1, AR 09.07.2012, M.B. 17.07.2012))
Les montants des amendes fiscales non proportionnelles en cas d’infractions visées à l’article 70, § 4, alinéa
1er, du Code de la taxe sur la valeur ajoutée, sont fixés dans l’annexe au présent arrêté.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f1d26290804d93f6727e87b8 (context by lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7)

```text
Article 2
(Le texte de l’AR n° 57, article 2, est applicable à partir du 23.11.2017 (AR 31.10.2017, M.B. 13.11.2017, p. 98505))
L'arrêté royal n° 57, du 17 mars 2010, concernant le lieu des prestations de services en fonction de leur
exploitation ou de leur utilisation effectives en matière de taxe sur la valeur ajoutée est abrogé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-05bcadac666584c0a4a40630 (cited by lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7)

```text
Article 3
(Le texte de l’AR n° 57, article 3, est applicable à partir du 23.11.2017 (AR 31.10.2017, M.B. 13.11.2017, p. 98505))
Le ministre qui a les Finances dans ses attributions est chargé de l'exécution du présent arrêté.
- AR n°57 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 58 -
Arrêté royal n° 58, du 28 mai 2019, relatif à la communication des informations relatives aux bâtiments
nouvellement construits pour l'application de la taxe sur la valeur ajoutée
Exécution de l'article 64, § 4, alinéas 3 et 4, du Code de la TVA.
Coordination officieuse, n° 1 - Inséré à partir du 30.06.2019 (AR 28.05.2019, M.B. 20.06.2019, Ed. 2, p. 63597)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2751ae5641d558e23cf9830e (context by lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7)

```text
Article 1
(Le texte de l’AR n° 58, article 1er, est inséré à partir du 30.06.2019 (Art. 1, AR 28.05.2019, M.B. 20.06.2019, Ed. 2, p. 63597))
Conformément à l'article 64, § 4, du Code, le propriétaire d'un bâtiment nouvellement construit qui a reçu une
demande d'informations, communique, dans les trois mois de la signification du revenu cadastral, les
informations spécifiques suivantes relatives à ce bâtiment :
1° l'adresse et le type de bâtiment ainsi que la référence et la date du permis d'urbanisme délivré par
l'autorité compétente ;
2° le type de travaux effectués au bâtiment et le taux de T.V.A. appliqué sur ces opérations ;
3° les caractéristiques architecturales pertinentes du bâtiment ;
4° es techniques de construction pertinentes ;
5° le coût hors T.V.A. des travaux de construction ;
6° les travaux réalisés personnellement par le propriétaire du bâtiment ;
7° les informations relatives à la destination éventuelle du bâtiment ;
8° les coordonnées manquantes de la personne de contact et la signature du propriétaire.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2fe66730fd0af7b74db8cb88 (cited by lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7)

```text
Article 2
(Le texte de l’AR n° 58, article 2, est inséré à partir du 30.06.2019 (Art. 2, AR 28.05.2019, M.B. 20.06.2019, Ed. 2, p. 63597))
Les informations visées à l'article 1er sont communiquées par voie électronique.
Le propriétaire est dispensé de communiquer ces informations par voie électronique :
a) aussi longtemps qu'il ou le cas échéant, la personne mandatée pour la communication de ces
informations en son nom ne dispose pas des moyens informatiques nécessaires pour remplir cette
obligation;
b) aussi longtemps que l'application en ligne spécifique prévue pour la communication des informations
n'a pas été mise à disposition par l'administration en charge de la taxe sur la valeur ajoutée.
Dans les cas visés à l'alinéa 2, le propriétaire communique les informations visées à l'alinéa 1er, au moyen
d'un formulaire qui est mis à disposition par l'administration, au service de l'administration en charge de la
valeur ajoutée dans le ressort duquel le bâtiment se situe.
Le Ministre des Finances ou son délégué règle les modalités d'application des alinéas 1er à 3, en ce qui
concerne la communication des caractéristiques architecturales pertinentes du bâtiment et des techniques
de construction pertinentes utilisées dans le bâtiment, ainsi que le formulaire au moyen duquel les
informations spécifiques doivent être communiquées.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bb8f8964263d3191a50cf0e6 (context by lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7)

```text
Article 3
- AR n° 58 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 58 -
(Le texte de l’AR n° 58, article 3, est inséré à partir du 30.06.2019 (Art. 3, AR 28.05.2019, M.B. 20.06.2019, Ed. 2, p. 63597))
Le ministre qui a les Finances dans ses attributions est chargé de l'exécution du présent arrêté.
- AR n° 58 / 2 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 59 -
Arrêté royal n° 59, du 18 mai 2020, relatif au prélèvement de cadeaux commerciaux de faible valeur et au
prélèvement à des fins caritatives de biens alimentaires et de biens non alimentaires de première nécessité
autres que les biens pouvant être utilisés de manière durable, en ce qui concerne la taxe sur la valeur ajoutée
Exécution de l'article 12, § 1er, alinéa 3, du Code de la TVA.
Dernièrement modifié à partir du 10.01.2026 par :
- 17 décembre 2025. - Arrêté royal modifiant les arrêtés royaux nos 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 et 59 en matière de taxe sur la
valeur ajoutée, p. 99208, Numac: 2025009888
Cet arrêté royal remplace l'arrêté royal n° 59 du 28 mai 2019 relatif au prélèvement de cadeaux
commerciaux de faible valeur et de biens alimentaires à des fins caritatives en ce qui concerne la taxe sur
la valeur ajoutée, qui est abrogé.
Table des matières
CHAPITRE 1. Les prélèvements de biens en vue de la remise de cadeaux commerciaux de faible valeur
CHAPITRE 2. Les prélèvements de biens en vue de leur remise à des fins caritatives
```

### vat-royal-decrees-fisconet-collection-2026-02 p-45d1b0f74cc66202ce60c73c (context by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
Section 6. - Factures électroniques structurées (art.13ter – art.13quater)
Chapitre II. La comptabilité (art. 14 - art. 16)
Chapitre III. Exigibilité de la taxe. Déclaration. Redevable de la taxe (art. 17 - art. 20ter)
Chapitre IV. Autres obligations (art. 21 - art. 30)
Chapitre V. Disposition temporaire (art. 30bis - art. 33)
Annexes :
Annexe I. Déclaration à la T.V.A.
Annexe II. Description des grilles
Annexe III. Déclaration spéciale à la T.V.A.
- AR n°1 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
CHAPITRE I
LA FACTURATION
Section 1er
Factures et documents à émettre ou à établir
```

### vat-royal-decrees-fisconet-collection-2026-02 p-98cbd67b3fde659582ef7fb9 (cited by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
Article 1
(Le texte de l’AR n° 1, article 1er, alinéa 1er, phrase liminaire, est remplacé (Art. 2, AR 08.07.2025, M.B.14.07.2025, p. 59264, Numac:
2025005169) à partir du 01.01.2026 (Art. 6, AR 08.07.2025))
L'assujetti qui effectue des livraisons de biens ou des prestations de services énumérées ci-après qui ne sont
pas exemptées en vertu de l'article 44 du Code et qui ne sont pas visées à l'article 135, paragraphe 1, points
a) à g), de la directive 2006/112/CE pour des personnes physiques qui les destinent à leur usage privé, émet
une facture lorsque ces opérations ont lieu en Belgique conformément aux articles 14, 14bis, 15 et 21bis du
Code, ou lorsque, avant l'opération, la taxe est exigible par application des articles 17, § 1er, alinéa 3 et 22bis,
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d37cf1bd8bde23b707a6c930 (cited by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
§ 1er, alinéa 3, du Code, sur tout ou partie du prix de l'opération:
1° les livraisons :
a) de véhicules terrestres à moteur, neufs ou d'occasion, d'une cylindrée de plus de 48 centimètres
cube ou d'une puissance de plus de 7,2 kilowatts, destinés au transport de personnes ou de
marchandises et leurs remorques, y compris les voitures mixtes et les remorques pour le
camping;
b) de yachts, bateaux et canots de plaisance;
c) d'avions, hydravions, hélicoptères, planeurs, ballons sphériques ou dirigeables, et d'autres
aéronefs analogues, qu'ils soient plus lourds ou plus légers que l'air, avec ou sans moteur;
2° les livraisons de biens visés à l'article 1er, § 9, du Code ainsi que les constitutions, cessions et
rétrocessions de droits réels portant sur de tels biens, qui ne sont pas exemptées de la taxe
conformément à l'article 44, § 3, 1°, du Code;
3° les opérations énumérées à l'article 20, § 2;
4° les livraisons de biens et les prestations de services destinées à l'érection d'un bâtiment visé à l'article
64, § 4, du Code;
5° les ventes à tempérament et les locations-ventes;
6° les livraisons de biens qui, eu égard à leur nature, à leur conditionnement, aux quantités vendues ou
aux prix pratiqués, sont manifestement destinés à un usage économique, ainsi que les livraisons de
biens de la même espèce que ceux dont l'acquéreur fait le commerce ou qu'il destine normalement à
l'exercice de son activité économique;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-52e55df1d7f6824558e2de61 (cited by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
7° les livraisons effectuées dans des établissements ou des lieux qui ne sont normalement pas
accessibles à des particuliers;
8° les livraisons effectuées par les entreprises de production ou de vente en gros;
- AR n°1 / 2 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
9° les livraisons de pièces détachées, accessoires et équipements pour les biens désignés au 1°, ainsi que
les travaux, autres que le lavage, relatifs à ces biens, en ce compris la livraison des biens utilisés pour
l'exécution de ces travaux, lorsque le prix, y compris la taxe sur la valeur ajoutée, excède 125 euros;
10° les opérations de déménagement ou de garde-meuble et les prestations accessoires à ces opérations;
11° les livraisons de biens et les prestations de services visées à l'article 42, § 3, alinéa 1er, 1° à 8°, du
Code;
12° les livraisons, d'un montant supérieur à 2.500 euros, d'or d'investissement défini à l'article 1er, § 8, du
Code, en ce compris l'or d'investissement représenté par des certificats pour l'or alloué ou non alloué,
ou négocié sur des comptes-or et y compris, notamment, les prêts et les swaps sur l'or qui comportent
un droit de propriété ou de créance sur l'or d'investissement, ainsi que les opérations sur l'or
d'investissement consistant en des contrats « futurs » ou des contrats « forward » donnant lieu à une
transmission du droit de propriété ou de créance sur l'or d'investissement.
Par dérogation à l'alinéa 1er, l'assujetti visé à l'article 50, § 4, du Code est dispensé d'émettre une facture pour
les prestations de services qu'il effectue.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a898c4b72e645f463a8586e6 (context by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
Article 2
(Le texte de l’AR n° 1, article 2, est remplacé à partir du 01.01.2013 (Art. 4, AR 19.12.2012, M.B. 31.12.2012, Ed. 1er))
L'assujetti établit un document et une copie pour les livraisons de biens visées à l'article 39bis, alinéa 1er, 4°,
du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f8fb6fddcce0bbc4f89040b3 (context by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
§ 1er Par dérogation à l'article 51, § 1er, 1°, du Code, le cocontractant de l'assujetti établi en Belgique qui
effectue une des opérations indiquées au paragraphe 2, acquitte la taxe due en raison de cette opération
lorsqu'il est lui-même un assujetti tenu au dépôt de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du
Code. Il acquitte la taxe de la manière prévue au paragraphe 4.
Le cocontractant identifié à la T.V.A. conformément à l'article 50, § 1er, alinéa 1er, 1°, du Code qui n'est pas
tenu au dépôt de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du Code, informe le prestataire de
services, lorsqu'il communique à ce dernier son numéro d'identification à la T.V.A. conformément à l'article
53quater, § 1er, alinéa 1er, 1°, du Code, qu'il ne remplit pas les conditions prévues à l'alinéa 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-57701bb9e32be04ea684252f (cited by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
§ 2. Est visé tout travail immobilier au sens de l'article 19 § 2, du Code.
Sont également visés, dans la mesure ou ils ne sont pas des travaux immobiliers :
1° toute opération comportant à la fois la fourniture et la fixation à un bâtiment :
a) de tout ou partie des éléments constitutifs d'une installation de chauffage central ou de
climatisation, en ce compris les brûleurs, réservoirs et appareils de régulation et de contrôle
reliés à la chaudière ou aux radiateurs;
b) de tout ou partie des éléments constitutifs d'une installation sanitaire d'un bâtiment et, plus
généralement, de tous appareils fixes pour usages sanitaires ou hygiéniques branchés sur une
conduite d'eau ou d'égout;
c) de tout ou partie des éléments constitutifs d'une installation électrique d'un bâtiment, à
l'exclusion des appareils d'éclairage et des lampes;
d) de tout ou partie des éléments constitutifs d'une installation de sonnerie électrique, d'une
installation de détection d'incendie et de protection contre le vol, d'une installation de téléphonie
intérieure;
e) d'armoires de rangement, éviers, armoires-éviers et sous-éviers, armoires-lavabos et sous-
lavabos, hottes, ventilateurs et aérateurs équipant une cuisine ou une salle de bains;
f) de volets, persiennes et stores placés à l'extérieur du bâtiment;
2° toute opération comportant à la fois la fourniture et le placement dans un bâtiment de revêtements de
mur ou de sol, qu'il y ait fixation au bâtiment ou que le placement ne nécessite qu'un simple découpage,
sur place, aux dimensions de la surface à recouvrir;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a1582a0b752cf074d28c633e (context by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
3° tout travail de fixation, de placement, de réparation, d'entretien et de nettoyage des biens visés au 1°
ou 2° ci-avant.
Est aussi visée la mise à disposition de personnel en vue de l'exécution d'un travail immobilier ou d'une des
opérations visées au 1°, 2° ou 3° ci-avant.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2e578e0140336ebd75296f2f (context by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
Article 19
(Le texte de l’AR n° 1, article 19, est abrogé à partir du 10.04.2021 (AR 29.03.2021, M.B. 31.03.2021, p. 30566))
- AR n°1 / 19 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
(Abrogé)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-462a347aad2c7a07d37d9e1e (cited by lk-ad13d54f-21bf-4522-8020-cecfd08d380e)

```text
Article 20
(Le texte de l’AR n° 1, article 20, § 4, est remplacé (Art. 2, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du
01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-36bcb768e578a0a1872ca877 (context by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Article 32
(Le texte de l’AR n° 1, article 32, est applicable à partir du 01.01.1993 (AR 29.12.1992))
Le présent arrêté entre en vigueur le 1er janvier 1993.
(1) L'arrêté royal dd. 15.12.2013 modifiant l'arrêté royal n° 1 du 29 décembre 1992 relatif aux mesures tendant à assurer le
paiement de la taxe sur la valeur ajoutée, est annulé par les arrêts nos 232.545 et 232.548 dd. 14.10.2015, du Conseil
d'Etat, section du contentieux administratif (M.B. 26.02.2016). Voir l’annexe C.
- AR n°1 / 33 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-83d1750e2b2cd5df2bee4707 (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Article 33
(Le texte de l’AR n° 1, article 33, est applicable à partir du 01.01.1993 (AR 29.12.1992))
Notre Ministre des Finances est chargé de l'exécution du présent arrêté.
- AR n°1 / 34 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Annexe I
(AR n° 1, Annexe I, est remplacé à partir du 10.04.2021 (Art. 2, AR 29.03.2021, M.B. 31.03.2021 p. 30566))
- AR n° 1 / 28 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
- AR n° 1 / 29 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Annexe II
DESCRIPTION DES GRILLES
(AR n° 1, Annexe II, est remplacé à partir du 10.04.2021 (Art. 3, AR 16.02.2017, M.B. 23.02.2017, p. 30566))
Cadre 1 : RENSEIGNEMENTS GÉNÉRAUX
Les informations suivantes doivent être communiquées :
- le nom ou la dénomination, l'adresse et le numéro d'identification à la T.V.A. dudéclarant;
- la période de déclaration {selon le cas: mois/année, trimestre/année);
- demande de restitution : marquer la case d'une croix pour demander la restitution de la somme
due par l'Etat après le dépôt de la déclaration {v. arrêté royal n° 4 du 29 décembre 1969 relatif
```

### vat-royal-decrees-fisconet-collection-2026-02 p-56fe009f53243df727ab8517 (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
aux restitutions en matière de taxe sur la valeur ajoutée, article 8, §2);
- demande de formules de paiement : marquer la case d'une croix pour commander des formules
de paiement.
Cadre Il : OPÉRATIONS À LA SORTIE
A. Opérations soumises à un régime particulier
Grille [00] : montant des opérations localisées en Belgique et soumises à un régime particulier
qui, en principe, dispense le déclarant ainsi que son cocontractant d'assurer le
paiement de la taxe ;
- montant des opérations localisées en Belgique et réalisées entre deux
membres d'une même unité T.V.A. au sens de l'article 4, § 2,du Code de la
T.V.A. {y compris celles qui seraient exemptées de T.V.A. en vertu de l'article
44 du Code de la T.V.A. si elles étaienteffectuées en dehors de l'unité T.V.A.);
- montant des opérations effectuées par des assujettis mixtes ou partiels
localisées en Belgique, qui sont exemptées en vertu de l'article 44 du Code
de la T.V.A. et qui n'ouvrent pas de droit à déduction de la taxe en amont ;
- montant des opérations effectuées par des assujettis mixtes ou partiels
localisées dans un autre Etat membre de l'Union européenne, exemptées
ou non de la taxe dans cet Etat membre, qui n'ouvrent pas de droit à
déduction de la taxe belge en amont et qui ne sont pas des prestations de
services à reprendre en grille [44];
```

### vat-royal-decrees-fisconet-collection-2026-02 p-21322ac1b8a1a7ae397945fe (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
- montant des opérations effectuées par des assujettis mixtes ou partiels
localisées dans un pays tiers et qui n'ouvrent pas de droit à déduction de la
taxe belge en amont.
B. Opérations pour lesquelles la T.V.A. est due par le déclarant
- AR n° 1 / 30 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Grilles [01], [02] et [03]: base d'imposition des opérations localisées en Belgique pour
lesquelles la taxe est due par le déclarant en vertu de l'article 51, § 1er,
1°, du Code de la T.V.A.
Grille [01]: opérations soumises au taux de 6 p.c.
Grille [02]: opérations soumises au taux de 12 p.c.
Grille [03] : opérations soumises au taux de 21 p.c.
C. Services pour lesquels la T.V.A. étrangère est due par le cocontractant
Grille [44] : base d'imposition des prestations de services localisées dans un autre Etat
membre en vertu du critère général du lieu du preneur deservices, pour lesquelles
la taxe est due par le cocontractant du déclarant en vertu de l'article 196 de la
directive 2006/112/CE du Conseil du 28 novembre 2006 relative au système
commun de taxe sur la valeur ajoutée, et lorsque ces prestations ne sont pas
exemptées dans cet Etat membre.
D. Opérations pour lesquelles la T.V.A. est due par le cocontractant
```

### vat-royal-decrees-fisconet-collection-2026-02 p-609b535de5fe9c1030654d8d (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Grille [45] : base d'imposition des opérations localisées en Belgique pourlesquelles la taxe
est due par le cocontractant du déclarant en vertu
- de l'article 51, § 2, du Code de la T.V.A. ;
- des articles 20, 20bis et 20terde l'arrêté royal n° 1 du 29 décembre 1992
relatif aux mesures tendant à assurer le paiement de la taxe sur la valeur
ajoutée ;
- d'une autorisation administrative générale ou particulière.
E. Livraisons intracommunautaires exemptées effectuées en Belgique et ventes ABC
Grille [46] : base d'imposition:
- des livraisons de biens localisées en Belgique et exemptées de la taxe en
vertu de l'article 39bis du Code de la T.V.A.;
- des livraisons de biens visées à l'article 25quinquies, § 3, dernier alinéa, du
Code de la T.V.A., réalisées dans l'Etat membre d'arrivée de l'expédition ou
du transport des biens.
F. Autres opérations exemptées et autres opérations effectuées à l'étranger
Grille [47] : base d'imposition:
- des opérations localisées en Belgique et exemptées de la taxe en vertu des
articles 39 à 42 et 44bis du Code de la T.V.A., à l'exception de l'article 39bis
du Code de la T.V.A. ;
- des opérations localisées en Belgique et exemptées de la taxe en vertu de
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d22d214535ec3afbd9f8624c (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
l'article 44 du Code de la T.VA . lorsqu'elles ouvrent, dans le chef du
déclarant, un droit à déduction de la taxe conformément à l'article 45, § 1er,
4° et 5°, du Code de la T.V.A.;
- des opérations réalisées à l'étranger qui ouvrent un droit à déduction de la
taxe en amont en Belgique autres que les prestations de services à inscrire
en grille [44].
- AR n° 1 / 31 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
G. Montant des notes de crédit délivrées et des corrections négatives
Grille [48]: montant des notes de crédit délivrées et des autres corrections négatives relatives
aux opérations inscrites en grilles [44] et [46].
Grille [49]: montant {T.V.A. non comprise) des notes de crédit délivrées et des autres
corrections négatives relatives aux autres opérations du cadre11.
Cadre Ill : OPIERATIONS À L'ENTREE
A. Montant des opérations à l'entrée, y compris les achats réalisés pour effectuer des opérations
exemptées en vertu de l'article 44 du Code de la T.V.A. et qui n'ouvrent pas de droit à déduction et
les achats réalisés par les membres de l'unité T.V.A. au sens de l'article 4, § 2, du Code de la T.V.A.,
auprès d'autres membres de la même unité T.V.A., compte tenu des notes de crédit reçues et
autres corrections
Grille [81] : montant (T.VA. déductible non comprise) des achats de marchandises, matières
```

### vat-royal-decrees-fisconet-collection-2026-02 p-11d875105a4c87c159752bb1 (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
premières et matières auxiliaires.
Grille [82] : montant (T.VA. déductible non comprise) des achats de biens ouservices divers.
Grille [83]: montant {T.V.A. déductible non comprise) des achats de biensd'investissement.
B. Montant des notes de crédit reçues et des corrections négatives
Grille [84] : montant des notes de crédit reçues et des autres corrections négatives relatives
aux opérations inscrites en grilles [86] et [88].
Grille [85] : montant (T.V.A non comprise) des notes de crédit reçues et des autres corrections
négatives relatives aux autres opérations du cadre Ill.
C. Acquisitions intracommunautaires effectuées en Belgique et ventes ABC
Grille [86] : base d'imposition:
- des acquisitions intracommunautaires de biens pour lesquelles lataxe est
due par le déclarant en vertu de l'article 51, § 1er, 2°, du Code de la T.V.A.;
- des acquisitions intracommunautaires de biens effectuées dans les
conditions de l'article 25quinquies, § 3, dernier alinéa, du Code de la T.V.A.;
- des livraisons de biens visées à l'article 25ter, § 1er, alinéa 2, 3°, du Code de
la T.V.A., pour lesquelles la taxe est due par le déclarant en vertu de l'article
51, § 2, alinéa 1er, 2°, du Code de la T.V.A.
D. Autres opérations à l'entrée pour lesquelles la T.V.A. est due par le déclarant
Grille [87] : base d'imposition des autres opérations à l'entrée localisées enBelgique pour
lesquelles la taxe est due par le déclarant en vertu :
```

### vat-royal-decrees-fisconet-collection-2026-02 p-841b9503ad022da7d393a8ec (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
- de l'article 51, § 2, alinéa 1er, 1°, 5° et 6°, du Code de la T.V.A., à l'exception
des prestations de services intracommunautaires reprises en grille [88] ;
- des articles 20, 20bis et 20terde l'arrêté royal n° 1 du 29 décembre 1992
relatif aux mesures tendant à assurer le paiement de la taxe sur la valeur
ajoutée ;
- AR n° 1 / 32 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
- de l'article 5, § 3, de l'arrêté royal n° 7 du 29 décembre 1992 relatif aux
importations de biens pour l'application de la taxe sur la valeur ajoutée;
- de l'article 5, alinéa 1er, de l'arrêté royal n° 22 du 15 septembre 1970 relatif
au régime particulier applicable aux exploitants agricoles en matière de taxe
sur la valeur ajoutée ;
- de l'article 5, § 1er, 1 °, de l'arrêté royal n° 31 du 2 avril 2002 relatif aux
modalités d'application de la taxe sur la valeur ajoutée, en ce qui concerne les
opérations effectuées par les assujettis qui ne sont pas établis en Belgique ;
- d'une autorisation administrative générale ou particulière.
E. Services intracommunautaires avec report de perception
Grille [88] : base d'imposition des prestations de services intracommunaitaires à l'entrée
localisées en Belgique pour lesquelles la taxe est due par le déclarant en vertu
de l'article 51, § 2, alinéa 1er, 1°, du Code de la T.V.A.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c5899e618853237f61a31ba7 (context by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Cadre IV : TAXES DUES
A. T.V.A. relative aux opérations déclarées en grilles [01], [02], [03], [86], [87] et [88]
Grille [54] : montant de la taxe due sur les opérations inscrites dans les grilles [01], [02] et [03].
Grille [55] : montant de la taxe due sur les opérations inscrites dans les grilles [86] et [88].
Grille [56] : montant de la taxe due sur les opérations inscrites dans la grille [87], à l'exclusion
des opérations pour lesquelles la taxe est inscrite dans la grille [57].
B. T.V.A. relative aux importations avec report de perception
Grille [57] : montant de la taxe due sur les importations en provenance de pays non membres
de l'Union européenne, avec report de perception à l'intérieur du pays {v. article 5, §
3, de l'arrêté royal n°7 précité).
C. Diverses régularisations T.V.A en faveur de l'Etat
Grille [61] : régularisations de T.V.A. diverses en faveur de l'Etat (insuffisances de taxation
constatées par le déclarant, révisions des déductions, régularisations résultant de
décisions administratives).
D. T.V.A à reverser mentionnée sur les notes de crédit reçues
Grille [63] : montant de la taxe à reverser suite aux notes de crédit reçues sur lesquelles une
taxe a été mentionnée.
Grille de réserve
Grille [65] : à ne pas compléter.
Total des taxes dues
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fac7463bce81f3c010b7c7eb (context by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Grille [XX] : total des grilles [54] + [55] + [56] + [57] + [61] + [63].
- AR n° 1 / 33 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Cadre V: TAXES DÉDUCTIBLES
A. T.V.A déductible
Grille [59] : montant de la taxe déductible conformément à l'article 45 du Code de la T.V.A. et à
l'arrêté royal n° 3 du 10 décembre 1969 relatif aux déductions pour l'application de
la taxe sur la valeur ajoutée.
B. Diverses régularisations T.V.A en faveur du déclarant
Grille [62] : régularisations de T.V.A. diverses en faveur du déclarant (taxes dont le déclarant
peut obtenir la restitution, révisions des déductions, régularisations résultant de
décisions administratives).
C. T.V.A à récupérer mentionnée sur les notes de crédit délivrées
Grille [64] : montant de la taxe à récupérer suite aux notes de crédit délivrées sur lesquelles une
taxe a été mentionnée.
Grille de réserve
Grille [66] : à ne pas compléter.
Total des taxes déductibles
Grille [YY] : total des grilles [59] + [62] + [64].
Cadre VI : SOLDE
```

### vat-royal-decrees-fisconet-collection-2026-02 p-279f497ff9391795468044f3 (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Grille [71] : montant de la taxe due à l'Etat: grille [XX] - grille [YY].
Grille [72] : montant des sommes dues par l'Etat : grille [YY] - grille [XX].
Une seule des deux grilles peut être remplie.
Cadre VII : GRILLE DE RÉSERVE
Grille [91] : à ne pas compléter.
Cadre VIII: LISTING CLIENTS "NÉANT"
A ne compléter que dans la déclaration relative à la dernière période de l'année. En cas de cessation
d'activité, à compléter dans la déclaration relative à la dernière période d'activité. Marquer la case
d'une croix si le déclarant n'a pas de clients à reprendre dans la liste annuelle des clients assujettis
relative à l'année à laquelle se rapporte la déclaration.
Cadre IX: DATE ET SIGNATURE(S)
Dater et signer la déclaration.
- AR n° 1 / 34 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Si le(s) signataire(s) est un (sont des) mandataire(s) ou si le déclarant est unepersonne morale, il
y a lieu d'indiquer le nom et la qualité du (des) signataire(s).
Quelle que soit la situation envisagée, le numéro de téléphone du (des) signataire(s)doit être mentionné.
Annexe III
(AR n° 1, Annexe III, est remplacé à partir du 01.04.2013 (Art. 1, AR 04.03.2013, M.B. 08.03.2013))
- AR n° 1 / 35 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b43e77550d19e867f0b3aea1 (context by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
- AR n° 1 / 36 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Remarques et arrêts concernant certains articles
* L'arrêté royal dd. 15.12.2013 modifiant l'arrêté royal n° 1 du 29 décembre 1992 relatif aux mesures
tendant à assurer le paiement de la taxe sur la valeur ajoutée, est annulé par les arrêts nos 232.545
et 232.548 dd. 14.10.2015, du Conseil d'Etat, section du contentieux administratif.
Les articles 21bis ; 22 et 30bis, de l’AR n° 1, sont concernés.
Textes annulés :
```

### vat-royal-decree-1-1992 p-b3c9d01c36045a0e38047004 (context by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Art. 32. Dit besluit treedt in werking op 1 januari 1993.
```

### vat-royal-decree-1-1992 p-b17c53f79182b071f00b9b6a (cited by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Art. 33. Onze Minister van Financiën is belast met de uitvoering van dit besluit.
Bijlagen.
Art. N1.[1 Bijlage I.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 31-03-2021, p. 30579)
----------
(1)<KB 2021-03-29/01, art. 2, 047; Inwerkingtreding : 10-04-2021>
Art. N2.[1 Bijlage II.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 31-03-2021, p. 30581)
----------
(1)<KB 2021-03-29/01, art. 3, 047; Inwerkingtreding : 10-04-2021>
Art. N3.Bijlage B. (Ook als bijlage III genummerd sedert KB 2001-12-19/33.) - Bijzondere BTW-aangifte.
(Bijlage niet opgenomen om technische redenen. Zie B.S. 31-12-1992, p. 28018 - 28025).
Gewijzigd door :
<KB 1998-11-26/42, art. 3; Inwerkingtreding : 01-01-1999>
<KB 2001-12-19/33, art. 1, Inwerkingtreding : 01-01-2002; B.S. 29-12-2001, p. 45526-45527>
<KB 2013-03-04/03, art. 1, 034; Inwerkingtreding : 01-04-2013, p. 08-03-2013, p. 14048>
Art. N4.
<Opgeheven bij KB 2015-07-05/04, art. 4, 041; Inwerkingtreding : 01-01-2015>
```

### vat-royal-decree-1-1992 p-1270458cc91fdabdb63a2033 (context by lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765)

```text
Handtekening
Gegeven te Motril, 29 december 1992.
BOUDEWIJN
Van Koningswege :
De Minister van Financiën,
Ph. MAYSTADT
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6959de7b7d423e3b36ddac47 (cited by lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80)

```text
Article 10
(Le texte de l’AR n° 1, article 10, § 1er, alinéa 1er, est remplacé et § 2, est modifié, à partir du 01.01.2013 (Art. 14, AR 19.12.2012, M.B.
31.12.2012, Ed. 1er))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c558476cebd12ed42f8ce441 (cited by lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80)

```text
§ 1er L'assujetti qui effectue des livraisons de biens ou des prestations de services, autres que celles
exonérées par l'article 44 du Code ne lui ouvrant aucun droit à déduction établit en deux exemplaires, un
document, le jour même de l'opération, pour les biens et les services destinés à son activité économique, qui
lui sont fournis, à titre onéreux ou à titre gratuit, par un non-assujetti ou par un assujetti qui n'est pas tenu
d'émettre une facture.
Ce document porte les mentions suivantes :
1° le numéro sous lequel il est inscrit au facturier d’entrée de l’assujetti ou du membre de l’unité T.V.A. au
sens de l’article 4, § 2, du Code;
2° le nom ou la dénomination sociale et l'adresse des parties intervenues dans l'opération;
3° le numéro d'identification à la taxe sur la valeur ajoutée qui lui est attribué conformément à l'article 50
du Code;
4° la date de l'opération;
5° les éléments nécessaires pour déterminer l'opération;
6° le cas échéant, le prix.
Ce document est signé, pour accord, par les parties contractantes, avec mention de la qualité des signataires;
un exemplaire dudit document est remis au fournisseur de biens ou au prestataire de services.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1e6611ce1a4471fa0b251fa4 (cited by lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80)

```text
§ 2. L'assujetti est dispensé d'établir le document visé au paragraphe 1er, lorsqu'un document lui est délivré
par son cocontractant.
Le cas échéant, l'assujetti complète ce dernier document par les mentions visées au paragraphe 1er, alinéa 2.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-356fc8a60f945f949721fe48 (context by lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80)

```text
Article 11
- AR n°1 / 9 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
(Le texte de l’AR n° 1, article 11, est applicable à partir du 01.01.1993 (AR 29.12.1992))
La cession d'une universalité de biens ou d'une branche d'activité, visée à l'article 11 du Code ainsi que les
opérations visées à l'article 18, § 3, du Code doivent être constatées par un document, rédigé par les parties
à la cession, et dont chaque partie reçoit un exemplaire.
Ce document doit notamment contenir les mentions suivantes :
1° la date de la cession ou des opérations;
2° le nom ou la dénomination sociale et l'adresse des parties intervenues et, le cas échéant, leur numéro
d'identification à la taxe sur la valeur ajoutée, visé à l'article 50 du Code de la T.V.A.;
3° une description détaillée de l'objet de la cession ou de l'opération;
4° le prix.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-53065ea051cf19f98fa5b77b (context by lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80)

```text
§ 4. Lors de la réception de la facture ou du document de transfert, les personnes visées respectivement
au paragraphe 1er ou au paragraphe 3, inscrivent sur ceux-ci une référence au document visé respectivement
au paragraphe 2 ou au paragraphe 3, et sur ces derniers, une référence à la facture ou au document de
transfert.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4f0afa0903e42dd7193f21b2 (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 14
(Le texte de l’AR n° 15, article 14, est remplacé à partir du 01.01.2011 (Art. 18, AR 19.12.2010, M.B. 24.12.2010))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-22cb47d7be0d6079d982f379 (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
§ 1er Lorsque, pour fixer la valeur normale des services visés aux articles 19, § 2, alinéa 1er ,1° et 36, § 1er ,
b), du Code, l’expertise prévue à l’article 59, § 2, du même Code, est requise par l’administration, elle est
introduite par une demande notifiée par le chef de l’office de contrôle dans le ressort duquel est situé le bien
visé à l’article 1er , § 9, 1°, du Code, auquel se rapportent les services :
1° au maître de l’ouvrage auquel les services ont été fournis;
2° à l’assujetti dans le cas prévu à l’article 19, § 2, alinéa 1er ,1°, du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a39d4832e58bf3afb3c5614c (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
§ 2. Par dérogation au paragraphe 1er, lorsque des travaux immobiliers sont relatifs à l’achèvement d’un
bien visé à l’article 1er, § 9, 1°, du Code, acquis avec paiement de la taxe, la demande d’expertise relative à
ces travaux est introduite par le fonctionnaire indiqué à l’article 1er, en même temps que la demande
d’expertise relative au bien inachevé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d9fa86dc23d3f5d8fa1721c4 (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 15
(Le texte de l’AR n° 15, article 15, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
La notification de la demande d'expertise doit être faite dans les deux ans à compter du jour de la notification
du revenu cadastral du bâtiment auquel se rapportent les services à évaluer.
L'expertise ne peut plus être demandée par le chef de l'office de contrôle lorsqu'une demande d'expertise a
déjà été introduite conformément à l'article 19 du présent arrêté.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d84d07348b269d31734bb4e3 (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 16
(Le texte de l’AR n° 15, article 16, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
La demande d'expertise désigne le ou les services à expertiser et indique la valeur normale que
l'Administration leur attribue, le montant des taxes et des amendes qu'elle réclame, ainsi que l'époque à
laquelle les experts doivent se placer pour fixer la valeur normale des services. Cette époque est le 1er janvier
de l'année au cours de laquelle a eu lieu l'occupation totale ou partielle du bâtiment auquel les services se
rapportent.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d7e109bf8e8f2f14e6227cad (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 17
(Le texte de l’AR n° 15, article 17, est applicable à partir du 01.01.1971 (Art. 17, AR 03.07.1969))
L'expert ou, le cas échéant, les trois experts opérant conjointement recherchent la valeur normale des services
désignés dans la demande d'expertise, à l'époque y indiquée.
- AR n° 15 / 5 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 15 -
Les articles 4 à 13, à l'exception de l'article 9, alinéas 1er et 2 sont applicables à la demande d'expertise
organisée par la présente section sous réserve que dans ces articles le mot "receveur" soit remplacé par les
mots "le chef de l'Office de contrôle de la T.V.A.".
CHAPITRE II
Demande d'expertise introduite contre l'administration en charge
de la taxe sur la valeur ajoutée
(L’intitulé du chapitre 2, de l’AR n° 15, est modifié à partir du 16.05.2014 (Art. 16, AR 24.01.2015, M.B. 20.02.2015 – Ed. 2, p. 13872))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-719881b53eecd15d789c9c14 (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 18
(Le texte de AR n° 15, article 18, 1er alinéa, est modifié à partir du 01.04.2019 (Art. 9, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du
17.03.2019 n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR
17.03.2019))
L'expertise ne peut être demandée contre l'Administration en vertu de l'article 59, § 2, du Code, que par la
personne qui est requise, amiablement ou sur base d'un registre de perception et recouvrement, de payer une
taxe complémentaire pour le motif que la base sur laquelle la taxe a été acquittée est inférieure à la valeur
normale des biens visés à l’article 1er, § 9, du Code ou des services sujets à l'expertise.
L'expertise ne peut plus être demandée lorsque la demande d'expertise a déjà été introduite par
l'Administration.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-cc16a8a9818fd26a4f44f971 (context by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 19
(Le texte de l’AR n° 15, article 19, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
L'expertise prévue à l'article 18 est introduite par une demande notifiée au fonctionnaire indiqué aux articles
1er ou 14, selon le cas.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-549b1b31f2b7d58e2803c1e5 (cited by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 20
(Le texte de l’AR n° 15, article 20, est modifié à partir du 01.01.2011 (Art. 20, AR 19.12.2010, M.B. 24.12.2010))
La demande d'expertise désigne les biens ou les services à expertiser et indique, conformément aux articles
3 et 16, l'époque à laquelle les experts doivent se placer pour faire leur estimation.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-57ad66ddceb784b5d27cbce1 (context by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 21
(Le texte de l’AR n° 15, article 21, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
Les articles 4 à 13 et 17 sont applicables à la demande d'expertise visée au présent chapitre.
- AR n° 15 / 6 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 15 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0b19bc9e1a46a8e061e9e88a (context by lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681)

```text
Article 13
(Le texte de l’AR n° 15, article 13, alinéa 2, est modifié à partir du 01.04.2019 (Art. 8, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du
17.03.2019 n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR
17.03.2019))
La partie adverse est tenue aux frais de la procédure si l'insuffisance constatée atteint ou dépasse le huitième
de la base sur laquelle la taxe a été acquittée. Toutefois, ces frais restent à charge du Trésor si, avant la
notification de la demande d'expertise la partie adverse a offert de payer la taxe complémentaire, augmentée
d'une somme égale à titre d'amende, sur une base qui atteint ou dépasse l'insuffisance accusée par
l'expertise.
Le recouvrement est poursuivi sur base d'un registre de perception et recouvrement, de la manière indiquée
à l'article 85 du Code.
- AR n° 15 / 4 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 15 -
Section 2
Travaux immobiliers
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4d309f92922becc147baf14d (context by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
Article4
(Le texte de l'AR n° 13, article4 est applicable à partir du 01.01.1993 (AR 29.12.1992, M.B. 31.12.1992))
Le présent arrêté entre en vigueur le 1er janvier 1993.
Article5
(Le texte de l'AR n° 13, article5 est applicable à partir du 01.01.1993 (AR 29.12.1992, M.B. 31.12.1992))
Notre Ministre des Finances est chargé de l'exécution du présent arrêté.
- AR n° 13 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 14 -
Arrêté royal n° 14, du 3 juin 1970, relatif aux cessions de bâtiments, fractions de bâtiment et du sol y
attenant et aux constitutions, cessions et rétrocessions d’un droit réel au sens de l’article 9, alinéa2,2°, du
Code de la taxe sur la valeur ajoutée, portant sur de tels biens
L’intitulé de l’arrêté royal n° 14, est modifié à partir du 01.01.2011 (Art. 7, AR 19.12.2010, M.B. 24.12.2010)
Exécution des articles 8, 44, § 3, 1°, a), 2° deuxième tiret, ou b), deuxième tiret, du Code de la TVA.
Coordination officieuse, n° 4 - Dernièrement modifié à partir du 01.01.2024 (AR17.12.2023, M.B. 22.12.2023, p. 120969, Numac :
2023048329)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1a4ead069a026d0273f14e08 (cited by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
Article 1
(Le texte de AR n° 14, Article 1, est remplacé (Art. 15, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du
01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))
La personne qui effectue une opération visée à l'article 8 ou à l'article 44, § 3, 1°, a), troisième tiret, ou b),
troisième tiret, du Code, sous les conditions qui y sont fixées, autre que l'assujetti qui effectue de manière
habituelle dans le cadre de son activité économique de telles opérations, a pour cette opération, la qualité
d'assujetti, à condition qu'elle informe son cocontractant de son intention d'effectuer l'opération avec
application de la taxe, par une mention insérée dans le premier acte qui forme, entre eux, le titre de la cession
d'un bâtiment ou d'une fraction de bâtiment et du sol y attenant, de la constitution, cession ou rétrocession
d'un droit réel au sens de l'article 9, alinéa 2, 2°, du Code, portant sur de tels biens.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-97fc90bc33dede10851de471 (cited by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
Article 2
(Le texte de AR n° 14, article 2, est remplacé (Art. 16, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du
01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))
En vue d'assurer le paiement de la taxe dont elle est redevable, la personne visée à l'article 1er dépose, pour
chaque opération visée à l'article 1er, au service compétent de l'administration en charge de la taxe sur la
valeur ajoutée dont elle relève, une déclaration établie en triple exemplaire, dont un lui est remis après avoir
été revêtu d'une formule de réception.
La déclaration visée à l'alinéa 1er est déposée dans le mois suivant le moment où la taxe est devenue exigible
sur la totalité de la base d'imposition de l'opération concernée.
La taxe due est acquittée dans le délai fixé pour le dépôt de la déclaration visée à l'alinéa 2.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-425d154bd25a568aae4bc71b (context by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
Article 3
(Le texte de AR n° 14, Article 3, est remplacé (Art. 17, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du
01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))
Pour l'application de l'article 2, alinéa 1er, la personne visée à l'article 1er relève du service compétent de
l'administration en charge de la taxe sur la valeur ajoutée dans le ressort duquel elle a son domicile ou son
siège social.
- AR n° 14 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 14 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-195396a029e75dc5ff5bcbcf (cited by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
Article 4
(Le texte de AR n° 14, Article 4, alinéa 1er, est modifié à partir du 27.05.2019 (Art. 8, AR 12.05.2019, M.B. 27.05.2019, Ed. 1, p. 50443))
L’assujetti concerné par l’article 1er, peut déduire de la taxe due sur les opérations visées à cet article, les
taxes ayant grevé les opérations définies à l’article 9, § 2, alinéa 2, de l’arrêté royal n° 3 relatif aux déductions
pour l’application de la taxe sur la valeur ajoutée ainsi que les taxes grevant les biens et les services en rapport
direct avec cette opération.
Par dérogation à l’article 2 de l’arrêté royal n° 3, le droit à déduction concernant les taxes payées ou dues
avant le moment fixé à l’article 2, alinéa 2, ne prend naissance qu’à ce moment.
Pour exercer son droit à déduction, l’assujetti doit être en possession, au moment où il dépose la déclaration
prévue à l’article 2, des factures ou documents visés à l’article 3 de l’arrêté royal n° 3. »
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7004de46774f91931a718dfd (cited by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
Article 5
(Le texte de AR n° 14, article 5, est modifié à partir du 01.01.2011 (Art. 11, AR 19.12.2010, M.B. 24.12.2010))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-60bf91e08965d9541e065e9c (cited by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
§ 1er. L'assujetti visé à l’article 1er exerce son droit à déduction en imputant sur le montant total de la taxe
dont il est redevable, le montant total des taxes pour lesquelles le droit à déduction est né au moment du
dépôt de la déclaration prévue à l'article 2.
Lorsque les données de cette déclaration font apparaître comme résultat final une somme due par l'Etat, cette
somme est restituée à l'assujetti conformément à l'article 12 de l'arrêté royal n° 4 du 29 décembre 1969. La
déclaration tient lieu de demande en restitution.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a4987e055e89668a0f219879 (cited by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
§ 2. Lorsque les formalités auxquelles le droit à déduction est subordonné n'ont pas été remplies au
moment du dépôt de la déclaration prévue à l'article 2, et, en particulier, lorsqu'il n'est pas satisfait aux
conditions de l'article 4, alinéa 3, la restitution de la taxe dont la déduction n'a pu être opérée peut être
obtenue avant l'expiration de la troisième année civile qui suit celle durant laquelle la cause de restitution est
intervenue. Il en est de même pour la taxe déductible qui est devenue exigible après le dépôt de la déclaration
prévue à l'article 2.
Pour obtenir la restitution en vertu du présent paragraphe, l'assujetti doit introduire une demande auprès de
l'office de contrôle dont il relève.
La restitution a lieu conformément à l'article 12 de l'arrêté royal n° 4, du 29 décembre 1969.
Le Ministre des Finances détermine les documents à produire par l'assujetti.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bee1ed69f974c9307bff7088 (context by lk-b0359b09-0c1d-498d-8475-8036f02a1a57)

```text
Article 6
(Le texte de AR n° 14, article 6 est applicable à partir du 01.01.1971 (AR 03.06.1970))
Le présent arrêté entre en vigueur à la même date que la loi du 3 juillet 1969 créant le Code de la taxe sur la
valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7da88ede51fe167636aec589 (cited by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
Article 19
(Le texte de l’AR n° 7, article 19, est remplacé à partir du 24.07.2015 (Art. 2, AR 29.06.2015, M.B. 14.07.2015, p. 45887))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-255d4ddb29b77465a890d61c (cited by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
§ 1er. Sont admis définitivement en exonération de la taxe sous réserve des paragraphes 2 à 6 les biens
d'investissement et autres biens d'équipement appartenant à des entreprises qui cessent définitivement leur
activité dans le pays tiers ou territoire tiers de provenance pour venir exercer une activité similaire dans la
Communauté et qui ont déclaré, au préalable, le commencement de cette activité aux autorités compétentes
de l'Etat membre d'activité en application de l'article 213, paragraphe 1er, de la Directive 2006/112/CE.
Lorsqu'une entreprise transférée est une exploitation agricole, le cheptel vif bénéficie également de la
franchise.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fb79836f1b103af5f0c631e9 (context by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
§ 2. Au sens du paragraphe 1er, on entend par :
1° "activité", une activité économique visée à l'article 4, § 1er, du Code;
- AR n° 7 / 12 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
2° "entreprise", une unité économique autonome de production ou de services.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-86efa6224332982415dfaf06 (cited by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
§ 3. L'exonération est limitée aux biens d'investissement et autres biens d'équipement qui :
1° sauf cas particuliers justifiés par les circonstances, ont été effectivement utilisés dans l'entreprise
pendant au moins douze mois avant la date de la cessation de l'activité de l'entreprise dans le pays
tiers ou le territoire tiers d'où elle est transférée;
2° sont destinés à être utilisés aux mêmes usages après ce transfert;
3° sont destinés à l'exercice d'une activité non exonérée sur base des articles 132, 133, 135 et 136 de la
Directive 2006/112/CE;
4° sont en rapport avec la nature et l'importance de l'entreprise.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-277b80c76b455d3d6f5d4ec9 (cited by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
§ 4. Sont exclues du bénéfice de l'exonération les entreprises établies hors de la Communauté dont le
transfert sur le territoire de la Communauté a pour cause ou pour objet une fusion avec une entreprise établie
dans la Communauté ou une absorption par une telle entreprise sans qu'il y ait création d'une activité nouvelle.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bcdc49c8de793f4b067a797d (cited by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
§ 5. Sont exclus de l'exonération :
1° les moyens de transport n'ayant pas le caractère d'instruments de production ou de services;
2° les provisions de tout genre destinées à la consommation humaine ou à l'alimentation des animaux;
3° les combustibles et les stocks de matières premières ou de produits ouvrés ou semi-ouvrés;
4° le bétail en possession des marchands de bestiaux.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c6ca823133735c4ec07991b7 (cited by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
§ 6. Sauf cas particuliers justifiés par les circonstances, l'exonération n'est accordée que pour les biens
d'investissement et autres biens d'équipement importés avant l'expiration d'un délai de douze mois à compter
de la date de cessation de l'activité de l'entreprise dans le pays tiers ou territoire tiers de provenance.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-ebf2a9fbe3fb8a6307033e73 (context by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
Article 20
(Le texte de l’AR n° 7, article 20, est remplacé à partir du 24.07.2015 (Art. 2, AR 29.06.2015, M.B. 14.07.2015, p. 45887))
Sont admis définitivement en exonération de la taxe les chevaux de race pure n'ayant pas plus de six mois
d'âge, nés dans le pays tiers ou territoire tiers d'un animal sailli dans la Communauté, puis exporté
temporairement pour mettre bas
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b0ef905d878e7201e69c55aa (context by lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29)

```text
Article 18
(Le texte de l'AR n° 7, article 18, est abrogé à partir du 01.07.2021 (Art. 12, AR 29.06.2021, M.B. 01.07.2021, p. 66782, Numac : 2021042537))
(Abrogé)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-de5f6849b888be2d58f68b10 (cited by lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5)

```text
Article 9
(Le texte de l’AR n° 1, article 9, § 1er, est modifié à partir du 01.01.2016 (Art. 3, AR 18.12.2015, M.B. 28.12.2015, Ed. 2, p. 79604))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-aa8ab428529402b7f5f8c299 (cited by lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5)

```text
§ 1er Sauf dans le cas où la facture doit être émise par le cocontractant au nom et pour le compte de
l'assujetti effectuant la livraison de biens ou la prestation de services, l'assujetti et la personne morale non
assujettie, qui sont redevables de la taxe conformément à l'article 51, § 1er, 2° et § 2, alinéa 1er, du Code, ou
aux articles 20, 20bis ou 20ter, établissent un document au plus tard le quinzième jour du mois qui suit celui
au cours duquel la taxe devient exigible conformément aux articles 16, § 1er, 17, § 1er, alinéa 3, 22, § 1er,
22bis, § 1er, alinéa 3 ou 25sexies, § 2, alinéa 2, du Code, lorsqu'ils ne sont pas encore en possession de la
facture relative à l'opération.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-abfce7c59e4454e5bda6bd17 (cited by lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5)

```text
§ 2. Le document visé au paragraphe 1er doit contenir les mentions suivantes :
1° la date à laquelle le document est établi;
2° le nom ou la dénomination sociale et l’adresse des parties intervenues dans l’opération;
3° le numéro d’identification à la taxe sur la valeur ajoutée, visé à l’article 50 du Code, de la personne qui
établit le document;
4° a) pour l'acquisition intracommunautaire de biens, la date à laquelle le fait générateur est intervenu
par application de l'article 25sexies, § 1er, du Code;
b) pour les opérations visées à l'article 51, § 2, alinéa 1er, du Code, ou aux articles 20, 20bis ou
20ter, la date à laquelle l'opération est effectuée ou, lorsque la taxe devient exigible par
application de l'article 17, § 1er, alinéa 3 ou de l'article 22bis, § 1er, alinéa 3 et § 2, alinéa 2, du
Code, la date à laquelle elle est exigible;
5° les éléments visés à l’article 5, § 1er, 6°;
6° l’indication, par taux, de la base d’imposition et le montant total des taxes dues;
- AR n°1 / 8 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
7° une référence au contrat ou à tout autre document établi dans les relations entre les parties
concernées par l’opération, qui peut justifier la nature et la quantité des biens acquis ou l’objet des
services reçus ainsi que le prix et ses accessoires;
8° le numéro sous lequel le document est inscrit au facturier d’entrée ou au registre que l’assujetti et la
personne morale non assujettie doivent tenir conformément à l’article 14.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4726a9a1291493ce98611e26 (context by lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5)

```text
§ 3. L'assujetti qui est redevable de la taxe en raison d'une opération assimilée à une acquisition
intracommunautaire par l'article 25quater du Code, et qui n'est pas en possession du document de transfert
établi conformément aux dispositions légales en vigueur dans l'Etat membre à partir duquel les biens sont
expédiés ou transportés, établit, au plus tard le quinzième jour du mois qui suit celui au cours duquel la taxe
devient exigible conformément à l'article 25sexies, § 2, alinéa 2, du Code, un document constatant l'opération
et contenant les mentions prévues au paragraphe 2.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-aaafa831ba8a8344d6634189 (context by lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5)

```text
Article 8
(Le texte de l’AR n° 1, article 8, est remplacé à partir du 01.01.2013 (Art. 12, AR 19.12.2012, M.B. 31.12.2012, Ed. 1er))
Dans le cas où la conservation des documents, autres que des factures et des livres, conduit à des difficultés
importantes, le Ministre des Finances ou son délégué peut accorder une réduction du délai de conservation.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2261853efaba55d4d8a53076 (context by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
Article 13quater
(Le texte de l’AR n° 1, article 13quater, est inséré à partir du 01.01.2026 (Art. 3, AR 08.07.2025, M.B. 14.07.2025,
59264, Numac: 2025005169)) [historique]
L'assujetti visé à l'article 13ter, alinéa 2, dispose des moyens techniques lui permettant d'émettre et de
recevoir une facture électronique structurée conformément à l'article 13ter, alinéa 1er.
CHAPITRE II
LA COMPTABILITÉ
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d0cfdf7e2abf3c7031513aef (cited by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
Article 14
Texte à partir du 10.01.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6a5d5d6400a175e6f923d49f (cited by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
§ 1er Les assujettis doivent tenir une comptabilité appropriée à l'étendue de leurs activités en vue de
permettre l'application et le contrôle de la taxe sur la valeur ajoutée.
Pour l’unité T.V.A. au sens de l’article 4, § 2, du Code, une telle comptabilité doit être tenue par chaque membre
en ce qui concerne ses propres activités.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bbbbf1fa1ae63b9dbcd2b28d (cited by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
§ 2. La comptabilité des assujettis, à l'exception de ceux qui effectuent exclusivement des opérations visées
aux articles 8 et 8bis du Code, comprend au moins les registres suivants :
- AR n°1 / 12 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
1° un facturier d'entrée dans lequel ils inscrivent les factures et documents relatifs à leur activité
économique et qui concernent les opérations suivantes :
- les livraisons de biens et les prestations de services;
- les importations;
- les acquisitions intracommunautaires de biens;
- les opérations visées aux articles 12, § 1er, alinéa 1er, 3° et 4°, 19, §§ 2, alinéa 1er, 1° et 3 et
25quater du Code;
- les cessions visées à l'article 11 du Code et les opérations visées à l'article 18, § 3, du Code, qui
leur ont été faites;
- les opérations visées à l'article 10;
2° un facturier de sortie, dans lequel ils inscrivent les factures, les documents visés aux articles 2, 3, 6 et
11 et ceux visés à l’article 53, § 3, alinéa 1er, du Code, ainsi que les documents rectificatifs qui s’y
rapportent;
3° un journal, par siège d'exploitation, dans lequel s'inscrivent les recettes relatives aux opérations pour
lesquelles ils n'ont pas d'obligation d'émettre une facture ou le document visé à l'article 53, § 3, alinéa
1er, du Code et pour lesquelles ils n'ont pas émis de facture ou ce document.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-63ff3c1f9d60238358300545 (context by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
Ce journal peut être tenu sous la forme papier conformément à l’article 15, § 1er, alinéas 2 et 3, ou au
moyen d’un système électronique selon les modalités déterminées par le Ministre des Finances.
Le journal des recettes relatif aux opérations effectuées dans le siège d’exploitation, ainsi que les pièces
justificatives visées à l’article 15, § 2, qui s’y rapportent, en compris, le cas échéant, les doubles des
notes ou des reçus visés à l’article 22, doivent se trouver à ce siège d’exploitation jusqu’à l’expiration
du troisième mois qui suit celui au cours duquel ledit journal des recettes a été clôturé. Si le journal des
recettes est tenu au moyen d’un système électronique, il doit être accessible électroniquement au
siège d’exploitation durant la période précitée.
L'utilisation par les assujettis d'une caisse enregistreuse électronique, générant un ou des rapports
financiers à la fin de chaque période d'ouverture journalière de chaque établissement, avec remise
systématique au client du ticket de caisse, pour l'enregistrement de manière digitale des données des
opérations effectuées dans le siège d'exploitation pour lesquelles aucune facture ne doit être délivrée,
est assimilée à la tenue digitale d'un journal des recettes pour leur siège d'exploitation. Le ticket de
caisse peut être délivré sous forme électronique ou sous forme papier excepté pour les opérations pour
lesquelles un ticket de caisse au moyen d'un système de caisse enregistreuse en application de l'article
21bis, § 1er, alinéa 1er ou une note ou un reçu en application de l'article 22 doit être délivré au client.
Pour ces opérations, le ticket de caisse doit obligatoirement être délivré sous forme papier.
Les données des opérations effectuées dans le siège d'exploitation qui seront enregistrées dans la
caisse enregistreuse électronique sont d'une part, celles visées à l'article 15, § 4 et d'autre part, les
données suivantes reprises dans le ticket de caisse :
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d543198a6886aaa1056a9c27 (context by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
l'utilisation d'une caisse enregistreuse électronique, celle-ci devra être accessible électroniquement au siège
d'exploitation durant la période précitée.
Les assujettis qui disposent de plusieurs sièges d’exploitation doivent, en outre, tenir un registre
centralisateur dans lequel ils inscrivent, par taux, à la fin de chaque période de déclaration, le montant total
des recettes de la période inscrites dans les différents journaux des recettes. Ce journal centralisateur peut
être tenu sous la forme papier conformément à l’article 15, § 1er, alinéas 2 et 3, ou au moyen d’un système
informatisé selon les modalités déterminées par le Ministre des Finances.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-565de93bd89afcff39512b01 (cited by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
§ 3. Par dérogation au paragraphe 2, 3°, les assujettis qui bénéficient du régime forfaitaire établi par
l'article 56, du Code, sont dispensés de la tenue du journal.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-80b8aeb073ed214964a87d6d (cited by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
§ 4. Les assujettis visés à l'article 56ter du Code sont dispensés de la tenue des registres visés au
paragraphe 2, 1° et 2°, lorsqu'ils conservent les factures et documents ou, le cas échéant, les doubles des
- AR n°1 / 14 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
factures et documents visés par ces dispositions suivant l'ordre d'une série ininterrompue de numéros de
classement qu'ils leur assignent lors de leur réception, de leur émission ou de leur établissement et qu'ils
tiennent le registre visé au paragraphe 5.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-49d6fa5738b14ffad7f298e9 (cited by lk-c4a31f43-af74-4637-996c-a7a5572ca6df)

```text
§ 5. Par dérogation au paragraphe 2, les assujettis qui effectuent exclusivement des opérations exemptées
de la taxe en vertu de l’article 44 du Code ne leur ouvrant aucun droit à déduction et les assujettis qui
bénéficient du régime agricole visé à l’article 57 du Code doivent tenir un registre dans lequel ils inscrivent les
factures et documents relatifs à leur activité, constatant les opérations pour lesquelles ils sont redevables de
la taxe conformément à l’article 51, §§ 1er, 2° et 2, alinéa 1er, 1° et 2°, du Code et les factures et documents
visés à l’article 5, § 2, de l’arrêté royal n° 31 relatif aux modalités d’application de la taxe sur la valeur ajoutée,
en ce qui concerne les opérations effectuées par les assujettis établis à l’étranger.
```


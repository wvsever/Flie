# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 8.4,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 }
]
```

## lk-089925d6-a310-4dcf-a56e-be4af99422ac

- inputSha256: `d96462325adf9a90ef9d96d57da4ea9c4b95d149723b9c533f9032edbb41d4f0`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-cao-2014-06-12-travel-costs/p-c1de0a7cd0f5d4ab3345aca0 (context), pc124-cao-2014-06-12-travel-costs/p-a0ea48442ee14171b99df837 (cited), pc124-cao-2014-06-12-travel-costs/p-344805c7d936145f8fadf482 (context), pc124-cao-2014-06-12-travel-costs/p-dc63660dd74ac4e85b3ad652 (cited), pc124-cao-2014-06-12-travel-costs/p-9772399d12572ad1713f5a78 (cited), pc124-cao-2014-06-12-travel-costs/p-f32f7c0a44a75a87f71056cb (context), pc124-cao-2014-06-12-travel-costs/p-f624e23e0d5b024bb56954d1 (cited), pc124-cao-2014-06-12-travel-costs/p-664b2434aba0520cbf3661b0 (context), pc124-cao-2014-06-12-travel-costs/p-6e8dde5fe722d1d9baaf9d54 (context), pc124-cao-2014-06-12-travel-costs/p-34864a1bd102d17355c5c8cc (cited), pc124-cao-2014-06-12-travel-costs/p-3ca44147e1c289952297b466 (context), pc124-cao-2014-06-12-travel-costs/p-be2c307eb6d3483f0ed41c93 (context), pc124-cao-2014-06-12-travel-costs/p-c36141a460258fe6960ebc1a (cited), pc124-cao-2014-06-12-travel-costs/p-cde4f4cd86750c5c4a783438 (context), pc124-cao-2014-06-12-travel-costs/p-5964dbcefd8aa2e8183ba3ac (cited), pc124-cao-2014-06-12-travel-costs/p-29dfb0b5a05f8afdff3cc23d (context), pc124-cao-2014-06-12-travel-costs/p-07f0db36812b0bcb7993d3c7 (cited), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas/p-d83b6988f87a543f8cd39f1b (context), pc124-cao-2016-02-11-travel-baremas/p-7a562d56b72bce2f58fc1fd2 (cited), pc124-cao-2016-02-11-travel-baremas/p-b26359d1e0bee6d0f90fb47f (context), pc124-cao-2016-02-11-travel-baremas/p-bc54708bb6529720269343e3 (context), pc124-cao-2016-02-11-travel-baremas/p-2a03dae56bd7061af2337cd9 (cited), pc124-cao-2016-02-11-travel-baremas/p-86d305abe093f1e32819176b (context), pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c2ddd8d42ba98806af9fdeb3 (cited), pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (cited), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (cited), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-089925d6-a310-4dcf-a56e-be4af99422ac","kind":"reference","title":"Historical: PC 124 travel-cost scales A and B valid from 1 July 2014 to 31 January 2016: weekly reimbursement and daily mobility allowance per km","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"Barème A: Ouvriers qui se déplacent par chemin de fer"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"(valable à partir du / geldig vanaf 01.07.2014)"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-a0ea48442ee14171b99df837","quote":"Afstand Treinkaart Dagbedrag Afstand Treinkaart Dagbedrag"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-dc63660dd74ac4e85b3ad652","quote":"105 66,00 9,1350 142 83,00 12,3540"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f624e23e0d5b024bb56954d1","quote":"Barema B - Arbeiders die zich met andere vervoerrniddelen verplaatsen"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-34864a1bd102d17355c5c8cc","quote":"dag week Passagier Bestuurder dag week Passagier Bestuurder"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c36141a460258fe6960ebc1a","quote":"40 23,70 2,0640 5,2640 80 39,00 4,6640 10,5280"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-5964dbcefd8aa2e8183ba3ac","quote":"272 103,00 19,6656 35,7952 312 107,00 22,5576 41,0592"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-07f0db36812b0bcb7993d3c7","quote":"afstand per Bedrag per afstand per Bedrag per"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e11","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la"},{"id":"e15","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e16","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e17","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-7a562d56b72bce2f58fc1fd2","quote":"105 66,90 9,1350 142 84,60 12,3540"},{"id":"e18","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-2a03dae56bd7061af2337cd9","quote":"272 104,40 19,6656 35,7952 312 108,90 22,5576 41,0592"},{"id":"e19","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"Bij elke wijziging van de tarieven van het spoorweg- A chaque modification des tarifs des chemins de fer,"},{"id":"e20","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle"},{"id":"e21","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e22","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"0 tot 59 km € 0,0516 0 à 59 km € 0,0516"},{"id":"e23","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"260 km en meer € 0,0723 260 km et plus € 0,0723"},{"id":"e24","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"gelijk aan € 0,1316 per werkelijk afgelegde kilometer réellement parcouru dès le premier kilomètre. Les"},{"id":"e25","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9772399d12572ad1713f5a78","quote":"1 5,00 0,0516* 0,1316 41 24,10 2,1156 5,3956"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"werkplaats vervoert, buiten de werkuren met een de travail, en dehors des heures de travail, avec un"},{"id":"e27","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-"},{"id":"e28","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit"}],"actor":{"text":"PC 124 blue-collar workers entitled to travel-cost reimbursement and mobility allowance under the 2014 agreement, which the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015) made generally binding.","evidenceIds":["e1","e5","e12","e13"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 31 January 2016 for these annexed scales): scale A (train) lists per rail-card distance a weekly reimbursement and a daily mobility amount (e.g. 105 km: EUR 66.00 weekly, EUR 9.1350 daily = 0.0870 x 105); scale B (other means) lists per actual total daily distance a weekly reimbursement and daily passenger and driver amounts (e.g. 40 km: EUR 23.70 weekly, passenger EUR 2.0640 = 0.0516 x 40, driver EUR 5.2640 = 0.1316 x 40; 272 km: EUR 103.00 weekly, EUR 19.6656 and EUR 35.7952). From 1 February 2016 the scales annexed to the PC 124 agreement of 11 February 2016 replaced these scales: the weekly amounts rose (e.g. 105 km: EUR 66.90; 272 km: EUR 104.40) while the daily mobility amounts in the quoted rows stayed the same.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e14","e15","e17","e18"]},"conditions":[{"text":"The mobility allowance (daily amounts) is due only where the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (Art. 5, first paragraph); in scale B the passenger amounts for 1-9 km are marked not applicable below 10 km a day.","evidenceIds":["e20","e21","e25"]},{"text":"In scale B the passenger per-km rate depends on the Art. 5 distance band (EUR 0.0516 for 0-59 km up to EUR 0.0723 for 260 km and more); the corrected driver allowance of EUR 0.1316 per km applies from the first kilometre to a worker who drives personnel to and from the workplace outside working hours in a vehicle provided by the employer; existing expense allowances that are at least equivalent remain in force. A driver who carries no personnel receives the passenger allowance.","evidenceIds":["e22","e23","e24","e26","e27","e28"]}],"timing":[{"text":"These scales were valid from 1 July 2014. Under Art. 4 the reimbursement amounts are adapted at each rail-tariff change; the agreement of 11 February 2016 (Art. 4-5) adapted them to the SNCB tariffs of 1 February 2016 and annexed new scales A and B valid from that date, so these scales applied until 31 January 2016. The 2014 agreement itself was replaced from 1 December 2019 by the 2019 agreement.","evidenceIds":["e2","e19","e14","e15","e16","e10","e11"]}],"quantities":[{"text":"Row examples as quoted; daily amounts equal the Art. 5 per-km rates times the distance.","evidenceIds":["e4","e7","e8"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Table geometry was checked for the quoted rows by recomputing the daily amounts from the Art. 5 rates; other rows were not checked. Under Art. 4 the reimbursement amounts in scales A and B were adapted at each rail-tariff change, and the next adaptation archived is the agreement of 11 February 2016 (pc124-cao-2016-02-11-travel-baremas, Art. 4-5), whose scales apply from 1 February 2016; any later adaptation between 2016 and 2019 is not archived and was not verified. Whether the agreement of 11 February 2016 was itself made generally binding was not verified (no binding decree archived). Do not use these amounts for current payroll.","LR5 improvement 2026-12-11: validity of the quoted scales bounded to 1 July 2014 - 31 January 2016 from the archived agreement of 11 February 2016 (Art. 4-5, scales valid from 1 February 2016); the 10 km threshold and the Art. 5 bands added as conditions; the binding royal decree of 10 April 2015 cited. Current scales from 1 February 2026 are recorded in lk-5309b0e4-be5c-462b-ac73-1713538c8623 (scale A) and lk-e50847e7-af5c-4a78-a322-36c3079f3d7c and lk-b8a1565d-56d8-401f-b010-ab69549d513a (scale B); they are not direct successors of this record, so no typed edge is claimed.","LR5 improvement 2026-12-11: the driver-allowance condition now states, as Art. 5 does, that the EUR 0.1316 corrected allowance is for driving personnel to and from the workplace outside working hours ('buiten de werkuren' / 'en dehors des heures de travail') in an employer-provided vehicle, that at least equivalent existing allowances remain, and that a driver carrying no personnel receives the passenger allowance.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e2"],"note":"Scales A and B annexed to the 2014 agreement are marked valid from 1 July 2014."},"applicationUntil":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e14","e15","e16"],"note":"Exclusive. The PC 124 agreement of 11 February 2016, in force 1 February 2016, adapted the reimbursement amounts to the SNCB tariffs of 1 February 2016 and annexed new scales A and B valid from that date. The Art. 5 per-km mobility rates of the 2014 agreement continued until it was replaced from 1 December 2019."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"HISTORICAL","reason":"Scales A and B of the 2014 agreement were replaced from 1 February 2016 by the scales annexed to the PC 124 agreement of 11 February 2016, and the 2014 agreement itself from 1 December 2019 by the agreement of 30 September 2019. Current scales from 1 February 2026 are in lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c and lk-b8a1565d-56d8-401f-b010-ab69549d513a; those records were not created as successors of this one, so no successor edge is claimed."}}
```

## lk-40107040-0c11-4314-b1f3-ba9aea971a5e

- inputSha256: `69defe59acb3938a0a9d6ab7d59c91a53193c0abdb663c146b2988d9902b6c64`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-historical/p-322529676b4eb74e6e68156d (context), income-tax-code-art-275-1-historical/p-3ac707a5f6d617be686597f4 (cited), income-tax-code-art-275-1-historical/p-b8ee102c06776d411fa6431e (context), flexi-job-act-2015-11-16/p-ac9a0b3175231184ed1dc3ed (context), flexi-job-act-2015-11-16/p-2337c2a18a61a85c873ecdd4 (cited), flexi-job-act-2015-11-16/p-fae39a465d79e681666581ea (context), flexi-job-act-2015-11-16/p-9b505f99194ade089b60b4e3 (context), flexi-job-act-2015-11-16/p-75d33c6d31a21242d58fece5 (cited), flexi-job-act-2015-11-16/p-7afeb1667363c4f3d4007ba4 (context), income-tax-code-art-275-1-historical/p-e44e00e0ca6473033c9cd213 (context), income-tax-code-art-275-1-historical/p-af92da9983ca5ffd99dea70b (cited), various-fiscal-provisions-act-2024-05-12/p-18ce0a54a1e4769fa28bdb6b (context), various-fiscal-provisions-act-2024-05-12/p-1a43f4d596ed6eebfcecb89d (cited), various-fiscal-provisions-act-2024-05-12/p-02ad4c95f890cf73374f1ce0 (cited), various-fiscal-provisions-act-2024-05-12/p-669bc7eac53eb13a42f1e380 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-ef72e969dcd96fb71f971e83 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-141e866512378dda94ee4b0f (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-4025ec83925091df3ef7cc7e (context), fin-overtime-immovable-works-page/p-b36aaa47aea0a5d474855dda (cited), fin-overtime-immovable-works-page/p-9bc4512cc320f1ecef0b991e (context), circular-2026-c-40-overtime-road-rail-works/p-5f0ad1f52094601c3f81fb45 (context), circular-2026-c-40-overtime-road-rail-works/p-aa00c3b5da4207dc76905d84 (cited), circular-2026-c-40-overtime-road-rail-works/p-c2a7d7af22e58996220b598b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-40107040-0c11-4314-b1f3-ba9aea971a5e","kind":"threshold","title":"Art. 2751 WIB 92, historical (from 1 April 2014 until replaced for overtime performed from 1 June 2024): the 130-hour overtime withholding-exemption ceiling raised to 180 hours for employers doing work on immovable property that use the electronic presence registration system (Programme Act of 26 December 2013; Act of 16 November 2015, art. 34)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-3ac707a5f6d617be686597f4","quote":"met uitzondering van de bepalingen met betrekking tot de werken in onroerende staat, het tweede streepje, die in werking treden op 01.04.2014"},{"id":"e2","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-3ac707a5f6d617be686597f4","quote":"progW 26.12.2013"},{"id":"e3","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-3ac707a5f6d617be686597f4","quote":"- de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4"},{"id":"e4","sourceId":"flexi-job-act-2015-11-16","passageId":"p-2337c2a18a61a85c873ecdd4","quote":"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten"},{"id":"e5","sourceId":"flexi-job-act-2015-11-16","passageId":"p-75d33c6d31a21242d58fece5","quote":"zijn de artikelen 30 en 34 van toepassing op de bezoldigingen die vanaf de eerste dag van de maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad worden betaald of toegekend"},{"id":"e6","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-af92da9983ca5ffd99dea70b","quote":"(art. 34 en 37, W 16.11.2015 - B.S. 26.11.2015; Numac: 2015205102)"},{"id":"e7","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-af92da9983ca5ffd99dea70b","quote":"worden betaald of toegekend (01.12.2015)"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-1a43f4d596ed6eebfcecb89d","quote":"Artikel 2751, achtste lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:"},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-02ad4c95f890cf73374f1ce0","quote":"is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd"},{"id":"e10","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-141e866512378dda94ee4b0f","quote":"Op 29 mei 2024 werd in het Belgisch Staatsblad de wet van 12 mei 2024 houdende diverse fiscale bepalingen bekendgemaakt."},{"id":"e11","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-141e866512378dda94ee4b0f","quote":"en die gepresteerd zijn vanaf 1 juni 2024"},{"id":"e12","sourceId":"fin-overtime-immovable-works-page","passageId":"p-b36aaa47aea0a5d474855dda","quote":"vanaf 1 april 2014 wordt uitgebreid tot 180 overuren"},{"id":"e13","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-aa00c3b5da4207dc76905d84","quote":"De bestaande sectorspecifieke verhoging voor de bouwsector van het aantal fiscaal voordelige overuren van 130 naar 180 uren"},{"id":"e14","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-aa00c3b5da4207dc76905d84","quote":"wet van 16.11.2015 houdende diverse bepalingen inzake sociale zaken"},{"id":"e15","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-aa00c3b5da4207dc76905d84","quote":"Volgens de Europese Commissie valt de gewenste verhoging van het aantal fiscaal voordelige overuren in de bouwsector naar 220 uren niet in overeenstemming te brengen met de Europese staatssteunregels."}],"actor":{"text":"Employers that perform work on immovable property and claim the overtime withholding-tax exemption of art. 2751 WIB 92.","evidenceIds":["e3","e4"]},"action":{"text":"The ceiling of 130 overtime hours per worker per year of the sixth paragraph is raised to 180 hours.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Only if the employer uses the electronic presence registration system referred to in chapter V, section 4 of the Act of 4 August 1996 on well-being at work.","evidenceIds":["e3","e4"]}],"timing":[{"text":"FisconetPlus's historical art. 2751 records that the Programme Act of 26 December 2013 (arts. 52 and 55) added this immovable-works dash to the seventh paragraph, in force from 1 April 2014; the Programme Act itself is not archived.","evidenceIds":["e1","e2","e3"]},{"text":"Art. 34, 1° of the Act of 16 November 2015 replaced the seventh paragraph with a construction-only 180-hour paragraph with the same registration condition, applying to remuneration paid or granted from the first day of the month after publication (art. 37, 2°): 1 December 2015 per FisconetPlus.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Replaced by art. 66 of the Act of 12 May 2024 (the paragraph, by then the eighth, is replaced) for overtime performed from 1 June 2024; the successor rule is lk-22fcf66f-7d6f-4b7c-9b3a-be728e04d9db.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Guidance (INSTRUCTION): the undated FOD Financien page dates the construction increase from 1 April 2014 and circular 2026/C/40 traces it to the Act of 16 November 2015; the legislation shows both steps, so neither is wrong. The same circular states that the increase to 220 hours for construction decided in 2021 was found incompatible with EU state-aid rules and was given no effect.","evidenceIds":["e12","e13","e14","e15"]}],"quantities":[{"text":"130 hours raised to 180 hours per worker per year.","evidenceIds":["e3","e4"]}],"limitations":["LR5 improvement 2026-12-10: split from the compound record lk-e927961f-d556-4427-b16d-c83243629466 (report to the King on the 180- and 280-hour overtime ceilings), which two independent reviews found bundled rules from several instruments and periods and left out the statutory exclusion of laying underground pipes and cables. The original keeps its text, evidence and history.","The 2015 text was keyed to remuneration paid or granted and the 2024 text to overtime performed; the archived texts do not state the treatment of overtime performed before 1 June 2024 and paid later (unknown).","Historical rule: kept to record the earlier wording and its period; it does not apply to overtime performed from 1 June 2024.","Research proposition, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e1"],"note":"Entry into force of the immovable-works dash as recorded by FisconetPlus (Programme Act of 26 December 2013, art. 55, not archived)."},"applicationUntil":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e8","e9","e10","e11"],"note":"Exclusive: replaced by art. 66 of the Act of 12 May 2024 for overtime performed from 1 June 2024."},"transitional":[{"text":"Act of 16 November 2015: its replacement wording applies to remuneration paid or granted from 1 December 2015.","evidenceIds":["e5","e7"]}],"verifiedOn":"2026-12-10"},"relationships":[{"type":"SPLIT_FROM","target":"lk-e927961f-d556-4427-b16d-c83243629466","evidenceIds":["e1","e4"],"note":"Atomic successor: the origin of the 180-hour construction ceiling (2014 and 2015), which the original recorded among its timing claims."}],"lifecycle":{"state":"SUPERSEDED","reason":"Replaced by art. 66 of the Act of 12 May 2024 for overtime performed from 1 June 2024; the replacing rule keeps 180 hours with the same registration condition.","successorIds":["lk-22fcf66f-7d6f-4b7c-9b3a-be728e04d9db"]}}
```

## lk-49633d77-569c-4937-a61a-472a4634161d

- inputSha256: `cef8c9e0c971e219999eba09e33c3bd7f4aaa755865e4a76b64f1e30f60af908`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-61861b5da819039e74010f41 (context), royal-decree-2007-12-27-gazette/p-12b6669db38da66f7694134d (cited), royal-decree-2007-12-27-gazette/p-1b47df2dcaa3b614d76a4cdb (cited), royal-decree-2007-12-27-gazette/p-8ab6dde8bc0e861022327044 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (cited), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49633d77-569c-4937-a61a-472a4634161d","kind":"obligation","title":"Royal decree 27 December 2007 art. 23, third to fifth paragraphs, original wording (in force from 1 January 2008; the third paragraph, the form duty, applied until 31 August 2013, while the fourth and fifth paragraphs continue in later wording): information form with each social withholding payment","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"Gelijktijdig met de in het eerste lid bedoelde storting bezorgt de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"opdrachtgever, de aannemer of de onderaannemer bij afzonderlijke"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"formulier het, overeenkomstig artikel 30 van dit besluit, toegekende"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1b47df2dcaa3b614d76a4cdb","quote":"identificatienummer van het werk, het gestorte bedrag evenals welke"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1b47df2dcaa3b614d76a4cdb","quote":"aannemer of onderaannemer en welk stadium van het werk dit bedrag"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1b47df2dcaa3b614d76a4cdb","quote":"betreft. Bij dit formulier voegt hij een kopie van de factuur waarvan de"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1b47df2dcaa3b614d76a4cdb","quote":"Wanneer de storting wordt gedaan door een kredietinstelling of een"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1b47df2dcaa3b614d76a4cdb","quote":"en het adres van de persoon die gehouden is de storting te doen en in"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1b47df2dcaa3b614d76a4cdb","quote":"De Rijksdienst kan desgevallend bijkomende inlichtingen of de"},{"id":"e10","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013"},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"[1 In voorkomend geval bezorgt de opdrachtgever, de aannemer of de onderaannemer, gelijktijdig met de in het"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"}],"actor":{"text":"Principal, contractor or subcontractor paying a withholding under art. 30bis §4.","evidenceIds":["e1","e2"]},"action":{"text":"Send RSZ, by separate letter, its signed form stating the works identification number assigned under art. 30 (declaration of works), the amount paid and which (sub)contractor and stage of works it concerns, with a copy of the invoice whose payment was subject to withholding.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Where a credit institution or other third party makes the payment, also state the name and address (and enterprise number) of the person liable to pay.","evidenceIds":["e7","e8"]},{"text":"RSZ may request further information or documents showing art. 30bis §4 was correctly applied.","evidenceIds":["e9"]}],"timing":[{"text":"Simultaneously with the payment.","evidenceIds":["e1"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns.","Links the withholding payment to the works identification number from the declaration of works; current RSZ form and electronic channel not verified. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitations called the current text unverified, but the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) is available and no longer contains the rule claimed here: the third paragraph of art. 23 was replaced by the royal decree of 17 July 2013 (art. 4, in force 1 September 2013). It now says only that, where applicable, the payer gives RSZ, simultaneously with the payment, all information needed to allocate it; the separate letter, the signed RSZ form, the works identification number, the stage of works and the invoice copy are gone. The fourth and fifth paragraphs (third-party payer; RSZ may ask for more) remain, extended to art. 30ter § 4. The claims describe the 2007 wording only; the link between the withholding payment and the declaration-of-works number is historical.","Follow-up 2026-12-09: the current art. 23, third to fifth paragraphs (information for allocation instead of the form; payment by a third party) are stated in lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56; RSZ's request for further information or documents (last paragraph) in lk-0701aa37-7621-499d-ac87-b74a2fa0608f; RSZ's allocation within ten working days of that information (art. 24) in lk-9f9b860f-684f-4c3c-a814-8a698180cfdf. All cite the consolidated text royal-decree-2007-12-27.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): two independent reviews found the record framed as a current duty. It is now marked as the original wording (legalValidity: in force 1 January 2008, applied until 31 August 2013, with the Justel footnote of the 2013 replacement as evidence) and lifecycle SUPERSEDED by lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56 and lk-0701aa37-7621-499d-ac87-b74a2fa0608f, which carry SUPERSEDES edges. The claims describe the 2007 text only; do not use them as a current obligation. The earlier formal review bound only the previous digest.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): removed the stale sentence of the first limitation saying the consolidated text and later amendments were not verified (they were, see the later limitations and legalValidity), and dated only the third paragraph in the title: it was replaced from 1 September 2013 (Justel note 1 of art. 23), while the fourth paragraph continues and the fifth was extended to art. 30ter, § 4 (lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56, lk-0701aa37-7621-499d-ac87-b74a2fa0608f). Claims unchanged."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e12"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 23)."},"applicationUntil":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e10","e11"],"note":"Exclusive: the third paragraph was replaced by the royal decree of 17 July 2013, art. 4, in force 1 September 2013 (Justel note 1 of art. 23); the last day of the 2007 wording is 31 August 2013."},"verifiedOn":"2026-12-10"},"lifecycle":{"state":"SUPERSEDED","reason":"The 2007 third paragraph of art. 23 (separate letter, signed RSZ form, works identification number, stage of works, invoice copy) was replaced by the royal decree of 17 July 2013, art. 4, in force 1 September 2013. The current third and fourth paragraphs are stated in lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56 and the last paragraph (RSZ may ask for more) in lk-0701aa37-7621-499d-ac87-b74a2fa0608f. Kept as the historical record.","successorIds":["lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56","lk-0701aa37-7621-499d-ac87-b74a2fa0608f"]}}
```

## lk-6df412f6-e660-42d0-a5d9-636afcb042d9

- inputSha256: `788a397352d3206ef8e42c6b95af344b5bc0c55d16b92a9bd674ef8678bee890`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), threshold-royal-decree-2016-02-15/p-1eb093d684096a70339ea3a0 (context), threshold-royal-decree-2016-02-15/p-b867fd6f1e76d482cb9acb7a (cited), threshold-royal-decree-2016-02-15/p-08a77652cd60e6a4886c35ed (cited), threshold-royal-decree-2016-02-15/p-d55820fbbd57755003e857b6 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6df412f6-e660-42d0-a5d9-636afcb042d9","kind":"threshold","title":"Act of 8 December 2013, historical text (applicable 1 April 2014 to 29 February 2016): presence registration applied to temporary or mobile construction sites with works of at least €800,000 excluding VAT, and to the listed persons; from 1 March 2016 the amount is €500,000 (royal decree of 15 February 2016)","actor":{"text":"Employers and assimilated persons acting as contractor or subcontractor, their workers, self-employed contractors or subcontractors, the design, execution and control directorates and the safety and health coordinators (art. 31bis § 1 as inserted).","evidenceIds":["e1","e2"]},"action":{"text":"The presence registration section applies to these persons on temporary or mobile sites; the contractor who must make the art. 30bis declaration is assimilated to the directorate in charge of execution.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Temporary or mobile site = any place where art. 30bis § 1, 1°, a) works are executed.","evidenceIds":["e5"]}],"timing":[{"text":"Arts. 6 to 14 in force on 1 April 2014.","evidenceIds":["e7"]},{"text":"The €800,000 amount ended on 29 February 2016: the royal decree of 15 February 2016, art. 1, replaced '800.000' by '500.000' in art. 31bis, § 2, first paragraph, and its art. 2 put that in force on 1 March 2016; the consolidated welfare act art. 31bis, § 2 reads 500.000 with that annotation.","evidenceIds":["e8","e9","e10","e11"]}],"quantities":[{"text":"Total amount of works on the site equal to or above €800,000 excluding VAT in the text as inserted, applicable from 1 April 2014 to 29 February 2016; the King may change the amount, and the royal decree of 15 February 2016 replaced it by €500,000 from 1 March 2016.","evidenceIds":["e4","e6","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","Amended (a succession by amendment, not a conflict between sources): threshold-royal-decree-2016-02-15 art. 1 (passage p-b867fd6f1e76d482cb9acb7a) replaced EUR 800,000 by EUR 500,000 in art. 31bis § 2, first paragraph, of the Welfare Act, in force 1 March 2016 (art. 2); the archived consolidated welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476, Justel text updated to 1 June 2026) reads EUR 500,000 excluding VAT. EUR 800,000 is not the amount in the archived consolidated text. Current force not certified.","Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified.","Cross-check 2026-12-08: liantis-checkinatwork-postponement-2026-09-11 (passage p-21f732a0a8e2cc773b8ef4da, Liantis article of 11 September 2026; guidance, not law) also gives EUR 500,000 excluding VAT as the site threshold under the Programme Act of 30 May 2026, consistent with the consolidated welfare-act-1996 art. 31bis § 2; rsz-dmfa-check-in-at-work (passage p-04e791e223909a40d165830a) refers only to 'a specific threshold amount' without a figure.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinion, not law): beswic-check-out-at-work-2026-10-09 (passage p-2dba88609328825894a05e79) says registration applied from a total site value of EUR 800,000 from 1 April 2014 to 29 February 2016 and EUR 500,000 from 1 March 2016, consistent with threshold-royal-decree-2016-02-15. nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports that the 2026 reform changes neither the scope nor the EUR 500,000 excluding VAT threshold. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-4edcc0eb2095a8d3b70bae2e) addresses persons performing works in immovable property or delivering ready-mixed concrete; the legal basis for the ready-mixed concrete wording was not checked in this pass. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d) also gives EUR 500,000 excluding VAT as the site threshold for IN and OUT registration of works in immovable property (except cleaning) and ready-mix concrete deliveries, consistent with the consolidated welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476). Its start date of 1 April 2027 differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0); the gap stays unresolved. Current force not certified.","Cross-check 2026-12-09 (guidance, not law; rsz-checkinatwork-faq-2025-10-15 passages p-7c868be1bb51cd35745f94eb and p-22208fd269158bae3587fb95): on a mixed site RSZ applies the cleaning registration only to persons doing cleaning or maintenance, and Checkinatwork to the others where the sum of the main contracts on the same declaration of works reaches EUR 500,000. How the EUR 500,000 of art. 31bis § 2 is computed in law is not settled by this.","LR5 improvement 2026-12-10: the €800,000 threshold was stated without an end date although it applied only from 1 April 2014 to 29 February 2016. Title, quantity and timing are now bounded to that period with the amending royal decree of 15 February 2016 (arts. 1 and 2) and the consolidated art. 31bis, § 2 as evidence, legalValidity is set (applicationUntil 1 March 2016, exclusive) and the record is marked HISTORICAL. The current €500,000 rule is lk-35dba91e-200a-4627-ae4d-00bff61477f4; no SUPERSEDES edge is stored because that record lies outside this package. The 'Contradiction' line above is relabelled 'Amended'."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"de werkgevers bedoeld in artikel 2,"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e8","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-b867fd6f1e76d482cb9acb7a","quote":"wordt het bedrag \"800.000\" vervangen door het bedrag \"500.000\"."},{"id":"e9","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-08a77652cd60e6a4886c35ed","quote":"Dit besluit treedt in werking op 1 maart 2016."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e7"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including art. 7 that inserts art. 31bis, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e8","e9"],"note":"Exclusive: from 1 March 2016 the amount is €500,000 (royal decree of 15 February 2016, arts. 1 and 2). The rest of art. 31bis continues; the current text is stated in lk-35dba91e-200a-4627-ae4d-00bff61477f4."},"verifiedOn":"2026-12-10"},"lifecycle":{"state":"HISTORICAL","reason":"States the €800,000 threshold of art. 31bis, § 2 as inserted by the Act of 8 December 2013, which applied from 1 April 2014 to 29 February 2016. The threshold since 1 March 2016 (€500,000) is in lk-35dba91e-200a-4627-ae4d-00bff61477f4."}}
```

## lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c

- inputSha256: `39e4e4523e7ff803fd9d80c8c51080d5ceeb6bf9dbca15ebaf4ce550984a0c34`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-6e5f04348efbb0f794ad0884 (context), pc124-cao-2014-06-12-working-time-organisation/p-a0bcdb909fd2de118d0e473e (cited), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), pc124-cao-2014-06-12-working-time-organisation/p-c71a18cc05c3e7fcdd88258d (context), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (cited), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (context), pc124-cao-2014-06-12-working-time-organisation/p-b05771bdf817d336a54d6a31 (context), pc124-cao-2014-06-12-working-time-organisation/p-ee793ac7622b9a3c29ff5127 (cited), pc124-cao-2014-06-12-working-time-organisation/p-12060ed289e63dd6dec66a61 (context), pc124-cao-2014-06-12-working-time-organisation/p-1785273552bee725f92dd5f9 (context), pc124-cao-2014-06-12-working-time-organisation/p-2688698f0d5fae4f0416e78b (cited), pc124-cao-2014-06-12-working-time-organisation/p-9a5624df4e32b292b0ce1e56 (context), pc124-cao-2014-06-12-working-time-organisation/p-36f621e0751e4a410341dac2 (context), pc124-cao-2014-06-12-working-time-organisation/p-c39ab18ded84cc6680f0c087 (cited), pc124-cao-2014-06-12-working-time-organisation/p-ca291e5747203eed95ecb051 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c","kind":"threshold","title":"PC 124 CAO of 12 June 2014, arts. 4 and 5 § 1 (historical, 1 January 2014 to 31 January 2017): the internal limit of Labour Act art. 26bis § 1bis could be raised from 91 to at most 143 hours a year through the sectoral adhesion act or agreement procedure; since 1 February 2017 the Labour Act itself sets that limit at 143 hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-a0bcdb909fd2de118d0e473e","quote":"Artikel 4. De procedure van de toetredingsakte of Article 4. La procédure des actes ou des CCT"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-a0bcdb909fd2de118d0e473e","quote":"interne de 91 heures à 143 heures maximum par"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"OCT doit être suivie pour porter de 91 heures à"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"143 heures maximum par année la limite interne"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-1182da4cc16037ac6cd8124c","quote":"interne est portée de 91 heures à 143 heures maximum sur base annuelle."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-ee793ac7622b9a3c29ff5127","quote":"interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2688698f0d5fae4f0416e78b","quote":"interne grens van 91 uur verhoogd tot maximaal 143 uur op jaarbasis."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c39ab18ded84cc6680f0c087","quote":"• de l'arrêté royal du 11 septembre 2013"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-a0bcdb909fd2de118d0e473e","quote":"grens in toepassing van artikel 26bis, §1 bis van de"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"PC 124 employers wishing to raise the art. 26bis § 1bis internal limit for their blue-collar workers (2014 to 31 January 2017).","evidenceIds":["e1","e10"]},"action":{"text":"Had to follow the adhesion act or adhesion agreement procedure of arts. 7 ff. of the agreement to raise the internal limit of Labour Act art. 26bis § 1bis from 91 to at most 143 hours a year (art. 4; art. 5 § 1); the model adhesion act and agreement state that, in execution of art. 26bis § 1bis, the internal limit is raised from 91 to at most 143 hours on a yearly basis; the agreement is concluded in execution of, among others, the royal decree of 11 September 2013 on the negotiation procedures for this increase.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10"]},"timing":[{"text":"The agreement is in force from 1 January 2014.","evidenceIds":["e9"]},{"text":"Since 1 February 2017 (Act of 5 March 2017, art. 5, which replaced the text of art. 26bis § 1bis) the Labour Act sets the internal limit at 143 hours and only a collective agreement declared generally binding by the King can raise it further, so the 91-to-143 adhesion route for the internal limit no longer has a function from that date.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"Internal limit raised from 91 to at most 143 hours a year (until 31 January 2017).","evidenceIds":["e2","e4","e5","e6"]}],"limitations":["Split from lk-0a960278-e03e-40bf-b1be-f538ef987416 (LR5 improvement 2026-12-11, review package lp-d9afd5fadc8606cd8fb32ae4). The original joined two increases of the PC 124 CAO of 12 June 2014 with different legal lives: the art. 26bis § 1bis internal limit, which the Labour Act itself has set at 143 hours since 1 February 2017, and the art. 26bis § 2bis non-recovery quota, still 91 hours by law. The original stays as history and its earlier review binds only that original. This record states the historical internal-limit (§ 1bis) route only.","Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); no royal decree making it generally binding is among the archived sources, so its binding status beyond the signatory organisations and their members was not verified; later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified either. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","The wording of art. 26bis § 1bis before 1 February 2017 is not archived: the archived Justel text gives only the version in force (143 hours, raisable by a generally binding collective agreement) with its amendment notes (inserted by the Act of 17 August 2013, in force 1 October 2013; text replaced by the Act of 5 March 2017, art. 5, in force 1 February 2017; a part removed by the Act of 18 May 2026, art. 3, in force 1 April 2026). The 91-hour starting point is taken from the 2014 agreement itself. The end of validity on 31 January 2017 follows from the statutory change, not from any amendment or termination of the agreement, which was not found. Current rule: lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 (Labour Act art. 26bis §§ 1bis and 2bis); the current function of the adhesion procedure (§ 2bis non-recovery quota) is in lk-ee8be655-010c-4ce4-8927-636e8c204e33.","Later sector rule on the internal limit: the archived PC 124 agreement of 30 September 2019 (155213/CO/124, pc124-cao-2019-09-30-overtime, art. 3, p-cc7f4071dd1e6ed5a2da3d6e; in force 1 July 2019, art. 4) raises the § 1bis internal limit to 280 hours for blue-collar workers of companies mainly carrying out road works (excluding the laying of underground pipes and cables) whom the authorities require to work at weekends, on public holidays or at night; see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b. Under § 1bis only a generally binding agreement can raise the 143-hour limit; no royal decree making that 2019 agreement generally binding is archived, so its effect was not verified.","The royal decree of 11 September 2013 on the negotiation procedures was not read (not archived).","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"]},"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"]},"applicationUntil":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e11","e12","e13"],"note":"Exclusive: the internal-limit route had no function from 1 February 2017, when the replaced Labour Act art. 26bis § 1bis set the internal limit at 143 hours by law. The agreement itself was not found amended or terminated."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0a960278-e03e-40bf-b1be-f538ef987416","evidenceIds":["e1","e2","e4"],"note":"Successor for the historical art. 26bis § 1bis internal-limit increase (CAO art. 4 and art. 5 § 1), bounded to 31 January 2017."}],"lifecycle":{"state":"HISTORICAL","reason":"States a rule that applied from 1 January 2014 to 31 January 2017; since 1 February 2017 the Labour Act sets the internal limit at 143 hours (Act of 5 March 2017, art. 5)."}}
```

## lk-aca396ce-45e2-4e06-8d12-16ab43cf9217

- inputSha256: `30265c3b98889693f31659ebaa9e7275e8de000531b70d299520534f21b25a7f`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-414354f98a09699c78d9c0b5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-63d4fc4d62c2df3e029a038d (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3bf616e3bddf2bc95d306af7 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (context), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (cited), pc124-wage-scales-cao-binding-2015-04-10/p-91216db11f3c844809c0464c (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c08c2d5735bed063f12ca113 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aca396ce-45e2-4e06-8d12-16ab43cf9217","kind":"obligation","title":"PC 124 travel between work sites paid as working time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-63d4fc4d62c2df3e029a038d","quote":"wanneer de werkgever de arbeider opdraagt zich van de werk- of bouwplaats naar een andere dergelijke plaats te begeven, eerstgenoemde de reiskosten voor zijn rekening nemen."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-63d4fc4d62c2df3e029a038d","quote":"De bijkomende tijd voor deze verplaatsingen vereist, wordt vergoed ais werkelijke arbeidstijd."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-63d4fc4d62c2df3e029a038d","quote":"Het voorgaande lid is echter niet van toepassing op de eerste verplaatsing van de exploitatiezetel naar de bouwplaats (of de laatste verplaatsing van de bouwplaats naar de exploitatiezetel)"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-63d4fc4d62c2df3e029a038d","quote":"indien deze tijd niet langer duurt dan 5 minuten."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-d5eba4aea34d80da9eaa7685","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e7","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e8","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-39ac4e92aa0e38a268a17fbc","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)"},{"id":"e9","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan ��n jaar v��r de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-68550cecf3f2c69f0b4e8c77","quote":"Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comit"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer instructing a worker to go from one work or building site to another.","evidenceIds":["e1"]},"action":{"text":"Must bear the travel costs, and the additional travel time is paid as actual working time.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The working-time rule does not apply to the first trip from the operating seat to the site (or the last trip back) where it is preceded (followed) by loading (unloading) a van at the operating seat with material/equipment, if that time does not exceed 5 minutes. Under Art. 36 this paragraph (Art. 17, third paragraph) takes effect only after a royal decree under art. 19 of the Labour Act of 16 March 1971 has been taken at the joint committee's request; whether such a decree exists is unknown.","evidenceIds":["e3","e4","e12"]}],"timing":[{"text":"Art. 17 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on sectoral wage scales (123027/CO/124) replaces chapters 2, 5, 6, 7 and 8 of the 2011 agreement. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015); under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e14","e13","e15"]}],"quantities":[{"text":"Loading/unloading time not longer than 5 minutes.","evidenceIds":["e4"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapters 2 and 5 to 8 (arts. 4 and 14 to 19) were replaced from 1 July 2014 by art. 11 of the PC 124 wage-scales agreement of 12 June 2014 (123027/CO/124, generally binding by the royal decree of 10 April 2015; see timing); this record states the 2011 wording as history.","[Stale wording corrected by the LR5 improvement of 2026-12-11 (re-review): Art. 36 is no longer outside this record; the exception quotes it (e12). Whether the royal decree under Art. 19 of the Labour Act exists is still unknown; text kept for history.] Art. 36 of the same agreement (outside the assigned passages) states that the third paragraph of Art. 17 (the loading exception) only takes effect after a royal decree under Art. 19 of the Labour Act of 16 March 1971; whether that decree exists was not verified. Without prejudice to Art. 30 (commuting allowances).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapters 2, 5, 6, 7 and 8 of this agreement (arts. 4 and 14 to 19) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on wage scales (pc124-cao-2014-06-12-wage-scales, art. 11; made binding by the royal decree archived as pc124-wage-scales-cao-binding-2015-04-10). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current text is art. 8 of the PC 124 wage-scales agreement of 12 June 2014 (same rule, loading exception subject to a royal decree under art. 19 of the Labour Act by art. 12; whether that decree exists is still not verified): lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043. The wage-scales agreement of 12 June 2014 (123027/CO/124) was made generally binding by the royal decree of 10 April 2015 (archived, pc124-wage-scales-cao-binding-2015-04-10); its amending agreements are bound by the archived royal decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026, none of which amends arts. 6 or 8.","LR5 improvement 2026-12-11: the stale statement that the agreement 'has very likely been amended or replaced ... not verified' was replaced by the confirmed replacement, and a timing entry and legalValidity (from 1 January 2011 until 30 June 2014; applicationUntil 2014-07-01, exclusive) now date the 2011 wording from the archived royal decree of 10 April 2015 binding agreement 123027/CO/124 (art. 11) and art. 32 of the Act of 5 December 1968 (publication 6 May 2015, so the one-year limit reaches back to 6 May 2014; effect from 1 July 2014, this reader's application). The current rule is art. 8 of agreement 123027/CO/124, recorded in lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043; this record is history only.","LR5 improvement 2026-12-11: the loading/unloading exception now carries its suspensive condition (Art. 36: effect only after a royal decree under art. 19 of the Labour Act of 16 March 1971 at the joint committee's request), with a quotation; whether that decree exists is still unknown, so the exception's effect stays unknown.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e5","e14","e13","e15","e10","e11"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35). It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e6","e7","e8","e9","e10","e11"],"note":"Exclusive. From 1 July 2014 art. 11 of agreement 123027/CO/124 replaces chapters 2 and 5 to 8 of the 2011 agreement, including Art. 17."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"HISTORICAL","reason":"Art. 17 of the 2011 agreement was replaced from 1 July 2014 by the wage-scales agreement of 12 June 2014 (123027/CO/124). The current text is in art. 8 of agreement 123027/CO/124, recorded in lk-b5cfa4a8-c35e-4b9b-ae41-b2d39c0fd043; those records were not created as successors of this one, so no successor edge is claimed."}}
```

## lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8

- inputSha256: `df61e52dea2a04e226665b267814574f0440fcd65c4f186bafe50091991cf084`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-3a875f6a902b9006074ea68a (context), labour-act-1971/p-b7e8e3176dfe1cf5ec30eea2 (cited), labour-act-1971/p-3b0e14f2a77104df2593620e (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-1729b9a372e35939ad7d589b (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-fb4b4c46563c6a6714f0b259 (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-422ee9d26bcc1840ff472cb6 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-b2344ee8465ec45204692c97 (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-5339006e21b14608a981e385 (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-7d653b89fa25b3d748fed78e (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-16f6336fd88748af33b6cab1 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-d8f272d4fbaa418ee716ab8f (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-6987d9facd5503a5a99adae1 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (cited), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-bc3295d6a8b18164afb8d61d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8","kind":"reference","title":"Labour Act art. 48: employers must comply with the decrees under the Act of 26 January 1951 on simplifying social documents (that Act was repealed with effect from 1 January 1981)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-b7e8e3176dfe1cf5ec30eea2","quote":"moeten zich gedragen naar de bepalingen van de besluiten, genomen ter uitvoering van de wet van 26 januari 1951, betreffende de vereenvoudiging van de documenten waarvan het bijhouden door de sociale wetgeving opgelegd is."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-b7e8e3176dfe1cf5ec30eea2","quote":"De werkgevers, met uitzondering van de bij artikel 2, tweede lid, 2"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-fb4b4c46563c6a6714f0b259","quote":"Onverminderd de overgangsbepalingen door de Koning vast te stellen, worden opgeheven:"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-fb4b4c46563c6a6714f0b259","quote":"de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953;"},{"id":"e5","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-5339006e21b14608a981e385","quote":"Het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, treedt in werking op 1 januari 1981"},{"id":"e6","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-d8f272d4fbaa418ee716ab8f","quote":"De sociale documenten voorgeschreven door de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953, worden bewaard overeenkomstig de bepalingen van dit besluit."},{"id":"e7","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-b2344ee8465ec45204692c97","quote":"het koninklijk besluit van 12 november 1952 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving opgelegd is"},{"id":"e8","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-7d653b89fa25b3d748fed78e","quote":"Dit besluit treedt in werking op 1 januari 1981."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"Voor de toepassing van deze wet wordt verstaan onder \" jeugdige werknemers \" : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-b7e8e3176dfe1cf5ec30eea2","quote":"De Koning kan de bepalingen van voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan van toepassing maken op de bij artikel 1, tweede lid, 2"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"werkgevers: de personen die de onder 1"}],"actor":{"text":"Employers under the Labour Act, except the persons the first paragraph of art. 48 describes as referred to in \"artikel 2, tweede lid, 2°\". The current art. 2 (definition of young workers) has no numbered points, so that cross-reference does not resolve in the archived text; the second paragraph of art. 48 refers instead to art. 1, second paragraph, 2° (persons treated as employers because they employ persons treated as workers). That art. 1 is the intended target is a reading, not stated in the text. An ordinary employer is not excluded on either reading.","evidenceIds":["e2","e9","e10","e11"]},"action":{"text":"Must comply with the implementing decrees of the Act of 26 January 1951 on the simplification of documents required by social legislation (historical: see timing).","evidenceIds":["e1"]},"timing":[{"text":"Art. 28, 1°, of royal decree no. 5 of 23 October 1978 repeals the whole Act of 26 January 1951 (as amended by the Act of 28 May 1953), subject to transitional provisions the King sets; art. 28 of the royal decree of 8 August 1980 brings royal decree no. 5 into force on 1 January 1981 (apart from parts already or later in force, which do not include art. 28). The 1980 decree, itself in force on 1 January 1981, repeals the 1951 Act's implementing royal decree of 12 November 1952 and has documents prescribed under the 1951 Act kept under its own rules. Art. 48 itself is not shown as repealed or adapted in the archived consolidated Labour Act.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-11: currency settled from the archived texts. Art. 28, 1°, of royal decree no. 5 of 23 October 1978 repeals the whole Act of 26 January 1951, in force from 1 January 1981 by art. 28 of the royal decree of 8 August 1980; the record is marked historical and is not a current employer duty. This replaces the earlier unsupported limitation that the 1951 Act was 'largely superseded' by royal decree no. 5. The current social-documents duties are recorded in lk-e97c56f9 (scope of royal decree no. 5), lk-22741d4b (list of social documents) and lk-7a1cbeb9 (commencement on 1 January 1981); no SUPERSEDES edge was added because this improvement may not edit those records. Transitional provisions the King may have adopted under art. 28 were not checked.","LR5 improvement 2026-12-11: the exception's cross-reference 'artikel 2, tweede lid, 2°' is quoted as written; the archived art. 2 (worded by the Act of 5 August 1992, in force 1 February 1993 per the Justel note) has no such point, and art. 1, second paragraph, 2° (named in the second paragraph of art. 48) is the probable intended target. Unresolved; not corrected in the quotation."],"legalValidity":{"repeal":{"status":"UNKNOWN","note":"Art. 48 itself is not shown as repealed in the archived consolidated Labour Act; only the Act of 26 January 1951 it refers to was repealed (royal decree no. 5, art. 28, 1°)."},"applicationUntil":{"status":"UNKNOWN","note":"The referenced Act of 26 January 1951 no longer applies from 1 January 1981 (e3, e4, e5). Whether art. 48 keeps any object after that date, for example through transitional provisions the King may have adopted under art. 28 of royal decree no. 5, was not verified."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"HISTORICAL","reason":"Art. 48 refers to the Act of 26 January 1951, which art. 28, 1°, of royal decree no. 5 of 23 October 1978 repealed with effect from 1 January 1981; the current social-documents rules are royal decree no. 5 and the royal decree of 8 August 1980. Art. 48 still appears unrepealed in the archived consolidated text."}}
```

## lk-bade9f6a-1460-4914-b2c1-3890a9550667

- inputSha256: `fea48115225aa3b547b13541b7d7777882ffab3fe9683e878d46cc21295685d7`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-1e52f69b4271fedc1af8cd3d (context), chamber-doc-53-3053-001/p-f55f58892d764b66146247f4 (cited), chamber-doc-53-3053-001/p-8033d8ae4f27258a43b5fad1 (context), chamber-doc-53-3053-001/p-8258c512f0d239941dd8026b (context), chamber-doc-53-3053-001/p-76f4fe0a0de42ea6c5946337 (cited), chamber-doc-53-3053-001/p-2f8f03a2be305ce6318ae767 (cited), chamber-doc-53-3053-001/p-fa45bc888d690c3544b6d9a8 (cited), chamber-doc-53-3053-001/p-51f87849a6b8bfed755d8674 (cited), chamber-doc-53-3053-001/p-2f1a6b72d9902b3b0a5294fa (cited), chamber-doc-53-3053-001/p-6a9f5a248ae3763f398aac1d (context), chamber-doc-53-3053-001/p-09599c0e1ded748326109d49 (cited), chamber-doc-53-3053-001/p-3420b51f0b29b7a11ee99075 (context), chamber-doc-53-3053-001/p-9479f47d14636fdbf65f4e8d (context), chamber-doc-53-3053-001/p-c5fdd0b396b8f19ae3dcacf3 (cited), chamber-doc-53-3053-001/p-3639d2f20ab1e0aa6ba0ae78 (context), rsz-catena-chain-declaration-faq/p-b6db50a680cb8d09b84670a7 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (cited), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bade9f6a-1460-4914-b2c1-3890a9550667","kind":"obligation","title":"Historical: annex base text of article 30bis §§ 7-8 as it stood in 2013 (Chamber bill annex): declaration of works before starting, subcontractor notices and sums due for failures; the EUR 150 sum, the fifteen-day cancellation report and the subcontractor dates ended on 1 April 2014","actor":{"text":"The contractor engaged by the client, and each subcontractor that engages a further subcontractor.","evidenceIds":["e1","e3"]},"action":{"text":"The annex reproduces article 30bis § 7 as it stood in 2013 as requiring the contractor, before starting the works, to give the NSSO all accurate information needed to assess the nature and size of the works and identify the client and subcontractors at any stage, to notify the NSSO beforehand of further subcontractors, and (historical wording, removed from 1 April 2014) to report the start and end dates of the works and of each subcontractor's intervention; each subcontractor engaging another must first inform the contractor in writing. The annex also reproduces the NSSO's own duty to make an electronic copy of the declarations available to the FPS Finance and to inspection services on request (a duty of the NSSO, not a condition of the contractor's duty).","evidenceIds":["e1","e2","e3","e4","e6","e10"]},"exceptions":[{"text":"§ 10: the article does not apply to the natural-person client who has the works carried out exclusively for private purposes. On its wording this exempts the client (its liability and withholding), not the contractor: it does not by itself relieve the contractor of the § 7 declaration, and RSZ guidance (not law) says works for a private natural person must also be declared by the contractor.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Before starting the works; further subcontractors notified beforehand; historical (removed from 1 April 2014): a cancelled declared subcontractor intervention reported within fifteen days after the initially planned start date.","evidenceIds":["e1","e5","e6","e7"]}],"quantities":[{"text":"§ 8 as it stood in 2013: 5% of the undeclared works' total excluding VAT (contractor); 5% of the works entrusted to subcontractors (non-notifying subcontractor); historical (removed from 1 April 2014): EUR 150 per inaccurate item reported.","evidenceIds":["e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","The passage is the bill's annex ('texte de base'/'basistekst' and 'texte adapté au projet'), a reproduction of the law as it stood in 2013 with the bill's changes; it is not an authoritative consolidated text, and the provision has been amended since. Verify the current consolidated article.","For Flie's declarations-of-works feature, use the current article 30bis, the implementing decrees and the official NSSO declaration-of-works documentation, not this snapshot.","Contradiction: in the archived consolidated social-security-act-1969 art. 30bis (passage p-d256381376ae461ceb970f84, Justel text updated to 2 July 2026), the third paragraph of § 8 is shown as removed ('[1 ...]1', Act of 23 December 2009, art. 67, in force 1 April 2014) and only the two 5% sums remain, so no EUR 150 per-item sum appears; § 7 fourth paragraph also shows the words after the cancellation report removed, so no fifteen-day period appears. § 7, third paragraph, now reads 'De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken', so only the start and end dates of the works remain and the reporting of each subcontractor's start and end dates was removed by the same change (note 1, in force 1 April 2014). § 7 still requires the declaration before the works start. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-catena-chain-declaration-faq (passage p-85f26ca7ca897d3fea272a0f) says the declaration must be made before the works start and, for works on a temporary or mobile construction site or asbestos removal, at least 15 calendar days before; passage p-b6db50a680cb8d09b84670a7 says that for temporary or mobile sites the design and control directorates, and where more than one contractor works the safety and health coordinators, are reported under 'Bouwdirecties'. The 15-day period matches royal-decree-2001-01-25 art. 46 for the prior notice, not the consolidated art. 30bis § 7 of social-security-act-1969, which shows no fifteen-day period (passage p-d256381376ae461ceb970f84). Current force not certified.","LR5 improvement 2026-12-10: bounded as a historical snapshot (lifecycle HISTORICAL; legalValidity ends on 1 April 2014, when the Act of 23 December 2009, art. 67, removed the EUR 150 sum, the fifteen-day cancellation report and the subcontractor intervention dates, as the consolidated text's note 1 shows). The structured fields now mark those items as historical. The current law is already recorded atomically from the consolidated social-security-act-1969 art. 30bis and is not duplicated here: § 7, first paragraph, in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3; § 7, second paragraph, in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04; § 7, third and fourth paragraphs, in lk-ad4c56da-5959-454d-9734-5628d781e87a; the NSSO's copies in lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12; § 8 in lk-3dcb2224-a729-4056-852f-fdc1c60917f0 and lk-7368c528-355c-4fa9-8f98-f4a73e8753d5; § 10 in lk-d759add6-e4a3-47ae-84c4-dc734262c09b.","LR5 improvement 2026-12-10: the § 10 exception was reworded so that it exempts the private natural-person client only and no longer reads as relieving the contractor of the declaration; RSZ's FAQ (rsz-catena-chain-declaration-faq) was added as guidance evidence. The NSSO's copy duty was moved from the conditions into the action as a duty of another actor."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-f55f58892d764b66146247f4","quote":"§ 7. Avant de commencer les travaux, l’entrepreneur,"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-76f4fe0a0de42ea6c5946337","quote":"précité toutes les informations exactes nécessaires"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-76f4fe0a0de42ea6c5946337","quote":"A cette fin, chaque sous-traitant, qui fait à son tour"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-76f4fe0a0de42ea6c5946337","quote":"la date de début et de fin des travaux et des dates de"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-2f8f03a2be305ce6318ae767","quote":"précité dans les quinze jours qui suivent la date de début"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-51f87849a6b8bfed755d8674","quote":"Indien tijdens de uitvoering van de werken andere"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-2f1a6b72d9902b3b0a5294fa","quote":"dagen na de aanvankelijk voorziene begindatum."},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-09599c0e1ded748326109d49","quote":"équivalente à 5 p.c. du montant total des travaux, non"},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-09599c0e1ded748326109d49","quote":"d’une indemnité forfaitaire égale à 150,00 euros par"},{"id":"e10","sourceId":"chamber-doc-53-3053-001","passageId":"p-fa45bc888d690c3544b6d9a8","quote":"L’Office national précité met une copie électronique"},{"id":"e11","sourceId":"chamber-doc-53-3053-001","passageId":"p-c5fdd0b396b8f19ae3dcacf3","quote":"werken uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e12","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The annex is a 2013 snapshot; it does not state from when each reproduced paragraph applied."},"applicationUntil":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e13","e14"],"note":"Exclusive. From 1 April 2014 the Act of 23 December 2009, art. 67 (royal decree of 11 February 2014, art. 18) replaced § 7, third paragraph (start and end dates of the works only), cut the fifteen-day period from § 7, fourth paragraph, and removed § 8, third paragraph (EUR 150 per inaccurate item). The duties that continue are recorded from the consolidated text in the records named in the limitations."},"verifiedOn":"2026-12-10"},"lifecycle":{"state":"HISTORICAL","reason":"Snapshot of art. 30bis §§ 7-8 and 10 as reproduced in the 2013 Chamber bill annex; parts of it ended on 1 April 2014. The current law is recorded atomically from the consolidated social-security-act-1969 in existing records (listed in the limitations); those records were not created as successors of this one, so no successor edge is claimed."}}
```

## lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf

- inputSha256: `465b5b359a90f9cf7052497bc7dad8219cd8f6d7f16dc5edb2b5d3a22ff82f19`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), royal-decree-2007-12-27-gazette/p-3d00096320c87b5e785840f7 (cited), royal-decree-2007-12-27-gazette/p-2700ad5265b9272c50cc0d99 (context), royal-decree-2007-12-27/p-9e18ba031018c4a426eeaef5 (cited), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (cited), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27-gazette/p-bfdb6a02625dc0f8e2a21399 (context), royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (cited), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (context), royal-decree-2007-12-27/p-e66fe06fdaeab2b70c6c0a6d (cited), royal-decree-2007-12-27/p-589fa99b71948c71da8ea551 (cited), royal-decree-2007-12-27/p-01d0268de2b5560e05ca3ee9 (context), royal-decree-2007-12-27/p-5eb7ac79d1652da70fb81b89 (context), royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (cited), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (context), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf","kind":"obligation","title":"Royal decree 27 December 2007 art. 30 § 1, original wording (applied from 1 January 2008 until 31 October 2013): electronic declaration of the works of art. 1 to RSZ and identification number","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-3d00096320c87b5e785840f7","quote":"Art. 30. § 1. Wanneer de in artikel 1, bedoelde werken moeten"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-3d00096320c87b5e785840f7","quote":"worden uitgevoerd, moet de aannemer of diegene die met hem wordt"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-3d00096320c87b5e785840f7","quote":"melde wet van 27 juni 1969 via elektronische weg, onder de vorm door"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-3d00096320c87b5e785840f7","quote":"de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-3d00096320c87b5e785840f7","quote":"steld een identificatienummer mee."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"Art. 30.§ 1. [1 Wanneer de in voornoemd artikel 30bis, § 1, 1°, of artikel 30ter, § 1, 1°, bedoelde werken of"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-cf73224791fa23401e836c4a","quote":"zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het"},{"id":"e10","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>"},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-e66fe06fdaeab2b70c6c0a6d","quote":"Artikel 1.[1 Voor de sector van de bewakings- en/of toezichtsdiensten"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de"},{"id":"e13","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"aannemers die geen beroep doen op een onderaannemer, voor de"},{"id":"e14","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"werken waarvoor het totaal bedrag, exclusief de belasting over de"},{"id":"e15","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan"},{"id":"e16","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"25.000,00 EUR."},{"id":"e17","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Contractor, or person treated as a contractor, who must carry out works referred to in art. 1.","evidenceIds":["e1","e2"]},"action":{"text":"Communicate the information of art. 30bis §7 of the Act of 27 June 1969 to RSZ electronically in the form RSZ prescribes; RSZ then communicates a works identification number.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Works referred to in art. 1 are to be carried out. Art. 1 as first published defined them as the activities of art. 20 § 2 of VAT royal decree no. 1; that definition held only until 31 August 2013: art. 1 was replaced by the royal decree of 17 July 2013, art. 3, in force 1 September 2013, and now concerns the security and/or surveillance services sector. How this 2007 cross-reference of art. 30 § 1 was read from 1 September to 31 October 2013 was not determined.","evidenceIds":["e1","e9","e10","e11"]}],"exceptions":[{"text":"Art. 31 of the decree as first published (in force from 1 January 2008 under art. 43): art. 30bis § 7 of the Act, whose information this duty communicates, did not apply to contractors who did not call on a subcontractor, for works whose total amount entrusted to them, excluding VAT, was below EUR 25,000; for those works there was no art. 30bis § 7 information to communicate under art. 30 § 1. This wording applied throughout this record's period; from 1 January 2014 (royal decree of 21 December 2013, art. 3), after the 2007 wording of art. 30 § 1 had ended, the amounts became below EUR 30,000 without a subcontractor and below EUR 5,000 with a single subcontractor. Art. 31 is also stated on its own in lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea (first publication) and lk-a256f07f-419a-49f2-85e4-27c0093d0a9b (current).","evidenceIds":["e8","e12","e13","e14","e15","e16","e17"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The consolidated text is archived as royal-decree-2007-12-27 and was compared on 9 December 2026 (see the follow-up below); later amendments, effective dates and current applicability were not otherwise verified.","The contents and timing of the declaration are in art. 30bis §7 of the Act (archived as social-security-act-1969, read on 9 December 2026); art. 30 §2 (definitions of start and end of works) is in a different passage. RSZ announces a replacement of Catena; current channel not verified. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitations called the current text unverified, but the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) is available: art. 30 § 1 was replaced by the royal decree of 22 October 2013 (art. 3, in force 1 November 2013) and amended by the royal decree of 21 December 2013 (art. 2, in force 1 January 2014). The trigger is now works or services of art. 30bis § 1, 1° or art. 30ter § 1, 1° of the Act (no longer 'the works referred to in art. 1', which now concerns the security sector), and the information to send is that of art. 30bis § 7 and the decrees executing art. 6ter of the Welfare Act of 4 August 1996, or of art. 30ter § 7. The electronic channel in the form RSZ prescribes and the identification number are unchanged. The condition claim (art. 20 § 2 of VAT royal decree no. 1) is the 2007 wording only.","Follow-up 2026-12-09: the current art. 30, § 1 (trigger art. 30bis, § 1, 1° / 30ter, § 1, 1°; Welfare Act art. 6ter information; identification number) and the definitions of art. 30, § 2, are stated in lk-03df5a3f-6303-4628-8b26-47e441be332f, citing the consolidated text royal-decree-2007-12-27; the content and timing of the declaration are in art. 30bis, § 7, of the Act (lk-8db5036b).","Follow-up 2026-12-09: the consolidated decree is archived as `royal-decree-2007-12-27` and art. 30bis, § 7, of the Act as `social-security-act-1969`; both were read now. Art. 30bis, § 7: before starting the works the contractor gives RSZ all correct information needed to assess the nature and size of the works and to identify the principal and subcontractors, reports later subcontractors beforehand, and reports the start and end dates and cancellations. Differs, for a reviewer: the consolidated art. 30, § 1 (replaced by the royal decree of 22 October 2013, in force 1 November 2013, and amended with effect from 1 January 2014) no longer refers to 'de in artikel 1 bedoelde werken' as the 2007 Gazette text quoted in e1 does; it refers to the works of art. 30bis, § 1, 1°, or art. 30ter, § 1, 1°, of the Act and to the information of art. 30bis, § 7, and of the implementing decrees of art. 6ter of the Welfare Act, or of art. 30ter, § 7. Art. 1 of the decree now concerns the security services sector under art. 30ter. The condition 'Works referred to in art. 1 (activities of art. 20 §2 of VAT royal decree no. 1)' therefore reflects the 2007 text, not the current one; the duty to declare electronically in the RSZ form and to receive an identification number is unchanged. Claims unchanged.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): two independent reviews found the condition and content stale. The record is now marked as the original wording (legalValidity: in force 1 January 2008, applied until 31 October 2013, with the Justel footnote of the 2013 replacement and the current opening words as evidence) and lifecycle HISTORICAL. The current art. 30 § 1 (works or services of art. 30bis § 1, 1° or art. 30ter § 1, 1°; information of art. 30bis § 7 and the decrees executing art. 6ter of the Welfare Act, or of art. 30ter § 7; electronic form prescribed by RSZ; identification number) is stated in lk-03df5a3f-6303-4628-8b26-47e441be332f, checked against passage p-9e18ba031018c4a426eeaef5 and found correct. A SUPERSEDES edge from that record is left for its own package. The earlier formal review bound only the previous digest.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): added the art. 31 exception (Gazette passage p-36eec66f7039f2e84b3645d6). Art. 30 § 1 is the duty to communicate the information of art. 30bis § 7; art. 31 disapplied art. 30bis § 7 for contractors without a subcontractor and works below EUR 25,000 excluding VAT, so it removed the subject matter of this duty for those works and is an exception to it, not a separate rule. An EXCEPTION_TO edge belongs on the art. 31 record lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea and is left for its own package. Also bounded the art. 1 definition in the condition to 31 August 2013 (Justel note 1 of art. 1, royal decree of 17 July 2013, art. 3, in force 1 September 2013); the reading of the 2007 cross-reference from 1 September to 31 October 2013 stays unknown."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e8"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 30)."},"applicationUntil":{"status":"KNOWN","value":"2013-11-01","evidenceIds":["e6","e7","e10"],"note":"Exclusive: art. 30 § 1 was replaced by the royal decree of 22 October 2013, art. 3, in force 1 November 2013 (Justel note 1), and amended by the royal decree of 21 December 2013, art. 2, from 1 January 2014; the last day of the 2007 wording is 31 October 2013. The art. 1 definition read into the condition (activities of art. 20 § 2 of VAT royal decree no. 1) ended earlier, on 31 August 2013, when art. 1 was replaced from 1 September 2013 (royal decree of 17 July 2013, art. 3)."},"verifiedOn":"2026-12-10"},"lifecycle":{"state":"HISTORICAL","reason":"States art. 30 § 1 as first published (trigger: the works of art. 1, then activities of art. 20 § 2 of VAT royal decree no. 1), replaced by the royal decree of 22 October 2013 from 1 November 2013 and amended from 1 January 2014. The current text is stated in lk-03df5a3f-6303-4628-8b26-47e441be332f; no SUPERSEDES edge was added there in this package because that record's digest is bound by the reviews of package lp-10744219928e66e6a8b66ae5."}}
```

## lk-e66b3a26-880c-4af4-9c13-94756f696d63

- inputSha256: `3c2c274a9cefc0f0b4425086f2f2b54f58e0afe6309855bd842e1f41167b7619`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-db2ffcd567559c7af30d92b1 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-0e21f99d86f3b07fa8741972 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-414354f98a09699c78d9c0b5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (context), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (cited), pc124-wage-scales-cao-binding-2015-04-10/p-91216db11f3c844809c0464c (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e66b3a26-880c-4af4-9c13-94756f696d63","kind":"obligation","title":"PC 124 equal pay for male and female workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-0e21f99d86f3b07fa8741972","quote":"wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-0e21f99d86f3b07fa8741972","quote":"a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-0e21f99d86f3b07fa8741972","quote":"b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e5","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-d5eba4aea34d80da9eaa7685","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e7","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-39ac4e92aa0e38a268a17fbc","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)"},{"id":"e8","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan ��n jaar v��r de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Employers of PC 124 undertakings and the blue-collar workers they employ.","evidenceIds":["e1"]},"action":{"text":"Equal pay is ensured for male and female workers performing the same work.","evidenceIds":["e1"]},"conditions":[{"text":"Piece-rate pay for equal work is set on the same measure.","evidenceIds":["e2"]},{"text":"Time-rate pay is the same for the same function.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 15 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on sectoral wage scales (123027/CO/124) replaces chapters 2, 5, 6, 7 and 8 of the 2011 agreement. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015); under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e12","e11","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapters 2 and 5 to 8 (arts. 4 and 14 to 19) were replaced from 1 July 2014 by art. 11 of the PC 124 wage-scales agreement of 12 June 2014 (123027/CO/124, generally binding by the royal decree of 10 April 2015; see timing); this record states the 2011 wording as history.","Current EU and Belgian equal-pay law (gender pay gap act, EU pay transparency directive) not reviewed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapters 2, 5, 6, 7 and 8 of this agreement (arts. 4 and 14 to 19) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on wage scales (pc124-cao-2014-06-12-wage-scales, art. 11; made binding by the royal decree archived as pc124-wage-scales-cao-binding-2015-04-10). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current text is art. 6 of the PC 124 wage-scales agreement of 12 June 2014, same rule with piecework and time-work definitions: lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101. The wage-scales agreement of 12 June 2014 (123027/CO/124) was made generally binding by the royal decree of 10 April 2015 (archived, pc124-wage-scales-cao-binding-2015-04-10); its amending agreements are bound by the archived royal decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026, none of which amends arts. 6 or 8.","LR5 improvement 2026-12-11: the stale statement that the agreement 'has very likely been amended or replaced ... not verified' was replaced by the confirmed replacement, and a timing entry and legalValidity (from 1 January 2011 until 30 June 2014; applicationUntil 2014-07-01, exclusive) now date the 2011 wording from the archived royal decree of 10 April 2015 binding agreement 123027/CO/124 (art. 11) and art. 32 of the Act of 5 December 1968 (publication 6 May 2015, so the one-year limit reaches back to 6 May 2014; effect from 1 July 2014, this reader's application). The current rule is art. 6 of agreement 123027/CO/124, recorded in lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101; this record is history only.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4","e12","e11","e13","e9","e10"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35). It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e5","e6","e7","e8","e9","e10"],"note":"Exclusive. From 1 July 2014 art. 11 of agreement 123027/CO/124 replaces chapters 2 and 5 to 8 of the 2011 agreement, including Art. 15."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"HISTORICAL","reason":"Art. 15 of the 2011 agreement was replaced from 1 July 2014 by the wage-scales agreement of 12 June 2014 (123027/CO/124). The current text is in art. 6 of agreement 123027/CO/124, recorded in lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101; those records were not created as successors of this one, so no successor edge is claimed."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
```

### pc124-cao-2014-06-12-travel-costs p-c1de0a7cd0f5d4ab3345aca0 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
19 22,20 1,6530 57 45,50 4,9590
20 23,00 1,7400 58 46,50 5,0460
21 23,70 1,8270 59 46,50 5,1330
22 24,50 1,9140 60 46,50 5,2200
23 25,00 2,0010 61 48,50 5,3070
24 26,00 2,0880 62 48,50 5,3940
25 26,50 2,1750 63 48,50 5,4810
26 27,50 2,2620 64 48,50 5,5680
27 28,00 2,3490 65 48,50 5,6550
28 29,00 2,4360 66 51,00 5,7420
29 29,50 2,5230 67 51,00 5,8290
30 30,50 2,6100 68 51,00 5,9160
31 31,50 2,6970 69 51,00 6,0030
32 31,50 2,7840 70 51,00 6,0900
33 31,50 2,8710 71 53,00 6,1770
34 33,50 2,9580 72 53,00 6,2640
35 33,50 3,0450 73 53,00 6,3510
36 33,50 3,1320 74 53,00 6,4380
37 35,50 3,2190 75 53,00 6,5250
38 35,50 3,3060 76 55,00 6,6120
```

### pc124-cao-2014-06-12-travel-costs p-a0ea48442ee14171b99df837 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Afstand Treinkaart Dagbedrag Afstand Treinkaart Dagbedrag
in km per week in km per week
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
Tegemoetkoming in de reiskosten - CAO - 12/06/2014- CCT - Intervention dans les frais de déplacement - 6
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
Carte train Montant journalier Carte train Montant journalier
hebdomadaire . hebdomadaire
77 55,00 6,6990 114 70,00 9,9180
78 55,00 6,7860 115 70,00 10,0050
79 55,00 6,8730 116 72,00 10,0920
80 55,00 6,9600 117 72,00 10,1790
81 57,00 7,0470 118 72,00 10,2660
82 57,00 7,1340 119 72,00 10,3530
83 57,00 7,2210 120 72,00 10,4400
84 57,00 7,3080 121 75,00 10,5270
```

### pc124-cao-2014-06-12-travel-costs p-344805c7d936145f8fadf482 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
85 57,00 7,3950 122 75,00 10,6140
86 59,00 7,4820 123 75,00 10,7010
87 59,00 7,5690 124 75,00 10,7880
88 59,00 7,6560 125 75,00 10,8750
89 59,00 7,7430 126 77,00 10,9620
90 59,00 7,8300 127 77,00 11,0490
91 62,00 7,9170 128 77,00 11,1360
92 62,00 8,0040 129 77,00 11,2230
93 62,00 8,0910 130 77,00 11,3100
94 62,00 8,1780 131 79,00 11,3970
95 62,00 8,2650 132 79,00 11,4840
96 64,00 8,3520 133 79,00 11,5710
97 64,00 8,4390 134 79,00 11,6580
98 64,00 8,5260 135 79,00 11,7450
99 64,00 8,6130 136 81,00 11,8320
100 64,00 8,7000 137 81,00 11,9190
101 66,00 8,7870 138 81,00 12,0060
102 66,00 8,8740 139 81,00 12,0930
103 66,00 8,9610 140 81,00 12,1800
104 66,00 9,0480 141 83,00 12,2670
```

### pc124-cao-2014-06-12-travel-costs p-dc63660dd74ac4e85b3ad652 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
105 66,00 9,1350 142 83,00 12,3540
106 68,00 9,2220 143 83,00 12,4410
107 68,00 9,3090 144 83,00 12,5280
108 68,00 9,3960 145 83,00 12,6150
109 68,00 9,4830 146 86,00 12,7020
110 68,00 9,5700 147 86,00 12,7890
111 70,00 9,6570 148 86,00 12,8760
112 70,00 9,7440 149 86,00 12,9630
113 70,00 9,8310 150 86,00 13,0500
Afstand Treinkaart Dagbedrag Afstand Treinkaart Dagbedrag
in km per week in km per week
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dans les frais de déplacement - 7
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
```

### pc124-cao-2014-06-12-travel-costs p-9772399d12572ad1713f5a78 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
totale réelle Montant par totale réelle Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
1 5,00 0,0516* 0,1316 41 24,10 2,1156 5,3956
2 10,00 0,1032* 0,2632 42 24,50 2,1672 5,5272
3 10,00 0,1548* 0,3948 43 25,25 2,2188 5,6588
4 10,00 0,2064* 0,5264 44 26,00 2,2704 5,7904
5 10,00 0,2580* 0,6580 45 26,25 2,3220 5,9220
6 10,00 0,3096* 0,7896 46 26,50 2,3736 6,0536
7 10,45 0,3612* 0,9212 47 27,00 2,4252 6,1852
8 10,90 0,4128* 1,0528 48 27,50 2,4768 6,3168
9 11,30 0,4644* 1,1844 49 27,75 2,5284 6,4484
10 11,70 0,5160 1,3160 50 28,00 2,5800 6,5800
11 12,10 0,5676 1,4476 51 28,50 2,6316 6,7116
12 12,50 0,6192 1,5792 52 29,00 2,6832 6,8432
13 12,85 0,6708 1,7108 53 29,25 2,7348 6,9748
14 13,20 0,7224 1,8424 54 29,50 2,7864 7,1064
15 13,60 0,7740 1,9740 55 30,00 2,8380 7,2380
16 14,00 0,8256 2,1056 56 30,50 2,8896 7,3696
17 14,75 0,8772 2,2372 57 31,00 2,9412 7,5012
18 15,50 0,9288 2,3688 58 31,50 2,9928 7,6328
```

### pc124-cao-2014-06-12-travel-costs p-f32f7c0a44a75a87f71056cb (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
187 75,00 12,7534 24,6092 227 88,00 15,9581 29,8732
188 75,00 12,8216 24,7408 228 88,00 16,0284 30,0048
189 75,00 12,8898 24,8724 229 88,00 16,0987 30,1364
190 75,00 12,9580 25,0040 230 88,00 16,1690 30,2680
191 76,00 13,0262 25,1356 231 89,00 16,2393 30,3996
192 77,00 13,0944 25,2672 232 90,00 16,3096 30,5312
193 77,00 13,1626 25,3988 233 90,00 16,3799 30,6628
194 77,00 13,2308 25,5304 234 90,00 16,4502 30,7944
195 77,00 13,2990 25,6620 235 90,00 16,5205 30,9260
196 77,00 13,3672 25,7936 236 90,00 16,5908 31,0576
197 77,00 13,4354 25,9252 237 90,00 16,6611 31,1892
198 77,00 13,5036 26,0568 238 90,00 16,7314 31,3208
199 78,00 13,5718 26,1884 239 91,00 16,8017 31,4524
200 79,00 13,6400 26,3200 240 92,00 16,8720 31,5840
Afstand dagelijkse mobiliteitsvergoeding Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsing bedrag per dag in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale totale
afstand per Bedrag per afstand per Bedrag per
dag week Passagier Bestuurder dag week Passagier Bestuurder
```

### pc124-cao-2014-06-12-travel-costs p-f624e23e0d5b024bb56954d1 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Tegemoetkoming in de reiskosten - CAO - 12/06/2014- CCT - Intervention dans les frais de déplacement - 10
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoerrniddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
totale réelle Montant par totale réelle. Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
241 92,00 16,9423 31,7156 281 105,00 20,3163 36,9796
242 92,00 17,0126 31,8472 282 105,00 20,3886 37,1112
243 92,00 17,0829 31,9788 283 106,00 20,4609 37,2428
244 92,00 17,1532 32,1104 284 107,00 20,5332 37,3744
245 93,00 17,2235 32,2420 285 107,00 20,6055 37,5060
246 94,00 17,2938 32,3736 286 107,00 20,6778 37,6376
247 94,00 17,3641 32,5052 287 107,00 20,7501 37,7692
248 94,00 17,4344 32,6368 288 107,00 20,8224 37,9008
249 94,00 17,5047 32,7684 289 107,00 20,8947 38,0324
250 94,00 17,5750 32,9000 290 107,00 20,9670 38,1640
251 94,00 17,6453 33,0316 291 107,00 21,0393 38,2956
```

### pc124-cao-2014-06-12-travel-costs p-664b2434aba0520cbf3661b0 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
252 94,00 17,7156 33,1632 292 107,00 21,1116 38,4272
253 95,00 17,7859 33,2948 293 107,00 21,1839 38,5588
254 96,00 17,8562 33,4264 294 107,00 21,2562 38,6904
255 96,00 17,9265 33,5580 295 107,00 21,3285 38,8220
256 96,00 17,9968 33,6896 296 107,00 21,4008 38,9536
257 96,00 18,0671 33,8212 297 107,00 21,4731 39,0852
258 96,00 18,1374 33,9528 298 107,00 21,5454 39,2168
259 97,50 18,2077 34,0844 299 107,00 21,6177 39,3484
260 99,00 18,7980 34,2160 300 107,00 21,6900 39,4800
261 100,00 18,8703 34,3476 301 107,00 21,7623 39,6116
262 101,00 18,9426 34,4792 302 107,00 21,8346 39,7432
263 101,00 19,0149 34,6108 303 107,00 21,9069 39,8748
264 101,00 19,0872 34,7424 304 107,00 21,9792 40,0064
265 101,00 19,1595 34,8740 305 107,00 22,0515 40,1380
266 101,00 19,2318 35,0056 306 107,00 22,1238 40,2696
267 101,00 19,3041 35,1372 307 107,00 22,1961 40,4012
268 101,00 19,3764 35,2688 308 107,00 22,2684 40,5328
269 102,00 19,4487 35,4004 309 107,00 22,3407 40,6644
270 103,00 19,5210 35,5320 310 107,00 22,4130 40,7960
271 103,00 19,5933 35,6636 311 107,00 22,4853 40,9276
```

### pc124-cao-2014-06-12-travel-costs p-6e8dde5fe722d1d9baaf9d54 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
102 45,50 5,9466 13,4232 142 59,00 9,1448 18,6872
103 46,00 6,0049 13,5548 143 59,00 9,2092 18,8188
104 46,50 6,2712 13,6864 144 59,00 9,2736 18,9504
105 47,50 6,3315 13,8180 145 59,00 9,3380 19,0820
106 48,50 6,3918 13,9496 146 59,00 9,4024 19,2136
107 48,50 6,4521 14,0812 147 60,50 9,4668 19,3452
108 48,50 6,5124 14,2128 148 62,00 9,5312 19,4768
109 48,50 6,5727 14,3444 149 62,00 9,5956 19,6084
110 48,50 6,6330 14,4760 150 62,00 9,6600 19,7400
111 48,50 6,6933 14,6076 151 62,00 9,7244 19,8716
112 48,50 6,7536 14,7392 152 62,00 9,7888 20,0032
113 49,75 6,8139 14,8708 153 62,00 9,8532 20,1348
114 51,00 6,8742 15,0024 154 62,00 9,9176 20,2664
115 51,00 6,9345 15,1340 155 64,00 9,9820 20,3980
116 51,00 6,9948 15,2656 156 66,00 10,6392 20,5296
117 51,00 7,0551 15,3972 157 66,00 10,7074 20,6612
118 51,00 7,1154 15,5288 158 66,00 10,7756 20,7928
119 51,00 7,1757 15,6604 159 66,00 10,8438 20,9244
120 51,00 7,2360 15,7920 160 66,00 10,9120 21,0560
Afstand dagelijkse mobiliteitsvergoeding Afstand dagelijkse mobiliteitsvergoeding
```

### pc124-cao-2014-06-12-travel-costs p-34864a1bd102d17355c5c8cc (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
in km verplaatsing bedrag per dag in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale totale
afstand per Bedrag per afstand per Bedrag per
dag week Passagier Bestuurder dag week Passagier Bestuurder
Tegemoetkoming in de reiskosten - CAO - 12/06/2014- CCT - Intervention dans les frais de déplacement - 9
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
totale réelle Montant par totale réelle Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
161 66,00 10,9802 21,1876 201 79,00 13,7082 26,4516
162 66,00 11,0484 21,3192 202 79,00 13,7764 26,5832
163 67,00 11,1166 21,4508 203 79,00 13,8446 26,7148
164 68,00 11,1848 21,5824 204 79,00 13,9128 26,8464
165 68,00 11,2530 21,7140 205 79,00 13,9810 26,9780
166 68,00 11,3212 21,8456 206 79,00 14,0492 27,1096
```

### pc124-cao-2014-06-12-travel-costs p-3ca44147e1c289952297b466 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
167 68,00 11,3894 21,9772 207 80,00 14,1174 27,2412
168 68,00 11,4576 22,1088 208 81,00 14,6224 27,3728
169 69,00 11,5258 22,2404 209 82,00 14,6927 27,5044
170 70,00 11,5940 22,3720 210 83,00 14,7630 27,6360
171 70,00 11,6622 22,5036 211 83,00 14,8333 27,7676
172 70,00 11,7304 22,6352 212 83,00 14,9036 27,8992
173 70,00 11,7986 22,7668 213 83,00 14,9739 28,0308
174 70,00 11,8668 22,8984 214 83,00 15,0442 28,1624
175 71,00 11,9350 23,0300 215 83,00 15,1145 28,2940
176 72,00 12,0032 23,1616 216 83,00 15,1848 28,4256
177 72,00 12,0714 23,2932 217 84,50 15,2551 28,5572
178 72,00 12,1396 23,4248 218 86,00 15,3254 28,6888
179 72,00 12,2078 23,5564 219 86,00 15,3957 28,8204
180 72,00 12,2760 23,6880 220 86,00 15,4660 28,9520
181 72,00 12,3442 23,8196 221 86,00 15,5363 29,0836
182 72,00 12,4124 23,9512 222 86,00 15,6066 29,2152
183 73,50 12,4806 24,0828 223 87,00 15,6769 29,3468
184 75,00 12,5488 24,2144 224 88,00 15,7472 29,4784
185 75,00 12,6170 24,3460 225 88,00 15,8175 29,6100
186 75,00 12,6852 24,4776 226 88,00 15,8878 29,7416
```

### pc124-cao-2014-06-12-travel-costs p-be2c307eb6d3483f0ed41c93 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
19 15,85 0,9804 2,5004 59 31,50 3,0444 7,7644
20 16,20 1,0320 2,6320 60 31,50 3,3780 7,8960
21 16,60 1,0836 2,7636 61 32,50 3,4343 8,0276
22 17,00 1,1352 2,8952 62 33,50 3,4906 8,1592
23 17,35 1,1868 3,0268 63 33,50 3,5469 8,2908
24 17,70 1,2384 3,1584 64 33,50 3,6032 8,4224
25 18,10 1,2900 3,2900 65 33,50 3,6595 8,5540
26 18,50 1,3416 3,4216 66 33,50 3,7158 8,6856
27 18,85 1,3932 3,5532 67 33,50 3,7721 8,8172
28 19,20 1,4448 3,6848 68 33,50 3,8284 8,9488
29 19,60 1,4964 3,8164 69 34,50 3,8847 9,0804
. 30 20,00 1,5480 3,9480 70 35,50 3,9410 9,2120
31 20,35 1,5996 4,0796 71 35,50 3,9973 9,3436
32 20,70 1,6512 4,2112 72 35,50 4,0536 9,4752
33 21,10 1,7028 4,3428 73 36,25 4,1099 9,6068
34 21,50 1,7544 4,4744 74 37,00 4,1662 9,7384
35 22,25 1,8060 4,6060 75 37,00 4,2225 9,8700
36 23,00 1,8576 4,7376 76 37,00 4,2788 10,0016
37 23,00 1,9092 4,8692 77 38,00 4,3351 10,1332
38 23,00 1,9608 5,0008 78 39,00 4,5474 10,2648
```

### pc124-cao-2014-06-12-travel-costs p-c36141a460258fe6960ebc1a (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
39 23,35 2,0124 5,1324 79 39,00 4,6057 10,3964
40 23,70 2,0640 5,2640 80 39,00 4,6640 10,5280
Afstand dagelijkse mobiliteitsvergoeding Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsing bedrag per dag in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale totale
afstand per Bedrag per afstand per Bedrag per
dag week Passagier Bestuurder dag week Passagier Bestuurder
* niet van toepassing indien de werkelee totale afstand per dag minder dan 10 km bedraagt
* pas d'application si la distance totale réelle par jour est inférieure à 10 km.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dans les frais de déplacement - 8
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
totale réelle Montant par totale réelle, Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
81 40,00 4,7223 10,6596 121 52,00 7,2963 15,9236
```

### pc124-cao-2014-06-12-travel-costs p-cde4f4cd86750c5c4a783438 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
82 41,00 4,7806 10,7912 122 53,00 7,3566 16,0552
83 41,00 4,8389 10,9228 123 53,00 7,4169 16,1868
84 41,00 4,8972 11,0544 124 53,00 7,4772 16,3184
85 41,00 4,9555 11,1860 125 53,00 7,5375 16,4500
86 41,00 5,0138 11,3176 126 53,00 7,5978 16,5816
87 42,00 5,0721 11,4492 127 53,00 7,6581 16,7132
88 43,00 5,1304 11,5808 128 53,00 7,7184 16,8448
89 43,00 5,1887 11,7124 129 54,00 7,7787 16,9764
90 43,00 5,2470 11,8440 130 55,00 8,3720 17,1080
91 43,00 5,3053 11,9756 131 56,00 8,4364 17,2396
92 43,00 5,3636 12,1072 132 57,00 8,5008 17,3712
93 43,50 5,4219 12,2388 133 57,00 8,5652 17,5028
94 44,00 5,4802 12,3704 134 57,00 8,6296 17,6344
95 44,00 5,5385 12,5020 135 57,00 8,6940 17,7660
96 44,00 5,5968 12,6336 136 57,00 8,7584 17,8976
97 44,75 5,6551 12,7652 137 57,00 8,8228 18,0292
98 45,50 5,7134 12,8968 138 57,00 8,8872 18,1608
99 45,50 5,7717 13,0284 139 58,00 8,9516 18,2924
100 45,50 5,8300 13,1600 140 59,00 9,0160 18,4240
101 45,50 5,8883 13,2916 141 59,00 9,0804 18,5556
```

### pc124-cao-2014-06-12-travel-costs p-5964dbcefd8aa2e8183ba3ac (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
272 103,00 19,6656 35,7952 312 107,00 22,5576 41,0592
273 103,00 19,7379 35,9268 313 107,00 22,6299 41,1908
274 103,00 19,8102 36,0584 314 107,00 22,7022 41,3224
275 104,00 19,8825 36,1900 315 107,00 22,7745 41,4540
276 105,00 19,9548 36,3216 316 107,00 22,8468 41,5856
277 105,00 20,0271 36,4532 317 107,00 22,9191 41,7172
278 105,00 20,0994 36,5848 318 107,00 22,9914 41,8488
279 105,00 20,1717 36,7164 319 107,00 23,0637 41,9804
280 105,00 20,2440 36,8480 320 107,00 23,1360 42,1120
Afstand dagelijkse m obiliteitsve rgoed in g Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsing bedra • per dag in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale totale
afstand per Bedrag per afstand per Bedrag per
dag week Passagier Bestuurder dag week Passagier Bestuurder
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dans les frais de déplacement - 11
/./ le> eem eeddeWeeZdErAMEWAraWe...w. efee' 17#
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
```

### pc124-cao-2014-06-12-travel-costs p-29dfb0b5a05f8afdff3cc23d (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
totale réelle Montant par totale réelle Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
321 107,00 23,2083 42,2436 336 107,00 24,2928 44,2176
322 107,00 23,2806 42,3752 337 107,00 24,3651 44,3492
323 107,00 23,3529 42,5068 338 107,00 24,4374 44,4808
324 107,00 23,4252 42,6384 339 107,00 24,5097 44,6124
325 107,00 23,4975 42,7700 340 107,00 24,5820 44,7440
326 107,00 23,5698 42,9016 341 107,00 24,6543 44,8756
327 107,00 23,6421 43,0332 342 107,00 24,7266 45,0072
328 107,00 23,7144 43,1648 343 107,00 24,7989 45,1388
329 107,00 23,7867 43,2964 344 107,00 24,8712 45,2704
330 107,00 23,8590 43,4280 345 107,00 24,9435 45,4020
331 107,00 23,9313 43,5596 346 107,00 25,0158 45,5336
332 107,00 24,0036 43,6912 347 107,00 25,0881 45,6652
333 107,00 24,0759 43,8228 348 107,00 25,1604 45,7968
334 107,00 24,1482 43,9544 349 107,00 25,2327 45,9284
335 107,00 24,2205 44,0860 350 107,00 25,3050 46,0600
```

### pc124-cao-2014-06-12-travel-costs p-07f0db36812b0bcb7993d3c7 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Afstand dagelijkse mobiliteitsvergoeding Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsing bedrag •er dag in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale totale
afstand per Bedrag per afstand per Bedrag per
dag week Passagier Bestuurder dag week Passagier Bestuurder
Tegemoetkoming in de reiskosten - CAO - 12/06/2014- CCT - Intervention dans les frais de déplacement - 12
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Article 12.
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 3. Artikel 3, lid 2, van de voormelde cao van Article 3. L'article 3, alinéa 2, de la CGT précitée du
12 juni 2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, wordt vervangen door de volgende déplacement, est remplacé par la disposition
bepaling: suivante:
"Indien de berekeningswijze niet is vastgelegd op "Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting, wordt het treprise ou en cas de contestation, le nombre de kilo-
aantal te vergoeden kilometers bepaald: mètres à indemniser est alors déterminé:
- Tot 31 januari 2016 met toepassing van de - Jusqu'au 31 janvier 2016, à l'aide du calculateur
routeplanner Mappy beschikbaar op het internet d'itinéraires Mappy, disponible sur internet
(http://www.mappy.be); (http://www.mappy.be);
- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur
routeplanner Google Maps beschikbaar op het d'itinéraires Google Maps, disponible sur internet
internet (https://www.google.be/maps). Bij het (https://www.google.be/maps). Lors de l'usage de
gebruik van deze routeplanner moet rekening ce calculateur d'itinéraires, il y a lieu de tenir
gehouden worden met het reëel afgelegde compte du trajet réellement parcouru."
traject."
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 1
Hoofdstuk 3 - Nieuwe barema's A en B Chapitre 3 - Nouveaux barèmes A et B
```

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la
cao van 12 juni 2014, worden de bedragen van de CCT précitée du 12 juin 2014, les montants du
terugbetaling van de reiskosten aangepast aan de remboursement des frais de déplacement sont
wijziging van de tarieven van de NMBS per 1 februari adaptés à la modification des tarifs de la SNCB au
2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir
2016 zijn als bijlage bij deze cao gevoegd. du 1er février 2016 sont mis en annexe de la présente
CCT.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le
2016. 1er février 2016.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de dénonciation
opzegmodaliteiten als de voormelde cao van 12 juni sont identiques à celles de la CCT précitée du
2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, die zij wijzigt. déplacement, qu'elle modifie.
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -:-Intervention frais de déplacement - 2
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km uotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
1 10,05 39 36,00 3,3930
2 10,05 40 37,80 3,4800
3 10,05 41 37,80 3,5670
4 10,95 42 37,80 3,6540
5 11,85 0,4350 43 39,60 3,7410
6 12,60 0,5220 44 39,60 3,8280
```

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### pc124-cao-2016-02-11-travel-baremas p-d83b6988f87a543f8cd39f1b (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
77 55,80 6,6990 114 71,40 9,9180
78 55,80 6,7860 115 71,40 10,0050
79 55,80 6,8730 116 73,50 10,0920
80 55,80 6,9600 117 73,50 10,1790
81 57,90 7,0470 118 73,50 10,2660
82 57,90 7,1340 119 73,50 10,3530
83 57,90 7,2210 120 73,50 10,4400
84 57,90 7,3080 121 75,60 10,5270
85 57,90 7,3950 122 75,60 10,6140
86 60,30 7,4820 123 75,60 10,7010
87 60,30 7,5690 124 75,60 10,7880
88 60,30 7,6560 125 75,60 10,8750
89 60,30 7,7430 126 78,00 10,9620
90 60,30 7,8300 127 78,00 11,0490
91 62,40 7,9170 128 78,00 11,1360
92 62,40 8,0040 129 78,00 11,2230
```

### pc124-cao-2016-02-11-travel-baremas p-7a562d56b72bce2f58fc1fd2 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
93 62,40 8,0910 130 78,00 11,3100
94 62,40 8,1780 131 80,10 11,3970
95 62,40 8,2650 132 80,10 11,4840
96 64,50 8,3520 133 80,10 11,5710
97 64,50 8,4390 134 80,10 11,6580
98 64,50 8,5260 135 80,10 11,7450
99 64,50 8,6130 136 82,50 11,8320
100 64,50 8,7000 137 82,50 11,9190
101 66,90 8,7870 138 82,50 12,0060
102 66,90 8,8740 139 82,50 12,0930
103 66,90 8,9610 140 82,50 12,1800
104 66,90 9,0480 141 84,60 12,2670
105 66,90 9,1350 142 84,60 12,3540
106 69,00 9,2220 143 84,60 12,4410
107 69,00 9,3090 144 84,60 12,5280
108 69,00 9,3960 145 84,60 12,6150
109 69,00 9,4830 146 87,60 12,7020
110 69,00 9,5700 147 87,60 12,7890
111 71,40 9,6570 148 87,60 12,8760
112 71,40 9,7440 149 87,60 12,9630
```

### pc124-cao-2016-02-11-travel-baremas p-b26359d1e0bee6d0f90fb47f (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
113 71,40 9,8310 150 87,60 13,0500
Afstand Bedrag Dagbedrag Afstand Bedrag Dagbedrag
in km per week in km per week
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatslnq vergoeding
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT - Intervention frais de déplacement - 4
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.02.2016)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km uotidien montant par 'our en km quotidien montant par jour
Distance Distance
Montant par Montant par
totale réelle Passager Chauffeur totale réelle Passager Chauffeur
semaine semaine
par jour par jour
1 5,03 0,0516* 0,1316 41 24,45 2,1156 5,3956
2 10,05 0,1032* 0,2632 42 24,90 2,1672 5,5272
3 10,05 0,1548* 0,3948 43 25,65 2,2188 5,6588
4 10,05 0,2064* 0,5264 44 26,40 2,2704 5,7904
```

### pc124-cao-2016-02-11-travel-baremas p-bc54708bb6529720269343e3 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
249 95,70 17,5047 32,7684 289 108,90 20,8947 38,0324
250 95,70 17,5750 32,9000 290 108,90 20,9670 38,1640
251 95,70 17,6453 33,0316 291 108,90 21,0393 38,2956
252 95,70 17,7156 33,1632 292 108,90 21,1116 38,4272
253 96,75 17,7859 33,2948 293 108,90 21,1839 38,5588
254 97,80 17,8562 33,4264 294 108,90 21,2562 38,6904
255 97,80 17,9265 33,5580 295 108,90 21,3285 38,8220
256 97,80 17,9968 33,6896 296 108,90 21,4008 38,9536
257 97,80 18,0671 33,8212 297 108,90 21,4731 39,0852
258 97,80 18,1374 33,9528 298 108,90 21,5454 39,2168
259 99,00 18,2077 34,0844 299 108,90 21,6177 39,3484
260 100,20 18,7980 34,2160 300 108,90 21,6900 39,4800
261 101,25 18,8703 34,3476 301 108,90 21,7623 39,6116
262 102,30 18,9426 34,4792 302 108,90 21,8346 39,7432
263 102,30 19,0149 34,6108 303 108,90 21,9069 39,8748
264 102,30 19,0872 34,7424 304 108,90 21,9792 40,0064
265 102,30 19,1595 34,8740 305 108,90 22,0515 40,1380
266 102,30 19,2318 35,0056 306 108,90 22,1238 40,2696
267 102,30 19,3041 35,1372 307 108,90 22,1961 40,4012
268 102,30 19,3764 35,2688 308 108,90 22,2684 40,5328
```

### pc124-cao-2016-02-11-travel-baremas p-2a03dae56bd7061af2337cd9 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
269 103,35 19,4487 35,4004 309 108,90 22,3407 40,6644
270 104,40 19,5210 35,5320 310 108,90 22,4130 40,7960
271 104,40 19,5933 35,6636 311 108,90 22,4853 40,9276
272 104,40 19,6656 35,7952 312 108,90 22,5576 41,0592
273 104,40 19,7379 35,9268 313 108,90 22,6299 41,1908
274 104,40 19,8102 36,0584 314 108,90 22,7022 41,3224
275 105,60 19,8825 36,1900 315 108,90 22,7745 41,4540
276 106,80 19,9548 36,3216 316 108,90 22,8468 41,5856
277 106,80 20,0271 36,4532 317 108,90 22,9191 41,7172
278 106,80 20,0994 36,5848 318 108,90 22,9914 41,8488
279 106,80 20,1717 36,7164 319 108,90 23,0637 41,9804
280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120
Afstand dagelijkse Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsin in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale Bedrag per totale Bedrag per
Passagier Bestuurder Passagier Bestuurder
afstand per week afstand per week
dag dag
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT - tnterventien frais de déplacement - 8
```

### pc124-cao-2016-02-11-travel-baremas p-86d305abe093f1e32819176b (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.02.2016)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
Montant par Montant par
totale réelle Passager Chauffeur totale réelle Passager Chauffeur
semaine semaine
par jour par jour
321 108,90 23,2083 42,2436 336 108,90 24,2928 44,2176
322 108,90 23,2806 42,3752 337 108,90 24,3651 44,3492
323 108,90 23,3529 42,5068 338 108,90 24,4374 44,4808
324 108,90 23,4252 42,6384 339 108,90 24,5097 44,6124
325 108,90 23,4975 42,7700 340 108,90 24,5820 44,7440
326 108,90 23,5698 42,9016 341 108,90 24,6543 44,8756
327 108,90 23,6421 43,0332 342 108,90 24,7266 45,0072
328 108,90 23,7144 43,1648 343 108,90 24,7989 45,1388
329 108,90 23,7867 43,2964 344 108,90 24,8712 45,2704
330 108,90 23,8590 43,4280 345 108,90 24,9435 45,4020
```

### pc124-cao-2014-06-12-travel-costs p-0597d7b5821035a50f7fed70 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 3. Het bedrag van de tussenkomsten van de Article 3. Le montant des interventions de
werkgever wordt bepaald op basis van het aantal l'employeur est calculé sur la base du nombre réel
werkelijk afgelegde kilometers. De wijze en de de kilomètres parcourus. Le mode et les modalités
modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance réellement
verplaatsingen met de trein geldt ais werkelijk parcourue sera toujours égale au nombre de
afgelegde afstand steeds het aantal kilometer kilomètres mentionné sur la carte-train ou sur le site
vermeld op de treinkaart of op de website van de web de la SNCB (distance à consulter via le module
NMBS (afstand te raadplegen via de 'module `zoek "Recherche billets & abonnements" sous "Titres de
biljetten en abonnementen' onder 'vervoersbewijzen' transport" sur www.belgianrail.be).
op www.beigianrail
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting wordt het treprise ou en cas de contestation, le nombre de
aantal te vergoeden kilometers bepaald met toepas- kilomètres à indemniser est alors déterminé à l'aide
sing van de routeplanner Mappy beschikbaar op het du calculateur d'itinéraires Mappy, disponible sur
internet (1-Mpeereeve.nuppy.t.)e). internet (http://www ,m_Lapny,tle
```

### pc124-cao-2014-06-12-travel-costs p-c2ddd8d42ba98806af9fdeb3 (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein verplaatsten Pour les ouvriers qui se déplacent en train, le
is het bedrag van de terugbetaling van de reiskosten montant du remboursement des frais de déplace-
opgenomen in barema A. Dit barema bepaalt het ment est repris dans le barème A. Ce barème déter-
wekelijks verschuldigd bedrag per afstand in mine le montant hebdomadaire dû pour la distance
kilometer, zoals vermeld op de treinkaart of op de en kilomètres mentionnée sur la carte-train ou sur le
website van de NMBS. site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du remboursement
bedrag van de terugbetaling van de reiskosten opge- des frais de déplacement est repris dans le barème
nomen in barema B. Dit barema bepaalt het B. Ce barème détermine le montant hebdomadaire
wekelijks verschuldigd bedrag voor de werkelijke dû pour la distance totale réellement parcourue par
totale afstand die per dag wordt afgelegd. jour.
Bij elke wijziging van de tarieven van het spoorweg- A chaque modification des tarifs des chemins de fer,
,
vervoer wordt het bedrag van de terugbetaling van le montant du remboursement des frais de déplace-
de reiskosten vermeld in de barema's A en B aange- ment mentionné dans les barèmes A et B est
past. De nieuwe barema's maken telkens het voor- adapté. Les nouveaux barèmes feront à chaque fois
werp uit van een document dat, na akkoord van de l'objet d'un document qui, après accord des parties
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
ondertekenende partijen van deze overeenkomst, signataires de la présente convention, est déposé au
wordt neergelegd op de griffie van- de administratie greffe de l'administration des relations collectives de
van de collectieve arbeidsbetrekkingen van de travail du Service Public Fédéral Emploi, Travail et
Federale Overheidsdienst Werkgelegenheid, Arbeid Concertation sociale.
en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, auto- transport (train, autobus, véhicule personnel, etc.)
bus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden voor calculée séparément pour le trajet pour lequel
het traject dat de arbeider per trein aflegt (barema A) l'ouvrier utilise le train (barème A) et pour le trajet
en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement —2
```

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle
per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité
de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres
werkelijk afgelegde kilometers. réellement parcourus.
Voor de arbeiders die zich met de trein verplaatsen Pour les ouvriers qui se déplacent en train, le mon-
is het dagbedrag van de mobiliteitsvergoeding gelijk tant journalier de l'indemnité de mobilité est égal à
aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-
kilometers vermeld op de treinkaart of op de website tionné sur la carte-train ou sur le site web de la
van de NMBS. SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant de l'indemnité de
basisbedrag van de mobiliteitsvergoeding vastge- mobilité varie en fonction de la distance totale réelle-
steld in functie van de werkelijke totale afstand die ment parcourue par jour, conformément au tableau
per dag wordt afgelegd, overeenkomstig de hieron- ci-après. Le montant journalier de l'indemnité de mo-
der vermelde tabel. Het per dag verschuldigde be- bilité est obtenu en multipliant le montant de base
drag van de mobiliteitsvergoeding wordt bekomen par le nombre total de kilomètres réellement
door het basisbedrag te vermenigvuldigen met het parcourus.
totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
```

### pc124-cao-2014-06-12-travel-costs p-b1a9757e52a3e8c61431a4ed (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
per dag courue par jour
0 tot 59 km € 0,0516 0 à 59 km € 0,0516
60 tot 77 km € 0,0563 60 à 77 km € 0,0563
78 tot 103 km € 0,0583 78 à 103 km € 0,0583
104 tot 129 km € 0,0603 104 à 129 km € 0,0603
130 tot 155 km € 0,0644 130 à 155 km € 0,0644
156 tot 207 km € 0,0682 156 à 207 km € 0,0682
208 tot 259 km € 0,0703 208 à 259 km € 0,0703
260 km en meer € 0,0723 260 km et plus € 0,0723
De arbeider die personeel naar en van de L'ouvrier qui conduit du personnel jusqu'au et du lieu
werkplaats vervoert, buiten de werkuren met een de travail, en dehors des heures de travail, avec un
voertuig ter beschikking gesteld door de werkgever, véhicule mis à disposition par l'employeur, a droit, eu
'haeft, gelet op de afstanden die moeten worden égard aux distances à parcourir et aux frais particu-
afgelegd en de bijzondere onkosten eigen aan de liers exposés pour compte de l'employeur, à une in-
werkgever, recht ten titel van forfaitaire compensatie demnité corrigée de mobilité à titre de compensation
op een gecorrigeerde mobiliteitsvergoeding. Deze is forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre
gelijk aan € 0,1316 per werkelijk afgelegde kilometer réellement parcouru dès le premier kilomètre. Les
vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-
onkostenvergoedingen die minstens gelijkwaardig lents, restent d'application.
zijn blijven van kracht.
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (cited by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse
twee chauffeurs. 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling vervoert conduit du personnel jusqu'au lieu de travail et/ou
en/of terug met een voertuig van de werkgever, retour avec un véhicule de l'employeur reçoit
ontvangt de mobiliteitsvergoeding chauffeur voor de l'indemnité de mobilité "chauffeur" pour le trajet
volledige rit, dus ook voor het traject dat hij alleen complet, donc également pour le trajet qu'il parcourt
rijdt. seul.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dané les frais de déplacement - 3
De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit
de mobiliteitsvergoeding passagier. l'indemnité "passager".
```

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (context by lk-089925d6-a310-4dcf-a56e-be4af99422ac)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### income-tax-code-art-275-1-historical p-322529676b4eb74e6e68156d (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 2751 treedt in werking op 22.06.2015 (art. 3 en 4, W 10.08.2015 - B.S. 01.09.2015; Numac: 2015014210; inwerkingtreding vastgesteld door art. 1, KB 11.09.2015 - B.S. 21.09.2015)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel.
- de naamloze vennootschap van publiek recht HR Rail.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
Hij zal bij de Wetgevende Kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor:
- de werkgevers die in elke plaats van uitbating gebruik maken van het in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een bedoelde geregistreerd kassasysteem in de horecasector moet voldoen bedoelde geregistreerd kassasysteem, en die deze kassa overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie;
- de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
```

### income-tax-code-art-275-1-historical p-3ac707a5f6d617be686597f4 (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 2751, 7de lid, treedt in werking op 01.01.2014 met uitzondering van de bepalingen met betrekking tot de werken in onroerende staat, het tweede streepje, die in werking treden op 01.04.2014 (art. 52 en 55, 1ste lid, progW 26.12.2013 - B.S. 31.12.2013; Numac: 2013021136​)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Belgacom, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel.
- de naamloze vennootschap van publiek recht HR Rail.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
Hij zal bij de Wetgevende Kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor:
- de werkgevers die in elke plaats van uitbating gebruik maken van het in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een bedoelde geregistreerd kassasysteem in de horecasector moet voldoen bedoelde geregistreerd kassasysteem, en die deze kassa overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie;
- de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
```

### income-tax-code-art-275-1-historical p-b8ee102c06776d411fa6431e (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 2751, tweede lid, treedt in werking op 01.01.2014 of op een latere door de Koning vastgestelde datum doch uiterlijk op 01.04.2014 (art. 70 en 81, KB 11.12.2013 - B.S. 16.12.2013; Numac: 2013014728)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Belgacom, de naamloze vennootschap van publiek recht bpost, (...), de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- de naamloze vennootschap van publiek recht HR Rail.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
Hij zal bij de Wetgevende Kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
```

### flexi-job-act-2015-11-16 p-ac9a0b3175231184ed1dc3ed (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 33. In artikel 154bis van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 8 mei 2014, worden de volgende wijzigingen aangebracht :
1� het derde lid wordt vervangen als volgt :
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comit� voor het hotelbedrijf of onder het paritair comit� voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comit� voor het hotelbedrijf.";
2� het artikel wordt aangevuld met een lid, luidende :
"De belastingvermindering is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, � 1, eerste lid, 30�.".
```

### flexi-job-act-2015-11-16 p-2337c2a18a61a85c873ecdd4 (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 34. In artikel 2751 van hetzelfde Wetboek, laatstelijk gewijzigd bij de programmawet (I) van 26 december 2013, worden de volgende wijzigingen aangebracht :
1� het zevende lid wordt vervangen als volgt :
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comit� voor het hotelbedrijf of onder het paritair comit� voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comit� voor het hotelbedrijf;
2� het artikel wordt aangevuld met een lid, luidende :
"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, � 1, eerste lid, 30�.".
```

### flexi-job-act-2015-11-16 p-fae39a465d79e681666581ea (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 35.[1 Het overloon bepaald bij artikel 29, � 1, van de arbeidswet van 16 maart 1971 is niet van toepassing op de overuren bedoeld in de artikelen 31 en 31/1 voor een totaal van 360 uren die in toepassing van deze of een van deze artikelen worden gepresteerd.]1
----------
(1)<W 2018-01-15/02, art. 50, 007; Inwerkingtreding : 15-02-2018>
```

### flexi-job-act-2015-11-16 p-9b505f99194ade089b60b4e3 (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 36. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere uitvoeringsregels van dit hoofdstuk bepalen, met uitzondering van afdeling 5 en de artikelen 33 en 34.
```

### flexi-job-act-2015-11-16 p-75d33c6d31a21242d58fece5 (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 37. Dit hoofdstuk treedt in werking op de eerste dag van de maand die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
In afwijking van het eerste lid :
1� treden de artikelen 29 en 33 in werking vanaf aanslagjaar 2016;
2� zijn de artikelen 30 en 34 van toepassing op de bezoldigingen die vanaf de eerste dag van de maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad worden betaald of toegekend.
```

### flexi-job-act-2015-11-16 p-7afeb1667363c4f3d4007ba4 (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 38.[1 De regelgeving in dit hoofdstuk valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 2023/2831 van de Europese Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening, Verordening (EU) 1408/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun in de landbouwsector en de eventuele latere wijzigingen van deze verordening, Verordening (EU) 717/2014 van de Europese Commissie van 27 juni 2014 inzake de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun in de visserij- en aquacultuursector en de eventuele latere wijzigingen van deze verordening of Verordening (EU) 2023/2832 van de Europese Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun verleend aan diensten van algemeen economisch belang verrichtende ondernemingen en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling bedoeld in dit hoofdstuk is verbonden aan de voorwaarde dat de onderneming de verbintenis aangaat dat ze het plafond vermeld in de toepasselijke verordeningen bedoeld in het eerste lid en de eventuele latere wijzigingen van deze verordeningen, niet zal overschrijden.]1
----------
(1)<W 2026-06-28/03, art. 10, 019; Inwerkingtreding : 01-07-2026>
HOOFDSTUK 3. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van de programmawet van 10 augustus 2015, betreffende de vleessector
```

### income-tax-code-art-275-1-historical p-e44e00e0ca6473033c9cd213 (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 2751, tweede lid, is van toepassing op de bezoldigingen die vanaf 01.01.2017 zijn betaald of toegekend (art. 4 en 7, 1ste lid, W 28.04.2019 - B.S. 06.05.2019; Numac: 2019041029)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
Hij zal bij de Wetgevende Kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-af92da9983ca5ffd99dea70b (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 2751, 7de en laatste lid, is van toepassing op de bezoldigingen die vanaf de eerste dag van de maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad worden betaald of toegekend (01.12.2015) (art. 34 en 37, W 16.11.2015 - B.S. 26.11.2015; Numac: 2015205102)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel.
- de naamloze vennootschap van publiek recht HR Rail.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
Hij zal bij de Wetgevende Kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### various-fiscal-provisions-act-2024-05-12 p-18ce0a54a1e4769fa28bdb6b (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 65. Artikel 154bis, vierde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
```

### various-fiscal-provisions-act-2024-05-12 p-1a43f4d596ed6eebfcecb89d (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 66. Artikel 2751, achtste lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en vervangen bij de wet van 16 november 2015, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje."
```

### various-fiscal-provisions-act-2024-05-12 p-02ad4c95f890cf73374f1ce0 (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 67. Deze titel treedt in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.
TITEL 5. - WIJZIGINGEN AAN DE VRIJSTELLING VAN DOORSTORTING VAN BEDRIJFSVOORHEFFING VOOR PLOEGENARBEID
```

### various-fiscal-provisions-act-2024-05-12 p-669bc7eac53eb13a42f1e380 (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Art. 68. In artikel 2755 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 21 december 2022, worden de volgende wijzigingen aangebracht:
1� er wordt een paragraaf 1/1 ingevoegd, luidende:
" � 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1�, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die qua inhoud hetzelfde werk doen, en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 pct. van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1� en 2�, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-ef72e969dcd96fb71f971e83 (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
- de betrokken werkgevers en de sociale secretariaten die desgevallend instaan voor de inhouding en doorstorting van de bedrijfsvoorheffing op de lonen die door de beoogde ondernemingen worden betaald of toegekend, ten spoedigste in kennis moeten worden gesteld van de inhoud van dit besluit;
- dit besluit dus dringend moet worden getroffen;
Op voordracht van de minister van Financi�n,
Hebben Wij besloten en besluiten Wij :
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-141e866512378dda94ee4b0f (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e; excerpt; retrieve the complete passage with source.passages)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Op 13 januari 2023 werd in het Belgisch Staatsblad de wet van 26 december 2022 tot wijziging van de wet van 15 mei 2014 houdende uitvoering van het pact voor competitiviteit, werkgelegenheid en relance, betreffende de tweede verlenging van de toepassingsperiode van de steunzones en tot invoering van een vrijstelling van doorstorting van bedrijfsvoorheffing voor werkgevers die getroffen worden door een natuurramp bekendgemaakt.
Deze wet voegde in het Wetboek van de inkomstenbelastingen 1992 (WIB 92) een nieuw artikel 2759/1 in, waarmee voor werkgevers die getroffen werden door een natuurramp een nieuwe mogelijkheid wordt voorzien om te kunnen worden vrijgesteld van het doorstorten van de bedrijfsvoorheffing die werd ingehouden op de bezoldigingen die aan bepaalde werknemers worden betaald of toegekend.
Op 29 mei 2024 werd in het Belgisch Staatsblad de wet van 12 mei 2024 houdende diverse fiscale bepalingen bekendgemaakt.
Deze wet voegde aan artikel 2755 WIB 92 de nieuwe paragrafen 1/1 en 3/1 toe waarmee aan werkgevers die ploegenarbeid verrichten een tijdelijk alternatief wordt geboden voor het geval waarbij zij ten gevolge van het arrest 21/2024 van het Grondwettelijk Hof niet meer van de reguliere vrijstelling van doorstorting van bedrijfsvoorheffing voor (volcontinue) ploegenarbeid gebruik kunnen maken.
Diezelfde wet van 12 mei 2024 wijzigde ook artikel 2751 WIB 92 met het oog op de verhoging van het plafond van het aantal uren overwerk waarvoor de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk kan worden gevraagd, naar 180 uren voor de werkgevers die werken in onroerende staat verrichten (op voorwaarde dat deze werkgevers gebruik maken van een elektronisch aanwezigheidsregistratiesysteem) en naar 280 uren voor de werkgevers die hoofdzakelijk wegenwerken of spoorwegwerken uitvoeren (eveneens op voorwaarde dat deze werkgevers gebruik maken van een elektronisch aanwezigheidsregistratiesysteem en enkel voor de werken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken).
Dit ontwerp van koninklijk besluit dat aan U wordt voorgelegd, beoogt dan ook het koninklijk besluit tot uitvoering van het Wetboek van de Inkomstenbelastingen 1992 (KB/WIB 92) aan de voormelde wijzigingen van het WIB 92 aan te passen.
Teneinde de naleving van de bij wet vastgelegde voorwaarden voor de toepassing van het verhoogde plafond van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk goed te kunnen opvolgen, wijzigt dit ontwerp bijlage IIIbis van het KB/WIB 92 waarbinnen het opschrift van de codes 44, 45, 51, 52, 55, 58 en 59 wordt aangepast en twee nieuwe codes 82 en 83 worden toegevoegd.
De codes 51 en 52 kunnen enkel worden gebruikt door de in artikel 2751, achtste lid, eerste streepje, WIB 92, bedoelde werkgevers die werken in onroerende staat verrichten (op voorwaarde dat deze werkgevers gebruik maken van een elektronisch aanwezigheidsregistratiesysteem), wanneer zij een wettelijke overwerktoeslag van 20 pct. (code 52) dan wel van 50 of 100 pct. (code 51) toepassen.
De nieuwe codes 82 en 83 kunnen enkel worden gebruikt door de in artikel 2751, achtste lid, tweede streepje WIB 92, bedoelde werkgevers die hoofdzakelijk wegenwerken of spoorwegwerken uitvoeren wanneer zij een overwerktoeslag van 20 pct. (code '82') dan wel van 50 of 100 pct. (code '83') toepassen.
De wet voorziet evenwel dat het verhoogde plafond van 280 uur enkel toepasbaar is indien alle in een bepaald jaar door een bepaalde werknemer gepresteerde fiscaal voordelige overuren waarvoor de vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, betrekking hebben op de uitvoering van wegen- of spoorwegwerken, waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken en die gepresteerd zijn vanaf 1 juni 2024.
Dit heeft bijvoorbeeld voor het jaar 2024 tot gevolg dat een volledige benutting van het plafond van 280 uren enkel mogelijk is indien een werknemer vanaf 1 juni 2024 ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegen- of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, en er voor diezelfde werknemer in dat jaar geen andere vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk werd gevraagd.
Concreet houdt dit dus in dat de toepassing van het verhoogde plafond van 280 overuren voor het overwerk dat door een specifieke werknemer wordt gepresteerd binnen een bepaald jaar en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, enkel mogelijk is indien de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wordt gevraagd via het gebruik van de codes '82' of '83'.
Deze regeling wijkt dus af van de wijze waarop de andere afwijkende regimes in de tweede aangifte van de bedrijfsvoorheffing moeten worden verwerkt. Werkgevers die werken in onroerende staat verrichten of werkgevers die ressorteren onder het paritair comit� voor het hotelbedrijf, dienen immers wel de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 overuren die door een specifieke werknemer wordt gepresteerd binnen een bepaald jaar, te vragen door middel van de generieke co
[... 958 characters after]
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-4025ec83925091df3ef7cc7e (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Ofwel vraagt hij voor deze werknemer de toepassing van deze maatregel voor in totaal 180 uren door:
- in de maanden waarin de eerste 130 overuren (zijnde de eerste 130 overuren gepresteerd in het magazijn v��r 1 juni) zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code '44' of '45';
- in de maanden waarin de eerstvolgende 50 overuren in het magazijn zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code '51' of '52' (ingeval de werkgever werken in onroerende staat verricht en een elektronisch aanwezigheidsregistratiesysteem gebruikt) of als code '58' of '59' (in de andere gevallen).
Ofwel vraagt hij voor deze werknemer de toepassing van deze maatregel voor in totaal 100 uren door in de maanden waarin de 100 overuren in het kader van wegenwerken zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met de nieuwe code '82' of '83'.
De eerste optie is in dit geval het meest voordelige voor de werkgever.
Vervolgens beoogt dit ontwerp de tijdelijke alternatieve regeling voor ploegenarbeid (de ploegenarbeid-bis-regeling) te integreren in de bepalingen van het KB/WIB 92. Hierbij worden de keuzes die de wetgever initieel maakte bij de totstandkoming van deze regeling ook in het KB/WIB 92 ge�ntegreerd.
Concreet heeft dit tot gevolg dat er geen afzonderlijke codes worden voorzien die de werkgever op de tweede aangifte in de bedrijfsvoorheffing moet vermelden. De werkgever die gebruik wil maken van de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid of volcontinu ploegenarbeid, vermeldt dus dezelfde code als de werkgever die gebruik wil maken van de ploegenarbeid-bis- of volcontinue ploegenarbeid-bis-regeling.
Vervolgens hebben de wijzigingen aan artikel 952 KB/WIB 92 tot doel te impliceren dat een werkgever die gebruik wil maken van de ploegenarbeid-bis-regeling per maand ��n correctiefactor moet berekenen die geldt voor de gehele onderneming.
Aangezien de wetgever duidelijk tot doel had om het voordeel van de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid verhoudingsgewijs te verminderen in de mate van de afwijking op de omvang van het werk van de elkaar opeenvolgende ploegen, wordt dit principe in de bepalingen van artikel 952 KB/WIB 92 doorgetrokken.
De vigerende bepalingen in artikel 952, � 3, enig lid, c), 7� en 7� /2, KB/WIB 92, verduidelijken dat het voordeel van de vrijstelling van doorstorting van bedrijfsvoorheffing wordt beperkt tot het laagste van de volgende twee bedragen, gevormd door enerzijds 22,8 pct. of 25 pct. van de in die bepalingen bedoelde bezoldigingen en anderzijds het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing. Veronderstel bijvoorbeeld dat in het geval van toepassing de ploegenarbeid-bis-regeling er bijvoorbeeld een correctiefactor van 5 pct. moet worden toegepast. Dan moet vervolgens zowel het bedrag dat wordt gevormd door 22,8 pct. van de belastbare bezoldigingen (bv. 100) als de op die bezoldigingen ingehouden bedrijfsvoorheffing (bv 80), worden verminderd met die 5 pct., om te komen tot het bedrag dat vervolgens via de tweede aangifte mag worden vrijgesteld (in dit geval 76).
De wijze waarop deze correctiefactor moet worden berekend, werd al eerder aan de hand van een voorbeeld verduidelijkt in de verantwoording bij amendementen 41-44 op het wetsontwerp diverse fiscale bepalingen (Parl. Doc. 55-3865/006). Verder bouwend op dit voorbeeld worden hieronder twee bijkomende voorbeelden opgenomen. Deze voorbeelden hebben enkel tot doel om de berekening van de correctiefactor te verduidelijken, en maken dus abstractie van de vaststelling of de bezoldigingen al dan niet in aanmerking komen (omdat al dan niet aan de 1/3de norm is voldaan) en eveneens van de berekening van het bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing dat in de tweede aangifte mag worden gevraagd.
Mijn administratie zal daarnaast in een circulaire of in een FAQ aan de hand van andere voorbeelden verduidelijken op welke wijze deze correctiefactor in bepaalde specifieke gevallen berekend moet worden.
Voorbeeld 1: Onderneming met meerdere afdelingen
Veronderstel een onderneming met twee afdelingen A en B, waarbij in elk van de twee afdelingen ploegenarbeid wordt verricht zoals omschreven in artikel 2755, � 1/1, WIB 92, en waarbij de omvang van het werk asymmetrisch is verdeeld over de twee opeenvolgende ploegen. De onderneming kiest ervoor om de omvang van het werk verricht door een ploeg te meten door het aantal werknemers van de ploeg (uitgedrukt in voltijdse equivalenten) te tellen.
Veronderstel dat de correctiefactor moet worden berekend voor een maand die 4 volledige weken telt, met in de afdelingen A en B de volgende vastgestelde verschillen in omvang van het werk en totale omvangen van het werk.
Afdeling A - Departement A Afdeling B/Departement B Gehele onderneming/{BR}L'ensemble de l'entreprise
Week/Semaine Verschil/Diff�rence Totaal/Totale Verschil/Diff�rence Totaal/Totale Verschil/Diff�rence Totaal/Totale
1 51 455 49 255 100 710
2 48 456 58 252 106 708
3 50 460 58 252 108 712
```

### fin-overtime-immovable-works-page p-b36aaa47aea0a5d474855dda (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Overwerk - werken in onroerende staat
Het relanceplan 2013 van de Regering voorziet verschillende maatregelen ten voordele van de werkgevers die werken in onroerende staat uitvoeren.
Zo ook onder meer een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk waarbij de bestaande maatregel die geldt voor de eerste 130 overuren, voor de werkgevers die werken in onroerende staat uitvoeren vanaf 1 april 2014 wordt uitgebreid tot 180 overuren.
```

### fin-overtime-immovable-works-page p-9bc4512cc320f1ecef0b991e (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
Gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing – werkgevers die werken in onroerende staat uitvoeren
```

### circular-2026-c-40-overtime-road-rail-works p-5f0ad1f52094601c3f81fb45 (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
3. Op voorwaarde dat
4. Bezoldigingen betaald of toegekend in 2024
5. Onderaannemers
6. Uitzendarbeid
7. Aangifte in de bedrijfsvoorheffing
III. Inwerkingtreding
IV. W 12.05.2024 – gecoördineerde versie van het WIB 92
V. KB 20.12.2024 – gecoördineerde versie van het KB/WIB 92
VI. Regelgeving
```

### circular-2026-c-40-overtime-road-rail-works p-aa00c3b5da4207dc76905d84 (cited by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
I. Inleiding
OPGELET: Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd en houdt geen rekening met de wijzigingen aangebracht aan de artikelen 154bis en 2751, WIB 92 na de programmawet van 18.07.2025 (BS 29.07.2025 – Numac: 2025005578) noch met de wijzigingen aangebracht aan bijlage III, KB/WIB 92 na het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
1. Om tegemoet te komen aan de vraag van de sociale partners in het Paritair comité voor het bouwbedrijf besliste de regering in 2021 om:
- het aantal fiscaal voordelige overuren in de bouwsector te verhogen naar 220 uren en
- het aantal fiscaal voordelige overuren te verhogen naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken (met uitsluiting van het aanleggen van ondergrondse leidingen en kabels) of spoorwegwerken verrichten en aan wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken voor die werkgevers (1).
(1) Art. 154bis, vierde lid van het Wetboek van de inkomstenbelastingen 1992 (WIB 92) en art. 2751, achtste lid, WIB 92 zoals gewijzigd door respectievelijk art. 29 en 30 van de programmawet van 27.12.2021 (BS 31.12.2021 – Numac: 2021043625) (hierna PW 27.12.2021).
2. Die maatregelen konden pas in werking treden nadat de Europese Commissie haar goedkeuring had gegeven (2).
(2) Art. 31, PW 27.12.2021 bepaalde dan ook: 'De inwerkingtreding van deze afdeling wordt door de Koning bepaald op de eerste dag van de tweede maand die volgt op de voorafgaande goedkeuring door de Europese Commissie en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.'.
Verhoging fiscaal voordelige overuren in de bouwsector naar 220 overuren
3. Volgens de Europese Commissie valt de gewenste verhoging van het aantal fiscaal voordelige overuren in de bouwsector naar 220 uren niet in overeenstemming te brengen met de Europese staatssteunregels.
4. Logischerwijs besliste de regering dan ook om deze verhoging geen uitwerking te laten hebben (3).
(3) Art. 64 van de wet van 12.05.2024 houdende diverse fiscale bepalingen (BS 29.05.2024 - Numac: 2024004641) (hierna W 12.05.2024) heeft de art. 29 tot en met 31, PW 27.12.2021 dan ook ingetrokken.
5. De bestaande sectorspecifieke verhoging voor de bouwsector van het aantal fiscaal voordelige overuren van 130 naar 180 uren (4) blijft wel behouden (5).
(4) Zoals die destijds werd ingevoerd door art. 33, 1° en 34, 1° van de wet van 16.11.2015 houdende diverse bepalingen inzake sociale zaken (BS 26.11.2015 – Numac: 2015205102).
(5) Art. 154bis, vierde lid, eerste streepje, WIB 92 en art. 2751, achtste lid, eerste streepje, WIB 92 zoals vervangen door de art. 65 en 66, W 12.05.2024.
Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
6. Wat de verhoging betreft van de fiscaal voordelige overuren naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten, oordeelde de Europese Commissie dat deze maatregel in principe wel in overeenstemming te brengen valt met de Europese staatssteunregels voor zover kruissubsidiëring met, of indirecte subsidiëring van andere economische activiteiten wordt vermeden.
7. Om tegemoet te komen aan deze bezorgdheid van de Europese Commissie werden art. 154bis, vierde lid, tweede streepje, WIB 92 en art. 2751, achtste lid, tweede streepje, WIB 92 aangepast (6).
(6) Art 65 en 66, W 12.05.2024.
8. Die maatregel wordt hierna besproken.
```

### circular-2026-c-40-overtime-road-rail-works p-c2a7d7af22e58996220b598b (context by lk-40107040-0c11-4314-b1f3-ba9aea971a5e)

```text
II. Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
```

### royal-decree-2007-12-27-gazette p-61861b5da819039e74010f41 (context by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
§ 3. Lorsque le montant versé est entièrement ou partiellement affecté § 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend
conformément au susdit article 406, §§ 1er et 2, le receveur en avise le overeenkomstig het voornoemde artikel 406, §§ 1 en 2, geeft de
demandeur dans le délai visé au § 2 en mentionnant toutes les données ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de
relatives aux dettes apurées. » . aanvrager met vermelding van alle gegevens omtrent de aangezuiverde
schulden. » .
Section 2. — Sécurité sociale Afdeling 2. — Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-12b6669db38da66f7694134d (cited by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
Art. 23. Les sommes retenues conformément à l’article 30bis, § 4, de Art. 23. De overeenkomstig artikel 30bis, § 4, van de in artikel 1
la loi du 27 juin 1969 précitée à l’article 1er, doivent être versées, en vermelde wet van 27 juni 1969 ingehouden sommen moeten, gelijktij-
même temps que le paiement fait à l’entrepreneur ou au sous-traitant, dig met de betaling gedaan aan de aannemer of de onderaannemer, op
à un compte courant postal spécial de l’Office national de sécurité een bijzondere postrekening van de Rijksdienst voor Sociale Zekerheid
sociale. Le bulletin de versement ou de virement doit mentionner, outre gestort worden. Op het stortings- of overschrijvingsformulier moeten,
le nom, le numéro d’entreprise et le cas échéant l’adresse de l’entrepre- naast de naam, het ondernemingsnummer en in voorkomend geval het
neur ou du sous-traitant, les mots ″Art. 30bis″, et la date, le numéro et adres van de aannemer of onderaannemer ook de woorden ″Art. 30bis″,
le montant, non compris la taxe sur la valeur ajoutée, de la facture à alsmede de datum, het nummer en het bedrag, exclusief belasting over
laquelle se rapporte le versement. de toegevoegde waarde, van de factuur worden vermeld waarop de
storting betrekking heeft.
L’attestation visée à l’article 30bis, § 4, alinéa 6, est valable pendant les Het in artikel 30bis, § 4, zesde lid, bedoelde attest is geldig gedurende
20 jours qui suivent sa délivrance par l’Office national de Sécurité twintig dagen volgend op de uitreiking ervan door de Rijksdienst voor
sociale. Sociale Zekerheid.
Simultanément au versement visé à l’alinéa premier, le commettant, Gelijktijdig met de in het eerste lid bedoelde storting bezorgt de
l’entrepreneur ou le sous-traitant fait parvenir, par lettre séparée, les opdrachtgever, de aannemer of de onderaannemer bij afzonderlijke
renseignements nécessaires à l’Office national au moyen d’un formu- brief aan de Rijksdienst de nodige inlichtingen door middel van een
laire, dûment signé et complété, qui est mis à sa disposition par l’Office door die dienst ter beschikking gesteld formulier dat hij naar behoren
national. Sans préjudice des autres renseignements qui peuvent être invult en ondertekent. Onverminderd de andere inlichtingen welke
demandés par l’Office national, il mentionne sur le formulaire le door de Rijksdienst kunnen worden gevraagd, vermeldt hij op het
numéro d’identification du travail, octroyé conformément à l’article 30 formulier het, overeenkomstig artikel 30 van dit besluit, toegekende
```

### royal-decree-2007-12-27-gazette p-1b47df2dcaa3b614d76a4cdb (cited by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
du présent arrêté, le montant versé ainsi que l’entrepreneur ou le identificatienummer van het werk, het gestorte bedrag evenals welke
sous-traitant et le stade du travail auxquels se rapporte le montant. Il aannemer of onderaannemer en welk stadium van het werk dit bedrag
joint à ce formulaire une copie de la facture dont le paiement fait l’objet betreft. Bij dit formulier voegt hij een kopie van de factuur waarvan de
de la retenue. betaling het voorwerp van de inhouding uitmaakt.
Lorsque le versement est effectué par un établissement de crédit ou Wanneer de storting wordt gedaan door een kredietinstelling of een
un autre tiers, il y a lieu, en outre, de faire état du nom et de l’adresse andere derde moet bovendien melding worden gemaakt van de naam
de la personne tenue au versement et le cas échéant du numéro en het adres van de persoon die gehouden is de storting te doen en in
d’entreprise de l’entreprise de cette personne. voorkomend geval het ondernemingsnummer van diens onderneming.
L’Office national peut, le cas échéant, demander des renseignements De Rijksdienst kan desgevallend bijkomende inlichtingen of de
supplémentaires ou la production de documents dont il apparaît que voorlegging van documenten vragen waaruit moet blijken dat het
les dispositions de l’article 30bis, § 4, précité, ont été appliquées bepaalde in voormeld artikel 30bis, § 4, correct werd toegepast.
correctement.
```

### royal-decree-2007-12-27-gazette p-8ab6dde8bc0e861022327044 (context by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
Art. 24. L’Office national de sécurité sociale impute le montant de la Art. 24. De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan
retenue versée visée à l’article 30bis, § 4, précité sur base des van de gestorte inhouding, bedoeld in voormeld artikel 30bis, § 4, op
renseignements fournis conformément à l’article 23 par le commettant, basis van de inlichtingen verstrekt door de opdrachtgever, aannemer of
l’entrepreneur ou le sous-traitant. Cette imputation se fait sur les dettes onderaannemer overeenkomstig artikel 23. Die aanrekening geschiedt
jusqu’au trimestre inclus qui précède celui pendant lequel les montants op de schulden tot en met het kwartaal dat voorafgaat aan dat waarin
ont été versés. de bedragen worden gestort.
L’imputation visée à l’alinéa 1er est effectuée et communiquée à De aanrekening bedoeld bij het eerste lid wordt, binnen de tien
l’entrepreneur ou au sous-traitant intéressé dans les dix jours ouvrables werkdagen volgend op de ontvangst door de Rijksdienst van het
suivant la réception par l’Office national, du formulaire visé à behoorlijk ingevuld formulier bedoeld bij artikel 23, derde lid, uitge-
l’article 23, alinéa 3, dûment complété. voerd en aan de betrokken aannemer of onderaannemer medegedeeld.
L’imputation à tout entrepreneur ou sous-traitant est comptabilisée à De aanrekening aan iedere aannemer of onderaannemer wordt
la date à laquelle le compte courant postal de l’Office national est geboekt op de datum waarop de postrekening van de Rijksdienst
crédité. gecrediteerd is.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
Art. 23.De overeenkomstig [1 de artikelen 30bis, § 4, en 30ter, § 4,]1 van de in artikel 1 vermelde wet van 27 juni
1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,
op [2 de Staatsrekening ]2van de Rijksdienst voor Sociale Zekerheid gestort worden. Op het stortings- of
overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres
van de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de
datum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden
vermeld waarop de storting betrekking heeft.
Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig
dagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid.
[1 In voorkomend geval bezorgt de opdrachtgever, de aannemer of de onderaannemer, gelijktijdig met de in het
Pagina 5 van 9 Copyright Belgisch S taatsblad 18-02-2026
eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en
dit onverminderd de inlichtingen waarover de Rijksdienst moet kunnen beschikken om de betalingen van
inhoudingen toe te wijzen.]1
Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding
worden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen en in
voorkomend geval het ondernemingsnummer van diens onderneming.
De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit
moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast.
----------
```

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (cited by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-a54ee50b6b3feac572865b74 (context by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
Art. 24.De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding, bedoeld in[1 de
voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 op basis van de inlichtingen verstrekt door de opdrachtgever,
aannemer of onderaannemer overeenkomstig artikel 23. Die aanrekening geschiedt op de schulden tot en met
het kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort.
De aanrekening bedoeld bij het eerste lid wordt, binnen de tien werkdagen volgend op de ontvangst door de
Rijksdienst [1 van de inlichtingen bedoeld bij artikel 23, derde lid]1, uitgevoerd en aan de betrokken aannemer of
onderaannemer medegedeeld.
De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de
Staatsrekening]2 van de Rijksdienst gecrediteerd is.
----------
(1)<KB 2013-07-17/22, art. 5, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-49633d77-569c-4937-a61a-472a4634161d)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-49633d77-569c-4937-a61a-472a4634161d, lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-49633d77-569c-4937-a61a-472a4634161d, lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-49633d77-569c-4937-a61a-472a4634161d, lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 7. In hoofdstuk V, afdeling 4, van dezelfde wet, ingevoegd bij artikel 6, wordt een artikel 31bis ingevoegd, luidende :
" Art. 31bis. � 1. Deze afdeling is van toepassing op :
1� de werkgevers bedoeld in artikel 2, � 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2� de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1, tweede lid, die opdrachten uitvoeren voor de in 1� bedoelde werkgevers;
3� de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4� de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, � 1, 8� ;
5� de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, � 1, 9� ;
6� de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, � 1, 10� ;
7� de co�rdinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 12� ;
8� de co�rdinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 13�.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
� 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, � 1, 1�, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.".
```

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 8. In dezelfde afdeling 4, wordt een artikel 31ter ingevoegd, luidende :
"Art. 31ter. � 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, � 1, eerste lid, geregistreerd :
1� door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2� door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1� en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1�, omvat :
1� een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
� 2. Het registratiesysteem bedoeld in � 1, eerste lid, 1�, en de registratiewijze, bedoeld in � 1, eerste lid, 2�, geeft de volgende gegevens weer :
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3� de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;
6� het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de verantwoordelijke voor de verwerking van de gegevens als bedoeld in artikel 1, � 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1� de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2� de artikelen 6 tot 14 treden in werking op 1 april 2014;
3� de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet ge�voceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### threshold-royal-decree-2016-02-15 p-1eb093d684096a70339ea3a0 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Tekst
```

### threshold-royal-decree-2016-02-15 p-b867fd6f1e76d482cb9acb7a (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Artikel 1. In artikel 31bis, � 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, wordt het bedrag "800.000" vervangen door het bedrag "500.000".
```

### threshold-royal-decree-2016-02-15 p-08a77652cd60e6a4886c35ed (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 2. Dit besluit treedt in werking op 1 maart 2016.
```

### threshold-royal-decree-2016-02-15 p-d55820fbbd57755003e857b6 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 3. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5� en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 31bis.[1 � 1. Deze afdeling is van toepassing op :
1� de werkgevers bedoeld in artikel 2, � 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2� de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1, tweede lid, die opdrachten uitvoeren voor de in 1� bedoelde werkgevers;
3� de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4� de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, � 1, 8� ;
5� de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, � 1, 9� ;
6� de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, � 1, 10� ;
7� de co�rdinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 12� ;
8� de co�rdinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, � 1, 13�.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
� 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, � 1, 1�, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 31ter.[1 � 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, � 1, eerste lid, geregistreerd :
1� door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2� door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1� en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1�, omvat :
1� een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
� 2. Het registratiesysteem bedoeld in � 1, eerste lid, 1�, en de registratiewijze, bedoeld in � 1, eerste lid, 2�, geeft de volgende gegevens weer :
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3� de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6� [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7� het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### pc124-cao-2014-06-12-working-time-organisation p-6e5f04348efbb0f794ad0884 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
artikel 26bis, § ibis en § 2bis, van de l'article 26bis § 1erbis et § 2bis de la loi du 16
arbeidswet van 16 maart 1971. mars 1971 sur travail.
Hoofdstuk 3- Uitvoering van artikel 26bis Chapitre 3- Mise en oeuvre de l'article
van de arbeidswet van 16 maart 1971 26bis de la loi du 16 mars 1971 sur le
travail
```

### pc124-cao-2014-06-12-working-time-organisation p-a0bcdb909fd2de118d0e473e (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 4. De procedure van de toetredingsakte of Article 4. La procédure des actes ou des CCT
van de toetredingsovereenkomsten die door d'adhésion déterminée par les articles 7 et suivants
artikelen 7 en volgende van deze CAO wordt de cette CCT doit être suivie pour porter la limite
bepaald, moet nageleefd worden om de interne interne de 91 heures à 143 heures maximum par
grens in toepassing van artikel 26bis, §1 bis van de année en exécution de l'article 26bis, §1"bis de la
arbeidswet van 16 maart 1971 van 91 uur tot 143 loi du 16 mars 1971 sur le travail.
uur maximum per jaar te verhogen.
```

### pc124-cao-2014-06-12-working-time-organisation p-7d5aaa3f1ac2f5173032ec19 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 5. §1. Zijn de overuren gebaseerd op artikel Article 5. §ler. Lorsque les heures supplémen-
25 (buitengewone vermeerdering van werk) of taires sont fondées sur l'article 25 (surcroît
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
artikel 26, § 1, 3° (arbeid die door een onvoorziene extraordinaire de travail) ou sur l'article 26, § 1', 3°
noodzakelijkheid wordt vereist) van de arbeidswet (travaux commandés par une nécessité imprévue)
van 16 maart 1971, dan moet de procedure van de de la loi du 16 mars 1971 sur le travail, la
toetredingsakte of van de toetredingsovereen- procédure des actes ou des OCT d'adhésion
komsten die door de artikelen 7 en volgende van déterminée par les articles 7 et suivants de cette
deze cao wordt bepaald nageleefd worden om de OCT doit être suivie pour porter de 91 heures à
interne grens en/of het aantal uren waarvoor de 143 heures maximum par année la limite interne
arbeider kan kiezen om niet te recupereren bij et/ou le nombre d'heures pour lesquelles l'ouvrier
toepassing van artikel 26bis, §2bis, van dezelfde peut choisir de ne pas récupérer en application de
wet van 91 uur tot 143 uur maximum per jaar te l'article 26bis, §2bis, de la même loi.»
verhogen.'
```

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de
(143 uur in geval van toetreding) per jaar waarvoor 91 heures (143 heures en cas d'adhésion) par
de arbeider kan kiezen om af te zien van année que l'ouvrier peut choisir de ne pas
inhaalrust, de uren gebaseerd op artikel 7 van het récupérer, les heures fondées sur l'article 7 de
KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre
arbeider, naast de toepassing van deze l'application de ce régime de travail, dépasse
arbeidsregeling, ook overschrijdingen kent van de également les limites normales du temps de travail
normale arbeidsduurgrenzen in toepassing van de en application des articles 25 et/ou 26, §1 er, 3° de
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van la loi du 16 mars 1971 sur le travail, le nombre
16 maart 1971, bedraagt het aantal uren waarvoor d'heures que l'ouvrier peut choisir de ne pas
de arbeider kan kiezen om af te zien van inhaalrust récupérer est égal à 180 heures maximum par
maximaal 180 uur per jaar. année.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -2
mgeeveugagragreed, eV/ ,e.weeige2.r., /7.e/ .."/ „fgraffleSeffly/zize,y ././. y4
t
Het blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la récupéra-
niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures
De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence
```

### pc124-cao-2014-06-12-working-time-organisation p-c71a18cc05c3e7fcdd88258d (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
3 De geldigheidsduur van de toetredingsakte moet worden aangegeven door het juiste vakje zwart te maken.
geeef .
COMMISSION PARITAIRE DE LA CONSTRUCTION
Acte d'adhésion du 1 de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1: Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
n°.
Code postal: Commune:
Téléphone"
Identité de l'employeur 2'
Fonction:
Numéro d'immatriculation à l'O.N.S.S •
```

### pc124-cao-2014-06-12-working-time-organisation p-1182da4cc16037ac6cd8124c (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion)"
2. Mise en œuvre de l'article 26bis, §1erbis de la loi du 16 mars 1971 sur le travail
(augmentation de la limite interne)
En exécution de l'article 26bis, §ebis de la loi du 16 mars 1971 sur le travail, la limite
interne est portée de 91 heures à 143 heures maximum sur base annuelle.
3. Mise en oeuvre de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail
(augmentation du quota d'heures supplémentaires)
En exécution de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail, la limite
interne de 91 heures est portée à 143 heures pour autant que les heures
supplémentaires soient fondées sur l'article 25 (surcroît extraordinaire de travail) ou
sur l'article 26, § er, 3° (travaux commandés par une nécessité imprévue) de la loi du
16 mars 1971 sur le travail.
Le nombre d'heures supplémentaires fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1 eI, 3° (travaux commandés par une nécessité
imprévue) de la loi du 16 mars 1971 sur le travail que l'ouvrier peut choisir de ne pas
1 Date de la signature de l'acte d'adhésion dans l'entreprise.
2 Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
zeeeze/ ....... ........
```

### pc124-cao-2014-06-12-working-time-organisation p-9df649aa6ff5733ce7b86891 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
... 1 I/ /7 //I" /.. /L I/// wee.
récupérer en application de l'article 26bis, § 2bis, de la même loi est porté à 143
heures maximum par année.
4. Durée de validité de l'acte d'adhésion3
Cet acte d'adhésion est valable
D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un
nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis
de la loi du 16 mars 1971 dans l'entreprise.
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction. Il entre en vigueur le
5. Déclarations de l'employeur
Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la
procédure de consultation des ouvriers de l'entreprise a été appliquée conformément
```

### pc124-cao-2014-06-12-working-time-organisation p-b05771bdf817d336a54d6a31 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
§ 3. De cao van 29 september 2005 tot uitvoering § 3. La CCT du 29 septembre 2005 portant
van artikel 26bis van de arbeidswet van 16 maart exécution de l'article 26bis de la loi du 16 mars
1971 (geregistreerd onder het nr. 77062/C0/124) 1971 sur le travail (enregistrée sous le n°
wordt opgeheven op de datum waarop deze cao 77062/C0/124) est abrogée à la date d'entrée en
van kracht wordt. vigueur de cette CCT.
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —6
erefeffe ,e-er/eArozeeeroremiemseeezoemfozeefre>.w?y ,eeeeerewm
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsakte van 1 van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud
(origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter
goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, ter
attentie van:
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. identificatie van de werkqever
Naam en voornaam of handelsnaam•
Woonplaats of maatschappelijke zetel: Straat
```

### pc124-cao-2014-06-12-working-time-organisation p-ee793ac7622b9a3c29ff5127 (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
nr •
Postcode• Gemeente:
Telefoon-
ldentiteit van de werkgever2.
Functie:
lnschrijvingsnummer bij de R.S.Z •
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni
van het jaar voorafgaand aan het jaar van
toetreding).
2. Tenuitvoerleqqinq van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerleqqinq van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2014-06-12-working-time-organisation p-12060ed289e63dd6dec66a61 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
§1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
1 Datum van ondertekening van de toetredingsakte in de onderneming.
2 of van zijn gedelegeerde. De hier opgegeven identiteit moet dezelfde zijn ais die van de ondertekenaar
onderaan het formulier.
dv/. /..(///,05 efflra ..anegffleraffle::,:kee:MAW .e..e/Me F;y" ////, /edx«,="ee:::ffl
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
4. Geldiqheidsduur van de toetredin sakte3
Deze toetredingsakte is geldig
• voor onbepaalde duur. De aide kan worden opgezegd per aangetekend
schrijven dat ten laatste 6 maanden vex5r het einde van elke referentieperiode
van één jaar, zoals bepaald door artikel 6 van de cao van 12 juni 2014, naar
de werkgever wordt verzonden.
D voor een bepaalde duur van 2 iaar. De akte wordt stilzwijgend verlengd,
behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vôôr
het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6
```

### pc124-cao-2014-06-12-working-time-organisation p-1785273552bee725f92dd5f9 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 2. Deze overeenkomst is van toepassing op de werkgever en de arbeiders
van de onderneming bedoeld in artikel 1.
```

### pc124-cao-2014-06-12-working-time-organisation p-2688698f0d5fae4f0416e78b (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 3. Deze overeenkomst heeft tot doel:
1. artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 ten uitvoer te leqqen
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens van 91 uur verhoogd tot maximaal 143 uur op jaarbasis.
2. artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 ten uitvoer te leqqen
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens van 91 uur verhoogd tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2014-06-12-working-time-organisation p-9a5624df4e32b292b0ce1e56 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
§1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
```

### pc124-cao-2014-06-12-working-time-organisation p-36f621e0751e4a410341dac2 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 1. Deze CAO is van toepassing op Article 1. Cette CCT s'applique aux employeurs
werkgevers van de ondernemingen die ressorteren des entreprises ressortissant à la Commission
onder het Paritair Comité voor het Bouwbedrijf en paritaire de la Construction et aux ouvriers qu'ils
op de arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" wordt verstaan de arbeiders en Par "ouvriers", on entend les ouvriers et les ouvriè-
de arbeidsters. res.
Hoofdstuk 2 — Doel van de CAO Chapitre 2 — Objet de la CCT
Art ikel 2. Deze CAO heeft tot doel de wet van 17 Article 2. Cette CCT a pour objet de mettre en
augustus 2013 over de modernisering van het oeuvre la loi du 17 août 2013 relative à la
arbeidsrecht uit te voeren en de volgende CAO's te modernisation du droit du travail et de modifier les
wijzigen: CCT suivantes:
• CAO van 22 december 2005 betreffende de • CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• CAO van 27 november 2008 tot vaststelling • CCT du 27 novembre 2008 fixant des règles
van nadere regels inzake de toepassing van de d'application du temps de disponibilité
voorziene beschikbaarheidtijd voor bepaalde prévisible pour certaines entreprises qui
ondernemingen die ressorteren onder het ressortissent à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf Construction (n° d'enregistrement
(registratienummer 91407/C0/124). 91407/C0/124).
```

### pc124-cao-2014-06-12-working-time-organisation p-c39ab18ded84cc6680f0c087 (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen, de travail dans les entreprises,
Arbeidstijdorganisatie CAO — 12/06/2014— CCT — Organisation du temps de travail — 1
e effee7 yMed:
". fe,94.,e17 Affleffl...jeeleeraggreeXaMereeee efflgedffleffleeelYeeeDY.eoe, • "•<«. A«*.•<$.
• de wet van 17 augustus 2013 betreffende de • de la loi du 17 août 2013 relative à la
modernisering van het arbeidsrecht en modernisation du droit du travail et portant des
houdende diverse bepalingen dispositions diverses
• het koninklijk besluit van 11 september 2013 • de l'arrêté royal du 11 septembre 2013
tot vaststelling van de onderhandelingsproce- déterminant les procédures de négociations
dures voor het verhogen van de interne grens pour augmenter la limite interne de la durée du
van de arbeidsduur die in de loop van een travail à respecter dans le courant d'une
referteperiode moet worden nageleefd en van période de référence et le quota d'heures
het quotum overuren waarvoor de werknemer supplémentaires pour lesquelles le travailleur
```

### pc124-cao-2014-06-12-working-time-organisation p-ca291e5747203eed95ecb051 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
kan afzien van de inhaalrust in toepassing van peut renoncer à la récupération en vertu de
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Art. 26. <KBN225 07-12-1983,art. 5> � 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1� arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2� dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3� arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
� 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1� arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2� dringende arbeid aan machines of materieel.
� 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, geco�rdineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (� 1. De overschrijdingen bedoeld in de artikelen 22, 1� en 2�, 23, 24, 25, en 26, � 1, 3�, en � 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, � 4.) <W 1998-12-04/31, art. 5, 1�, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, � 1, 1� en 2�.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, � 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 � 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
� 2. De bij artikel 22, 3�, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
� 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, � 1, 3�, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
� 3. (In geval van toepassing van de artikelen 25 en 26, � 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij � 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij � 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-414354f98a09699c78d9c0b5 (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 16. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie artikelen 5 tot 13);
b) de leeftijd van de jonge arbeiders (zie artikel 18).
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-63d4fc4d62c2df3e029a038d (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217)

```text
Art. 17. Onverminderd de bepalingen van artikel 30, moet, wanneer de werkgever de arbeider opdraagt zich van de werk- of bouwplaats naar een andere dergelijke plaats te begeven, eerstgenoemde de reiskosten voor zijn rekening nemen.
De bijkomende tijd voor deze verplaatsingen vereist, wordt vergoed ais werkelijke arbeidstijd.
Het voorgaande lid is echter niet van toepassing op de eerste verplaatsing van de exploitatiezetel naar de bouwplaats (of de laatste verplaatsing van de bouwplaats naar de exploitatiezetel) indien deze verplaatsing voorafgegaan (gevolgd) wordt door het laden (of lossen) van een bestelwagen op de exploitatiezetel van materiaal en/of rnaterieel nodig vbor de uitvoering van het werk, indien deze tijd niet langer duurt dan 5 minuten.
HOOFDSTUK VIII. - Beloning van jonge arbeiders
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3bf616e3bddf2bc95d306af7 (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217)

```text
Art. 18. Het loon van de arbeiders onderworpen aan de deeltijdse leerplicht wordt vastgesteld bij een afzonderlijke collectieve arbeidsovereenkomst.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comit� voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door ��n der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comit� voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comit�.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 6 mei 2015
Numac : 2015012048
2015012048
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comit� voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comit� voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comit� voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comit� voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2015-04-10 p-91216db11f3c844809c0464c (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comit� voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli ge�ndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comit� voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door ��n der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comit� voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comit�.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan ��n jaar v��r de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c08c2d5735bed063f12ca113 (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217)

```text
Art. 37. 1� Gedurende een periode die verstrijkt op 31 december 2012, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comit� teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comit� die een streek of ��n der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comit� voor het bouwbedrijf.
2� Tijdens de duur van de periode waarvan sprake in 1�, zijn de partijen nochtans gemachtigd in het paritair comit� een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan ��n der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comit� zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comit�.
3� Ten vroegste zes maanden v��r de datum waarop de onder 1� bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comit�.
4� De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comit� voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteits- vergoeding
Treinkaart per week Dagbedrag
Distance en km D�placement quotidien Indemnit� de mobilit�
Carte train hebdomadaire Montant journalier
1 5,50
2 6,10
3 6,70
4 7,30
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comit� voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comit� voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comit� voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 18.[1 � 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, � 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
� 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
� 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-aca396ce-45e2-4e06-8d12-16ab43cf9217, lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### labour-act-1971 p-3a875f6a902b9006074ea68a (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 47. Ter uitvoering van de Hem door deze wet toegekende bevoegdheden, met uitzondering van die bepaald in artikel 46, wint de Koning het advies in van het bevoegde paritair comit�. Dit advies kan echter gegeven worden door de Nationale Arbeidsraad wanneer de verordening behoort tot de bevoegdheid van verschillende paritaire comit�s. Bij ontstentenis van dergelijke comit�s wordt het advies gegeven door de Nationale Arbeidsraad.
(In afwijking van het eerste lid, neemt de Koning de maatregelen bedoeld in de artikelen 41 tot 43bis na het inwinnen van het advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen.) <W 1995-04-03/44, art. 9, 014; Inwerkingtreding : 15-05-1995>
Het geraadpleegde orgaan deelt zijn advies mede binnen twee maanden nadat hem het verzoek is gedaan; zoniet, wordt er niet op gewacht.
Afdeling 3. - Toezicht.
```

### labour-act-1971 p-b7e8e3176dfe1cf5ec30eea2 (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 48. De werkgevers, met uitzondering van de bij artikel 2, tweede lid, 2�, bedoelde personen, moeten zich gedragen naar de bepalingen van de besluiten, genomen ter uitvoering van de wet van 26 januari 1951, betreffende de vereenvoudiging van de documenten waarvan het bijhouden door de sociale wetgeving opgelegd is.
De Koning kan de bepalingen van voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan van toepassing maken op de bij artikel 1, tweede lid, 2�, bedoelde personen.
```

### labour-act-1971 p-3b0e14f2a77104df2593620e (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 49.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 [2 en 43 tot 49]2 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 54, 030; Inwerkingtreding : 01-07-2011>
(2)<W 2016-02-29/09, art. 79, 037; Inwerkingtreding : 01-05-2016>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-1729b9a372e35939ad7d589b (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 27. <wijzigingsbepaling>
Hoofdstuk VI_ Slotbepalingen.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-fb4b4c46563c6a6714f0b259 (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 28. Onverminderd de overgangsbepalingen door de Koning vast te stellen, worden opgeheven:
1� de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953;
2� de wet tot vaststelling van het statuut van het Nationaal Comit� voor de huisarbeid;
3� <Opheffingsbepaling>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-422ee9d26bcc1840ff472cb6 (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 29. Dit besluit treedt in werking op een door de Koning vast te stellen datum, met uitzondering van de secties I en III van hoofdstuk V evenals van artikel 17 die in werking treden de tiende dag nadat dit besluit in het "Belgisch Staatsblad" is bekendgemaakt.
De Koning kan verschillende data vaststellen voor bepaalde categorie�n van personen waarvoor dit besluit geldt.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-b2344ee8465ec45204692c97 (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 27. Opgeheven worden:
1� het koninklijk besluit van 12 november 1952 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving opgelegd is, gewijzigd bij het koninklijk besluit van 14 oktober 1953;
2� het koninklijk besluit van 15 juli 1935 gegeven in uitvoering van artikel 29 van de wet van 10 februari 1934 houdende regeling van het thuiswerk op gebied van lonen en hygi�ne.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-5339006e21b14608a981e385 (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 28. Het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, treedt in werking op 1 januari 1981, met uitzondering van artikel 4, � 2 dat op een later te bepalen datum in werking zal treden, en van de secties 1 en 3 van hoofdstuk V, evenals van artikel 17 die reeds in werking zijn getreden.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-7d653b89fa25b3d748fed78e (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 29. Dit besluit treedt in werking op 1 januari 1981.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-16f6336fd88748af33b6cab1 (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 25.<KB 2002-11-29/36, art. 3, 008; Inwerkingtreding : 01-09-2002> De werkgever bewaart gedurende vijf jaar (het algemeen personeelsregister en het speciaal personeelsregister), de speciale personeelsregisters, de individuele rekeningen en de bijlagen ervan, de overeenkomsten voor tewerkstelling van studenten, de overeenkomsten voor tewerkstelling van huisarbeiders [1 , de overeenkomst over de mobiliteitsvergoeding met toepassing van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, de overeenkomst over het mobiliteitsbudget met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget]1 en de beroepsinlevingsovereenkomsten. <KB 2003-02-25/31, art. 8, 009; Inwerkingtreding : 01-01-2003>
----------
(1)<KB 2019-07-17/01, art. 6, 011; Inwerkingtreding : 08-08-2019>
HOOFDSTUK IV. - ALGEMENE EN SLOTBEPALINGEN.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-d8f272d4fbaa418ee716ab8f (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 26. De sociale documenten voorgeschreven door de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953, worden bewaard overeenkomstig de bepalingen van dit besluit.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-6987d9facd5503a5a99adae1 (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 30. Onze Minister van Tewerkstelling en Arbeid en Onze Minister van Sociale Voorzorg, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1� werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2� werkgevers: de personen die de onder 1�, genoemde personen tewerkstellen;
3� een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4� een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Art. 3. � 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1�, 019; Inwerkingtreding : 27-12-1998>
1� de personen tewerkgesteld door het Rijk, de provinci�n, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industri�le of commerci�le activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygi�nische verzorging verlenen;
2� (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3� de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4� (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5� het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6� (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
� 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1� het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2� de werknemers tewerkgesteld in onderwijsinstellingen.
� 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2�, 019; Inwerkingtreding : 27-12-1998>
1� de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2� de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3� de handelsvertegenwoordigers.
```

### labour-act-1971 p-bc3295d6a8b18164afb8d61d (context by lk-b0e36a59-b2ff-49bf-8c28-a6cf0f4ed0b8)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### chamber-doc-53-3053-001 p-1e52f69b4271fedc1af8cd3d (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 6. Les associés d’une société momentanée, d’une § 6. Les associés d’une société momentanée, d’une
société interne ou d’une société de droit commun sont société interne ou d’une société de droit commun sont
solidairement responsables entre eux pour le paiement solidairement responsables entre eux pour le paiement
des sommes dont la société momentanée, la société des sommes dont la société momentanée, la société
interne ou la société de droit commun est redevable en interne ou la société de droit commun est redevable en
exécution de cet article. exécution de cet article.
```

### chamber-doc-53-3053-001 p-f55f58892d764b66146247f4 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 7. Avant de commencer les travaux, l’entrepreneur, § 7. Avant de commencer les travaux, l’entrepreneur,
à qui le commettant a fait appel, doit communiquer, à qui le commettant a fait appel, doit communiquer,
selon les modalités à fixer par le Roi, à l’Office national selon les modalités à fixer par le Roi, à l’Office national
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 51
in deze paragraaf, niet van toepassing op de aan hem in deze paragraaf, niet van toepassing op de aan hem
verschuldigde betaling. verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden De Koning bepaalt de inhoud en de voorwaarden
en modaliteiten inzake toezending van de inlichtingen en modaliteiten inzake toezending van de inlichtingen
die de personen, bedoeld in deze paragraaf, moeten die de personen, bedoeld in deze paragraaf, moeten
verstrekken aan voormelde Rijksdienst. verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke De Koning bepaalt de nadere regelen volgens welke
de voormelde Rijksdienst de in toepassing van het de voormelde Rijksdienst de in toepassing van het
eerste en tweede lid gestorte bedragen verdeelt, ter eerste en tweede lid gestorte bedragen verdeelt, ter
betaling aan de Rijksdienst of aan een Fonds voor betaling aan de Rijksdienst of aan een Fonds voor
bestaanszekerheid in de zin van de wet van 7 januari bestaanszekerheid in de zin van de wet van 7 januari
1958 betreffende de Fondsen voor bestaanszekerheid, 1958 betreffende de Fondsen voor bestaanszekerheid,
van de bijdragen, de bijdrageopslagen, de burgerlijke van de bijdragen, de bijdrageopslagen, de burgerlijke
sanctie, de verwijlintresten en de gerechtskosten die in sanctie, de verwijlintresten en de gerechtskosten die in
welk stadium ook door de medecontractant verschuldigd welk stadium ook door de medecontractant verschuldigd
```

### chamber-doc-53-3053-001 p-8033d8ae4f27258a43b5fad1 (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
zijn. zijn.
De Koning bepaalt binnen welke termijn dit bedrag De Koning bepaalt binnen welke termijn dit bedrag
kan worden aangerekend, alsook de modaliteiten van kan worden aangerekend, alsook de modaliteiten van
terugbetaling of aanwending van het eventueel saldo. terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de De Koning bepaalt binnen welke termijn de
medecontractant het gestorte bedrag recupereert in medecontractant het gestorte bedrag recupereert in
de mate dat de stortingen het bedrag van de schulden de mate dat de stortingen het bedrag van de schulden
overschrijden. overschrijden.
```

### chamber-doc-53-3053-001 p-8258c512f0d239941dd8026b (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 6. De vennoten van een tijdelijke § 6. De vennoten van een tijdelijke
handelsvennootschap, een stille handelsvennootschap handelsvennootschap, een stille handelsvennootschap
of een maatschap zijn onderling hoofdelijk aansprakelijk of een maatschap zijn onderling hoofdelijk aansprakelijk
voor de betaling van de sommen die in uitvoering van dit voor de betaling van de sommen die in uitvoering van dit
artikel door de tijdelijke handelsvennootschap, de stille artikel door de tijdelijke handelsvennootschap, de stille
handelsvennootschap of de maatschap verschuldigd handelsvennootschap of de maatschap verschuldigd
zijn. zijn.
```

### chamber-doc-53-3053-001 p-76f4fe0a0de42ea6c5946337 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 7. Alvorens de werken aan te vatten, moet de § 7. Alvorens de werken aan te vatten, moet de
aannemer, op wie de opdrachtgever beroep heeft aannemer, op wie de opdrachtgever beroep heeft
gedaan, volgens de door de Koning bepaalde gedaan, volgens de door de Koning bepaalde
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
52 DOC 53 3053/001
précité toutes les informations exactes nécessaires précité toutes les informations exactes nécessaires
destinées à en évaluer la nature et l’importance ainsi destinées à en évaluer la nature et l’importance ainsi
qu’à en identifier le commettant et, le cas échéant, qu’à en identifier le commettant et, le cas échéant, les
les sous-traitants, à quelque stade que ce soit. Si au sous-traitants, à quelque stade que ce soit. Si au cours
cours de l’exécution des travaux d’autres sous-traitants de l’exécution des travaux d’autres sous-traitants inter-
interviennent, cet entrepreneur doit, au préalable, en viennent, cet entrepreneur doit, au préalable, en avertir
avertir l’Office national précité. l’Office national précité.
A cette fin, chaque sous-traitant, qui fait à son tour A cette fin, chaque sous-traitant, qui fait à son tour
appel à un autre sous-traitant, doit préalablement appel à un autre sous-traitant, doit préalablement en
en avertir, par écrit, l’entrepreneur et lui fournir les avertir, par écrit, l’entrepreneur et lui fournir les informa-
informations exactes nécessaires destinées à l’Office tions exactes nécessaires destinées à l’Office national
national précité telles que définies par le Roi. précité telles que définies par le Roi.
L’entrepreneur informe l’Office national précité de L’entrepreneur informe l’Office national précité de la
la date de début et de fin des travaux et des dates de date de début et de fin des travaux et des dates de dé-
début et de fin de l’intervention des sous-traitants. Le Roi but et de fin de l’intervention des sous-traitants. Le Roi
```

### chamber-doc-53-3053-001 p-2f8f03a2be305ce6318ae767 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
définit ce que l’on entend par date de fin des travaux et définit ce que l’on entend par date de fin des travaux et
date de début et de fin d’intervention des sous-traitants. date de début et de fin d’intervention des sous-traitants.
De même, lorsque l’intervention d’un sous-traitant, De même, lorsque l’intervention d’un sous-traitant,
qui avait été déclarée à l’Office national précité, est qui avait été déclarée à l’Office national précité, est
annulée, l’entrepreneur en informe l’Office national annulée, l’entrepreneur en informe l’Office national
précité dans les quinze jours qui suivent la date de début précité dans les quinze jours qui suivent la date de début
d’intervention initialement prévue. d’intervention initialement prévue.
Pour l’application du présent paragraphe, est assimilé Pour l’application du présent paragraphe, est as-
à l’entrepreneur toute personne qui effectue ou fait similé à l’entrepreneur:
effectuer pour son propre compte des travaux visés au
```

### chamber-doc-53-3053-001 p-fa45bc888d690c3544b6d9a8 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 1er, 1°, afin d’aliéner ensuite en tout ou en partie ce a) tout entrepreneur qui est son propre commet-
bien immobilier. tant c’est-à-dire qui effectue ou fait effectuer pour
son propre compte des travaux visés au § 1er, 1°,a),
afi n d’aliéner ensuite en tout ou en partie ce bien
immobilier;
b) tout entrepreneur qui effectue pour son propre
compte des travaux visés au § 1er, 1°, a);
c) pour les travaux visés au §1er, 1°, b) la personne
qui doit faire une déclaration préalable en vue de
protéger la sécurité et la santé des travailleurs en
vertu de la loi précitée du 4 août 1996.
L’Office national précité met une copie électronique L’Office national précité met une copie électronique
des déclarations reçues à la disposition du service des déclarations reçues à la disposition du service
compétent du Service public fédéral des Finances. compétent du Service public fédéral des Finances.
Ces déclarations sont mises à la disposition des Ces déclarations sont mises à la disposition des
services d’inspection visés à l’9[article 16, 1°, du Code services d’inspection visés à l’9[article 16, 1°, du Code
pénal social]9, qui le demandent. pénal social]9, qui le demandent.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 53
modaliteiten, aan voormelde Rijksdienst alle juiste modaliteiten, aan voormelde Rijksdienst alle juiste
```

### chamber-doc-53-3053-001 p-51f87849a6b8bfed755d8674 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
inlichtingen verstrekken die nodig zijn om de aard inlichtingen verstrekken die nodig zijn om de aard
en de belangrijkheid van de werken te ramen en er en de belangrijkheid van de werken te ramen en er
de opdrachtgever en, in voorkomend geval, in welk de opdrachtgever en, in voorkomend geval, in welk
stadium ook, de onderaannemers van te identificeren. stadium ook, de onderaannemers van te identificeren.
Indien tijdens de uitvoering van de werken andere Indien tijdens de uitvoering van de werken andere
onderaannemers tussenkomen, moet deze aannemer onderaannemers tussenkomen, moet deze aannemer
voorafgaandelijk de voormelde Rijksdienst hiervan voorafgaandelijk de voormelde Rijksdienst hiervan
verwittigen. verwittigen.
Daartoe moet iedere onderaannemer die op zijn Daartoe moet iedere onderaannemer die op zijn
beurt een beroep doet op een andere onderaannemer, beurt een beroep doet op een andere onderaannemer,
voorafgaandelijk de aannemer daarvan schriftelijk in voorafgaandelijk de aannemer daarvan schriftelijk in
kennis stellen en hem alle juiste inlichtingen verstrekken, kennis stellen en hem alle juiste inlichtingen verstrekken,
zoals bepaald door de Koning, die nodig zijn om de zoals bepaald door de Koning, die nodig zijn om de
voormelde Rijksdienst in te lichten. voormelde Rijksdienst in te lichten.
De aannemer licht de voormelde Rijksdienst in over De aannemer licht de voormelde Rijksdienst in over
de begin- en einddatum van de werken en over de begin- de begin- en einddatum van de werken en over de begin-
en einddatum van de werken die uitgevoerd worden en einddatum van de werken die uitgevoerd worden
door de onderaannemers. De Koning bepaalt wat moet door de onderaannemers. De Koning bepaalt wat moet
worden verstaan onder einddatum van de werken en worden verstaan onder einddatum van de werken en
begin en einddatum van de werken uitgevoerd door de begin en einddatum van de werken uitgevoerd door de
```

### chamber-doc-53-3053-001 p-2f1a6b72d9902b3b0a5294fa (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
onderaannemer. onderaannemer.
Op dezelfde wijze, wanneer de aan de voormelde Op dezelfde wijze, wanneer de aan de voormelde
Rijksdienst gemelde tussenkomst van een Rijksdienst gemelde tussenkomst van een
onderaannemer wordt afgezegd, licht de aannemer onderaannemer wordt afgezegd, licht de aannemer
de voormelde Rijksdienst hiervan in binnen de vijftien de voormelde Rijksdienst hiervan in binnen de vijftien
dagen na de aanvankelijk voorziene begindatum. dagen na de aanvankelijk voorziene begindatum.
Voor de toepassing van deze paragraaf, wordt met Voor de toepassing van deze paragraaf, wordt met
de aannemer gelijkgesteld, eenieder die de in § 1, 1°, de aannemer gelijkgesteld:
bedoelde werken zelf uitvoert of laat uitvoeren voor
eigen rekening om daarna het onroerend goed geheel a) ieder aannemer die zijn eigen opdrachtgever
of gedeeltelijk te vervreemden. is, dwz. de in § 1, 1°, a) bedoelde werken zelf
uitvoert of laat uitvoeren voor eigen rekening om
daarna het onroerend goed geheel of gedeeltelijk
te vervreemden
b) ieder aannemer die de in §1,1°, a) bedoelde
werken voor eigen rekening uitvoert;
c) voor de werken bedoeld in §1,1°, b) de persoon
die een voorafgaande aangifte moet doen met
het oog op de bescherming van de veiligheid en
de gezondheid van de werknemers krachtens de
```

### chamber-doc-53-3053-001 p-6a9f5a248ae3763f398aac1d (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
voormelde wet van 4 augustus 1996.
De voormelde Rijksdienst stelt een elektronische De voormelde Rijksdienst stelt een elektronische
kopie van de ontvangen meldingen ter beschikking van kopie van de ontvangen meldingen ter beschikking van
de bevoegde diensten van de Federale overheidsdienst de bevoegde diensten van de Federale overheidsdienst
Financiën. Financiën.
Deze meldingen worden ter beschikking gesteld van Deze meldingen worden ter beschikking gesteld van
de inspectiediensten, bedoeld in artikel 16, 1°, van het de inspectiediensten, bedoeld in artikel 16, 1°, van het
Sociaal Strafwetboek, die er om vragen. Sociaal Strafwetboek, die er om vragen.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
54 DOC 53 3053/001
```

### chamber-doc-53-3053-001 p-09599c0e1ded748326109d49 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 8. L’entrepreneur ou celui qui y est assimilé qui § 8. L’entrepreneur ou celui qui y est assimilé qui
ne se conforme pas aux obligations du § 7, alinéa 1er, ne se conforme pas aux obligations du § 7, alinéa 1er,
est redevable à l’Office national précité d’une somme est redevable à l’Office national précité d’une somme
équivalente à 5 p.c. du montant total des travaux, non équivalente à 5 p.c. du montant total des travaux, non
compris la taxe sur la valeur ajoutée, qui n’ont pas été compris la taxe sur la valeur ajoutée, qui n’ont pas été
déclarés à l’Office national. La somme qui est réclamée déclarés à l’Office national. La somme qui est réclamée
à l’entrepreneur est diminuée à concurrence du montant à l’entrepreneur est diminuée à concurrence du montant
qui a été payé effectivement à l’Office national par le qui a été payé effectivement à l’Office national par le
sous-traitant en application de la disposition de l’alinéa sous-traitant en application de la disposition de l’alinéa
suivant. suivant.
Le sous-traitant qui ne se conforme pas aux Le sous-traitant qui ne se conforme pas aux disposi-
dispositions du § 7, alinéa 2, est redevable à l’Office tions du § 7, alinéa 2, est redevable à l’Office national
national d’une somme égale à 5 p.c. du montant total d’une somme égale à 5 p.c. du montant total des tra-
des travaux, non compris la taxe sur la valeur ajoutée, vaux, non compris la taxe sur la valeur ajoutée, qu’il a
qu’il a confiés à son ou à ses sous-traitants. confiés à son ou à ses sous-traitants.
L’entrepreneur qui ne se conforme pas aux dispositions L’entrepreneur qui ne se conforme pas aux dispo-
du § 7, alinéas 3 et 4, est redevable à l’Office national sitions du § 7, alinéas 3 et 4, est redevable à l’Office
d’une indemnité forfaitaire égale à 150,00 euros par national d’une indemnité forfaitaire égale à 150,00 euros
information inexacte déclarée. par information inexacte déclarée.
```

### chamber-doc-53-3053-001 p-3420b51f0b29b7a11ee99075 (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 9. Le Roi peut limiter l’application des §§ 7 et 8 aux § 9. Le Roi peut limiter l’application des §§ 7 et 8
travaux dont le montant total dépasse une limite qu’Il aux travaux dont le montant total dépasse une limite
détermine et pour lesquels il n’a pas été fait appel à un qu’Il détermine et pour lesquels il n’a pas été fait
sous-traitant. appel à un sous-traitant.
Le Roi peut déterminer sous quelles conditions De même le Roi peut limiter l’application des §§
la somme due en vertu du § 8 peut être réduite ou 7 et 8 aux travaux dont le montant total dépasse une
exonérée. limite qu’Il détermine et pour lesquels il a été fait
appel à un seul sous-traitant.
Les limitations visées aux alinéas 1er et 2 ne sont
pas d’application pour les travaux visés au §1er, 1°,
b), qui doivent faire l’objet d’une déclaration préa-
lable en vue de protéger la sécurité et la santé des
travailleurs en vertu de la loi précitée du 4 août 1996.
Le Roi peut déterminer sous quelles conditions
la somme due en vertu du § 8 peut être réduite ou
exonérée.
```

### chamber-doc-53-3053-001 p-9479f47d14636fdbf65f4e8d (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 9. De Koning kan de toepassing van de §§ 7 en 8 § 9. De Koning kan de toepassing van de §§ 7
beperken tot de werken waarvan het totaal bedrag hoger en 8 beperken tot de werken waarvan het totaal
is dan een door Hem te bepalen bedrag en waarvoor bedrag hoger is dan een door Hem te bepalen
geen beroep is gedaan op een onderaannemer. bedrag en waarvoor geen beroep is gedaan op een
onderaannemer.
De Koning kan bepalen onder welke voorwaarden De Koning kan eveneens de toepassing van de
de som die verschuldigd is ingevolge § 8 kan worden §§7 en 8 beperken tot de werken waarvan het totaal
verminderd of vrijgesteld. bedrag hoger is dan een door Hem te bepalen
bedrag en waarvoor er beroep is gedaan op één
enkele onderaannemer.
De beperkingen bedoeld in het eerste en
tweede lid zijn niet van toepassing op de werken
bedoeld in §1,1°,b) die het voorwerp moeten zijn
van een voorafgaande aangifte met het oog op de
bescherming van de veiligheid en de gezondheid van
de werknemers krachtens de voormelde wet van 4
augustus 1996.
De Koning kan bepalen onder welke voorwaarden
de som die verschuldigd is ingevolge § 8 kan worden
verminderd of vrijgesteld.
```

### chamber-doc-53-3053-001 p-c5fdd0b396b8f19ae3dcacf3 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 10. Dit artikel is niet van toepassing op de § 10. Dit artikel is niet van toepassing op de
opdrachtgever-natuurlijke persoon die de in § 1 vermelde opdrachtgever-natuurlijke persoon die de in § 1 vermelde
werken uitsluitend voor privédoeleinden laat uitvoeren. werken uitsluitend voor privédoeleinden laat uitvoeren.
```

### chamber-doc-53-3053-001 p-3639d2f20ab1e0aa6ba0ae78 (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
§ 11. Dit artikel blijft van toepassing in geval van § 11. Dit artikel blijft van toepassing in geval van
faillissement of elke andere samenloop van schuldeisers faillissement of elke andere samenloop van schuldeisers
alsook bij cessie, beslag onder derden, inpandgeving, alsook bij cessie, beslag onder derden, inpandgeving,
inbetalinggeving of in artikel 1798 van het Burgerlijk inbetalinggeving of in artikel 1798 van het Burgerlijk
Wetboek bedoelde rechtstreekse vordering. Wetboek bedoelde rechtstreekse vordering.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
56 DOC 53 3053/001
Loi du 4 août 1996 relative au bien-être des Loi du 4 août 1996 relative au bien-être des
travailleurs lors de l’exécution de leur travail travailleurs lors de l’exécution de leur travail
CHAPITRE IIBIS CHAPITRE IIBIS
Dispositions spécifiques relatives aux Dispositions spécifiques relatives aux entreprises
entreprises exerçant certaines activités à risques exerçant certaines activités à risques
```

### rsz-catena-chain-declaration-faq p-b6db50a680cb8d09b84670a7 (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
Wat aangeven?
Moet ik schoonmaakwerkzaamheden van onroerende goederen (die onder de programmawet van 26/12/2022 vallen) aangeven?
De schoonmaakwerkzaamheden die onder de programmawet van 26/12/2022 vallen, zijn werken in onroerende staat. Het doel van deze activiteiten is het reinigen van een onroerend goed voor rekening van derden en ze moeten worden aangegeven volgens dezelfde drempelbedragen die gelden voor onroerende werken, art. 30bis van de wet van 27/06/1969 (€30.000 zonder onderaannemer, €5.000 met één onderaannemer, altijd met meer dan één onderaannemer).
Het genereren van een aangifte van werken is standaard technisch mogelijk, ongeacht het bedrag van het contract.
Moet het einde van een bepaald werk gemeld worden en hoe?
Een werkmelding waarvan de opgegeven einddatum bereikt is krijgt automatisch de status “afgesloten”. Als de werken op die datum effectief beëindigd zijn, moet de aangever geen actie ondernemen. Als dat niet het geval is, moet de einddatum aangepast worden door de werkmelding te wijzigen via de onlinedienst Aangifte van werken. De aannemer heeft hiervoor een gebruikersnaam en een paswoord nodig. Indien hij nog geen login ontvangen heeft, kan hij schriftelijk, via e-mail of via fax een wijziging van zijn werkmelding vragen aan de diensten 30bis van de RSZ.
Faxnummer sectie: 025093801
E-mailadres sectie: ad2-sectie30bis@onssrszlss.fgov.be
Moet de begin- en einddatum van de tussenkomst van onderaannemers gemeld worden?
Het aangeven van de begin- en einddatum van de tussenkomst van onderaannemers is voorlopig facultatief. Als men deze data toch meldt, geeft men de begindatum van de eerste tussenkomst aan en de einddatum van de laatste tussenkomst (in opdracht van dezelfde aannemer of onderaannemer). In geval van veranderingen inzake tussenkomst kan men de einddatum steeds wijzigen (indien men over een gebruikersnaam en een paswoord beschikt).
Moet het poetsen van werfketen gemeld worden?
Het hangt ervan af of deze werfketen onroerend zijn of niet. Indien het gaat om verplaatsbare lokalen, dan is het poetsen ervan geen werk in onroerende staat. Gaat het om lokalen die niet zonder schade aan te brengen kunnen verwijderd worden, dan gaat het om het schoonmaken van onroerende goederen en moet dit wel gemeld worden.
Moeten landmeters, veiligheidscoördinatoren, studiebureaus en andere dienstverrichters gemeld worden als onderaannemer?
Neen.
Enkel onderaannemers die werken in onroerende staat uitvoeren, moeten in toepassing van artikel 30 bis van de wet van 27 juni 1969 gemeld worden aan de RSZ.
Ondernemingen die enkel diensten verstrekken, vallen niet onder de meldingsplicht in het kader van artikel 30bis.
Gaat het om werken op een tijdelijke of mobiele bouwplaats? Meld dan in de rubriek ‘Bouwdirecties’ de gegevens van:
de bouwdirectie verantwoordelijk voor het ontwerp, en
de bouwdirectie verantwoordelijk voor de controle op de uitvoering.
Wanneer de werken op een tijdelijke of mobiele bouwplaats door meer dan één aannemer uitgevoerd worden, is de aanstelling van een veiligheids- en gezondheidscoördinator ontwerp en/of verwezenlijking verplicht. Meld in dat geval ook de gegevens van deze coördinatoren in de rubriek ‘Bouwdirecties’.
```

### rsz-catena-chain-declaration-faq p-d82cab9b44277444b636d4dc (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
Moeten werken in opdracht van een natuurlijke persoon voor privédoeleinden gemeld worden?
Ja. Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren. De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969, d.w.z. hij moet geen inhoudingen toepassen t.a.v. zijn aannemer.
Moeten werken uitgevoerd in opdracht van een Belgische onderneming zonder ondernemingsnummer aangegeven worden?
Ja. Werken in opdracht van een Belgische onderneming zonder Belgisch ondernemingsnummer moeten ook aangegeven worden door de aannemer. Deze aannemer moet de gegevens van de onderneming manueel invoeren.
Moeten onderaannemers zonder personeel gemeld worden?
Ja. Als de onderaannemer werken uitvoert die onder het toepassingsgebied vallen, dan maakt het niet uit of hij al dan niet personeel tewerkstelt dat onderworpen is aan de sociale zekerheid.
```

### rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8 (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
Tijdelijke oplossing voor (tijdelijke) maatschappen
Waarom bieden we een tijdelijke oplossing voor (tijdelijke) maatschappen aan?
Na een aantal technische aanpassingen aan de onlinedienst ‘Check in at work’ werd onze aandacht gevestigd op de moeilijkheden waarmee (tijdelijke) maatschappen sindsdien kampen.
Om hieraan tegemoet te komen stellen wij een tijdelijke oplossing voor die de impact van deze wijzigingen verzacht tot 1 april 2027.
Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn.
Wat houdt de tijdelijke oplossing voor (tijdelijke) maatschappen precies in?
In de onlinedienst ‘Aangifte van werken’ kan de (tijdelijke) maatschap op de aangifte vervangen worden door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap. Deze wijziging moet aangevraagd worden bij de directie Financiële Analyse en Contractanten (FINACO) van de Rijksdienst voor Sociale Zekerheid (RSZ) via e-mail naar finaco@onssrszlss.fgov.be.
Hierbij moet duidelijk de volgende informatie worden meegegeven:
het aangiftenummer waarvoor de wijziging dient te gebeuren,
het ondernemingsnummer van de (tijdelijke) maatschap dat vervangen moet worden, en
het ondernemingsnummer waardoor de tijdelijke maatschap wordt vervangen.
Gelieve meerdere wijzigingen zoveel mogelijk te bundelen en samen, in één aanvraag, door te geven in een overzichtelijke lijst om de administratieve opvolging te vereenvoudigen.
De RSZ zal manueel enkel de wijzigingen doorvoeren die werden aangevraagd. Op deze manier geven ondernemingen zelf de toestemming, met instemming van alle maten die tot de (tijdelijke) maatschap behoren, om de wijziging door te voeren en bepalen zij zelf aan welke maat de toegang verleend wordt. Bovendien kunnen ondernemingen altijd zelf beslissen welke werkmethode ze gebruiken.
Het uitvoeren van de wijziging op de aangifte zal steeds worden vergezeld van een opmerking die verwijst naar deze tijdelijke oplossing. Na het uitvoeren van de aangevraagde wijzigingen zal de aanvrager steeds een bevestiging via e-mail ontvangen.
Alle aangevraagde wijzigingen worden door de directie FINACO bijgehouden, zodat ze vanaf 1 april 2027 weer ongedaan gemaakt kunnen worden in Catena.
Wat zijn de gevolgen van deze tijdelijke oplossing?
Bij de vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ behoudt de (tijdelijke) maatschap de eigen juridische verplichtingen en verantwoordelijkheden. De vervangende onderneming zal deze niet overnemen. Deze vervanging is namelijk enkel technisch van aard. Ze heeft als doel om een onderneming die deel uitmaakt van een (tijdelijke) maatschap, eenvoudiger toegang te geven tot de geregistreerde gegevens in ‘Check in at work’ van die (tijdelijke) maatschap, totdat er kan overgeschakeld worden naar een duurzame oplossing in de nieuwe onlinediensten.
De vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ heeft als gevolg dat (indien van toepassing) nieuwe aanwezigheidsregistraties op het ondernemingsnummer van de (tijdelijke) maatschap die werd vervangen, anomalieën genereren. Het blijft echter van belang om de aanwezigheidsregistraties correct uit te voeren.
Wat zijn de verschillende mogelijkheden?
De (tijdelijke) maatschap vervangen door de technische aangever
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
[9 De]9 aannemer die de in � 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
� 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
� 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in � 1, 1�, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in � 1, 1�, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, � 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in � 1, 1�, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financi�n.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1�, van het Sociaal Strafwetboek]2, die er om vragen.
� 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van � 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van � 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
� 9. [7 De Koning kan de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
De Koning kan eveneens de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op ��n enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in � 1, 1�, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge � 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
� 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in � 1 vermelde werken uitsluitend voor priv�-doeleinden laat uitvoeren.
� 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> � 1. Voor de toepassing van dit artikel wordt verstaan onder :
1� [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit� voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (context by lk-bade9f6a-1460-4914-b2c1-3890a9550667; excerpt; retrieve the complete passage with source.passages)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comit� voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 � 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in � 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in � 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van � 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
� 4. De opdrachtgever die voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in � 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in � 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de �� 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in Belgi� gevestigde werkgever is, die geen sociale schulden in Belgi� heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventue
[... 418 more characters]
```

### royal-decree-2007-12-27-gazette p-022b0220d004bc4ce915502a (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
déclaration immédiate de l’emploi, en application de l’article 38 de la verplichtingen voorgeschreven door het koninklijk besluit van 5 novem-
loi du 26 juillet 1996 portant modernisation de la sécurité sociale et ber 2002 tot invoering van een onmiddellijke aangifte van tewerkstel-
assurant la viabilité des régimes légaux des pensions. ling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot
modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
CHAPITRE V. — Communication de travaux HOOFDSTUK V. — Melding van werken
à l’Office national de Sécurité sociale aan de Rijksdienst voor Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-3d00096320c87b5e785840f7 (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 30. § 1er. Lorsque des travaux visés à l’article 1er, doivent être Art. 30. § 1. Wanneer de in artikel 1, bedoelde werken moeten
effectués, les renseignements visés à l’article 30bis, § 7, de la loi du worden uitgevoerd, moet de aannemer of diegene die met hem wordt
27 juin 1969 précitée, doivent être communiqué par l’entrepreneur ou gelijkgesteld de inlichtingen bedoeld bij artikel 30bis, § 7, van voor-
celui qui y est assimilé à l’Office national de Sécurité sociale par la voie melde wet van 27 juni 1969 via elektronische weg, onder de vorm door
électronique sous la forme déterminée par ledit Office. Dès réception de de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de
ces renseignements, l’Office national communique à l’entrepreneur ou voormelde Rijksdienst. Na ontvangst van de inlichtingen deelt de
celui qui y est assimilé un numéro d’identification. Rijksdienst aan de aannemer of diegene die met hem wordt gelijkge-
steld een identificatienummer mee.
```

### royal-decree-2007-12-27-gazette p-2700ad5265b9272c50cc0d99 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
§ 2. Par date de fin des travaux on entend la date à laquelle la § 2. Onder einddatum van de werken wordt verstaan : de datum
présence des entrepreneurs et sous-traitants éventuels ne se justifie plus waarop de aanwezigheid van de aannemer en de eventuele onderaan-
sur le chantier, les travaux commandés étant terminés le matériel et les nemers op de werf niet langer gerechtvaardigd is, omdat de bestelde
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison werken zijn beëindigd, het materiaal en de werknemers van de
d’être sur le chantier et le chantier étant nettoyé. betrokken aannemer(s) zich niet langer gerechtvaardigd op de werf
bevinden en de werf is opgekuist.
Par date de début d’intervention d’un sous-traitant on entend la date Onder begindatum van de werken van een onderaannemer wordt
à laquelle celui-ci intervient physiquement pour la première fois sur le verstaan : de datum waarop de onderaannemer voor het eerst fysiek
chantier afin de commencer à exécuter la convention conclue avec son aanwezig is op de werf om met de uitvoering van het contract met de
entrepreneur. aannemer een aanvang te nemen.
Par date de fin d’intervention d’un sous-traitant on entend la date à Onder einddatum van de werken van een onderaannemer wordt
laquelle la présence dudit sous-traitants ne se justifie plus sur le verstaan : de datum waarop de aanwezigheid van de bedoelde
chantier, les travaux commandés étant terminés le matériel et les onderaannemer op de werf niet langer gerechtvaardigd is omdat de
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison bestelde werken zijn beëindigd omdat de bestelde werken zijn
d’être sur le chantier et le chantier étant nettoyé. beëindigd, het materiaal en de werknemers van de betrokken aanne-
mer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf
is opgekuist.
```

### royal-decree-2007-12-27 p-9e18ba031018c4a426eeaef5 (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 30.§ 1. [1 Wanneer de in voornoemd artikel 30bis, § 1, 1°, of artikel 30ter, § 1, 1°, bedoelde werken of
diensten moeten worden uitgevoerd, moet de aannemer of diegene die met hem wordt gelijkgesteld de
inlichtingen bedoeld bij, naar gelang het geval, artikel 30bis, § 7, [2 , van voormelde wet van 27 juni 1969 en bij de
uitvoeringsbesluiten van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers
bij de uitvoering van hun werk,]2 of bij artikel 30ter, § 7, van voormelde wet van 27 juni 1969 via elektronische
weg, onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de voormelde
Rijksdienst. Na ontvangst van de inlichtingen deelt de Rijksdienst aan de aannemer of diegene die met hem wordt
gelijkgesteld een identificatienummer mee.]1
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2007-12-27 p-f9d1a16d1e12ded46b5395e2 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
----------
(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>
HOOFDSTUK V. - Melding van werken aan de Rijksdienst voor Sociale Zekerheid.
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27 p-e66fe06fdaeab2b70c6c0a6d (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Artikel 1.[1 Voor de sector van de bewakings- en/of toezichtsdiensten zijn de [2 in artikel 53, eerste lid, 1°, b,
van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]2 en
```

### royal-decree-2007-12-27 p-589fa99b71948c71da8ea551 (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
artikel 30ter, § 1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, bedoelde werken of diensten de activiteiten en
diensten beschreven in het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot
vaststelling van het aantal leden ervan.]1
----------
(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2019-12-20/02, art. 16, 010; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
Afdeling 1.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### royal-decree-2007-12-27 p-01d0268de2b5560e05ca3ee9 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 2.[1 Voor de vleessector zijnde [3 in artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]3 en artikel 30ter, § 1, 1°, van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, bedoelde werken of diensten :
1° Wat de uitsnijderijen betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Productie;
d) Finale opslag;
e) Verpakken en etiketteren van het eindproduct;
f) Opslag (gekoeld)en distributie (logistiek).
2° Wat de vleesbereidingen en vleesproducten betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Grondstofvoorbereiding;
d) Productie van (verse) vleesbereidingen;
e) Productie van vleesproducten;
f) Finale opslag;
g) Verpakken en etiketteren van het eindproduct;
h) Opslag(gekoeld) en distributie(logistiek).
```

### royal-decree-2007-12-27 p-5eb7ac79d1652da70fb81b89 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 43-44
Tekst
HOOFDSTUK I. [1 - Werkingssfeer van artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en artikel 30ter van de wet van 27 juni 1969
tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der
Pagina 2 van 9 Copyright Belgisch S taatsblad 18-02-2026
arbeiders]1
----------
(1)<KB 2019-12-20/02, art. 15, 010; Inwerkingtreding : 01-01-2020>
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (cited by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-d5241150-ce73-4f07-b1fd-9ae20c43fbaf)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-db2ffcd567559c7af30d92b1 (context by lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 14. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2e kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2e kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3e kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers van juli en augustus gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met liet feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met ��n eenheid vermeerderd.
HOOFDSTUK VI. - Verschillende modaliteiten
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-0e21f99d86f3b07fa8741972 (cited by lk-e66b3a26-880c-4af4-9c13-94756f696d63)

```text
Art. 15. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven data.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende be- taalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal v��r het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de Europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK VII. - Vaststelling van de lonen
```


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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
 }
]
```

## lk-75da83f0-3cbf-4675-bd06-023bd07e1f87

- inputSha256: `3d6bab81d79373cb7e4bfe83a339da0791cfc79fe2c791ecd75f6e289ba13fb1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-19bbe353cad48f89cf244c05 (context), flemish-vlarebo-2007/p-f1a67f4fc60d69e5aa39048f (cited), flemish-vlarebo-2007/p-e63850c47b43d5e85b149356 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-75da83f0-3cbf-4675-bd06-023bd07e1f87","kind":"reference","title":"VLAREBO: OVAM verification of organisation tasks","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-f1a67f4fc60d69e5aa39048f","versionId":"1106188","versionStart":"2008-06-01","quote":"§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"Verify performance of entrusted tasks and information required under the Bodemdecreet or VLAREBO.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa

- inputSha256: `1be69369103abb1e4ec02e6c0910fcad412577d04627c0f778ab1a0c92885527`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-398fdce5bacd1ea7fa1c0560 (context), flemish-vlarebo-2007/p-2249a762209b3a705ad642a6 (cited), flemish-vlarebo-2007/p-c49f36e814072935a3a1a723 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa","kind":"reference","title":"VLAREBO: historical expert recognition transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"1° voor een bodemsaneringsdeskundige van type 1 :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°."}],"actor":{"text":"Soil remediation experts recognised under the 5 March 1996 decree","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Meet the specified recognition conditions within one year of VLAREBO commencement; article 45 first paragraph applies only to experts recognised under this decree.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Unreviewed research from archived Codex version 1106283. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Historical transition, not a current blanket expert certification requirement."]}
```

## lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3

- inputSha256: `ed615b9c6fbf2a52e1e5d9110908f1200f70907dc2c3dc570b89c1b4205a6c5f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-be4ac5a4ce957d8c4afbff6b (context), flemish-vlarebo-2007/p-0375420be48b0da3a0b4acb5 (cited), flemish-vlarebo-2007/p-84f8ee8d30090de187bffe15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3","kind":"obligation","title":"VLAREBO: additional waterbed investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0375420be48b0da3a0b4acb5","versionId":"1106213","versionStart":"2008-06-01","quote":"Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"Impose supplementary investigation and determine its completion and reporting deadline if the waterbed investigation is not compliant with article 125.","evidenceIds":["e1"]},"exceptions":[{"text":"If not or insufficiently performed, the minister may instruct OVAM to carry out supplementary investigations ex officio.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106213. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-d136d973-f3f2-4f76-bb7e-0372a781f679

- inputSha256: `d20f2db58566028397fd52bb8d3920419ca0ebb3f08ab33d7ec0714a430e8f53`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cee1ee24391133d50df32770 (context), flemish-vlarebo-2007/p-91fca202adce2e4604458146 (cited), flemish-vlarebo-2007/p-5bc464a427ef2b2ed9074390 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d136d973-f3f2-4f76-bb7e-0372a781f679","kind":"financial","title":"VLAREBO: specific information fee calculation hourly rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-91fca202adce2e4604458146","versionId":"1520660","versionStart":"2025-01-23","quote":"§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-91fca202adce2e4604458146","versionId":"1520660","versionStart":"2025-01-23","quote":"Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2"]},"action":{"text":"Estimate work hours needed to provide requested information, multiply by staff-level hourly tariff based on average level cost including overhead, publish tariffs and provide on request.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1520660. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-19bbe353cad48f89cf244c05 (context by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt.
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (cited by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-e63850c47b43d5e85b149356 (context by lk-75da83f0-3cbf-4675-bd06-023bd07e1f87)

```text
Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie de volgende vijf jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
2° een verantwoording van de omvang van de gelden, vermeld in punt 1°, in verhouding tot het financiële draagvlak van alle natuurlijke personen of rechtspersonen die de activiteit uitoefenen waarvoor de bodemsaneringsorganisatie is opgericht. Dat draagvlak moet bepaald worden op basis van een omstandig rapport over de financiële impact van de verplichtingen die de toepassing van het Bodemdecreet op die personen heeft, gerelateerd aan een omstandig rapport over de financiële analyse van de personen met bepaling van hun algemene financiële draagvlak.
```

### flemish-vlarebo-2007 p-398fdce5bacd1ea7fa1c0560 (context by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
Het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering, gewijzigd bij de besluiten van de Vlaamse Regering van 19 december 1998, 9 februari 1999, 12 oktober 2001, 7 december 2001, 14 juni 2002, 28 november 2003, 5 december 2003, 9 januari 2004, 23 april 2004, 22 september 2006, 15 december 2006 en 7 september 2007, wordt opgeheven.
```

### flemish-vlarebo-2007 p-2249a762209b3a705ad642a6 (cited by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend.
Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :
1° voor een bodemsaneringsdeskundige van type 1 :
a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;
b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;
2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°.
```

### flemish-vlarebo-2007 p-c49f36e814072935a3a1a723 (context by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
De formaliteit, vermeld in artikel 19, § 3, van het Bodemdecreet, hoeft niet te worden vervuld voor de gronden die krachtens artikel 30, § 2, van het decreet van 22 februari 1995 betreffende de bodemsanering door de Vlaamse Regering of bij delegatie door de minister werden aangewezen als gronden met historische bodemverontreiniging waar bodemsanering moet plaatsvinden en waarop bij de inwerkingtreding van het Bodemdecreet bodemsanering of nazorg in uitvoering was voor die historische bodemverontreiniging.
```

### flemish-vlarebo-2007 p-be4ac5a4ce957d8c4afbff6b (context by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, § 4, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-vlarebo-2007 p-0375420be48b0da3a0b4acb5 (cited by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren.
```

### flemish-vlarebo-2007 p-84f8ee8d30090de187bffe15 (context by lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3)

```text
De OVAM stelt de opdrachtgever van het waterbodemonderzoek in kennis van de beslissingen, vermeld in artikelen 155 en 156.
```

### flemish-vlarebo-2007 p-cee1ee24391133d50df32770 (context by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
§ 1. Het bedrag van de retributie voor specifieke informatie als vermeld in artikel 19 is gelijk aan de kosten voor het verstrekken van de gevraagde informatie en wordt bepaald door de OVAM na de beoordeling van de ontvankelijkheid van de vraag tot maatwerk.
```

### flemish-vlarebo-2007 p-91fca202adce2e4604458146 (cited by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden.
Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt.
```

### flemish-vlarebo-2007 p-5bc464a427ef2b2ed9074390 (context by lk-d136d973-f3f2-4f76-bb7e-0372a781f679)

```text
...
```


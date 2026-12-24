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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-a9e84f2e-0e0c-433b-9066-99da1fe282f7

- inputSha256: `fb455c88aa32eb588f1f9238f15b7f96fc550895034ce8740379a469699a4b1e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-76be2f9b6b5921836e87a65a (context), flemish-vlarebo-2007/p-977b991269fdb33a9884f033 (cited), flemish-vlarebo-2007/p-c553c7ed2b0689896c51800d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9e84f2e-0e0c-433b-9066-99da1fe282f7","kind":"exception","title":"VLAREBO: article 53 automatic transfer of exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-977b991269fdb33a9884f033","versionId":"1277551","versionStart":"2016-02-01","quote":"Als de persoon die de grond overdraagt voor een bepaalde bodemverontreiniging krachtens artikel 12 of 23 van het Bodemdecreet vrijstelling van de verplichting tot het uitvoeren van het beschrijvend bodemonderzoek of de bodemsanering heeft verkregen, gaat die vrijstelling op het moment van de verwerving van de grond van rechtswege over op de verwerver of de volgende verwervers als voldaan is aan de drie volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-977b991269fdb33a9884f033","versionId":"1277551","versionStart":"2016-02-01","quote":"1° de verwerver of zijn rechtsvoorganger heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-977b991269fdb33a9884f033","versionId":"1277551","versionStart":"2016-02-01","quote":"2° de verontreiniging is niet tot stand gekomen tijdens een periode dat de verwerver of zijn rechtsvoorganger eigendoms- of gebruiksrechten op de grond had;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-977b991269fdb33a9884f033","versionId":"1277551","versionStart":"2016-02-01","quote":"3° de verwerver heeft op het moment dat de grond wordt overgedragen geen eigendomsrechten op de grond."}],"actor":{"text":"Acquirer or subsequent acquirer of land for which transferor obtained article 12 or 23 exemption","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Exemption transfers by operation of law at acquisition only when all three conditions apply.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Acquirer or predecessor did not cause contamination; contamination did not arise during their ownership or use rights; acquirer has no ownership rights at transfer.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Codex version 1277551. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 53, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac42b996-1c1b-4223-b5a4-e64be51970d6

- inputSha256: `4b6fe9787819169013925ae084be8d96cb000343f1b5a0e8b0449772f403a54f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-321a38526ba36df224103d6a (context), flemish-vlarebo-2007/p-063c24b0f5dccc09772e2a04 (cited), flemish-vlarebo-2007/p-2e888de406db92d0e9b150a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac42b996-1c1b-4223-b5a4-e64be51970d6","kind":"exception","title":"VLAREBO: transferred exemption lapses with renewed risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-063c24b0f5dccc09772e2a04","versionId":"1356484","versionStart":"2019-04-01","quote":"De vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren die krachtens artikel 53 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die op basis van het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring door de OVAM werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem."}],"actor":{"text":"Acquirer or subsequent acquirer to whom article 53 exemption transferred","evidenceIds":["e1"]},"action":{"text":"The exemption from descriptive investigation or remediation lapses by operation of law when the previously non-serious contamination again presents or may present a risk due to changes in the soil's characteristics, functions or properties.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1356484. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 54, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac621a39-b97f-40f8-aa69-8ca5ba109d29

- inputSha256: `2f951f82b9935fe72cb92ac8345ce9b30733d7d8fb99e1ca5993117a8cd5c081`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c21b9303488b3b4e7943c64 (context), flemish-vlarebo-2007/p-d4d36ee8808c791007c86619 (cited), flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac621a39-b97f-40f8-aa69-8ca5ba109d29","kind":"obligation","title":"VLAREBO Annex IV: protected groundwater area classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d36ee8808c791007c86619","versionId":"1356702","versionStart":"2019-04-01","quote":"Art. 6. De waterwingebieden, en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones, worden volledig in bestemmingstype I ingedeeld."}],"actor":{"text":"Person classifying designated groundwater abstraction areas and protection zones","evidenceIds":["e1"]},"action":{"text":"Classify these areas and protection zones I, II and III fully in destination type I.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac88b3b7-a466-4243-b583-99b86c65f8e7

- inputSha256: `aca686f2bd5d1cb3367737b70ba2fc66f7dd2d7f88a7c0c8f53aa7f1043eb66f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (context), flemish-vlarebo-2007/p-2bd4eaeb9b52bfb1552de0d6 (cited), flemish-vlarebo-2007/p-f827bd794bd26d7d207b97fa (cited), flemish-vlarebo-2007/p-31a7c23e2c6b78c388223247 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac88b3b7-a466-4243-b583-99b86c65f8e7","kind":"threshold","title":"VLAREBO: cadastral work zone reuse conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2bd4eaeb9b52bfb1552de0d6","versionId":"1356535","versionStart":"2019-04-01","quote":"In afwijking van artikel 161, § 2, en artikel 162 is het gebruik van bodemmaterialen als bodem binnen een kadastrale werkzone toegestaan onder de volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2bd4eaeb9b52bfb1552de0d6","versionId":"1356535","versionStart":"2019-04-01","quote":"1° bodemmaterialen met concentraties van stoffen die lager zijn dan of gelijk zijn aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, kunnen binnen de kadastrale werkzone vrij worden gebruikt;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2bd4eaeb9b52bfb1552de0d6","versionId":"1356535","versionStart":"2019-04-01","quote":"2° bodemmaterialen met concentraties van stoffen die hoger zijn dan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, of waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in de voormelde bijlage IV, kunnen binnen de kadastrale werkzone gebruikt worden onder de volgende voorwaarden :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2bd4eaeb9b52bfb1552de0d6","versionId":"1356535","versionStart":"2019-04-01","quote":"a) het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-2bd4eaeb9b52bfb1552de0d6","versionId":"1356535","versionStart":"2019-04-01","quote":"b) de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-2bd4eaeb9b52bfb1552de0d6","versionId":"1356535","versionStart":"2019-04-01","quote":"c) de bodemmaterialen worden gebruikt conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-f827bd794bd26d7d207b97fa","versionId":"1356536","versionStart":"2019-04-01","quote":"Met behoud van de toepassing artikel 164 kunnen bodemmaterialen alleen als bodem worden gebruikt binnen een kadastrale werkzone onder de volgende twee voorwaarden :\n1° het gehalte aan stenen en steenachtig materiaal dat niet van nature aanwezig is, bedraagt maximaal vijfentwintig massaprocent;\n2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent."}],"actor":{"text":"Person using soil materials as soil within a cadastral work zone","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Use material at or below 80% of the applicable destination-type remediation standards freely within the zone under this article; material above that threshold or with known or reasonably suspected unlisted pollutants requires the stated safeguards.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"For above-threshold or unlisted pollutants: no additional groundwater contamination, no additional exposure risk, and use according to the ministerial code of good practice.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"In every case (art. 165): non-natural stones and stony material at most 25 mass-%, and other foreign materials at most 1 mass- and volume-%.","evidenceIds":["e7"]}],"quantities":[{"text":"80% of the corresponding remediation standards in annex IV for the receiving land destination type.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Stones and stony material not naturally present: at most 25 mass-%; other foreign materials: at most 1 mass- and volume-%.","evidenceIds":["e7"]}],"limitations":["Unreviewed research from archived Codex version 1356535. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 164, Art. 165, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb0eb8a2-1c80-42ff-b3c4-f18f7c35c55c

- inputSha256: `f42f3888f2b21cf15e903c5b7f3d0ad60812e8d4173e8cf3f07f76cae8d11537`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3f20b21dea9a08b99e90694a (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (cited), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb0eb8a2-1c80-42ff-b3c4-f18f7c35c55c","kind":"exception","title":"VLAREBO: risk land transfer following OVAM decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3b651ae05f059a743c466d68","versionId":"1106201","versionStart":"2008-06-01","quote":"De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is."}],"actor":{"text":"Person transferring risk land","evidenceIds":["e1"]},"action":{"text":"May transfer when OVAM has communicated its decision that an element in Bodemdecreet article 105 §1 or 110 §1 is met and the corresponding §2 derogation does not apply.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1106201. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 144, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920

- inputSha256: `5275ca00c807e4b6b62ba4e2edef4896abcbd7cc16ce7174c2cd7715176512b8`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a8969f1c5ffec58f557c8391 (context), flemish-vlarebo-2007/p-402347c1d482ed3b0251cdc7 (cited), flemish-vlarebo-2007/p-321a38526ba36df224103d6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920","kind":"deadline","title":"VLAREBO: article 12 exemption reasoned position","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-402347c1d482ed3b0251cdc7","versionId":"1356481","versionStart":"2019-04-01","quote":"De persoon, vermeld in artikel 11 van het Bodemdecreet, bezorgt zijn gemotiveerd standpunt tot vrijstelling van de plicht als vermeld in artikel 12 van het Bodemdecreet aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen een termijn van negentig dagen na ontvangst van de brief van de OVAM waarin hem wordt gewezen op zijn zelfstandige verplichting om een beschrijvend bodemonderzoek uit te voeren of om tot bodemsanering over te gaan."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-402347c1d482ed3b0251cdc7","versionId":"1356481","versionStart":"2019-04-01","quote":"De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de persoon, vermeld in artikel 11 van het Bodemdecreet, voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 12, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 12, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerd standpunt."}],"actor":{"text":"Person referred to in Bodemdecreet article 11","evidenceIds":["e1","e2"]},"action":{"text":"Send reasoned position seeking exemption to OVAM.","evidenceIds":["e1","e2"]},"timing":[{"text":"Within 90 days of receipt of OVAM letter identifying independent investigation or remediation duty, on pain of inadmissibility.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Codex version 1356481. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 51, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cc821e01-60b8-4052-ab29-9a9380ea16b2

- inputSha256: `db770224e8c2d9824e62fd5ebdbabb2d014c3b99f2beea954508cb748f40ec10`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a357403f827100c18cab4487 (context), flemish-vlarebo-2007/p-4f75fd3a479c01da0d51a58c (cited), flemish-vlarebo-2007/p-014281d056adf22a82f4d7b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc821e01-60b8-4052-ab29-9a9380ea16b2","kind":"financial","title":"VLAREBO: remediation cofinancing decision and cumulative cap","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-4f75fd3a479c01da0d51a58c","versionId":"1520630","versionStart":"2025-01-23","quote":"De OVAM onderzoekt de ontvankelijkheid van de aanvraag. Als de OVAM oordeelt dat de aanvraag ontvankelijk is, neemt de administrateur-generaal van de OVAM na onderzoek en beoordeling van het aanvraagdossier een beslissing over de aanvraag tot cofinanciering."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-4f75fd3a479c01da0d51a58c","versionId":"1520630","versionStart":"2025-01-23","quote":"De cofinancieringsbeslissing bevat in ieder geval de volgende elementen :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4f75fd3a479c01da0d51a58c","versionId":"1520630","versionStart":"2025-01-23","quote":"1° het percentage van de cofinanciering dat van toepassing is op het moment van de beslissing tot cofinanciering;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4f75fd3a479c01da0d51a58c","versionId":"1520630","versionStart":"2025-01-23","quote":"2° het bedrag van de cofinanciering."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-4f75fd3a479c01da0d51a58c","versionId":"1520630","versionStart":"2025-01-23","quote":"Het uit te betalen bedrag van de cofinanciering wordt berekend door het toepasselijke percentage van de cofinanciering te vermenigvuldigen met de kosten die in aanmerking komen voor cofinanciering en die opgenomen zijn in de facturen die beantwoorden aan de vereisten, vermeld in artikel 54/6, tweede lid, 4°."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4f75fd3a479c01da0d51a58c","versionId":"1520630","versionStart":"2025-01-23","quote":"Het gecumuleerde bedrag van de cofinanciering voor de bodemsaneringswerken voor dezelfde bodemverontreiniging, dat toegekend wordt aan een begunstigde, kan niet meer dan 300.000 euro bedragen."}],"actor":{"text":"OVAM and its administrator-general","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Assess admissibility and decide cofinancing; payable amount is the applicable percentage times eligible invoiced costs.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Invoices must meet article 54/6 second paragraph 4°.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"Cumulative maximum EUR 300,000 for remediation works for the same contamination awarded to a beneficiary.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Unreviewed research from archived Codex version 1520630. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 54/7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0

- inputSha256: `1c77f5892d52b90f8e4e03d26cccee2dbdb0c0950b07af141d55b836f0dfd2c9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ab2558b6b1938b7455993fdc (context), flemish-vlarebo-2007/p-77998c50b6b7b940c7ccf92c (cited), flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3f20b21dea9a08b99e90694a (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (cited), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0","kind":"deadline","title":"VLAREBO art. 143: OVAM examines a transferor's reasoned position for exemption under Soil Decree art. 105 or 110 and notifies its decision to the transferor or mandatary within 60 days of receipt","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-77998c50b6b7b940c7ccf92c","versionId":"1356523","versionStart":"2019-04-01","quote":"De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, van toepassing is. De OVAM stelt de overdrager of de gemandateerde binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt in kennis van haar beslissing."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-77998c50b6b7b940c7ccf92c","versionId":"1356523","versionStart":"2019-04-01","quote":"De overdrager of in voorkomend geval de gemandateerde bezorgt zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet aan de OVAM."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3b651ae05f059a743c466d68","versionId":"1106201","versionStart":"2008-06-01","quote":"De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is."}],"actor":{"text":"OVAM (Public Waste Agency of Flanders).","evidenceIds":["e1"]},"action":{"text":"Examines the reasoned position, decides whether one of the grounds of art. 105, § 1, or art. 110, § 1, of the Soil Decree is met or whether the derogation of art. 105, § 2, or art. 110, § 2, applies, and notifies the transferor or the mandatary of its decision (VLAREBO art. 143, second paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Applies to a reasoned position sent by the transferor or mandatary under VLAREBO art. 143, first paragraph (held in lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a).","evidenceIds":["e2"]}],"timing":[{"text":"OVAM notifies its decision within sixty days after receipt of the reasoned position.","evidenceIds":["e1"]},{"text":"The risk land can be transferred once OVAM has communicated a decision that a ground is met and the derogation does not apply (VLAREBO art. 144, held in lk-cb0eb8a2-1c80-42ff-b3c4-f18f7c35c55c).","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex Vlaanderen texts: VLAREBO art. 143 (version 1356523, in force since 1 April 2019, no later or future version archived) and art. 144 (version 1106201). The consequence of OVAM missing the 60-day period is not stated in art. 143 and was not established; it stays unknown.","Whether an appeal lies against this decision was not established: art. 153 of the Soil Decree opens an appeal only where the decree provides one, and none was found in arts. 105 or 110.","LR5 improvement 2026-12-16: split from lk-2d8eff9d-01e9-4013-a9d5-ee188afdd761, which two blind Opus initial reviews (run-lr5-opus-w17-94d8-a and -b, package lp-94d8c09921bee817b97aabad) found joined independently amendable rules with different actors; this record holds one of them (OVAM's 60-day decision period). Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2d8eff9d-01e9-4013-a9d5-ee188afdd761","evidenceIds":["e1"],"note":"Atomic successor: OVAM's 60-day decision period."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 143, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dbc794ce-892f-4161-85cc-04ae8c833f57

- inputSha256: `5cfd3195b9f3b2130b0abb3c6e8afc37ef23cd6c6d457d9c354fa0043e4e511e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbc794ce-892f-4161-85cc-04ae8c833f57","kind":"obligation","title":"VLAREBO art. 190, § 2, second paragraph: the intermediate storage site, soil-cleaning centre or dredging-spoil storage and treatment facility reports receipt of the soil materials to the recognised soil management organisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"De tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie meldt de ontvangst van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :"}],"actor":{"text":"The intermediate storage site, the soil-cleaning centre or the facility for the storage and treatment of dredging and clearing spoil that receives the soil materials.","evidenceIds":["e9"]},"action":{"text":"Report the receipt of the soil materials to the recognised soil management organisation.","evidenceIds":["e9"]},"conditions":[{"text":"The duty sits in art. 190, § 2, which concerns works for which a technical report must be drawn up and the transport of their soil materials to one of these facilities; the second paragraph itself refers to 'de bodemmaterialen' without repeating that scope.","evidenceIds":["e1","e9","e10"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREBO (flemish-vlarebo-2007): art. 190 in its version 1356563 from 1 April 2019, arts. 159, 173 and 173/1 from 1 April 2019; no later or future version of these articles is archived (the future versions from 6 December 2026 concern arts. 62, 135, 137, 140, 155, 157/1, 157/2, 211 and 212 only). No transitional article on art. 190, § 2 was found in the archived consolidation. OVAM and soil management organisation procedures, forms and web pages are guidance and were not used.","Scope: the earth-moving chapter regulates the traceability and use of soil materials as soil, for structural soil use and in a dimensionally stable product (art. 159). Art. 190, § 2, second paragraph sets no deadline and lists no content for the receipt report; both stay unknown. The transport report of the first paragraph is in record lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16: split from the compound record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, which two blind Opus reviews (run-lr5-opus-w19-e5a9-a and -b, ATOMICITY, MAJOR) found stated this separate duty of the receiving facility as a 'condition' of the transport report. This successor states it as the facility's own obligation. Quotations e1 and e9 come from the original."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d","evidenceIds":["e9"],"note":"Atomic successor of lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d: the receiving facility's receipt report of art. 190, § 2, second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 190, Art. 159, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df50f958-d21b-4b53-8ddb-1e20a6504e10

- inputSha256: `d04c572d7bf9471afcd7c6a713d578d581cab226ba9a1450e5def8840556bbef`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-268a926d5ed17ad29ad4e22e (context), flemish-vlarebo-2007/p-5b626190e0ed247c9d1224a8 (cited), flemish-vlarebo-2007/p-a32f04c7e54d98cff270adaa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df50f958-d21b-4b53-8ddb-1e20a6504e10","kind":"obligation","title":"VLAREBO: financial security duration","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-5b626190e0ed247c9d1224a8","versionId":"1106067","versionStart":"2008-06-01","quote":"De looptijd van de financiële zekerheid moet minstens de duurtijd dekken van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld."}],"actor":{"text":"Provider of financial security under the Bodemdecreet","evidenceIds":["e1"]},"action":{"text":"Ensure financial security covers at least the duration of performance of the obligations secured.","evidenceIds":["e1"]},"timing":[{"text":"At least the duration of the relevant obligations.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106067. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dff48a2d-e2f0-494e-9524-62a99f351697

- inputSha256: `c2553e248a05b57148ca2ce5549e3bbd9ed193eae4c43db77100235cf9ccdf73`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3b545c5a75a251d7a694531b (context), flemish-vlarebo-2007/p-71ac7ad8dbf2b217fbe8d3f9 (cited), flemish-vlarebo-2007/p-14fb4e141d5367df71c26052 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dff48a2d-e2f0-494e-9524-62a99f351697","kind":"exception","title":"VLAREBO: article 145 automatic transfer of remediation exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-71ac7ad8dbf2b217fbe8d3f9","versionId":"1277604","versionStart":"2016-02-01","quote":"Als de overdrager van een risicogrond voor een bepaalde bodemverontreiniging krachtens artikel 105, § 1, 2° of 3°, of krachtens artikel 110, § 1,2° of 3°, van het Bodemdecreet vrijstelling van de saneringsplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver of de volgende verwervers als voldaan is aan de drie volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-71ac7ad8dbf2b217fbe8d3f9","versionId":"1277604","versionStart":"2016-02-01","quote":"1° de verwerver of zijn rechtsvoorganger heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-71ac7ad8dbf2b217fbe8d3f9","versionId":"1277604","versionStart":"2016-02-01","quote":"2° de verontreiniging is niet tot stand gekomen tijdens een periode dat de verwerver of zijn rechtsvoorganger eigendoms- of gebruiksrechten op de grond had;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-71ac7ad8dbf2b217fbe8d3f9","versionId":"1277604","versionStart":"2016-02-01","quote":"3° de verwerver heeft op het moment dat de overdracht van de grond plaatsvindt, geen eigendomsrechten op de grond."}],"actor":{"text":"Acquirer or subsequent acquirer of risk land for which transferor obtained specified article 105 or 110 exemption","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Exemption transfers by operation of law at transfer only if all three conditions apply.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Acquirer or predecessor did not cause contamination; contamination did not arise while they had ownership or use rights; acquirer has no ownership rights at transfer.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Codex version 1277604. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 145, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ebb0ae00-a425-467a-a9f9-4d3ad9ebd343

- inputSha256: `08b7ba2e192a81708ab7e44798cf4ef7277ce41c7e959f5650189261ad398242`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c21b9303488b3b4e7943c64 (context), flemish-vlarebo-2007/p-d4d36ee8808c791007c86619 (cited), flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebb0ae00-a425-467a-a9f9-4d3ad9ebd343","kind":"reference","title":"VLAREBO Annex IV: other land use functional classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d36ee8808c791007c86619","versionId":"1356702","versionStart":"2019-04-01","quote":"Art. 5. alle gronden die niet onder de eerder genoemde bestemmingen ressorteren, worden beoordeeld op basis van de functies die de bodem er vervult. Op basis van de beoordeling van die functie wordt de grond in kwestie ingedeeld onder een van de bestemmingstype, vermeld in artikel 2."}],"actor":{"text":"Person classifying land not covered by earlier designations","evidenceIds":["e1"]},"action":{"text":"Assess soil functions and classify the land in one of the destination types listed in article 2.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f4b8fcc2-7c94-40ed-9143-f6b9864d874c

- inputSha256: `d303cf676a7aa1603bba69644723f524b40d1bf34ced186f8f9aba2f9cfa27da`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-1d514fb750a7da766f1994ea (context), flemish-vlarebo-2007/p-f656a73c5cf267456112483f (cited), flemish-vlarebo-2007/p-482caa96ceb70fe7742c87a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4b8fcc2-7c94-40ed-9143-f6b9864d874c","kind":"financial","title":"VLAREBO: remediation cofinancing eligible owner categories","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"De volgende personen komen in aanmerking voor cofinanciering :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"1° de eigenaar van de grond waarop de bodemverontreiniging tot stand gekomen is, op voorwaarde dat hij vóór 1 juni 2008 eigenaar van de grond is geworden;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"2° een vroegere eigenaar van de grond waarop de bodemverontreiniging tot stand gekomen is, op voorwaarde dat hij vóór 1 juni 2008 eigenaar van de grond is geworden en mits voldaan is aan één van de volgende voorwaarden :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"a) als het gaat om een risicogrond : hij heeft in de hoedanigheid van eigenaar-overdrager van die grond jegens de OVAM de verbintenis aangegaan tot uitvoering van bodemsaneringswerken voor die bodemverontreiniging;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"b) als het gaat om een niet-risicogrond : hij voert de bodemsaneringswerken uit waartoe hij verplicht is krachtens het Bodemdecreet;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"3° de eigenaar die na 31 maart 2019 de grond waarop de bodemverontreiniging tot stand gekomen is, heeft verworven van een eigenaar als vermeld in punt 1° en 2°, die met toepassing van het tweede lid, 1° tot en met 3°, niet van cofinanciering uitgesloten is, als hij overeenkomstig het Bodemdecreet en dit besluit tegenover de OVAM de verbintenis is aangegaan tot uitvoering van de bodemsaneringswerken voor die bodemverontreiniging;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"4° de eigenaar die bij beslissing of van rechtswege vrijgesteld is van saneringsplicht."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"De volgende eigenaars, vermeld in het eerste lid, komen niet in aanmerking voor cofinanciering :"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"1° ...;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"2° de eigenaar die zelf of van wie de rechtsvoorganger de bodemverontreiniging heeft veroorzaakt minder dan dertig jaar voor de datum van ontvangst van de ontvankelijke aanvraag tot cofinanciering;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"3° de eigenaar ten laste van wie een proces-verbaal of een verslag van vaststelling werd opgesteld wegens schending van het Bodemdecreet of dit besluit;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-f656a73c5cf267456112483f","versionId":"1520627","versionStart":"2025-01-23","quote":"4° de eigenaar die als onderneming niet voldoet aan de voorwaarden voor de-minimissteunverlening."}],"actor":{"text":"Owners or former owners of land where contamination arose","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Potential owner eligibility is limited to the four stated categories and subject to exclusions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Owner before 1 June 2008; qualifying former owner before that date with specified obligations; qualifying purchaser after 31 March 2019 with commitment to OVAM; owner exempt from remediation duty.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Excluded where applicant/predecessor caused contamination less than 30 years before admissible application; specified violation record exists; enterprise fails de-minimis eligibility.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Unreviewed research from archived Codex version 1520627. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of Art. 54/2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f5077104-9c32-4cf3-bad8-4e306dddfa4f

- inputSha256: `fdeb84545cd4a408c9099b9f48eccd563f1910776916ea0fd75a94ec921bdfcd`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ed69c18feee6f9dd2e55d2c9 (context), flemish-vlarebo-2007/p-2cca5fe81c1c67f60c764283 (cited), flemish-vlarebo-2007/p-904736a7f6c20137a91abee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5077104-9c32-4cf3-bad8-4e306dddfa4f","kind":"definition","title":"VLAREBO Annex III: total cyanide definition","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"(3) Onder totaal cyanide wordt begrepen: het gehalte aan anorganisch gebonden cyanide dat bestaat uit de som van de gehalten aan het vrije cyanide-ion; aan het complexgebonden en aan het in enkelvoudige metaalcyaniden gebonden cyanide met uitzondering van het in kobaltcomplexen gebonden cyanide en thiocyanaat-ionen."}],"actor":{"text":"Person interpreting total cyanide in Annex III","evidenceIds":["e1"]},"action":{"text":"Include free cyanide ions, complex-bound cyanide and cyanide bound in simple metal cyanides; exclude cyanide bound in cobalt complexes and thiocyanate ions.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1277615. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. III, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d

- inputSha256: `03da48f0a47afb1c0523a6aa382f2ff50793f61601a8e44dae5e81cb5af7a6a4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4904b2337effea02cafe27ec (context), flemish-vlarebo-2007/p-db81d485ae02e4900589b970 (cited), flemish-vlarebo-2007/p-a8969f1c5ffec58f557c8391 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d","kind":"obligation","title":"VLAREBO: evaluation of best available remediation techniques","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) de mate waarin de decretale doelstellingen behaald worden;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de totale vuilvrachtvermindering;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"c) de rechtstreekse emissie naar andere milieucompartimenten;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) het verbruik van grondstoffen en gerecycleerde materialen;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de productie van niet-herbruikbaar afval tijdens de sanering;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"a) de mogelijke hinder voor de omgeving tijdens de sanering;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging."}],"actor":{"text":"Person evaluating best available techniques without excessive cost","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"action":{"text":"Take into account all the specified local and regional/global environmental criteria and other criteria listed in article 48.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"limitations":["Unreviewed research from archived Codex version 1356476. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","No automatic BAT ranking or remediation design; the full criteria require specialist evaluation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 48, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe42950a-a033-4972-a2bf-87fee35d18c0

- inputSha256: `70475482c87ca37a653bc71c881e1aae6d429a8238237b018121c150de627778`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5b3997170ee9cfef5e708127 (cited), flemish-vlarebo-2007/p-e50149cf17823eb94175777e (cited), flemish-vlarebo-2007/p-0dfbed23beb1fdb6b44613b8 (cited), flemish-vlarebo-2007/p-c9781992a08b361cbe2e1c2c (context), flemish-vlarebo-2007/p-0cd6e0f9ce2f1ef2ee74479a (cited), flemish-vlarebo-2007/p-076afcae3964e32dd8156f0e (cited), flemish-vlarebo-2007/p-ffd2c1bd1894b612c1eaa928 (context), flemish-vlarebo-2007/p-2cbe065bf1affb44895dc88f (context), flemish-vlarebo-2007/p-219013ce0d38d0a56b7e895d (cited), flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (context), flemish-vlarebo-2007/p-83846491dcfa1a85922a79e5 (context), flemish-vlarebo-2007/p-0dc5d2da1117dc2417ab58b6 (context), flemish-vlarebo-2007/p-2bd4eaeb9b52bfb1552de0d6 (cited), flemish-vlarebo-2007/p-f827bd794bd26d7d207b97fa (context), flemish-vlarebo-2007/p-31a7c23e2c6b78c388223247 (context), flemish-vlarebo-2007/p-947aa2e237806c240ebe27e1 (cited), flemish-vlarebo-2007/p-6f9e2d6cd038742a69808c0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe42950a-a033-4972-a2bf-87fee35d18c0","kind":"obligation","title":"VLAREBO art. 181, § 2, first paragraph: a receiving-land study sets, from the characteristics of the receiving land, the characteristics the supplied soil materials must meet so that their use as soil causes no additional groundwater contamination and no additional exposure risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e50149cf17823eb94175777e","versionId":"1526758","versionStart":"2025-06-02","quote":"§ 2. De studie van de ontvangende grond bepaalt op basis van de kenmerken van de ontvangende grond de kenmerken waaraan de aangevoerde bodemmaterialen moeten voldoen opdat het gebruik ervan als bodem geen bijkomende verontreiniging in het grondwater veroorzaakt en mogelijke blootstelling aan de verontreinigende stoffen geen bijkomend risico oplevert op de ontvangende grond."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0cd6e0f9ce2f1ef2ee74479a","versionId":"1356551","versionStart":"2019-04-01","quote":"De verplichting om de studie van de ontvangende grond op te maken berust bij de eigenaar, de exploitant of de gebruiker van de ontvangende grond, die opdracht heeft gegeven tot het gebruik van de bodemmaterialen op de ontvangende grond."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-5b3997170ee9cfef5e708127","versionId":"1526758","versionStart":"2025-06-02","quote":"§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-219013ce0d38d0a56b7e895d","versionId":"1356532","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-076afcae3964e32dd8156f0e","versionId":"1356552","versionStart":"2019-04-01","quote":"De studie van de ontvangende grond wordt opgemaakt voordat de bodemmaterialen op de ontvangende grond gebruikt worden."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-0dfbed23beb1fdb6b44613b8","versionId":"1526758","versionStart":"2025-06-02","quote":"§ 3. De studie van de ontvangende grond bevat al de volgende gegevens :"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-2bd4eaeb9b52bfb1552de0d6","versionId":"1356535","versionStart":"2019-04-01","quote":"In afwijking van artikel 161, § 2, en artikel 162 is het gebruik van bodemmaterialen als bodem binnen een kadastrale werkzone toegestaan onder de volgende voorwaarden :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-947aa2e237806c240ebe27e1","versionId":"1356538","versionStart":"2019-04-01","quote":"In afwijking van artikel 161 en 162 kunnen bodemmaterialen binnen een zone voor gebruik ter plaatse gebruikt worden conform een code van goede praktijk."}],"actor":{"text":"The owner, operator or user of the receiving land who ordered the use of the soil materials on it bears the duty to have the study made (art. 178); the study is drawn up and submitted under the direction of a soil remediation expert (bodemsaneringsdeskundige) following the ministerial standard procedure (art. 181, § 1).","evidenceIds":["e2","e3"]},"action":{"text":"Has a receiving-land study made that determines, on the basis of the characteristics of the receiving land, the characteristics the supplied soil materials must meet so that their use as soil causes no additional groundwater contamination and possible exposure to the contaminants creates no additional risk on the receiving land (art. 181, § 2, first paragraph).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Required where soil materials are used as soil under art. 161, § 2 (concentrations above the Annex V values, or known or reasonably presumed to contain contaminants not listed in Annex V): compliance with the conditions of § 2 is checked by a technical report and a receiving-land study (art. 161, § 4, second paragraph).","evidenceIds":["e4"]},{"text":"The study contains all of the following data: the identification of the receiving land; the identity of its owner, operator and user; and the conditions under which the accepted soil materials may be used there (art. 181, § 3).","evidenceIds":["e6"]}],"exceptions":[{"text":"Use as soil within a cadastral work zone (kadastrale werkzone) is permitted under VLAREBO art. 164 (version 1356535, since 1 April 2019) in derogation from art. 161, § 2, and art. 162: up to 80% of the soil remediation standards of the receiving land's destination type (Annex IV) the materials may be used freely; above that, or with presumed contaminants not listed in Annex IV, only if their use causes no additional groundwater contamination, possible exposure creates no additional risk and they are used under the ministerial code of good practice for cadastral work zones. Because the art. 161, § 2, conditions do not apply there, the receiving-land study that art. 161, § 4, second paragraph, ties to them is not required by that provision; art. 164 does not say how its own conditions are checked (code of good practice not archived, unknown).","evidenceIds":["e7","e4"]},{"text":"Within a zone for on-site use (zone voor gebruik ter plaatse) soil materials may be used under VLAREBO art. 167 (version 1356538, since 1 April 2019) in derogation from arts. 161 and 162, under the ministerial code of good practice for such zones; the art. 161, § 4, receiving-land study is then not required by that provision. The code of good practice is not archived and stays unknown.","evidenceIds":["e8","e4"]}],"timing":[{"text":"The study is made before the soil materials are used on the receiving land (art. 179).","evidenceIds":["e5"]}],"limitations":["VLAREBO art. 181 read in version 1526758 (in force since 2 June 2025), arts. 178 and 179 in versions 1356551 and 1356552 (since 1 April 2019) and art. 161 in version 1356532 (since 1 April 2019); no future version of these articles is archived and the Flemish government decree of 16 October 2026 does not amend them. Art. 177 has two open archived versions (1106234 from 1 June 2008 and 1356550 without a start date), so it is not quoted; the trigger is taken from art. 161, § 4.","The ministerial standard procedure for the receiving-land study is not archived here and stays unknown; OVAM guidance is not law. The special rule for filling a quarry or pit under rubric 60 (art. 181, § 2, second paragraph) is held in lk-7e455415-2102-4648-a6b3-0dc6c10c05fb; it is not a condition of this rule.","LR5 improvement 2026-12-16: split from lk-3554a94a-8df8-419b-a830-d207e5424113, which blind Opus initial review run-lr5-opus-w17-94d8-a (package lp-94d8c09921bee817b97aabad) found joined two rules and presented the pit-filling subparagraph as the only condition of the general content requirement; reviewer b's MINOR on the actor is also addressed. This record holds the general content requirement, with the responsible party of art. 178, the expert of art. 181, § 1, the trigger of art. 161, § 4, and the timing of art. 179. The original keeps its text and history.","LR5 improvement 2026-12-16: blind Opus final review run-lr5-opus-w17-g3-fb (package lp-cd18a7f757d81ef196a92cb1) found the derogations for a cadastral work zone (VLAREBO art. 164) and a zone for on-site use (art. 167) missing; both are added as exceptions from the archived texts (versions 1356535 and 1356538, since 1 April 2019; no future versions archived and not amended by the decree of 16 October 2026). The art. 181, § 3, content condition now reads 'all of the following data' (MINOR). The delineation of these zones (art. 163, version 1494948 since 1 September 2024, for a cadastral work zone; art. 166, version 1356537 since 1 April 2019, for a zone for on-site use, limited to the purposes listed there) and the codes of good practice the articles refer to are ministerial and not archived; whether a delineated zone exists for a given site is a fact of the case.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3554a94a-8df8-419b-a830-d207e5424113","evidenceIds":["e1"],"note":"Atomic successor: content requirement of the receiving-land study (art. 181, § 2, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-06-02","evidenceIds":["e1","e3","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 181, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fedc9f3c-ae56-4adf-9b9d-79917a764782

- inputSha256: `93326c49c5c55d5d0c4a282f012b7d056a85ccd6289f9bcd5473ac4481a55d6b`
- dependencyDigests: `{"lk-18e631d4-791e-4081-9143-7d2a66717cab": "cd6b2eb94e6c89101269590442ed735ec316930028f37b870e86f15c3c8007a9"}`
- passages: flemish-vlarebo-2007/p-626b95a9c550efcb30e39df0 (context), flemish-vlarebo-2007/p-2ca687835df7a3441098758f (cited), flemish-vlarebo-2007/p-a9824cc2f66aeabcc6d595d4 (context), flemish-vlarebo-2007/p-de52515231a2a62347fb428d (context), flemish-vlarebo-2007/p-d25cd3f70b4dbbe9a3fa3f21 (cited), flemish-vlarebo-2007/p-3bb27925108229a86fb609af (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-fedc9f3c-ae56-4adf-9b9d-79917a764782","kind":"deadline","title":"VLAREBO art. 81, second paragraph, 2° (version from 23 January 2025): owners and users of the land on which works are needed for the further soil remediation who received OVAM's notice may send objections or comments on the soil remediation project to OVAM by letter within thirty days of receipt of that notice, and may consult the project at OVAM (and at the municipality where the works include permit-requiring installations)","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-d25cd3f70b4dbbe9a3fa3f21","versionId":"1106139","versionStart":"2008-06-01","quote":"De kennisgevingsverplichting, vermeld in artikel 81, geldt niet ten aanzien van de eigenaars en gebruikers waarvan het gedagtekende en ondertekende akkoord of de gedagtekende en ondertekende bezwaren of opmerkingen opgenomen zijn in het bodemsaneringsproject."}],"actor":{"text":"Owners and users of the land on which works are needed for the further soil remediation, notified by OVAM under art. 81.","evidenceIds":["e4","e2"]},"action":{"text":"May send objections or comments on the soil remediation project by letter to OVAM, and may consult the project at OVAM's seat and, where the remediation works include installations requiring a permit under the environmental permit decree, at the municipality.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"They have received OVAM's notice that an admissible and complete soil remediation project was submitted (art. 81, first paragraph).","evidenceIds":["e4","e2"]}],"exceptions":[{"text":"Owners and users whose dated and signed consent, or dated and signed objections or comments, are already included in the soil remediation project receive no notice under art. 82.","evidenceIds":["e5"]}],"timing":[{"text":"Within thirty days of receipt of OVAM's notice.","evidenceIds":["e1"]}],"quantities":[{"text":"30 days, counted from receipt of the notice.","evidenceIds":["e1"]}],"limitations":["Scope: VLAREBO art. 81 sits in Title III (soil remediation), chapter V (soil remediation), section I (soil remediation project), subsection IV (notification by OVAM of the submission of an admissible and complete soil remediation project); it concerns a soil remediation project that OVAM has received and that is admissible and complete (admissibility and completeness: art. 80, not restated here). No other exclusion or derogation from art. 81 than its own co-ownership paragraph and art. 82 was found in VLAREBO; that does not prove none exists.","Versions: art. 81 read in Codex version 1520651 (in force since 23 January 2025) and art. 82 in version 1106139 (since 1 June 2008), both open-ended; no later or future version of either is archived, and the Flemish government decree of 16 October 2026 does not amend them (its VLAREBO chapter amends arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2). The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked. A parallel advice and public-inquiry route applies where the project includes permit-requiring installations or planning works, or works needing a project-EIA or environmental safety report (VLAREBO arts. 83-86); it is not covered here.","The text states the possibility as content of OVAM's notice ('In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om'); it is an entitlement, not a duty. How OVAM must deal with objections or comments, and the consequence of a late objection, are not stated in art. 81 and were not researched; they stay unknown. Where the land is a co-ownership, OVAM notifies only the association of co-owners (art. 81, third paragraph; lk-18e631d4-791e-4081-9143-7d2a66717cab), which informs the owners and users within ten days (lk-068ba272-d054-40fa-905c-6b148e50a814); from which date the thirty days then run for individual owners and users is not stated.","LR5 improvement 2026-12-16: split from lk-f96e99c2-af3c-4b0f-9f93-6bd0df5479a4, which both blind Opus final reviews of package lp-0d77897d31fc26dc446cf73b (run-lr5-opus-w19-g3-fa and -fb) found joined three actors with their own periods: OVAM's 14-day notification, the owners' and users' 30-day objection possibility and the association of co-owners' own 10-day duty. This record holds only the owners' and users' thirty-day possibility to send objections or comments (second paragraph, 2°) and to consult the project (1°). Quotations re-checked against VLAREBO art. 81, version 1520651, and art. 82, version 1106139.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f96e99c2-af3c-4b0f-9f93-6bd0df5479a4","evidenceIds":["e1"],"note":"Atomic successor: the owners' and users' thirty-day objection possibility (VLAREBO art. 81, second paragraph)."},{"type":"DEPENDS_ON","target":"lk-18e631d4-791e-4081-9143-7d2a66717cab","evidenceIds":["e1","e4"],"note":"The thirty days run from receipt of OVAM's notice under art. 81 (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 81, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ff308850-23bc-4b9e-999d-6bcc9922027f

- inputSha256: `8ba5a09980fad4888dbec9b90ee784902b549e7c235cd16656aeec4ebef4a7e4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-682a9e55e9049414fa092eea (context), flemish-vlarebo-2007/p-1c5868c4e981ff95882954dd (cited), flemish-vlarebo-2007/p-f4e08f15c54d44f912507579 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff308850-23bc-4b9e-999d-6bcc9922027f","kind":"obligation","title":"VLAREBO Annex IV: separate assessment for suspected hexavalent chromium","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"(2) Chroom is genormeerd op basis van drie-waardig chroom. Als er aanwijzingen zijn dat chroom in de vorm van zes-waardig chroom in de bodem aanwezig is, kunnen deze getallen niet meer worden gebruikt en moet een afzonderlijke risico-evaluatie worden uitgevoerd."}],"actor":{"text":"Person assessing chromium in soil","evidenceIds":["e1"]},"action":{"text":"Do not use the trivalent chromium numbers if there are indications that hexavalent chromium is present; perform a separate risk evaluation.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-76be2f9b6b5921836e87a65a (context by lk-a9e84f2e-0e0c-433b-9066-99da1fe282f7)

```text
Als de OVAM de aanvraag van een bodemattest onontvankelijk verklaart, stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid.
Binnen een termijn van zestig dagen na ontvangst van die beslissing zorgt de aanvrager ervoor dat de aanvraag voldoet aan alle ontvankelijkheidsvereisten, vermeld in het eerste lid. Als dat niet het geval is, wordt de aanvraag geacht definitief onontvankelijk te zijn.
```

### flemish-vlarebo-2007 p-977b991269fdb33a9884f033 (cited by lk-a9e84f2e-0e0c-433b-9066-99da1fe282f7)

```text
Als de persoon die de grond overdraagt voor een bepaalde bodemverontreiniging krachtens artikel 12 of 23 van het Bodemdecreet vrijstelling van de verplichting tot het uitvoeren van het beschrijvend bodemonderzoek of de bodemsanering heeft verkregen, gaat die vrijstelling op het moment van de verwerving van de grond van rechtswege over op de verwerver of de volgende verwervers als voldaan is aan de drie volgende voorwaarden :
1° de verwerver of zijn rechtsvoorganger heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de verontreiniging is niet tot stand gekomen tijdens een periode dat de verwerver of zijn rechtsvoorganger eigendoms- of gebruiksrechten op de grond had;
3° de verwerver heeft op het moment dat de grond wordt overgedragen geen eigendomsrechten op de grond.
```

### flemish-vlarebo-2007 p-c553c7ed2b0689896c51800d (context by lk-a9e84f2e-0e0c-433b-9066-99da1fe282f7)

```text
Overeenkomstig artikel 27quater van het Bodemdecreet gebeurt de (pre)financiering van de uitvoering van het beschrijvend bodemonderzoek en de bodemsanering volgens een verdeelsleutel die door de OVAM op basis van de beschikbare gegevens naar alle redelijkheid wordt vastgesteld. Bij het vaststellen van de verdeelsleutel houdt de OVAM in het bijzonder rekening met de volgende elementen :
1° de historiek en de aard van de activiteiten en inrichtingen die aanleiding geven of hebben gegeven tot het ontstaan van de vermengde bodemverontreiniging;
2° de bodemgesteldheid ter hoogte van de activiteiten of inrichtingen, vermeld in punt 1°, onder meer de lokale bodemopbouw en de grondwaterstroming;
3° de fysische en chemische eigenschappen van de verontreinigende stoffen van de vermengde bodemverontreiniging;
4° de omvang en het huidige verspreidingspatroon van de vermengde bodemverontreiniging.
```

### flemish-vlarebo-2007 p-321a38526ba36df224103d6a (context by lk-ac42b996-1c1b-4223-b5a4-e64be51970d6, lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920)

```text
Voor de aanmaning, vermeld in artikel 22 van het Bodemdecreet, kunnen de personen, vermeld in artikel 22 van het Bodemdecreet, op elk tijdstip hun gemotiveerde standpunt tot vrijstelling van de plicht als vermeld in artikel 23 van het Bodemdecreet aan de OVAM bezorgen.
De OVAM neemt het gemotiveerde standpunt op in het dossier van de grond.
Na de aanmaning of de beslissing van de OVAM over de aard en de ernst van de bodemverontreiniging bezorgt de saneringsplichtige persoon, vermeld in artikel 22 van het Bodemdecreet, zijn gemotiveerde standpunt aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen negentig dagen na de ontvangst van de aanmaning of de beslissing van de OVAM over de aard en de ernst van de verontreiniging.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de saneringsplichtige persoon voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 23, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 23, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt.
```

### flemish-vlarebo-2007 p-063c24b0f5dccc09772e2a04 (cited by lk-ac42b996-1c1b-4223-b5a4-e64be51970d6)

```text
De vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren die krachtens artikel 53 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die op basis van het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring door de OVAM werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-2e888de406db92d0e9b150a9 (context by lk-ac42b996-1c1b-4223-b5a4-e64be51970d6)

```text
De volgende kosten die rechtstreeks betrekking hebben op de uitvoering van de bodemsaneringswerken komen in aanmerking voor cofinanciering :
1° de kosten van de uitvoering van de bodemsaneringsconcepten en bodemsaneringstechnieken;
2° de kosten van de milieukundige begeleiding van de bodemsaneringswerken;
3° de kosten van werken en maatregelen die noodzakelijk zijn voor de uitvoering van de bodemsaneringswerken.
Alleen kosten van bodemsaneringswerken die na 31 december 2015 zijn uitgevoerd en waarvan de facturen dateren van minder dan twee jaar voor de datum van ontvangst van de aanvraag tot cofinanciering door de OVAM, komen in aanmerking voor cofinanciering.
Voor een gemengde bodemverontreiniging komen alleen de kosten van bodemsaneringswerken die betrekking hebben op het deel van de gemengde bodemverontreiniging dat voor 29 oktober 1995 tot stand gekomen is, in aanmerking voor cofinanciering.
```

### flemish-vlarebo-2007 p-7c21b9303488b3b4e7943c64 (context by lk-ac621a39-b97f-40f8-aa69-8ca5ba109d29, lk-ebb0ae00-a425-467a-a9f9-4d3ad9ebd343)

```text
- Luchtvaartterrein;
- Industriestortgebied;
- Bezinkingsgebied;
- Transportzone;
- Gemengd gemeenschapsvoorzienings- en dienstverleningsgebied, andere dan scholen en kinderspeelterreinen;
- Gebied voor kerninstallatie;
- Stortgebied;
- Wetenschapspark;
- Reservegebied voor ambachtelijke uitbreiding;
- Reservegebied voor beperkte industriële uitbreiding;
- Reservegebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen;
- Reservegebied voor beperkte industriële uitbreiding;
-Ermee vergelijkbare, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening.
(1) Volgens artikel 6 van de bijzondere voorschriften van het gewestplan Antwerpen is het gebied dat als geen oeverstrook met bijzondere bestemming is aangeduid, bestemd voor de heraanleg van kaaien. Buurtrecreatie, toeristische activiteiten en havenactiviteiten kunnen er samengaan. Alleen werkzaamheden en handelingen die daarmee verband houden, zijn er toegestaan.
Art. 3. Voor een grond die in een bufferzone gelegen is, wordt de bodemsaneringsnorm bepaald op basis van de bodemsaneringsnormen van de gronden die aan de bufferzone grenzen. Bij de berekening van de bodemsaneringsnormen wordt rekening gehouden met de gehaltes aan klei en organisch materiaal en de pH-KCl van de grond in de bufferzone. Na de berekening geldt de strengste bodemsaneringsnorm van de gronden die aan de bufferzone grenzen als bodemsaneringsnorm voor de grond in de bufferzone.
Art. 4. De onderstaande bestemmingen die in overdruk op de plannen van aanleg of de ruimtelijke uitvoeringsplannen worden weergegeven, worden beoordeeld krachtens deze bijlage op basis van de bestemming, bepaald door de grondkleur:
- Landschappelijk waardevol gebied;
- Ontginningsgebied;
- Uitbreiding van ontginningsgebied;
- Opspuitings- en ontginningsgebied;
```

### flemish-vlarebo-2007 p-d4d36ee8808c791007c86619 (cited by lk-ac621a39-b97f-40f8-aa69-8ca5ba109d29, lk-ebb0ae00-a425-467a-a9f9-4d3ad9ebd343)

```text
- Reservegebied voor ontginning;
- Tijdelijk ontginningsgebied;
- Kleiontginningsgebied;
- Kleinontginningsreservegebied;
- Renovatiegebied;
- Onverstromingsgebied;
- Opspuitingsgebied;
- Revervatie- en erfdienstbaarheidsgebieden.
Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones.
Art. 5. alle gronden die niet onder de eerder genoemde bestemmingen ressorteren, worden beoordeeld op basis van de functies die de bodem er vervult. Op basis van de beoordeling van die functie wordt de grond in kwestie ingedeeld onder een van de bestemmingstype, vermeld in artikel 2.
Art. 6. De waterwingebieden, en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones, worden volledig in bestemmingstype I ingedeeld.
Art. 7. § 1. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype III, IV of V worden ingedeeld, maar die feitelijk als landbouwgrond worden gebruikt, worden beoordeeld alsof ze in bestemmingstype II ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-81a9c9b89244205e13290fee (context by lk-ac621a39-b97f-40f8-aa69-8ca5ba109d29, lk-ebb0ae00-a425-467a-a9f9-4d3ad9ebd343)

```text
§ 2. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype IV of V worden ingedeeld, maar die feitelijk voor bewoning worden gebruikt, worden beoordeeld alsof ze in bestemmingstype III ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-190e473b2c77fe39c29bc926 (context by lk-ac88b3b7-a466-4243-b583-99b86c65f8e7, lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :
1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;
2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;
3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-2bd4eaeb9b52bfb1552de0d6 (cited by lk-ac88b3b7-a466-4243-b583-99b86c65f8e7, lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
In afwijking van artikel 161, § 2, en artikel 162 is het gebruik van bodemmaterialen als bodem binnen een kadastrale werkzone toegestaan onder de volgende voorwaarden :
1° bodemmaterialen met concentraties van stoffen die lager zijn dan of gelijk zijn aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, kunnen binnen de kadastrale werkzone vrij worden gebruikt;
2° bodemmaterialen met concentraties van stoffen die hoger zijn dan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, of waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in de voormelde bijlage IV, kunnen binnen de kadastrale werkzone gebruikt worden onder de volgende voorwaarden :
a) het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;
b) de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op;
c) de bodemmaterialen worden gebruikt conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-f827bd794bd26d7d207b97fa (cited by lk-ac88b3b7-a466-4243-b583-99b86c65f8e7, lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
Met behoud van de toepassing artikel 164 kunnen bodemmaterialen alleen als bodem worden gebruikt binnen een kadastrale werkzone onder de volgende twee voorwaarden :
1° het gehalte aan stenen en steenachtig materiaal dat niet van nature aanwezig is, bedraagt maximaal vijfentwintig massaprocent;
2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-31a7c23e2c6b78c388223247 (context by lk-ac88b3b7-a466-4243-b583-99b86c65f8e7, lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
Een zone voor gebruik ter plaatse wordt afgebakend conform een code van goede praktijk. De code van goede praktijk om een zone af te bakenen voor gebruik ter plaatse, wordt op voorstel van de OVAM vastgesteld door de minister.
Een zone voor gebruik ter plaatse kan worden afgebakend voor :
1° de aanleg of het herstel van nutsleidingen;
2° het herstel van oevers en dijkprofielen;
3° het gebruik van uitgegraven teelaarde in vergunde ontginningen;
4° het herstel van stranden en duinen na noodweer;
5° archeologisch onderzoek.
```

### flemish-vlarebo-2007 p-3f20b21dea9a08b99e90694a (context by lk-cb0eb8a2-1c80-42ff-b3c4-f18f7c35c55c, lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (cited by lk-cb0eb8a2-1c80-42ff-b3c4-f18f7c35c55c, lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (context by lk-cb0eb8a2-1c80-42ff-b3c4-f18f7c35c55c, lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-a8969f1c5ffec58f557c8391 (context by lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :
1° het tijdstip van de verwerving;
2° vermeldingen of aanwijzingen in de aankoopakte;
3° de hoedanigheid van de eigenaar;
4° de ervaring of beroepskennis van de eigenaar;
5° de aard, de zintuiglijke waarneembaarheid of de algemene bekendheid van de bodemverontreiniging;
6° de aard van de inrichting die aanleiding heeft gegeven tot de bodemverontreiniging;
7° de toestand van en de voorkennis over de verontreinigde grond;
8° beschikbare documenten met betrekking tot de verontreinigde grond;
9° de verwerving van de verontreinigde risicogrond zonder oriënterend bodemonderzoek op grond van artikel 102, § 1, derde lid, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-402347c1d482ed3b0251cdc7 (cited by lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920)

```text
De persoon, vermeld in artikel 11 van het Bodemdecreet, bezorgt zijn gemotiveerd standpunt tot vrijstelling van de plicht als vermeld in artikel 12 van het Bodemdecreet aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen een termijn van negentig dagen na ontvangst van de brief van de OVAM waarin hem wordt gewezen op zijn zelfstandige verplichting om een beschrijvend bodemonderzoek uit te voeren of om tot bodemsanering over te gaan.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de persoon, vermeld in artikel 11 van het Bodemdecreet, voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 12, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 12, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerd standpunt.
```

### flemish-vlarebo-2007 p-a357403f827100c18cab4487 (context by lk-cc821e01-60b8-4052-ab29-9a9380ea16b2)

```text
De minister stelt het percentage van de cofinanciering vast.
Het percentage van de cofinanciering bedraagt minimaal 20 % en maximaal 80 %.
De minister kan in het percentage van de cofinanciering variëren naargelang de begunstigde al dan niet een onderneming of van saneringsplicht vrijgesteld is.
```

### flemish-vlarebo-2007 p-4f75fd3a479c01da0d51a58c (cited by lk-cc821e01-60b8-4052-ab29-9a9380ea16b2)

```text
De OVAM onderzoekt de ontvankelijkheid van de aanvraag. Als de OVAM oordeelt dat de aanvraag ontvankelijk is, neemt de administrateur-generaal van de OVAM na onderzoek en beoordeling van het aanvraagdossier een beslissing over de aanvraag tot cofinanciering.
De cofinancieringsbeslissing bevat in ieder geval de volgende elementen :
1° het percentage van de cofinanciering dat van toepassing is op het moment van de beslissing tot cofinanciering;
2° het bedrag van de cofinanciering.
Het uit te betalen bedrag van de cofinanciering wordt berekend door het toepasselijke percentage van de cofinanciering te vermenigvuldigen met de kosten die in aanmerking komen voor cofinanciering en die opgenomen zijn in de facturen die beantwoorden aan de vereisten, vermeld in artikel 54/6, tweede lid, 4°.
Het gecumuleerde bedrag van de cofinanciering voor de bodemsaneringswerken voor dezelfde bodemverontreiniging, dat toegekend wordt aan een begunstigde, kan niet meer dan 300.000 euro bedragen.
```

### flemish-vlarebo-2007 p-014281d056adf22a82f4d7b6 (context by lk-cc821e01-60b8-4052-ab29-9a9380ea16b2)

```text
De begunstigde van cofinanciering kan voor de uitvoering van bodemsaneringswerken voor verschillende bodemverontreinigingen een aanvraag tot cofinanciering indienen bij de OVAM en cofinanciering ontvangen. In ieder geval kan over een periode van drie kalenderjaren het gecumuleerde bedrag van toegekende cofinanciering aan een begunstigde niet meer dan 300.000 euro bedragen.
Als de begunstigde een onderneming is, geldt ook als voorwaarde dat het de-minimisplafond op elk moment moet worden gerespecteerd, met behoud van de toepassing van artikel 5, derde lid, van verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun.
```

### flemish-vlarebo-2007 p-ab2558b6b1938b7455993fdc (context by lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0)

```text
§ 2. De OVAM stelt de opdrachtgever van het bodemsaneringsproject in kennis van de beslissing over het opleggen van aanvullingen op of wijzigingen aan het bodemsaneringsproject.
```

### flemish-vlarebo-2007 p-77998c50b6b7b940c7ccf92c (cited by lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0)

```text
De overdrager of in voorkomend geval de gemandateerde bezorgt zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet aan de OVAM.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, van toepassing is. De OVAM stelt de overdrager of de gemandateerde binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt in kennis van haar beslissing.
```

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (context by lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-c291e6e0fa839e4a512a9b43 (context by lk-dbc794ce-892f-4161-85cc-04ae8c833f57)

```text
§ 1. Voordat de bodemmaterialen worden verplaatst, vraagt de uitvoerder van de werken een grondverzettoelating aan bij de erkende bodembeheerorganisatie, waaraan de startdatum van de werken is gemeld.
De erkende bodembeheerorganisatie beoordeelt het beoogde gebruik van de bodemmaterialen volgens het kwaliteitsborgingssysteem van de erkende bodembeheerorganisaties.
Als de bodematerialen voldoen voor het beoogde gebruik, staat de erkende bodembeheerorganisatie toe dat de bodemmaterialen verplaatst worden naar de plaats van gebruik en reikt ze binnen vijf werkdagen na de ontvangst van de aanvraag een grondverzettoelating uit. In geval van beroep tegen de conformverklaring van het technisch verslag conform artikel 188, tweede lid, wordt de termijn opgeschort.
```

### flemish-vlarebo-2007 p-fcd344d321691957008896b5 (cited by lk-dbc794ce-892f-4161-85cc-04ae8c833f57)

```text
§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de verwijzing naar de conformverklaring, als die aanwezig is;
4° de datum van transport van de bodemmaterialen;
5° de plaats van oorsprong van de bodemmaterialen;
6° de plaats van bestemming van de bodemmaterialen;
7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
De tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie meldt de ontvangst van de bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-e5e98eef7c06a9d9ab5010b8 (context by lk-dbc794ce-892f-4161-85cc-04ae8c833f57)

```text
§ 3. Voor het transport van bodemmaterialen naar andere bestemmingen dan de bestemmingen, vermeld in paragraaf 1 en 2, meldt de uitvoerder van de werken het volume en de kwaliteit van dat transport aan een erkende bodembeheerorganisatie, om een gesloten volumebalans van de bodemmaterialen te kunnen opmaken.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-dbc794ce-892f-4161-85cc-04ae8c833f57)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-dbc794ce-892f-4161-85cc-04ae8c833f57)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-dbc794ce-892f-4161-85cc-04ae8c833f57)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-268a926d5ed17ad29ad4e22e (context by lk-df50f958-d21b-4b53-8ddb-1e20a6504e10)

```text
Het bedrag van de financiële zekerheid wordt door de OVAM vastgesteld op basis van een door haar goedgekeurde raming van de kosten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
De OVAM kan een lager bedrag dan vermeld in het eerste lid aanvaarden op basis van elementen die de zekerheidsteller aanbrengt om te motiveren dat het risico dat de OVAM de financiële zekerheid moet aanspreken beperkt is.
De OVAM kan een hoger bedrag dan vermeld in het eerste lid vaststellen op basis van een inschatting van de risico's dat de gekozen techniek om de bodemverontreiniging te behandelen niet of in onvoldoende mate leidt tot het realiseren van de doelstellingen van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-5b626190e0ed247c9d1224a8 (cited by lk-df50f958-d21b-4b53-8ddb-1e20a6504e10)

```text
De looptijd van de financiële zekerheid moet minstens de duurtijd dekken van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
```

### flemish-vlarebo-2007 p-a32f04c7e54d98cff270adaa (context by lk-df50f958-d21b-4b53-8ddb-1e20a6504e10)

```text
Op eerste verzoek bezorgen alle diensten van de Vlaamse overheid, de gemeenten en provincies met het oog op het beheer van het Grondeninformatieregister alle nuttige gegevens aan de OVAM en aan de bodemsaneringsdeskundige die handelt in opdracht van de OVAM. Onderafdeling II. Toegankelijkheid van het Grondeninformatieregister
```

### flemish-vlarebo-2007 p-3b545c5a75a251d7a694531b (context by lk-dff48a2d-e2f0-494e-9524-62a99f351697)

```text
...
```

### flemish-vlarebo-2007 p-71ac7ad8dbf2b217fbe8d3f9 (cited by lk-dff48a2d-e2f0-494e-9524-62a99f351697)

```text
Als de overdrager van een risicogrond voor een bepaalde bodemverontreiniging krachtens artikel 105, § 1, 2° of 3°, of krachtens artikel 110, § 1,2° of 3°, van het Bodemdecreet vrijstelling van de saneringsplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver of de volgende verwervers als voldaan is aan de drie volgende voorwaarden :
1° de verwerver of zijn rechtsvoorganger heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de verontreiniging is niet tot stand gekomen tijdens een periode dat de verwerver of zijn rechtsvoorganger eigendoms- of gebruiksrechten op de grond had;
3° de verwerver heeft op het moment dat de overdracht van de grond plaatsvindt, geen eigendomsrechten op de grond.
```

### flemish-vlarebo-2007 p-14fb4e141d5367df71c26052 (context by lk-dff48a2d-e2f0-494e-9524-62a99f351697)

```text
...
```

### flemish-vlarebo-2007 p-1d514fb750a7da766f1994ea (context by lk-f4b8fcc2-7c94-40ed-9143-f6b9864d874c)

```text
Binnen de perken van de beschikbare begrotingskredieten kan de administrateur-generaal van de OVAM op aanvraag cofinanciering toekennen aan de personen, vermeld in artikel 54/2, voor de uitvoering van bodemsaneringswerken als vermeld in artikel 54/3.
De cofinanciering wordt toegekend met inachtneming van de verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun.
```

### flemish-vlarebo-2007 p-f656a73c5cf267456112483f (cited by lk-f4b8fcc2-7c94-40ed-9143-f6b9864d874c)

```text
De volgende personen komen in aanmerking voor cofinanciering :
1° de eigenaar van de grond waarop de bodemverontreiniging tot stand gekomen is, op voorwaarde dat hij vóór 1 juni 2008 eigenaar van de grond is geworden;
2° een vroegere eigenaar van de grond waarop de bodemverontreiniging tot stand gekomen is, op voorwaarde dat hij vóór 1 juni 2008 eigenaar van de grond is geworden en mits voldaan is aan één van de volgende voorwaarden :
a) als het gaat om een risicogrond : hij heeft in de hoedanigheid van eigenaar-overdrager van die grond jegens de OVAM de verbintenis aangegaan tot uitvoering van bodemsaneringswerken voor die bodemverontreiniging;
b) als het gaat om een niet-risicogrond : hij voert de bodemsaneringswerken uit waartoe hij verplicht is krachtens het Bodemdecreet;
3° de eigenaar die na 31 maart 2019 de grond waarop de bodemverontreiniging tot stand gekomen is, heeft verworven van een eigenaar als vermeld in punt 1° en 2°, die met toepassing van het tweede lid, 1° tot en met 3°, niet van cofinanciering uitgesloten is, als hij overeenkomstig het Bodemdecreet en dit besluit tegenover de OVAM de verbintenis is aangegaan tot uitvoering van de bodemsaneringswerken voor die bodemverontreiniging;
4° de eigenaar die bij beslissing of van rechtswege vrijgesteld is van saneringsplicht.
De volgende eigenaars, vermeld in het eerste lid, komen niet in aanmerking voor cofinanciering :
1° ...;
2° de eigenaar die zelf of van wie de rechtsvoorganger de bodemverontreiniging heeft veroorzaakt minder dan dertig jaar voor de datum van ontvangst van de ontvankelijke aanvraag tot cofinanciering;
3° de eigenaar ten laste van wie een proces-verbaal of een verslag van vaststelling werd opgesteld wegens schending van het Bodemdecreet of dit besluit;
4° de eigenaar die als onderneming niet voldoet aan de voorwaarden voor de-minimissteunverlening.
```

### flemish-vlarebo-2007 p-482caa96ceb70fe7742c87a3 (context by lk-f4b8fcc2-7c94-40ed-9143-f6b9864d874c)

```text
De uitvoering van bodemsaneringswerken komt in aanmerking voor cofinanciering als aan al de volgende voorwaarden voldaan is :
1° de bodemsaneringswerken worden uitgevoerd op basis van een bodemsaneringsproject of beperkt bodemsaneringsproject waarvoor de OVAM na 31 mei 2008 een conformiteitsattest heeft afgeleverd;
2° de bodemsaneringswerken worden uitgevoerd op kosten van de persoon, vermeld in artikel 54/2, eerste lid;
3° de bodemsaneringswerken hebben betrekking op de volgende aard van bodemverontreiniging :
a) een historische bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat er sprake is van een ernstige bodemverontreiniging;
b) een gemengde bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat conform het Bodemdecreet moet worden overgegaan tot bodemsanering.
De uitvoering van de bodemsaneringswerken, vermeld in het eerste lid, komt niet in aanmerking voor cofinanciering als de werken betrekking hebben op een van de volgende bodemverontreinigingen :
1° een bodemverontreiniging die het gevolg is van de exploitatie van een tankstation of een gasolietank als vermeld in respectievelijk artikel 2, 3°, of artikel 2, 5°, van het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden;
2° een bodemverontreiniging die het gevolg is van een activiteit waarvoor een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, is erkend;
3° een bodemverontreiniging waarvan de bodemsaneringswerken al het voorwerp hebben uitgemaakt van cofinanciering als vermeld in dit besluit of van een andere financiële tegemoetkoming van een overheidsinstantie voor dezelfde kosten als de kosten die op basis van artikel 54/4 in aanmerking komen voor cofinanciering.
```

### flemish-vlarebo-2007 p-ed69c18feee6f9dd2e55d2c9 (context by lk-f5077104-9c32-4cf3-bad8-4e306dddfa4f)

```text
Heptaan
0,5 (d)
1 (d)
Octaan
0,5 (d)
1 (d)
Minerale olie
50(d)
100 (d)
Methyltertiairbutylether
0,02(d)
1 (d)
Polychloorbifenylen (4)
0,011(d)
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de streefwaarden voor de bodemkwaliteit met de kenmerken van de bodem rekening te kunnen houden, worden, behalve voor cadmium en kwik, de streefwaarden voor de bodemkwaliteit omgerekend naar de gemeten gehaltes aan klei en aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen: SW (x) = 100,764 + 0,44*log x
Voor chroom: SW (x, y) = 6,911 + 60,67*log x - 18,54 * log y
Voor koper: SW (x, y) = 10 0,98 + 0,27*log x + 0,169*log y
Voor lood: SW (x, y) = 101,231 + 0,11*log x + 0,5*log y
Voor nikkel: SW (x) = 100,504 + 0,7*log x
```

### flemish-vlarebo-2007 p-2cca5fe81c1c67f60c764283 (cited by lk-f5077104-9c32-4cf3-bad8-4e306dddfa4f)

```text
Voor zink: SW (x, y) = 6,454 + 64,27*log x + 20,85 * log y
Waarbij:
- SW(x): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot de decimaal:
- SW(x,y): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x % en een gehalte aan organisch materiaal van y %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: gehalte aan klei in het monster in %;
- y: gehalte aan organisch materiaal in het monster in %.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1°Het gemeten gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gemeten gehalte aan organisch materiaal ligt tussen 1 % en 10 %.
Als het gemeten gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gemeten gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(2) De streefwaarden voor de bodemkwaliteit voor dichloorbenzeen, trichloorbenzeen, en tetrachloorbenzeen gelden telkens als streefwaarde voor elke isomeer afzonderlijk.
(3) Onder totaal cyanide wordt begrepen: het gehalte aan anorganisch gebonden cyanide dat bestaat uit de som van de gehalten aan het vrije cyanide-ion; aan het complexgebonden en aan het in enkelvoudige metaalcyaniden gebonden cyanide met uitzondering van het in kobaltcomplexen gebonden cyanide en thiocyanaat-ionen.
(4) De zeven indicator-PCB’s (congeneren) zijn PCB28, PCB52, PCB101, PCB118, PCB138, PCB153 en PCB180.
(d) De streefwaarde voor de bodemkwaliteit houdt rekening met de detectielimiet.
```

### flemish-vlarebo-2007 p-904736a7f6c20137a91abee8 (context by lk-f5077104-9c32-4cf3-bad8-4e306dddfa4f)

```text
In de volgende gevallen kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken tijdens de uitvoering van de bodemsaneringswerken geen voorstel tot kleine of grote wijziging of aanvulling bij de OVAM indienen, maar moet hij de voorgestelde aanpassing aanvragen door een nieuw bodemsaneringsproject of een nieuw beperkt bodemsaneringsproject op te stellen :
1° door de voorgestelde aanpassing worden de maatregelen ter behandeling van de bodemverontreiniging, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, in die mate gewijzigd dat een bijkomende vergunning noodzakelijk is;
2° door de voorgestelde aanpassing wordt de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, ingedeeld in een hogere klasse krachtens de bepalingen van het decreet betreffende de omgevingsvergunning;
3° door de voorgestelde aanpassing is voor de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, krachtens de geldende regelgeving een milieueffectrapport of een veiligheidsrapport vereist;
4° de voorgestelde aanpassing heeft betrekking op de lozingswijze of houdt een aanpassing van de emissiegrenswaarden in;
5° door de voorgestelde aanpassing wordt een duidelijk onderscheidbare bodemverontreinigingskern die niet is opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject in de bodemsanering betrokken;
6° door de voorgestelde aanpassing wordt een bodemverontreiniging met verontreinigende stoffen met duidelijk andere stofeigenschappen dan de verontreinigende stoffen die in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject zijn opgenomen, in de bodemsanering betrokken;
7° door de voorgestelde aanpassing worden bijkomende gronden in de bodemsanering betrokken zonder dat het akkoord van de eigenaars en gebruikers van die gronden werd verkregen.
```

### flemish-vlarebo-2007 p-4904b2337effea02cafe27ec (context by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
De minister bepaalt welke kennisgevingen, meldingen, verzendingen en procedures in het kader van het Bodemdecreet en dit besluit digitaal kunnen worden gedaan of verlopen conform de regels die hij vaststelt.
```

### flemish-vlarebo-2007 p-db81d485ae02e4900589b970 (cited by lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d)

```text
Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :
1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) de mate waarin de decretale doelstellingen behaald worden;
b) de totale vuilvrachtvermindering;
c) de rechtstreekse emissie naar andere milieucompartimenten;
d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;
2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) het verbruik van grondstoffen en gerecycleerde materialen;
b) de productie van niet-herbruikbaar afval tijdens de sanering;
3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :
a) de mogelijke hinder voor de omgeving tijdens de sanering;
b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;
c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;
d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging.
```

### flemish-vlarebo-2007 p-5b3997170ee9cfef5e708127 (cited by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt.
```

### flemish-vlarebo-2007 p-e50149cf17823eb94175777e (cited by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
§ 2. De studie van de ontvangende grond bepaalt op basis van de kenmerken van de ontvangende grond de kenmerken waaraan de aangevoerde bodemmaterialen moeten voldoen opdat het gebruik ervan als bodem geen bijkomende verontreiniging in het grondwater veroorzaakt en mogelijke blootstelling aan de verontreinigende stoffen geen bijkomend risico oplevert op de ontvangende grond.
De studie van de ontvangende grond voor de opvulling van een groeve, graverij, uitgraving of andere put, opgemaakt in opdracht van de exploitant of eigenaar, vormt onderdeel van de vergunningsaanvraag voor de inrichting, vermeld in rubriek 60 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. In de studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
```

### flemish-vlarebo-2007 p-0dfbed23beb1fdb6b44613b8 (cited by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
§ 3. De studie van de ontvangende grond bevat al de volgende gegevens :
1° de identificatie van de ontvangende grond;
2° de identiteit van de eigenaar, de exploitant en de gebruiker van de ontvangende grond;
3° de voorwaarden waaronder de te aanvaarden bodemmaterialen op de ontvangende grond kunnen worden gebruikt.
```

### flemish-vlarebo-2007 p-c9781992a08b361cbe2e1c2c (context by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
Voor het gebruik van bodemmaterialen als bodem conform artikel 161, § 2, wordt een studie van de ontvangende grond opgemaakt.
```

### flemish-vlarebo-2007 p-0cd6e0f9ce2f1ef2ee74479a (cited by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
De verplichting om de studie van de ontvangende grond op te maken berust bij de eigenaar, de exploitant of de gebruiker van de ontvangende grond, die opdracht heeft gegeven tot het gebruik van de bodemmaterialen op de ontvangende grond.
```

### flemish-vlarebo-2007 p-076afcae3964e32dd8156f0e (cited by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
De studie van de ontvangende grond wordt opgemaakt voordat de bodemmaterialen op de ontvangende grond gebruikt worden.
```

### flemish-vlarebo-2007 p-ffd2c1bd1894b612c1eaa928 (context by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;
17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;
18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt.
```

### flemish-vlarebo-2007 p-2cbe065bf1affb44895dc88f (context by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
§ 3. In afwijking van paragraaf 1 en 2 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken als bodem, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-219013ce0d38d0a56b7e895d (cited by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
§ 4. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag.
Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond.
De reinigbaarheid, vermeld in paragraaf 2, 5°, laatste zin, en de valorisatie, vermeld in paragraaf 3, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-83846491dcfa1a85922a79e5 (context by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
§ 1. De grondverzettoelating wordt opgemaakt door een erkende bodembeheerorganisatie. De grondverzettoelating kan ook worden opgemaakt door een erkende tussentijdse opslagplaats, een erkend grondreinigingscentrum of een erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, telkens voor de bodemmaterialen die de opslagplaats, het grondreinigingscentrum of de inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-0dc5d2da1117dc2417ab58b6 (context by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
Een bodemsaneringsproject bevat minstens de volgende gegevens :
1° een niet-technische samenvatting van het bodemsaneringsproject;
2° de volgende identificatiegegevens :
a) de identificatie van de te saneren gronden waarop het bodemsaneringsproject betrekking heeft;
b) de identificatie van de gronden waarop werken noodzakelijk zijn om de bodemsanering uit te voeren, inclusief de coördinaten van hun eigenaar en gebruiker en, indien van toepassing, de coördinaten van de vereniging van mede-eigenaars;
3° de volgende specifieke informatie in geval van :
a) een gefaseerd bodemsaneringsproject : de motivatie waarom een gefaseerd bodemsaneringsproject wordt opgesteld;
b) aanvullingen op of wijzigingen aan het bodemsaneringsproject : de aanvullingen op of wijzigingen aan het bodemsaneringsproject;
c) een nieuw bodemsaneringsproject : de motivatie waarom een nieuw bodemsaneringsproject wordt opgesteld;
4° een overzicht van de verontreinigingstoestand en de eventueel uitgevoerde maatregelen en pilootproeven :
a) de resultaten van de relevante oriënterende en beschrijvende bodemonderzoeken, beschrijvende bodemonderzoeken of waterbodemonderzoeken die in voorkomend geval geactualiseerd werden;
b) de resultaten van de andere maatregelen, vermeld in hoofdstuk VI van Titel III van het Bodemdecreet, die in voorkomend geval genomen werden, voor zover die een impact hebben op het bodemsaneringsproject;
c) de resultaten van de pilootproeven die in voorkomend geval werden uitgevoerd;
5° de volgende informatie over de behandeling van de bodemverontreiniging en de eventuele nazorg :
a) wat de technische mogelijkheden betreft om de bodemverontreiniging te behandelen :
1) de verschillende technische mogelijkheden om de bodemverontreiniging te behandelen en de resultaten van de eventueel uitgevoerde onderzoeken naar de haalbaarheid van die technische mogelijkheden;
2) een raming van de kostprijs van die technische mogelijkheden;
3) een aanduiding van de impact van die technische mogelijkheden op het leefmilieu en van de resultaten waartoe ze zullen leiden, rekening houdend met de bepalingen van artikel 10 of 21 van het Bodemdecreet en met de eventuele beperkingen die ze zullen meebrengen bij het toekomstige gebruik van de verontreinigde gronden;
4) een afweging van de in overweging genomen relevante technische mogelijkheden om de beste beschikbare techniek voor te stellen overeenkomstig artikel 48;
b) de maatregelen die de opsteller van het bodemsaneringsproject voorstelt te nemen overeenkomstig artikel 10 of 21 van het Bodemdecreet, en de termijnen waarbinnen die maatregelen zullen worden genomen;
```

### flemish-vlarebo-2007 p-947aa2e237806c240ebe27e1 (cited by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
In afwijking van artikel 161 en 162 kunnen bodemmaterialen binnen een zone voor gebruik ter plaatse gebruikt worden conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een zone voor gebruik ter plaatse wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-6f9e2d6cd038742a69808c0e (context by lk-fe42950a-a033-4972-a2bf-87fee35d18c0)

```text
§ 1. Bodemmaterialen die concentraties van stoffen bevatten die lager zijn dan of gelijk zijn aan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, kunnen worden gebruikt voor bouwkundig bodemgebruik of in een vormvast product.
```

### flemish-vlarebo-2007 p-626b95a9c550efcb30e39df0 (context by lk-fedc9f3c-ae56-4adf-9b9d-79917a764782)

```text
§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd.
```

### flemish-vlarebo-2007 p-2ca687835df7a3441098758f (cited by lk-fedc9f3c-ae56-4adf-9b9d-79917a764782)

```text
De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend.
In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :
1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;
2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving.
Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
```

### flemish-vlarebo-2007 p-a9824cc2f66aeabcc6d595d4 (context by lk-fedc9f3c-ae56-4adf-9b9d-79917a764782)

```text
Het beperkt bodemsaneringsproject bevat minstens de volgende gegevens :
1° een niet-technische samenvatting van het beperkt bodemsaneringsproject;
2° de volgende identificatiegegevens :
a) de identificatie van de te saneren gronden waarop het beperkt bodemsaneringsproject betrekking heeft;
b) de identificatie van de gronden waarop werken noodzakelijk zijn om de bodemsanering uit te voeren, inclusief de coördinaten van hun eigenaar en gebruiker en, indien van toepassing, de coördinaten van de vereniging van mede-eigenaars;
3° de volgende specifieke informatie in geval van :
a) een gefaseerd beperkt bodemsaneringsproject : de motivatie waarom een gefaseerd beperkt bodemsaneringsproject wordt opgesteld;
b) aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject : de aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject;
c) een nieuw beperkt bodemsaneringsproject : de motivatie waarom een nieuw beperkt bodemsaneringsproject wordt opgesteld;
4° als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 4.3.2, § 2bis, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r-screeningnota moet worden opgesteld: een project-m.e.r.-screeningnota waarin voor de voormelde voorgenomen activiteiten wordt aangegeven of er aanzienlijke effecten voor mens en milieu te verwachten zijn;
5° een overzicht van de verontreinigingstoestand en andere randvoorwaarden :
a) de resultaten van de relevante oriënterende en beschrijvende bodemonderzoeken, beschrijvende bodemonderzoeken of waterbodemonderzoeken die in voorkomend geval geactualiseerd werden;
b) de resultaten van de andere maatregelen, vermeld in hoofdstuk VI van Titel III van het Bodemdecreet, die in voorkomend geval genomen werden, voor zover die een impact hebben op het beperkt bodemsaneringsproject;
c) de resultaten van de pilootproeven die in voorkomend geval werden uitgevoerd;
6° de volgende informatie over de behandeling van de bodemverontreiniging en de eventuele nazorg :
a) wat de technische mogelijkheden betreft om de bodemverontreiniging te behandelen :
1) de verschillende relevante technische mogelijkheden om de bodemverontreiniging te behandelen en de resultaten van de eventueel uitgevoerde onderzoeken naar de haalbaarheid van die technische mogelijkheden;
2) een raming van de kostprijs van die technische mogelijkheden;
3) een aanduiding van de impact van die technische mogelijkheden op het leefmilieu en van de resultaten waartoe ze zullen leiden, rekening houdend met de bepalingen van artikel 10 of 21 van het Bodemdecreet en met de eventuele beperkingen die ze zullen meebrengen bij het toekomstig gebruik van de verontreinigde gronden;
4) een afweging van de in overweging genomen relevante technische mogelijkheden om de beste beschikbare techniek voor te stellen overeenkomstig artikel 48;
```

### flemish-vlarebo-2007 p-de52515231a2a62347fb428d (context by lk-fedc9f3c-ae56-4adf-9b9d-79917a764782)

```text
Het bodemsaneringsproject is onontvankelijk als de kennisgeving van het bodemsaneringsproject niet conform de bepalingen van artikel 77 is.
Het bodemsaneringsproject is onvolledig als het bodemsaneringsproject niet minstens de gegevens, vermeld in artikel 78, bevat.
```

### flemish-vlarebo-2007 p-d25cd3f70b4dbbe9a3fa3f21 (cited by lk-fedc9f3c-ae56-4adf-9b9d-79917a764782)

```text
De kennisgevingsverplichting, vermeld in artikel 81, geldt niet ten aanzien van de eigenaars en gebruikers waarvan het gedagtekende en ondertekende akkoord of de gedagtekende en ondertekende bezwaren of opmerkingen opgenomen zijn in het bodemsaneringsproject.
```

### flemish-vlarebo-2007 p-3bb27925108229a86fb609af (context by lk-fedc9f3c-ae56-4adf-9b9d-79917a764782)

```text
De OVAM onderzoekt de ontvankelijkheid en de volledigheid van het beperkt bodemsaneringsproject. Als de OVAM van oordeel is dat het beperkt bodemsaneringsproject onontvankelijk of onvolledig is, deelt ze die beslissing aan de opdrachtgever van het beperkt bodemsaneringsproject mee binnen een termijn van dertig dagen na ontvangst van het beperkt bodemsaneringsproject en het schriftelijk akkoord van de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren.
```

### flemish-vlarebo-2007 p-682a9e55e9049414fa092eea (context by lk-ff308850-23bc-4b9e-999d-6bcc9922027f)

```text
140
140
300
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de bodemsaneringsnormen rekening te kunnen houden met de kenmerken van de bodem, worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen voor bestemmingstype I en II: BSN (x) = 19,82 + 38,18 * log(x)
Voor cadmium voor bestemmingstype I en II: BSN (z) = 2*10(-0,17*(5-z))
Voor koper voor bestemmingstype I en II: BSN (x, y, z) = 0,67082* ((38,8 + 3,5 * z) * x + (22,1 + 23,5*z)* y)0,77
Voor koper voor bestemmingstype III:BSN (x, y, z) = 0,84115* ((38,8 + 3,5*z)* x + (22,1 + 23,5* z)* y)0,81
Voor zink voor bestemmingstype I, II en III: BSN (x, y, z) = 0,164714* ((38,8 + 3,5*z) * x + (22,1 + 23,5 * z) * y)1,13
waarbij:
- BSN(x): bodemsaneringsnorm bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(z): bodemsaneringsnorm met een pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(x,y,z): bodemsaneringsnorm bij een gehalte aan klei van x %, gehalte aan organisch materiaal van y % en met pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: het gehalte aan klei in het monster in %;
- y: het gehalte aan organisch materiaal in het monster in %;
- z: de pH-KCl van het monster.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1° Het gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gehalte aan organisch materiaal ligt tussen 1 % en 10 %;
3° De pH-KCl ligt tussen 4 en 7.
```

### flemish-vlarebo-2007 p-1c5868c4e981ff95882954dd (cited by lk-ff308850-23bc-4b9e-999d-6bcc9922027f)

```text
Als het gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
Als de pH-KCl lager is dan 4, dan wordt gerekend met een veronderstelde pH-KCl van 4. Is de pH-KCl hoger dan 7, dan wordt gerekend met een veronderstelde pH-KCl van 7.
Als de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype I, II of III na omrekening naar het gehalte aan klei, organisch materiaal en pH-KCl in het te toetsen monster hoger is dan de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype IV wordt de omgerekende bodemsaneringsnorm gelijkgesteld met de bodemsaneringsnorm voor het vaste deel van de aard voor bestemmingstype IV.
(2) Chroom is genormeerd op basis van drie-waardig chroom. Als er aanwijzingen zijn dat chroom in de vorm van zes-waardig chroom in de bodem aanwezig is, kunnen deze getallen niet meer worden gebruikt en moet een afzonderlijke risico-evaluatie worden uitgevoerd.
(3) Om bij het toetsen van de gemeten concentraties van monocyclische aromatische koolwaterstoffen, gechloreerde koolwaterstoffen, trimethylbenzenen, en de overige organische verbindingen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gehalte aan organisch materiaal in het te toetsen monster. Met uitzondering van benzeen in bestemmingstype I, II, III en IV gebeurt dat op basis van de formule:
BSN (y) = BSN (t) * y/2
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
- BSN(t): bodemsaneringsnorm, vermeld in de tabel;
- y: gehalte aan organisch materiaal in het monster in %.
De formule mag alleen worden gehanteerd op voorwaarde dat het gehalte aan organisch materiaal ligt tussen 1% en 10 %. Als het gehalte aan organisch materiaal lager is dan 1 %, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(4) Voor de isomeren van dichloorbenzeen moet aan de volgende aanvullende voorwaarde voldaan zijn:
1,2-dichloorbenzeen/bodemsaneringsnorm (1,2) + 1,3-dichloorbenzeen/bodemsaneringsnorm (1,3) ? 1
Waarbij 1,2-dichloorbenzeen, respectievelijk 1,3-dichloorbenzeen gelezen moet worden als de gemeten concentratie 1,2-dichloorbenzeen, respectievelijk de gemeten concentratie 1,3-dichloorbenzeen en bodemsaneringsnorm (1,2), respectievelijk bodemsaneringsnorm (1,3) als de bodemsaneringsnorm voor 1,2-dichloorbenzeen respectievelijk 1,3-dichloorbenzeen die behoort bij het relevante bodembestemmingstype.
(5) De bodemsaneringsnormen voor trichloorbenzeen en tetrachloorbenzeen gelden telkens voor de som van de isomeren.
(6) Om bij het toetsen van de concentraties van carcinogene gechloreerde koolwaterstoffen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gemeten gehalte aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de formule:
BSN (y) = BSN (t) * (A + B* y)
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
```

### flemish-vlarebo-2007 p-f4e08f15c54d44f912507579 (context by lk-ff308850-23bc-4b9e-999d-6bcc9922027f)

```text
- BSN (t): bodemsaneringsnorm, vermeld in de tabel
- y: gehalte aan organisch materiaal in het monster in %
De coëfficiënten A en B kunnen afgelezen worden uit de volgende tabel:
Bestemmingstype
I
II
III
IV
V
A
B
A
B
A
B
A
B
A
B
1,2-dichloorethaan
```


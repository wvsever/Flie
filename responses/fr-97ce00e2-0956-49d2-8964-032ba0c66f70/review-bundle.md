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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-02aac12d-12e9-43ee-8f26-25f9a8756907

- inputSha256: `11c806e61dc4ff036ea1ad5cc86351193ecf29db51fbbb1a3b5d15ad7053e01c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context), flemish-heritage-government-decree-2014/p-8ea11c1604ad00e674658a09 (cited), flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02aac12d-12e9-43ee-8f26-25f9a8756907","kind":"financial","title":"Heritage operating subsidy cumulative funding restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten."}],"actor":{"text":"Operating subsidy beneficiary under article 10.1.44","evidenceIds":["e1","e2","e3"]},"action":{"text":"No double subsidization; combined public funding for same activities cannot exceed demonstrated costs; reduce subsidy if cap exceeded and do not cumulate heritage decree premiums, subsidies and fiscal advantages for identical activities, works or services.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 10.1.50. (Codex version 1553525; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-081e43a9-24b2-4594-a56d-278b52ddb770

- inputSha256: `b6c9592c0b685d11763ebe7539074c4c0fc921aa0d5093840de2f587f1203853`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (context), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-081e43a9-24b2-4594-a56d-278b52ddb770","kind":"obligation","title":"Recognised archaeologist: periodic good-practice training","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Attend agency-organised refresher training on the code of good practice.","evidenceIds":["e1","e2"]},"timing":[{"text":"At least once every two years.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-0b160003-a110-4e16-8016-00000000c8c9

- inputSha256: `e432e74a13e1617c7167e80e79250a1ec31f44abcf2ef3c98e67e004c35c3df6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (context), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (cited), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000c8c9","kind":"financial","title":"Human remains archaeology premium suspension and forfeiture","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden."}],"actor":{"text":"Premium awarding authority","evidenceIds":["e1","e2"]},"action":{"text":"Suspend award or payment when beneficiary is accused of participation in cited heritage offence during or after archaeological research; definitive finding of guilt forfeits entitlement and triggers recovery.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.11.9. (Codex version 1456033; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000ccb1

- inputSha256: `03b6915a3f7bf22bc04ce14d0f3ea0f23aceaceb088a737d9cf83af0189f43a2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (context), flemish-heritage-government-decree-2014/p-1c5fe1719a41a30b19368126 (cited), flemish-heritage-government-decree-2014/p-ebe6ac59d8d20add35b3bfae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000ccb1","kind":"obligation","title":"Heritage research premium application core documents","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"2° een beschrijving van de geplande handelingen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"3° een motivering van de geplande handelingen;"}],"actor":{"text":"Research premium applicant","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Submit dossier to agency including completed signed form, description and justification of planned interventions; other required dossier elements remain applicable.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 11.3.8. (Codex version 1497987; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d22d

- inputSha256: `31b6ede4afc838241e0037269885a4c74231e2f1fdc553e234cd21b57d2dfe30`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6990ad8c09d6ebb73e2b4ff1 (context), flemish-heritage-government-decree-2014/p-25754708c1ca94c44241bdb1 (cited), flemish-heritage-government-decree-2014/p-41d72102ebe98881f530324e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d22d","kind":"reference","title":"Heritage enforcement supervisor designation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-25754708c1ca94c44241bdb1","versionId":"1538252","versionStart":"2026-02-06","quote":"Toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld."}],"actor":{"text":"Flemish minister responsible for justice and enforcement","evidenceIds":["e1"]},"action":{"text":"Designate competent heritage supervisors for status under article 22(1) first paragraph of enforcement framework decree on nomination by appointing entity.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 12.3.1. (Codex version 1538252; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d2f2

- inputSha256: `fa6663811681681f5f3610ec2bdb35feb88287547dd9f0d97a9fbdcc22908a45`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d98ebb007273675add6b76fb (context), flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (cited), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d2f2","kind":"threshold","title":"Heritage restoration settlement ratification threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cba319dad494228b7a3cbef5","versionId":"1538255","versionStart":"2026-02-06","quote":"§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister."}],"actor":{"text":"Agency head or delegate; minister","evidenceIds":["e1"]},"action":{"text":"Ratify restoration settlements through agency head or delegate; minister ratifies if estimated financial equivalent of public damage left unrestored exceeds EUR 500,000.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 12.6.1. (Codex version 1538255; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d420

- inputSha256: `a804e711e33ba64ecac9c314fde178361d6da57c0852c60efab4881a218780b5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2a8380afe148dd87f508d443 (context), flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (cited), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d420","kind":"deadline","title":"Unclaimed property removed in heritage restoration","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."}],"actor":{"text":"Bailiff, supervisor or restoration authority","evidenceIds":["e1","e2","e3"]},"action":{"text":"May sell unclaimed stored items after ninety days from removal, or transfer free or destroy if sale impossible; disproportionate storage and disposal costs permit earlier action with reasonable identification and notice efforts. No disposal within fourteen days of copy delivery unless dangerous or perishable substances.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 12.6.4. (Codex version 1538258; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d481

- inputSha256: `e862cf4bd56da2fba8609f7dc4841da75e5d6dd7bc440ed6f585b989a74fedba`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (context), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (cited), flemish-heritage-government-decree-2014/p-1ee2ae6b22200c6ad057c0c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d481","kind":"financial","title":"Municipal share of heritage administrative enforcement receipts","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden."}],"actor":{"text":"Municipality where violation was established","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives 60% of annual proceeds after forced-recovery costs if qualifying municipal, intermunicipal or local police personnel drew up the underlying report.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 12.7.1. (Codex version 1538259; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-0b160003-a110-4e16-8016-00000000d5ad

- inputSha256: `1c2165dcf487db91990ceded395f47d948380128d778829cae586bc4931233ce`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-7e02fb5b4a1c6816165d255c (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (cited), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d5ad","kind":"exception","title":"Heritage call project subsidy public entity exclusion","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f711f36dd8a991feffb13f01","versionId":"1542441","versionStart":"2026-04-15","quote":"De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f711f36dd8a991feffb13f01","versionId":"1542441","versionStart":"2026-04-15","quote":"De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie."}],"actor":{"text":"Minister and project subsidy applicant","evidenceIds":["e1","e2"]},"action":{"text":"Minister may grant call subsidy within budget credits; Belgian state, federal institutions, federated entities and Flemish Government are ineligible except educational institutions.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.3.1. (Codex version 1542441; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-90ee2c92-823b-4c11-9432-62dcd65c0d29

- inputSha256: `00c4f0ccc2cf81804ab9b7a1f784fa34b5635558dbe3e1518e0179c02b402771`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-64a05b61f35f712f41fc4c7b (context), flemish-heritage-decree-2013/p-aa34c82f470db31d95918690 (cited), flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90ee2c92-823b-4c11-9432-62dcd65c0d29","kind":"obligation","title":"Chance archaeological find: preserve and protect the context","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:"},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"in onveranderde toestand bewaren;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"tegen beschadiging of vernieling beschermen;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"toegankelijk maken voor archeologisch onderzoek door het agentschap"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"kan het agentschap de termijn van tien dagen inkorten of verlengen."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"Het agentschap brengt de zakelijkrechthouder en de gebruiker daarvan per beveiligde zending op de hoogte."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst."}],"actor":{"text":"Rights holder, user and finder","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Keep the found goods and context unchanged, protect against damage or destruction and make available for agency investigation.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Chance find described in first paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"For the agency investigation the agency may shorten or extend the ten-day period; it informs the rights holder and user by secured delivery.","evidenceIds":["e5","e6"]},{"text":"After expiry of the applicable period these actors are no longer subject to the archaeological passive-conservation principle for the reported find; this does not establish that all other restrictions on works cease.","evidenceIds":["e7"]}],"timing":[{"text":"Until the tenth day after reporting, subject to adjustment.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Art. 5.1.4; version 1298294 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88

- inputSha256: `6671362155184e5ce32dfde0018225ac916e48cbf554d977c2e4c3c4f4352396`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88","kind":"prohibition","title":"Protected monument demolition prohibition and limited authorisations","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De sloop van een beschermd monument is verboden."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°"}],"actor":{"text":"Persons proposing demolition of a protected monument","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not demolish a protected monument, subject to the specific authorisation routes in article 6.4.7.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The Flemish Government may authorise partial demolition only if it does not substantially impair the heritage value.","evidenceIds":["e2","e4"]},{"text":"Whole demolition may be authorised by the Flemish Government in a modification of definitive protection due to relocation under article 6.2.1, 2°, after the preliminary modification decision.","evidenceIds":["e3","e5"]}],"limitations":["Unreviewed research from archived Art. 6.4.7; version 1349502 (2018-09-06T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4

- inputSha256: `109464eae5f626c5e114d35f942bbebff88ee8c0165a3a1b1f9ec9aad000a690`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-f41e4ae7704834e9f958d4db (context), flemish-heritage-decree-2013/p-999e24ab6265775d3dc191cd (cited), flemish-heritage-decree-2013/p-dc1210efccb8aeeacebd08c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4","kind":"deadline","title":"Archaeological artefact or ensemble: intended removal from Flemish Region","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt minstens dertig dagen voorafgaand aan het buiten het Vlaamse Gewest brengen ervan zijn voornemen daartoe aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"als het buiten het Vlaamse Gewest brengen maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig."}],"actor":{"text":"Rights holder or user of a Flemish-origin archaeological artefact or ensemble","evidenceIds":["e1","e2","e3"]},"action":{"text":"Notify the agency before taking the artefact or ensemble outside the Flemish Region.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Temporary removal for educational, scientific or conservation purposes of at most five years under written agreement; repeat renewals of at most five years exempt from notice.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"At least thirty days before removal.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 5.2.3; version 1298299 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e

- inputSha256: `8a33b30647012a67fe171d438423e83b1b796c8c0df2d42990ec189d4a159093`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context), flemish-heritage-decree-2013/p-f41e4ae7704834e9f958d4db (cited), flemish-heritage-decree-2013/p-999e24ab6265775d3dc191cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e","kind":"deadline","title":"Archaeological artefact or ensemble: change of storage or rights holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt binnen dertig dagen elke wijziging van bewaarplaats of zakelijkrechthouder aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"als de wijziging van bewaarplaats maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig."}],"actor":{"text":"Rights holder or user of a Flemish-origin archaeological artefact or ensemble","evidenceIds":["e1","e2","e3"]},"action":{"text":"Notify the agency of each change in storage location or rights holder.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Storage-location change (not rights-holder change) lasting at most five years for educational, scientific or conservation purposes under written agreement is exempt; agreement renewable in periods of at most five years without notice.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Within thirty days.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 5.2.2; version 1298297 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-c1a8b691-120a-4f41-8d15-9c52b570f735

- inputSha256: `007c1d9a6dfc8601e9f7b21c66ded4f5a34eb4ba811ef682b9c5db4d7ab1e40b`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-3d9c3a88990c3b55cda36e8d (context), flemish-heritage-decree-2013/p-17e4a8abb9f2cbc5ea4d8316 (cited), flemish-heritage-decree-2013/p-e5bb7f691fb449d63069abf8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1a8b691-120a-4f41-8d15-9c52b570f735","kind":"prohibition","title":"Heritage landscape: administrative authority damage restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-17e4a8abb9f2cbc5ea4d8316","versionId":"1298479","versionStart":"2017-01-01","quote":"De administratieve overheid mag geen werkzaamheden en handelingen ondernemen, noch toestemming of een vergunning verlenen voor een activiteit die een erfgoedlandschap geheel of gedeeltelijk kan vernietigen of die een betekenisvolle schade kan veroorzaken aan de erfgoedwaarden ervan."}],"actor":{"text":"Administrative authority","evidenceIds":["e1"]},"action":{"text":"Do not undertake works or acts or grant consent or permit for an activity capable of destroying all or part of a heritage landscape or causing significant damage to its heritage values.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 6.5.3; version 1298479 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732

- inputSha256: `d3167483f58e7d6d9a983bb1a9757302c769666b9d7c32b38e4f6432ce6fb19b`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-653437b95bd7e0368a502bd9 (context), flemish-heritage-decree-2013/p-c76b200a7d9d339d7e7a9254 (cited), flemish-heritage-decree-2013/p-0a639378f8bb2ff0bd4f7a21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732","kind":"obligation","title":"Archaeological investigation and excavation costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c76b200a7d9d339d7e7a9254","versionId":"1257152","versionStart":"2017-02-23","quote":"Tenzij het anders overeengekomen is, worden de kosten van het archeologisch vooronderzoek en de archeologische opgraving gedragen door de aanvrager van de omgevingsvergunning voor stedenbouwkundige handelingen of het verkavelen van gronden zoals bedoeld in artikel 5.4.1 en 5.4.2."}],"actor":{"text":"Applicant for the environmental permit described in articles 5.4.1 and 5.4.2","evidenceIds":["e1"]},"action":{"text":"Bear preliminary archaeological investigation and excavation costs by default.","evidenceIds":["e1"]},"conditions":[{"text":"Permit for urban development works or land subdivision as described in those articles.","evidenceIds":["e1"]}],"exceptions":[{"text":"Parties may agree otherwise.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.3.1; version 1257152 (2017-02-23T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3

- inputSha256: `1af51fc47b8fdbd91cb0e262003a89ad9ef485143381a9fd16b1608f4173ceca`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-64a05b61f35f712f41fc4c7b (context), flemish-heritage-decree-2013/p-aa34c82f470db31d95918690 (cited), flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3","kind":"deadline","title":"Chance archaeological find: reporting within three days","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"Iedereen die, op een ander moment dan bij het uitvoeren van een archeologisch vooronderzoek, een archeologische opgraving of het gebruik van een metaaldetector, een roerend of onroerend goed vindt waarvan hij weet of redelijkerwijs moet vermoeden dat het archeologische erfgoedwaarde heeft, is verplicht daarvan binnen drie dagen aangifte te doen bij het agentschap."}],"actor":{"text":"Finder outside preliminary archaeological investigation, archaeological excavation or metal detector use","evidenceIds":["e1"]},"action":{"text":"Notify the heritage agency of a find known or reasonably suspected to have archaeological heritage value.","evidenceIds":["e1"]},"timing":[{"text":"Within three days.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 5.1.4; version 1298294 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e

- inputSha256: `0d3e731db84717bede4b1af872e768260c879bc77eeba0b97e665d1d6efdf975`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-35145607195754f14c1e5fb1 (context), flemish-heritage-decree-2013/p-affa44fe3469e4c0331bfe43 (cited), flemish-heritage-decree-2013/p-3434fff2be2b2e8ef3b20641 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e","kind":"prohibition","title":"Archaeological artefacts, sites and ensembles: damage prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-affa44fe3469e4c0331bfe43","versionId":"1223510","versionStart":"2016-04-01","quote":"Het is verboden archeologische artefacten, archeologische sites en archeologische ensembles te ontsieren, te beschadigen of te vernielen."}],"actor":{"text":"Persons handling archaeological artefacts, sites or ensembles","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage or destroy them.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.1.1; version 1223510 (2016-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-d32678bd-2572-42d5-a603-1fb05b0a8662

- inputSha256: `df99a1a29a88183f47176a96e7860534a917b3f7b802f14ddf3ebcb8ffcb33ae`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-1fa3d34a6c0cf57977360e8d (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (cited), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d32678bd-2572-42d5-a603-1fb05b0a8662","kind":"prohibition","title":"Movement of immovable-by-destination heritage elements","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-d0b4bff087e168931329fbce","versionId":"1501691","versionStart":"2024-06-01","quote":"De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap."}],"actor":{"text":"Persons moving cultural goods and heritage elements immovable by destination in a protected monument","evidenceIds":["e1"]},"action":{"text":"Obtain agency authorisation before moving such goods.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 6.4.5; version 1501691 (2024-06-01T00:00:00 to ?); batch P1-015 package rq-b393637ee9b3060dd9c6dd5e9594f0bd. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731

- inputSha256: `415a5fbfdcda5e89d6d144ce5d2c6438e6cdcf81f18d63c6cd4389bc60590b21`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-fa4777b5085532e6885425d3 (context), flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (cited), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731","kind":"obligation","title":"Archaeology note submission following preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap."}],"actor":{"text":"Archaeologist authorised by project initiator","evidenceIds":["e1","e2"]},"action":{"text":"Notify the agency or recognised heritage municipality via designated agency digital platform after completing preliminary archaeological investigation.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For parcels across multiple municipalities, submit to agency.","evidenceIds":["e1","e2"]}],"timing":[{"text":"After completion of preliminary investigation.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.8; version 1349473 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e

- inputSha256: `932ba256b16a4057fb2ac834f94d46697283d839cb1ab3994f3dd384e4ab413b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3265583087cc27982e4b2f8c (context), flemish-heritage-government-decree-2014/p-95941c6eabb820cc45d941a7 (cited), flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e","kind":"prohibition","title":"Standalone heritage authorization for listed structural works on protected monuments","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De sloop van een beschermd monument is verboden."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed."}],"actor":{"text":"Person carrying out works on a protected monument","evidenceIds":["e1","e2","e3"]},"action":{"text":"For ordinary listed construction and structural works other than demolition governed by Article 6.4.7, do not commence without authorization from the agency or competent recognized heritage municipality, subject to the conditions and exemption below. The ordinary authorization route does not override the statutory demolition prohibition.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The intervention concerns a protected monument and falls within Article 6.2.4, first paragraph, points 1 or 2, excluding demolition governed by the specific statutory regime.","evidenceIds":["e1","e2","e3","e6"]},{"text":"No environmental permit or separate permit, authorization, consent, exemption or derogation under the cited forest or nature-conservation legislation is required for the intervention.","evidenceIds":["e4"]}],"exceptions":[{"text":"No standalone heritage authorization is required where the specific intervention is expressly exempted in the list attached to an approved Article 8.1.1 management plan.","evidenceIds":["e5"]},{"text":"The separate Article 6.4.7 demolition regime remains applicable: partial demolition may be authorized if heritage value is not substantially impaired; whole demolition of protected property may be authorized in the specified definitive-protection modification for relocation after the preliminary modification decision. The statutory text identifies the Flemish Government; an ordinary authorization or management-plan exemption alone cannot displace this regime. Verify applicable delegation and permit procedure.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Obtain the applicable authorization before commencing the intervention.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 6.2.4. (Codex version 1455973; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","If another permit is required, apply the integrated heritage advice procedure under Heritage Decree Article 6.4.4 paragraphs 2–3 and Heritage Government Decree Article 6.3.1; the absence of a standalone authorization requirement does not remove heritage controls. This record covers only points 1 and 2, not the rest of Article 6.2.4.","For the specific demolition prohibition and statutory exceptions see existing proposition lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88. The identity of any delegated decision-maker must be checked before use."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context by lk-02aac12d-12e9-43ee-8f26-25f9a8756907)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

### flemish-heritage-government-decree-2014 p-8ea11c1604ad00e674658a09 (cited by lk-02aac12d-12e9-43ee-8f26-25f9a8756907)

```text
Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten.
Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen.
Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (context by lk-02aac12d-12e9-43ee-8f26-25f9a8756907)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (context by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:
1° wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;
2° bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;
3° archeologisch onderzoek uitvoeren overeenkomstig de bepalingen van het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk;
4° minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;
5° bij zijn archeologisch onderzoek voldoende toezicht houden op de aspecten van het onderzoek die hij niet zelf uitvoert;
6° als het een natuurlijk persoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over een archeologische opgravingservaring van minimaal een jaar gedurende de afgelopen tien jaar;
7° als het een rechtspersoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over minstens één erkende archeoloog type 1 die beschikt over een opgravingservaring van minstens drie jaar gedurende de afgelopen tien jaar.
```

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (context by lk-0b160003-a110-4e16-8016-00000000c8c9)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (cited by lk-0b160003-a110-4e16-8016-00000000c8c9)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context by lk-0b160003-a110-4e16-8016-00000000c8c9)

```text
...
```

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (context by lk-0b160003-a110-4e16-8016-00000000ccb1)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-1c5fe1719a41a30b19368126 (cited by lk-0b160003-a110-4e16-8016-00000000ccb1)

```text
De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de geplande handelingen;
3° een motivering van de geplande handelingen;
4° een kostenraming;
5° een voorstel van toewijzing van de opdracht, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
6° bij gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen: het actuele kerkenbeleidsplan van de gemeente in kwestie.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-ebe6ac59d8d20add35b3bfae (context by lk-0b160003-a110-4e16-8016-00000000ccb1)

```text
...
```

### flemish-heritage-government-decree-2014 p-6990ad8c09d6ebb73e2b4ff1 (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§2. De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3° en 4°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn alleen bevoegd voor het grondgebied van de gemeente waarvoor ze zijn aangewezen.
```

### flemish-heritage-government-decree-2014 p-25754708c1ca94c44241bdb1 (cited by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§3. Met uitzondering van de inspecteurs Onroerend Erfgoed en de toezichthouders, vermeld in artikel 8, §2, eerste lid, 5°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, verkrijgen toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, de hoedanigheid van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders als vermeld in paragraaf 1, eerste lid verkrijgen voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013 de hoedanigheid van toezichthouder als vermeld in artikel 87, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de leidend ambtenaar van het agentschap, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
```

### flemish-heritage-government-decree-2014 p-41d72102ebe98881f530324e (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
De minister, of de gemachtigde van de minister, wijst de personeelsleden van het agentschap aan die optreden als beboetingsinstantie.
```

### flemish-heritage-government-decree-2014 p-d98ebb007273675add6b76fb (context by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
§1. Binnen de grenzen van hun bevoegdheid als herstelinstantie kunnen ook de burgemeester of zijn plaatsvervanger herstelschikkingen sluiten. Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-cba319dad494228b7a3cbef5 (cited by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister.
```

### flemish-heritage-government-decree-2014 p-798e391529c6e653609bad7b (context by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het tweede lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-heritage-government-decree-2014 p-2a8380afe148dd87f508d443 (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie zorgt voor de bewaring van de opgeslagen zaken en geeft die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van de bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of als houder van rechten als vermeld in artikel 71, §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van de bewaring.
```

### flemish-heritage-government-decree-2014 p-69c9bbbed96f5ceb486df204 (cited by lk-0b160003-a110-4e16-8016-00000000d420, lk-0b160003-a110-4e16-8016-00000000d481)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-heritage-government-decree-2014 p-02c51cb94b8fc2381a0d77b9 (cited by lk-0b160003-a110-4e16-8016-00000000d420, lk-0b160003-a110-4e16-8016-00000000d481)

```text
Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-heritage-government-decree-2014 p-1ee2ae6b22200c6ad057c0c8 (context by lk-0b160003-a110-4e16-8016-00000000d481)

```text
De minister en de Vlaamse minister, bevoegd voor justitie en handhaving, stellen, elk wat hem of haar betreft, de algemene beleidslijnen, vermeld in artikel 76, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, vast bij ministerieel besluit als ze alleen de gewenste toepassing of de voorgenomen interpretatie betreffen van de regels voor de handhavingvan het Onroerenderfgoeddecreet van 12 juli 2013 en het decreet van 29 maart 2002 tot bescherming van varend erfgoed.
De algemene beleidslijnen, vermeld in het eerste lid, kunnen worden aangevuld en geconcretiseerd in een handhavingsprogramma Onroerend Erfgoed.
Het handhavingsprogramma Onroerend Erfgoed wordt vastgesteld door de Vlaamse regering. Het goedgekeurde handhavingsprogramma Onroerend Erfgoed wordt bekendgemaakt op de website van het agentschap. De minister kan het handhavingsprogramma Onroerend Erfgoed verder aanvullen of verfijnen.
De minister rapporteert periodiek, en minstens in het tweede en vijfde jaar van de regeerperiode, over de uitvoering van de beleidslijnen en het handhavingsprogramma Onroerend Erfgoed, vermeld in het eerste tot en met derde lid, in een handhavingsrapport Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-7e02fb5b4a1c6816165d255c (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Het ensemble is licht verstoord en het interieur is licht verstoord. OF
Het ensemble is volledig bewaard, maar het interieur van de meeste onderdelen van de site is verdwenen. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is verdwenen.
4 Het ensemble is heel licht verstoord. De ingrepen in het interieur brengen het ensemble niet in het gedrang.
Het ensemble van de site is volledig bewaard met een deels verstoord interieur. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is beperkt verstoord.
5 Het ensemble is volledig bewaard Het volledige interieur is bewaard.
Alle onderdelen van de site zijn bewaard én het interieur van de meeste gebouwen is behouden.
5° contextwaarde
Contextwaarde geeft aan in welke mate er tussen het onroerend goed en zijn directe of ruimere omgeving een sterke relatie is op landschappelijk, stedenbouwkundig of esthetisch vlak. Er wordt daarvoor gekeken naar de huidige context van het beschermde goed.
1 Ruimere omgeving heeft geen contextwaarde: de historische context is volledig verstoord.
2 De ruimere omgeving is deels aangetast.
3 De ruimere omgeving is niet aangetast, maar is ook niet uitgesproken waardeversterkend.
4 De ruimere omgeving ondersteunt de erfgoedwaarden van het beschermde goed.
5 De ruimere omgeving is waardeversterkend, heeft zelf erfgoedwaarden en is dus beschermd of beschermingswaardig.
```

### flemish-heritage-government-decree-2014 p-f711f36dd8a991feffb13f01 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen.
De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie.
```

### flemish-heritage-government-decree-2014 p-6494cb0507b74b5a1c9b1320 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.
```

### flemish-heritage-decree-2013 p-64a05b61f35f712f41fc4c7b (context by lk-90ee2c92-823b-4c11-9432-62dcd65c0d29, lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3)

```text
Meerjarige subsidiëringsovereenkomsten als vermeld in artikel 11, § 8, tweede lid, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en gesloten uiterlijk op 31 december 2014 overeenkomstig afdeling VI/1 van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten, kunnen in onderlinge overeenstemming gewijzigd worden door middel van addenda en dit overeenkomstig de regels die golden voor de inwerkingtreding van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-aa34c82f470db31d95918690 (cited by lk-90ee2c92-823b-4c11-9432-62dcd65c0d29, lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3)

```text
Iedereen die, op een ander moment dan bij het uitvoeren van een archeologisch vooronderzoek, een archeologische opgraving of het gebruik van een metaaldetector, een roerend of onroerend goed vindt waarvan hij weet of redelijkerwijs moet vermoeden dat het archeologische erfgoedwaarde heeft, is verplicht daarvan binnen drie dagen aangifte te doen bij het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In voorkomend geval brengt het agentschap de zakelijkrechthouder en de gebruiker van de betrokken percelen, als ze niet de vinder zijn, en de gemeenten waar de vondsten worden gedaan ervan op de hoogte dat er vondsten zijn gedaan die vermoedelijk archeologische erfgoedwaarde hebben en wat de rechtsgevolgen daarvan zijn.
De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:
1° in onveranderde toestand bewaren;
2° tegen beschadiging of vernieling beschermen;
3° toegankelijk maken voor archeologisch onderzoek door het agentschap..
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In functie van het onderzoek, vermeld in het derde lid, 3°, kan het agentschap de termijn van tien dagen inkorten of verlengen. Het agentschap brengt de zakelijkrechthouder en de gebruiker daarvan per beveiligde zending op de hoogte. Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst.
```

### flemish-heritage-decree-2013 p-599a55e7444aeb15099e0677 (context by lk-90ee2c92-823b-4c11-9432-62dcd65c0d29, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e, lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3)

```text
De zakelijkrechthouders en de gebruikers van een archeologisch ensemble moeten het :
1° als een geheel bewaren;
2° in goede staat behouden;
3° beschikbaar houden voor wetenschappelijk onderzoek.
In afwijking van het eerste lid, 1°, mogen onderdelen van een archeologisch ensemble gedurende een periode van maximaal vijf jaar uit het archeologisch ensemble worden gelicht voor educatieve, wetenschappelijke of conservatiedoeleinden als daarvoor een schriftelijke overeenkomst is gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar hernieuwd worden.
De zakelijkrechthouder die het beheer van een archeologisch ensemble toevertrouwt aan een erkend onroerenderfgoeddepot voldoet aan de verplichtingen, vermeld in het eerste lid.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-decree-2013 p-f41e4ae7704834e9f958d4db (cited by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e)

```text
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt binnen dertig dagen elke wijziging van bewaarplaats of zakelijkrechthouder aan het agentschap. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble wordt vrijgesteld van de melding van de wijziging van bewaarplaats, vermeld in het eerste lid, als de wijziging van bewaarplaats maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig.
```

### flemish-heritage-decree-2013 p-999e24ab6265775d3dc191cd (cited by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e)

```text
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt minstens dertig dagen voorafgaand aan het buiten het Vlaamse Gewest brengen ervan zijn voornemen daartoe aan het agentschap. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble wordt vrijgesteld van de melding van zijn voornemen om het buiten het Vlaamse Gewest te brengen, vermeld in het eerste lid, als het buiten het Vlaamse Gewest brengen maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig.
```

### flemish-heritage-decree-2013 p-dc1210efccb8aeeacebd08c8 (context by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4)

```text
De erkende archeoloog sluit met de zakelijkrechthouders van de betrokken onroerende goederen een overeenkomst die de vergoeding voor eventuele schade, de bestemming van het archeologisch ensemble en de verwachte duur van het onderzoek regelt behalve als het onderzoek in het kader van een toevalsvondst gebeurt.
```

### flemish-heritage-decree-2013 p-3d9c3a88990c3b55cda36e8d (context by lk-c1a8b691-120a-4f41-8d15-9c52b570f735)

```text
§ 2. Het agentschap legt jaarlijks een rapport aan de Vlaamse Regering voor. Voor de opmaak van het rapport kan het agentschap het advies inwinnen van de Vlaamse Commissie Onroerend Erfgoed. In dit rapport komen ten minste de volgende elementen aan bod :
1° een overzicht van het aantal vooronderzoeken en opgravingen, alsook de duur ervan;
2° een overzicht van de resultaten van die onderzoeken;
3° een overzicht van de voorgestelde en goedgekeurde maatregelen uit de archeologienota;
4° de financiële implicaties van het archeologisch onderzoek en de werking van het archeologisch solidariteitsfonds.
```

### flemish-heritage-decree-2013 p-17e4a8abb9f2cbc5ea4d8316 (cited by lk-c1a8b691-120a-4f41-8d15-9c52b570f735)

```text
De administratieve overheid mag geen werkzaamheden en handelingen ondernemen, noch toestemming of een vergunning verlenen voor een activiteit die een erfgoedlandschap geheel of gedeeltelijk kan vernietigen of die een betekenisvolle schade kan veroorzaken aan de erfgoedwaarden ervan.
De administratieve overheid moet in al haar beslissingen over eigen werken, over het verlenen van een opdracht daarvoor of over een eigen plan of verordening die een erfgoedlandschap nadelig kunnen beïnvloeden :
1° voorkomen dat aan erfgoedwaarden ervan, zoals bepaald in de vastgestelde landschapsatlas of in het onroerenderfgoedrichtplan dat van toepassing is, schade wordt veroorzaakt;
2° betekenisvolle schade aan de erfgoedwaarden zo veel mogelijk beperken door schadebeperkende maatregelen te nemen.
De administratieve overheid geeft in al haar beslissingen aan hoe ze rekening heeft gehouden met de verplichtingen van dit artikel.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-e5bb7f691fb449d63069abf8 (context by lk-c1a8b691-120a-4f41-8d15-9c52b570f735)

```text
De Vlaamse Regering kan prijzen toekennen voor verwezenlijkingen op het gebied van beschermd onroerend erfgoed of erfgoedlandschappen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-653437b95bd7e0368a502bd9 (context by lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732)

```text
Als het agentschap of de erkende onroerenderfgoedgemeente de toelating toekent, weigert of er voorwaarden aan koppelt, kan de aanvrager, het agentschap of iedere belanghebbende een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed.
Elke instantie die een administratief beroep behandelt over een beslissing tot toekenning of weigering van een omgevingsvergunning; een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juli 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, wint advies in bij de Vlaamse Commissie Onroerend Erfgoed in zoverre het verzoekschrift middelen opwerpt over het advies van het agentschap, vermeld in artikel 6.4.4, § 2 en § 3, of de behandeling van dat advies door de vergunningverlenende overheid. De Vlaamse Commissie Onroerend Erfgoed bezorgt het advies overeenkomstig de procedurebepalingen van de betreffende decreten aan de Vlaamse Regering of de instantie die het administratief beroep behandelt. Als het uitvoeren van de vergunning ernstige schade kan toebrengen aan een beschermd goed, kan de Vlaamse Regering het advies van de Vlaamse Commissie Onroerend Erfgoed bindend verklaren.
Het administratief rechtscollege dat jurisdictionele beroepen behandelt over beslissingen tot toekenning of weigering van een omgevingsvergunning; een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juli 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu kan advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed als het verzoekschrift middelen opwerpt over de toekenning of weigering van een toelating van handelingen aan of in beschermde goederen.
De Vlaamse Regering regelt de administratieve beroepsprocedure en adviesprocedure, vermeld in het eerste, tweede en derde lid.
```

### flemish-heritage-decree-2013 p-c76b200a7d9d339d7e7a9254 (cited by lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732)

```text
Tenzij het anders overeengekomen is, worden de kosten van het archeologisch vooronderzoek en de archeologische opgraving gedragen door de aanvrager van de omgevingsvergunning voor stedenbouwkundige handelingen of het verkavelen van gronden zoals bedoeld in artikel 5.4.1 en 5.4.2.
```

### flemish-heritage-decree-2013 p-0a639378f8bb2ff0bd4f7a21 (context by lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732)

```text
Behoudens andersluidende bepalingen is dit decreet vanaf de datum van inwerkingtreding van toepassing op alle toelatings-, vergunnings- en beroepsprocedures, vermeld in dit decreet, in de stand waarin zij zich bevinden.
Beslissingen van het agentschap tot toekenning of weigering van een machtiging of schriftelijke vergunning voor werken waarvoor geen stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen vereist is betreffende beschermde monumenten, constructies binnen beschermde stads- en dorpsgezichten, beschermde landschappen, beschermde archeologische monumenten en beschermde archeologische zones, genomen voor de inwerkingtreding van hoofdstuk 6 van dit decreet, worden bekendgemaakt en kunnen worden uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
Als er in de in het tweede lid omschreven gevallen voor beschermde monumenten en constructies binnen beschermde stads- en dorpsgezichten bij het instellen van het georganiseerd administratief beroep bij de Vlaamse Regering overeenkomstig artikel 11, § 4/1, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten nog geen advies van de expertencommissie is verleend en hoofdstuk 3, afdeling 1, is al in werking getreden, wint de Vlaamse Regering het advies in van de Vlaamse Commissie Onroerend Erfgoed. Dit advies heeft de gevolgen als omschreven in artikel 11, § 4/1, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en de bijhorende uitvoeringsbesluiten.
Aanvragen voor de in het tweede lid opgesomde machtigingen en vergunningen die bij het agentschap werden betekend voor de inwerkingtreding van hoofdstuk 6 van dit decreet, maar waarover het agentschap nog niet heeft beslist als het hoofdstuk 6 in werking treedt, worden behandeld overeenkomstig de regels die golden voorafgaand aan die datum. De beslissingen worden bekendgemaakt en kunnen worden uitgevoerd overeenkomstig de regels die golden voorafgaand aan die datum. Die genomen beslissingen kunnen worden bestreden overeenkomstig artikel 6.4.6, eerste lid.
Meldingen van werken betreffende niet als monument beschermde constructies binnen beschermde stads- of dorpsgezichten waarvoor geen stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen vereist is, overeenkomstig artikel 11, § 4, derde lid, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, voor de inwerkingtreding van hoofdstuk 6 van dit decreet, worden behandeld overeenkomstig de procedureregels die golden voorafgaand aan die datum. Als het college van burgemeester en schepenen van oordeel is dat er voor de aangemelde werken een machtiging vereist is, gelden de regels overeenkomstig het tweede, derde en vierde lid van dit artikel.
Beslissingen tot toekenning of weigering van een omgevingsvergunning, een stedenbouwkundige vergunning of verkavelingsvergunning waarin een machtiging of vergunning geweigerd of verleend wordt voor werken betreffende beschermde monumenten, constructies binnen beschermde stads- en dorpsgezichten, beschermde landschappen en beschermde archeologische monumenten en beschermde archeologische zones, genomen voor de inwerkingtreding van hoofdstuk 6 van dit decreet, worden wat die werken betreft bekendgemaakt en kunnen uitgevoerd en bestreden worden overeenkomstig de regels die golden voorafgaand aan die datum.
Aanvragen voor een omgevingsvergunning, stedenbouwkundige vergunning of verkavelingsvergunning waarin ook moet geoordeeld worden over werken betreffende beschermde monumenten, constructies binnen beschermde stads- en dorpsgezichten, beschermde landschappen, beschermde archeologische monumenten en beschermde archeologische zones en die betekend werden voor de inwerkingtreding van hoofdstuk 6 van dit decreet, maar waarover de vergunningverlenende overheid nog niet heeft beslist bij de inwerkingtreding van hoofdstuk 6 van dit decreet, worden behandeld overeenkomstig de procedureregels die golden voorafgaand aan die datum. De beslissingen worden bekendgemaakt en kunnen worden uitgevoerd overeenkomstig de regels die golden voorafgaand aan die datum. Die genomen beslissingen kunnen worden bestreden overeenkomstig artikel 6.4.6, tweede lid.
Als er voor beschermde monumenten en constructies binnen stads- en dorpsgezichten bij het instellen van het beroep nog geen advies van de expertencommissie is verleend en hoofdstuk 3, afdeling 1, is al in werking getreden, wint de Vlaamse Regering het advies in van de Vlaamse Commissie Onroerend Erfgoed. Dit advies heeft de gevolgen als omschreven in artikel 11, § 4/2, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en de bijhorende uitvoeringsbesluiten.
Beslissingen over schriftelijke vergunningen om archeologische opgravingen, prospecties met ingrepen in de bodem en graafwerken uit te voeren en om detectoren te gebruiken met de bedoeling onroerende archeologische monumenten op te sporen en vrij te leggen en roerende archeologische monumenten te verzamelen of uit hun originele context te verwijderen, genomen overeenkomstig het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium voor de inwerkingtreding van hoofdstuk 5 van dit decreet, worden bekendgemaakt en kunnen worden uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
Aanvragen voor schriftelijke vergunningen voor de in het vorige lid omschreven ingrepen die werden betekend voor de inwerkingtreding van hoofdstuk 5 van dit decreet worden behandeld, bekendgemaakt en kunnen worden uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-decree-2013 p-35145607195754f14c1e5fb1 (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De Vlaamse Regering bepaalt de criteria voor het opnemen en schrappen van een onroerend goed in een in artikel 4.1.1 vermelde inventaris.
```

### flemish-heritage-decree-2013 p-affa44fe3469e4c0331bfe43 (cited by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Het is verboden archeologische artefacten, archeologische sites en archeologische ensembles te ontsieren, te beschadigen of te vernielen.
```

### flemish-heritage-decree-2013 p-3434fff2be2b2e8ef3b20641 (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Het is verboden zonder erkenning als metaaldetectorist of in afwijking van de code van goede praktijk met metaaldetectoren archeologische artefacten en archeologische sites op te sporen.
```

### flemish-heritage-decree-2013 p-1fa3d34a6c0cf57977360e8d (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° premies toekennen voor werkzaamheden aan of in beschermde goederen en in erfgoedlandschappen;
2° meerjarenpremieovereenkomsten sluiten voor grote en langdurige werken aan of in beschermd onroerend erfgoed en erfgoedlandschappen;
3° ...
4° premies toekennen voor beheer van beschermd onroerend erfgoed en erfgoedlandschappen;
5° premies toekennen voor het beheer van onroerend erfgoed waarvoor een beheersplan is goedgekeurd overeenkomstig artikel 8.1.1;
6° premies toekennen voor maatregelen ten behoeve van de cultuurhistorische landschapszorg, opgenomen in een goedgekeurd actieprogramma onroerend erfgoed;
7° premies toekennen voor archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem;
8° premies toekennen bij een buitensporige directe kost van de verplicht uit te voeren archeologische opgraving zoals opgenomen in de archeologienota of de nota waarvan akte is genomen;
9° premies toekennen bij een buitensporige directe kost van het verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (cited by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
In dit decreet wordt verstaan onder :
1° administratieve overheid : de federale overheidsbedrijven, het Vlaamse Gewest, de openbare instellingen die ervan afhangen, de publiekrechtelijke en privaatrechtelijke instellingen die belast zijn met taken van openbaar nut en de andere besturen die onderworpen zijn aan het administratief toezicht van het Vlaamse Gewest;
2° agentschap : de entiteit die door de Vlaamse Regering belast is met de beleidsvoorbereiding, de beleidsuitvoering, de beleidsmonitoring en de beleidsevaluatie inzake onroerend erfgoed;
3° ...;
4° archeologie : het bestuderen van overblijfselen en voorwerpen of een ander spoor van menselijk bestaan in het verleden, alsook de bestaansomgeving van de mens, waarvan het behoud en de bestudering bijdragen tot het reconstrueren van de bestaansgeschiedenis van de mensheid en haar relatie tot de natuurlijke omgeving en ten aanzien waarvan opgravingen, ontdekkingen en andere methoden van onderzoek betreffende de mensheid en haar omgeving betekenisvolle bronnen van informatie zijn;
5° archeologisch artefact : een roerend goed dat van algemeen belang is wegens de archeologische erfgoedwaarde;
6° archeologisch ensemble : het geheel van archeologische artefacten en onderzoeksdocumenten afkomstig van een archeologisch onderzoek;
7° archeologisch onderzoek : het gebruik van technieken en methoden waarmee archeologische sites, archeologische zones of delen ervan worden opgespoord en onderzocht met inbegrip van archeologisch vooronderzoek en archeologische opgravingen;
8° archeologisch vooronderzoek : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten, te onderscheiden in archeologisch vooronderzoek met ingreep in de bodem met mogelijks enig effect op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem zonder aanwending van grondwerkzaamheden of activiteiten die enig effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
9° archeologische opgraving : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht en waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
10° archeologische site : een onroerend goed dat ondergronds, aan de oppervlakte of onder water aanwezig is, met inbegrip van de archeologische artefacten die er integrerend deel van uitmaken, van algemeen belang wegens de archeologische erfgoedwaarde;
11° archeologische zone : zone waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid archeologische waarde heeft;
12° archeoloog : een natuurlijke persoon of rechtspersoon die archeologisch vooronderzoek of archeologische opgravingen uitvoert;
13° beheer : het geheel van maatregelen, werkzaamheden en handelingen die erop gericht zijn de erfgoedwaarden van een onroerend goed in stand te houden of te herstellen;
14° beschermd cultuurhistorisch landschap : een cultuurhistorisch landschap dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;
16° beschermd monument : een monument dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
17° beschermd stads- of dorpsgezicht : een stads- of dorpsgezicht dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
18° beschermde archeologische site : een archeologische site die voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
19° ...;
```

### flemish-heritage-decree-2013 p-fa4777b5085532e6885425d3 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
2° de resultaten van het archeologisch vooronderzoek;
3° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
4° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
5° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
6° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek en de archeologische opgraving.
De archeologienota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-935a8ae7415825bc013c553e (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk. Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-government-decree-2014 p-3265583087cc27982e4b2f8c (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De erkende onroerenderfgoedgemeente kan in een gemeentelijk reglement in vrijstellingen voorzien zoals vermeld in artikel 5.4.1, derde lid, 9° en artikel 5.4.2, vierde lid, 2°, van het Onroerenderfgoeddecreet van 12 juli 2013. Dat gemeentelijk reglement motiveert in het voormelde geval op basis van waarnemingen en wetenschappelijke argumenten welke percelen vrijgesteld worden omdat ze met hoge waarschijnlijkheid geen archeologische waarde hebben of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert. Het gemeentelijk reglement bevat in het voormelde geval ook een plan waarop die percelen nauwkeurig worden aangeduid.
De erkende onroerenderfgoedgemeente bezorgt aan het agentschap na de goedkeuring door de gemeenteraad:
1° het gemeentelijk reglement, vermeld in artikel 5.4.1, derde lid, 9°, van het Onroerenderfgoeddecreet van 12 juli 2013;
2° een geactualiseerde GIS-laag met een nauwkeurige aanduiding van alle vrijgestelde percelen binnen haar grondgebied.
Het agentschap maakt de geactualiseerde GIS-laag publiek toegankelijk op zijn website.
De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap.
```

### flemish-heritage-government-decree-2014 p-95941c6eabb820cc45d941a7 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het verwijderen, vervangen of wijzigen van historische materialen en het toepassen van behandelingen met als doel de historische materialen te reinigen, te herstellen, te verduurzamen of te beschermen tegen verweer en aantasting;
4° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het verwijderen van voegen en het hervoegen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
5° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het structureel en fundamenteel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen.
```

### flemish-heritage-government-decree-2014 p-9ddc6951825e94bc7e019cdb (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
...
```


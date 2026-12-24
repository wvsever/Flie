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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974

- inputSha256: `a0ee2e84e7e1321c52299f417c709bdfd2c2a2239794c09e4f16d65757ae300e`
- dependencyDigests: `{"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71": "259c879ae16a7dda2d3bb2707540761111433df085aad875f01a565e2cbce0e8"}`
- passages: flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (context), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (cited), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-local-policy-amendment-2022-09-02/p-29468a76549b9c4e104637c7 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-04548d13706d620ae6e4fb28 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-b4251a066c257d1a8dac67a1 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974","kind":"exception","title":"Onroerenderfgoedbesluit art. 11.1.1 (version from 1 January 2023): no heritage premiums for works or services on property of the federal State, other states or federated entities, the Flemish authority or a province, except for seven listed categories such as educational buildings and property leased to municipalities","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"Er worden geen premies toegekend voor:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"2° onderwijsgebouwen;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"4° onroerende goederen, in erfpacht gegeven aan Herita vzw;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"5° onroerende goederen, in erfpacht gegeven aan gemeenten;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"6° onroerende goederen in het domein Bokrijk;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen."},{"id":"e16","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-04548d13706d620ae6e4fb28","quote":"In artikel 11.1.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 september 2017 en 11 december 2020, worden de volgende wijzigingen aangebracht:"},{"id":"e17","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-04548d13706d620ae6e4fb28","quote":"1° in het eerste lid, 2° worden de woorden \"het Vlaamse Gewest of de Vlaamse Gemeenschap\" vervangen door de woorden \"de Vlaamse overheid\"."},{"id":"e18","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-04548d13706d620ae6e4fb28","quote":"2° aan het tweede lid, 3° wordt de zinsnede \"of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten\" toegevoegd."},{"id":"e19","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"}],"actor":{"text":"The person who would receive a premium (premienemer): whoever commissions the works or services, preliminary studies or management plan and bears their costs (art. 2, 22°). A contractor who only carries out the works is not the premium recipient. The provision binds the authority that grants premiums; it is worded impersonally.","evidenceIds":["e1","e2"]},"action":{"text":"No premium is granted for works or services on or in the excluded property.","evidenceIds":["e1"]},"conditions":[{"text":"Excluded, 1°: property on which the Belgian State, federal institutions, federated entities other than those of point 2°, or other states or their subdivisions hold a real right (zakelijkrechthouder).","evidenceIds":["e3"]},{"text":"Excluded, 2°: property owned by the Flemish authority (Vlaamse overheid) as meant in art. I.3, 1° of the Bestuursdecreet of 7 December 2018 (art. 2, 27°/1).","evidenceIds":["e4","e5"]},{"text":"Excluded, 3°: property owned by a province or an autonomous provincial company.","evidenceIds":["e6"]}],"exceptions":[{"text":"In derogation, premiums can be granted for works or services on or in: 1° cathedrals, episcopal or archiepiscopal palaces and seminaries; 2° educational buildings, that is property exempt from the immovable withholding tax because of its educational use (art. 2, 17°).","evidenceIds":["e7","e8","e9","e10"]},{"text":"Also 3°: property given in long lease (erfpacht) to, or owned by, nv Participatiemaatschappij Vlaanderen, on condition that the estimated costs of the management works eligible for a premium are at most one third of the total investment costs.","evidenceIds":["e7","e11"]},{"text":"Also 4°: property given in long lease to Herita vzw; 5°: property given in long lease to municipalities; 6°: property in the Bokrijk domain.","evidenceIds":["e7","e12","e13","e14"]},{"text":"Also 7°: property or heritage landscapes where the works are carried out by or for associations whose aim is the restoration and management of a protected property or heritage landscape, if the management of the property has been assigned to them in writing for at least five years.","evidenceIds":["e7","e15"]}],"timing":[{"text":"Current wording since 1 January 2023: 'the Flemish authority' replaced 'the Flemish Region or the Flemish Community' in point 2°, and property owned by the Participatiemaatschappij Vlaanderen with the one-third condition was added to derogation 3° (Government decree of 2 September 2022, arts. 68 and 94).","evidenceIds":["e16","e17","e18","e19"]}],"quantities":[{"text":"Derogation 3°: eligible management costs at most one third of total investment costs. Derogation 7°: written management assignment of at least five years.","evidenceIds":["e11","e15"]}],"limitations":["The derogations only lift the exclusion ('kunnen wel premies worden toegekend'). They give no right to a premium; the conditions, budget limits and procedure of each premium in chapter 11 remain, for example the 60% heritage premium in lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71.","The premiums for excessive excavation costs (art. 11.7.1) and archaeological pre-investigation (art. 11.10.1, lk-8a636701-8aee-4a95-962b-656af14e6cf8) have their own, wider lists of excluded clients. How those lists relate to art. 11.1.1 is not stated.","Whether the one-third condition in derogation 3° also applies to property given in long lease to the Participatiemaatschappij, or only to property it owns, is not certain from the grammar. The amending article adds the ownership alternative and the condition together as one phrase.","Points 1° and 2° differ: point 1° excludes property on which the listed bodies hold any real right, points 2° and 3° only property they own. Property owned jointly with a private party is not dealt with.","The Bestuursdecreet, which delimits the 'Vlaamse overheid', was not read. The amending decree of 2 September 2022 has no transition rule for art. 11.1.1 in its arts. 86 to 94; which version applies to applications filed before 1 January 2023 is unknown.","Source: archived consolidated text of the Codex Vlaanderen; version dates are publisher metadata. The authentic Belgian Official Gazette text and later amendments were not checked. The archived version has no end date.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","evidenceIds":["e1","e3","e4","e6"],"note":"Art. 11.1.1 excludes premiums of the chapter, including the increased heritage premium in the target, for the listed public owners."}]}
```

## lk-081e43a9-24b2-4594-a56d-278b52ddb770

- inputSha256: `b6c9592c0b685d11763ebe7539074c4c0fc921aa0d5093840de2f587f1203853`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (context), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-081e43a9-24b2-4594-a56d-278b52ddb770","kind":"obligation","title":"Recognised archaeologist: periodic good-practice training","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;"}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Attend agency-organised refresher training on the code of good practice.","evidenceIds":["e1","e2"]},"timing":[{"text":"At least once every two years.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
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

## lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60

- inputSha256: `5f9157453e70419c2e03cf98608a4f68760ef9b95ad0298a1354a4aa5779dea9`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-8adbc43841ce8955c9f547bb (context), flemish-heritage-decree-2013/p-dc1d6867b9b90ea6cfc3be94 (cited), flemish-heritage-decree-2013/p-210c28dc13f3e14060729692 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60","kind":"obligation","title":"World heritage and buffer-zone prior municipal authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-dc1d6867b9b90ea6cfc3be94","versionId":"1510796","versionStart":"2024-07-20","quote":"Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd."}],"actor":{"text":"Persons proposing the specified works in world heritage or its buffer zone","evidenceIds":["e1"]},"action":{"text":"Obtain prior authorisation from the municipality's college of mayor and aldermen for specified acts not requiring an environmental permit.","evidenceIds":["e1"]},"exceptions":[{"text":"Exemption in an approved management plan under article 8.1.1; also examine the overlapping regimes in paragraphs 2 and 3.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 6.6.1; version 1510796 (2024-07-20T00:00:00 to ?); batch P1-015 package rq-b393637ee9b3060dd9c6dd5e9594f0bd. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0

- inputSha256: `9c3ac254af072beaeee5def00a5a88b0736a386e426dde00b05ab9b5d1a7eb69`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-2c18e5a136f8c1ae1f1cf73a (context), flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (cited), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0","kind":"obligation","title":"Deferred intrusive preliminary investigation execution method","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-5851df158ca50db84d3e2603","versionId":"1349479","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk."}],"actor":{"text":"Party carrying out intrusive archaeological preliminary investigation","evidenceIds":["e1"]},"action":{"text":"Follow method in acknowledged archaeology note, applicable agency or recognised municipality conditions in the acknowledgement, and code of good practice.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.4.15; version 1349479 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46

- inputSha256: `d10b29f6b48d00a2f1cfd8e9a04a2cd88d3dc45cdc851ee7037a0d1f65cbf10b`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (context), flemish-heritage-decree-2013/p-c935197ffa0a20ffb6494412 (cited), flemish-heritage-decree-2013/p-9041a7f8773f3425b1fdf8e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46","kind":"obligation","title":"Deferred archaeology procedure: excavation extent and conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c935197ffa0a20ffb6494412","versionId":"1349482","versionStart":"2019-04-01","quote":"De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-c935197ffa0a20ffb6494412","versionId":"1349482","versionStart":"2019-04-01","quote":"Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied."}],"actor":{"text":"Party carrying out archaeological excavation","evidenceIds":["e1","e2"]},"action":{"text":"Limit excavation to actually disturbed zone and comply with acknowledgement conditions and code of good practice.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Subdivision dossiers may concern entire developable zone and project area.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.19; version 1349482 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef

- inputSha256: `9b9986894cb0852896471ba4a80dd546ad7b8b9a6a2b40b803cce6c7b7d9a9a7`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (context), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (cited), flemish-heritage-decree-2013/p-b00934c8434ed57c31128115 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef","kind":"obligation","title":"Archaeological excavation extent and execution conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-935a8ae7415825bc013c553e","versionId":"1349475","versionStart":"2019-04-01","quote":"De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-935a8ae7415825bc013c553e","versionId":"1349475","versionStart":"2019-04-01","quote":"Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied."}],"actor":{"text":"Party executing archaeological excavation","evidenceIds":["e1","e2"]},"action":{"text":"Limit excavation to zone actually disturbed by planned ground intervention; follow acknowledgement conditions and code of good practice.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For subdivision dossiers excavation may concern entire developable zone and project area.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.11; version 1349475 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271

- inputSha256: `e9c6f56e56104e485d02d67a6477a02d8437c724423a93bb916e1fd0d86fc26c`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-649ffaad829a831d3891eec7 (context), flemish-heritage-decree-2013/p-c38b2194f8ce1e183fd7d163 (cited), flemish-heritage-decree-2013/p-3e257246b7147a04ba309cef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271","kind":"prohibition","title":"Protected property: prohibition of harm to heritage value","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c38b2194f8ce1e183fd7d163","versionId":"1223573","versionStart":"2015-01-01","quote":"Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten."}],"actor":{"text":"Persons carrying out acts affecting protected property","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage, destroy or otherwise impair heritage value.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 6.4.3; version 1223573 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-c1a8b691-120a-4f41-8d15-9c52b570f735

- inputSha256: `007c1d9a6dfc8601e9f7b21c66ded4f5a34eb4ba811ef682b9c5db4d7ab1e40b`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-3d9c3a88990c3b55cda36e8d (context), flemish-heritage-decree-2013/p-17e4a8abb9f2cbc5ea4d8316 (cited), flemish-heritage-decree-2013/p-e5bb7f691fb449d63069abf8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1a8b691-120a-4f41-8d15-9c52b570f735","kind":"prohibition","title":"Heritage landscape: administrative authority damage restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-17e4a8abb9f2cbc5ea4d8316","versionId":"1298479","versionStart":"2017-01-01","quote":"De administratieve overheid mag geen werkzaamheden en handelingen ondernemen, noch toestemming of een vergunning verlenen voor een activiteit die een erfgoedlandschap geheel of gedeeltelijk kan vernietigen of die een betekenisvolle schade kan veroorzaken aan de erfgoedwaarden ervan."}],"actor":{"text":"Administrative authority","evidenceIds":["e1"]},"action":{"text":"Do not undertake works or acts or grant consent or permit for an activity capable of destroying all or part of a heritage landscape or causing significant damage to its heritage values.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 6.5.3; version 1298479 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-dc23f07574d91d4100cc3a14 (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024.
Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (cited by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Er worden geen premies toegekend voor:
1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;
2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;
3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf.
In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:
1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;
2° onderwijsgebouwen;
3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;
4° onroerende goederen, in erfpacht gegeven aan Herita vzw;
5° onroerende goederen, in erfpacht gegeven aan gemeenten;
6° onroerende goederen in het domein Bokrijk;
7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (cited by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-5e6a61260ee2c3beed4d76ce (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
De minister stelt de modellen van het herkenningsteken voor beschermde archeologische sites, beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde stads- en dorpsgezichten vast.
De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-29468a76549b9c4e104637c7 (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 67. ( 01/01/2023 - ... )
In artikel 10.3.13, derde lid, van hetzelfde besluit worden tussen het woord "in" en de woorden "het financiële" de woorden "het inhoudelijke eindverslag en" ingevoegd.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-04548d13706d620ae6e4fb28 (cited by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 68. ( 01/01/2023 - ... )
In artikel 11.1.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 september 2017 en 11 december 2020, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 2° worden de woorden "het Vlaamse Gewest of de Vlaamse Gemeenschap" vervangen door de woorden "de Vlaamse overheid".
2° aan het tweede lid, 3° wordt de zinsnede "of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten" toegevoegd.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-b4251a066c257d1a8dac67a1 (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 69. ( 01/01/2023 - ... )
Aan artikel 11.1.2, derde lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt een punt 11° toegevoegd dat luidt als volgt:
"11° een premie voor archeologisch onderzoek van menselijke inhumatieresten.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 95. ( 01/01/2023 - ... )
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

### flemish-heritage-decree-2013 p-8adbc43841ce8955c9f547bb (context by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
De personen die vóór de datum van de inwerkingtreding van artikel 90 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 zijn aangesteld als inspecteurs Onroerend Erfgoed, behouden deze hoedanigheid zolang ze voldoen aan de voorwaarden om in die functie te worden aangesteld, en dit voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
De personeelsleden van het agentschap die voor de datum van inwerkingtre-ding van artikel 90 van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd waren voor het geven van raadgevingen, verkrijgen van rechtswege de hoedanigheid van toezichthouder, niet zijnde agent van gerechtelij-ke politie, zolang zij voldoen aan de voorwaarden van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
```

### flemish-heritage-decree-2013 p-dc1d6867b9b90ea6cfc3be94 (cited by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
§1. Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd.
Het college van burgemeester en schepenen gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering bepaalt de toelatingsplichtige handelingen en de nadere regels voor het aanvragen en afleveren van de toelating.
```

### flemish-heritage-decree-2013 p-210c28dc13f3e14060729692 (context by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
§2. Als voor de in paragraaf 1 vermelde toelatingsplichtige handelingen aan of in werelderfgoederen of onroerende goederen in de bufferzone ervan ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering kan de nadere regels over de betrokkenheid van de gemeente als die niet de vergunningverlenende overheid, vermeld in het eerste lid, is, bepalen.
```

### flemish-heritage-decree-2013 p-2c18e5a136f8c1ae1f1cf73a (context by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0)

```text
De erkende archeoloog aangesteld door de initiatiefnemer, meldt de aanvang van het archeologisch vooronderzoek met ingreep in de bodem, opgenomen in de archeologienota waarvan akte is genomen, aan het agentschap en in voorkomend geval aan de erkende onroerenderfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-5851df158ca50db84d3e2603 (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-5f334df279dbd3f3f7469f33 (context by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0, lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente. Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap.
Die nota bevat minstens de volgende gegevens:
1° de resultaten van het archeologisch vooronderzoek met ingreep in de bodem;
2° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
3° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
4° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
5° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving.
De nota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de nota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-c935197ffa0a20ffb6494412 (cited by lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk.
Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-9041a7f8773f3425b1fdf8e0 (context by lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van de opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Het agentschap stelt het archeologierapport in voorkomend geval ter beschikking van de erkende onroerenderfgoedgemeente. Dat archeologierapport omvat minstens de volgende gegevens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak;
3° een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble als dat de voorstellen die erover geformuleerd zijn in de archeologienota, wijzigt of aanvult.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (context by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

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

### flemish-heritage-decree-2013 p-935a8ae7415825bc013c553e (cited by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk. Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-b00934c8434ed57c31128115 (context by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
In het geval dat er alleen een archeologisch vooronderzoek zonder ingreep in de bodem plaatsvond omdat een archeologisch vooronderzoek met ingreep in de bodem onmogelijk of juridisch, economisch of maatschappelijk onwenselijk was voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, meldt de door de initiatiefnemer aangestelde erkende archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota bij het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° de locatie van het archeologisch vooronderzoek met in voorkomend geval de kadastrale gegevens van de betrokken percelen;
5° de redenen en motivering waarom het vooronderzoek voor het indienen van de vergunning beperkt wordt tot een vooronderzoek zonder ingreep in de bodem;
6° de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem;
7° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeuring worden afgelijnd;
8° de voorgestelde uitvoeringswijze van het archeologisch vooronderzoek met ingreep in de bodem.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-649ffaad829a831d3891eec7 (context by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
De Vlaamse Regering stelt de algemene voorschriften voor instandhouding en onderhoud vast. Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit.
```

### flemish-heritage-decree-2013 p-c38b2194f8ce1e183fd7d163 (cited by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten.
```

### flemish-heritage-decree-2013 p-3e257246b7147a04ba309cef (context by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
Op basis van de onroerenderfgoedrichtplannen, vermeld in artikel 7.1.1, of van een vastgestelde inventaris, vermeld in artikel 4.1.1, kunnen in ruimtelijke uitvoeringsplannen erfgoedlandschappen worden afgebakend.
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


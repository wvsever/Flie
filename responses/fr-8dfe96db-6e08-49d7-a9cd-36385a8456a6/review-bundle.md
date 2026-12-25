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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 }
]
```

## lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271

- inputSha256: `2202d583be2b2d95fef8cb0e6df9562a4eaed4406fc83cfd5554a8215de7d81c`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-649ffaad829a831d3891eec7 (context), flemish-heritage-decree-2013/p-c38b2194f8ce1e183fd7d163 (cited), flemish-heritage-decree-2013/p-3e257246b7147a04ba309cef (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (context), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (cited), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271","kind":"prohibition","title":"Protected property: prohibition of harm to heritage value","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c38b2194f8ce1e183fd7d163","versionId":"1223573","versionStart":"2015-01-01","quote":"Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-195bf4a666d85a9101e82877","versionId":"1507131","versionStart":"2026-04-01","quote":"beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht"}],"actor":{"text":"Anyone (the prohibition is impersonal: \"Het is verboden\")","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage, destroy or otherwise impair heritage value.","evidenceIds":["e1"]},"conditions":[{"text":"Protected property (beschermd goed) means a protected archaeological site, protected monument, protected cultural-historical landscape or protected townscape (art. 2.1, 15°).","evidenceIds":["e2"]}],"limitations":["Unreviewed research from archived Art. 6.4.3; version 1223573 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: actor widened to anyone and the art. 2.1, 15° definition added. Breach of the passive conservation principle of arts. 5.1.1 and 6.4.3 is an offence under art. 11.2.2, first paragraph, 7° (passage p-8fd25ec3267118b87469e61f); the penalty is not encoded in this record.","LR5 improvement 2026-12-25: art. 6.4.3 itself contains no exception. The separate demolition regime of art. 6.4.7 (demolition of a protected monument is prohibited; the Flemish Government may authorise certain partial or full demolitions under the conditions stated there; lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88) is distinct; whether an authorisation under art. 6.4.4 or 6.4.7 lifts the art. 6.4.3 prohibition is not stated in the passages read, and this record infers neither answer."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2"],"note":"Start of the archived version of art. 2.1 of the Heritage Decree, quoted for the definition of protected property (15°). The prohibition itself (art. 6.4.3) stands in the same words from 1 January 2015, so it applied before this date. The archive does not show how the definition read before 1 April 2026, or whether it changed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c1a8b691-120a-4f41-8d15-9c52b570f735

- inputSha256: `8f57ea243539be32734f1c17487c4c4772790e0ac378986db1d3dc5fa54c3b1e`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-3d9c3a88990c3b55cda36e8d (context), flemish-heritage-decree-2013/p-17e4a8abb9f2cbc5ea4d8316 (cited), flemish-heritage-decree-2013/p-e5bb7f691fb449d63069abf8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1a8b691-120a-4f41-8d15-9c52b570f735","kind":"prohibition","title":"Heritage landscape: administrative authority damage restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-17e4a8abb9f2cbc5ea4d8316","versionId":"1298479","versionStart":"2017-01-01","quote":"De administratieve overheid mag geen werkzaamheden en handelingen ondernemen, noch toestemming of een vergunning verlenen voor een activiteit die een erfgoedlandschap geheel of gedeeltelijk kan vernietigen of die een betekenisvolle schade kan veroorzaken aan de erfgoedwaarden ervan."}],"actor":{"text":"Administrative authority","evidenceIds":["e1"]},"action":{"text":"Do not undertake works or acts or grant consent or permit for an activity capable of destroying all or part of a heritage landscape or causing significant damage to its heritage values.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 6.5.3; version 1298479 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e1"],"note":"Start of the archived version of art. 6.5.3 of the Heritage Decree, the only article quoted. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974

- inputSha256: `0d9ddac42167aefd0fe90ef3b7f929ec1c1d51aff4b7a812e2316fe729fcd75f`
- dependencyDigests: `{"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71": "259c879ae16a7dda2d3bb2707540761111433df085aad875f01a565e2cbce0e8"}`
- passages: flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (context), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (cited), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-local-policy-amendment-2022-09-02/p-29468a76549b9c4e104637c7 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-04548d13706d620ae6e4fb28 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-b4251a066c257d1a8dac67a1 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-469d26ae582013b32ea38945 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-a3508eaaab6ac11c10a07f2a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-f67d9c530a13a8f6eab8c196 (context), flemish-heritage-amendment-2024-01-26/p-1c3bd1960e96b7d1e555e8fd (context), flemish-heritage-amendment-2024-01-26/p-dedb285a935f50e60840b6af (cited), flemish-heritage-amendment-2024-01-26/p-510fd4c28298a7f9e232a880 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974","kind":"exception","title":"Onroerenderfgoedbesluit art. 11.1.1 (version from 1 January 2023): no heritage premiums for works or services on property of the federal State, other states or federated entities, the Flemish authority or a province, except for seven listed categories such as educational buildings and property leased to municipalities","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"Er worden geen premies toegekend voor:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"2° onderwijsgebouwen;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"4° onroerende goederen, in erfpacht gegeven aan Herita vzw;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"5° onroerende goederen, in erfpacht gegeven aan gemeenten;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"6° onroerende goederen in het domein Bokrijk;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-23f7b6b1cba91cf89d82053b","versionId":"1456015","versionStart":"2023-01-01","quote":"7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen."},{"id":"e16","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-04548d13706d620ae6e4fb28","quote":"In artikel 11.1.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 september 2017 en 11 december 2020, worden de volgende wijzigingen aangebracht:"},{"id":"e17","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-04548d13706d620ae6e4fb28","quote":"1° in het eerste lid, 2° worden de woorden \"het Vlaamse Gewest of de Vlaamse Gemeenschap\" vervangen door de woorden \"de Vlaamse overheid\"."},{"id":"e18","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-04548d13706d620ae6e4fb28","quote":"2° aan het tweede lid, 3° wordt de zinsnede \"of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten\" toegevoegd."},{"id":"e19","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"},{"id":"e20","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-a3508eaaab6ac11c10a07f2a","quote":"\"27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;\"."},{"id":"e21","sourceId":"flemish-heritage-amendment-2024-01-26","passageId":"p-dedb285a935f50e60840b6af","quote":"Aan artikel 2 van het Onroerenderfgoedbesluit van 16 mei 2014, gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt een punt 11° /2 toegevoegd, dat luidt als volgt:"}],"actor":{"text":"The person who would receive a premium (premienemer): whoever commissions the works or services, preliminary studies or management plan and bears their costs (art. 2, 22°). A contractor who only carries out the works is not the premium recipient. The provision binds the authority that grants premiums; it is worded impersonally.","evidenceIds":["e1","e2"]},"action":{"text":"No premium is granted for works or services on or in the excluded property.","evidenceIds":["e1"]},"conditions":[{"text":"Excluded, 1°: property on which the Belgian State, federal institutions, federated entities other than those of point 2°, or other states or their subdivisions hold a real right (zakelijkrechthouder).","evidenceIds":["e3"]},{"text":"Excluded, 2°: property owned by the Flemish authority (Vlaamse overheid) as meant in art. I.3, 1° of the Bestuursdecreet of 7 December 2018 (art. 2, 27°/1).","evidenceIds":["e4","e5"]},{"text":"Excluded, 3°: property owned by a province or an autonomous provincial company.","evidenceIds":["e6"]}],"exceptions":[{"text":"In derogation, premiums can be granted for works or services on or in: 1° cathedrals, episcopal or archiepiscopal palaces and seminaries; 2° educational buildings, that is property exempt from the immovable withholding tax because of its educational use (art. 2, 17°).","evidenceIds":["e7","e8","e9","e10"]},{"text":"Also 3°: property given in long lease (erfpacht) to, or owned by, nv Participatiemaatschappij Vlaanderen, on condition that the estimated costs of the management works eligible for a premium are at most one third of the total investment costs.","evidenceIds":["e7","e11"]},{"text":"Also 4°: property given in long lease to Herita vzw; 5°: property given in long lease to municipalities; 6°: property in the Bokrijk domain.","evidenceIds":["e7","e12","e13","e14"]},{"text":"Also 7°: property or heritage landscapes where the works are carried out by or for associations whose aim is the restoration and management of a protected property or heritage landscape, if the management of the property has been assigned to them in writing for at least five years.","evidenceIds":["e7","e15"]}],"timing":[{"text":"Current wording since 1 January 2023: 'the Flemish authority' replaced 'the Flemish Region or the Flemish Community' in point 2°, and property owned by the Participatiemaatschappij Vlaanderen with the one-third condition was added to derogation 3° (Government decree of 2 September 2022, arts. 68 and 94).","evidenceIds":["e16","e17","e18","e19"]}],"quantities":[{"text":"Derogation 3°: eligible management costs at most one third of total investment costs. Derogation 7°: written management assignment of at least five years.","evidenceIds":["e11","e15"]}],"limitations":["The derogations only lift the exclusion ('kunnen wel premies worden toegekend'). They give no right to a premium; the conditions, budget limits and procedure of each premium in chapter 11 remain, for example the 60% heritage premium in lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71.","The premiums for excessive excavation costs (art. 11.7.1) and archaeological pre-investigation (art. 11.10.1, lk-8a636701-8aee-4a95-962b-656af14e6cf8) have their own, wider lists of excluded clients. How those lists relate to art. 11.1.1 is not stated.","Whether the one-third condition in derogation 3° also applies to property given in long lease to the Participatiemaatschappij, or only to property it owns, is not certain from the grammar. The amending article adds the ownership alternative and the condition together as one phrase.","Points 1° and 2° differ: point 1° excludes property on which the listed bodies hold any real right, points 2° and 3° only property they own. Property owned jointly with a private party is not dealt with.","The Bestuursdecreet, which delimits the 'Vlaamse overheid', was not read. The amending decree of 2 September 2022 has no transition rule for art. 11.1.1 in its arts. 86 to 94; which version applies to applications filed before 1 January 2023 is unknown.","Source: archived consolidated text of the Codex Vlaanderen; version dates are publisher metadata. The authentic Belgian Official Gazette text and later amendments were not checked. The archived version has no end date.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","evidenceIds":["e1","e3","e4","e6"],"note":"Art. 11.1.1 excludes premiums of the chapter, including the increased heritage premium in the target, for the listed public owners."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e3","e4","e6","e11","e16","e17","e18","e19","e20","e21"],"note":"Arts. 68 and 94 of the Flemish Government decree of 2 September 2022 gave art. 11.1.1 this wording from 1 January 2023; art. 1 of that decree added the definition of Flemish authority (27°/1) from the same date. The Codex shows art. 2 in a version from 1 January 2025, but art. 1 of the decree of 26 January 2024 only added a point 11°/2 there. That decree names the decree of 2 September 2022 as the previous amendment, so the quoted definitions 17°, 22° and 27°/1 are not younger. There is no transitional rule for applications filed before 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-081e43a9-24b2-4594-a56d-278b52ddb770

- inputSha256: `d9647b6c5a7da97b81ed701c885100d1e3f61d9a2803c2554bb0e0c6931f7ca9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (cited), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context), flemish-heritage-government-decree-2014/p-76d8e5f52cd7e40f1a590c74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-081e43a9-24b2-4594-a56d-278b52ddb770","kind":"obligation","title":"Recognised archaeologist: periodic good-practice training","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-33d54494d48671aa1c47f521","versionId":"1361178","versionStart":"2019-04-01","quote":"Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Attend agency-organised refresher training on the code of good practice.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Follow-up condition of the designation: designation as recognised archaeologist type 1 and 2 is of indefinite duration and remains valid as long as the applicable recognition conditions (art. 3.5.2, 3.5.2/1, 3.5.3 or 3.5.3/1) and the follow-up conditions of art. 3.5.7/1 are met (art. 3.5.7).","evidenceIds":["e3"]}],"timing":[{"text":"At least once every two years.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: link to art. 3.5.7 added (continued validity of the type 1 and 2 designation depends on the follow-up conditions). The authentic amending instrument that introduced art. 3.5.7/1 and its commencement history were not read; the Codex version from 2019-04-01 is a publisher date, not a verified effective period."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived versions of arts. 3.5.7 and 3.5.7/1 of the Government decree of 16 May 2014, the two articles quoted. The amending decree and any transitional rule for archaeologists recognised earlier are not archived. The text does not say when the first period of two years begins."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000d22d

- inputSha256: `a04aa6bd9ff63979d62ef85aed324bc3324eadc4b6a8e99d761f358b6cf9396b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6990ad8c09d6ebb73e2b4ff1 (context), flemish-heritage-government-decree-2014/p-25754708c1ca94c44241bdb1 (cited), flemish-heritage-government-decree-2014/p-41d72102ebe98881f530324e (context), flemish-heritage-government-decree-2014/p-7a80d31e2c7b461020f7ecfe (context), flemish-heritage-government-decree-2014/p-67eb5edc2721608cb23815f4 (cited), flemish-enforcement-framework-decree-2023-codex/p-4800bffcfa0f39486cd22a5d (context), flemish-enforcement-framework-decree-2023-codex/p-81342879e078b8137a15584a (cited), flemish-enforcement-framework-decree-2023-codex/p-4293a9e3aeb07f72be7cf8c0 (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d22d","kind":"reference","title":"Heritage enforcement: ministerial designation gives heritage supervisors the Kaderdecreet art. 22, § 1 status (request to the police judge for a visitation)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-25754708c1ca94c44241bdb1","versionId":"1538252","versionStart":"2026-02-06","quote":"Toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-67eb5edc2721608cb23815f4","versionId":"1538252","versionStart":"2026-02-06","quote":"§1. De leidend ambtenaar van het agentschap kan personeelsleden van het agentschap aanstellen als toezichthouders als vermeld in artikel 8, §2, eerste lid, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-67eb5edc2721608cb23815f4","versionId":"1538252","versionStart":"2026-02-06","quote":"Daarnaast kunnen de personen vermeld in artikel 8, §2, eerste lid, 3°, 4° en 5°, van het voormelde decreet worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, voor zover ze voldoen aan de op hen toepasselijke opleidingsvereisten vermeld in artikel 12.4.1. van dit besluit."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-81342879e078b8137a15584a","versionId":"1483311","versionStart":"2023-09-08","quote":"Op uitdrukkelijk en gemotiveerd verzoek van de toezichthouder die de Vlaamse Regering daarvoor aanwijst, kan de politierechter een visitatie toestaan, die het mogelijk maakt om zich met behulp van de politiediensten en zo nodig met braak toegang te verschaffen tot de plaatsen, vermeld in artikel 18 van dit decreet, en bewijzen in zekerheid te stellen als vermeld in artikel 17 van dit decreet"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-81342879e078b8137a15584a","versionId":"1483311","versionStart":"2023-09-08","quote":"De politierechter verleent alleen een machtiging als vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-81342879e078b8137a15584a","versionId":"1483311","versionStart":"2023-09-08","quote":"4° de maximale bestuurlijke geldboete waarmee de inbreuk of het misdrijf kan worden gesanctioneerd, is hoger dan 5000 euro."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk."}],"actor":{"text":"Supervisors competent for enforcing the Onroerenderfgoeddecreet (who obtain the status); designating authority: the Flemish minister responsible for justice and enforcement, on nomination by the entity or body that appointed them as supervisor","evidenceIds":["e1"]},"action":{"text":"Status rule, not a duty: supervisors competent for enforcing the Onroerenderfgoeddecreet obtain the status of supervisor under article 22, § 1, first paragraph, of the Kaderdecreet Vlaamse Handhaving of 14 July 2023 only if the Flemish minister responsible for justice and enforcement designates them for it, on nomination by the entity or body that appointed them as supervisor. With that status a supervisor may make an express and reasoned request to the police judge to authorise a visitation, which allows access, with the help of the police services and if necessary by force, to the places in article 18 of the Kaderdecreet and the securing of evidence under its article 17.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The person must already be a supervisor competent for enforcing the Onroerenderfgoeddecreet: staff of the agency appointed by its leading official, or persons in Kaderdecreet art. 8, § 2, first paragraph, 3°, 4° and 5°, designated as supervisor provided they meet the training requirements of art. 12.4.1 (art. 12.3.1, § 1).","evidenceIds":["e2","e3"]},{"text":"The status is not a search power by itself: the police judge grants the visitation only if all conditions of Kaderdecreet art. 22, § 1, third paragraph, are met (among them, sufficient indications of evidence of an offence or infringement within the requesting supervisor's investigative competence, necessity, proportionality, and a maximum administrative fine above EUR 5,000).","evidenceIds":["e4","e5","e6"]}],"limitations":["Draft reading of archived Article 12.3.1. (Codex version 1538252; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-25: the record now states what the art. 22, § 1 status allows (request for a police-judge visitation), frames the rule as a status obtained on ministerial designation, and adds the prior supervisor appointment of art. 12.3.1, § 1. Separate rules of the same article are not encoded here: § 2 (supervisors under Kaderdecreet art. 8, § 2, first paragraph, 3° and 4° are competent only for the territory of the municipality for which they are designated), § 3, first paragraph (status of officer of judicial police - assistant public prosecutor on ministerial designation, excluding the inspecteurs Onroerend Erfgoed and the art. 8, § 2, first paragraph, 5° supervisors) and § 3, third paragraph (art. 87, § 1 status on designation by the agency's leading official).","LR5 improvement 2026-12-25: the amending Flemish Government decree of 12 December 2025 (NUMAC 2026000561, archived as flemish-heritage-enforcement-amendment-2025-12-12) contains art. 12.3.1 with the same text as the Codex version quoted here; its Justel page gives publication 27 January 2026 and entry into force 6 February 2026 (publisher metadata, not a verified effective period). The Kaderdecreet text is read from the Codex consolidation (art. 22, version from 2023-09-08)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e3","e4","e7"],"note":"Art. 12.3.1 of the Government decree of 16 May 2014 stands in this wording from 6 February 2026, but the status it gives comes from art. 22 of the Flemish Enforcement Framework Decree. Art. 11.1.1 of the Heritage Decree, which makes the Framework Decree apply to heritage enforcement, is archived in a version from 1 April 2026. That later date is used. Designations between 6 February and 1 April 2026 cannot be excluded."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000d2f2

- inputSha256: `566e374188af84577577881a376bc05c6b84cd814e4fa2ef854781e104b42076`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d98ebb007273675add6b76fb (cited), flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (cited), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (context), flemish-heritage-government-decree-2014/p-41d72102ebe98881f530324e (context), flemish-enforcement-framework-decree-2023/p-cf61e08737ea5f6689dd2cbe (context), flemish-enforcement-framework-decree-2023/p-02aec9e7e2ea257c2fdd7422 (cited), flemish-enforcement-framework-decree-2023/p-ac48b72c1e4f465ab5f1dd4d (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d2f2","kind":"threshold","title":"Heritage restoration settlements: ratifying authority (agency head or delegate; the minister when unrestored public damage is estimated above EUR 500,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cba319dad494228b7a3cbef5","versionId":"1538255","versionStart":"2026-02-06","quote":"§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d98ebb007273675add6b76fb","versionId":"1538255","versionStart":"2026-02-06","quote":"Binnen de grenzen van hun bevoegdheid als herstelinstantie kunnen ook de burgemeester of zijn plaatsvervanger herstelschikkingen sluiten. Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaamse overheid die de Vlaamse Regering aanwijst;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is. De voormelde akte kan pas worden verleden als de instrumenterende ambtenaar daarvoor de toestemming heeft verkregen van het personeelslid of de instantie, vermeld in punt 1°."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"Deze paragraaf is niet van toepassing als de herstelschikking wordt gesloten met een lid van de Vlaamse Regering die optreedt in de hoedanigheid van bevoegde herstelinstantie."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk."}],"actor":{"text":"Leading official of the agency or the official's delegate; the Flemish minister (ratifying authorities)","evidenceIds":["e1"]},"action":{"text":"Ratify restoration settlements (herstelschikkingen): the leading official of the agency or the official's delegate ratifies; the minister ratifies when the estimated financial equivalent of the public damage that factually remains unrestored exceeds EUR 500,000.","evidenceIds":["e1"]},"conditions":[{"text":"The threshold is strictly more than EUR 500,000 (\"meer dan 500.000 EURO overstijgt\") and is measured on the estimated financial equivalent of the public damage that factually remains unrestored, not on the value of the settlement; at exactly EUR 500,000 or less the agency head or delegate ratifies.","evidenceIds":["e1"]},{"text":"Within the limits of their competence as restoration authority, the mayor or the mayor's substitute may also conclude restoration settlements; article 62, § 1, of the Kaderdecreet Vlaamse Handhaving then applies correspondingly (art. 12.6.1, § 1). Art. 12.6.1, § 2 names who ratifies, not who concludes the settlement.","evidenceIds":["e2"]},{"text":"Ratification is not the only requirement for legal effect: under Kaderdecreet art. 62, § 1, settlements concluded with restoration authorities belonging to the Flemish authority have legal effect only after ratification by the staff member or body the Flemish Government designates and after being recorded in an act meeting the requirements of the notary law of 25 Ventôse year XI, enforceable in the same way; § 1 does not apply to a settlement concluded with a member of the Flemish Government acting as competent restoration authority.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Draft reading of archived Article 12.6.1. (Codex version 1538255; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-25: threshold metric and strictness, the mayor's power to conclude settlements (art. 12.6.1, § 1) and the Kaderdecreet art. 62, § 1 requirements for legal effect (ratification and authentic act; not applicable to settlements with a member of the Flemish Government) added. Art. 12.6.1, § 2 does not itself cite art. 62, § 1, 1°; reading it as that designation is an inference, and the record does not encode it as a typed edge. General settlement conditions: lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41.","LR5 improvement 2026-12-25: the amending Flemish Government decree of 12 December 2025 (NUMAC 2026000561, archived as flemish-heritage-enforcement-amendment-2025-12-12) contains art. 12.6.1 with the same text as the Codex version quoted here; its Justel page gives publication 27 January 2026 and entry into force 6 February 2026 (publisher metadata, not a verified effective period)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e7"],"note":"Art. 12.6.1 of the Government decree of 16 May 2014 stands in this wording from 6 February 2026. The settlements that it has ratified are those of the Flemish Enforcement Framework Decree (art. 62), and art. 11.1.1 of the Heritage Decree, which makes that decree apply to heritage enforcement, is archived in a version from 1 April 2026. The later date is used; the ratification rule may have had some effect from 6 February 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000d420

- inputSha256: `04839f62a75152479797c93c8e2964eb20dad427917a33f276fad23ab0273e29`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2a8380afe148dd87f508d443 (cited), flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (cited), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (context), flemish-heritage-government-decree-2014/p-96a71af4bde4dc3752af7341 (context), flemish-heritage-government-decree-2014/p-888c584b8aa8c1db66b30021 (cited), flemish-enforcement-framework-decree-2023-codex/p-35dead060dd53ed2a6223cde (context), flemish-enforcement-framework-decree-2023-codex/p-e25b2617549f239ff6b21ecf (cited), flemish-enforcement-framework-decree-2023-codex/p-d14bfaff509c05d9c6c3201d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d420","kind":"deadline","title":"Heritage restoration or security measure executed ex officio (Government decree Article 12.6.4, § 3): goods removed and stored and not claimed within ninety days may be sold, or given away or destroyed if sale is not possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-888c584b8aa8c1db66b30021","versionId":"1538258","versionStart":"2026-02-06","quote":"§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie dat in een verslag van bewaring."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-888c584b8aa8c1db66b30021","versionId":"1538258","versionStart":"2026-02-06","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die die zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2a8380afe148dd87f508d443","versionId":"1538258","versionStart":"2026-02-06","quote":"§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie zorgt voor de bewaring van de opgeslagen zaken en geeft die zaken terug aan de rechthebbende."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2a8380afe148dd87f508d443","versionId":"1538258","versionStart":"2026-02-06","quote":"De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van de bewaring, zijn voldaan."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2a8380afe148dd87f508d443","versionId":"1538258","versionStart":"2026-02-06","quote":"Als geen van de rechthebbenden als herstelplichtige overtreder of als houder van rechten als vermeld in artikel 71, §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van de bewaring."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-e25b2617549f239ff6b21ecf","versionId":"1544797","versionStart":"2026-09-08","quote":"De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist."}],"actor":{"text":"Bailiff, supervisor or restoration authority that removed and stored the goods","evidenceIds":["e1","e4"]},"action":{"text":"May sell the removed and stored goods if the rightholder has not claimed them within ninety days after the removal. Only if a sale is not possible, may transfer ownership of the goods free of charge to a third party or have them destroyed.","evidenceIds":["e1"]},"conditions":[{"text":"The goods were removed and stored under the power of article 71, § 1, second paragraph, of the Flemish Enforcement Framework Decree of 14 July 2023, which the bailiff, the restoration authority or the supervisor may use when the ex officio execution requires it.","evidenceIds":["e4","e9"]},{"text":"The removal was recorded in a storage report. A copy of that report is given to the person who had the goods under control and, if the rightholder is another person and is known, to the rightholder.","evidenceIds":["e4","e5"]},{"text":"The rightholder has not claimed the goods within ninety days after the removal. Until then the bailiff, supervisor or restoration authority keeps the goods and returns them to the rightholder. It may suspend the release until the costs of the ex officio execution of the administrative restoration or security decision, including its preparation, and the storage costs have been paid. If no rightholder can be regarded as the offender liable for restoration or as a holder of rights referred to in article 71, § 2, second paragraph, of the Framework Decree, the release can be made dependent only on payment of the storage costs.","evidenceIds":["e1","e6","e7","e8"]}],"exceptions":[{"text":"The ninety days need not be awaited once the storage costs, plus the estimated costs of the sale, the free transfer or the destruction, become disproportionately high in relation to the value of the goods. In that case reasonable efforts are made to identify the rightholder and to inform them in time of the intended free transfer or destruction.","evidenceIds":["e2"]}],"timing":[{"text":"Ninety days after the removal, unless the exception for disproportionate costs applies.","evidenceIds":["e1","e2"]},{"text":"A sale, free transfer or destruction may never take place within fourteen days after the copy of the storage report of § 1 was provided, unless the goods are dangerous substances or substances that deteriorate earlier.","evidenceIds":["e3","e5"]}],"limitations":["Draft reading of archived Article 12.6.4. (Codex version 1538258; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Article 12.6.4 has three paragraphs; all three were read. The text does not define 'disproportionately high', does not say who receives the proceeds of a sale, and does not say how the rightholder is identified or informed. Those points are UNKNOWN. Article 71, § 2, second paragraph, of the Framework Decree, which defines the holders of rights, was not read for this record.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-w25-rev-a and claude-w25-rev-b, the scope (article 71, § 1, second paragraph, of the Framework Decree), the storage report and its copy (§ 1) and custody, return and suspension of release (§ 2) were added as conditions. The early-disposal exception now states the comparison with the value of the goods and limits the notice efforts to an intended free transfer or destruction. The fourteen-day bar now runs from the copy of the § 1 storage report, with the exception for dangerous substances or substances that deteriorate earlier. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e9"],"note":"Start of the archived version of art. 71 of the Flemish Enforcement Framework Decree, quoted for the power to remove and store goods. The ninety-day rule itself (art. 12.6.4 of the Government decree of 16 May 2014) stands in this wording from 6 February 2026, and the Framework Decree is shown as applying to heritage enforcement from 1 April 2026. An earlier wording of art. 71, not archived, may have given the same power before 8 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000d481

- inputSha256: `34372f581a904f836abd2696fbc1152c417052ce5ff2060fd4c1df565cec3841`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (context), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (cited), flemish-heritage-government-decree-2014/p-1ee2ae6b22200c6ad057c0c8 (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context), flemish-heritage-decree-2013/p-a686fc647b28f16490b3203a (context), flemish-heritage-decree-2013/p-860d0f44e4a7b755ef08a6ed (cited), flemish-heritage-decree-2013/p-e380f41aeab923ea012ca6e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d481","kind":"financial","title":"Heritage administrative prosecution (Government decree Article 12.7.1): 60% of the proceeds collected yearly by the Flemish authorities go to the municipality of the establishment when local staff drew up the report","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-860d0f44e4a7b755ef08a6ed","versionId":"1507161","versionStart":"2026-04-01","quote":"§ 1. De volgende handelingen of nalatigheden worden bestraft met een exclusieve bestuurlijke geldboete"}],"actor":{"text":"Municipality in which the establishment (vaststelling) took place","evidenceIds":["e1"]},"action":{"text":"Receives 60% of the proceeds collected yearly by the Flemish authorities from the administrative prosecution of the offences and infringements of articles 11.2.2 and 11.2.4 of the Immovable Heritage Decree of 12 July 2013, articles 13/1 and 13/2 of the decree of 29 March 2002 on the protection of nautical heritage, and articles 103 and 104 of the Flemish Enforcement Framework Decree of 14 July 2023.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Municipal staff, staff of an intermunicipal partnership or staff of the local police drew up the official report (proces-verbaal) or the establishment report on which the administrative prosecution is based.","evidenceIds":["e1"]}],"quantities":[{"text":"60% of the proceeds collected yearly. Proceeds are the money collected after deduction of the costs of its forced recovery.","evidenceIds":["e2","e3"]}],"limitations":["Draft reading of archived Article 12.7.1. (Codex version 1538259; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This record states how collected proceeds are shared between the Flemish authorities and a municipality. It creates no fine and no payment duty for an offender, a contractor or any other person. Proceeds of other prosecutions, and cases where other staff drew up the report, are not covered. The text does not say how or when the municipality's share is paid; that is UNKNOWN.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus review claude-20261223-rv2d, the action now names the listed offences and infringements whose administrative prosecution yields the proceeds, the yearly collection by the Flemish authorities and the municipality of the establishment; the report condition and the definition of proceeds are stated separately. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Art. 12.7.1 of the Government decree of 16 May 2014 stands in this wording from 6 February 2026. It shares the proceeds of prosecuting the offences and infringements of arts. 11.2.2 and 11.2.4 of the Heritage Decree. Art. 11.2.4 and art. 11.1.1, which makes the Flemish Enforcement Framework Decree apply, are archived in versions from 1 April 2026. The later date is used. The text does not say whether proceeds of older cases are shared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000d7a1

- inputSha256: `c6ad21e6841747ff1a2176ccfba39f3ac4c1e5d782086a834237eba1c2af6537`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-fdc6de8f31d40275c970a804 (context), flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (cited), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d7a1","kind":"reference","title":"Heritage project call (Government decree Article 10.3.6): the minister launches the call at least on the agency website and fixes all ten listed elements in it","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"In de projectoproep bepaalt de minister al de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"1° het thema, de doelstellingen en de doelgroep van de oproep;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"2° het subsidiepercentage;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"3° het maximumbedrag van de subsidie;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"4° de subsidiabele en niet-subsidiabele projectkosten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"5° de maximale duurtijd en de uiterste startdatum van de projecten;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"7° de deelnemingsvoorwaarden;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"9° de volgende elementen van de aanvraag- en selectieprocedure:"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"a) de indieningstermijn voor het aanvraagdossier;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"b) de dossiersamenstelling van de subsidieaanvraag;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;"},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"e) de wijze van openbaarmaking van de geselecteerde projecten;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"10° de eventuele nadere regels over:"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;"},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie."},{"id":"e20","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e21","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Minister","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must launch a project call under article 10.3.2 at least on the agency's website, and must fix all of the following in the call: (1) the theme, objectives and target group; (2) the subsidy rate; (3) the maximum subsidy amount; (4) the eligible and non-eligible project costs; (5) the maximum duration and latest start date of the projects; (6) the total budget available for the call; (7) the participation conditions; (8) the assessment criteria, possibly supplemented with additional criteria as referred to in article 10.3.8, second paragraph; (9) for the application and selection procedure: the filing term for the application dossier, the composition of the application dossier, the selection procedure and, where applicable, the composition and the working and organisation rules of the jury, the latest date of the selection decision of article 10.3.10, and how the selected projects are made public; (10) any further rules on the execution of the project and progress reporting, the term for filing the substantive and financial final report of article 10.3.13, supervision of the use of the subsidy and its payment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"conditions":[{"text":"The call is launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e20","e21"]}],"limitations":["Draft reading of archived Article 10.3.6. (Codex version 1542446; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Article 10.3.6 got this wording from article 7 of the government decree of 3 April 2026, which enters into force on 15 April 2026 (its article 32). The text of article 10.3.6 in force before that date is not archived, so the content of calls launched earlier is UNKNOWN. Item 10 covers only further rules that the minister chooses to set.","The decision to launch the call needs the prior advice of the Finance Inspectorate (article 10.3.10/1, 1°, in lk-d76bd5d6-b22a-456b-a46f-b7de8f372739); the advice before a grant above EUR 500,000 is a separate rule (lk-59cfc5fe-cdfa-444f-a809-f1aaa0b321c6). The limits of the rate are in lk-4fbf01be-8364-4297-993d-3db84b8afbc5. No call is archived, so the values that a given call fixes are UNKNOWN.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the action now lists all ten elements of the second paragraph, and the transitional rule of articles 30 and 32 of the decree of 3 April 2026 was added as a condition. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e20","e21"],"note":"Art. 32 of the Flemish Government decree of 3 April 2026 puts that decree into force on 15 April 2026, the same date as the Codex version of art. 10.3.6. Under art. 30, calls launched before that date follow the earlier rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000dacd

- inputSha256: `bdb1f3fc5a0421e86885ee70c2b93f038d84610066c96c3b3412b51ec821af4e`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f16daf121e88784c9277c1ae (context), flemish-heritage-government-decree-2014/p-4316a6e3300c809ae3e128b7 (cited), flemish-heritage-government-decree-2014/p-03782631fcdef38084e23b09 (context), flemish-heritage-government-decree-2014/p-ca54d8aa75914a4a9fd26891 (context), flemish-heritage-government-decree-2014/p-b372020f58867e622e9a5aab (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dacd","kind":"reference","title":"Heritage call project subsidy (Government decree Article 10.3.13, § 4): the minister may set further rules in the call on payment, the balance and the content of the final reports","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4316a6e3300c809ae3e128b7","versionId":"1542459","versionStart":"2026-04-15","quote":"§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b372020f58867e622e9a5aab","versionId":"1542459","versionStart":"2026-04-15","quote":"§2. In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in de projectoproep, die ingaat op de dag na de afloop van het project een inhoudelijk eindrapport aan het agentschap, dat minstens de volgende gegevens bevat:"},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Minister, in the project call","evidenceIds":["e1"]},"action":{"text":"May set, in the project call, further rules on the payment of the subsidy, the calculation of the balance, and the mandatory statements and documents in the substantive final report and the financial final report of § 2.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is a project subsidy after a project call; the beneficiary files the final reports of § 2 within the term fixed in the call.","evidenceIds":["e1","e2"]},{"text":"The call is launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e3","e4"]}],"limitations":["Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This record states only the power of § 4. The rules that apply without further rules in the call are in § 1 (advance of 70% at the start), § 2 (minimum content of the substantive and financial final reports), § 3 (further explanations or proof on request) and § 5 (recovery of overpayments) of article 10.3.13. Article 10.3.13 was replaced by article 14 of the government decree of 3 April 2026, in force on 15 April 2026 (its article 32); the earlier text is not archived, so the rules for calls launched before that date are UNKNOWN.","The project subsidy that the minister grants on his own initiative for exceptional, unforeseen or urgent projects (article 10.3.19) is not granted after a call; its payment and final reports follow article 10.3.19, § 6, with the term set in the award decision.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the transitional rule of articles 30 and 32 of the decree of 3 April 2026 was added as a condition, the power was tied to the call and the reports of § 2, and the special subsidy of article 10.3.19 was distinguished. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e3","e4"],"note":"Art. 32 of the Flemish Government decree of 3 April 2026 puts that decree into force on 15 April 2026, the same date as the Codex version of art. 10.3.13. Under art. 30, the power described here does not cover calls launched before that date; those follow the earlier rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000dbfb

- inputSha256: `55948794642a51b244415a2f8166436c71b7afb68a9ff4f6f0088a6859dee3e9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1ab3c055b908df02664e0955 (context), flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (cited), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-8e56c51853073279b592c147 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-1a51062051e48937fcf499a0 (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-24f4694476a9501aaf3902f6 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dbfb","kind":"threshold","title":"Special heritage project subsidy for exceptional, unforeseen or urgent projects (Government decree Article 10.3.19, § 5): Finance Inspectorate advice before a grant above EUR 500,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9a60d94269add89c9e541fa6","versionId":"1542462","versionStart":"2026-04-15","quote":"§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-1a51062051e48937fcf499a0","quote":"Art. 16. Aan hoofdstuk 10 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt een afdeling 4, die bestaat uit een artikel 10.3.19 toegevoegd die luidt als volgt:"},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Minister, who grants the subsidy by ministerial decision","evidenceIds":["e1","e2"]},"action":{"text":"Must obtain the prior advice of the Finance Inspectorate before granting the subsidy by ministerial decision if the subsidy granted is higher than EUR 500,000.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the project subsidy that the minister grants on his own initiative, within the budget credits, to projects of an exceptional, unforeseen or urgent nature that fit the policy objectives of the Immovable Heritage policy note (§ 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"For a subsidy of EUR 500,000 or less, § 5 requires no advice before the grant.","evidenceIds":["e1"]}],"timing":[{"text":"Article 10.3.19 was inserted by article 16 of the government decree of 3 April 2026, which enters into force on 15 April 2026.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Threshold: a granted amount higher than EUR 500,000.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This rule does not apply to project subsidies after a call, for which article 10.3.10/1 sets the advice rules (lk-d76bd5d6-b22a-456b-a46f-b7de8f372739 and lk-59cfc5fe-cdfa-444f-a809-f1aaa0b321c6). § 5 says nothing about other financial controls; whether others apply is UNKNOWN here, and the government decree Vlaamse Codex Overheidsfinanciën of 17 May 2019 is not archived.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the title and a condition now name the special subsidy of § 1, the call subsidies are distinguished, and the start date is taken from articles 16 and 32 of the decree of 3 April 2026. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e3","e4"],"note":"Art. 16 of the Flemish Government decree of 3 April 2026 inserted art. 10.3.19, and art. 32 puts the decree into force on 15 April 2026. The article did not exist before. The transitional rule of art. 30 is only about project calls, not about this special subsidy."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000dccf

- inputSha256: `8fdc7d1446107996c9d1c124994eb3bd4eac403bfbd4e93530a1e297990de5e9`
- dependencyDigests: `{"lk-2378e5c4-7746-4bef-8c61-ef82401d3720": "f68e6b9ed365bd144e734a5d50dca77419b0e91f0ebd4198537dffcfb3839184"}`
- passages: flemish-heritage-government-decree-2014/p-11cbe1d587dac6ab61569ad9 (context), flemish-heritage-government-decree-2014/p-176f37940c6bc8c09f702a42 (cited), flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (context), flemish-heritage-enforcement-amendment-2025-12-12/p-cd6db0c94c6649c3c3afb6f5 (context), flemish-heritage-enforcement-amendment-2025-12-12/p-f7803da689f4f51ac6950899 (cited), flemish-heritage-enforcement-amendment-2025-12-12/p-dd9534522ebe12fff9e18543 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dccf","kind":"exception","title":"Heritage enforcement (Government decree Article 12.4.1, § 11): persons with the necessary knowledge and qualities but without the required training may be appointed as supervisor or heritage inspector for one non-renewable five-year term","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-176f37940c6bc8c09f702a42","versionId":"1549970","versionStart":"2026-09-08","quote":"§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar."},{"id":"e2","sourceId":"flemish-heritage-enforcement-amendment-2025-12-12","passageId":"p-f7803da689f4f51ac6950899","quote":"§ 11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder voor een niet-verlengbare termijn van vijf jaar."}],"actor":{"text":"Authority that appoints heritage supervisors or heritage inspectors (not named in § 11)","evidenceIds":["e1"]},"action":{"text":"May, by way of derogation from § 2 and without prejudice to § 9, appoint persons who have the necessary knowledge and qualities but have not yet followed the required training as supervisor or as heritage inspector (inspecteur Onroerend Erfgoed) for a non-renewable term of five years.","evidenceIds":["e1"]},"timing":[{"text":"One term of five years, which cannot be renewed.","evidenceIds":["e1"]},{"text":"In the text of the amending government decree of 12 December 2025, § 11 allowed the appointment only as supervisor. The appointment as heritage inspector appears in Codex version 1549970 (publisher start 2026-09-08, not verified).","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","In the archived amending government decree of 12 December 2025, § 11 allowed the appointment only as supervisor (toezichthouder). The words 'or heritage inspector' appear in Codex version 1549970 (publisher start 2026-09-08); the act that added them is not archived, so the inspector part is read only from the Codex consolidation and its start date is not verified. The entry into force of the decree of 12 December 2025 was not checked in its text.","§ 11 derogates only from § 2. It does not concern the training for the capacity of judicial police officer (§ 5). The start of the training requirements (§ 9, first paragraph) is in lk-2378e5c4-7746-4bef-8c61-ef82401d3720, which also repeats this derogation as an exception. No record holds the § 2 rule itself.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, 'suitably knowledgeable' was replaced by the necessary knowledge and qualities, the version history of the inspector part was added, and the record is linked to the § 9 start rule. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2378e5c4-7746-4bef-8c61-ef82401d3720","evidenceIds":["e1"],"note":"§ 11 applies without prejudice to § 9, whose first paragraph sets when the training requirements start to apply."}],"unresolvedReferences":[{"type":"EXCEPTION_TO","citation":"Heritage government decree of 16 May 2014, article 12.4.1, § 2 (training required before designation as supervisor)","sourceId":"flemish-heritage-government-decree-2014","evidenceIds":["e1"],"note":"No record states the § 2 rule yet."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e1"],"note":"Start of the archived version of art. 12.4.1 of the Government decree of 16 May 2014, the first one that names the heritage inspector in § 11. For supervisors alone, § 11 was already in the decree of 12 December 2025, in force on 6 February 2026 according to Justel. The act that added the inspector is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000dcd0

- inputSha256: `3d39f04c876279b1b0764317a54fb25783b2a22eb151a5a0f274efbd2f991256`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-176f37940c6bc8c09f702a42 (context), flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (cited), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-government-decree-2014/p-4ef9199cb1359aa130dce4bf (cited), flemish-heritage-government-decree-2014/p-1688a50bc23bd59c321a8563 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dcd0","kind":"obligation","title":"Heritage enforcement (Government decree Article 12.4.1, § 12): supervisors attend continuing training on the six subjects of § 2 when summoned","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4bfb23d3c2d746b86d67265e","versionId":"1549970","versionStart":"2026-09-08","quote":"§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4bfb23d3c2d746b86d67265e","versionId":"1549970","versionStart":"2026-09-08","quote":"Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"2° processen-verbaal en verslagen van vaststelling opstellen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"3° communicatievaardigheden en conflictbeheersing;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"4° verdachten en getuigen verhoren;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving."}],"actor":{"text":"Heritage supervisors, including the supervisors referred to in article 107, first paragraph, of the Flemish Enforcement Framework Decree of 14 July 2023","evidenceIds":["e1"]},"action":{"text":"Must attend continuing training on the subjects of § 2, first paragraph, 1° to 6° (the proportionate use of the supervision and investigation powers of chapter 2 of the Framework Decree; drawing up official reports and establishment reports; communication skills and conflict management; questioning suspects and witnesses; the use of the power to impose security measures of chapter 5 of the Framework Decree; knowledge of immovable and nautical heritage and the relevant rules) when the Justice and Enforcement Agency or the heritage agency summons them.","evidenceIds":["e1","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The Justice and Enforcement Agency or the heritage agency has summoned the supervisor for the training.","evidenceIds":["e1"]}],"exceptions":[{"text":"§ 12 does not apply to staff of the operational framework of the police services referred to in article 2 of the Police Function Act of 5 August 1992.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","§ 12 is continuing training on summons. The initial training required before designation (§ 2) and its start (§ 9, first paragraph, lk-2378e5c4-7746-4bef-8c61-ef82401d3720) are separate rules, as is the duty of staff already in office and early appointees to follow training when summoned (§ 9, third paragraph, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b). The text sets no frequency or length for the continuing training; that is UNKNOWN. § 12 has the same wording in the archived amending government decree of 12 December 2025.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923, the action now lists the six subjects of § 2, includes the supervisors of article 107, first paragraph, of the Framework Decree, and states the police exclusion as an exception; § 12 is distinguished from the initial training. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of art. 12.4.1 of the Government decree of 16 May 2014, which holds §§ 2 and 12 as quoted. The decree of 12 December 2025, in force on 6 February 2026 according to Justel, already had § 12 in the same words, so the training duty probably applied before 8 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0b160003-a110-4e16-8016-00000000df0d

- inputSha256: `bda399d0e7750d26736ad89a9a50818e72abf00036883fa4ed974e90a9fd68f7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-20c4ef40ed914b607787d283 (context), flemish-heritage-government-decree-2014/p-47d40336cadd2450c2e15833 (cited), flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context), flemish-heritage-actor-subsidies-amendment-2026-10-16/p-b1c76c43ecca01d2789b7b62 (context), flemish-heritage-actor-subsidies-amendment-2026-10-16/p-a2f35018f0116d8d1c285544 (cited), flemish-heritage-actor-subsidies-amendment-2026-10-16/p-41127524acab0a3c8f1c3fe2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000df0d","kind":"reference","title":"Heritage operating subsidy for foundations and associations (Government decree Article 10.1.48, first paragraph): minimum content of the award decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"1° de beoogde doelstellingen die met de subsidie ondersteund worden;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"3° de indicatoren voor de evaluatie;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"4° de periode waarin de gesubsidieerde activiteiten plaatsvinden;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"5° het bedrag van de subsidie en de eventuele indexering van de subsidie;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"6° de subsidiabele en niet-subsidiabele kosten;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"7° de eventuele nadere regels voor de rapportering, het toezicht en de evaluatie van de subsidie;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"8° de eventuele specifieke modaliteiten over de uitbetaling;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"9° de eventuele nadere voorwaarden voor het gebruik van de subsidie en voor de gesubsidieerde activiteiten."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."},{"id":"e12","sourceId":"flemish-heritage-actor-subsidies-amendment-2026-10-16","passageId":"p-a2f35018f0116d8d1c285544","quote":"Artikel 2. ( 03/12/2026 - ... )"}],"actor":{"text":"Minister, who grants the operating subsidy of article 10.1.44","evidenceIds":["e1","e11"]},"action":{"text":"The award decision of the operating subsidy contains at least: (1) the objectives supported by the subsidy; (2) the activities through which those objectives are achieved; (3) the indicators for the evaluation; (4) the period in which the subsidised activities take place; (5) the amount of the subsidy and any indexation; (6) the eligible and non-eligible costs; (7) any further rules for reporting, supervision and evaluation of the subsidy; (8) any specific payment arrangements; (9) any further conditions for the use of the subsidy and for the subsidised activities.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"The subsidy is the operating subsidy that the minister grants on his own initiative, within the budget credits, to a foundation or association with legal personality whose structural work aims among other things to contribute to Flemish immovable heritage policy (article 10.1.44).","evidenceIds":["e11"]}],"limitations":["Draft reading of archived Article 10.1.48. (Codex version 1553523; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This record covers only the first paragraph of article 10.1.48. The criteria for fixing the amount (second paragraph), the adjustment of the action plan and cost estimate (third paragraph) and the minister's power to adjust multi-year amounts (fourth paragraph) are separate rules not stated here. The exclusions of article 10.1.44 for certain public bodies and other legal persons are not stated here. The archived government decree of 16 October 2026 contains this text; its entry into force was not verified here.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the action now lists all nine minimum elements, the minister is named as actor and the operating subsidy of article 10.1.44 is stated as a condition. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e11","e12"],"note":"Start of the archived Codex versions of arts. 10.1.44 and 10.1.48 of the Government decree of 16 May 2014. Art. 2 of the Flemish Government decree of 16 October 2026 added both articles, and the Codex shows that article from the same date. The decree has no entry-into-force clause of its own for these articles in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0c201a87-3068-484f-9f62-e711e2b57bc3

- inputSha256: `2ce47d11320c909351be954a83ea5ed5c260068c33a15de0f3617d126f2f46c4`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (context), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (cited), flemish-heritage-government-decree-2014/p-15d59917c630ae697df22b43 (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201a87-3068-484f-9f62-e711e2b57bc3","kind":"deadline","title":"Heritage administrative restoration appeal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"4° het bevat een kopie van de bestreden beslissing."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;"}],"actor":{"text":"Offender subject to administrative public restoration or restrictive measure","evidenceIds":["e1","e2"]},"action":{"text":"May appeal to the minister within a lapse period of twenty days from notification of the decision, through the measures register or by secure delivery addressed to the minister. The appeal does not suspend the decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On pain of inadmissibility, the notice of appeal: (1) states the appellant's first name, surname and home address, or company name and seat, and, if the appellant chooses domicile at their counsel, says so; (2) is signed by the appellant or their counsel, with a written authorisation unless the counsel is registered as an advocate or trainee advocate; (3) states the subject of the appeal and describes the arguments; and (4) contains a copy of the contested decision.","evidenceIds":["e3","e4","e12","e5","e6","e7"]},{"text":"An appellant who wants to be heard says so in the notice of appeal.","evidenceIds":["e2"]}],"exceptions":[{"text":"A copy of the contested decision is not required if the appeal is filed through the measures register.","evidenceIds":["e8"]},{"text":"A procedure to impose an administrative public restoration measure that was formally started before the Flemish Enforcement Framework Decree became applicable to the regulation concerned is handled under the procedural rules that applied then, by the bodies competent then. The appeal rules in this record are therefore not established for such a procedure. The framework decree became applicable to the enforcement chapter of the Immovable Heritage Decree through article 11.1.1, § 1, of that decree.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The appeal period of twenty days from notification is a lapse period: the right to appeal ends when it has passed.","evidenceIds":["e2"]},{"text":"If the notice does not meet the conditions, the minister asks by secure delivery for it to be put right. The appellant does so through the measures register or by secure delivery within 7 days after notification of that request.","evidenceIds":["e9"]}],"limitations":["Draft reading of archived Article 12.6.2. (Codex version 1538256; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say how the days are counted. Article 7 of the Flemish Enforcement Framework Decree (p-3af1a08e60bcb42641274e22) has general rules: a term starts on the next day and runs in calendar days, a registered letter is deemed received on the third working day after posting unless the contrary is proved, and a written communication is in time if it is sent or handed over within the term. Its rules on the start and calculation of terms are written for terms set by the framework decree itself, so their use for the twenty days of article 12.6.2 is not settled by the text.","The article does not say what follows if the notice is not put right within 7 days; the conditions themselves apply on pain of inadmissibility. The minister's decision periods and the implied rejection in § 3 are not stated here.","Transition (article 105, § 2, of the framework decree): the date on which the framework decree became applicable to heritage enforcement is not verified. The archived article 11.1.1 of the Immovable Heritage Decree has publisher start 1 April 2026, while article 12.6.2 has publisher start 6 February 2026; both are publisher dates only. The earlier appeal rules are not archived: the period, form and competent body for older procedures are UNKNOWN. Negative scenario: for a restoration procedure formally started before the framework decree applied, do not use the twenty-day period of this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the admissibility conditions, the exception for filing through the register, the 7-day repair period and the effect of the lapse period were added from article 12.6.2, § 1.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr1, the transitional exception of article 105, § 2, of the framework decree, the choice of domicile at counsel and the general rules on terms of article 7 of that decree were added.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e10","e11"],"note":"Start of the archived version of art. 11.1.1 of the Heritage Decree, which makes the Flemish Enforcement Framework Decree apply to heritage enforcement. The appeal rules (art. 12.6.2 of the Government decree of 16 May 2014) stand in this wording from 6 February 2026, but procedures formally started before the Framework Decree applied to heritage keep the old rules (its art. 105, § 2). The later date is therefore used."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (context by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (cited by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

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

### flemish-heritage-decree-2013 p-77efab05f3a9ad6abad53142 (context by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
20° beveiligde zending : een van de volgende betekeningswijzen :
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
20°/1 bufferzone: de zone, vastgelegd door het werelderfgoedcomité, rond of naast het werelderfgoed;
21° code van goede praktijk : geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en met betrekking tot het gebruik van detectoren en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap;
21° /1 cultuurgoederen: roerende goederen die omwille van hun erfgoedwaarde van algemeen belang zijn, waarvan het samen voorkomen met het gebouw een bijzondere waarde heeft en die ofwel ontworpen zijn voor of vervaardigd met het beschermd goed ofwel gerelateerd zijn aan de functie van het beschermd goed en waarvoor historische verbondenheid met het beschermd goed aangetoond kan worden. Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;
21°/2 cultuurhistorische landschapszorg: het stimuleren van het behoud, het herstel en de ontwikkeling van cultuurhistorische, fysisch-geografische en esthetische landschapswaarden en van typische landschapskenmerken waaronder kleine landschapselementen;
22° cultuurhistorisch landschap : een begrensde grondoppervlakte met een geringe dichtheid van bebouwing en een onderlinge samenhang waarvan de verschijningsvorm en de samenhang het resultaat zijn van natuurlijke processen en van maatschappelijke ontwikkelingen van algemeen belang wegens de erfgoedwaarde;
22° /1 datum van kennisgeving: tenzij een kennisgeving is gedaan met een beveiligde zending, worden ten aanzien van de geadresseerde de termijnen die beginnen te lopen vanaf een kennisgeving berekend:
a) als de kennisgeving is gedaan met een gewone brief: vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
b) als de kennisgeving is gebeurd per e-mail: vanaf de datum van de verzending, tenzij de geadresseerde het tegendeel bewijst;
23° erfgoedelementen : de structurele en visuele componenten die de eigenheid van het onroerend erfgoed bepalen en die de waarden vormen die aan de grondslag liggen van een bescherming;
24° erfgoedkenmerk : typologie, stijl, cultuur, datering, materiaal, biologische soort, thema of ander kenmerk;
25° erfgoedlandschap : een gebied dat wegens de erfgoedwaarde overeenkomstig de geldende regelgeving opgenomen is in een ruimtelijk uitvoeringsplan op basis van een onroerenderfgoedrichtplan of vastgestelde inventaris;
26° erfgoedwaarde : de archeologische, architecturale, artistieke, culturele, esthetische, historische, industrieel-archeologische, technische waarde, ruimtelijk-structurerende, sociale, stedenbouwkundige, volkskundige of wetenschappelijke waarde waaraan onroerende goederen en de cultuurgoederen die er integrerend deel van uitmaken hun huidige of toekomstige maatschappelijke betekenis ontlenen;
27° gebruiker : de natuurlijke persoon of rechtspersoon die houder is van een zakelijk of persoonlijk recht, met uitsluiting van de eigenaar, blote eigenaar, erfpachthouder, opstalhouder of leasinggever;
27° /1 ...;
28° handelingen : werkzaamheden, wijzigingen of activiteiten met gevolgen voor erfgoedwaarden;
28° /1 ingreep in de bodem: elke wijziging van de eigenschappen van de ondergrond door de verwijdering of toevoeging van materie, de verhoging of verlaging van de grondwatertafel, of het samendrukken van de materialen waaruit de ondergrond bestaat. Voor de berekening van de totale oppervlakte van de ingreep in de bodem wordt rekening gehouden met de oppervlakte van de vergunningsplichtige werken of handelingen zoals opgenomen in de vergunningsaanvraag;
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

### flemish-heritage-local-policy-amendment-2022-09-02 p-469d26ae582013b32ea38945 (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Afdeling 1. Wijzigingen van het Onroerenderfgoedbesluit van 16 mei 2014 (... - ...)
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-a3508eaaab6ac11c10a07f2a (cited by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 1. ( 01/01/2023 - ... )
In artikel 2 van het Onroerenderfgoedbesluit van 16 mei 2014, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, worden de volgende wijzigingen aangebracht:
1° punt 11°, a, 6) wordt vervangen door wat volgt:
"11°, a, 6) tuinen of parken met erfgoedwaarde en bomen";
2° er wordt een punt 11° /1 ingevoegd, dat luidt als volgt:
"11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;";
3° punt 12° /1 en punt 12° /2 worden opgeheven;
4° er wordt een punt 14° /1 ingevoegd, dat luidt als volgt:
"14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;";
5° een punt 27° /1 wordt ingevoegd, dat luidt als volgt:
"27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f67d9c530a13a8f6eab8c196 (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 2. ( 01/01/2023 - ... )
```

### flemish-heritage-amendment-2024-01-26 p-1c3bd1960e96b7d1e555e8fd (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Inhoud
( ... - ... )
Rechtsgronden
Dit besluit is gebaseerd op:
- de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
- het Onroerenderfgoeddecreet van 12 juli 2013, artikel 6.3.2, artikel 9.1.1, gewijzigd bij het decreet van 15 juli 2016, en artikel 10.2.1, gewijzigd bij de decreten van 13 juli 2018, 10 juni 2022 en 9 juni 2023.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 9 september 2023.
- Er is op 11 december 2023 bij de Raad van State een aanvraag ingediend voor een advies binnen 30 dagen, met toepassing van artikel 84, §1, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. De ingediende aanvraag werd ingeschreven op de rol van de afdeling Wetgeving van de Raad van State onder het nummer 75.076/3 en werd op 14 december 2023 van de rol afgevoerd, overeenkomst artikel 84, §5, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Financiën en Begroting, Wonen en Onroerend Erfgoed.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-heritage-amendment-2024-01-26 p-dedb285a935f50e60840b6af (cited by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 1. ( 01/01/2025 - ... )
Aan artikel 2 van het Onroerenderfgoedbesluit van 16 mei 2014, gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt een punt 11° /2 toegevoegd, dat luidt als volgt:
“11°/2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;”.
```

### flemish-heritage-amendment-2024-01-26 p-510fd4c28298a7f9e232a880 (context by lk-058f6c83-9ce0-47a0-bb4a-b0eef5d99974)

```text
Artikel 2. ( 16/03/2024 - ... )
Aan artikel 6.6.1 van hetzelfde besluit wordt een tweede lid toegevoegd, dat luidt als volgt:
“De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.”.
```

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (cited by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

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

### flemish-heritage-government-decree-2014 p-76d8e5f52cd7e40f1a590c74 (context by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
Het agentschap bezorgt de aanvrager schriftelijk en binnen een termijn van vijftien dagen, die ingaat op de dag na de ontvangst van de aanvraag, een ontvankelijkheidsbewijs of deelt mee dat de aanvraag onvolledig is en met welke stukken de aanvraag moet worden aangevuld. De aanvrager bezorgt binnen een termijn van vijftien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling de aanvullende stukken aan het agentschap, waarna het dossier al dan niet ontvankelijk wordt verklaard.
Het agentschap onderzoekt de ontvankelijke aanvraag en beslist binnen een termijn van zestig dagen, die ingaat op de dag na de ontvangst van de aanvraag, over de aanvraag tot aanduiding als erkende archeoloog. Deze termijn kan met dertig dagen worden verlengd als het agentschap het nodig acht het advies van de Commissie in te winnen. Deze verlenging moet binnen de eerste termijn van zestig dagen, schriftelijk aan de aanvrager worden gemeld.
Het agentschap deelt zijn beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de beslissing, schriftelijk mee aan de aanvrager. Het agentschap bezorgt tegelijk met de beslissing tot aanduiding als erkende archeoloog een legitimatiebewijs van erkende archeoloog. Als de aanvrager na het verstrijken van deze termijn geen beslissing van het agentschap heeft ontvangen, wordt de aanvraag tot aanduiding als erkende archeoloog geacht geweigerd te zijn.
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

### flemish-heritage-government-decree-2014 p-41d72102ebe98881f530324e (context by lk-0b160003-a110-4e16-8016-00000000d22d, lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
De minister, of de gemachtigde van de minister, wijst de personeelsleden van het agentschap aan die optreden als beboetingsinstantie.
```

### flemish-heritage-government-decree-2014 p-7a80d31e2c7b461020f7ecfe (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
De leidend ambtenaar van het agentschap wijst de inspecteurs Onroerend Erfgoed aan onder de personeelsleden van het agentschap, met inbegrip van de personeelsleden van de Vlaamse overheid die ter beschikking zijn gesteld van het agentschap.
De inspecteurs Onroerend Erfgoed beschikken over de bevoegdheden, vermeld in artikel 87 en 88 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
```

### flemish-heritage-government-decree-2014 p-67eb5edc2721608cb23815f4 (cited by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§1. De leidend ambtenaar van het agentschap kan personeelsleden van het agentschap aanstellen als toezichthouders als vermeld in artikel 8, §2, eerste lid, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013.
Daarnaast kunnen de personen vermeld in artikel 8, §2, eerste lid, 3°, 4° en 5°, van het voormelde decreet worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, voor zover ze voldoen aan de op hen toepasselijke opleidingsvereisten vermeld in artikel 12.4.1. van dit besluit.
```

### flemish-enforcement-framework-decree-2023-codex p-4800bffcfa0f39486cd22a5d (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
Toezichthouders kunnen verdachten en getuigen van misdrijven en inbreuken verhoren. Onverminderd het tweede lid, wordt het verhoor afgenomen volgens de regels die gelden in strafzaken.
Het verhoor, vermeld in het eerste lid, kan worden afgenomen door middel van een videoconferentie in plaats van door verschijning in de persoon, wanneer voldaan is aan de volgende voorwaarden:
1° zowel de toezichthouder die het verhoor afneemt, de persoon die wordt verhoord als de advocaat die hem desgevallend tijdens het verhoor bijstaat bevestigen hun akkoord met het verhoor via een videoconferentie en de opname ervan;
2° de videoconferentie en de opname ervan gebeurt via een platform dat voorziet in de vereiste technische en organisatorische beveiliging;
3° de toezichthouder stelt van het verhoor een proces-verbaal op waarin hij de belangrijkste elementen van het onderhoud vermeldt;
4° de opname wordt bewaard in het digitaal klassement, vermeld in artikel 4 van dit decreet, en is in het digitaal klassement raadpleegbaar onder dezelfde voorwaarden als het proces-verbaal, vermeld in punt 3°, waarvan het geacht wordt deel van uit te maken.
```

### flemish-enforcement-framework-decree-2023-codex p-81342879e078b8137a15584a (cited by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§1. Op uitdrukkelijk en gemotiveerd verzoek van de toezichthouder die de Vlaamse Regering daarvoor aanwijst, kan de politierechter een visitatie toestaan, die het mogelijk maakt om zich met behulp van de politiediensten en zo nodig met braak toegang te verschaffen tot de plaatsen, vermeld in artikel 18 van dit decreet, en bewijzen in zekerheid te stellen als vermeld in artikel 17 van dit decreet. Artikel 44 van de wet op het politieambt van 5 augustus 1992 is van toepassing.
De politierechter motiveert de machtiging, vermeld in het eerste lid, en vermeldt minstens al de volgende elementen:
1° de te bezoeken plaats;
2° het onderzoek waarin de visitatie kadert;
3° de toezichthouders die de machtiging kunnen gebruiken;
4° de geldigheidsduur van de machtiging, die niet langer mag zijn dan één maand.
De politierechter verleent alleen een machtiging als vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° er zijn voldoende aanwijzingen dat op de te doorzoeken plaats bewijselementen kunnen worden aangetroffen van een misdrijf of een inbreuk die binnen de opsporingsbevoegdheid valt van de toezichthouder die om de machtiging verzoekt;
2° de visitatie is noodzakelijk om het bewijs te leveren van het misdrijf of de inbreuk;
3° de visitatie is proportioneel in het licht van de ernst van het misdrijf of de inbreuk;
4° de maximale bestuurlijke geldboete waarmee de inbreuk of het misdrijf kan worden gesanctioneerd, is hoger dan 5000 euro.
```

### flemish-enforcement-framework-decree-2023-codex p-4293a9e3aeb07f72be7cf8c0 (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§2. De toezichthouder toont onmiddellijk de machtiging die voor de visitatie verleend is.
De visitatie mag alleen plaatsvinden tussen 5 en 21 uur, tenzij de rechter op gemotiveerd verzoek van de toezichthouder, vermeld in paragraaf 1, de visitatie ook buiten die uren heeft toegestaan.
Het doorzoeken van de plaats, met inbegrip van de daar aanwezige informaticasystemen, is alleen toegelaten als de machtiging daarin uitdrukkelijk voorziet, met specifieke aanduiding van de bewijselementen waarnaar gezocht mag worden.
Op het doorzoeken van informaticasystemen zijn de in artikel 19 gestelde voorwaarden van toepassing.
Naar aanleiding van de visitatie wordt een volledige lijst van alle opsporingshandelingen die tijdens de visitatie zijn gesteld, in het proces-verbaal of verslag van vaststelling opgenomen dat naar aanleiding daarvan wordt opgesteld.
```

### flemish-heritage-decree-2013 p-dd1e8ee285a00447388ea706 (context by lk-0b160003-a110-4e16-8016-00000000d22d, lk-0b160003-a110-4e16-8016-00000000d2f2, lk-0b160003-a110-4e16-8016-00000000d481, lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
...
```

### flemish-heritage-decree-2013 p-19d077540184f88d01393560 (cited by lk-0b160003-a110-4e16-8016-00000000d22d, lk-0b160003-a110-4e16-8016-00000000d2f2, lk-0b160003-a110-4e16-8016-00000000d481, lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk.
In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-heritage-decree-2013 p-58ea3c205f885b4950db4dc7 (context by lk-0b160003-a110-4e16-8016-00000000d22d, lk-0b160003-a110-4e16-8016-00000000d2f2, lk-0b160003-a110-4e16-8016-00000000d481, lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. De uitvoering van handelingen conform de maatregelen die zijn besloten in een herstelschikking, kan nooit leiden tot het verval van het recht om voor de voormelde handelingen een premie aan te vragen volgens de normaal geldende regels.
```

### flemish-heritage-government-decree-2014 p-d98ebb007273675add6b76fb (cited by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
§1. Binnen de grenzen van hun bevoegdheid als herstelinstantie kunnen ook de burgemeester of zijn plaatsvervanger herstelschikkingen sluiten. Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-cba319dad494228b7a3cbef5 (cited by lk-0b160003-a110-4e16-8016-00000000d2f2, lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister.
```

### flemish-heritage-government-decree-2014 p-798e391529c6e653609bad7b (cited by lk-0b160003-a110-4e16-8016-00000000d2f2, lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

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

### flemish-enforcement-framework-decree-2023 p-cf61e08737ea5f6689dd2cbe (context by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
Art. 61. In de herstelschikking kan de herstelinstantie al de volgende beslissingen nemen:
1° feitelijk herstel toestaan door het realiseren van een met de referentietoestand gelijkwaardige toestand, die aangepast is aan het project dat de personen, vermeld in artikel 60, eerste lid, 2°, willen realiseren;
2° een korting van maximaal 50% toestaan op het herstel bij financieel equivalent dat conform artikel 48 is verschuldigd;
3° bepalen dat premies, subsidies en andere vormen van steun die aan partijen bij de herstelschikking, andere dan overtreders, worden uitgekeerd voor werken en diensten die binnen de herstelplicht vallen, ten dele niet zullen worden teruggevorderd van de overtreders, met een maximum van 50%;
4° bepalen dat de overtreder voor de uitvoering van werken en diensten die binnen zijn herstelplicht vallen, toch deels in aanmerking kan komen voor premies, subsidies en andere vormen van steun die conform de normale regels te verkrijgen zijn, met een maximum van 50%;
5° toestaan dat in een andere zekerheidsstelling wordt voorzien dan de wettelijke hypotheek, vermeld in artikel 71, § 3;
6° de herstelplicht verdelen onder de personen met wie de herstelschikking wordt gesloten, of sommige personen daarvan vrijstellen.
De voordelen, vermeld in het eerste lid, 2° tot en met 6°, gelden alleen voor de personen die tot de herstelschikking zijn toegetreden.
```

### flemish-enforcement-framework-decree-2023 p-02aec9e7e2ea257c2fdd7422 (cited by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
Art. 62. § 1. De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:
1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaamse overheid die de Vlaamse Regering aanwijst;
2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is. De voormelde akte kan pas worden verleden als de instrumenterende ambtenaar daarvoor de toestemming heeft verkregen van het personeelslid of de instantie, vermeld in punt 1°.
Als de herstelschikking voorziet in de voordelen, vermeld in artikel 61, eerste lid, 3° en 4°, verzoekt het personeelslid of de instantie, vermeld in het eerste lid, 1°, de leidend ambtenaar van de entiteit die instaat voor de uitbetaling van de premie of subsidie om goedkeuring.
Deze paragraaf is niet van toepassing als de herstelschikking wordt gesloten met een lid van de Vlaamse Regering die optreedt in de hoedanigheid van bevoegde herstelinstantie.
§ 2. De Vlaamse Regering kan onder voorwaarden die ze bepaalt, aan herstelinstanties die niet tot de Vlaamse overheid behoren, de bevoegdheid verlenen om herstelschikkingen te sluiten als vermeld in paragraaf 1.
§ 3. De kosten voor de opmaak, registratie en overschrijving van de authentieke akte of bekrachtigde herstelschikking vallen ten laste van de personen met wie de herstelschikking is aangegaan.
Het herstel dat in de herstelschikking is afgesproken, is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt aangegaan, behoudens andersluidende afspraken met toepassing van artikel 61, eerste lid, 6°.
HOOFDSTUK 5. - Beveiliging
Afdeling 1. - Algemene bepalingen
```

### flemish-enforcement-framework-decree-2023 p-ac48b72c1e4f465ab5f1dd4d (context by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
Art. 63. § 1. Voor de volgende doeleinden kunnen toezichthouders en herstelinstanties beveiligingsmaatregelen opleggen aan rechtsonderhorigen:
1° misdrijven of inbreuken of het voortzetten ervan voorkomen;
2° normschendingen voorkomen die publieke verliezen veroorzaken of dreigen te veroorzaken;
3° de verdere toename van publieke verliezen vertragen of uitsluiten.
§ 2. Beveiligingsmaatregelen kunnen strekken tot:
1° de uitvoering of de staking van handelingen;
2° het verbod om toegang te nemen tot welbepaalde onroerende goederen;
3° het verbod op of beperkingen aan het gebruik van roerende en onroerende goederen;
4° de volledige of gedeeltelijke sluiting van bedrijven, inrichtingen en instellingen;
5° het meenemen, bewaren of verwijderen van daarvoor vatbare zaken, met inbegrip van afvalstoffen en planten;
6° het elders onderbrengen of euthanaseren van dieren;
7° het ter plaatse of elders vernietigen van zaken waarvan het bezit of het gebruik verboden is;
8° het ter plaatse of elders vernietigen van voor verrotting of bederf vatbaar organisch materiaal, met inbegrip van dode dieren;
9° het ter plaatse vrijlaten van illegaal gehouden inheemse beschermde diersoorten in goede conditie.
§ 3. Een beveiligingsmaatregel is evenredig met de ernst van de misdrijven, inbreuken, normschendingen en publieke verliezen die ze beoogt te voorkomen of uit te sluiten. Een beveiligingsmaatregel mag geen onevenredige schade toebrengen aan de belangen van de overtreder of derden.
Voor de Vlaamse regelgeving die ze aanwijst, kan de Vlaamse Regering:
1° het opleggen van beveiligingsmaatregelen beperken;
2° een maximale geldigheidsduur van een beveiligingsmaatregel opleggen;
3° een beveiligingsmaatregel verbinden aan bijkomende voorwaarden;
4° een beveiligingsmaatregel voorbehouden voor herstelinstanties;
```

### flemish-heritage-government-decree-2014 p-2a8380afe148dd87f508d443 (cited by lk-0b160003-a110-4e16-8016-00000000d420)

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

### flemish-heritage-government-decree-2014 p-96a71af4bde4dc3752af7341 (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door het Onroerenderfgoeddecreet van 12 juli 2013 worden beschermd, en die zijn opgenomen in de bijlage die bij dit besluit is gevoegd, op basis van de regels en de forfaitaire bedragen, vermeld in de bijlage die bij dit besluit is gevoegd.
```

### flemish-heritage-government-decree-2014 p-888c584b8aa8c1db66b30021 (cited by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die die zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-enforcement-framework-decree-2023-codex p-35dead060dd53ed2a6223cde (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§7. Als een onregelmatigheid is hersteld bij financieel equivalent, wordt ze gedoogd door de Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregel.
```

### flemish-enforcement-framework-decree-2023-codex p-e25b2617549f239ff6b21ecf (cited by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§1. De ambtshalve uitvoering van gerechtelijk of bestuurlijk opgelegde publieke herstel- en beveiligingsmaatregelen gebeurt onder toezicht van de herstelinstantie of een gerechtsdeurwaarder. In geval van een mondeling beveiligingsbevel dat is uitgesproken door een toezichthouder, gebeurt de ambtshalve uitvoering onder toezicht van die toezichthouder tot aan de bekrachtiging van het bevel door de herstelinstantie, waarna die laatste het toezicht op de uitvoering overneemt.
De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist. De Vlaamse Regering kan de nadere regels bepalen voor de bewaring, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging van de meegevoerde zaken aan de rechthebbenden.
Naar aanleiding van een ambtshalve uitvoering hebben personen die daarvoor zijn aangewezen door, naargelang het geval, de gerechtsdeurwaarder, de herstelinstantie of de toezichthouder, toegang tot elke plaats als dat redelijkerwijs noodzakelijk is voor de vervulling van hun taak.
```

### flemish-enforcement-framework-decree-2023-codex p-d14bfaff509c05d9c6c3201d (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§2. Iedereen is gehouden om de regelmatige uitvoering van publieke herstel- en beveiligingsmaatregelen die conform dit decreet zijn opgelegd in bestuurlijke herstel- en beveiligingsbeslissingen, herstelschikkingen en gerechtelijke beslissingen, door de herstelplichtige of de bevoegde herstelinstantie te gedogen, onverminderd het recht tot het instellen van derdenverzet of een beroep als vermeld in artikel 55, 68 of 74.
De kosten verbonden aan de uitvoering van publieke herstel- en beveiligingsmaatregelen kunnen ook worden verhaald op de houders van rechten op het goed waarop de maatregelen betrekking hebben, ten belope van de verrijking die de uitvoering van de maatregelen hen rechtstreeks heeft opgeleverd.
De uitvoering van uitvoerbare publieke herstel- en beveiligingsmaatregelen is vrijgesteld van die vergunningen, toelatingen of machtigingen die zijn ingesteld door Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregelen.
```

### flemish-heritage-government-decree-2014 p-1ee2ae6b22200c6ad057c0c8 (context by lk-0b160003-a110-4e16-8016-00000000d481)

```text
De minister en de Vlaamse minister, bevoegd voor justitie en handhaving, stellen, elk wat hem of haar betreft, de algemene beleidslijnen, vermeld in artikel 76, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, vast bij ministerieel besluit als ze alleen de gewenste toepassing of de voorgenomen interpretatie betreffen van de regels voor de handhavingvan het Onroerenderfgoeddecreet van 12 juli 2013 en het decreet van 29 maart 2002 tot bescherming van varend erfgoed.
De algemene beleidslijnen, vermeld in het eerste lid, kunnen worden aangevuld en geconcretiseerd in een handhavingsprogramma Onroerend Erfgoed.
Het handhavingsprogramma Onroerend Erfgoed wordt vastgesteld door de Vlaamse regering. Het goedgekeurde handhavingsprogramma Onroerend Erfgoed wordt bekendgemaakt op de website van het agentschap. De minister kan het handhavingsprogramma Onroerend Erfgoed verder aanvullen of verfijnen.
De minister rapporteert periodiek, en minstens in het tweede en vijfde jaar van de regeerperiode, over de uitvoering van de beleidslijnen en het handhavingsprogramma Onroerend Erfgoed, vermeld in het eerste tot en met derde lid, in een handhavingsrapport Onroerend Erfgoed.
```

### flemish-heritage-decree-2013 p-a686fc647b28f16490b3203a (context by lk-0b160003-a110-4e16-8016-00000000d481)

```text
Als de misdrijven, vermeld in artikel 11.2.2, bestuurlijk worden vervolgd, worden ze gesanctioneerd met een alternatieve bestuurlijke geldboete van 6 euro tot 50.000 euro, vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten.
```

### flemish-heritage-decree-2013 p-860d0f44e4a7b755ef08a6ed (cited by lk-0b160003-a110-4e16-8016-00000000d481)

```text
§ 1. De volgende handelingen of nalatigheden worden bestraft met een exclusieve bestuurlijke geldboete van 6 euro tot 10.000 euro :
1° het niet naleven van de informatieplichten, vermeld in artikel 4.1.11, 6.4.8, en 6.4.9 van dit decreet, en de informatieplicht, vermeld in artikel 85, §4, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, met betrekking tot publieke herstelmaatregelen die conform dit decreet zijn opgelegd;
2° a) het niet melden door de aangestelde archeoloog van een archeologienota, als vermeld in artikel 5.4.8 en 5.4.12;
b) het niet melden van een nota, als vermeld in artikel 5.4.16;
c) het niet melden van de aanvang van een archeologisch vooronderzoek met ingreep in de bodem, als vermeld in artikel 5.4.14 en 5.5.4, eerste lid;
d) het niet tijdig bezorgen van een archeologierapport, als vermeld in artikel 5.4.20 en 5.5.4, tweede lid;
e) het niet tijdig bezorgen en publiceren van een eindverslag, als vermeld in artikel 5.4.21 en 5.5.4, derde lid;
f) het niet melden van de aanvang van een archeologische opgraving, als vermeld in artikel 5.4.10, 5.4.18 en 5.5.4, eerste lid;;
3° het niet naleven van de plicht tot kennisgeving aan de gebruikers van het onroerend goed en aan de zakelijkrechthouders van de cultuurgoederen, vermeld in artikel 6.1.6, derde lid, 1° en 2°, en artikel 6.1.16, tweede lid, 1° en 2° ;
4° het niet melden van een wijziging van bewaarplaats of zakelijk rechthouder, als vermeld in artikel 5.2.2, en het niet melden van het voornemen, als vermeld in artikel 5.2.3;
5° het uitvoeren van handelingen, die overeenkomstig artikel 4.1.10/1 onderworpen zijn aan een toelating, zonder of in strijd met de toelating.
De exclusieve bestuurlijke geldboete, vermeld in het eerste lid, wordt ver-meerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten.
```

### flemish-heritage-decree-2013 p-e380f41aeab923ea012ca6e9 (context by lk-0b160003-a110-4e16-8016-00000000d481)

```text
§ 2. ...
```

### flemish-heritage-government-decree-2014 p-fdc6de8f31d40275c970a804 (context by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
...
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (cited by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (context by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd, lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd, lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd, lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (cited by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

### flemish-heritage-government-decree-2014 p-03782631fcdef38084e23b09 (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§5. Teveel uitbetaalde bedragen worden teruggevorderd.
```

### flemish-heritage-government-decree-2014 p-ca54d8aa75914a4a9fd26891 (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§1. Een voorschot van 70 % van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
```

### flemish-heritage-government-decree-2014 p-b372020f58867e622e9a5aab (cited by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§2. In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in de projectoproep, die ingaat op de dag na de afloop van het project een inhoudelijk eindrapport aan het agentschap, dat minstens de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten zijn gemaakt;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
```

### flemish-heritage-government-decree-2014 p-1ab3c055b908df02664e0955 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
...
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-8e56c51853073279b592c147 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 15. In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 10.3.14;
2° artikel 10.3.15, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-1a51062051e48937fcf499a0 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 16. Aan hoofdstuk 10 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt een afdeling 4, die bestaat uit een artikel 10.3.19 toegevoegd die luidt als volgt:
"Afdeling 4. Projectsubsidies voor projecten met een uitzonderlijk, onvoorzien of urgent karakter
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-24f4694476a9501aaf3902f6 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 10.3.19. § 1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
§ 2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
§ 3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
§ 4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
§ 5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
§ 6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
§10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma’s en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
```

### flemish-heritage-government-decree-2014 p-176f37940c6bc8c09f702a42 (cited by lk-0b160003-a110-4e16-8016-00000000dccf, lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar.
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (cited by lk-0b160003-a110-4e16-8016-00000000dccf, lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-enforcement-amendment-2025-12-12 p-cd6db0c94c6649c3c3afb6f5 (context by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
Art. 12.4.1. § 1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
§ 2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:
1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° processen-verbaal en verslagen van vaststelling opstellen;
3° communicatievaardigheden en conflictbeheersing;
4° verdachten en getuigen verhoren;
5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving.
§ 3. De modules, vermeld in paragraaf 2, 1° tot en met 5°, worden aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
§ 4. De module, vermeld in paragraaf 2, 6°, wordt aangeboden door het agentschap of door instellingen die daarvoor erkend zijn door de minister, en kan aangepast worden naargelang het profiel van de toezichthouder.
§ 5. Toezichthouders kunnen alleen worden bekleed met de hoedanigheden van officier van gerechtelijke politie of van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze een opleiding hebben gevolgd over het gebruik van de specifieke bevoegdheden die verbonden zijn aan die hoedanigheden, die wordt aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
§ 6. Personeelsleden kunnen alleen als inspecteur Onroerend Erfgoed worden aangewezen als ze de opleidingen, vermeld in paragraaf 2 en 5, hebben gevolgd.
§ 7. Met het oog op hun erkenning richten de instellingen, vermeld in paragraaf 3 tot en met 5, een aanvraag tot de bevoegde minister, waarin ze aantonen dat al de volgende erkenningsvoorwaarden zijn vervuld:
1° ze beschikken over gekwalificeerde medewerkers;
2° ze beschikken over de nodige lokalen en materiële uitrusting;
3° ze beschikken over leerplannen die een adequate invulling geven aan de leerdoelen van de modules, vermeld in paragraaf 2.
De bevoegde minister kan de erkenningsvoorwaarden, vermeld in het eerste lid, nader bepalen.
De bevoegde minister kan de erkenning van de instellingen, vermeld in paragraaf 3 tot en met 5, opheffen als de instelling in kwestie niet meer voldoet aan de erkenningsvoorwaarden, vermeld in het eerste lid. De besluiten van de bevoegde minister over de erkenning of opheffing van de erkenning van de voormelde instellingen worden bekendgemaakt op de website van het Agentschap Justitie en Handhaving of het agentschap.
Wijzigingen van leerplannen, als vermeld in het eerste lid, 3°, voor de modules, vermeld in paragraaf 2, 1° tot en met 5°, worden ter goedkeuring voorgelegd aan het Agentschap Justitie en Handhaving, en wijzigingen van de leerplannen, als vermeld in het eerste lid, 3°, voor de module, vermeld in paragraaf 2, 6°, worden ter goedkeuring voorgelegd aan het agentschap.
§ 8. Het agentschap of de instellingen die de opleiding of de modules, vermeld in paragraaf 2 en 5, hebben verstrekt, verlenen een attest als bewijs dat de opleidingen of modules zijn gevolgd.
```

### flemish-heritage-enforcement-amendment-2025-12-12 p-f7803da689f4f51ac6950899 (cited by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
§ 9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5.
De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
§ 10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma's en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
§ 11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder voor een niet-verlengbare termijn van vijf jaar.
§ 12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
Afdeling 5. - Beboetingsinstantie
```

### flemish-heritage-enforcement-amendment-2025-12-12 p-dd9534522ebe12fff9e18543 (context by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
Art. 12.5.1. De minister, of de gemachtigde van de minister, wijst de personeelsleden van het agentschap aan die optreden als beboetingsinstantie.
Afdeling 6. - Herstel
Onderafdeling 1. - Herstelschikkingen
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-0b160003-a110-4e16-8016-00000000dcd0, lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-government-decree-2014 p-4ef9199cb1359aa130dce4bf (cited by lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:
1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° processen-verbaal en verslagen van vaststelling opstellen;
3° communicatievaardigheden en conflictbeheersing;
4° verdachten en getuigen verhoren;
5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving.
```

### flemish-heritage-government-decree-2014 p-1688a50bc23bd59c321a8563 (context by lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§3. De modules, vermeld in paragraaf 2, 1° tot en met 5°, worden aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
```

### flemish-heritage-government-decree-2014 p-20c4ef40ed914b607787d283 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, bezorgt de volgende stukken voorafgaand aan de toekenning schriftelijk aan het agentschap:
1° een actieplan, dat minstens een beschrijving bevat van de doelstellingen en de activiteiten, en waarin de indicatoren zijn opgenomen;
2° een globale kostenraming. Als ook andere overheidsbijdragen aangevraagd worden, voegt de begunstigde een volledig overzicht van die andere overheidsbijdragen bij de globale kostenraming.
```

### flemish-heritage-government-decree-2014 p-47d40336cadd2450c2e15833 (cited by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:
1° de beoogde doelstellingen die met de subsidie ondersteund worden;
2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;
3° de indicatoren voor de evaluatie;
4° de periode waarin de gesubsidieerde activiteiten plaatsvinden;
5° het bedrag van de subsidie en de eventuele indexering van de subsidie;
6° de subsidiabele en niet-subsidiabele kosten;
7° de eventuele nadere regels voor de rapportering, het toezicht en de evaluatie van de subsidie;
8° de eventuele specifieke modaliteiten over de uitbetaling;
9° de eventuele nadere voorwaarden voor het gebruik van de subsidie en voor de gesubsidieerde activiteiten.
Bij de bepaling van het bedrag van de werkingssubsidie, vermeld in het eerste lid, 5°, worden minstens de volgende criteria in overweging genomen:
1° de wijze waarop en mate waarin de gesubsidieerde activiteiten bijdragen aan het Vlaamse onroerenderfgoedbeleid;
2° de haalbaarheid, het realiteitsgehalte en de transparantie van de kostenraming, vermeld in artikel 10.1.47, 2°.
Gedurende de looptijd van een subsidieperiode kan de begunstigde het actieplan en de kostenraming, vermeld in artikel 10.1.47, aanpassen na goedkeuring of op verzoek van de minister. Als de aanpassing geen budgettaire impact heeft en als alleen het actieplan gewijzigd wordt, is alleen de toelating van het agentschap vereist.
De minister kan de bedragen, vermeld in het eerste lid, 5°, gedurende de looptijd van een meerjarige subsidie bijstellen omdat er beleidswijzigingen of besparingsmaatregelen zijn.
```

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

### flemish-heritage-actor-subsidies-amendment-2026-10-16 p-b1c76c43ecca01d2789b7b62 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Artikel 1. ( 03/12/2026 - ... )
In hoofdstuk 10 van het Onroerenderfgoedbesluit van 16 mei 2014, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 april 2026, wordt het opschrift van afdeling 1 vervangen door wat volgt:
“Afdeling 1. Werkingssubsidies”.
```

### flemish-heritage-actor-subsidies-amendment-2026-10-16 p-a2f35018f0116d8d1c285544 (cited by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Artikel 2. ( 03/12/2026 - ... )
Aan hoofdstuk 10, afdeling 1, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 14 december 2018 en 2 september 2022, wordt een onderafdeling 5, die bestaat uit artikel 10.1.44 tot en met 10.1.55, toegevoegd, die luidt als volgt:
“Onderafdeling 5. Werkingssubsidies aan actoren die bijdragen aan het Vlaamse onroerenderfgoedbeleid
```

### flemish-heritage-actor-subsidies-amendment-2026-10-16 p-41127524acab0a3c8f1c3fe2 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Art. 10.1.44. Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-15d59917c630ae697df22b43 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. De minister neemt kennis van het hersteldossier via het maatregelenregister.
In geval van technische onmogelijkheid wordt de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, verzocht het hersteldossier integraal over te maken aan de minister binnen de termijn die de minister bepaalt.
```

### flemish-enforcement-framework-decree-2023-codex p-0da898db09cdc81e9979bea8 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
```

### flemish-enforcement-framework-decree-2023-codex p-651b21429096b56b45b8d572 (cited by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-b7a13fbea9f4d273a499f72c (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```


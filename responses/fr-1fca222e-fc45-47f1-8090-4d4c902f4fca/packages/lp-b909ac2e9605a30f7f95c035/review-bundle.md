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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 }
]
```

## lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10

- inputSha256: `b872cffe868e5bc4e67732a62134af6c2b55d447331f23bdf12782b9e336979c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-02f7ec3708b7fbe1f0bb4249 (context), flemish-energy-decree-2009/p-112ce9ac60ff934670d8df34 (cited), flemish-energy-decree-2009/p-5263c5004102ce21ba80aa26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10","kind":"prohibition","title":"Thermal supply disconnection restrictions and local advice","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Disconnect thermal supply only in listed cases; obtain local advisory committee advice before disconnection in cases 5–7; depart from that advice only in favour of household customer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Relevant case under article 6.2.2 §1 and applicable government procedure.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Government may restrict or prohibit disconnections during specified periods in cases 5–7; case 7 exception where customer demonstrates inability to conclude contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Article 6.2.2 §1. Verify complete case-specific conditions; this proposition does not authorise disconnection.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-07a7556d-223a-4b79-9d17-0d9b8cb39286

- inputSha256: `495d99ecd14ac5cc29e9ba834c340bbad7d49769856d8ec6581d83d0c240d3da`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-001705590680ba886ce2c417 (context), flemish-energy-decree-2009/p-65df673ccc6e6f9118963d39 (cited), flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07a7556d-223a-4b79-9d17-0d9b8cb39286","kind":"deadline","title":"Flemish rooftop PV monitoring personal-data retention exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard."}],"actor":{"text":"VEKA processing the specified categories of monitoring and enforcement personal data.","evidenceIds":["e1"]},"action":{"text":"Article 7.7.3(6) requires data in paragraphs 2 through 5/1 to enter the article 12.5.1 database; by derogation from that article, personal data in paragraph 5/1 are retained for ten years.","evidenceIds":["e1","e2"]},"timing":[{"text":"Ten-year retention applies to paragraph 5/1 personal data.","evidenceIds":["e2"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Not a general contractor or Flie data-retention rule. Read paragraph 5/1 and article 12.5.1; verify lawful basis, controller and precise retention trigger.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30

- inputSha256: `ccda6208398b44fb39e44d0e70e1f72af9be7a61bb0015583967d40d6b6fc571`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2fc1b10550c8ae872d6e48f9 (context), flemish-energy-decree-2009/p-da003c3b939323a00dcfa9a2 (cited), flemish-energy-decree-2009/p-c58e20c97c2dee36e7c9c6f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30","kind":"deadline","title":"Appeal against specified Flemish Utilities Regulator decisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden."}],"actor":{"text":"Interested person challenging qualifying regulator decision","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"File signed petition with Brussels Court of Appeal registry in number of copies corresponding to parties.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Interest demonstrated; decision under title IV chapter I section XII.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Late appeal inadmissible ex officio; court may exceptionally preserve effects of annulled decision under specified conditions.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"30 days from notification, or for non-notified interested persons from publication or, absent publication, knowledge.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.34. Verify jurisdiction, precise trigger and procedural counting; not every regulator decision is covered.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0a0a13c1-234d-4200-9e45-745e0e5e2a72

- inputSha256: `d78547aa0d84c7dbfd777db2ba2431e88a87844c69778ef3fe3401aa5eaf7253`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0f9964a88348a9a114559561 (context), flemish-energy-decree-2009/p-da443c5837b97a3caffcd889 (cited), flemish-energy-decree-2009/p-497eb5078a3e10484b4a1221 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a0a13c1-234d-4200-9e45-745e0e5e2a72","kind":"financial","title":"Administrative fine for unlawfully installed or replaced oil boiler","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-da443c5837b97a3caffcd889","versionId":"1437182","versionStart":"2022-01-01","quote":"Als het VEKA vaststelt dat er in een residentieel of niet-residentieel gebouw in strijd met artikel 11.1/1.3 een stookolieketel of een ketellichaam is geplaatst of vervangen, legt het aan de betrokken aangifteplichtige een administratieve geldboete van 3000 euro op, vermeerderd met 2000 euro per gebouweenheid in het gebouw."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-da443c5837b97a3caffcd889","versionId":"1437182","versionStart":"2022-01-01","quote":"In afwijking van het eerste lid wordt de administratieve geldboete aan de eigenaar of de houder van een zakelijk recht op het gebouw opgelegd als de stookolieketel of het ketellichaam in strijd met artikel 11.1/1.3 werd geplaatst of vervangen los van werkzaamheden die vallen onder het toepassingsgebied van de energieprestatieregelgeving, vermeld in artikel 11.1.1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-da443c5837b97a3caffcd889","versionId":"1437182","versionStart":"2022-01-01","quote":"De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing."}],"actor":{"text":"VEKA","evidenceIds":["e1","e2","e3"]},"action":{"text":"Impose administrative fine for oil boiler or boiler body installed or replaced in violation of article 11.1/1.3, ordinarily on the relevant EPB declarant.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"VEKA establishes violation in residential or nonresidential building.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Where installation or replacement is outside works within article 11.1.1 energy performance scope, impose the fine on the owner or holder of a real property right instead.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"EUR 3,000 plus EUR 2,000 per building unit in the building.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.4.9/2. Article 13.4.8 procedure applies correspondingly; verify operative versions and underlying violation.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90

- inputSha256: `591a475ed60306a359490b3e2844de7da13843cd183a919556a8ff28238d5b7f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (context), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90","kind":"obligation","title":"Flemish property renovation disclosure in advertisements and deeds","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid."}],"actor":{"text":"Persons undertaking covered property transactions, preparers of private agreements, and instrumenting officials.","evidenceIds":["e1"]},"action":{"text":"Article 11.2/2.1(2) requires mention of paragraph 1 obligations in transaction advertising and private agreements; authentic deeds must identify which obligations apply. Government may impose further execution duties on the specified parties and third parties.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Read transaction and obligation scope under paragraph 1 and implementing rules; not a duty of every contractor advertisement.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-0b778db4-1210-4284-a55e-097b08d1a739

- inputSha256: `8f97fec5ba5b7d6a037b4649ac4a40ea93925ee59f6661f1edf6b31ac6db7f83`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a052f117dda2f7257d822b11 (context), flemish-energy-decree-2009/p-b74e9acc42f2bdc05d22de71 (cited), flemish-energy-decree-2009/p-1d105bfb2ec6ed264d5da2a9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0b778db4-1210-4284-a55e-097b08d1a739","kind":"obligation","title":"Digital meter market-party data minimisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b74e9acc42f2bdc05d22de71","versionId":"1504686","versionStart":"2024-06-13","quote":"3° bezit de technische mogelijkheid tot communiceren met applicaties van andere marktpartijen;"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b74e9acc42f2bdc05d22de71","versionId":"1504686","versionStart":"2024-06-13","quote":"De marktpartijen, vermeld in het eerste lid, 3°, verwerken alleen de gegevens die strikt noodzakelijk zijn om hun diensten te verlenen en waarover een overeenkomst werd afgesloten met de betrokkene. Die gegevens zijn toereikend, ter zake dienend en niet overmatig ten opzichte van de doeleinden waarvoor ze gebruikt zullen worden."}],"actor":{"text":"Other market parties referred to in first paragraph point 3","evidenceIds":["e1","e2"]},"action":{"text":"Process only data strictly necessary to deliver services and covered by an agreement with the data subject; ensure data is adequate, relevant and nonexcessive.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Market party processing digital meter data in the referenced category.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.22/3. A service agreement alone does not establish a GDPR legal basis; verify separate access requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0cf09d12-dd58-4d4d-a426-fa0d67248010

- inputSha256: `6969bb10bcc7a85bb80d3d212c71b9cf3593be3b12daa5e611a6e8c803d5050f`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-e5522f5806fd40bcf597620a (context), flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (cited), flemish-energy-ministerial-decision/p-62726b0f7d7f5a94f9db1e6a (context), flemish-energy-decree-2010/p-7baaf2b6af4214a392e95e10 (context), flemish-energy-decree-2010/p-861e5094a466b0dcb66f7439 (cited), flemish-energy-decree-2010/p-50c960768fc6ef558498d9b7 (context), flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0cf09d12-dd58-4d4d-a426-fa0d67248010","kind":"exception","title":"Ministerial decree of 28 December 2018 on energy performance, art. 54 (version from 1 January 2019): agricultural buildings with low energy demand are exempt from the EPB requirements of the Energy Decree of 19 November 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Artikel 54. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-861e5094a466b0dcb66f7439","versionId":"1483052","versionStart":"2023-09-07","quote":"Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;"}],"actor":{"text":"Builder (declarant) of an agricultural building with low energy demand; contractors building such sheds.","evidenceIds":["e2"]},"action":{"text":"The applicable EPB requirements do not apply to the building.","evidenceIds":["e2"]},"conditions":[{"text":"Context from the higher rules: the Energy Decree of 8 May 2009, art. 11.1.4, 8° (version from 9 April 2022) lets the Flemish Government exempt agricultural buildings not intended for habitation with a low energy demand; the Energy Order of 19 November 2010, art. 9.1.22/1 (version from 7 September 2023) says such buildings may be exempted from one or more EPB requirements, except EPW and EPN units.","evidenceIds":["e4","e5","e3"]}],"timing":[{"text":"Article version from 1 January 2019.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","Neither source defines 'landbouwgebouwen met lage energiebehoefte'. The enabling provisions are archived (flemish-energy-decree-2009 art. 11.1.4, 8°; flemish-energy-decree-2010 art. 9.1.22/1) and quoted as context: they limit the exemption to agricultural buildings not intended for habitation and, since 7 September 2023, exclude EPW and EPN units, whereas art. 54 itself is unqualified. Whether art. 54 still covers a building that is an EPW or EPN unit is not settled here.","Whether a given building qualifies is decided by the declarant, EPB reporter and authority, not by Flie.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-0d49028c-48ef-4efb-8499-abd8483ae572

- inputSha256: `82590615f451bf8aa0ac3292b9a3dcd7b6e69c0d0cbf60d5d5022494bd1f342e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (cited), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0d49028c-48ef-4efb-8499-abd8483ae572","kind":"reference","title":"Alternative EPB calculation for innovative building concepts","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e4ac82810b81b45132459c17","versionId":"1312297","versionStart":"2017-03-30","quote":"De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e4ac82810b81b45132459c17","versionId":"1312297","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"Establish energy performance calculation methodology; may allow an alternative calculation for innovative building concepts or technologies and derogations from the declaration submission deadline.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Building uses innovative concepts or technologies for the optional alternative methodology.","evidenceIds":["e1","e2"]}],"limitations":["Article 11.1.5. This is delegated authority, not automatic permission; verify applicable calculation method and article 11.1.8 §1.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0da39f7d-3653-4ba7-959d-b8ce663aee40

- inputSha256: `e4150517a816f45a1307b23935cf4f3c2004859e24ce376cdc7f0b3f2e959dff`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b80aa551566400ce8ca12b07 (context), flemish-energy-decree-2009/p-783d7ff74ce1d0e3fa8d37e7 (cited), flemish-energy-decree-2009/p-77a7f72d9891b16274ca3a61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0da39f7d-3653-4ba7-959d-b8ce663aee40","kind":"financial","title":"Transmission-connected and island cogeneration support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"§ 3.De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking, een minimumsteun, als vermeld in paragraaf 1, toe per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking en die een startdatum hebben van voor 1 januari 2013, een minimumsteun toe van 18 euro per overgedragen warmte-krachtcertificaat dat vanaf 1 juli 2013 werd toegekend met toepassing van artikel 7.1.2, § 1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"Paragraaf 1 en 2, eerste en tweede lid, zijn van overeenkomstige toepassing."}],"actor":{"text":"Network operator also designated transmission operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Grant minimum support under paragraph 1 for eligible post-2012 certificates and stated legacy minimum support for qualifying transmission-connected or island installations.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Legacy start date before 1 January 2013; certificate awarded from 1 July 2013 under article 7.1.2 §1.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Archived legacy rate EUR 18 per transferred certificate.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.7.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf

- inputSha256: `b5e56d043c85c36e3007c184d3acbc652fd9c0d7d197c6c5e97fe8309a34b3ed`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (context), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (cited), flemish-energy-decree-2009/p-73726890726178f5fbbe549b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf","kind":"exception","title":"Historical PV expansion certificate restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt."}],"actor":{"text":"Photovoltaic production installation owner or designated person","evidenceIds":["e1"]},"action":{"text":"Exclude covered expansion from green electricity certificates unless at least 36 months have elapsed since commissioning of installation or last expansion at same access point.","evidenceIds":["e1"]},"conditions":[{"text":"Original start date from 1 January 2013; expansion commissioned 1 September 2019 through 31 December 2022; same access point; combined maximum inverter power after expansion greater than 5 MW.","evidenceIds":["e1"]}],"timing":[{"text":"At least 36 months between specified commissioning events.","evidenceIds":["e1"]}],"quantities":[{"text":"Combined maximum inverter power greater than 5 MW.","evidenceIds":["e1"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-02f7ec3708b7fbe1f0bb4249 (context by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
Behalve in de gevallen, vermeld in artikel 6.2.2, heeft iedere huishoudelijke afnemer van thermische energie via een warmte- of koudenet recht op een ononderbroken toevoer van thermische energie.
De kosten voor de levering van thermische energie zijn altijd ten laste van de huishoudelijke afnemer van thermische energie.
```

### flemish-energy-decree-2009 p-112ce9ac60ff934670d8df34 (cited by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;
6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden.
De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-5263c5004102ce21ba80aa26 (context by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten.
```

### flemish-energy-decree-2009 p-001705590680ba886ce2c417 (context by lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
§5. Op eenvoudig verzoek krijgt het VEKA voor de toepassing van de verplichting, vermeld in paragraaf 1, van het kadaster en de bewaarder der hypotheken, elk voor het eigen ambtsgebied, kosteloos toegang tot de documenten betreffende de eigendom en het gebruik van gebouwen of een kosteloze kopie daarvan.
§5/1. Het VEKA kan voor de uitvoering van zijn taken in het kader van de monitoring, opvolging en handhaving van de verplichtingen, vermeld in paragraaf 1, de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de authentieke aktes over de eigendom en het gebruik van gebouwen, vermeld in paragraaf 1;
2° de omgevingsvergunningen voor sloop of de omgevingsvergunningen met betrekking tot de plaatsing van installaties om te voldoen aan de verplichting, vermeld in paragraaf 1;
3° de gegevens over een beroep bij een administratief rechtscollege betreffende de omgevingsvergunningen, vermeld in punt 2°;
4° de gegevens over faillissementsprocedures of de gerechtelijke reorganisatie van de eigenaars, erfpachters of opstalhouders van gebouwen, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-65df673ccc6e6f9118963d39 (cited by lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
§6. De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1.
In afwijking van artikel 12.5.1, §4, eerste lid, worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard.
```

### flemish-energy-decree-2009 p-c07c8ffbde4168f0df8f04c7 (context by lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
Een overheidsinstantie die een verwarmd of gekoeld gebouw of gebouweenheid gebruikt waarvan het zelf geen volle eigenaar is of waarvoor het niet over een erfpacht of opstalrecht beschikt, treedt in onderhandeling over het sluiten van een overeenkomst met respectievelijk de volle eigenaar, erfpachtgever of opstalgever van het gebouw of de gebouweenheid in kwestie met het oog op de renovatie van het gebouw of de gebouweenheid tot de minimale energieprestatieniveaus, vermeld in artikel 7.8.2, §1.
De onderhandeling, vermeld in het eerste lid, vindt minstens plaats in de volgende gevallen:
1° het gebruiksrecht van de overheidsinstantie op het gebouw wordt verlengd; 2° aan het gebouw worden stedenbouwkundige handelingen uitgevoerd als ver-
meld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° er worden meldingsplichtige handelingen uitgevoerd als vermeld in artikel 2, 3, 4 en 5/1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening.
Als de partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-2fc1b10550c8ae872d6e48f9 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
§ 4. De tarieven die van toepassing zijn, kunnen niet met terugwerkende kracht worden aangepast, zonder echter afbreuk te doen aan de verrekening van de saldi, of de compensatiemaatregelen na voorlopige tarieven.
```

### flemish-energy-decree-2009 p-da003c3b939323a00dcfa9a2 (cited by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding.
Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn.
Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten.
Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden.
```

### flemish-energy-decree-2009 p-c58e20c97c2dee36e7c9c6f7 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Partijen die een klacht hebben over de verplichtingen van een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder, de beheerder van het plaatselijk vervoernet van elektriciteit of een beheerder van een gesloten distributienet op grond van titel IV, V, VI en VII, hoofdstuk I tot en met IV, van dit decreet of de uitvoeringsbepalingen ervan, kunnen het geschil schriftelijk ter bemiddeling voorleggen aan de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt de bemiddelingsprocedure vast.
De Vlaamse Nutsregulator is niet verplicht om te bemiddelen als: 1° de indiener geen belang kan aantonen;
2° de klacht kennelijk ongegrond is; 3° de klacht kennelijk onredelijk is;
4° de klacht betrekking heeft op feiten:
a) waarover de indiener eerder een klacht heeft ingediend die conform de toepasselijke decretale regeling is behandeld;
b) waarover al een klacht in behandeling is bij de Vlaamse Ombudsdienst.
```

### flemish-energy-decree-2009 p-0f9964a88348a9a114559561 (context by lk-0a0a13c1-234d-4200-9e45-745e0e5e2a72)

```text
Vanaf 1 april 2022 rapporteren de installateurs van stookolieketels per kwartaal aan het VEKA een lijst met adressen van de residentiële en niet-residentiële gebouwen waarin ze gedurende het vorige kwartaal een of meer stookolieketels of ketellichamen hebben geïnstalleerd of vervangen. Deze gegevens worden opgenomen in de databank, vermeld in artikel 12.5.1. De Vlaamse Regering kan nadere regels vaststellen voor de vorm en de inhoud van die meldingen.
```

### flemish-energy-decree-2009 p-da443c5837b97a3caffcd889 (cited by lk-0a0a13c1-234d-4200-9e45-745e0e5e2a72)

```text
Als het VEKA vaststelt dat er in een residentieel of niet-residentieel gebouw in strijd met artikel 11.1/1.3 een stookolieketel of een ketellichaam is geplaatst of vervangen, legt het aan de betrokken aangifteplichtige een administratieve geldboete van 3000 euro op, vermeerderd met 2000 euro per gebouweenheid in het gebouw.
In afwijking van het eerste lid wordt de administratieve geldboete aan de eigenaar of de houder van een zakelijk recht op het gebouw opgelegd als de stookolieketel of het ketellichaam in strijd met artikel 11.1/1.3 werd geplaatst of vervangen los van werkzaamheden die vallen onder het toepassingsgebied van de energieprestatieregelgeving, vermeld in artikel 11.1.1.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-497eb5078a3e10484b4a1221 (context by lk-0a0a13c1-234d-4200-9e45-745e0e5e2a72)

```text
De Vlaamse Regering kan bepalen dat beschermde afnemers recht hebben op een tegemoetkoming die minstens 20 % hoger is dan de tegemoetkoming voor dezelfde aankoop of in aanmerking komende kosten, die gegeven wordt aan natuurlijke personen die geen beschermde afnemer zijn.
Onder voorbehoud van de toepassing van het eerste lid kunnen de tegemoetkomingen aan een beschermde afnemer maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (context by lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (cited by lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-16da8dfe6a2187ba8f4ebe7b (context by lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90)

```text
De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :
1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;
2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;
3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;
4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;
5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;
6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd.
De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens.
```

### flemish-energy-decree-2009 p-a052f117dda2f7257d822b11 (context by lk-0b778db4-1210-4284-a55e-097b08d1a739)

```text
De Vlaamse Regering stelt, op gezamenlijk voorstel van aardgasdistributienetbeheerders, een veiligheidscode vast. De voormelde veiligheidscode bepaalt de technische maatregelen die noodzakelijk zijn om de veiligheid van het aardgasdistributienet te garanderen. De voormelde veiligheidscode bevat minstens al de volgende elementen over het ontwerp, de aanleg, de exploitatie en de ingebruikstelling van alle installaties voor aardgasdistributie in het Vlaamse Gewest en in het kader van de uitvoering van werken door derden aan of in de nabije omgeving van installaties voor aardgasdistributie:
1° de technische kenmerken van het aardgasdistributienet met onder meer de toegepaste netdrukken;
2° de kenmerken van het gedistribueerde aardgas;
3° de ingravingsdiepte en de toegankelijkheid van de aardgasdistributieleidingen; 4° de bescherming tegen corrosie;
5° de gebruikte materialen en componenten;
6° de aanleg, de controle en het beproeven van aardgasdistributieleidingen;
7° de verplichtingen van derden voor, tijdens en na werken in de nabijheid van aardgasdistributie-installaties;
8° de exploitatievoorwaarden en de controles van de aardgasdistributie-installaties; 9° de tussenkomsten na gasreukmeldingen, incidenten of ongevallen;
10° de procedure in geval van opening van een gasmeter voor een netgebruiker.
De veiligheidscode, vermeld in het eerste lid, is van overeenkomstige toepassing op installaties van gesloten distributienetten, privédistributienetten en directe leidingen.
Voor dit artikel en de uitvoeringsbepalingen ervan wordt de handhaving, met inbegrip van de strafbaarstelling, uitgevoerd volgens de regels, vermeld in titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-energy-decree-2009 p-b74e9acc42f2bdc05d22de71 (cited by lk-0b778db4-1210-4284-a55e-097b08d1a739)

```text
De digitale meter:
1° kan energiestromen en de kwaliteit ervan meten en registreren;
2° kan op afstand communiceren met de distributienetbeheerder;
3° bezit de technische mogelijkheid tot communiceren met applicaties van andere marktpartijen;
4° kan op afstand het toegangsvermogen instellen en de toegang tot het distributienet verlenen en onderbreken.
Een digitale meter wordt als niet-communicerend beschouwd als hij actief is maar niet op afstand uitleesbaar is door de distributienetbeheerder. Als de meter niet-communicerend is door een probleem in de digitale meter, lost de distributienetbeheerder het communicatieprobleem op eigen initiatief of op vraag van de netgebruiker op binnen een door de Vlaamse Regering bepaalde termijn. Indien de meter niet-communicerend is door de locatie van de digitale meter in het gebouw of door de ligging van het gebouw waarin de digitale meter is geplaatst, lost de distributienetbeheerder het communicatieprobleem op als de netgebruiker hem daarom verzoekt en op voorwaarde dat er een technisch en economisch haalbare oplossing is. De Vlaamse Regering kan criteria opleggen voor de evaluatie van de technische en economische haalbaarheid. De distributienetbeheerder zorgt er in alle gevallen voor dat nooit meer dan 6% van de geplaatste digitale meters voor aardgas of 3% van de geplaatste digitale meters voor elektriciteit niet-communicerend zijn.
De marktpartijen, vermeld in het eerste lid, 3°, verwerken alleen de gegevens die strikt noodzakelijk zijn om hun diensten te verlenen en waarover een overeenkomst werd afgesloten met de betrokkene. Die gegevens zijn toereikend, ter zake dienend en niet overmatig ten opzichte van de doeleinden waarvoor ze gebruikt zullen worden.
De Vlaamse Regering bepaalt de nadere voorwaarden waaraan de digitale meters moeten voldoen.
```

### flemish-energy-decree-2009 p-1d105bfb2ec6ed264d5da2a9 (context by lk-0b778db4-1210-4284-a55e-097b08d1a739)

```text
De Vlaamse Regering kan een veiligheidscode vaststellen die de technische maatregelen die noodzakelijk zijn voor de veiligheid met betrekking tot warmte- en koudedistributie bepaalt in het kader van het ontwerp, de aanleg, de exploitatie en de ingebruikstelling van alle installaties voor warmte- en koudedistributie in het Vlaamse Gewest en in het kader van de uitvoering van werken door derden aan of in de nabije omgeving van installaties voor koude- en warmtedistributie
```

### flemish-energy-ministerial-decision p-e5522f5806fd40bcf597620a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 53. ( 01/01/2019 - ... )
De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:
1° verblijfsruimtes voor dieren;
2° ruimtes voor energie-intensieve bewaring van plantaardige producten;
3° ruimtes voor energie-intensieve productie van plantaardige producten.
```

### flemish-energy-ministerial-decision p-f769ea18e0e9b6bf410e5858 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 54. ( 01/01/2019 - ... )
Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-62726b0f7d7f5a94f9db1e6a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 55. ( 19/12/2022 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, wordt in een algemene vrijstelling voorzien op het minimaal systeemrendement voor ruimteverwarming, vermeld in tabel 1 van hoofdstuk 5 van bijlage XII van het Energiebesluit van 19 november 2010, wanneer aan elk van onderstaande voorwaarden is voldaan:
1° het betreft een renovatie of functiewijziging waarbij de bestaande warmtepomp of ketel op gasvormige of vloeibare brandstof behouden blijft;
2° de warmtepomp of ketel op gasvormige of vloeibare brandstof is op het moment van de aanvraag tot stedenbouwkundige vergunning niet ouder dan 15 jaar;
3° de vloeroppervlakte die verwarmd wordt door de nieuwe/vernieuwde afgifte-elementen, bedraagt minder dan 25 % van de totale vloeroppervlakte.
```

### flemish-energy-decree-2010 p-7baaf2b6af4214a392e95e10 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 7. De minister kan nadere regels vastleggen over de voorwaarden en de modaliteiten voor de procedure tot het aanvragen van de uitbetaling.
```

### flemish-energy-decree-2010 p-861e5094a466b0dcb66f7439 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-50c960768fc6ef558498d9b7 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 1. Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De eigenaar of houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid draagt de eigenaar of de houder van een zakelijk recht aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat residentiële gebouwen over.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-0d49028c-48ef-4efb-8499-abd8483ae572)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (cited by lk-0d49028c-48ef-4efb-8499-abd8483ae572)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context by lk-0d49028c-48ef-4efb-8499-abd8483ae572)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-b80aa551566400ce8ca12b07 (context by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar warmte-krachtcertificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die warmtekrachtcertificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen warmte-krachtcertificaten en van de warmte-krachtcertificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de meerkosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-783d7ff74ce1d0e3fa8d37e7 (cited by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 3.De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking, een minimumsteun, als vermeld in paragraaf 1, toe per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2.
De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking en die een startdatum hebben van voor 1 januari 2013, een minimumsteun toe van 18 euro per overgedragen warmte-krachtcertificaat dat vanaf 1 juli 2013 werd toegekend met toepassing van artikel 7.1.2, § 1.
Paragraaf 1 en 2, eerste en tweede lid, zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-77a7f72d9891b16274ca3a61 (context by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 4. Als de steun, vermeld in paragraaf 1 en 3, door een beslissing van de Vlaamse overheid niet langer wordt toegekend, vergoedt het Vlaamse Gewest de geleden schade voor bestaande installaties.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (context by lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 e
[... 4 more characters]
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (cited by lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-73726890726178f5fbbe549b (context by lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 2, derde lid, bepalen dat aan installaties waaraan groenestroomcertificaten werden toegekend, na afloop van de periode waarin de installatie voor steun in aanmerking komt op grond van § 2, derde lid, extra groenestroomcertificaten worden toegekend. Installaties die als brandstof gebruikmaken van biomassa komen echter niet in aanmerking voor een dergelijke verlenging.
De Vlaamse Regering legt de periode en de voorwaarden vast voor de toekenning van die extra certificaten, inclusief de manier waarop de bandingfactoren voor die extra steunperiode worden berekend.
Het aantal extra groenestroomcertificaten dat kan worden toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in een dergelijke installatie, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor. De bandingfactor is maximaal gelijk aan Btot
```


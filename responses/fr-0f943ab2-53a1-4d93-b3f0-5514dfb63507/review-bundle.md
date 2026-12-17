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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 }
]
```

## lk-07a7556d-223a-4b79-9d17-0d9b8cb39286

- inputSha256: `495d99ecd14ac5cc29e9ba834c340bbad7d49769856d8ec6581d83d0c240d3da`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-001705590680ba886ce2c417 (context), flemish-energy-decree-2009/p-65df673ccc6e6f9118963d39 (cited), flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07a7556d-223a-4b79-9d17-0d9b8cb39286","kind":"deadline","title":"Flemish rooftop PV monitoring personal-data retention exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard."}],"actor":{"text":"VEKA processing the specified categories of monitoring and enforcement personal data.","evidenceIds":["e1"]},"action":{"text":"Article 7.7.3(6) requires data in paragraphs 2 through 5/1 to enter the article 12.5.1 database; by derogation from that article, personal data in paragraph 5/1 are retained for ten years.","evidenceIds":["e1","e2"]},"timing":[{"text":"Ten-year retention applies to paragraph 5/1 personal data.","evidenceIds":["e2"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Not a general contractor or Flie data-retention rule. Read paragraph 5/1 and article 12.5.1; verify lawful basis, controller and precise retention trigger.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c

- inputSha256: `da68b6318c0367bac2597a99e13989f965a8a8769405bb5c3d2345d243a49779`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-278419ae185d0a4d93179022 (context), flemish-energy-decree-2009/p-faaf29bd1634f5acb0096dd1 (cited), flemish-energy-decree-2009/p-f923faa33997c35783be8696 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c","kind":"exception","title":"Baarle-Hertog small gas network data plan exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-faaf29bd1634f5acb0096dd1","versionId":"1540840","versionStart":"2026-03-21","quote":"§5. De distributienetbeheerder die kleinschalige netten voor de distributie van aardgas bedient op het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied, hoeft geen databeheersplan als vermeld in paragraaf 1, op te stellen en in te dienen."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Need not prepare or submit data management plan under paragraph 1 for specified small gas networks.","evidenceIds":["e1"]},"conditions":[{"text":"Small gas distribution networks in Baarle-Hertog territory entirely surrounded by Dutch territory.","evidenceIds":["e1"]}],"limitations":["Article 4.1.19/1 assigned blocks 19–19. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9

- inputSha256: `8842a73eaeabd940ba192668a985d25b0b75f3880690603a7ceb9a57f5f69153`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context), flemish-energy-decree-2009/p-72ebf91a9bee1c6684437964 (cited), flemish-energy-decree-2009/p-e8ee39f70dd8bcec39509c72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9","kind":"reference","title":"Delegated grant portal data accuracy procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-72ebf91a9bee1c6684437964","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Establish procedure for designated services or distribution network operator or operating company to ensure requested and processed personal data are accurate and updated.","evidenceIds":["e1"]},"limitations":["Article 12.6.1 §5. Verify actual procedure and controller obligations.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0

- inputSha256: `f731b7d252379e3a6b204f50e8d17fb4b93ea50b4970cc8d54dde98b5f4adb8e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (context), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (cited), flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0","kind":"reference","title":"Grant portal works invoices and necessary eligibility data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd."}],"actor":{"text":"Designated service, distribution network operator or operating company","evidenceIds":["e1","e2","e3"]},"action":{"text":"May process works data including invoices and other necessary grant-eligibility information; obtain necessary data from listed public registries and authorities in accordance with applicable data protection law.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Grant application and necessity to assess entitlement.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 12.6.1 §3. Only specified actors and purposes; verify lawful basis and complete data categories.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69

- inputSha256: `ec24e2750bc4c4e27301e36213591906e4e23b53ebec2defca4d4af5eb407997`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c867e7873f042048fe7b4aaa (context), flemish-energy-decree-2009/p-4401169bac2bcbdf9ef1d677 (cited), flemish-energy-decree-2009/p-0685277ae76d36fe52e451f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69","kind":"reference","title":"Data subject control over meter personal data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4401169bac2bcbdf9ef1d677","versionId":"1375229","versionStart":"2019-06-21","quote":"De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet."}],"actor":{"text":"Data subject","evidenceIds":["e1"]},"action":{"text":"Retains control over personal data from digital, electronic and analogue meters in accordance with statutory rights and duties.","evidenceIds":["e1"]},"exceptions":[{"text":"Cases, conditions and safeguards provided by or under law or decree.","evidenceIds":["e1"]}],"limitations":["Article 4.1.22/4. Not a declaration of absolute ownership or consent as sole lawful basis.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2

- inputSha256: `e65bf969e10ab800c5fdf77e2bb67995a2717428b4f7486bc88af0a9a8101b9a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d5c82ed5fd442602084840ce (context), flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (cited), flemish-energy-decree-2009/p-09acae613b1fe848935666e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2","kind":"reference","title":"Delegated levy collection and information procedures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f68f775fc1403a16980687f1","versionId":"1327752","versionStart":"2018-01-01","quote":"§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine detailed procedures and modalities for access-holder collection, payment to Energy Fund and enforcement; determines information to report to Flemish Tax Service and needed for control and collection.","evidenceIds":["e1"]},"limitations":["Article 14.2.3 §1.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26

- inputSha256: `420d52387845556fcd6e75d8eb0bda89b2eb6e35f971d6ed28d0e3268d0bb428`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (context), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (cited), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26","kind":"deadline","title":"Data protection officer notification and remedy safeguards during energy investigations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen."}],"actor":{"text":"Competent data protection officer and controller","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Acknowledge rights request, notify refusal or restriction in writing, inform of Flemish Supervisory Commission request and judicial remedy, record factual or legal grounds and keep available to commission.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Rights restricted during qualifying investigation.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Further reasons may be withheld if disclosure undermines supervisory duties; where dossier sent to prosecutor and investigation secrecy unclear, answer only after competent prosecutor or investigating judge confirms no prejudice.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Notify as soon as possible and within one month from day after receipt; possible two-month extension based on request complexity and volume, with notice and reasons within first month.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 13.1.1/1. Verify current GDPR restriction framework and procedural triggers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6979b033-64b7-42c6-a9cd-4106ee6ac156

- inputSha256: `1c85108b6d94dc29e584b6c2fdf0d3d88ad09e7f9647fc91619910e8ebcad966`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-77d963455b56df5405726b77 (context), flemish-energy-decree-2009/p-ba5c39a629182858d0f98163 (cited), flemish-energy-decree-2009/p-bb42c6f849638b8c864d2337 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6979b033-64b7-42c6-a9cd-4106ee6ac156","kind":"obligation","title":"Information when installing a digital meter","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"Als een digitale meter wordt geplaatst, zorgt de netbeheerder ervoor dat de netgebruiker en in voorkomend geval de betrokkene voldoende geïnformeerd en geadviseerd worden over:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"1° de verplichte informatie met betrekking tot de verwerking van hun persoonsgegevens die op grond van de algemene verordening gegevensbescherming verstrekt moet worden;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"2° het volledige potentieel dat de meter heeft, over het gebruik van de gegevens van de digitale meter en over de mogelijkheid om hun energieverbruik te controleren."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensure the network user and, where applicable, the data subject are sufficiently informed and advised about mandatory GDPR information, the meter's full potential, use of data and monitoring energy consumption.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Installation of a digital meter.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.22/13 first paragraph; verify applicable GDPR disclosures and implementing provisions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a2469872-6129-49b0-96ba-49db031621da

- inputSha256: `43eff800c5ce19c5535d62cae76cd9c3cca46393561caf08a1d9f81e7345d6a8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-df7bd9f546d80b2727483208 (context), flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (cited), flemish-energy-decree-2009/p-7e65f209c2a3d0345de9a3cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a2469872-6129-49b0-96ba-49db031621da","kind":"obligation","title":"Meter data security and personal-data protection","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cea414bdd86ab9f6363d5af7","versionId":"1409314","versionStart":"2020-12-05","quote":"De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens."}],"actor":{"text":"Parties granted access to meter data under the decree and implementing provisions","evidenceIds":["e1"]},"action":{"text":"Ensure data security at all times and comply with rules protecting natural persons in personal-data processing.","evidenceIds":["e1"]},"conditions":[{"text":"Access to meter data under the decree and its implementing provisions.","evidenceIds":["e1"]}],"timing":[{"text":"At all times.","evidenceIds":["e1"]}],"limitations":["Article 4/1.2.2 §3. Does not independently grant Flie or a contractor a right of access; assess legal basis and role separately.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a3c4b8cb-560c-4efa-bb02-168685f09a91

- inputSha256: `25f17acb3fb3cd90a006e868985fd5612723cbc3a90ab0a482baec38b3e16e09`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7ccb9a88c6fd8b00800eded5 (context), flemish-energy-decree-2009/p-c867e7873f042048fe7b4aaa (cited), flemish-energy-decree-2009/p-4401169bac2bcbdf9ef1d677 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3c4b8cb-560c-4efa-bb02-168685f09a91","kind":"financial","title":"Network operator compensation for personal-data breach damage","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c867e7873f042048fe7b4aaa","versionId":"1375226","versionStart":"2019-06-21","quote":"Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c867e7873f042048fe7b4aaa","versionId":"1375226","versionStart":"2019-06-21","quote":"De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2"]},"action":{"text":"Compensate data subject for damage resulting from breach of personal data the operator manages, validates and stores; data subject must prove damage and causal link; operator is subrogated against breach causer for compensation paid.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Damage from breach of personal data within specified operator scope.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.11/6. Without prejudice to GDPR article 82; verify applicable version and liability facts.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc

- inputSha256: `486f1fc9f74c593bba1c8a033a3adac23de0dee68d53471e3ef66f797662d54c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4f491d4b55a885f469fe66c2 (context), flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (cited), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc","kind":"reference","title":"Delegated energy public-service obligations and data disclosures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"1° de identificatie- en contactgegevens van afnemers;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"2° de EAN-code;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"3° de categorie van afnemer."}],"actor":{"text":"Flemish Government and specified energy market operators","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"May impose energy-efficiency and renewable-energy public-service obligations on specified suppliers and operators; network operator or operating company may disclose listed customer data to government-designated persons under prescribed conditions for execution of those obligations.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Government advice from regulator for imposition; disclosure only for assigned public-service obligations.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 7.5.1. assigned blocks 1–5. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c68de29f-98bd-4686-bf5a-64088950aba2

- inputSha256: `bf4a4935b49ddcc54e1eaaa17b76d4656f269a7a3768eaa81bc0c19b508a2370`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (context), flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (cited), flemish-energy-decree-2009/p-72ebf91a9bee1c6684437964 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c68de29f-98bd-4686-bf5a-64088950aba2","kind":"obligation","title":"Grant portal data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0bdfd8764df95ba7b277d968","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0bdfd8764df95ba7b277d968","versionId":"1504095","versionStart":"2024-05-27","quote":"In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen."}],"actor":{"text":"Single grant portal controller","evidenceIds":["e1","e2"]},"action":{"text":"Retain processed grant application data for stated period after refusal or payment decision.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For once-only grants or grants requiring more than 15 years between applications, keep data for time necessary to enforce or apply subsidy rules.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Up to 15 years after refusal or payment decision, subject to exception.","evidenceIds":["e1","e2"]}],"limitations":["Article 12.6.1 §4. Applies to statutory portal, not automatically to contractor-held documents.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-cf33548f-08d9-4c54-9afe-1d3d935cd3f2

- inputSha256: `1511cca86b3f9a7b3a89ee4cda3bddcd19aa2f0cdb606ee4777b73378fb9efd1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-df7bd9f546d80b2727483208 (context), flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (cited), flemish-energy-decree-2009/p-7e65f209c2a3d0345de9a3cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf33548f-08d9-4c54-9afe-1d3d935cd3f2","kind":"obligation","title":"Individual thermal and hot-water consumption metering","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cea414bdd86ab9f6363d5af7","versionId":"1409314","versionStart":"2020-12-05","quote":"§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cea414bdd86ab9f6363d5af7","versionId":"1409314","versionStart":"2020-12-05","quote":"De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens."}],"actor":{"text":"Heating or cooling network operator or manager of central source serving multiple buildings or consumers within a building","evidenceIds":["e1","e2"]},"action":{"text":"Ensure individual consumption meters are installed in apartment and multifunctional buildings supplied from the described central heating/cooling source or network, to measure each unit's relevant consumption.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Apartment or multifunctional building with central heating/cooling source or supply from the operator's network or source.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Flemish Government may establish exceptions for multifunctional buildings and cases where installation is technically infeasible or not cost-effective.","evidenceIds":["e1","e2"]}],"limitations":["Article 4/1.2.2 §3. Verify implementing exceptions, meter specifications, applicable date and cost-allocation rules.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24

- inputSha256: `0a82d2c9ac3bc3900d3be795a2f066fd65f9f4bbe802053a60ad08dc128b8ee1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4950db1090c4ccea0d54718a (context), flemish-energy-decree-2009/p-fff24569c72a9cdd62ed5752 (cited), flemish-energy-decree-2009/p-ea7b3a4ea41623711cbfda3d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24","kind":"reference","title":"Energy data platform categories and affected construction actors","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"§ 2. Volgende categorieën van persoonsgegevens worden verwerkt in het energiedataplatform:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"1° identificatiegegevens van het gebouw of de gebouweenheid;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"2° woningkenmerken;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"3° premiegegevens."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"Het VEKA is verantwoordelijk voor de verwerking van de gegevens."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"De betrokkenen bij de verwerking van persoonsgegevens in het energiedataplatform zijn:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"1° de houder van een zakelijk recht op het gebouw;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"2° de bewoner of gebruiker van het gebouw;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"3° de architect, de aannemer, de installateur, betrokken bij het bouwproces;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"4° de deskundige, de adviseur, de expert."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"De Vlaamse Regering bepaalt de voorwaarden voor de toegang, het gebruik en de verkrijging van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."}],"actor":{"text":"VEKA and Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Process building identification, housing characteristics and premium data in energy data platform; VEKA responsible for processing; Government determines access, use and acquisition conditions and security measures.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Affected persons include real-right holders, occupants/users, architect, contractor, installer and involved experts/advisers.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Article 12.7.1 §2. Inclusion as data subject does not confer contractor access; verify legal basis and implementing measures.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f5a8b785-c3bf-46f5-b080-283ea53f1019

- inputSha256: `09472eaae4a3f9e04c12c882439ecae563f5e512bbd15cbbbda7b47e0afd582a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a052f117dda2f7257d822b11 (context), flemish-energy-decree-2009/p-b74e9acc42f2bdc05d22de71 (cited), flemish-energy-decree-2009/p-1d105bfb2ec6ed264d5da2a9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5a8b785-c3bf-46f5-b080-283ea53f1019","kind":"obligation","title":"Noncommunicating digital meter remediation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b74e9acc42f2bdc05d22de71","versionId":"1504686","versionStart":"2024-06-13","quote":"Een digitale meter wordt als niet-communicerend beschouwd als hij actief is maar niet op afstand uitleesbaar is door de distributienetbeheerder. Als de meter niet-communicerend is door een probleem in de digitale meter, lost de distributienetbeheerder het communicatieprobleem op eigen initiatief of op vraag van de netgebruiker op binnen een door de Vlaamse Regering bepaalde termijn. Indien de meter niet-communicerend is door de locatie van de digitale meter in het gebouw of door de ligging van het gebouw waarin de digitale meter is geplaatst, lost de distributienetbeheerder het communicatieprobleem op als de netgebruiker hem daarom verzoekt en op voorwaarde dat er een technisch en economisch haalbare oplossing is. De Vlaamse Regering kan criteria opleggen voor de evaluatie van de technische en economische haalbaarheid. De distributienetbeheerder zorgt er in alle gevallen voor dat nooit meer dan 6% van de geplaatste digitale meters voor aardgas of 3% van de geplaatste digitale meters voor elektriciteit niet-communicerend zijn."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Resolve communication defects caused by the digital meter on own initiative or user request within the government-set period; resolve location-caused defects on user request if a technically and economically feasible solution exists. Maintain the specified overall noncommunicating-meter limits.","evidenceIds":["e1"]},"conditions":[{"text":"Active meter not remotely readable by operator.","evidenceIds":["e1"]}],"exceptions":[{"text":"Location-caused defect remediation conditional on user request and technical and economic feasibility.","evidenceIds":["e1"]}],"timing":[{"text":"Meter-defect remediation within Flemish Government-defined period.","evidenceIds":["e1"]}],"quantities":[{"text":"No more than 6% of installed gas digital meters or 3% of installed electricity digital meters noncommunicating.","evidenceIds":["e1"]}],"limitations":["Article 4.1.22/3. Aggregate percentages are operator obligations, not individual service guarantees; verify delegated criteria.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-energy-decree-2009 p-278419ae185d0a4d93179022 (context by lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c)

```text
§4. In het jaar volgend op de goedkeuring van het databeheersplan, vermeld in paragraaf 1, bezorgen de distributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit een voortgangsrapport over de uitvoering van het databeheersplan en bezorgen dat aan de minister voor 1 oktober.
```

### flemish-energy-decree-2009 p-faaf29bd1634f5acb0096dd1 (cited by lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c)

```text
§5. De distributienetbeheerder die kleinschalige netten voor de distributie van aardgas bedient op het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied, hoeft geen databeheersplan als vermeld in paragraaf 1, op te stellen en in te dienen.
```

### flemish-energy-decree-2009 p-f923faa33997c35783be8696 (context by lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c)

```text
§ 1. Na gestructureerd, gedocumenteerd en transparant overleg met de distributienetbeheerders, werkt de Vlaamse Nutsregulator het ontwerp van tariefmethodologie uit die deze distributienetbeheerders moeten gebruiken voor het opstellen van hun tariefvoorstellen.
De overlegprocedure, vermeld in het eerste lid, komt tot stand met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord tussen de Vlaamse Nutsregulator en de distributienetbeheerders over de overlegprocedure, wordt het overleg ten minste gehouden als volgt:
1° de Vlaamse Nutsregulator stuurt de oproeping voor de overlegvergadering naar de distributienetbeheerders. De Vlaamse Nutsregulator maakt die oproeping minstens acht dagen vóór de vergadering in kwestie op zijn website bekend alsook de documentatie met betrekking tot de agendapunten van die overlegvergadering. De oproeping vermeldt de plaats, de datum en het uur van de overlegvergadering, alsook de agendapunten;
2° na de overlegvergadering stelt de Vlaamse Nutsregulator een ontwerp van proces-verbaal op van de overlegvergadering waarin de argumenten van de verschillende partijen worden opgenomen, alsook de vastgestelde punten waarover wel of geen overeenstemming bestaat. De Vlaamse Nutsregulator zendt dat verslag ter goedkeuring over aan de aanwezige partijen binnen acht dagen na de overlegvergadering.
```

### flemish-energy-decree-2009 p-0bdfd8764df95ba7b277d968 (cited by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9, lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0, lk-c68de29f-98bd-4686-bf5a-64088950aba2)

```text
§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard.
In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen.
```

### flemish-energy-decree-2009 p-72ebf91a9bee1c6684437964 (cited by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9, lk-c68de29f-98bd-4686-bf5a-64088950aba2)

```text
§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden.
```

### flemish-energy-decree-2009 p-e8ee39f70dd8bcec39509c72 (context by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 6. Dit artikel doet geen afbreuk aan de toepassing van de bepalingen van titel V, artikel 7.5.1 en 12.4.1, van dit decreet.
```

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (context by lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0)

```text
§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:
1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming aan personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;
4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
e) de EAN-code van het toegangspunt;
f) het energieprestatiecertificaat;
```

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (cited by lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0, lk-c68de29f-98bd-4686-bf5a-64088950aba2)

```text
5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;
6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen.
Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid.
De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend.
```

### flemish-energy-decree-2009 p-c867e7873f042048fe7b4aaa (cited by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69, lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen.
De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-4401169bac2bcbdf9ef1d677 (cited by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69, lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet.
```

### flemish-energy-decree-2009 p-0685277ae76d36fe52e451f7 (context by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken inzake databeheer die hem worden opgelegd in artikel 4.1.8/2.
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken als beheerder van het distributienet en het plaatselijk vervoernet van elektriciteit, die hem worden opgelegd in de artikelen 4.1.6 en 4.1.22, eerste lid, 2° en 4°.
De technische gegevens, de relationele gegevens en de meetgegevens, vermeld in het eerste en tweede lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste, tweede en derde lid, is de netbeheerder de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De personeelsleden van de netbeheerder die zijn aangesteld als functionaris voor gegevensbescherming ontvangen bij de uitvoering van de aan hen of hun werkmaatschappij in het kader van de algemene verordening gegevensbescherming opgelegde verplichtingen geen directe instructies van de raad van bestuur van de netbeheerder, de Vlaamse overheid of van de publieke of particuliere rechtspersonen, vermeld in artikelen 4.1.22/7 tot en met 4.1.22/12.
```

### flemish-energy-decree-2009 p-d5c82ed5fd442602084840ce (context by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010.
Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (cited by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-09acae613b1fe848935666e4 (context by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden.
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (context by lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (cited by lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast.
De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-energy-decree-2009 p-7d1964f3f18952dc3ff0159f (context by lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26)

```text
Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen.
In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19.
Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd.
```

### flemish-energy-decree-2009 p-77d963455b56df5405726b77 (context by lk-6979b033-64b7-42c6-a9cd-4106ee6ac156)

```text
De instellingen en de natuurlijke personen of rechtspersonen, vermeld in artikel 4.1.22/5, eerste lid, 2°, verwerken technische gegevens, relationele gegevens en meetgegevens, waartoe zij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang hebben, met het oog op het vervullen van de opdrachten van algemeen belang die hun zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
De instellingen en de natuurlijke personen of rechtspersonen, vermeld in artikel 4.1.22/5, eerste lid, 2°, zijn de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, bij de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-ba5c39a629182858d0f98163 (cited by lk-6979b033-64b7-42c6-a9cd-4106ee6ac156)

```text
Als een digitale meter wordt geplaatst, zorgt de netbeheerder ervoor dat de netgebruiker en in voorkomend geval de betrokkene voldoende geïnformeerd en geadviseerd worden over:
1° de verplichte informatie met betrekking tot de verwerking van hun persoonsgegevens die op grond van de algemene verordening gegevensbescherming verstrekt moet worden;
2° het volledige potentieel dat de meter heeft, over het gebruik van de gegevens van de digitale meter en over de mogelijkheid om hun energieverbruik te controleren.
De partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12, stellen een continu risicobeheersingssysteem met betrekking tot de waarschijnlijkheid en ernst van de uiteenlopende risico's voor de rechten en vrijheden van natuurlijke personen op. De voormelde partijen brengen de betrokkenen op de hoogte van de periode waarin hun persoonsgegevens zullen worden opgeslagen, of als dat niet mogelijk is, de criteria om die termijn te bepalen. Als de voormelde partijen gebruikmaken van onderzoekstechnieken zoals datamining, profilering en geautomatiseerde besluitvorming, vermelden ze dat uitdrukkelijk en geven ze inzage in de gebruikte methodologische keuzes.
De Vlaamse Regering bepaalt de nadere procedures en modaliteiten om de transparantie ten aanzien van de betrokkenen te garanderen en misbruik van die gegevens zoveel mogelijk te voorkomen. De Vlaamse Regering bepaalt de uniforme voorwaarden voor het risicobeheersingssysteem, vermeld in het tweede lid.
De Vlaamse Regering kan in samenwerking met de betrokken partijen een gedragscode opstellen waarin bepaald wordt hoe deze partijen moeten omgaan met de gegevens verkregen uit de submeter.
```

### flemish-energy-decree-2009 p-bb42c6f849638b8c864d2337 (context by lk-6979b033-64b7-42c6-a9cd-4106ee6ac156)

```text
De aansluiting op en het gebruik van het distributienet voor de afname en/of injectie van elektriciteit, aardgas of biogas, de activiteiten inzake databeheer, in voorkomend geval, de ondersteunende diensten en de openbaredienstverplichtingen, maken het voorwerp uit van gereguleerde tarieven.
```

### flemish-energy-decree-2009 p-df7bd9f546d80b2727483208 (context by lk-a2469872-6129-49b0-96ba-49db031621da, lk-cf33548f-08d9-4c54-9afe-1d3d935cd3f2)

```text
§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten.
```

### flemish-energy-decree-2009 p-cea414bdd86ab9f6363d5af7 (cited by lk-a2469872-6129-49b0-96ba-49db031621da, lk-cf33548f-08d9-4c54-9afe-1d3d935cd3f2)

```text
§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten.
De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
De Vlaamse Regering bepaalt nadere regels voor de transparante en accurate berekening van het individuele verbruik en voor de verdeling van de kosten van het thermische of warmwaterverbruik voor:
1° warm water voor huishoudelijk gebruik;
2° warmte uit de installatie van het gebouw voor de verwarming van de gemeenschappelijke ruimten, wanneer trappenhuizen en gangen voorzien zijn van radiatoren;
3° de verwarming of koeling van appartementen.
```

### flemish-energy-decree-2009 p-7e65f209c2a3d0345de9a3cd (context by lk-a2469872-6129-49b0-96ba-49db031621da, lk-cf33548f-08d9-4c54-9afe-1d3d935cd3f2)

```text
De Vlaamse Regering, de diensten van de Vlaamse overheid, en de lokale besturen koppelen hun financiële steunmaatregelen voor verbeteringen van de energie-efficiëntie in het kader van de renovatie van gebouwen aan de beoogde of verwezenlijkte energiebesparing zoals bepaald op basis van een of meer van de volgende criteria:
1° de energieprestatie van de apparatuur die of het materiaal dat voor de renovatie wordt gebruikt, waarbij de apparatuur of het materiaal dat voor de renovatie is gebruikt, dient te worden geïnstalleerd door een installateur met het desbetreffende niveau van certificering of kwalificatie;
2° standaardwaarden voor de berekening van energiebesparingen in gebouwen;
3° de verwezenlijkte verbetering ten gevolge van de renovatie, door de vóór en na de renovatie afgegeven energieprestatiecertificaten met elkaar te vergelijken;
4° de resultaten van een energieaudit;
5° de resultaten van een andere relevante, transparante en proportionele methode die de verbetering in energieprestatie aantoont.
```

### flemish-energy-decree-2009 p-7ccb9a88c6fd8b00800eded5 (context by lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
De netbeheerder en zijn werkmaatschappij kunnen de gegevens verkregen bij de uitoefening van zijn taken inzake databeheer, vermeld in artikel 4.1.8/2, niet gebruiken om commerciële diensten aan te bieden.
```

### flemish-energy-decree-2009 p-4f491d4b55a885f469fe66c2 (context by lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc)

```text
Een warmte- of koudeleverancier die warmte of koude levert over een warmte- of koudenet, meldt de onderstaande gegevens op zijn facturen en in al zijn gedrukte en elektronische promotiemateriaal:
1° het aandeel van elke energiebron in de totale brandstofmix die de warmte- of koudeleverancier in het voorgaande kalenderjaar heeft geleverd over warmte- en koudenetten in het Vlaamse Gewest;
2° het aandeel van elke energiebron in het warmte- of koudeproduct van de betrokken klant dat de warmte- of koudeleverancier in het voorgaande jaar heeft geleverd over warmte- en koudenetten in het Vlaamse Gewest.
Het aandeel, vermeld in het eerste lid, wordt bepaald op basis van de garanties van oorsprong van warmte of koude uit hernieuwbare energiebronnen die de leverancier bij de Vlaamse Nutsregulator heeft ingediend.
De Vlaamse Nutsregulator gaat na of de informatie die de warmte- of koudeleverancier aan zijn klanten heeft verstrekt, betrouwbaar is.
De Vlaamse Regering bepaalt de nadere toepassingsregels voor de verplichtingen, vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-5eecf350562805ad30a86e1b (cited by lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten.
In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:
1° de identificatie- en contactgegevens van afnemers;
2° de EAN-code;
3° de categorie van afnemer.
```

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (context by lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context by lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24)

```text
§ 1. De Vlaamse Regering regelt de uitbouw en het beheer van een gecentraliseerde databank, hierna het energiedataplatform te noemen. De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen en dat beleid monitoren en evalueren;
2° het energierapport uitwerken;
3° aan de rapporteringsvereisten inzake energie en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
4° de Vlaamse en Europese doelstellingen inzake energie- en klimaatbeleid opvolgen;
5° data ter beschikking stellen voor energie- en klimaatmodellen, scenarioberekeningen en geografische toepassingen;
6° data ter beschikking stellen voor communicatie en sensibilisering;
7° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
8° informatievragen van derden rond energie en klimaat beantwoorden.
```

### flemish-energy-decree-2009 p-fff24569c72a9cdd62ed5752 (cited by lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24)

```text
§ 2. Volgende categorieën van persoonsgegevens worden verwerkt in het energiedataplatform:
1° identificatiegegevens van het gebouw of de gebouweenheid;
2° woningkenmerken;
3° premiegegevens.
Het VEKA is verantwoordelijk voor de verwerking van de gegevens.
De betrokkenen bij de verwerking van persoonsgegevens in het energiedataplatform zijn:
1° de houder van een zakelijk recht op het gebouw;
2° de bewoner of gebruiker van het gebouw;
3° de architect, de aannemer, de installateur, betrokken bij het bouwproces;
4° de deskundige, de adviseur, de expert.
De Vlaamse Regering bepaalt de voorwaarden voor de toegang, het gebruik en de verkrijging van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
```

### flemish-energy-decree-2009 p-ea7b3a4ea41623711cbfda3d (context by lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24)

```text
§ 3. Het VEKA kan in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit het energiedataplatform ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
```

### flemish-energy-decree-2009 p-a052f117dda2f7257d822b11 (context by lk-f5a8b785-c3bf-46f5-b080-283ea53f1019)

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

### flemish-energy-decree-2009 p-b74e9acc42f2bdc05d22de71 (cited by lk-f5a8b785-c3bf-46f5-b080-283ea53f1019)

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

### flemish-energy-decree-2009 p-1d105bfb2ec6ed264d5da2a9 (context by lk-f5a8b785-c3bf-46f5-b080-283ea53f1019)

```text
De Vlaamse Regering kan een veiligheidscode vaststellen die de technische maatregelen die noodzakelijk zijn voor de veiligheid met betrekking tot warmte- en koudedistributie bepaalt in het kader van het ontwerp, de aanleg, de exploitatie en de ingebruikstelling van alle installaties voor warmte- en koudedistributie in het Vlaamse Gewest en in het kader van de uitvoering van werken door derden aan of in de nabije omgeving van installaties voor koude- en warmtedistributie
```


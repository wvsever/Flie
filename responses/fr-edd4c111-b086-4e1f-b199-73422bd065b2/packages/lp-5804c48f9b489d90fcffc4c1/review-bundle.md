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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 }
]
```

## lk-25d5af94-5f8a-4076-ab9d-49d5bd344598

- inputSha256: `609a0bd556fea5b3f6556851d62e98ae9b3b34d8b2f7860ecff3ad46d1203065`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","kind":"exception","title":"Possible EPB derogations for temporary and small detached buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"6° voor tijdelijke constructies;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;"}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"May grant exemptions or derogations from the EPB requirements it establishes.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Temporary structures or detached buildings within the stated floor-area limit.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Detached building total usable floor area strictly below 50 m².","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 11.1.4 points 6–7: statutory discretion, not automatic exemption. Other categories are not assessed by this proposition; verify implementing rules.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9

- inputSha256: `8842a73eaeabd940ba192668a985d25b0b75f3880690603a7ceb9a57f5f69153`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context), flemish-energy-decree-2009/p-72ebf91a9bee1c6684437964 (cited), flemish-energy-decree-2009/p-e8ee39f70dd8bcec39509c72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9","kind":"reference","title":"Delegated grant portal data accuracy procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-72ebf91a9bee1c6684437964","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Establish procedure for designated services or distribution network operator or operating company to ensure requested and processed personal data are accurate and updated.","evidenceIds":["e1"]},"limitations":["Article 12.6.1 §5. Verify actual procedure and controller obligations.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae

- inputSha256: `f7544841d407202603800a945026175b3cbfc43051ecfa84619907fffdd8b0f2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context), flemish-energy-decree-2009/p-e2a362024e5a3027fd87faa6 (cited), flemish-energy-decree-2009/p-ecb578f928c47ecd5f837215 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae","kind":"reference","title":"EPB reporter multi-unit K-level reporting corrections","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en de « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K- peilvolume, uitgedrukt in W/K, als volgt bepaald :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"0.01(Kvaststelling - Kaangifte)AT, vaststelling *AT,EPB-eenheid / (AT,vaststelling - AT,GD)"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Kvaststelling de bij controle vastgestelde waarde van het K-peil;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT, vaststelling de bij de controle vastgestelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT,EPB-eenheid de warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT,GD de warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij een controle van een EPB-aangifte waarin de invloed van de bouwknopen wordt bepaald aan de hand van een numerieke berekening of de methode van de EPB-aanvaarde bouwknopen, wordt vastgesteld dat de invloed van een of meer bouwknopen foutief werd bepaald of vergeten, dan wordt de invloed per foutieve of ontbrekende bouwknoop voor de berekening van Kvaststelling bepaald aan de hand van de waarden bij ontstentenis voor psie of X) zoals bepaald door de Vlaamse Regering"}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Allocate K-level reporting deviation pro rata by unit heat-loss area excluding common parts; correct declared areas differing by more than 5% and incorrect protected-volume boundary when calculating established K-level; for incorrectly calculated or omitted building junctions under specified methods use Government-defined default values.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Control of EPB declaration; applicable multi-unit K-level volume or building-junction method.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Area correction threshold strictly greater than 5% difference.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Annex part 2 sections 2.1.2 and 2.1.3; complete building-junction formula not asserted.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2

- inputSha256: `49a67c748b0df26d2808f3c53c3b83971d26f73974769e89a2a362e2df892f56`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1c71fc17fc994ae64f990e9e (context), flemish-energy-decree-2009/p-e0270784cce543d79d90ca1d (cited), flemish-energy-decree-2009/p-374ffb88b2e95241f1d431c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2","kind":"reference","title":"Reserved technical flexibility in extraordinary conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"§ 1. In afwijking van artikel 4.1.17/4 kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit verplichten om deel te nemen aan flexibiliteit. Deze situatie wordt gereserveerde technische flexibiliteit genoemd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke categorieën van netgebruikers en gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, het eerste lid van toepassing is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"Onder buitengewone omstandigheden als vermeld in het eerste lid, worden omstandigheden verstaan die geen onvoorziene uitzonderlijke netuitbatingsomstandigheden als vermeld in paragraaf 2 zijn en waarbij een redelijke en kosteneffectieve netinvestering niet mogelijk is in combinatie met een van de volgende situaties:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"1° de aankoop van flexibiliteit is economisch niet efficiënt;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"2° de aankoop van flexibiliteit leidt tot ernstige marktverstoringen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"3° de aankoop van flexibiliteit leidt tot meer lokale congestie binnen het dekkingsgebied van de netbeheerder."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"De toepassing van gereserveerde technische flexibiliteit door de distributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit moet blijken uit de toepassing van de transparante, niet-discriminerende en eenduidige methodologie en de regels over buitengewone omstandigheden, vermeld in het eerste lid. Die regels worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit informeert de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit als gereserveerde technische flexibiliteit wordt toegepast tijdig over de mogelijke impact op hun toegang tot het net. De Vlaamse Nutsregulator vermeldt in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit de procedure om de betrokkenen te informeren."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"May require covered users to participate in flexibility during defined extraordinary conditions under transparent nondiscriminatory methodology and timely notify affected users of possible access impact.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Reasonable cost-effective network investment not possible and flexibility procurement economically inefficient, seriously market-distorting or increasing local congestion; not unforeseen exceptional operational conditions; user category designated by Government.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Article 4.1.17/5.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a

- inputSha256: `a1a448e6b35fd1a249f2b924957f466becdcaa2fe7af7cd08d3057d270e13904`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5af36b96e82dadebd35605eb (context), flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (cited), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a","kind":"financial","title":"EPC energy expert sanctions and corrective certificates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat."}],"actor":{"text":"Energy expert who issued the EPC.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.10(1) allows EUR 500–5,000 after the stated inspection/regulatory findings and hearing or proper summons. Paragraphs 1 and 1/0 allow VEKA to require a corrected EPC within 30 days at expert's expense, provided to owner/user or through VEKA; owner supplies tenant copy if rented. Paragraph 1/0/1 sets EUR 500 after notice and failure to correct, then EUR 10/day after new deadline. Paragraph 1/1 sets EUR 500 per submitted EPC by a suspended expert acting contrary to suspension.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Distinguish discretionary sanctions from mandatory post-default penalties, hearing requirement and separate suspension breach. Verify exact subsection.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0

- inputSha256: `f731b7d252379e3a6b204f50e8d17fb4b93ea50b4970cc8d54dde98b5f4adb8e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (context), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (cited), flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0","kind":"reference","title":"Grant portal works invoices and necessary eligibility data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd."}],"actor":{"text":"Designated service, distribution network operator or operating company","evidenceIds":["e1","e2","e3"]},"action":{"text":"May process works data including invoices and other necessary grant-eligibility information; obtain necessary data from listed public registries and authorities in accordance with applicable data protection law.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Grant application and necessity to assess entitlement.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 12.6.1 §3. Only specified actors and purposes; verify lawful basis and complete data categories.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd

- inputSha256: `859cb22bcb908fa0e75187ca30387b959a35b06edda1f30d14ff12c5c5007a85`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7acc1a3e724198ec865859e6 (context), flemish-energy-decree-2009/p-3e5505f251e9dc77a03a603d (cited), flemish-energy-decree-2009/p-acf534146061d74f005350dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd","kind":"financial","title":"Electricity and gas disconnection and reconnection costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"§ 2. In het geval, vermeld in § 1, 1°, komen alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer, ten laste van de netbeheerder, tenzij de netbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer of aan de eigenaar van de woning."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"In de gevallen, vermeld in § 1, 2°, komen alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"In de gevallen, vermeld in § 1, 3°, 4°, 5°, 6°, 7° en 8°, komen alle kosten die verbonden zijn aan de afslui-ting en de heraansluiting van de huishoudelijke afnemer, ten laste van die huishoudelijke afnemer."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"In afwijking van de vorige leden vallen de kosten die verbonden zijn aan de heraansluiting steeds ten laste van de netbeheerder als blijkt dat de huishoudelijke afnemer ten onrechte werd afgesloten."}],"actor":{"text":"Network operator, dwelling owner or household customer depending on statutory case","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Allocate costs to operator in safety case, owner for vacant dwelling and customer in cases 3–8.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applicable article 6.1.2 §1 case.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Safety costs may be attributed to customer or owner if operator proves cause attributable to them; operator always bears reconnection cost if customer wrongly disconnected.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 6.1.2 §2. Verify the current grounds and underlying facts.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-2fe7d3e6-f705-45e8-85df-e397ff5318cf

- inputSha256: `f3114010d71d92a02cb68488462fb7e238d3bbb2df07957160f132eebaee5733`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c9cf0438e014562bb3e487c1 (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (cited), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2fe7d3e6-f705-45e8-85df-e397ff5318cf","kind":"obligation","title":"Relocation of electricity and gas infrastructure obstructing works","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b3641c70424770fe35bb2d6","versionId":"1445180","versionStart":"2022-04-09","quote":"Met uitzondering van de uitoefening van de rechten, vermeld in artikel 4.1.23, § 3/1, kan de uitoefening door de netbeheerder van de rechten, vermeld in artikel 4.1.23, de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-4b3641c70424770fe35bb2d6","versionId":"1445180","versionStart":"2022-04-09","quote":"Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht, als vermeld in het eerste lid, wil uitoefenen, dan moet de netbeheerder de ondergrondse lijnen of leidingen, de bovengrondse lijnen en de steunen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen, voor zover deze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken netbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-4b3641c70424770fe35bb2d6","versionId":"1445180","versionStart":"2022-04-09","quote":"De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de betrokken netbeheerder."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-4b3641c70424770fe35bb2d6","versionId":"1445180","versionStart":"2022-04-09","quote":"De betrokken netbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing."}],"actor":{"text":"Network operator; owner, tenant, domain manager or real-right holder for request","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Remove, relocate or adapt the specified underground lines or pipes, overhead lines and supports on undeveloped land where they obstruct the holder's exercise of fencing, demolition, alteration, repair or building rights; operator bears the costs.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Infrastructure obstructs exercise of specified rights.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Rights under article 4.1.23 §3/1 are excluded from the first-paragraph noninterference rule. Operator may recover costs if works have not started within three years after the request.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Request at least six months before planned start; three years after request for cost-recovery condition.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.25. Verify property rights, infrastructure type and exception before attributing cost or setting a project deadline.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-308884b2-d870-4d55-8bd5-5a916b9f1fb4

- inputSha256: `b76c70e3970daee94d2b98893ef50f56b89c0f3792cc4c9bc0f610c468c0f962`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c89832f7c509987c68c51daa (context), flemish-energy-decree-2009/p-f760941ee08764781a375518 (cited), flemish-energy-decree-2009/p-6744c877c597dc6bc96f64bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-308884b2-d870-4d55-8bd5-5a916b9f1fb4","kind":"reference","title":"Judicial authorisation for energy levy premises inspection","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f760941ee08764781a375518","versionId":"1311454","versionStart":"2017-04-01","quote":"De personeelsleden hebben toegang, na voorlegging van hun legitimatiebewijs en met een voorafgaande rechterlijke machtiging van de politierechtbank, tot de bedrijfslokalen van de heffingsplichtige om vaststellingen te kunnen doen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige."}],"actor":{"text":"Designated levy-control staff","evidenceIds":["e1"]},"action":{"text":"May access levy payer business premises to establish correct levy assessment after presenting identification and obtaining prior judicial authorisation from the police court.","evidenceIds":["e1"]},"conditions":[{"text":"Business premises of levy payer; prior judicial authorisation and presentation of identification.","evidenceIds":["e1"]}],"limitations":["Article 13.1.6. Distinguish business premises inspection from other document requests.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3501f74a-a678-4631-9af7-6079f299a940

- inputSha256: `d573022859bf64ef5a73b3bee59793baf1f04af95878c9a86e1f36dbf7855493`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-359f385f40dd028264388649 (context), flemish-energy-decree-2009/p-e1bc26c3e56e703d85518654 (cited), flemish-energy-decree-2009/p-7153d2f9e444baefce59eefe (cited), flemish-energy-decree-2009/p-050491e89b7a12b7403fd199 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3501f74a-a678-4631-9af7-6079f299a940","kind":"reference","title":"EPB declarant airflow deviation measurement rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"°Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnen brengen"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor die opening."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"3600 . Aspleet, aangifte voor een drukverschil van 2 Pa"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"8000 . Aspleet, aangifte voor een drukverschil van 10 Pa"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Als in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"1.4.2. Afvoervoorzieningen"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat het totale afvoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de afvoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Vafvoer, min, aangifte – Vafvoer, aangifte"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Vafvoer, min, aangifte het opgelegde minimale afvoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h."},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen."},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Voor het debiet van een regelbare afvoeropening en bijbehorend afvoerkanaal geldt:"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"- Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijk gesteld aan nul."},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"- Zoniet dient het minimum genomen te worden van volgende debieten:"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° enerzijds het in de EPB-aangifte opgegeven nominale debiet van de regelbare afvoeropening"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° anderzijds het debiet van het bijbehorende afvoerkanaal, berekend als"},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"3600 . Aafvoerkanaal, aangifte"},{"id":"e22","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"Aafvoerkanaal, aangifte de in de EPB-aangifte opgegeven sectie van het afvoerkanaal, in m2."},{"id":"e23","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e24","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e25","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"3600 . Aspleet, aangifte voor een drukverschil van 2 Pa"},{"id":"e26","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"8000 . Aspleet, aangifte voor een drukverschil van 10 Pa"},{"id":"e27","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2."},{"id":"e28","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]},"action":{"text":"For declared exhaust below required minimum determine deviation as minimum required minus declared exhaust in cubic metres per hour; apply specified inclusion rules, zero noncompliant adjustable openings and use minimum of nominal opening flow and associated duct flow for compliant adjustable exhaust openings.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]},"conditions":[{"text":"Apply room-specific outdoor-air and direct-exhaust requirements and specified residential transfer-opening cases.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"exceptions":[{"text":"Do not count adjustable transfer opening flow; apply listed exceptions to room-opening selection.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"quantities":[{"text":"Door gap flow in m3/h equals 3,600 times declared gap area in m2 at 2 Pa or 8,000 times area at 10 Pa; associated exhaust duct flow equals 3,600 times declared duct area in m2.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"limitations":["Annex part 1 sections 1.4.1 and 1.4.2; supply rules here are partial because preceding block range is not assigned.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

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

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-decree-2009 p-0bdfd8764df95ba7b277d968 (context by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9, lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0)

```text
§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard.
In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen.
```

### flemish-energy-decree-2009 p-72ebf91a9bee1c6684437964 (cited by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden.
```

### flemish-energy-decree-2009 p-e8ee39f70dd8bcec39509c72 (context by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 6. Dit artikel doet geen afbreuk aan de toepassing van de bepalingen van titel V, artikel 7.5.1 en 12.4.1, van dit decreet.
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### flemish-energy-decree-2009 p-e2a362024e5a3027fd87faa6 (cited by lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae)

```text
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
AT, vaststelling de bij controle vastgestelde waarde van de warmteverliesoppervlakte van de betreffende bestemming, in m2.
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en de « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel.
Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K- peilvolume, uitgedrukt in W/K, als volgt bepaald :
0.01(Kvaststelling - Kaangifte)AT, vaststelling *AT,EPB-eenheid / (AT,vaststelling - AT,GD)
waarin :
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
AT, vaststelling de bij de controle vastgestelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;
AT,EPB-eenheid de warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;
AT,GD de warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2.
In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling.
Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling.
In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling.
Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling.
2.1.3 Afwijkingen bij de berekening van koudebruggen
Als bij een controle van een EPB-aangifte waarin de invloed van de bouwknopen wordt bepaald aan de hand van een numerieke berekening of de methode van de EPB-aanvaarde bouwknopen, wordt vastgesteld dat de invloed van een of meer bouwknopen foutief werd bepaald of vergeten, dan wordt de invloed per foutieve of ontbrekende bouwknoop voor de berekening van Kvaststelling bepaald aan de hand van de waarden bij ontstentenis voor psie of X) zoals bepaald door de Vlaamse Regering
- HTjunctions,controle = HT junctions,aangifte - HT junctions,foutief + ∑mk = lkcontrole bkΨ e,kcontrole / nk ∑rl = 1 bl χe, lcontrole / nl [W/K]
met :
- HTjunctions,contrôle de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen bepaald bij een controle, in W/K;
```

### flemish-energy-decree-2009 p-ecb578f928c47ecd5f837215 (context by lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae)

```text
- HTjunctions,aangifte de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen zoals bepaald in de EPB-aangifte, in W/K;
- HTunctions,foutief de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen die foutief werden bepaald in de EPB-aangifte, in W/K. De invloed van een bouwknoop is foutief bepaald in volgende gevallen :
- de bouwknoop is foutief gecatalogiseerd als een EPB-aanvaarde bouwknoop;
psiee of Xe is foutief berekend;
- lk,contrôle de totale lengte van de lineaire bouwknoop waarvan de invloed foutief bepaald of vergeten werd, bepaald met buitenafmetingen, in m;
- Ψe,controle de waarde bij ontstentenis uit tabel 2 voor de lineaire warmtedoorgangscoëfficiënt van de bouwknoop waarvan de invloed foutief bepaald of vergeten werd, in W/mK;
- Xe,controle de waarde bij ontstentenis uit tabel 3 voor de puntwarmtedoorgangscoëfficiënt van de bouwknoop waarvan de invloed foutief bepaald of vergeten werd, in W/K;
- bk temperatuurreductiefactoren bepaald volgens nadere specificaties vanwege de minister.
- nk en nl het aantal energiesectoren en delen van het gebouw met een andere bestemming waaraan de lineaire bouwknoop k of puntbouwknoop l grenst.
Als alleen de lengte van een lineaire bouwknoop of de reductiefactor b niet overeenstemt met de uitgevoerde situatie en de psie of Xe correct berekend zijn in de EPB-aangifte, zullen bij de berekening van Kvaststelling de foutieve lengtes waarmee HTjunctions,aangifte werd berekend, worden gecorrigeerd door de vastgestelde lengtes.
Als bij een controle van een EPB-aangifte wordt vastgesteld dat de invloed van bouwknopen niet in rekening is gebracht, of als de numerieke berekening niet voldoet aan de bepalingen zoals vastgelegd in het betreffende ministerieel besluit, wordt de invloed van de bouwknopen voor het berekenen van Kvaststelling bepaald aan de hand van de forfaitaire toeslag, vastgesteld door de Vlaamse Regering.
De maximale afwijking ten gevolge van een verkeerde berekening van de invloed van bouwknopen kan nooit meer bedragen dan de invloed van de bouwknopen voor het project berekend aan de hand van optie C.
2.2 Afwijking door niet correct te rapporteren op het vlak van de globale energetische prestatie
Als bij controle de vastgestelde waarde van het E-peil voor één of meerdere bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van de globale energetische prestatie, uitgedrukt in MJ/jaar, als volgt bepaald:
Ekarakteristiek jaarlijks primair energieverbruik, vaststelling - Ekarakteristiek jaarlijks primair energieverbruik, aangifte
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, vaststelling de bij controle vastgestelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar.
2.3 Afwijking door niet correct te rapporteren op het vlak van het risico op oververhitting
Als bij controle de vastgestelde waarde voor het risico op oververhitting groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
```

### flemish-energy-decree-2009 p-1c71fc17fc994ae64f990e9e (context by lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2)

```text
§ 5. Voor de bemiddeling en beslechting van geschillen tussen dienstverleners van flexibiliteit en aggregatoren enerzijds en andere marktdeelnemers anderzijds is de procedure, vermeld in artikel 4.1.36 van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-e0270784cce543d79d90ca1d (cited by lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2)

```text
§ 1. In afwijking van artikel 4.1.17/4 kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit verplichten om deel te nemen aan flexibiliteit. Deze situatie wordt gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke categorieën van netgebruikers en gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, het eerste lid van toepassing is.
Onder buitengewone omstandigheden als vermeld in het eerste lid, worden omstandigheden verstaan die geen onvoorziene uitzonderlijke netuitbatingsomstandigheden als vermeld in paragraaf 2 zijn en waarbij een redelijke en kosteneffectieve netinvestering niet mogelijk is in combinatie met een van de volgende situaties:
1° de aankoop van flexibiliteit is economisch niet efficiënt;
2° de aankoop van flexibiliteit leidt tot ernstige marktverstoringen;
3° de aankoop van flexibiliteit leidt tot meer lokale congestie binnen het dekkingsgebied van de netbeheerder.
De toepassing van gereserveerde technische flexibiliteit door de distributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit moet blijken uit de toepassing van de transparante, niet-discriminerende en eenduidige methodologie en de regels over buitengewone omstandigheden, vermeld in het eerste lid. Die regels worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit informeert de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit als gereserveerde technische flexibiliteit wordt toegepast tijdig over de mogelijke impact op hun toegang tot het net. De Vlaamse Nutsregulator vermeldt in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit de procedure om de betrokkenen te informeren.
```

### flemish-energy-decree-2009 p-374ffb88b2e95241f1d431c2 (context by lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2)

```text
§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is.
De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
```

### flemish-energy-decree-2009 p-5af36b96e82dadebd35605eb (context by lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a)

```text
Als het VEKA vaststelt dat niet aan de verplichtingen met betrekking tot gebouwautomatisering en controlesystemen, vastgesteld door of krachtens artikel 11.1/1.2, is voldaan, kan het VEKA aan de natuurlijke persoon of de rechtspersoon die verantwoordelijk is voor het nakomen van die verplichting een administratieve geldboete opleggen van 500 euro tot en met 200.000 euro.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-33f28e5774e123ef79c2683d (cited by lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a)

```text
§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige.
In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.
§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context by lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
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

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (cited by lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0)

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

### flemish-energy-decree-2009 p-7acc1a3e724198ec865859e6 (context by lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd)

```text
§ 1. De netbeheerder kan de toevoer van elektriciteit of aardgas alleen in de volgende gevallen afsluiten :
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij energiefraude als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g) van de huishoudelijke afnemer, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer of van de aardgasmeter, inclusief de budgetmeter voor aardgas of voor werken aan de aansluiting;
6° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de budgetmeter voor elektriciteit is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor technische ingrepen aan de meter die nodig zijn om de opgelegde regelingen in het kader van de sociale openbaredienstverplichtingen mogelijk te maken en die niet vanop afstand uitgevoerd kunnen worden;
7° als de huishoudelijke afnemer weigert om met de netbeheerder een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan met de netbeheerder niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
8° als het leveringscontract van de huishoudelijke afnemer werd opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
In de gevallen, vermeld in 5°, 6°, 7° en 8°, van het eerste lid, kan de Vlaamse Regering de afsluiting van de elektriciteits- of aardgastoevoer in bepaalde periodes beperken of verbieden.
De netbeheerder kan alleen in het voordeel van de huishoudelijke afnemer afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-3e5505f251e9dc77a03a603d (cited by lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd)

```text
§ 2. In het geval, vermeld in § 1, 1°, komen alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer, ten laste van de netbeheerder, tenzij de netbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer of aan de eigenaar van de woning.
In de gevallen, vermeld in § 1, 2°, komen alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in § 1, 3°, 4°, 5°, 6°, 7° en 8°, komen alle kosten die verbonden zijn aan de afslui-ting en de heraansluiting van de huishoudelijke afnemer, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden vallen de kosten die verbonden zijn aan de heraansluiting steeds ten laste van de netbeheerder als blijkt dat de huishoudelijke afnemer ten onrechte werd afgesloten.
```

### flemish-energy-decree-2009 p-acf534146061d74f005350dc (context by lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd)

```text
§ 3. De Vlaamse Regering bepaalt de voorwaarden voor een heraansluiting en de termijnen waarbinnen de heraansluiting van de elektriciteits- en de aardgastoevoer en de herinschakeling van de stroombegrenzer in de budgetmeter voor elektriciteit wordt uitgevoerd.
```

### flemish-energy-decree-2009 p-c9cf0438e014562bb3e487c1 (context by lk-2fe7d3e6-f705-45e8-85df-e397ff5318cf)

```text
§ 4. Als partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-4b3641c70424770fe35bb2d6 (cited by lk-2fe7d3e6-f705-45e8-85df-e397ff5318cf)

```text
Met uitzondering van de uitoefening van de rechten, vermeld in artikel 4.1.23, § 3/1, kan de uitoefening door de netbeheerder van de rechten, vermeld in artikel 4.1.23, de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht, als vermeld in het eerste lid, wil uitoefenen, dan moet de netbeheerder de ondergrondse lijnen of leidingen, de bovengrondse lijnen en de steunen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen, voor zover deze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken netbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de betrokken netbeheerder.
De betrokken netbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (context by lk-2fe7d3e6-f705-45e8-85df-e397ff5318cf)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-c89832f7c509987c68c51daa (context by lk-308884b2-d870-4d55-8bd5-5a916b9f1fb4)

```text
§ 3. Bij het uitvoeren van hun toezichtstaak kunnen de personeelsleden, vermeld in paragraaf 1, ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers. Zij kunnen zich daarbij laten bijstaan door personen die zij daartoe hebben aangewezen op grond van hun deskundigheid. Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. De personeelsleden, vermeld in paragraaf 1, kunnen bijstand vorderen van de politie bij de uitoefening van hun toezichtstaak. Ze kunnen eveneens monsters nemen en vaststellingen doen met audiovisuele middelen.
Tot de bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
```

### flemish-energy-decree-2009 p-f760941ee08764781a375518 (cited by lk-308884b2-d870-4d55-8bd5-5a916b9f1fb4)

```text
De Vlaamse Regering wijst de personeelsleden aan die belast zijn met de controle en het onderzoek in verband met de toepassing van de heffing, bedoeld in titel XIV. Die personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtigen en bij derden inlichtingen te nemen, gegevens op te zoeken en te verzamelen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde gegevens beschikt, is verplicht die inlichtingen te verstrekken op eenvoudig verzoek van de personeelsleden.
De personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtige en bij derden alle boeken, stukken of registers op te vragen en in te kijken die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde boeken, stukken of registers beschikt, is verplicht die voor te leggen op ieder verzoek van de personeelsleden. De personeelsleden kunnen de boeken, stukken of registers ter plaatse inkijken of meenemen tegen afgifte van een ontvangstbewijs.
De personeelsleden hebben toegang, na voorlegging van hun legitimatiebewijs en met een voorafgaande rechterlijke machtiging van de politierechtbank, tot de bedrijfslokalen van de heffingsplichtige om vaststellingen te kunnen doen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige.
Alle inlichtingen, stukken, processen-verbaal, of akten die de personeelsleden in de uitoefening van hun functie ontdekken of krijgen, rechtstreeks of door tussenkomst van een bestuursdienst van de Staat, met inbegrip van de parketten en de griffies van de hoven en de rechtbanken, de administraties van de gemeenschappen en gewesten, de provincies en de gemeenten en de organen en de instellingen van openbaar nut, kunnen door het Vlaamse Gewest worden aangewend om de juiste heffing ten laste van de heffingsplichtige vast te stellen.
```

### flemish-energy-decree-2009 p-6744c877c597dc6bc96f64bd (context by lk-308884b2-d870-4d55-8bd5-5a916b9f1fb4)

```text
De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen.
De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen.
```

### flemish-energy-decree-2009 p-359f385f40dd028264388649 (context by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
Ekarakteristiek jaarlijks primair energieverbruik, aangifte – Ekarakteristiek jaarlijks primair energieverbruik, eis
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, eis de maximaal toegestane waarde van het karakteristiek jaarlijks primair energieverbruik voor de betreffende bestemming, in MJ/jaar.
1.3. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het risico op oververhitting
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het risico op oververhitting, wordt voor elk de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
(Ioververhitting,aangifte – Ioververhitting,eis) Vvaststelling
waarin:
Ioververhitting,aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting,eis de maximaal toegestane waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
1.4. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van ventilatie
1.4.1. Toevoervoorzieningen
Als in de EPB-aangifte wordt opgegeven dat het totale toevoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, min, aangifte – Vtoevoer, aangifte
Waarin:
Vtoevoer, min, aangifte het opgelegde minimale toevoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h;
Bij de bepaling van het totale toevoerdebiet in een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte
```

### flemish-energy-decree-2009 p-e1bc26c3e56e703d85518654 (cited by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
°Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnen brengen
° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor die opening.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, aangifte voor een drukverschil van 2 Pa
8000 . Aspleet, aangifte voor een drukverschil van 10 Pa
Waarin:
Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2.
° Als in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd.
1.4.2. Afvoervoorzieningen
Als in de EPB-aangifte wordt opgegeven dat het totale afvoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de afvoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vafvoer, min, aangifte – Vafvoer, aangifte
Waarin:
Vafvoer, min, aangifte het opgelegde minimale afvoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;
Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h.
Bij de bepaling van het totale afvoerdebiet in een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte;
° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen.
° Voor het debiet van een regelbare afvoeropening en bijbehorend afvoerkanaal geldt:
- Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijk gesteld aan nul.
```

### flemish-energy-decree-2009 p-7153d2f9e444baefce59eefe (cited by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
- Zoniet dient het minimum genomen te worden van volgende debieten:
° enerzijds het in de EPB-aangifte opgegeven nominale debiet van de regelbare afvoeropening
° anderzijds het debiet van het bijbehorende afvoerkanaal, berekend als
3600 . Aafvoerkanaal, aangifte
Met
Aafvoerkanaal, aangifte de in de EPB-aangifte opgegeven sectie van het afvoerkanaal, in m2.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, aangifte voor een drukverschil van 2 Pa
8000 . Aspleet, aangifte voor een drukverschil van 10 Pa
Waarin
Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2.
° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd.
1.5. Afwijkingen bij niet-conformiteit met de EPB-eisen op het vlak van de netto-energiebehoefte voor verwarming
Als in de EPB-aangifte opgegeven is dat niet voldaan is aan de eis betreffende de netto-energiebehoefte voor verwarming, dan wordt de overeenkomstige afwijking op het vlak van de netto-energiebehoefte voor verwarming, uitgedrukt in kWh/jaar, als volgt bepaald :
(Q heat net spec, aangifte- Q heat net spec, eis)Af,gross
waarin :
(Q heat net spec, aangifte- Q heat net spec, eis)Af,gross
waarin :
Q heat net spec, aangifte-
```

### flemish-energy-decree-2009 p-050491e89b7a12b7403fd199 (context by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
de in de EPB-aangifte vermelde waarde van de netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/m2.jaar;
Q heat net spec, eis
de maximaal toegestane waarde van de netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/ m2.jaar;
Af,gross
de in de EPB-aangifte vermelde brutovloeroppervlakte in m2;";
1.6. ...
1.7. Afwijkingen bij niet-conformiteit met de EPB-eisen op het vlak van de eisen voor technische installaties
1.7.1. Ketels op gasvormige en vloeibare brandstof
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale systeemrendement, wordt de overeenkomstige afwijking op het vlak van het systeemrendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηsys,eis - ηsys,aangifte ). Asys,heat,net,aangifte)
waarbij:
1° ηsys,eis: de minimaal vereiste waarde van het systeemrendement, (-);
2° ηsys,aangifte: de waarde van het systeemrendement die in de EPB-aangifte vermeld is, (-);
3° Asys,heat,net,aangifte: de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, in m2. Dit is de som van de vloeroppervlakte, uitgedrukt in m2, van alle ruimtes waarin minstens één warmteafgifte-element of inblaasmond van warme lucht aangesloten is op de verwarmingsinstallatie in kwestie.
1.7.2. Elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht)
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale systeemrendement, wordt de overeenkomstige afwijking op het vlak van het systeemrendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηsys,eis - ηsys,aangifte ). Asys,heat,net,aangifte)
waarbij:
1° ηsys,eis: de minimaal vereiste waarde van het systeemrendement, (-);
2° ηsys,aangifte: de waarde van het systeemrendement die in de EPB-aangifte vermeld is, (-);
```


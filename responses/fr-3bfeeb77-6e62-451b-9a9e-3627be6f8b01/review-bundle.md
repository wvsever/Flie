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
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-019a77dd-79b3-484e-91dd-b17b8a074d06

- inputSha256: `bb83ed1273d478307f3a7ffe47f7691e3c47438ed182660c86109a4cf78012ea`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b711e41ae1517a940d4c4f17 (context), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (cited), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-019a77dd-79b3-484e-91dd-b17b8a074d06","kind":"reference","title":"Delegated EPB requirements for works not requiring a planning permit or notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ae682ffec70ff4ff862bf4ff","versionId":"1312295","versionStart":"2017-03-30","quote":"§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Determine EPB requirements for existing buildings when works, modifications or acts determining energy performance do not require the specified environmental planning permit application or notification.","evidenceIds":["e1"]},"conditions":[{"text":"Existing building; energy-performance-determining work; no specified permit application or notification required.","evidenceIds":["e1"]}],"limitations":["Article 11.1.1 §2. Absence of permit does not by itself establish absence of EPB requirements; verify implementing rules.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0d49028c-48ef-4efb-8499-abd8483ae572

- inputSha256: `82590615f451bf8aa0ac3292b9a3dcd7b6e69c0d0cbf60d5d5022494bd1f342e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (cited), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0d49028c-48ef-4efb-8499-abd8483ae572","kind":"reference","title":"Alternative EPB calculation for innovative building concepts","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e4ac82810b81b45132459c17","versionId":"1312297","versionStart":"2017-03-30","quote":"De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e4ac82810b81b45132459c17","versionId":"1312297","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"Establish energy performance calculation methodology; may allow an alternative calculation for innovative building concepts or technologies and derogations from the declaration submission deadline.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Building uses innovative concepts or technologies for the optional alternative methodology.","evidenceIds":["e1","e2"]}],"limitations":["Article 11.1.5. This is delegated authority, not automatic permission; verify applicable calculation method and article 11.1.8 §1.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93

- inputSha256: `f785af3c3460c64886e3a8da3180910115aeba1fdb03b2d8043863dbe402509c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93","kind":"prohibition","title":"EPB reporter must not solicit energy supply or compliance measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen."}],"actor":{"text":"EPB reporter","evidenceIds":["e1"]},"action":{"text":"Refrain from commercial proposals about energy supply to the building or measures to achieve EPB compliance.","evidenceIds":["e1"]},"conditions":[{"text":"During contact with the declarant.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §1; distinguish independent technical advice from commercial proposals.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1d350e14-222a-4424-91d0-e8bd2d230633

- inputSha256: `e57829dd47a811d43180ced2edda253f497d42f9f15ea6dc9dc6da644696e2dc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-364617f75ab4cddb0d404bbf (context), flemish-energy-decree-2009/p-b4defe7d5b5c1b4072f362bf (cited), flemish-energy-decree-2009/p-344b351dd1802cdfd3e1980d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d350e14-222a-4424-91d0-e8bd2d230633","kind":"reference","title":"Energy fraud inspector access and occupied-building safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd."}],"actor":{"text":"Designated staff and resident","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Access land and buildings for necessary findings; enter occupied buildings only with prior written consent from resident or authorised person or prior written police-judge authorisation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Energy fraud findings under article 13.1.7.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Where resident blocks access despite consent or authorisation, subsidy or other support under decree is stopped or recovered.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"With judicial authorisation, access only between 05:00 and 21:00.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 13.1.7. Verify identity, authority, scope of consent or court order and other legal safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c

- inputSha256: `8f70fb3541b977e1146704f442ffea988ce849646a76fd8fac96992955793283`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-821cde95edd32b050da68657 (context), flemish-energy-decree-2009/p-f0e8b18df85f5b378bf72b36 (cited), flemish-energy-decree-2009/p-cb4a823dbdc8570525ded8d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c","kind":"financial","title":"Energy renovation support programme for new owners","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f0e8b18df85f5b378bf72b36","versionId":"1423146","versionStart":"2021-04-22","quote":"De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f0e8b18df85f5b378bf72b36","versionId":"1423146","versionStart":"2021-04-22","quote":"Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie."}],"actor":{"text":"Flemish Government.","evidenceIds":["e1","e2"]},"action":{"text":"May establish a support programme for energy renovation, potentially as an interest subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New owners of non-energy-efficient homes or dwelling units.","evidenceIds":["e1","e2"]}],"limitations":["Article 8.2.3 §1; enabling provision only, not proof of available support or eligibility.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae

- inputSha256: `f7544841d407202603800a945026175b3cbfc43051ecfa84619907fffdd8b0f2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context), flemish-energy-decree-2009/p-e2a362024e5a3027fd87faa6 (cited), flemish-energy-decree-2009/p-ecb578f928c47ecd5f837215 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae","kind":"reference","title":"EPB reporter multi-unit K-level reporting corrections","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en de « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K- peilvolume, uitgedrukt in W/K, als volgt bepaald :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"0.01(Kvaststelling - Kaangifte)AT, vaststelling *AT,EPB-eenheid / (AT,vaststelling - AT,GD)"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Kvaststelling de bij controle vastgestelde waarde van het K-peil;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT, vaststelling de bij de controle vastgestelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT,EPB-eenheid de warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT,GD de warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij een controle van een EPB-aangifte waarin de invloed van de bouwknopen wordt bepaald aan de hand van een numerieke berekening of de methode van de EPB-aanvaarde bouwknopen, wordt vastgesteld dat de invloed van een of meer bouwknopen foutief werd bepaald of vergeten, dan wordt de invloed per foutieve of ontbrekende bouwknoop voor de berekening van Kvaststelling bepaald aan de hand van de waarden bij ontstentenis voor psie of X) zoals bepaald door de Vlaamse Regering"}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Allocate K-level reporting deviation pro rata by unit heat-loss area excluding common parts; correct declared areas differing by more than 5% and incorrect protected-volume boundary when calculating established K-level; for incorrectly calculated or omitted building junctions under specified methods use Government-defined default values.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Control of EPB declaration; applicable multi-unit K-level volume or building-junction method.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Area correction threshold strictly greater than 5% difference.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Annex part 2 sections 2.1.2 and 2.1.3; complete building-junction formula not asserted.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb

- inputSha256: `cc3a54f9ab1224372834d7ca7b1f8792d11e6c5abd8d605e5147590a472ef14d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27a644f55a03dc047ab48af8 (context), flemish-energy-decree-2009/p-53ef370658e8681c41bc845a (cited), flemish-energy-decree-2009/p-791d3810c9b2ef9d3faff237 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb","kind":"reference","title":"EPB reporter central heating generator efficiency deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2.7.11. Opwekkers voor centrale verwarming"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Calculate deviation in m2 from declared minus observed installation efficiency multiplied by declared gross floor area.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Observed installation efficiency lower than declared.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Annex part 2 section 2.7.11; deviation is not itself monetary penalty.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-4ce4b13b-258d-473d-897c-538d9ee7bb28

- inputSha256: `fb4b1130c0e856fe4e49db43bad75939c08255fdc396175e30a8d123a6dad27e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0646adc542ed9ee05ad71865 (context), flemish-energy-decree-2009/p-a24546719eb4616f617c6803 (cited), flemish-energy-decree-2009/p-2b29d20d97477736145639b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ce4b13b-258d-473d-897c-538d9ee7bb28","kind":"reference","title":"Energy-house cooperation agreements for home renovation lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a24546719eb4616f617c6803","versionId":"1463228","versionStart":"2023-01-23","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced loan channel; conclude cooperation agreement with each energy house; Government may contribute to personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.2.2 §2. Verify implementing agreements and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb

- inputSha256: `dfc020ec14ba5d72f6d3cb8e4a96d957481f093f34e06c4395f52d897e3076c3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4841577d094613b2564379a4 (context), flemish-energy-decree-2009/p-214b4d1298619976687b3c3d (cited), flemish-energy-decree-2009/p-4950db1090c4ccea0d54718a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb","kind":"obligation","title":"EPB supporting-document retention and personal-data controller","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-214b4d1298619976687b3c3d","versionId":"1443348","versionStart":"2022-03-21","quote":"In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard."}],"actor":{"text":"VEKA and EPB reporter within delegated submission rules","evidenceIds":["e1"]},"action":{"text":"Keep article 11.1.13 documents and specified individual supporting documents in energy performance database; Government determines supporting documents submitted by reporter; VEKA is responsible for personal-data processing.","evidenceIds":["e1"]},"timing":[{"text":"Supporting documents retained for ten years.","evidenceIds":["e1"]}],"limitations":["Article 11.1.14 §2. Database retention is not automatically a contractor retention requirement; verify article 11.1.13 and implementing rules.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7eaa04e3-ff32-4232-9946-605172e05bd7

- inputSha256: `2bf945f84239b05b738516d82f9f95729e2c2321528d9958d3741c5361b7a1e5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27a644f55a03dc047ab48af8 (context), flemish-energy-decree-2009/p-53ef370658e8681c41bc845a (cited), flemish-energy-decree-2009/p-791d3810c9b2ef9d3faff237 (cited), flemish-energy-decree-2009/p-967fd5c5400304fc6fc6e85a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7eaa04e3-ff32-4232-9946-605172e05bd7","kind":"reference","title":"EPB reporter technical-installation floor-area deviations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Af,gross,aangifte - Af,gross,vaststelling"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Asys,heat,net,vaststelling - Asys,heat,net,aangifte"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"Asys,cool,net,vaststelling - Asyss,cool,net,aangifte"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"3° in geval van energieprestatie van ventilatiesystemen:"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"Asys,vent,net,vaststelling - Asys,vent,net,aangifte"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"4° in geval van verlichting:"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"Alight,net,vaststelling - Alight,net,aangifte"},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;"},{"id":"e22","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]},"action":{"text":"Determine deviation for specified direct electric heating and water heating gross floor area as declared minus observed area where observed gross area more than 5% smaller; for specified heating, cooling, ventilation and lighting net areas where observed area more than 5% greater, calculate observed minus declared served area according to system category.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]},"conditions":[{"text":"Applicable technical-installation requirements and stated direction of area discrepancy.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]}],"quantities":[{"text":"Strictly greater than 5% discrepancy in relevant direction.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]}],"limitations":["Annex part 2 section 2.8; use original area definitions and verify typographic variable spellings in authentic version.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c

- inputSha256: `526aaf601f428133e1efd046d257af6f309858748853f17c66000b4f78a1b040`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ec2e7e92ddaafb741e8fe41c (context), flemish-energy-decree-2009/p-d084547c0ac56381162fe3ad (cited), flemish-energy-decree-2009/p-fe6395be419e2e5ca84d71dd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c","kind":"reference","title":"EPB reporter ventilation supply measurement at control","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet voor die ruimte, in m3/h;"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vtoevoer, vastgesteld het bij controle vastgestelde totale toevoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgesteld, in m3/h."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnenbrengen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor de opening."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"° Indien in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet enkel de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Determine observed supply flow by summing eligible supply provisions, only outdoor-air provisions if required; set noncompliant adjustable supply opening flow to zero and exclude adjustable transfer opening flow; apply specified residential room selection and exceptions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"quantities":[{"text":"Door gap flow 3,600 times observed gap area in m2 at 2 Pa or 8,000 times area at 10 Pa, in m3/h.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Annex part 2 supply-flow measurement rules; not the complete fine formula.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6

- inputSha256: `34e3257a3c6a0a7f755d61fbcccc0c77b1fd00811f5a4d8ef6a36d02ccfb95e6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6fd57c7c437469d5a7faecf5 (context), flemish-energy-decree-2009/p-f2a7d9c97fd201e67b1907c0 (cited), flemish-energy-decree-2009/p-31920b88fcf382af3ecb1f48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6","kind":"obligation","title":"EPB reporter qualifying diploma requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"1° architect;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"2° burgerlijk ingenieur-architect;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"3° burgerlijk ingenieur;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"4° industrieel ingenieur;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"5° technisch ingenieur;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"6° bio-ingenieur;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"8° architect-assistent;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"9° bachelor in de Bouw(kunde);"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"11° bachelor in de (Toegepaste) Architectuur;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"12° interieurarchitect;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"13° master in de Architectuur;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"14° master in de Ingenieurswetenschappen;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"16° master in de Industriële Wetenschappen;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"17° master in de Bio-ingenieurswetenschappen."},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties."}],"actor":{"text":"Natural person acting as EPB reporter, or manager, director or employee of legal person acting as reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"action":{"text":"Hold one of the listed diplomas or an equivalent diploma, without prejudice to delegated training, professional knowledge and experience conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"conditions":[{"text":"Acting as EPB reporter.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"exceptions":[{"text":"Government may extend list with recognised professional qualifications under referenced qualifications decree.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"limitations":["Article 10.1.3 §1. The source's numbered point 7 is omitted; verify exact diploma equivalence, recognised qualifications, registration and other recognition requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b665b45a-a5e1-4db4-b725-83cc051b99d1

- inputSha256: `db2862f72b83251de594c90b259708a58f9b4f9a310efabc901b30ba5a59bea0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7d14118ddba6c764bb3b670c (context), flemish-energy-decree-2009/p-91cbd65472e6cb22cbe7bbc8 (cited), flemish-energy-decree-2009/p-c2539e5a19a4f300d06a0927 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b665b45a-a5e1-4db4-b725-83cc051b99d1","kind":"reference","title":"Delegated qualifications and independence of energy experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"1° diploma's en opleiding;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"2° beroepskennis en -ervaring;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May set candidate energy-expert conditions covering diplomas, training, professional knowledge and experience, and independence from clients and commercial interests.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Article 10.1.1. Verify actual recognition and independence requirements in implementing measures.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1

- inputSha256: `b24d70e490768f61c6125c3a348ebcfa2b24a42221eb1aa4639f1869bbbd31af`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ec2e7e92ddaafb741e8fe41c (context), flemish-energy-decree-2009/p-d084547c0ac56381162fe3ad (cited), flemish-energy-decree-2009/p-fe6395be419e2e5ca84d71dd (cited), flemish-energy-decree-2009/p-b4a8bb3e5ae5dfc767266746 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1","kind":"reference","title":"EPB reporter exhaust flow overstatement deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"2.4.3 Afvoervoorzieningen"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle vastgesteld wordt dat het totale afvoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vafvoer, aangifte - Vafvoer, vastgesteld"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet voor die ruimte, in m3/h;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vafvoer, vastgesteld het bij controle vastgestelde totale afvoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Voor het debiet van een regelbare afvoeropening en bijbehorende afvoerkanaal geldt:"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"• Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijkgesteld aan nul."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"• Zoniet dient het minimum genomen te worden van volgende debieten:"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"- enerzijds het vastgestelde nominale debiet van de regelbare afvoeropening"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"- anderzijds het vastgestelde debiet van het bijbehorende afvoerkanaal, berekend als"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"3600 . Aafvoerkanaal, vastgesteld"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"Aafvoerkanaal, vastgesteld de bij controle vastgestelde sectie van het afvoerkanaal, in m2."},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2."},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},"action":{"text":"Where declared exhaust exceeds observed exhaust, determine deviation as declared minus observed exhaust; sum eligible exhaust provisions, count only direct-outside exhaust if required, set noncompliant adjustable openings to zero, otherwise use minimum of observed nominal and associated duct flow; apply specified room-selection exceptions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},"quantities":[{"text":"Duct flow equals 3,600 times observed duct area in m2; door gap coefficients 3,600 at 2 Pa and 8,000 at 10 Pa.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"limitations":["Annex part 2 section 2.4.3; source has inconsistent supply/exhaust wording in blocks 96 and 101, so verify authentic text before implementing.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-bee6e3bc-d45d-48e8-a497-8e0cb0a5cb66

- inputSha256: `c721e117438a0d31aa176f999082f7881566548b0ac5183fdfa016ccb486eb17`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (context), flemish-energy-decree-2009/p-7e65f209c2a3d0345de9a3cd (cited), flemish-energy-decree-2009/p-67a10ba374d41ff87d93d8c3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bee6e3bc-d45d-48e8-a497-8e0cb0a5cb66","kind":"obligation","title":"Energy renovation support linked to energy savings and qualification","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7e65f209c2a3d0345de9a3cd","versionId":"1409341","versionStart":"2020-12-05","quote":"De Vlaamse Regering, de diensten van de Vlaamse overheid, en de lokale besturen koppelen hun financiële steunmaatregelen voor verbeteringen van de energie-efficiëntie in het kader van de renovatie van gebouwen aan de beoogde of verwezenlijkte energiebesparing zoals bepaald op basis van een of meer van de volgende criteria:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7e65f209c2a3d0345de9a3cd","versionId":"1409341","versionStart":"2020-12-05","quote":"1° de energieprestatie van de apparatuur die of het materiaal dat voor de renovatie wordt gebruikt, waarbij de apparatuur of het materiaal dat voor de renovatie is gebruikt, dient te worden geïnstalleerd door een installateur met het desbetreffende niveau van certificering of kwalificatie;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7e65f209c2a3d0345de9a3cd","versionId":"1409341","versionStart":"2020-12-05","quote":"2° standaardwaarden voor de berekening van energiebesparingen in gebouwen;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7e65f209c2a3d0345de9a3cd","versionId":"1409341","versionStart":"2020-12-05","quote":"3° de verwezenlijkte verbetering ten gevolge van de renovatie, door de vóór en na de renovatie afgegeven energieprestatiecertificaten met elkaar te vergelijken;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7e65f209c2a3d0345de9a3cd","versionId":"1409341","versionStart":"2020-12-05","quote":"4° de resultaten van een energieaudit;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7e65f209c2a3d0345de9a3cd","versionId":"1409341","versionStart":"2020-12-05","quote":"5° de resultaten van een andere relevante, transparante en proportionele methode die de verbetering in energieprestatie aantoont."}],"actor":{"text":"Flemish Government, Flemish public services and local authorities","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Link financial support for building energy-efficiency renovations to intended or achieved energy savings using one or more listed criteria: equipment/material energy performance, standard savings values, before/after EPC comparison, audit results or another relevant transparent proportionate method.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Financial support for energy-efficiency improvements in building renovation.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 8.1.2. Where the first criterion is used, equipment or material must be installed by an installer with the corresponding certification or qualification level. Do not infer universal installer certification or a current grant entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (context by lk-019a77dd-79b3-484e-91dd-b17b8a074d06)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (cited by lk-019a77dd-79b3-484e-91dd-b17b8a074d06, lk-0d49028c-48ef-4efb-8499-abd8483ae572)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (cited by lk-019a77dd-79b3-484e-91dd-b17b8a074d06, lk-0d49028c-48ef-4efb-8499-abd8483ae572, lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-0d49028c-48ef-4efb-8499-abd8483ae572, lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-364617f75ab4cddb0d404bbf (context by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
De Vlaamse Regering kan verplichtingen opleggen aan de overheidsdiensten en instellingen, die aan een groot aantal personen overheidsdiensten verstrekken en die derhalve vaak door het grote publiek bezocht worden, om het VEKA accurate, volledige en consistente mededeling te doen betreffende de uitvoering van de verplichtingen, vermeld in artikel 11.2.1, § 2. De Vlaamse Regering bepaalt de rapporteringstermijn en -wijze van de te verstrekken gegevens.
```

### flemish-energy-decree-2009 p-b4defe7d5b5c1b4072f362bf (cited by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten.
Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA.
Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd.
```

### flemish-energy-decree-2009 p-344b351dd1802cdfd3e1980d (context by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
§ 1. Bij niet-naleving van een actieverplichting, vastgelegd in artikel 7.6.1, kan het VEKA aan de brandstofleverancier een administratieve geldboete opleggen die niet lager mag zijn dan 1000 euro en niet hoger dan 1 % van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context by lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (cited by lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
```

### flemish-energy-decree-2009 p-cb4a823dbdc8570525ded8d1 (context by lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waartegen de rentesubsidie wordt toegekend. Tussen de Vlaamse Regering en de kredietgevers wordt een samenwerkingsprotocol gesloten.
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

### flemish-energy-decree-2009 p-27a644f55a03dc047ab48af8 (context by lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb, lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
3° Ainst,vent,net,vaststelling: de bij controle vastgestelde waarde van de netto vloeroppervlakte die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de betreffende ventilatie-installatie;
2° Als bij controle de vastgestelde waarde van de systeemfactor voor centrale ventilatiesystemen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, als volgt bepaald:
(f sys,vent,aangifte - fsys,vent,vaststelling) . Asys,vent,net,vaststelling)
waarbij:
1° f sys,vent,aangifte: de waarde van de systeemfactor van het centrale ventilatiesysteem die in de EPB-aangifte vermeld is, (-);
2° fsys,vent,vaststelling: de waarde van de systeemfactor van het centrale ventilatiesysteem die bij controle vastgesteld is, (-);
3° Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de ventilatie-installatie in kwestie.
2.7.8. Verlichting
Als bij controle voor een ruimte de vastgestelde waarde van het equivalente specifiek geïnstalleerd vermogen voor verlichting groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen voor die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
wequiv,rm r,vaststelling - wequiv,rm r,aangifte) . Alight,net,vaststelling
waarbij:
1° wequiv,rm r,vaststelling: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die bij controle vastgesteld is, uitgedrukt in W;
2° wequiv,rm r,aangifte: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
3° Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin de waarde van het equivalente specifiek geïnstalleerd vermogen die in de EPB-aangifte vermeld is, afwijkt ten opzichte van de waarde van het equivalente specifiek geïnstalleerd vermogen die bij controle vastgesteld is.
2.7.9. Energieverbruiksmeters
Als bij controle blijkt dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters (er is geen meter geplaatst of de meter voldoet niet aan de minimaal vereiste karakteristieken) in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan Ainst,heat,net,vaststelling, zoals bepaald in 2.7.1, in geval van warmteproductie en gelijk aan Ainst,cool,net,vaststelling, zoals bepaald in 2.7.6, in geval van koeling.
2.7.10. Systemen van externe warmtelevering en alle andere opwekkers
Als bij controle de vastgestelde waarde van de systeemfactor voor een systeem van externe warmtelevering en andere opwekkers kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,aangifte - fsys,vaststelling . Asys,net,vaststelling)
waarbij:
```

### flemish-energy-decree-2009 p-53ef370658e8681c41bc845a (cited by lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb, lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
1° fsys,aangifte: de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
2° fsys,vaststelling: de waarde van de systeemfactor die bij controle vastgesteld is, (-);
3° Asys,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de verwarmingsinstallatie in kwestie.
2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden
Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
Af,gross,aangifte - Af,gross,vaststelling
waarbij:
1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;
2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:
Asys,heat,net,vaststelling - Asys,heat,net,aangifte
waarbij:
a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
```

### flemish-energy-decree-2009 p-791d3810c9b2ef9d3faff237 (cited by lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb, lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:
Asys,cool,net,vaststelling - Asyss,cool,net,aangifte
waarbij:
a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen:
Asys,vent,net,vaststelling - Asys,vent,net,aangifte
waarbij:
a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting:
Alight,net,vaststelling - Alight,net,aangifte
waarbij:
a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;
b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
:
2.9. Afwijkingen bij de bepaling van de lengte van circulatieleidingen en combilussen
Als bij controle de vastgestelde waarde van de lengte van een circulatieleiding of combilus meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in meter, op de volgende wijze bepaald:
waarbij:
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (context by lk-4ce4b13b-258d-473d-897c-538d9ee7bb28)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (cited by lk-4ce4b13b-258d-473d-897c-538d9ee7bb28)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-2b29d20d97477736145639b0 (context by lk-4ce4b13b-258d-473d-897c-538d9ee7bb28)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context by lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

### flemish-energy-decree-2009 p-214b4d1298619976687b3c3d (cited by lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb)

```text
§ 2. De Vlaamse Regering bepaalt welke gegevens uit de melding, de aanvraag voor de omgevingsvergunning voor stedenbouwkundige handelingen en de omgevingsvergunning voor stedenbouwkundige handelingen door de overheid die de omgevingsvergunning voor stedenbouwkundige handelingen heeft verleend, elektronisch worden bijgehouden. Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden. Deze gegevens worden opgenomen in de energieprestatiedatabank. De Vlaamse Regering legt vast in welke vorm die gegevens uitgewisseld worden.
Wanneer de gemeente strengere eisen vastlegt, als bedoeld in artikel 11.1.1, § 1/1, dan vermeld zij op de lijst, vermeld in het eerste lid, tevens voor welke stedenbouwkundige vergunningen deze strengere eisen van toepassing zijn.
Elke aangifteplichtige of verslaggever, woonachtig of met zetel in België, wordt in de energieprestatiedatabank uniek geïdentificeerd aan de hand van het ondernemingnummer, het rijksregisternummer of het vreemdelingennummer. De Vlaamse Regering kan voor aangifteplichtigen of verslaggevers die niet woonachtig zijn of een zetel hebben in België een alternatieve identificatiemethode vastleggen. De Vlaamse Regering bepaalt de manier waarop deze gegevens in de energieprestatiedatabank worden opgenomen.
In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard.
De gegevens in de energieprestatiedatabank, met uitzondering van de individuele stavingstukken zoals bepaald door de Vlaamse Regering, zijn alleen toegankelijk voor de diensten van de Vlaamse overheid en de betrokken vergunningverlenende overheid. De verslaggever en de aangifteplichtige hebben alleen toegang tot de gegevens van hun eigen dossiers. De Vlaamse Regering bepaalt tot welke delen van de EPB-aangifte de eigenaar van het gebouw, die geen aangifteplichtige is, toegang heeft. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiedatabank. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het vijfde lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiedatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiedatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context by lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb)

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

### flemish-energy-decree-2009 p-967fd5c5400304fc6fc6e85a (context by lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
lcirc,vaststelling - lcirc,aangifte
1° lcirc,vaststelling: de lengte die bij controle vastgesteld is, uitgedrukt in meter, van de circulatieleiding of combilus;
2° lcirc,aangifte: de waarde van de lengte die in de EPB-aangifte vermeld is, uitgedrukt in meter, van de circulatieleiding of combilus.
:
2.10. Afwijking bij de rapportering van de geldende eisen voor technische installaties
Als bij controle blijkt dat een eis voor technische installaties van toepassing is in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking, uitgedrukt in m2, per geldende eis die niet gerapporteerd is, gelijk aan:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties: Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties: Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen: Asys,vent,net,vaststelling de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting: Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimtes waarvoor de eis voor technische installaties voor verlichting van toepassing is;
5° in geval van directe elektrische verwarming en elektrische doorstroomtoestellen en boilers: Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
:
2.11. Afwijking bij de rapportering van circulatieleidingen en combilussen
Als bij controle blijkt dat een circulatieleiding of combilus geplaatst is in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan de lengte in meter van de circulatieleiding of combilus die bij controle vastgesteld is.
2.12. Afwijking door niet correct te rapporteren op het vlak van het S-peil
Als bij controle de vastgestelde waarde van het S-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Svaststelling - Saangifte)Abol, vaststelling
waarin:
Svaststelling de bij controle vastgestelde waarde van het S-peil, in kWh/m²;
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
```

### flemish-energy-decree-2009 p-ec2e7e92ddaafb741e8fe41c (context by lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c, lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
(Ioververhitting, vaststelling - Ioververhitting, aangifte)Vvaststelling
Waarin:
Ioververhitting, vaststelling de bij controle vastgestelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting, aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
2.4 Afwijking door niet correct te rapporteren op het vlak van ventilatie
2.4.1 Bepaling van de eisen
Als bij controle vastgesteld wordt dat voor een ruimte het geëiste minimale debiet in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking voor die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Veis, min, vastgesteld - Veis, min, aangifte
Waarin:
Veis, min, vastgesteld het opgelegde minimale nominale debiet voor die ruimte, zoals die op basis van de EPB-eis is bepaald bij controle, in m3/h;
Veis, min, aangifte het opgelegde minimale nominale debiet voor die ruimte, zoals opgegeven in de EPB-aangifte, in m3/h.
Als bij controle vastgesteld wordt dat voor een afvoerkanaal de geëiste minimale sectie in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking, uitgedrukt in m3/h, als volgt bepaald:
3600 (Aeis, min, vastgesteld - Aeis, min, aangifte)
Waarin:
Aeis, min, vastgesteld de opgelegde minimale sectie van het afvoerkanaal, zoals die op basis van de EPB-eis is vastgesteld bij controle, in m3/h;
Aeis, min, aangifte de opgelegde minimale sectie van het afvoerkanaal, zoals opgegeven in de EPB-aangifte, in m3/h
2.4.2 Toevoervoorzieningen
Als bij controle vastgesteld wordt dat het totale toevoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, dan wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, aangifte - Vtoevoer, vastgesteld
```

### flemish-energy-decree-2009 p-d084547c0ac56381162fe3ad (cited by lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c, lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
Waarin:
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet voor die ruimte, in m3/h;
Vtoevoer, vastgesteld het bij controle vastgestelde totale toevoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgesteld, in m3/h.
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte.
° Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnenbrengen.
° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor de opening.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° Indien in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet enkel de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd.
2.4.3 Afvoervoorzieningen
Als bij controle vastgesteld wordt dat het totale afvoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vafvoer, aangifte - Vafvoer, vastgesteld
Hierin zijn:
Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet voor die ruimte, in m3/h;
Vafvoer, vastgesteld het bij controle vastgestelde totale afvoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h.
```

### flemish-energy-decree-2009 p-fe6395be419e2e5ca84d71dd (cited by lk-a268f6a4-6dd8-40e6-a327-b5ced2e4a95c, lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte.
° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen.
° Voor het debiet van een regelbare afvoeropening en bijbehorende afvoerkanaal geldt:
• Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijkgesteld aan nul.
• Zoniet dient het minimum genomen te worden van volgende debieten:
- enerzijds het vastgestelde nominale debiet van de regelbare afvoeropening
- anderzijds het vastgestelde debiet van het bijbehorende afvoerkanaal, berekend als
3600 . Aafvoerkanaal, vastgesteld
Met
Aafvoerkanaal, vastgesteld de bij controle vastgestelde sectie van het afvoerkanaal, in m2.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin:
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd.
2.5. Afwijkingen bij het bepalen van de brutovloeroppervlakte
Als bij controle de vastgestelde waarde van de brutovloeroppervlakte meer dan 5 procent kleiner blijkt te zijn dan in de EPB-aangifte vermeld is, dan wordt de afwijking, uitgedrukt in m2, als volgt bepaald :
```

### flemish-energy-decree-2009 p-6fd57c7c437469d5a7faecf5 (context by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
Een groenestroomcertificaat of warmtekracht-certificaat dat ingediend wordt in het kader van de certificatenverplichting, in de zin van artikel 7.1.5, § 1, in de periode van 1 mei van het jaar n tot en met 30 april van het jaar n+1, wordt geacht te zijn ingediend in het kader van de certificatenverplichting van het jaar n.
```

### flemish-energy-decree-2009 p-f2a7d9c97fd201e67b1907c0 (cited by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring.
Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:
1° architect;
2° burgerlijk ingenieur-architect;
3° burgerlijk ingenieur;
4° industrieel ingenieur;
5° technisch ingenieur;
6° bio-ingenieur;
7° ...;
8° architect-assistent;
9° bachelor in de Bouw(kunde);
10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;
11° bachelor in de (Toegepaste) Architectuur;
12° interieurarchitect;
13° master in de Architectuur;
14° master in de Ingenieurswetenschappen;
15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;
16° master in de Industriële Wetenschappen;
17° master in de Bio-ingenieurswetenschappen.
Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties.
```

### flemish-energy-decree-2009 p-31920b88fcf382af3ecb1f48 (context by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
Onverminderd artikel 11.1.6/1, § 1, tweede en derde lid, kan de Vlaamse Regering bijkomende voorwaarden vastleggen betreffende de onafhankelijke wijze van handelen van de verslaggever ten aanzien van opdrachtgevers en commerciële belangen.
De Vlaamse Regering kan categorieën van verslaggevers bepalen.
De Vlaamse Regering legt de procedure voor de erkenning van de verslaggevers vast.
```

### flemish-energy-decree-2009 p-7d14118ddba6c764bb3b670c (context by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
De tegemoetkomingen die op basis van de steunprogramma's in deze titel kunnen worden toegekend ter bevordering van het rationeel energiegebruik, het rationeel energiebeheer, het gebruik van hernieuwbare energiebronnen, worden toegekend binnen de perken van de beschikbare kredieten van het Energiefonds of de algemene uitgavenbegroting.
```

### flemish-energy-decree-2009 p-91cbd65472e6cb22cbe7bbc8 (cited by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :
1° diploma's en opleiding;
2° beroepskennis en -ervaring;
3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen.
```

### flemish-energy-decree-2009 p-c2539e5a19a4f300d06a0927 (context by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
...
```

### flemish-energy-decree-2009 p-b4a8bb3e5ae5dfc767266746 (context by lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
Abruto aangifte - Abruto vaststelling
waarin :
Abruto aangifte - Abruto vaststelling
waarin :
Abruto aangifte de in de EPB-aangifte vermelde waarde van de bruto-oppervlakte, in m2.
Abruto vastselling de bij controle vastgestelde bruto-oppervlakte, in m2. ».
2.6. Afwijkingen op het vlak van de netto-energiebehoefte voor verwarming
Als bij controle wordt vastgesteld dat de netto-energiebehoefte in de EPB-aangifte groter is dan in werkelijkheid, dan wordt de overeenkomstige afwijking op het vlak van de netto-energiebehoefte voor verwarming, uitgedrukt in kWh/jaar, als volgt bepaald :
(Q heat net spec, vastgesteld - Qheat net spec, aangifte) Af,gross vastgesteld
waarin :
Qheat net spec, aangifte-de in de EPB-aangifte vermelde waarde van de netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/m2.jaar;
Q heat net spec, vastgesteld de bij controle vastgestelde netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/ m2.jaar;
Af,gross vastgesteld de bij controle vastgestelde brutovloeroppervlakte in m2.
2.7. Afwijkingen van niet-conformiteit met de EPB-eisen op het vlak van de eisen voor technische installaties
2.7.1. Ketels op gasvormige en vloeibare brandstof
Als bij controle de vastgestelde waarde van het systeemrendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het systeemrendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηsys,aangifte - ηsys,vaststelling) Asys,heat,net,vaststelling
waarbij:
1° ηsys,aangifte: de waarde van het systeemrendement die in de EPB-aangifte vermeld is, (-);
2° ηsys,vaststelling: de waarde van het systeemrendement die bij controle vastgesteld is, (-);
```

### flemish-energy-decree-2009 p-cea414bdd86ab9f6363d5af7 (context by lk-bee6e3bc-d45d-48e8-a497-8e0cb0a5cb66)

```text
§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten.
De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
De Vlaamse Regering bepaalt nadere regels voor de transparante en accurate berekening van het individuele verbruik en voor de verdeling van de kosten van het thermische of warmwaterverbruik voor:
1° warm water voor huishoudelijk gebruik;
2° warmte uit de installatie van het gebouw voor de verwarming van de gemeenschappelijke ruimten, wanneer trappenhuizen en gangen voorzien zijn van radiatoren;
3° de verwarming of koeling van appartementen.
```

### flemish-energy-decree-2009 p-7e65f209c2a3d0345de9a3cd (cited by lk-bee6e3bc-d45d-48e8-a497-8e0cb0a5cb66)

```text
De Vlaamse Regering, de diensten van de Vlaamse overheid, en de lokale besturen koppelen hun financiële steunmaatregelen voor verbeteringen van de energie-efficiëntie in het kader van de renovatie van gebouwen aan de beoogde of verwezenlijkte energiebesparing zoals bepaald op basis van een of meer van de volgende criteria:
1° de energieprestatie van de apparatuur die of het materiaal dat voor de renovatie wordt gebruikt, waarbij de apparatuur of het materiaal dat voor de renovatie is gebruikt, dient te worden geïnstalleerd door een installateur met het desbetreffende niveau van certificering of kwalificatie;
2° standaardwaarden voor de berekening van energiebesparingen in gebouwen;
3° de verwezenlijkte verbetering ten gevolge van de renovatie, door de vóór en na de renovatie afgegeven energieprestatiecertificaten met elkaar te vergelijken;
4° de resultaten van een energieaudit;
5° de resultaten van een andere relevante, transparante en proportionele methode die de verbetering in energieprestatie aantoont.
```

### flemish-energy-decree-2009 p-67a10ba374d41ff87d93d8c3 (context by lk-bee6e3bc-d45d-48e8-a497-8e0cb0a5cb66)

```text
De Vlaamse Regering evalueert minstens om de vijf jaar de EPB-eisen, rekening houdende met het kostenoptimale niveau van het peil van primair energieverbruik, de berekeningsmethodiek en de te volgen procedures en de administratieve lasten van de regelgeving en past die in voorkomend geval aan.
```


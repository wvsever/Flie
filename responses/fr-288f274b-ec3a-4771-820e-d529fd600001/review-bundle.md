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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 7fd49b180bba7b7beddfaad5361583064383b295"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 7fd49b180bba7b7beddfaad5361583064383b295"
 }
]
```

## lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080

- inputSha256: `0b963d92dd2bd1a57b9255406472651eb1e73acddbceeb9943ea8f2d1550bd9b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6c664e4d6bd3869ccb6516d1 (context), flemish-vlarebo-2007/p-6f5f2f80d05cd0e2005b106f (cited), flemish-vlarebo-2007/p-3f20b21dea9a08b99e90694a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080","kind":"obligation","title":"VLAREBO: annual subsidy application supporting material","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Base annual subsidy application on two most recent remediation programmes, current and next-year contribution forecasts, and previous financial year report attested by a company auditor.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Unreviewed research from archived Codex version 1106195. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-d178f918-fccf-41f8-b810-e4eb10b6af38

- inputSha256: `c66961aa4c59daf6585849b312cb4c200ce7186d28b83c52201c12c843dfe89c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-8fb52cadf9f17ec4a723efb9 (context), flemish-vlarebo-2007/p-81d62e577ed243d5f0959153 (cited), flemish-vlarebo-2007/p-a65c9fa6445f9a26a5102a5f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d178f918-fccf-41f8-b810-e4eb10b6af38","kind":"financial","title":"VLAREBO: subsidy maximum","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2"]},"action":{"text":"The article 98 subsidy is capped at the sum of contributions received under agreements implementing article 97, subject to the second paragraph.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1335854. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-e6d5c068-3106-4719-9568-c5644b2c97ae

- inputSha256: `7edbd7fa0355bc893c14ad454f2e9d12aa2514bb325bcd1430734c7ed7977235`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (cited), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6d5c068-3106-4719-9568-c5644b2c97ae","kind":"deadline","title":"VLAREBO: annual remediation subsidy application","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren."}],"actor":{"text":"Recognised soil remediation organisation seeking annual subsidy","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit annual subsidy application under article 135 second paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Subject to budget credits and programme decision.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"By 31 March of the subsidy year; minister acknowledges and states admissibility/completeness within 30 days; Flemish Government decides by 30 November.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1520656. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c

- inputSha256: `b458db2fdcfa23f3d3d8bd7fef2df33149f7ac2629191a7aad44ce0bf89e226d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ad2be6bda46edb4cf14b8688 (context), flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (cited), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c","kind":"obligation","title":"VLAREBO: remediation organisation subsidy programme procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."}],"actor":{"text":"Recognised remediation organisation seeking article 98 subsidy","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit programme proposal by registered letter against receipt to Flemish Government via minister; following approval, file annual subsidy application by registered letter against receipt.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Programme at least every five years; subsidy application annually after approval.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research proposition rejected by Fable, from archived Codex version 1520655. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The quoted version is replaced by a later version; see successor lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-6c664e4d6bd3869ccb6516d1 (context by lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
Alle documenten die met de toepassing van dit artikel verstuurd worden, worden verstuurd bij aangetekende brief tegen ontvangstbewijs.
```

### flemish-vlarebo-2007 p-6f5f2f80d05cd0e2005b106f (cited by lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;
2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar.
```

### flemish-vlarebo-2007 p-3f20b21dea9a08b99e90694a (context by lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-8fb52cadf9f17ec4a723efb9 (context by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
§ 6. Bij opheffing van de erkenning heeft de bodemsaneringsorganisatie alleen de mogelijkheid om opnieuw erkend te worden na het doorlopen van een nieuwe procedure tot erkenning als vermeld in artikelen 126 tot en met 128.
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (cited by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (context by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

### flemish-vlarebo-2007 p-d3cd5f72d03d7763127461e4 (cited by lk-e6d5c068-3106-4719-9568-c5644b2c97ae, lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (cited by lk-e6d5c068-3106-4719-9568-c5644b2c97ae, lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (context by lk-e6d5c068-3106-4719-9568-c5644b2c97ae)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-ad2be6bda46edb4cf14b8688 (context by lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een bodemsaneringsorganisatie kan erkend worden door de Vlaamse Regering als ze voldoet aan de voorwaarden van het Bodemdecreet, en aan de volgende aanvullende erkenningsvoorwaarden :
1° een bodemsaneringsorganisatie is opgericht als vereniging zonder winstgevend doel overeenkomstig het Wetboek van vennootschappen en verenigingen;
2° een bodemsaneringsorganisatie heeft als statutair doel de uitvoering van de opdrachten, vermeld in artikelen 96 en 97 van het Bodemdecreet;
3° de bestuurders van de bodemsaneringsorganisatie en de personen die de bodemsaneringsorganisatie kunnen verbinden, hebben hun burgerlijke en politieke rechten.
```


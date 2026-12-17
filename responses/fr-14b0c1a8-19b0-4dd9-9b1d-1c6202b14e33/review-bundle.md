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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b

- inputSha256: `3516b416ebcec4eecfec68c555052a6e6a6155112b59f17352b85ebed6b161a5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (cited), flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-environment-technical-amending-decree-2026-10-16/p-1612002cee4a8046ecec32ac (context), flemish-environment-technical-amending-decree-2026-10-16/p-d4f8dde7c5de25cdcafcbd45 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b","kind":"obligation","title":"VLAREBO: remediation organisation subsidy programme procedure, digital submission (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."},{"id":"e7","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"1� in het eerste lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister,\" vervangen door de woorden \"minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma op digitale wijze bezorgen aan de minister\"."},{"id":"e8","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"2� in het tweede lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidi�ring indienen bij de Vlaamse Regering, per adres van de minister,\" vervangen door de zinsnede \"op digitale wijze een aanvraag tot subsidi�ring indienen bij de minister,\"."}],"actor":{"text":"Recognised remediation organisation seeking article 98 subsidy","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit the subsidy programme proposal digitally to the minister; after approval by the Flemish Government, file the annual subsidy application digitally with the minister.","evidenceIds":["e1","e2","e3","e4","e7","e8"]},"timing":[{"text":"Programme at least every five years; subsidy application annually after approval.","evidenceIds":["e1","e2","e3"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e5","e6"]}],"limitations":["Successor of lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c for publisher version 1553779 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: the registered letter against receipt addressed to the Flemish Government is replaced by digital submission to the minister; the start-subsidy paragraph is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 23 of the decree of 16 October 2026 replaces the registered letter to the Flemish Government with digital submission to the minister in both paragraphs. The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."]}
```

## lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64

- inputSha256: `c502f6a2c79129ed0f4545f3e7e9b062213d6a68b5da2f7d21dbe3d185e24df9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-vlarebo-2007/p-529dfc6fc5716972f44ea88e (cited), flemish-vlarebo-2007/p-75af1c5c13def7fb2fd219d2 (context), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-77372ba574e2e1a8ece0ed56 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-eb13d06d54ecad11874b3ad8 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64","kind":"deadline","title":"VLAREBO: subsidy payment timing and deferral until reserves fall below the maximum (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-77372ba574e2e1a8ece0ed56","quote":"Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Subsidy-paying authority","evidenceIds":["e1"]},"action":{"text":"Transfer the subsidy to the remediation organisation account.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"The Flemish Government may decide to pay only by 31 December of the year in which the organisation shows that its cumulated reserves are below the maximum set for that subsidy year in the art. 137 decision; the organisation proves this with the art. 129, 6° documents or equivalent documents attested by a company auditor.","evidenceIds":["e2","e3"]}],"timing":[{"text":"By 31 December of the year to which the subsidy relates.","evidenceIds":["e1"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e5","e6"]}],"limitations":["Successor of lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c for publisher version 1553781 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: two paragraphs are added that let the Flemish Government defer payment until 31 December of the year in which the organisation shows its cumulated reserves are below the maximum set under art. 137, third paragraph. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 25 of the decree of 16 October 2026 adds the second and third paragraphs (deferred payment and its proof). The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-e41b3aeca2665c86f0063618 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1612002cee4a8046ecec32ac (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
Art. 22. In artikel 62 van het VLAREBO-besluit van 14 december 2007, gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 10 februari 2017, wordt de zinsnede "de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'" vervangen door de zinsnede "kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d4f8dde7c5de25cdcafcbd45 (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:
1� in het eerste lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister," vervangen door de woorden "minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma op digitale wijze bezorgen aan de minister".
2� in het tweede lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidi�ring indienen bij de Vlaamse Regering, per adres van de minister," vervangen door de zinsnede "op digitale wijze een aanvraag tot subsidi�ring indienen bij de minister,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-6a67a54a2c473fb32af34b37 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 24. In artikel 137 van hetzelfde besluit wordt het vierde lid opgeheven.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopi�ren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Externe link
Raad van State
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright � 2024 Belgische Federale Overheidsdiensten
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 83. � 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2� Stelt de bestemming van de begrotingskredieten voor;
3� Ontwerpt en co�rdineert het beleid van de Gemeenschap of het Gewest.
� 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomit�, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
� 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2� De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, � 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-vlarebo-2007 p-529dfc6fc5716972f44ea88e (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.
```

### flemish-vlarebo-2007 p-75af1c5c13def7fb2fd219d2 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, §1, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-77372ba574e2e1a8ece0ed56 (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:
"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6�, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-eb13d06d54ecad11874b3ad8 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 26. In artikel 155, tweede lid, van hetzelfde besluit wordt de zinsnede "artikel 125, § 4, tweede lid" vervangen door de zinsnede "artikel 125, § 1, tweede lid".
```


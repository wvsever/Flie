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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 2c938212a5f26a4d2d9985c541ec140893ed4326"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 2c938212a5f26a4d2d9985c541ec140893ed4326"
 }
]
```

## lk-75da83f0-3cbf-4675-bd06-023bd07e1f87

- inputSha256: `3d6bab81d79373cb7e4bfe83a339da0791cfc79fe2c791ecd75f6e289ba13fb1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-75da83f0-3cbf-4675-bd06-023bd07e1f87",
 "kind": "reference",
 "title": "VLAREBO: OVAM verification of organisation tasks",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-f1a67f4fc60d69e5aa39048f",
   "versionId": "1106188",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit."
  }
 ],
 "actor": {
  "text": "OVAM",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Verify performance of entrusted tasks and information required under the Bodemdecreet or VLAREBO.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-19bbe353cad48f89cf244c05 (context)

```text
§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt.
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (cited)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-e63850c47b43d5e85b149356 (context)

```text
Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie de volgende vijf jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
2° een verantwoording van de omvang van de gelden, vermeld in punt 1°, in verhouding tot het financiële draagvlak van alle natuurlijke personen of rechtspersonen die de activiteit uitoefenen waarvoor de bodemsaneringsorganisatie is opgericht. Dat draagvlak moet bepaald worden op basis van een omstandig rapport over de financiële impact van de verplichtingen die de toepassing van het Bodemdecreet op die personen heeft, gerelateerd aan een omstandig rapport over de financiële analyse van de personen met bepaling van hun algemene financiële draagvlak.
```

## lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa

- inputSha256: `1be69369103abb1e4ec02e6c0910fcad412577d04627c0f778ab1a0c92885527`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa",
 "kind": "reference",
 "title": "VLAREBO: historical expert recognition transition",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-2249a762209b3a705ad642a6",
   "versionId": "1106283",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-2249a762209b3a705ad642a6",
   "versionId": "1106283",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-2249a762209b3a705ad642a6",
   "versionId": "1106283",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "1° voor een bodemsaneringsdeskundige van type 1 :"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-2249a762209b3a705ad642a6",
   "versionId": "1106283",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-2249a762209b3a705ad642a6",
   "versionId": "1106283",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-2249a762209b3a705ad642a6",
   "versionId": "1106283",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°."
  }
 ],
 "actor": {
  "text": "Soil remediation experts recognised under the 5 March 1996 decree",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "action": {
  "text": "Meet the specified recognition conditions within one year of VLAREBO commencement; article 45 first paragraph applies only to experts recognised under this decree.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1106283. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission.",
  "Historical transition, not a current blanket expert certification requirement."
 ]
}
```

### flemish-vlarebo-2007 p-398fdce5bacd1ea7fa1c0560 (context)

```text
Het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering, gewijzigd bij de besluiten van de Vlaamse Regering van 19 december 1998, 9 februari 1999, 12 oktober 2001, 7 december 2001, 14 juni 2002, 28 november 2003, 5 december 2003, 9 januari 2004, 23 april 2004, 22 september 2006, 15 december 2006 en 7 september 2007, wordt opgeheven.
```

### flemish-vlarebo-2007 p-2249a762209b3a705ad642a6 (cited)

```text
Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend.
Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :
1° voor een bodemsaneringsdeskundige van type 1 :
a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;
b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;
2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°.
```

### flemish-vlarebo-2007 p-c49f36e814072935a3a1a723 (context)

```text
De formaliteit, vermeld in artikel 19, § 3, van het Bodemdecreet, hoeft niet te worden vervuld voor de gronden die krachtens artikel 30, § 2, van het decreet van 22 februari 1995 betreffende de bodemsanering door de Vlaamse Regering of bij delegatie door de minister werden aangewezen als gronden met historische bodemverontreiniging waar bodemsanering moet plaatsvinden en waarop bij de inwerkingtreding van het Bodemdecreet bodemsanering of nazorg in uitvoering was voor die historische bodemverontreiniging.
```

## lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b

- inputSha256: `3516b416ebcec4eecfec68c555052a6e6a6155112b59f17352b85ebed6b161a5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b",
 "kind": "obligation",
 "title": "VLAREBO: remediation organisation subsidy programme procedure, digital submission (version from 6 December 2026)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-045fe57661a60ca50b4c3485",
   "versionId": "1553779",
   "versionStart": "2026-12-06",
   "versionEnd": "",
   "quote": "moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-045fe57661a60ca50b4c3485",
   "versionId": "1553779",
   "versionStart": "2026-12-06",
   "versionEnd": "",
   "quote": "moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-045fe57661a60ca50b4c3485",
   "versionId": "1553779",
   "versionStart": "2026-12-06",
   "versionEnd": "",
   "quote": "De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."
  },
  {
   "id": "e4",
   "sourceId": "flemish-environment-technical-amending-decree-2026-10-16",
   "sourceSha256": "8116c7de8d0bc6f71ce7c1b3c91f00b5ccc51cca805234c4d0710c9b6b66f5fd",
   "passageId": "p-d4f8dde7c5de25cdcafcbd45",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:"
  },
  {
   "id": "e5",
   "sourceId": "flemish-environment-technical-amending-decree-2026-10-16",
   "sourceSha256": "8116c7de8d0bc6f71ce7c1b3c91f00b5ccc51cca805234c4d0710c9b6b66f5fd",
   "passageId": "p-1c39761fa44d1b10bf4d56bf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"
  },
  {
   "id": "e6",
   "sourceId": "special-act-institutional-reform-1980-08-08",
   "sourceSha256": "66234c75f267d54160af07d88269af9e0117eb27b7faa297ea892ad29e1f5ffc",
   "passageId": "p-1fa46494327cc1183e91413e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."
  },
  {
   "id": "e7",
   "sourceId": "flemish-environment-technical-amending-decree-2026-10-16",
   "sourceSha256": "8116c7de8d0bc6f71ce7c1b3c91f00b5ccc51cca805234c4d0710c9b6b66f5fd",
   "passageId": "p-d4f8dde7c5de25cdcafcbd45",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� in het eerste lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister,\" vervangen door de woorden \"minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma op digitale wijze bezorgen aan de minister\"."
  },
  {
   "id": "e8",
   "sourceId": "flemish-environment-technical-amending-decree-2026-10-16",
   "sourceSha256": "8116c7de8d0bc6f71ce7c1b3c91f00b5ccc51cca805234c4d0710c9b6b66f5fd",
   "passageId": "p-d4f8dde7c5de25cdcafcbd45",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2� in het tweede lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidi�ring indienen bij de Vlaamse Regering, per adres van de minister,\" vervangen door de zinsnede \"op digitale wijze een aanvraag tot subsidi�ring indienen bij de minister,\"."
  }
 ],
 "actor": {
  "text": "Recognised remediation organisation seeking article 98 subsidy",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Submit the subsidy programme proposal digitally to the minister; after approval by the Flemish Government, file the annual subsidy application digitally with the minister.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e7",
   "e8"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Programme at least every five years; subsidy application annually after approval.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  },
  {
   "text": "This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Successor of lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c for publisher version 1553779 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: the registered letter against receipt addressed to the Flemish Government is replaced by digital submission to the minister; the start-subsidy paragraph is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 23 of the decree of 16 October 2026 replaces the registered letter to the Flemish Government with digital submission to the minister in both paragraphs. The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.",
  "Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission.",
  "Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."
 ]
}
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (context)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (cited)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-e41b3aeca2665c86f0063618 (context)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1612002cee4a8046ecec32ac (context)

```text
Art. 22. In artikel 62 van het VLAREBO-besluit van 14 december 2007, gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 10 februari 2017, wordt de zinsnede "de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'" vervangen door de zinsnede "kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d4f8dde7c5de25cdcafcbd45 (cited)

```text
Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:
1� in het eerste lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister," vervangen door de woorden "minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma op digitale wijze bezorgen aan de minister".
2� in het tweede lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidi�ring indienen bij de Vlaamse Regering, per adres van de minister," vervangen door de zinsnede "op digitale wijze een aanvraag tot subsidi�ring indienen bij de minister,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-6a67a54a2c473fb32af34b37 (context)

```text
Art. 24. In artikel 137 van hetzelfde besluit wordt het vierde lid opgeheven.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopi�ren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context)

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

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context)

```text
Art. 83. � 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2� Stelt de bestemming van de begrotingskredieten voor;
3� Ontwerpt en co�rdineert het beleid van de Gemeenschap of het Gewest.
� 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomit�, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
� 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2� De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, � 1, 006; Inwerkingtreding : 1993-07-30>
```

## lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3

- inputSha256: `ed615b9c6fbf2a52e1e5d9110908f1200f70907dc2c3dc570b89c1b4205a6c5f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3",
 "kind": "obligation",
 "title": "VLAREBO: additional waterbed investigation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-0375420be48b0da3a0b4acb5",
   "versionId": "1106213",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren."
  }
 ],
 "actor": {
  "text": "OVAM",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Impose supplementary investigation and determine its completion and reporting deadline if the waterbed investigation is not compliant with article 125.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "If not or insufficiently performed, the minister may instruct OVAM to carry out supplementary investigations ex officio.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1106213. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-be4ac5a4ce957d8c4afbff6b (context)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, § 4, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-vlarebo-2007 p-0375420be48b0da3a0b4acb5 (cited)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren.
```

### flemish-vlarebo-2007 p-84f8ee8d30090de187bffe15 (context)

```text
De OVAM stelt de opdrachtgever van het waterbodemonderzoek in kennis van de beslissingen, vermeld in artikelen 155 en 156.
```

## lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080

- inputSha256: `0b963d92dd2bd1a57b9255406472651eb1e73acddbceeb9943ea8f2d1550bd9b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080",
 "kind": "obligation",
 "title": "VLAREBO: annual subsidy application supporting material",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-6f5f2f80d05cd0e2005b106f",
   "versionId": "1106195",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-6f5f2f80d05cd0e2005b106f",
   "versionId": "1106195",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-6f5f2f80d05cd0e2005b106f",
   "versionId": "1106195",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-6f5f2f80d05cd0e2005b106f",
   "versionId": "1106195",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar."
  }
 ],
 "actor": {
  "text": "Recognised soil remediation organisation",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Base annual subsidy application on two most recent remediation programmes, current and next-year contribution forecasts, and previous financial year report attested by a company auditor.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1106195. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-6c664e4d6bd3869ccb6516d1 (context)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
Alle documenten die met de toepassing van dit artikel verstuurd worden, worden verstuurd bij aangetekende brief tegen ontvangstbewijs.
```

### flemish-vlarebo-2007 p-6f5f2f80d05cd0e2005b106f (cited)

```text
Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;
2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar.
```

### flemish-vlarebo-2007 p-3f20b21dea9a08b99e90694a (context)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
```

## lk-d136d973-f3f2-4f76-bb7e-0372a781f679

- inputSha256: `d20f2db58566028397fd52bb8d3920419ca0ebb3f08ab33d7ec0714a430e8f53`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d136d973-f3f2-4f76-bb7e-0372a781f679",
 "kind": "financial",
 "title": "VLAREBO: specific information fee calculation hourly rates",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-91fca202adce2e4604458146",
   "versionId": "1520660",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-91fca202adce2e4604458146",
   "versionId": "1520660",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt."
  }
 ],
 "actor": {
  "text": "OVAM",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Estimate work hours needed to provide requested information, multiply by staff-level hourly tariff based on average level cost including overhead, publish tariffs and provide on request.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1520660. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-cee1ee24391133d50df32770 (context)

```text
§ 1. Het bedrag van de retributie voor specifieke informatie als vermeld in artikel 19 is gelijk aan de kosten voor het verstrekken van de gevraagde informatie en wordt bepaald door de OVAM na de beoordeling van de ontvankelijkheid van de vraag tot maatwerk.
```

### flemish-vlarebo-2007 p-91fca202adce2e4604458146 (cited)

```text
§ 2. Voor de berekening van de kosten doet de OVAM een zo realistisch mogelijke inschatting van het aantal werkuren die verricht zullen moeten worden om de gevraagde informatie aan te leveren, en vermenigvuldigt ze die met het uurtarief van de in te zetten personeelsleden. Dit uurtarief is enkel afhankelijk van het niveau van de ingezette personeelsleden.
Per niveau is dit uurtarief gelijk aan de gemiddelde kost van een werkuur van de diverse personeelsleden van de OVAM binnen dit niveau, met inbegrip van de overheadkosten. De OVAM maakt deze uurtarieven bekend op haar website en bezorgt ze op eerste verzoek aan iedereen die er om vraagt.
```

### flemish-vlarebo-2007 p-5bc464a427ef2b2ed9074390 (context)

```text
...
```

## lk-d178f918-fccf-41f8-b810-e4eb10b6af38

- inputSha256: `c66961aa4c59daf6585849b312cb4c200ce7186d28b83c52201c12c843dfe89c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d178f918-fccf-41f8-b810-e4eb10b6af38",
 "kind": "financial",
 "title": "VLAREBO: subsidy maximum",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-81d62e577ed243d5f0959153",
   "versionId": "1335854",
   "versionStart": "2018-04-15",
   "versionEnd": "",
   "quote": "De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-81d62e577ed243d5f0959153",
   "versionId": "1335854",
   "versionStart": "2018-04-15",
   "versionEnd": "",
   "quote": "Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen."
  }
 ],
 "actor": {
  "text": "Recognised soil remediation organisation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "The article 98 subsidy is capped at the sum of contributions received under agreements implementing article 97, subject to the second paragraph.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1335854. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-8fb52cadf9f17ec4a723efb9 (context)

```text
§ 6. Bij opheffing van de erkenning heeft de bodemsaneringsorganisatie alleen de mogelijkheid om opnieuw erkend te worden na het doorlopen van een nieuwe procedure tot erkenning als vermeld in artikelen 126 tot en met 128.
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (cited)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (context)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

## lk-e6d5c068-3106-4719-9568-c5644b2c97ae

- inputSha256: `7edbd7fa0355bc893c14ad454f2e9d12aa2514bb325bcd1430734c7ed7977235`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e6d5c068-3106-4719-9568-c5644b2c97ae",
 "kind": "deadline",
 "title": "VLAREBO: annual remediation subsidy application",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-1dcc6a7498e57c4cd9aaf0db",
   "versionId": "1520656",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-1dcc6a7498e57c4cd9aaf0db",
   "versionId": "1520656",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-1dcc6a7498e57c4cd9aaf0db",
   "versionId": "1520656",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-1dcc6a7498e57c4cd9aaf0db",
   "versionId": "1520656",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-1dcc6a7498e57c4cd9aaf0db",
   "versionId": "1520656",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren."
  }
 ],
 "actor": {
  "text": "Recognised soil remediation organisation seeking annual subsidy",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "action": {
  "text": "Submit annual subsidy application under article 135 second paragraph.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Subject to budget credits and programme decision.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "By 31 March of the subsidy year; minister acknowledges and states admissibility/completeness within 30 days; Flemish Government decides by 30 November.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Unreviewed research from archived Codex version 1520656. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission."
 ]
}
```

### flemish-vlarebo-2007 p-d3cd5f72d03d7763127461e4 (context)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (cited)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (context)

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

## lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64

- inputSha256: `c502f6a2c79129ed0f4545f3e7e9b062213d6a68b5da2f7d21dbe3d185e24df9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64",
 "kind": "deadline",
 "title": "VLAREBO: subsidy payment timing and deferral until reserves fall below the maximum (version from 6 December 2026)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-529dfc6fc5716972f44ea88e",
   "versionId": "1553781",
   "versionStart": "2026-12-06",
   "versionEnd": "",
   "quote": "De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-529dfc6fc5716972f44ea88e",
   "versionId": "1553781",
   "versionStart": "2026-12-06",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-529dfc6fc5716972f44ea88e",
   "versionId": "1553781",
   "versionStart": "2026-12-06",
   "versionEnd": "",
   "quote": "De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd."
  },
  {
   "id": "e4",
   "sourceId": "flemish-environment-technical-amending-decree-2026-10-16",
   "sourceSha256": "8116c7de8d0bc6f71ce7c1b3c91f00b5ccc51cca805234c4d0710c9b6b66f5fd",
   "passageId": "p-77372ba574e2e1a8ece0ed56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:"
  },
  {
   "id": "e5",
   "sourceId": "flemish-environment-technical-amending-decree-2026-10-16",
   "sourceSha256": "8116c7de8d0bc6f71ce7c1b3c91f00b5ccc51cca805234c4d0710c9b6b66f5fd",
   "passageId": "p-1c39761fa44d1b10bf4d56bf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"
  },
  {
   "id": "e6",
   "sourceId": "special-act-institutional-reform-1980-08-08",
   "sourceSha256": "66234c75f267d54160af07d88269af9e0117eb27b7faa297ea892ad29e1f5ffc",
   "passageId": "p-1fa46494327cc1183e91413e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."
  }
 ],
 "actor": {
  "text": "Subsidy-paying authority",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Transfer the subsidy to the remediation organisation account.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The Flemish Government may decide to pay only by 31 December of the year in which the organisation shows that its cumulated reserves are below the maximum set for that subsidy year in the art. 137 decision; the organisation proves this with the art. 129, 6° documents or equivalent documents attested by a company auditor.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "By 31 December of the year to which the subsidy relates.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Successor of lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c for publisher version 1553781 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: two paragraphs are added that let the Flemish Government defer payment until 31 December of the year in which the organisation shows its cumulated reserves are below the maximum set under art. 137, third paragraph. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 25 of the decree of 16 October 2026 adds the second and third paragraphs (deferred payment and its proof). The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.",
  "Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission.",
  "Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."
 ]
}
```

### flemish-vlarebo-2007 p-e41b3aeca2665c86f0063618 (context)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
```

### flemish-vlarebo-2007 p-529dfc6fc5716972f44ea88e (cited)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.
```

### flemish-vlarebo-2007 p-75af1c5c13def7fb2fd219d2 (context)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, §1, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-6a67a54a2c473fb32af34b37 (context)

```text
Art. 24. In artikel 137 van hetzelfde besluit wordt het vierde lid opgeheven.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-77372ba574e2e1a8ece0ed56 (cited)

```text
Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:
"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6�, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-eb13d06d54ecad11874b3ad8 (context)

```text
Art. 26. In artikel 155, tweede lid, van hetzelfde besluit wordt de zinsnede "artikel 125, § 4, tweede lid" vervangen door de zinsnede "artikel 125, § 1, tweede lid".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopi�ren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context)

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

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context)

```text
Art. 83. � 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2� Stelt de bestemming van de begrotingskredieten voor;
3� Ontwerpt en co�rdineert het beleid van de Gemeenschap of het Gewest.
� 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomit�, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
� 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2� De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, � 1, 006; Inwerkingtreding : 1993-07-30>
```

## lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c

- inputSha256: `b458db2fdcfa23f3d3d8bd7fef2df33149f7ac2629191a7aad44ce0bf89e226d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c",
 "kind": "obligation",
 "title": "VLAREBO: remediation organisation subsidy programme procedure",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-d3cd5f72d03d7763127461e4",
   "versionId": "1520655",
   "versionStart": "2025-01-23",
   "versionEnd": "2026-12-05",
   "quote": "Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-d3cd5f72d03d7763127461e4",
   "versionId": "1520655",
   "versionStart": "2025-01-23",
   "versionEnd": "2026-12-05",
   "quote": "Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-d3cd5f72d03d7763127461e4",
   "versionId": "1520655",
   "versionStart": "2025-01-23",
   "versionEnd": "2026-12-05",
   "quote": "De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."
  }
 ],
 "actor": {
  "text": "Recognised remediation organisation seeking article 98 subsidy",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Submit programme proposal by registered letter against receipt to Flemish Government via minister; following approval, file annual subsidy application by registered letter against receipt.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Programme at least every five years; subsidy application annually after approval.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition rejected by Fable, from archived Codex version 1520655. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.",
  "No executable rule, eligibility determination or government submission.",
  "The quoted version is replaced by a later version; see successor lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md."
 ]
}
```

### flemish-vlarebo-2007 p-ad2be6bda46edb4cf14b8688 (context)

```text
Een bodemsaneringsorganisatie kan erkend worden door de Vlaamse Regering als ze voldoet aan de voorwaarden van het Bodemdecreet, en aan de volgende aanvullende erkenningsvoorwaarden :
1° een bodemsaneringsorganisatie is opgericht als vereniging zonder winstgevend doel overeenkomstig het Wetboek van vennootschappen en verenigingen;
2° een bodemsaneringsorganisatie heeft als statutair doel de uitvoering van de opdrachten, vermeld in artikelen 96 en 97 van het Bodemdecreet;
3° de bestuurders van de bodemsaneringsorganisatie en de personen die de bodemsaneringsorganisatie kunnen verbinden, hebben hun burgerlijke en politieke rechten.
```

### flemish-vlarebo-2007 p-d3cd5f72d03d7763127461e4 (cited)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```


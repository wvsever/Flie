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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at 9de208526f0dba115128471d08f089577621b602"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 9de208526f0dba115128471d08f089577621b602"
 }
]
```

## lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a

- inputSha256: `4e1d2aa7ab34c4f989ba92756c056e028184173c488347451033d79ce522b12e`
- dependencyDigests: `{"lk-d178f918-fccf-41f8-b810-e4eb10b6af38": "c66961aa4c59daf6585849b312cb4c200ce7186d28b83c52201c12c843dfe89c"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a",
 "kind": "financial",
 "title": "VLAREBO art. 135, third paragraph: a soil remediation organisation may apply for a start subsidy in the year in which it applies for recognition",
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
   "quote": "De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-81d62e577ed243d5f0959153",
   "versionId": "1335854",
   "versionStart": "2018-04-15",
   "versionEnd": "",
   "quote": "De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-1dcc6a7498e57c4cd9aaf0db",
   "versionId": "1520656",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1."
  },
  {
   "id": "e4",
   "sourceId": "be-2024011752-gazette-article",
   "sourceSha256": "f58c4c90c0d2662f10b8e5e69de02fb0504d0504f9ca942b59150fab2ccc1aa8",
   "passageId": "p-2d5007ffcf7be6d8304afeb5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° in het derde lid wordt de eerste zin vervangen als volgt:\n\"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen.\"."
  },
  {
   "id": "e5",
   "sourceId": "be-2024011752-gazette-article",
   "sourceSha256": "f58c4c90c0d2662f10b8e5e69de02fb0504d0504f9ca942b59150fab2ccc1aa8",
   "passageId": "p-8d8f07ea7afab39e16e95b8b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 13 januari 2025"
  },
  {
   "id": "e6",
   "sourceId": "special-act-institutional-reform-1980-08-08",
   "sourceSha256": "66234c75f267d54160af07d88269af9e0117eb27b7faa297ea892ad29e1f5ffc",
   "passageId": "p-1fa46494327cc1183e91413e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."
  },
  {
   "id": "e7",
   "sourceId": "be-2024011752-gazette-article",
   "sourceSha256": "f58c4c90c0d2662f10b8e5e69de02fb0504d0504f9ca942b59150fab2ccc1aa8",
   "passageId": "p-c628374541e3c11e869dcf04",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 40. Artikel 5 en 13 treden in werking op 1 februari 2025."
  }
 ],
 "actor": {
  "text": "A soil remediation organisation in the year in which it applies for recognition.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May apply for a start subsidy for its operation in that year.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The application concerns the year in which the organisation applies for recognition.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "By way of derogation from art. 134, first paragraph, the start subsidy may be higher than the contributions that the organisation receives in the year in which it is recognised. Normally the subsidy is at most the sum of the contributions received.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "The application can be filed at the earliest together with the application for recognition under art. 127, § 1 (art. 139, second paragraph).",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The difference between the start subsidy and the contributions received in that year is deducted from the subsidy in the next three years.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The rule binds only a soil remediation organisation. It puts no duty on a contractor and does not say that a subsidy will be granted.",
  "The paragraph sets no digital form for this application. The digital filing in the first and second paragraphs concerns the programme proposal and the yearly application.",
  "Art. 19, 3°, of the Flemish Government decree of 6 December 2024 replaced only the first sentence of this paragraph. The rest may be older; its start date was not checked. The later change of art. 135 by the decree of 16 October 2026 (art. 23) concerns only the first and second paragraphs.",
  "Split on 25 December 2026 from lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b; this record states only the start subsidy in the year of the recognition application (art. 135, third paragraph).",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The start date of the current wording is now stated, with the amending decree of 6 December 2024 as source."
 ],
 "authorityType": "LEGISLATION",
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor: the start subsidy in the year of the recognition application (art. 135, third paragraph)."
  },
  {
   "type": "EXCEPTION_TO",
   "target": "lk-d178f918-fccf-41f8-b810-e4eb10b6af38",
   "evidenceIds": [
    "e1"
   ],
   "note": "Derogates from the maximum in art. 134, first paragraph."
  }
 ],
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2025-01-23",
   "evidenceIds": [
    "e4",
    "e5",
    "e6",
    "e7"
   ],
   "note": "The decree was published on 13 January 2025. It sets its own start date only for its arts. 5 and 13 (art. 40), so the rest applies from the tenth day after publication (art. 84, 2°, of the Special Act of 8 August 1980)."
  },
  "applicationUntil": {
   "status": "OPEN_ENDED",
   "note": "The archived text shows no end date; later amendments not checked."
  },
  "verifiedOn": "2026-12-25"
 }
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

### be-2024011752-gazette-article p-6dd6306a9be1b43c9eacbe72 (context)

```text
Art. 18. In artikel 126, 1°, van hetzelfde besluit wordt de zinsnede "de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk en de stichtingen" vervangen door de woorden "het Wetboek van vennootschappen en verenigingen".
```

### be-2024011752-gazette-article p-2d5007ffcf7be6d8304afeb5 (cited)

```text
Art. 19. In artikel 135 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 maart 2018, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt het woord "bijdrage" vervangen door het woord "subsidie";
2° in het tweede lid wordt de laatste zin opgeheven;
3° in het derde lid wordt de eerste zin vervangen als volgt:
"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen.".
```

### be-2024011752-gazette-article p-ad89eba2d03a7010ff8a26e3 (context)

```text
Art. 20. In artikel 139 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen door wat volgt:
"Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.";
2° in het vijfde lid worden de eerste en de tweede zin vervangen als volgt:
"De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten.
```

### be-2024011752-gazette-article p-8d8f07ea7afab39e16e95b8b (cited)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 13 januari 2025
Numac : 2024011752
2024011752
```

### be-2024011752-gazette-article p-c6d709db22fc586d237a17aa (context)

```text
Vlaamse overheid
6 DECEMBER 2024. - Besluit van de Vlaamse Regering tot wijziging van het VLAREBO-besluit van 14 december 2007, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en het VLAREL van 19 november 2010
Voor de raadpleging van de tabel, zie beeld
6 DECEMBER 2024. - Besluit van de Vlaamse Regering tot wijziging van het VLAREBO-besluit van 14 december 2007, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en het VLAREL van 19 november 2010
Rechtsgronden
Dit besluit is gebaseerd op:
- de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
- het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, artikel 5.6.2, zesde lid, en artikel 5.6.3, eerste en derde lid, ingevoegd bij het decreet van 25 april 2014, artikel 5.6.5, tweede lid, ingevoegd bij het decreet van 25 april 2014 en gewijzigd bij het decreet van 8 december 2017, artikel 16.1.2, 1°, f), ingevoegd bij het decreet van 21 december 2007, en artikel 16.4.27, derde lid, ingevoegd bij het decreet van 21 december 2007 en gewijzigd bij het decreet van 8 juni 2018;
- het Bodemdecreet van 27 oktober 2006, artikel 2, 9°, artikel 5, § 4, artikel 15, artikel 28, § 2, en artikel 38, § 2, vervangen bij het decreet van 8 december 2017, artikel 48, artikel 51, gewijzigd bij het decreet van 28 maart 2014, artikel 57, artikel 63, § 1, derde lid, en artikel 63, § 2, tweede lid, vervangen bij het decreet van 12 december 2008, artikel 66, artikel 71, § 3, artikel 95, § 2, tweede lid, artikel 98, derde lid, vervangen bij het decreet van 28 maart 2014, artikel 104, § 2, 3°, artikel 109, § 2, 3°, artikel 115, § 4, eerste lid, 2°, artikel 122, § 3, het laatst gewijzigd bij het decreet van 30 juni 2017, artikel 122, § 4, derde lid, vervangen bij het decreet van 12 december 2008, artikel 138, § 1, het laatst gewijzigd bij het decreet van 8 december 2017, artikel 138, § 2, eerste lid, en artikel 139, § 2, gewijzigd bij het decreet van 8 december 2017, artikel 152, artikel 155, § 3, artikel 161bis, ingevoegd bij het decreet van 17 mei 2024, en artikel 162, § 1;
- het decreet van 28 maart 2014 tot wijziging van diverse bepalingen van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, artikel 56 en 66.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor de begroting, heeft zijn akkoord gegeven op 3 juni 2024.
- De Minaraad heeft bij brief van 24 juli 2024 meegedeeld geen advies te geven over het besluit.
- De Sociaal-Economische Raad van Vlaanderen heeft bij brief van 1 juli 2024 meegedeeld geen advies te geven over het besluit.
- De Raad van State heeft advies nr. 77.094/16 gegeven op 28 oktober 2024, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- de verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de de-minimissteun;
- de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof;
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

### be-2024011752-gazette-article p-0c4fb1974089cfbac02a41be (context)

```text
Art. 39. In bijlage 17 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 18 maart 2016, wordt in de tabel de rij
Inhoudelijk vertrouwd raken met de bestaande standaardprocedures zodat de verschillende bodemonderzoeken en projecten correct kunnen worden uitgevoerd en gerapporteerd:
1° standaardprocedure 'beschrijvend bodemonderzoek';
2° standaardprocedure 'oriënterend en beschrijvend bodemonderzoek';
3° standaardprocedure 'bodemsaneringsproject';
4° standaardprocedure 'beperkt bodemsaneringsproject';
5° standaardprocedure 'bodemsaneringswerken, eindevaluatieonderzoek en nazorg'.
vervangen door de rij
Inhoudelijk vertrouwd raken met de bestaande standaardprocedures zodat de verschillende bodemonderzoeken en projecten correct kunnen worden uitgevoerd en gerapporteerd:
1° de standaardprocedure 'beschrijvend bodemonderzoek';
2° de standaardprocedure 'oriënterend en beschrijvend bodemonderzoek';
3° de standaardprocedure 'bodemsaneringsproject';
4° de standaardprocedure 'beperkt bodemsaneringsproject';
5° de standaardprocedure 'bodemsaneringswerken, eindevaluatieonderzoek en nazorg';
6° de standaardprocedure `gasolietankgerelateerd bodemonderzoek';
7° de standaardprocedure, vermeld in artikel 82octies van het Bodemdecreet.
".
HOOFDSTUK 4. - Slotbepalingen
```

### be-2024011752-gazette-article p-c628374541e3c11e869dcf04 (cited)

```text
Art. 40. Artikel 5 en 13 treden in werking op 1 februari 2025.
```

### be-2024011752-gazette-article p-2553059addb079629332663d (context)

```text
Art. 41. De minister, bevoegd voor de omgeving, is belast met de uitvoering van dit besluit.
Brussel, 6 december 2024.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

## lk-10c88563-4a14-41fc-a328-04c11ca6f543

- inputSha256: `75e6e40db8b0a7ce9c672ab6607ce3cab7634cda8ff4c5fa75677d5d7416f758`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-10c88563-4a14-41fc-a328-04c11ca6f543",
 "kind": "reference",
 "title": "Brussels compensation for shops affected by road works (ministerial decrees of 4 April 2019, art. 6, and 18 June 2025, art. 3): the Director-General confirms infringements and sets the control arrangements and the conditions for repayment",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-6c8fe7553485afb497c37a37",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"
  },
  {
   "id": "e2",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1d1b5280e369e0b2e0b13704",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."
  },
  {
   "id": "e3",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1d1b5280e369e0b2e0b13704",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue."
  },
  {
   "id": "e4",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."
  },
  {
   "id": "e5",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-61e0b2fe9401e92b4d4c3984",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."
  },
  {
   "id": "e6",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1df1cf17a6d90d8a1cdb4b28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."
  },
  {
   "id": "e7",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-0751ae05edb8f84ad187c0db",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."
  },
  {
   "id": "e8",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1b75a4eea255ee87f4f2f51e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."
  },
  {
   "id": "e9",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-fe2aa46caee05496187bbdf7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."
  },
  {
   "id": "e10",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-c6ee3ae67817e82cdcc296f0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."
  },
  {
   "id": "e11",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d762a05e2b1854400262cb36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;"
  },
  {
   "id": "e12",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:"
  },
  {
   "id": "e13",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-1205f5616da05ab6e96af28b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad."
  },
  {
   "id": "e14",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-f7e37c92bc722c863bc8fbd7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 1 juli 2025"
  },
  {
   "id": "e15",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met \" handelszaak \" wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt."
  },
  {
   "id": "e16",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw."
  },
  {
   "id": "e17",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering."
  },
  {
   "id": "e18",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule \"voor de Directeur-generaal, afwezig\"."
  },
  {
   "id": "e19",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d74425156ccc1559a29679c2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal."
  },
  {
   "id": "e20",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-ec4b87f3b5b69f56b0b19905",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.\nDe delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e21",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2a56dc71ccbbe0992e2ab35e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule \"Namens de Minister\"."
  },
  {
   "id": "e22",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-6ad281109c8b0f5e9f503074",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e23",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;"
  },
  {
   "id": "e24",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°."
  }
 ],
 "actor": {
  "text": "The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.",
  "evidenceIds": [
   "e1",
   "e2",
   "e11"
  ]
 },
 "action": {
  "text": "Confirms infringements, sets the control arrangements and sets the conditions for paying back the aid, and signs the related letters. The 2019 decree says that there is no limit on the amount (art. 6); the 2025 decree says nothing about amounts.",
  "evidenceIds": [
   "e2",
   "e12",
   "e23",
   "e24"
  ]
 },
 "conditions": [
  {
   "text": "Confirming an infringement means the decision of the Director-General that recognises that an infringement exists. This definition stands in the 2019 decree (art. 6); the 2025 decree gives none.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018). Such a business has fewer than ten full-time workers and a yearly turnover or balance sheet total of at most two million euro. Its main activity is selling products or offering services directly to consumers or small users, normally in a building.",
   "evidenceIds": [
    "e4",
    "e15",
    "e16"
   ]
  },
  {
   "text": "The same powers belong to the official who replaces the Director-General during a temporary absence (2019 decree, art. 8; 2025 decree, art. 5) and to all hierarchical superiors of the Director-General (2019 decree, art. 10; 2025 decree, art. 6). A replacement also signs with words that say that the Director-General is absent (2025 decree, art. 5).",
   "evidenceIds": [
    "e5",
    "e6",
    "e17",
    "e18",
    "e19"
   ]
  },
  {
   "text": "The Director-General may pass on all or part of these powers by a written act. Under the 2025 decree (art. 7) this can be to officials under the authority of the Director-General, and the act is sent to the ministers for the economy and for public works. Under the 2019 decree (art. 11) the act goes without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit.",
   "evidenceIds": [
    "e7",
    "e20"
   ]
  },
  {
   "text": "The Director-General signs in the name of the minister: \"Au nom du Ministre\" (2019 decree, art. 9), \"Namens de Minister\" (2025 decree, art. 4).",
   "evidenceIds": [
    "e8",
    "e21"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The minister for the economy keeps the right to take over a file (2019 decree, art. 12). Under the 2025 decree the minister for public works has that right as well (art. 8).",
   "evidenceIds": [
    "e9",
    "e22"
   ]
  }
 ],
 "timing": [
  {
   "text": "The decree of 4 April 2019 started on that day (art. 14).",
   "evidenceIds": [
    "e10"
   ]
  },
  {
   "text": "The decree of 18 June 2025 started on 2 July 2025, the day after its publication in the Belgian Official Gazette of 1 July 2025 (art. 9).",
   "evidenceIds": [
    "e13",
    "e14"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Art. 86 of the ordinance gives the checks themselves to officials appointed by the Government.",
  "The decree of 18 June 2025 (NUMAC 2025004846) covers the same articles of the ordinance. It does not repeal the decree of 4 April 2019 and does not mention it. Whether the 2019 decree still applies beside it is UNKNOWN. An act of the Director-General of 25 March 2025 that passes on powers for aid to businesses is not archived.",
  "The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.",
  "Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.",
  "Of the 2019 decree only the French text is archived; of the 2025 decree only the Dutch text.",
  "Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power over infringements, control and repayment conditions.",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The decree of 18 June 2025 is now included, with its start date and the points where it differs from the decree of 4 April 2019."
 ],
 "authorityType": "LEGISLATION",
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2019-04-04",
   "evidenceIds": [
    "e10"
   ],
   "note": "Start of the 2019 decree (art. 14), published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN. The 2025 decree started on 2 July 2025."
  },
  "applicationUntil": {
   "status": "UNKNOWN",
   "note": "The decree of 18 June 2025 has no end date in its text and no repeal clause. Whether the 2019 decree ended when it started is UNKNOWN."
  },
  "verifiedOn": "2026-12-25"
 },
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c",
   "evidenceIds": [
    "e2"
   ],
   "note": "Atomic successor: the power over infringements, control and repayment conditions."
  }
 ]
}
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (context)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (context)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (context)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (context)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (context)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### be-2025004846-gazette-article p-5d9347c7312f7f1af1b54b40 (context)

```text
Artikel 1. Dit besluit is van toepassing op Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel, belast met de uitvoering van de bevoegdheden inzake economie, als bedoeld in artikel 6, § 1, VI, van de bijzondere wet tot hervorming der instellingen van 8 augustus 1980, zoals tot op heden gewijzigd.
```

### be-2025004846-gazette-article p-d762a05e2b1854400262cb36 (cited)

```text
Art. 2. Voor de toepassing van dit besluit wordt verstaan onder:
1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;
2° "de ordonnantie van 3 mei 2018": de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
3° "het besluit van 14 februari 2019": het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg.
```

### be-2025004846-gazette-article p-2d2e72f3654888c3226df1cd (context)

```text
Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:
1° de beslissing van toekenning of weigering van steun;
2° de vastlegging en de vereffening van kredieten ;
3° de weigering van de aanvragen of van de vereffening van steun wegens niet-ontvankelijkheid of ongegrondheid;
4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;
5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°.
```

### be-2025004846-gazette-article p-2a56dc71ccbbe0992e2ab35e (context)

```text
Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule "Namens de Minister".
```

### be-2025004846-gazette-article p-6ad281109c8b0f5e9f503074 (context)

```text
Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken.
```

### be-2025004846-gazette-article p-1205f5616da05ab6e96af28b (cited)

```text
Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad.
Brussel, 18 juni 2025.
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Economie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
E. VAN DEN BRANDT
```

### be-2025004846-gazette-article p-55f5f3e5999a7dc9452e9c67 (context)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/18/2025004846/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 juli 2025
JUSTEL - Geconsolideerde wetgeving
```

### be-2025004846-gazette-article p-f7e37c92bc722c863bc8fbd7 (cited)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 1 juli 2025
Numac : 2025004846
2025004846
```

### be-2025004846-gazette-article p-be477f84e6dfd3c3f42e51f7 (context)

```text
Gewestelijke Overheidsdienst Brussel
18 JUNI 2025. - Ministerieel besluit houdende delegatie van bevoegdheden en handtekeningen inzake de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel
De Minister van de Brusselse Hoofdstedelijke Regering belast met Economie,
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen, artikel 40, § 1;
Gelet op de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 18 juli 2000 tot regeling van haar werkwijze en tot regeling van de ondertekening van de akten van de Regering, de artikelen 5, 8°, en 10;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg;
Overwegende de ordonnantie van 4 april 2024 houdende de Codex van de openbare financiën van het Brussels Hoofdstedelijk Gewest;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 19 oktober 2006 betreffende de financiële actoren;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 21 maart 2018 houdende het administratief statuut en de bezoldigingsregeling van de ambtenaren van het Ministerie van het Brussels Hoofdstedelijk Gewest, de artikelen 23 en 24;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 12 november 2020 houdende delegatie van bevoegdheden, van tekenbevoegdheden en de aanwijzing van ordonnateurs bij de diensten van de Brusselse Hoofdstedelijke Regering;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 30 mei 2024 betreffende de administratieve en begrotingscontrole van de gewestelijke entiteit;
Overwegende dat de Ministers van de Brusselse Hoofdstedelijke Regering bepaalde van hun bevoegdheden kunnen delegeren aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel;
Overwegende dat de Ministers de ambtenaren-generaal kunnen machtigen om die bevoegdheden verder te delegeren en te laten subdelegeren aan vastbenoemde en contractuele ambtenaren die onderworpen zijn aan hun hiërarchisch gezag, op voorwaarde dat zij hiervan kennis geven;
Overwegende dat voor een doelmatige, klantvriendelijke en slagvaardige vervulling van de opdrachten, de delegatie van beslissings- en tekenbevoegdheden op operationeel vlak aan de ambtenaren-generaal onontbeerlijk is;
Overwegende dat het om dezelfde redenen aangewezen is voor de ambtenaren-generaal om de hun gedelegeerde bevoegdheden te subdelegeren, tot op het meest functionele niveau;
Overwegende dat de gedelegeerde beslissingen steeds genomen moeten worden binnen de perken en met inachtneming van de voorwaarden en nadere regels zoals vastgelegd in de desbetreffende reglementering die door de Brusselse Hoofdstedelijke Regering is uitgevaardigd,
Besluit :
```

### be-2025004846-gazette-article p-37c0be171ae4a9fcd4a1b6c9 (cited)

```text
Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering.
In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule "voor de Directeur-generaal, afwezig".
```

### be-2025004846-gazette-article p-d74425156ccc1559a29679c2 (context)

```text
Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal.
```

### be-2025004846-gazette-article p-ec4b87f3b5b69f56b0b19905 (context)

```text
Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.
De delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken.
```

## lk-657fc575-791b-4d14-9267-03a23e128dfa

- inputSha256: `d2b2336ad19a096aefc6c7a563184cbc1fc80d1eadd2293fc7cbe5e940101e85`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-657fc575-791b-4d14-9267-03a23e128dfa",
 "kind": "reference",
 "title": "Brussels compensation for shops affected by road works (ministerial decrees of 4 April 2019, art. 4, and 18 June 2025, art. 3): the Director-General commits and pays the budget for the aid",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-6c8fe7553485afb497c37a37",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"
  },
  {
   "id": "e2",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-757c592bf15353b75c1f9f09",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 4. Pour l'engagement et la liquidation des crédits affectés à l'exécution et à l'application des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."
  },
  {
   "id": "e3",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."
  },
  {
   "id": "e4",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-61e0b2fe9401e92b4d4c3984",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."
  },
  {
   "id": "e5",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1df1cf17a6d90d8a1cdb4b28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."
  },
  {
   "id": "e6",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-0751ae05edb8f84ad187c0db",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."
  },
  {
   "id": "e7",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1b75a4eea255ee87f4f2f51e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."
  },
  {
   "id": "e8",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-fe2aa46caee05496187bbdf7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."
  },
  {
   "id": "e9",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-c6ee3ae67817e82cdcc296f0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."
  },
  {
   "id": "e10",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d762a05e2b1854400262cb36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;"
  },
  {
   "id": "e11",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:"
  },
  {
   "id": "e12",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-1205f5616da05ab6e96af28b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad."
  },
  {
   "id": "e13",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-f7e37c92bc722c863bc8fbd7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 1 juli 2025"
  },
  {
   "id": "e14",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met \" handelszaak \" wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt."
  },
  {
   "id": "e15",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw."
  },
  {
   "id": "e16",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering."
  },
  {
   "id": "e17",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule \"voor de Directeur-generaal, afwezig\"."
  },
  {
   "id": "e18",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d74425156ccc1559a29679c2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal."
  },
  {
   "id": "e19",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-ec4b87f3b5b69f56b0b19905",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.\nDe delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e20",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2a56dc71ccbbe0992e2ab35e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule \"Namens de Minister\"."
  },
  {
   "id": "e21",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-6ad281109c8b0f5e9f503074",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e22",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° de vastlegging en de vereffening van kredieten ;"
  },
  {
   "id": "e23",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°."
  }
 ],
 "actor": {
  "text": "The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.",
  "evidenceIds": [
   "e1",
   "e2",
   "e10"
  ]
 },
 "action": {
  "text": "Commits and pays out the budget for the aid, and signs the related letters. The 2019 decree says that there is no limit on the amount (art. 4); the 2025 decree says nothing about amounts.",
  "evidenceIds": [
   "e2",
   "e11",
   "e22",
   "e23"
  ]
 },
 "conditions": [
  {
   "text": "The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018). Such a business has fewer than ten full-time workers and a yearly turnover or balance sheet total of at most two million euro. Its main activity is selling products or offering services directly to consumers or small users, normally in a building.",
   "evidenceIds": [
    "e3",
    "e14",
    "e15"
   ]
  },
  {
   "text": "The same powers belong to the official who replaces the Director-General during a temporary absence (2019 decree, art. 8; 2025 decree, art. 5) and to all hierarchical superiors of the Director-General (2019 decree, art. 10; 2025 decree, art. 6). A replacement also signs with words that say that the Director-General is absent (2025 decree, art. 5).",
   "evidenceIds": [
    "e4",
    "e5",
    "e16",
    "e17",
    "e18"
   ]
  },
  {
   "text": "The Director-General may pass on all or part of these powers by a written act. Under the 2025 decree (art. 7) this can be to officials under the authority of the Director-General, and the act is sent to the ministers for the economy and for public works. Under the 2019 decree (art. 11) the act goes without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit.",
   "evidenceIds": [
    "e6",
    "e19"
   ]
  },
  {
   "text": "The Director-General signs in the name of the minister: \"Au nom du Ministre\" (2019 decree, art. 9), \"Namens de Minister\" (2025 decree, art. 4).",
   "evidenceIds": [
    "e7",
    "e20"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The minister for the economy keeps the right to take over a file (2019 decree, art. 12). Under the 2025 decree the minister for public works has that right as well (art. 8).",
   "evidenceIds": [
    "e8",
    "e21"
   ]
  }
 ],
 "timing": [
  {
   "text": "The decree of 4 April 2019 started on that day (art. 14).",
   "evidenceIds": [
    "e9"
   ]
  },
  {
   "text": "The decree of 18 June 2025 started on 2 July 2025, the day after its publication in the Belgian Official Gazette of 1 July 2025 (art. 9).",
   "evidenceIds": [
    "e12",
    "e13"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The decree of 18 June 2025 (NUMAC 2025004846) covers the same articles of the ordinance. It does not repeal the decree of 4 April 2019 and does not mention it. Whether the 2019 decree still applies beside it is UNKNOWN. An act of the Director-General of 25 March 2025 that passes on powers for aid to businesses is not archived.",
  "The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.",
  "Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.",
  "Of the 2019 decree only the French text is archived; of the 2025 decree only the Dutch text.",
  "Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to commit and pay the budget for the aid.",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The decree of 18 June 2025 is now included, with its start date and the points where it differs from the decree of 4 April 2019."
 ],
 "authorityType": "LEGISLATION",
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2019-04-04",
   "evidenceIds": [
    "e9"
   ],
   "note": "Start of the 2019 decree (art. 14), published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN. The 2025 decree started on 2 July 2025."
  },
  "applicationUntil": {
   "status": "UNKNOWN",
   "note": "The decree of 18 June 2025 has no end date in its text and no repeal clause. Whether the 2019 decree ended when it started is UNKNOWN."
  },
  "verifiedOn": "2026-12-25"
 },
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c",
   "evidenceIds": [
    "e2"
   ],
   "note": "Atomic successor: the power to commit and pay the budget for the aid."
  }
 ]
}
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-757c592bf15353b75c1f9f09 (cited)

```text
Art. 4. Pour l'engagement et la liquidation des crédits affectés à l'exécution et à l'application des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (context)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (context)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (context)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (context)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (context)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### be-2025004846-gazette-article p-5d9347c7312f7f1af1b54b40 (context)

```text
Artikel 1. Dit besluit is van toepassing op Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel, belast met de uitvoering van de bevoegdheden inzake economie, als bedoeld in artikel 6, § 1, VI, van de bijzondere wet tot hervorming der instellingen van 8 augustus 1980, zoals tot op heden gewijzigd.
```

### be-2025004846-gazette-article p-d762a05e2b1854400262cb36 (cited)

```text
Art. 2. Voor de toepassing van dit besluit wordt verstaan onder:
1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;
2° "de ordonnantie van 3 mei 2018": de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
3° "het besluit van 14 februari 2019": het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg.
```

### be-2025004846-gazette-article p-2d2e72f3654888c3226df1cd (context)

```text
Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:
1° de beslissing van toekenning of weigering van steun;
2° de vastlegging en de vereffening van kredieten ;
3° de weigering van de aanvragen of van de vereffening van steun wegens niet-ontvankelijkheid of ongegrondheid;
4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;
5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°.
```

### be-2025004846-gazette-article p-2a56dc71ccbbe0992e2ab35e (context)

```text
Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule "Namens de Minister".
```

### be-2025004846-gazette-article p-6ad281109c8b0f5e9f503074 (context)

```text
Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken.
```

### be-2025004846-gazette-article p-1205f5616da05ab6e96af28b (cited)

```text
Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad.
Brussel, 18 juni 2025.
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Economie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
E. VAN DEN BRANDT
```

### be-2025004846-gazette-article p-55f5f3e5999a7dc9452e9c67 (context)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/18/2025004846/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 juli 2025
JUSTEL - Geconsolideerde wetgeving
```

### be-2025004846-gazette-article p-f7e37c92bc722c863bc8fbd7 (cited)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 1 juli 2025
Numac : 2025004846
2025004846
```

### be-2025004846-gazette-article p-be477f84e6dfd3c3f42e51f7 (context)

```text
Gewestelijke Overheidsdienst Brussel
18 JUNI 2025. - Ministerieel besluit houdende delegatie van bevoegdheden en handtekeningen inzake de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel
De Minister van de Brusselse Hoofdstedelijke Regering belast met Economie,
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen, artikel 40, § 1;
Gelet op de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 18 juli 2000 tot regeling van haar werkwijze en tot regeling van de ondertekening van de akten van de Regering, de artikelen 5, 8°, en 10;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg;
Overwegende de ordonnantie van 4 april 2024 houdende de Codex van de openbare financiën van het Brussels Hoofdstedelijk Gewest;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 19 oktober 2006 betreffende de financiële actoren;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 21 maart 2018 houdende het administratief statuut en de bezoldigingsregeling van de ambtenaren van het Ministerie van het Brussels Hoofdstedelijk Gewest, de artikelen 23 en 24;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 12 november 2020 houdende delegatie van bevoegdheden, van tekenbevoegdheden en de aanwijzing van ordonnateurs bij de diensten van de Brusselse Hoofdstedelijke Regering;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 30 mei 2024 betreffende de administratieve en begrotingscontrole van de gewestelijke entiteit;
Overwegende dat de Ministers van de Brusselse Hoofdstedelijke Regering bepaalde van hun bevoegdheden kunnen delegeren aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel;
Overwegende dat de Ministers de ambtenaren-generaal kunnen machtigen om die bevoegdheden verder te delegeren en te laten subdelegeren aan vastbenoemde en contractuele ambtenaren die onderworpen zijn aan hun hiërarchisch gezag, op voorwaarde dat zij hiervan kennis geven;
Overwegende dat voor een doelmatige, klantvriendelijke en slagvaardige vervulling van de opdrachten, de delegatie van beslissings- en tekenbevoegdheden op operationeel vlak aan de ambtenaren-generaal onontbeerlijk is;
Overwegende dat het om dezelfde redenen aangewezen is voor de ambtenaren-generaal om de hun gedelegeerde bevoegdheden te subdelegeren, tot op het meest functionele niveau;
Overwegende dat de gedelegeerde beslissingen steeds genomen moeten worden binnen de perken en met inachtneming van de voorwaarden en nadere regels zoals vastgelegd in de desbetreffende reglementering die door de Brusselse Hoofdstedelijke Regering is uitgevaardigd,
Besluit :
```

### be-2025004846-gazette-article p-37c0be171ae4a9fcd4a1b6c9 (cited)

```text
Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering.
In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule "voor de Directeur-generaal, afwezig".
```

### be-2025004846-gazette-article p-d74425156ccc1559a29679c2 (context)

```text
Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal.
```

### be-2025004846-gazette-article p-ec4b87f3b5b69f56b0b19905 (context)

```text
Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.
De delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken.
```

## lk-683f8345-7219-4faf-9907-2b8b9d22f592

- inputSha256: `a1d868cfc0b05297427878214101ce1f5beb6212b1ffca9890221e41925f0a75`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-683f8345-7219-4faf-9907-2b8b9d22f592",
 "kind": "reference",
 "title": "Brussels compensation for shops affected by road works (ministerial decrees of 4 April 2019, arts. 3 and 5, and 18 June 2025, art. 3): the Director-General decides whether to grant or refuse the aid",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-6c8fe7553485afb497c37a37",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"
  },
  {
   "id": "e2",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-2ab4bbef3a0bc34d9536efa4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général."
  },
  {
   "id": "e3",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-38e1f34dccaab145f18c3283",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."
  },
  {
   "id": "e4",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."
  },
  {
   "id": "e5",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-61e0b2fe9401e92b4d4c3984",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."
  },
  {
   "id": "e6",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1df1cf17a6d90d8a1cdb4b28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."
  },
  {
   "id": "e7",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-0751ae05edb8f84ad187c0db",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."
  },
  {
   "id": "e8",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1b75a4eea255ee87f4f2f51e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."
  },
  {
   "id": "e9",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-fe2aa46caee05496187bbdf7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."
  },
  {
   "id": "e10",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-c6ee3ae67817e82cdcc296f0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."
  },
  {
   "id": "e11",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d762a05e2b1854400262cb36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;"
  },
  {
   "id": "e12",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:"
  },
  {
   "id": "e13",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-1205f5616da05ab6e96af28b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad."
  },
  {
   "id": "e14",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-f7e37c92bc722c863bc8fbd7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 1 juli 2025"
  },
  {
   "id": "e15",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met \" handelszaak \" wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt."
  },
  {
   "id": "e16",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw."
  },
  {
   "id": "e17",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering."
  },
  {
   "id": "e18",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule \"voor de Directeur-generaal, afwezig\"."
  },
  {
   "id": "e19",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d74425156ccc1559a29679c2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal."
  },
  {
   "id": "e20",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-ec4b87f3b5b69f56b0b19905",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.\nDe delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e21",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2a56dc71ccbbe0992e2ab35e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule \"Namens de Minister\"."
  },
  {
   "id": "e22",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-6ad281109c8b0f5e9f503074",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e23",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° de beslissing van toekenning of weigering van steun;"
  },
  {
   "id": "e24",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° de weigering van de aanvragen of van de vereffening van steun wegens niet-ontvankelijkheid of ongegrondheid;"
  },
  {
   "id": "e25",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°."
  }
 ],
 "actor": {
  "text": "The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.",
  "evidenceIds": [
   "e1",
   "e2",
   "e11"
  ]
 },
 "action": {
  "text": "Decides on granting or refusing the aid, and signs the decision and the related letters. This includes refusing an application for the aid or for its payment because it is inadmissible or unfounded. For refusals the 2019 decree says that there is no limit on the amount (art. 5); the 2025 decree says nothing about amounts.",
  "evidenceIds": [
   "e2",
   "e3",
   "e12",
   "e23",
   "e24",
   "e25"
  ]
 },
 "conditions": [
  {
   "text": "The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018). Such a business has fewer than ten full-time workers and a yearly turnover or balance sheet total of at most two million euro. Its main activity is selling products or offering services directly to consumers or small users, normally in a building.",
   "evidenceIds": [
    "e4",
    "e15",
    "e16"
   ]
  },
  {
   "text": "The same powers belong to the official who replaces the Director-General during a temporary absence (2019 decree, art. 8; 2025 decree, art. 5) and to all hierarchical superiors of the Director-General (2019 decree, art. 10; 2025 decree, art. 6). A replacement also signs with words that say that the Director-General is absent (2025 decree, art. 5).",
   "evidenceIds": [
    "e5",
    "e6",
    "e17",
    "e18",
    "e19"
   ]
  },
  {
   "text": "The Director-General may pass on all or part of these powers by a written act. Under the 2025 decree (art. 7) this can be to officials under the authority of the Director-General, and the act is sent to the ministers for the economy and for public works. Under the 2019 decree (art. 11) the act goes without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit.",
   "evidenceIds": [
    "e7",
    "e20"
   ]
  },
  {
   "text": "The Director-General signs in the name of the minister: \"Au nom du Ministre\" (2019 decree, art. 9), \"Namens de Minister\" (2025 decree, art. 4).",
   "evidenceIds": [
    "e8",
    "e21"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The minister for the economy keeps the right to take over a file (2019 decree, art. 12). Under the 2025 decree the minister for public works has that right as well (art. 8).",
   "evidenceIds": [
    "e9",
    "e22"
   ]
  }
 ],
 "timing": [
  {
   "text": "The decree of 4 April 2019 started on that day (art. 14).",
   "evidenceIds": [
    "e10"
   ]
  },
  {
   "text": "The decree of 18 June 2025 started on 2 July 2025, the day after its publication in the Belgian Official Gazette of 1 July 2025 (art. 9).",
   "evidenceIds": [
    "e13",
    "e14"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The decree of 18 June 2025 (NUMAC 2025004846) covers the same articles of the ordinance. It does not repeal the decree of 4 April 2019 and does not mention it. Whether the 2019 decree still applies beside it is UNKNOWN. An act of the Director-General of 25 March 2025 that passes on powers for aid to businesses is not archived.",
  "The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.",
  "Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.",
  "Of the 2019 decree only the French text is archived; of the 2025 decree only the Dutch text.",
  "Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to grant or refuse the aid.",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The decree of 18 June 2025 is now included, with its start date and the points where it differs from the decree of 4 April 2019."
 ],
 "authorityType": "LEGISLATION",
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2019-04-04",
   "evidenceIds": [
    "e10"
   ],
   "note": "Start of the 2019 decree (art. 14), published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN. The 2025 decree started on 2 July 2025."
  },
  "applicationUntil": {
   "status": "UNKNOWN",
   "note": "The decree of 18 June 2025 has no end date in its text and no repeal clause. Whether the 2019 decree ended when it started is UNKNOWN."
  },
  "verifiedOn": "2026-12-25"
 },
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c",
   "evidenceIds": [
    "e2"
   ],
   "note": "Atomic successor: the power to grant or refuse the aid."
  }
 ]
}
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-757c592bf15353b75c1f9f09 (context)

```text
Art. 4. Pour l'engagement et la liquidation des crédits affectés à l'exécution et à l'application des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (cited)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (context)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (context)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (context)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (context)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (context)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### be-2025004846-gazette-article p-5d9347c7312f7f1af1b54b40 (context)

```text
Artikel 1. Dit besluit is van toepassing op Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel, belast met de uitvoering van de bevoegdheden inzake economie, als bedoeld in artikel 6, § 1, VI, van de bijzondere wet tot hervorming der instellingen van 8 augustus 1980, zoals tot op heden gewijzigd.
```

### be-2025004846-gazette-article p-d762a05e2b1854400262cb36 (cited)

```text
Art. 2. Voor de toepassing van dit besluit wordt verstaan onder:
1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;
2° "de ordonnantie van 3 mei 2018": de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
3° "het besluit van 14 februari 2019": het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg.
```

### be-2025004846-gazette-article p-2d2e72f3654888c3226df1cd (context)

```text
Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:
1° de beslissing van toekenning of weigering van steun;
2° de vastlegging en de vereffening van kredieten ;
3° de weigering van de aanvragen of van de vereffening van steun wegens niet-ontvankelijkheid of ongegrondheid;
4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;
5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°.
```

### be-2025004846-gazette-article p-2a56dc71ccbbe0992e2ab35e (context)

```text
Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule "Namens de Minister".
```

### be-2025004846-gazette-article p-6ad281109c8b0f5e9f503074 (context)

```text
Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken.
```

### be-2025004846-gazette-article p-1205f5616da05ab6e96af28b (cited)

```text
Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad.
Brussel, 18 juni 2025.
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Economie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
E. VAN DEN BRANDT
```

### be-2025004846-gazette-article p-55f5f3e5999a7dc9452e9c67 (context)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/18/2025004846/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 juli 2025
JUSTEL - Geconsolideerde wetgeving
```

### be-2025004846-gazette-article p-f7e37c92bc722c863bc8fbd7 (cited)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 1 juli 2025
Numac : 2025004846
2025004846
```

### be-2025004846-gazette-article p-be477f84e6dfd3c3f42e51f7 (context)

```text
Gewestelijke Overheidsdienst Brussel
18 JUNI 2025. - Ministerieel besluit houdende delegatie van bevoegdheden en handtekeningen inzake de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel
De Minister van de Brusselse Hoofdstedelijke Regering belast met Economie,
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen, artikel 40, § 1;
Gelet op de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 18 juli 2000 tot regeling van haar werkwijze en tot regeling van de ondertekening van de akten van de Regering, de artikelen 5, 8°, en 10;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg;
Overwegende de ordonnantie van 4 april 2024 houdende de Codex van de openbare financiën van het Brussels Hoofdstedelijk Gewest;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 19 oktober 2006 betreffende de financiële actoren;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 21 maart 2018 houdende het administratief statuut en de bezoldigingsregeling van de ambtenaren van het Ministerie van het Brussels Hoofdstedelijk Gewest, de artikelen 23 en 24;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 12 november 2020 houdende delegatie van bevoegdheden, van tekenbevoegdheden en de aanwijzing van ordonnateurs bij de diensten van de Brusselse Hoofdstedelijke Regering;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 30 mei 2024 betreffende de administratieve en begrotingscontrole van de gewestelijke entiteit;
Overwegende dat de Ministers van de Brusselse Hoofdstedelijke Regering bepaalde van hun bevoegdheden kunnen delegeren aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel;
Overwegende dat de Ministers de ambtenaren-generaal kunnen machtigen om die bevoegdheden verder te delegeren en te laten subdelegeren aan vastbenoemde en contractuele ambtenaren die onderworpen zijn aan hun hiërarchisch gezag, op voorwaarde dat zij hiervan kennis geven;
Overwegende dat voor een doelmatige, klantvriendelijke en slagvaardige vervulling van de opdrachten, de delegatie van beslissings- en tekenbevoegdheden op operationeel vlak aan de ambtenaren-generaal onontbeerlijk is;
Overwegende dat het om dezelfde redenen aangewezen is voor de ambtenaren-generaal om de hun gedelegeerde bevoegdheden te subdelegeren, tot op het meest functionele niveau;
Overwegende dat de gedelegeerde beslissingen steeds genomen moeten worden binnen de perken en met inachtneming van de voorwaarden en nadere regels zoals vastgelegd in de desbetreffende reglementering die door de Brusselse Hoofdstedelijke Regering is uitgevaardigd,
Besluit :
```

### be-2025004846-gazette-article p-37c0be171ae4a9fcd4a1b6c9 (cited)

```text
Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering.
In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule "voor de Directeur-generaal, afwezig".
```

### be-2025004846-gazette-article p-d74425156ccc1559a29679c2 (context)

```text
Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal.
```

### be-2025004846-gazette-article p-ec4b87f3b5b69f56b0b19905 (context)

```text
Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.
De delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken.
```

## lk-7016b71a-2f4a-42a2-af92-000000000111

- inputSha256: `c789c4bc5ad483962d760e5b6639df2c9e1d5664a4d5b15de5b519100cb8627b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-7016b71a-2f4a-42a2-af92-000000000111",
 "kind": "threshold",
 "title": "VLAREBO Annex I, rubric 20.3.2 a): installations that produce or convert asbestos products, with industrial activities using asbestos, begun before 1 June 2015, are soil investigation category A up to and including 200 kW and category B above 200 kW",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b980c61055345a82d1d2f1a3",
   "versionId": "1540441",
   "versionStart": "2016-02-01",
   "versionEnd": "",
   "quote": "20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1° tot en met 200 kW A\n2° meer dan 200 kW B"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-a039d9ba1058e8421fee64fa",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "20.3.2.\nInrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na)\nindustriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1°\ntot en met 200 kW\nA\n2°\nmeer dan 200 kW\nB"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-cb728d0ab4e198c709a5925f",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-cb728d0ab4e198c709a5925f",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-cb728d0ab4e198c709a5925f",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-403138232dbe0e5bd7f90790",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-403138232dbe0e5bd7f90790",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-30d19601cf2c99135f1bf068",
   "versionId": "1310285",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-7c728a530bf1d49eef8e78a9",
   "versionId": "1553778",
   "versionStart": "2026-12-06",
   "versionEnd": "",
   "quote": "De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."
  },
  {
   "id": "e13",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-1a4a912de91de26c4547b4e0",
   "versionId": "1083008",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond."
  },
  {
   "id": "e14",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-d02055c93e3680c213b808b5",
   "versionId": "1319827",
   "versionStart": "2017-07-17",
   "versionEnd": "2999-12-31",
   "quote": "§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was."
  },
  {
   "id": "e15",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-e033ae280449003aa490cc21",
   "versionId": "1319827",
   "versionStart": "2017-07-17",
   "versionEnd": "2999-12-31",
   "quote": "§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd."
  },
  {
   "id": "e16",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-409966f54ae2115b642d6c8b",
   "versionId": "1248661",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."
  },
  {
   "id": "e17",
   "sourceId": "ovam-vlarem-i-annex1-2015-05-31",
   "sourceSha256": "56b2b8898157177d87d8f991ecfb2930fc365768f60eace550061f203546f1a8",
   "passageId": "p-4c0298685057ec030ad75702",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "20.3.2. Inrichtingen voor productie en\nomzetting van asbestproducten\n(zie ook rubriek 30.6)\na) industriële activiteiten waarbij\nasbest wordt gebruikt, met\neen geïnstalleerde totale\ndrijfkracht van:"
  }
 ],
 "actor": {
  "text": "The operator of a risk installation for the production and conversion of asbestos products, for industrial activities in which asbestos is used (Annex I, heading of rubric 20.3.2 and point a).",
  "evidenceIds": [
   "e1",
   "e2",
   "e11",
   "e12"
  ]
 },
 "action": {
  "text": "Must have an exploratory soil investigation carried out at its own cost, first at the time set by its category and then periodically: every twenty years in category A and every ten years in category B. The operator must also have one carried out when the installation closes.",
  "evidenceIds": [
   "e1",
   "e2",
   "e7",
   "e8",
   "e11",
   "e12",
   "e15"
  ]
 },
 "conditions": [
  {
   "text": "Operation of the installation began before 1 June 2015. Only then does the list in Annex I apply (art. 21, first paragraph, 1°).",
   "evidenceIds": [
    "e3",
    "e6"
   ]
  },
  {
   "text": "If operation began after 31 May 2015, column 8 of the classification list of art. 5.2.1, § 1, of the decree of 5 April 1995 applies instead (art. 21, first paragraph, 2°). This record says nothing about those installations.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "The rubric number is only indicative; a later change of the VLAREM I list does not affect the duties (Annex I, footnote 1).",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "These are not risk installations (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations and activities; the use of waste for a functional hardened surface on top of existing soil, if the waste is clearly distinguishable from the soil; and installations for soil remediation works whose certificate of conformity counts as a notification or environmental permit.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "The explanations, remarks and exceptions of the matching rubric in the VLAREM I list of 31 May 2015 also apply (Annex I, footnote 4). In the unofficial consolidation of that date, rubric 20.3.2 has no exception for point a); its heading only refers to rubric 30.6.",
   "evidenceIds": [
    "e10",
    "e17"
   ]
  }
 ],
 "timing": [
  {
   "text": "Category A: every twenty years. First periodic investigation (art. 62): before 31 December 2013 if operation began before 29 October 1995; before 31 December 2017 if it began between that date and the entry into force of VLAREBO; if it began later, within twelve years of the start, or within twenty years if the land had an exploratory soil investigation in the ten years before the start.",
   "evidenceIds": [
    "e7",
    "e12"
   ]
  },
  {
   "text": "Category B: every ten years. First periodic investigation (art. 61): before 31 December 2011 if operation began before 29 October 1995; before 31 December 2015 if it began between that date and the entry into force of VLAREBO; if it began later, within six years of the start, or within ten years if the land had an exploratory soil investigation in the ten years before the start.",
   "evidenceIds": [
    "e8",
    "e11"
   ]
  },
  {
   "text": "At closure: within ninety days of the closure, on the initiative and at the cost of the operator (Soil Decree, art. 122, §§ 1 and 2).",
   "evidenceIds": [
    "e7",
    "e8",
    "e14",
    "e15"
   ]
  },
  {
   "text": "At transfer of the risk land: on the initiative and at the cost of the transferor or the person mandated for the transfer, not of the operator as such (Soil Decree, art. 29).",
   "evidenceIds": [
    "e7",
    "e8",
    "e13"
   ]
  },
  {
   "text": "At bankruptcy of a trader or company that owns the risk land: on the initiative of the trustee in bankruptcy, who acts within sixty days of establishing that the bankrupt party owns risk land (Soil Decree, art. 123, § 1).",
   "evidenceIds": [
    "e7",
    "e8",
    "e16"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Total installed motive power up to and including 200 kW: category A. More than 200 kW: category B.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "limitations": [
  "The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM). The official text of that list is not archived.",
  "Point a) stands under the heading of rubric 20.3.2. The use of asbestos in an installation that does not produce or convert asbestos products does not fall under this row.",
  "The rubric number follows the VLAREM I list of 31 May 2015 and is only indicative (Annex I, footnote 1). The category still counts for installations whose operation began before 1 June 2015.",
  "The letters are soil investigation categories. They are not permit classes and do not mean that an activity with asbestos is allowed.",
  "Rubric 30.6 (mechanical working of objects that contain asbestos) and point e) of rubric 20.3.2 (treatment and processing of asbestos) are separate rows and are not stated here.",
  "The exemptions and further steps in the Soil Decree for transfer, closure and bankruptcy, the cases in which VLAREBO asks for no new investigation at a transfer (art. 64, § 1), and the definitions of temporary and mobile installations in the decree of 5 April 1995, are not restated here.",
  "The official publications of the acts behind the Codex versions are not archived.",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The record now states the start condition and exclusions of art. 21, the meaning of categories A and B, the investigation schedule and the operator as the person bound.",
  "Change on 25 December 2026: The title and the person bound now include the heading of rubric 20.3.2, and the record states who acts at closure, transfer and bankruptcy.",
  "Change on 25 December 2026: The record now states what rubric 20.3.2 of the VLAREM I list of 31 May 2015 contains, and names art. 64, § 1, of VLAREBO."
 ],
 "authorityType": "LEGISLATION",
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2026-12-06",
   "evidenceIds": [
    "e12"
   ],
   "note": "Start of the archived Codex Vlaanderen version of art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date. The change of art. 62 on that date concerns installations on the other classification list; the words on Annex I are the same as in the earlier version."
  },
  "applicationUntil": {
   "status": "OPEN_ENDED",
   "note": "The archived text shows no end date; later amendments not checked. A later version of art. 122 of the Soil Decree is archived without a start date; its §§ 1 and 2 have the same words."
  },
  "verifiedOn": "2026-12-25"
 }
}
```

### flemish-vlarebo-2007 p-a693cadb98dce66e578bebec (context)

```text
20.2.2. De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
1° 500 kg tot 2,5 ton per uur O
2° meer dan 2,5 ton per uur A
20.2.3. Het smelten van ferrometalen met een productiecapaciteit per dag van:
1° 1 ton tot en met 5 ton O
2° meer dan 5 ton tot en met 20 ton O
3° meer dan 20 ton A
20.2.4. Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a) voor lood en cadmium:
1° 20 kg tot en met 1 ton A, I
2° meer dan 1 ton tot en met 4 ton B, I
3° meer dan 4 ton B, I
b) voor andere metalen:
2° meer dan 0,5 ton tot en met 20 ton A
3° meer dan 20 ton A
20.2.5. De productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés B, I
20.2.6. Installaties voor de productie van ruwijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten, met een productiecapaciteit van 100.000 ton per jaar of meer. B, I
20.2.7. Installaties voor het smelten (met inbegrip van het legeren), het (vorm)gieten, walsen (koud- en warmwalsen), het trekken van non-ferrometalen, met uitzondering van edele metalen - inclusief terugwinningsproducten (affineren, vormgieten, enz.) - met een productiecapaciteit van 50.000 ton per jaar of meer. B, I
20.2.8. Productie van aluminium
1° productie van primair aluminium B, I
```

### flemish-vlarebo-2007 p-b980c61055345a82d1d2f1a3 (cited)

```text
2° productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B, I
20.2.9. Productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. B, I
20.2.10. Productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt B, I
20.3. Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. Installaties voor de productie van cement:
1° Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b) 1) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
c) 1) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer O
20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1° tot en met 200 kW A
2° meer dan 200 kW B
b) Fabricage van asbestcement niet begrepen in sub d) hierna B
c) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B
d) De winning van asbest of de fabricage van asbestproducten B
e) Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1° voor producten van asbestcement, met een jaarproductie van:
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-2bce739d5710eaf5a8053cb7 (context)

```text
B,I
20.3.
Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1.
Installaties voor de productie van cement:
1°
Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-a039d9ba1058e8421fee64fa (cited)

```text
O
2°
Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer
O
20.3.2.
Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a)
industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1°
tot en met 200 kW
A
2°
meer dan 200 kW
B
b)
Fabricage van asbestcement niet begrepen in sub d) hierna
B
c)
Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna
B
```

### flemish-vlarebo-2007 p-f7173ed1d6489edd21ff4997 (context)

```text
d)
De winning van asbest of de fabricage van asbestproducten
B
e)
Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1°
voor producten van asbestcement, met een jaarproductie van:
a)
minder dan 10.000 ton eindproducten
O
b)
10.000 ton eindproducten en meer
A
2°
voor remvoeringen, met een jaarproductie van:
a)
minder dan 25 ton eindproducten
O
b)
25 ton eindproducten en meer
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-soil-decree-2006 p-b87cdec89e56e0a08bd82462 (context)

```text
De bepalingen van artikel 13 tot en met 15 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-1a4a912de91de26c4547b4e0 (cited)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond.
```

### flemish-soil-decree-2006 p-2f68074c5652d1ca3cea9755 (context)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de exploitant naar aanleiding van de sluiting van een risico-inrichting.
```

### flemish-soil-decree-2006 p-4fdadd023277946bea214c77 (context)

```text
De bepalingen van artikel 54 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-d02055c93e3680c213b808b5 (cited)

```text
§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
```

### flemish-soil-decree-2006 p-e033ae280449003aa490cc21 (context)

```text
§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (context)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-soil-decree-2006 p-588b4b5b6e80eff19d825e68 (context)

```text
...
```

### flemish-soil-decree-2006 p-409966f54ae2115b642d6c8b (cited)

```text
§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
```

### flemish-soil-decree-2006 p-1bf364c815944e0491f4cc2e (context)

```text
§ 2. ...
```

### ovam-vlarem-i-annex1-2015-05-31 p-4966a958eee4a00e58a0adf7 (context)

```text
volledig is gelegen in
een industriegebied
2) meer dan 100 kW tot 2 A O
en met 500 kW,
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
c) 1) meer dan 1.000 kW, 1 M A P J O
wanneer de inrichting
volledig is gelegen in
een industriegebied
2) meer dan 500 kW, 1 M A P J O
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
2° Installaties voor de 1 M A P J O
```

### ovam-vlarem-i-annex1-2015-05-31 p-4c0298685057ec030ad75702 (cited)

```text
vervaardiging van cement met
een productiecapaciteit van
150.000 ton per jaar of meer
20.3.2. Inrichtingen voor productie en
omzetting van asbestproducten
(zie ook rubriek 30.6)
a) industriële activiteiten waarbij
asbest wordt gebruikt, met
een geïnstalleerde totale
drijfkracht van:
1° tot en met 200 kW 2 A
2° meer dan 200 kW 1 G,M A P J B
b) Fabricage van asbestcement 2 G B
niet begrepen in sub d) hierna
c) Productie van asbestpapier of 2 G B
asbestkarton niet begrepen in
sub d) hierna
d) De winning van asbest of de 1 G,M,X A P J, R B
fabricage van asbestproducten
e) Installaties voor de
```

### ovam-vlarem-i-annex1-2015-05-31 p-71d240da14eceee4bc5c2df5 (context)

```text
behandeling en de verwerking
van asbest en
asbesthoudende producten :
1° voor producten van
asbestcement, met een
jaarproductie van:
a) minder dan 10.000 ton 2 A,G O
eindproducten
b) 10.000 ton 1 G,M A P J A
eindproducten en meer
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 93/199
2° voor remvoeringen, met
een jaarproductie van:
a) minder dan 25 ton 2 A,G O
eindproducten
b) 25 ton eindproducten 1 G,M A P J A
en meer
3° alsmede- voor andere
toepassingsmogelijkheden
```

## lk-7016b71a-2f4a-42a2-af92-000000000112

- inputSha256: `afa6f86c097dfb4771edc1763858378370c09125dfff2552be39806c09620cd0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-7016b71a-2f4a-42a2-af92-000000000112",
 "kind": "reference",
 "title": "VLAREBO Annex I, rubric 20.3.2 b) to d): asbestos cement, paper and cardboard production, asbestos extraction and asbestos product manufacture, begun before 1 June 2015, are soil investigation category B",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b980c61055345a82d1d2f1a3",
   "versionId": "1540441",
   "versionStart": "2016-02-01",
   "versionEnd": "",
   "quote": "b) Fabricage van asbestcement niet begrepen in sub d) hierna B\nc) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B\nd) De winning van asbest of de fabricage van asbestproducten B"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-a039d9ba1058e8421fee64fa",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "b)\nFabricage van asbestcement niet begrepen in sub d) hierna\nB\nc)\nProductie van asbestpapier of asbestkarton niet begrepen in sub d) hierna"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-f7173ed1d6489edd21ff4997",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "d)\nDe winning van asbest of de fabricage van asbestproducten\nB"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-cb728d0ab4e198c709a5925f",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-cb728d0ab4e198c709a5925f",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-403138232dbe0e5bd7f90790",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-403138232dbe0e5bd7f90790",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-30d19601cf2c99135f1bf068",
   "versionId": "1310285",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."
  },
  {
   "id": "e12",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-1a4a912de91de26c4547b4e0",
   "versionId": "1083008",
   "versionStart": "2008-06-01",
   "versionEnd": "",
   "quote": "Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond."
  },
  {
   "id": "e13",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-d02055c93e3680c213b808b5",
   "versionId": "1319827",
   "versionStart": "2017-07-17",
   "versionEnd": "2999-12-31",
   "quote": "§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was."
  },
  {
   "id": "e14",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-e033ae280449003aa490cc21",
   "versionId": "1319827",
   "versionStart": "2017-07-17",
   "versionEnd": "2999-12-31",
   "quote": "§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd."
  },
  {
   "id": "e15",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-409966f54ae2115b642d6c8b",
   "versionId": "1248661",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."
  },
  {
   "id": "e16",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-a039d9ba1058e8421fee64fa",
   "versionId": "1356683",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "20.3.2.\nInrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)"
  },
  {
   "id": "e17",
   "sourceId": "ovam-vlarem-i-annex1-2015-05-31",
   "sourceSha256": "56b2b8898157177d87d8f991ecfb2930fc365768f60eace550061f203546f1a8",
   "passageId": "p-4c0298685057ec030ad75702",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "20.3.2. Inrichtingen voor productie en\nomzetting van asbestproducten\n(zie ook rubriek 30.6)\na) industriële activiteiten waarbij\nasbest wordt gebruikt, met\neen geïnstalleerde totale\ndrijfkracht van:\n1° tot en met 200 kW 2 A\n2° meer dan 200 kW 1 G,M A P J B\nb) Fabricage van asbestcement 2 G B\nniet begrepen in sub d) hierna\nc) Productie van asbestpapier of 2 G B\nasbestkarton niet begrepen in\nsub d) hierna\nd) De winning van asbest of de 1 G,M,X A P J, R B\nfabricage van asbestproducten"
  }
 ],
 "actor": {
  "text": "The operator of a risk installation for the production and conversion of asbestos products (heading of rubric 20.3.2), for: b) the manufacture of asbestos cement not covered by point d); c) the production of asbestos paper or asbestos cardboard not covered by point d); or d) the extraction of asbestos or the manufacture of asbestos products.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e11",
   "e16"
  ]
 },
 "action": {
  "text": "Must have an exploratory soil investigation carried out at its own cost, first at the time set for category B and then every ten years. The operator must also have one carried out when the installation closes.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e8",
   "e11",
   "e14"
  ]
 },
 "conditions": [
  {
   "text": "Operation of the installation began before 1 June 2015. Only then does the list in Annex I apply (art. 21, first paragraph, 1°).",
   "evidenceIds": [
    "e4",
    "e7"
   ]
  },
  {
   "text": "If operation began after 31 May 2015, column 8 of the classification list of art. 5.2.1, § 1, of the decree of 5 April 1995 applies instead (art. 21, first paragraph, 2°). This record says nothing about those installations.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "The rubric number is only indicative; a later change of the VLAREM I list does not affect the duties (Annex I, footnote 1).",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "These are not risk installations (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations and activities; the use of waste for a functional hardened surface on top of existing soil, if the waste is clearly distinguishable from the soil; and installations for soil remediation works whose certificate of conformity counts as a notification or environmental permit.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "The explanations, remarks and exceptions of the matching rubric in the VLAREM I list of 31 May 2015 also apply (Annex I, footnote 4). In the unofficial consolidation of that date, rubric 20.3.2 has no exception for points b), c) and d); its heading only refers to rubric 30.6.",
   "evidenceIds": [
    "e10",
    "e17"
   ]
  }
 ],
 "timing": [
  {
   "text": "Category B: every ten years. First periodic investigation (art. 61): before 31 December 2011 if operation began before 29 October 1995; before 31 December 2015 if it began between that date and the entry into force of VLAREBO; if it began later, within six years of the start, or within ten years if the land had an exploratory soil investigation in the ten years before the start.",
   "evidenceIds": [
    "e8",
    "e11"
   ]
  },
  {
   "text": "At closure: within ninety days of the closure, on the initiative and at the cost of the operator (Soil Decree, art. 122, §§ 1 and 2).",
   "evidenceIds": [
    "e8",
    "e13",
    "e14"
   ]
  },
  {
   "text": "At transfer of the risk land: on the initiative and at the cost of the transferor or the person mandated for the transfer, not of the operator as such (Soil Decree, art. 29).",
   "evidenceIds": [
    "e8",
    "e12"
   ]
  },
  {
   "text": "At bankruptcy of a trader or company that owns the risk land: on the initiative of the trustee in bankruptcy, who acts within sixty days of establishing that the bankrupt party owns risk land (Soil Decree, art. 123, § 1).",
   "evidenceIds": [
    "e8",
    "e15"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM). The official text of that list is not archived.",
  "The rubric number follows the VLAREM I list of 31 May 2015 and is only indicative (Annex I, footnote 1). The category still counts for installations whose operation began before 1 June 2015.",
  "The letters are soil investigation categories. They are not permit classes and do not mean that an activity with asbestos is allowed.",
  "Points b), c) and d) stay together because they have the same category and the same duty, and b) and c) are defined by what d) does not cover.",
  "Rubric 30.6 (mechanical working of objects that contain asbestos) and point e) of rubric 20.3.2 (treatment and processing of asbestos) are separate rows and are not stated here.",
  "The exemptions and further steps in the Soil Decree for transfer, closure and bankruptcy, the cases in which VLAREBO asks for no new investigation at a transfer (art. 64, § 1), and the definitions of temporary and mobile installations in the decree of 5 April 1995, are not restated here.",
  "The official publications of the acts behind the Codex versions are not archived.",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The record now states the start condition and exclusions of art. 21, the meaning of category B, the investigation schedule, the operator as the person bound and the words \"not covered by point d)\".",
  "Change on 25 December 2026: The person bound now includes the heading of rubric 20.3.2, and the record states who acts at closure, transfer and bankruptcy.",
  "Change on 25 December 2026: The record now states what rubric 20.3.2 of the VLAREM I list of 31 May 2015 contains, and names art. 64, § 1, of VLAREBO."
 ],
 "authorityType": "LEGISLATION",
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2024-02-12",
   "evidenceIds": [
    "e4"
   ],
   "note": "Start of the archived Codex Vlaanderen version of art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."
  },
  "applicationUntil": {
   "status": "OPEN_ENDED",
   "note": "The archived text shows no end date; later amendments not checked. A later version of art. 122 of the Soil Decree is archived without a start date; its §§ 1 and 2 have the same words."
  },
  "verifiedOn": "2026-12-25"
 }
}
```

### flemish-vlarebo-2007 p-a693cadb98dce66e578bebec (context)

```text
20.2.2. De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
1° 500 kg tot 2,5 ton per uur O
2° meer dan 2,5 ton per uur A
20.2.3. Het smelten van ferrometalen met een productiecapaciteit per dag van:
1° 1 ton tot en met 5 ton O
2° meer dan 5 ton tot en met 20 ton O
3° meer dan 20 ton A
20.2.4. Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a) voor lood en cadmium:
1° 20 kg tot en met 1 ton A, I
2° meer dan 1 ton tot en met 4 ton B, I
3° meer dan 4 ton B, I
b) voor andere metalen:
2° meer dan 0,5 ton tot en met 20 ton A
3° meer dan 20 ton A
20.2.5. De productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés B, I
20.2.6. Installaties voor de productie van ruwijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten, met een productiecapaciteit van 100.000 ton per jaar of meer. B, I
20.2.7. Installaties voor het smelten (met inbegrip van het legeren), het (vorm)gieten, walsen (koud- en warmwalsen), het trekken van non-ferrometalen, met uitzondering van edele metalen - inclusief terugwinningsproducten (affineren, vormgieten, enz.) - met een productiecapaciteit van 50.000 ton per jaar of meer. B, I
20.2.8. Productie van aluminium
1° productie van primair aluminium B, I
```

### flemish-vlarebo-2007 p-b980c61055345a82d1d2f1a3 (cited)

```text
2° productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B, I
20.2.9. Productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. B, I
20.2.10. Productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt B, I
20.3. Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. Installaties voor de productie van cement:
1° Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b) 1) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
c) 1) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer O
20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1° tot en met 200 kW A
2° meer dan 200 kW B
b) Fabricage van asbestcement niet begrepen in sub d) hierna B
c) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B
d) De winning van asbest of de fabricage van asbestproducten B
e) Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1° voor producten van asbestcement, met een jaarproductie van:
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-2bce739d5710eaf5a8053cb7 (context)

```text
B,I
20.3.
Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1.
Installaties voor de productie van cement:
1°
Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-a039d9ba1058e8421fee64fa (cited)

```text
O
2°
Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer
O
20.3.2.
Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a)
industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1°
tot en met 200 kW
A
2°
meer dan 200 kW
B
b)
Fabricage van asbestcement niet begrepen in sub d) hierna
B
c)
Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna
B
```

### flemish-vlarebo-2007 p-f7173ed1d6489edd21ff4997 (context)

```text
d)
De winning van asbest of de fabricage van asbestproducten
B
e)
Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1°
voor producten van asbestcement, met een jaarproductie van:
a)
minder dan 10.000 ton eindproducten
O
b)
10.000 ton eindproducten en meer
A
2°
voor remvoeringen, met een jaarproductie van:
a)
minder dan 25 ton eindproducten
O
b)
25 ton eindproducten en meer
```

### flemish-vlarebo-2007 p-e78024e88973c006c6f50e9b (context)

```text
A
3°
alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a)
minder dan 100 ton per jaar
O
b)
100 ton per jaar en meer
A
20.3.4.
De fabricage van glas:
1°
de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a)
4 ton tot en met 20 ton
O
b)
meer dan 20 ton
A
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-soil-decree-2006 p-b87cdec89e56e0a08bd82462 (context)

```text
De bepalingen van artikel 13 tot en met 15 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-1a4a912de91de26c4547b4e0 (cited)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond.
```

### flemish-soil-decree-2006 p-2f68074c5652d1ca3cea9755 (context)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de exploitant naar aanleiding van de sluiting van een risico-inrichting.
```

### flemish-soil-decree-2006 p-4fdadd023277946bea214c77 (context)

```text
De bepalingen van artikel 54 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-d02055c93e3680c213b808b5 (cited)

```text
§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
```

### flemish-soil-decree-2006 p-e033ae280449003aa490cc21 (context)

```text
§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (context)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-soil-decree-2006 p-588b4b5b6e80eff19d825e68 (context)

```text
...
```

### flemish-soil-decree-2006 p-409966f54ae2115b642d6c8b (cited)

```text
§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
```

### flemish-soil-decree-2006 p-1bf364c815944e0491f4cc2e (context)

```text
§ 2. ...
```

### ovam-vlarem-i-annex1-2015-05-31 p-4966a958eee4a00e58a0adf7 (context)

```text
volledig is gelegen in
een industriegebied
2) meer dan 100 kW tot 2 A O
en met 500 kW,
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
c) 1) meer dan 1.000 kW, 1 M A P J O
wanneer de inrichting
volledig is gelegen in
een industriegebied
2) meer dan 500 kW, 1 M A P J O
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
2° Installaties voor de 1 M A P J O
```

### ovam-vlarem-i-annex1-2015-05-31 p-4c0298685057ec030ad75702 (cited)

```text
vervaardiging van cement met
een productiecapaciteit van
150.000 ton per jaar of meer
20.3.2. Inrichtingen voor productie en
omzetting van asbestproducten
(zie ook rubriek 30.6)
a) industriële activiteiten waarbij
asbest wordt gebruikt, met
een geïnstalleerde totale
drijfkracht van:
1° tot en met 200 kW 2 A
2° meer dan 200 kW 1 G,M A P J B
b) Fabricage van asbestcement 2 G B
niet begrepen in sub d) hierna
c) Productie van asbestpapier of 2 G B
asbestkarton niet begrepen in
sub d) hierna
d) De winning van asbest of de 1 G,M,X A P J, R B
fabricage van asbestproducten
e) Installaties voor de
```

### ovam-vlarem-i-annex1-2015-05-31 p-71d240da14eceee4bc5c2df5 (context)

```text
behandeling en de verwerking
van asbest en
asbesthoudende producten :
1° voor producten van
asbestcement, met een
jaarproductie van:
a) minder dan 10.000 ton 2 A,G O
eindproducten
b) 10.000 ton 1 G,M A P J A
eindproducten en meer
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 93/199
2° voor remvoeringen, met
een jaarproductie van:
a) minder dan 25 ton 2 A,G O
eindproducten
b) 25 ton eindproducten 1 G,M A P J A
en meer
3° alsmede- voor andere
toepassingsmogelijkheden
```

## lk-a3b802ef-1f73-4246-a2e8-dea784f72702

- inputSha256: `d3afe3c3f8320d3c34d7480d3793e074370005ad920a8970d9b665fd30c46512`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-a3b802ef-1f73-4246-a2e8-dea784f72702",
 "kind": "reference",
 "title": "Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, art. 7): power of the Director-General to carry out the recovery of aid that must be paid back",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-6c8fe7553485afb497c37a37",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"
  },
  {
   "id": "e2",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1bf95df9c7645498b0f1d041",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant."
  },
  {
   "id": "e3",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1d1b5280e369e0b2e0b13704",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."
  },
  {
   "id": "e4",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."
  },
  {
   "id": "e5",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-61e0b2fe9401e92b4d4c3984",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."
  },
  {
   "id": "e6",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1df1cf17a6d90d8a1cdb4b28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."
  },
  {
   "id": "e7",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-0751ae05edb8f84ad187c0db",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."
  },
  {
   "id": "e8",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-1b75a4eea255ee87f4f2f51e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."
  },
  {
   "id": "e9",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-fe2aa46caee05496187bbdf7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."
  },
  {
   "id": "e10",
   "sourceId": "brussels-roadworks-delegation-ministerial-decree-2019-04-04",
   "sourceSha256": "ff0df0360598f44438dd44063f726fcf979ef7be5a88ce7fb63d9bda33d98faa",
   "passageId": "p-c6ee3ae67817e82cdcc296f0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."
  },
  {
   "id": "e11",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d762a05e2b1854400262cb36",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;"
  },
  {
   "id": "e12",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:"
  },
  {
   "id": "e13",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-1205f5616da05ab6e96af28b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad."
  },
  {
   "id": "e14",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-f7e37c92bc722c863bc8fbd7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 1 juli 2025"
  },
  {
   "id": "e15",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met \" handelszaak \" wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt."
  },
  {
   "id": "e16",
   "sourceId": "brussels-public-road-works-ordinance-2018-recopy-2026-12",
   "sourceSha256": "657295a9e1d5de45098b424a45f44bb19abad58a5150e83a6731b9d9e59de52f",
   "passageId": "p-3ae87e5cc3a63808568a17ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw."
  },
  {
   "id": "e17",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering."
  },
  {
   "id": "e18",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-37c0be171ae4a9fcd4a1b6c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule \"voor de Directeur-generaal, afwezig\"."
  },
  {
   "id": "e19",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-d74425156ccc1559a29679c2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal."
  },
  {
   "id": "e20",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-ec4b87f3b5b69f56b0b19905",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.\nDe delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e21",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2a56dc71ccbbe0992e2ab35e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule \"Namens de Minister\"."
  },
  {
   "id": "e22",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-6ad281109c8b0f5e9f503074",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken."
  },
  {
   "id": "e23",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;"
  },
  {
   "id": "e24",
   "sourceId": "be-2025004846-gazette-article",
   "sourceSha256": "d7189ba7d0ccd7f3718c632bc1df189b6e3d54fad1caf3b11e746641ce4d0075",
   "passageId": "p-2d2e72f3654888c3226df1cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°."
  }
 ],
 "actor": {
  "text": "The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.",
  "evidenceIds": [
   "e1",
   "e2",
   "e11"
  ]
 },
 "action": {
  "text": "Carries out the repayment of the aid and signs the related letters, without a limit on the amount.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The aid is the aid of art. 6, which also covers the conditions for repayment.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018). Such a business has fewer than ten full-time workers and a yearly turnover or balance sheet total of at most two million euro. Its main activity is selling products or offering services directly to consumers or small users, normally in a building.",
   "evidenceIds": [
    "e4",
    "e15",
    "e16"
   ]
  },
  {
   "text": "The same powers belong to the official who replaces the Director-General during a temporary absence (2019 decree, art. 8; 2025 decree, art. 5) and to all hierarchical superiors of the Director-General (2019 decree, art. 10; 2025 decree, art. 6). A replacement also signs with words that say that the Director-General is absent (2025 decree, art. 5).",
   "evidenceIds": [
    "e5",
    "e6",
    "e17",
    "e18",
    "e19"
   ]
  },
  {
   "text": "The Director-General may pass on all or part of these powers by a written act. Under the 2025 decree (art. 7) this can be to officials under the authority of the Director-General, and the act is sent to the ministers for the economy and for public works. Under the 2019 decree (art. 11) the act goes without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit.",
   "evidenceIds": [
    "e7",
    "e20"
   ]
  },
  {
   "text": "The Director-General signs in the name of the minister: \"Au nom du Ministre\" (2019 decree, art. 9), \"Namens de Minister\" (2025 decree, art. 4).",
   "evidenceIds": [
    "e8",
    "e21"
   ]
  },
  {
   "text": "The decree of 18 June 2025 names the power to set the further conditions for paying back the aid, and the related letters (art. 3, 4° and 5°). It does not name carrying out the recovery itself.",
   "evidenceIds": [
    "e12",
    "e23",
    "e24"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The minister for the economy keeps the right to take over a file (2019 decree, art. 12). Under the 2025 decree the minister for public works has that right as well (art. 8).",
   "evidenceIds": [
    "e9",
    "e22"
   ]
  }
 ],
 "timing": [
  {
   "text": "The decree of 4 April 2019 started on that day (art. 14).",
   "evidenceIds": [
    "e10"
   ]
  },
  {
   "text": "The decree of 18 June 2025 started on 2 July 2025, the day after its publication in the Belgian Official Gazette of 1 July 2025 (art. 9).",
   "evidenceIds": [
    "e13",
    "e14"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Whether the Director-General can still carry out the recovery since 2 July 2025, on the basis of the 2019 decree or of the wording of the 2025 decree, is UNKNOWN.",
  "Art. 86, § 3, of the ordinance applies the ordinance of 8 October 2015 on withholding and recovering subsidies; that ordinance was not read.",
  "The decree of 18 June 2025 (NUMAC 2025004846) covers the same articles of the ordinance. It does not repeal the decree of 4 April 2019 and does not mention it. Whether the 2019 decree still applies beside it is UNKNOWN. An act of the Director-General of 25 March 2025 that passes on powers for aid to businesses is not archived.",
  "The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.",
  "Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.",
  "Of the 2019 decree only the French text is archived; of the 2025 decree only the Dutch text.",
  "Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to carry out the recovery of the aid.",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The decree of 18 June 2025 is now included, with its start date and the points where it differs from the decree of 4 April 2019."
 ],
 "authorityType": "LEGISLATION",
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2019-04-04",
   "evidenceIds": [
    "e10"
   ],
   "note": "Start of the 2019 decree (art. 14), published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN. The 2025 decree started on 2 July 2025."
  },
  "applicationUntil": {
   "status": "UNKNOWN",
   "note": "The decree of 18 June 2025 has no end date in its text and no repeal clause. Whether the 2019 decree ended when it started is UNKNOWN."
  },
  "verifiedOn": "2026-12-25"
 },
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c",
   "evidenceIds": [
    "e2"
   ],
   "note": "Atomic successor: the power to carry out the recovery of the aid."
  }
 ]
}
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (context)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (context)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (context)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (context)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (context)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (context)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### be-2025004846-gazette-article p-5d9347c7312f7f1af1b54b40 (context)

```text
Artikel 1. Dit besluit is van toepassing op Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel, belast met de uitvoering van de bevoegdheden inzake economie, als bedoeld in artikel 6, § 1, VI, van de bijzondere wet tot hervorming der instellingen van 8 augustus 1980, zoals tot op heden gewijzigd.
```

### be-2025004846-gazette-article p-d762a05e2b1854400262cb36 (cited)

```text
Art. 2. Voor de toepassing van dit besluit wordt verstaan onder:
1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;
2° "de ordonnantie van 3 mei 2018": de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
3° "het besluit van 14 februari 2019": het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg.
```

### be-2025004846-gazette-article p-2d2e72f3654888c3226df1cd (context)

```text
Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:
1° de beslissing van toekenning of weigering van steun;
2° de vastlegging en de vereffening van kredieten ;
3° de weigering van de aanvragen of van de vereffening van steun wegens niet-ontvankelijkheid of ongegrondheid;
4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;
5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°.
```

### be-2025004846-gazette-article p-2a56dc71ccbbe0992e2ab35e (context)

```text
Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule "Namens de Minister".
```

### be-2025004846-gazette-article p-6ad281109c8b0f5e9f503074 (context)

```text
Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken.
```

### be-2025004846-gazette-article p-1205f5616da05ab6e96af28b (cited)

```text
Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad.
Brussel, 18 juni 2025.
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Economie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
E. VAN DEN BRANDT
```

### be-2025004846-gazette-article p-55f5f3e5999a7dc9452e9c67 (context)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/18/2025004846/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 juli 2025
JUSTEL - Geconsolideerde wetgeving
```

### be-2025004846-gazette-article p-f7e37c92bc722c863bc8fbd7 (cited)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 1 juli 2025
Numac : 2025004846
2025004846
```

### be-2025004846-gazette-article p-be477f84e6dfd3c3f42e51f7 (context)

```text
Gewestelijke Overheidsdienst Brussel
18 JUNI 2025. - Ministerieel besluit houdende delegatie van bevoegdheden en handtekeningen inzake de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel
De Minister van de Brusselse Hoofdstedelijke Regering belast met Economie,
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen, artikel 40, § 1;
Gelet op de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 18 juli 2000 tot regeling van haar werkwijze en tot regeling van de ondertekening van de akten van de Regering, de artikelen 5, 8°, en 10;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg;
Overwegende de ordonnantie van 4 april 2024 houdende de Codex van de openbare financiën van het Brussels Hoofdstedelijk Gewest;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 19 oktober 2006 betreffende de financiële actoren;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 21 maart 2018 houdende het administratief statuut en de bezoldigingsregeling van de ambtenaren van het Ministerie van het Brussels Hoofdstedelijk Gewest, de artikelen 23 en 24;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 12 november 2020 houdende delegatie van bevoegdheden, van tekenbevoegdheden en de aanwijzing van ordonnateurs bij de diensten van de Brusselse Hoofdstedelijke Regering;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 30 mei 2024 betreffende de administratieve en begrotingscontrole van de gewestelijke entiteit;
Overwegende dat de Ministers van de Brusselse Hoofdstedelijke Regering bepaalde van hun bevoegdheden kunnen delegeren aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel;
Overwegende dat de Ministers de ambtenaren-generaal kunnen machtigen om die bevoegdheden verder te delegeren en te laten subdelegeren aan vastbenoemde en contractuele ambtenaren die onderworpen zijn aan hun hiërarchisch gezag, op voorwaarde dat zij hiervan kennis geven;
Overwegende dat voor een doelmatige, klantvriendelijke en slagvaardige vervulling van de opdrachten, de delegatie van beslissings- en tekenbevoegdheden op operationeel vlak aan de ambtenaren-generaal onontbeerlijk is;
Overwegende dat het om dezelfde redenen aangewezen is voor de ambtenaren-generaal om de hun gedelegeerde bevoegdheden te subdelegeren, tot op het meest functionele niveau;
Overwegende dat de gedelegeerde beslissingen steeds genomen moeten worden binnen de perken en met inachtneming van de voorwaarden en nadere regels zoals vastgelegd in de desbetreffende reglementering die door de Brusselse Hoofdstedelijke Regering is uitgevaardigd,
Besluit :
```

### be-2025004846-gazette-article p-37c0be171ae4a9fcd4a1b6c9 (cited)

```text
Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering.
In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule "voor de Directeur-generaal, afwezig".
```

### be-2025004846-gazette-article p-d74425156ccc1559a29679c2 (context)

```text
Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal.
```

### be-2025004846-gazette-article p-ec4b87f3b5b69f56b0b19905 (context)

```text
Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.
De delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken.
```

## lk-cd341b92-185c-4512-a33d-6ec338d6e3e3

- inputSha256: `2b6c69b859087a8cae9f97dbde4033784870abb4afe2d1b50879ef2e9566f9b2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-cd341b92-185c-4512-a33d-6ec338d6e3e3",
 "kind": "obligation",
 "title": "VLAREBO art. 202: an organisation must meet fourteen cumulative conditions to be recognised, and to stay recognised, as a soil management organisation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;"
  },
  {
   "id": "e13",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;"
  },
  {
   "id": "e14",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;"
  },
  {
   "id": "e17",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;"
  },
  {
   "id": "e19",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;"
  },
  {
   "id": "e20",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;"
  },
  {
   "id": "e21",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-063c3a200428a00c97dc32d5",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :\na) een klachtenregister;"
  },
  {
   "id": "e22",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-15e4d207450cb8abac0a457b",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "14° op verzoek van de OVAM al de volgende gegevens ter beschikken stellen :\na) de informatie over verontreinigde gronden;\nb) de milieuhygiënische kwaliteit en het gebruik van de bodemmaterialen;\nc) het gebruik van bodemmaterialen als alternatief voor primaire oppervlaktedelfstoffen. De organisatie rapporteert daarover conform een code van goede praktijk. Als documenten door een geïnformatiseerd systeem worden opgemaakt, uitgereikt, ontvangen of bewaard, worden de gegevens die op informatiedragers geplaatst zijn, in een leesbare en verstaanbare vorm aan de OVAM bezorgd."
  },
  {
   "id": "e23",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-15e4d207450cb8abac0a457b",
   "versionId": "1520658",
   "versionStart": "2025-01-23",
   "versionEnd": "",
   "quote": "De grondige kennis, vermeld in het eerste lid, 4°, wordt aangetoond met academische diploma's, diploma's van het hoger onderwijs van het lange type of daarmee gelijkgestelde diploma's, uitgereikt in een lidstaat van de Europese Unie.\nDe ervaring, vermeld in het eerste lid, 5°, 7° en 8°, wordt aangetoond aan de hand van een curriculum vitae.\nDe grondige kennis, vermeld in het eerste lid, 6° en 8°, wordt aangetoond aan de hand van een curriculum vitae of aan de hand van een interview, afgenomen door en op verzoek van de OVAM."
  },
  {
   "id": "e24",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-3bb82f807dc8a41ac4a0ea77",
   "versionId": "1356660",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "6° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen dertig dagen na de erkenning een verzekering voor beroepsaansprakelijkheid zal sluiten als vermeld in artikel 202, eerste lid, 12°, respectievelijk artikel 203, eerste lid, 11°, en dat hij de OVAM van de gesloten polis op de hoogte zal brengen;"
  },
  {
   "id": "e25",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-3bb82f807dc8a41ac4a0ea77",
   "versionId": "1356660",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "8° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen drie maanden na de erkenning de personen, vermeld in artikel 202, eerste lid, 4° tot en met 8°, en artikel 203, eerste lid, 3° tot en met 7°, in dienst zal hebben;"
  },
  {
   "id": "e26",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-3bb82f807dc8a41ac4a0ea77",
   "versionId": "1356660",
   "versionStart": "2019-04-01",
   "versionEnd": "",
   "quote": "Om ontvankelijk te zijn, bevat de aanvraag tot erkenning minstens de volgende gegevens :"
  },
  {
   "id": "e27",
   "sourceId": "be-2024011752-gazette-article",
   "sourceSha256": "f58c4c90c0d2662f10b8e5e69de02fb0504d0504f9ca942b59150fab2ccc1aa8",
   "passageId": "p-e9085dc1a0384019ddddb983",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 22. In artikel 202, eerste lid, 1°, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 21 september 2018, wordt de zinsnede \"de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk en de stichtingen\" vervangen door de woorden \"het Wetboek van vennootschappen en verenigingen\"."
  },
  {
   "id": "e28",
   "sourceId": "be-2024011752-gazette-article",
   "sourceSha256": "f58c4c90c0d2662f10b8e5e69de02fb0504d0504f9ca942b59150fab2ccc1aa8",
   "passageId": "p-8d8f07ea7afab39e16e95b8b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 13 januari 2025"
  },
  {
   "id": "e29",
   "sourceId": "special-act-institutional-reform-1980-08-08",
   "sourceSha256": "66234c75f267d54160af07d88269af9e0117eb27b7faa297ea892ad29e1f5ffc",
   "passageId": "p-1fa46494327cc1183e91413e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."
  },
  {
   "id": "e30",
   "sourceId": "be-2024011752-gazette-article",
   "sourceSha256": "f58c4c90c0d2662f10b8e5e69de02fb0504d0504f9ca942b59150fab2ccc1aa8",
   "passageId": "p-c628374541e3c11e869dcf04",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 40. Artikel 5 en 13 treden in werking op 1 februari 2025."
  }
 ],
 "actor": {
  "text": "An organisation that wants to be recognised, or to stay recognised, as a soil management organisation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must meet all fourteen conditions of art. 202, first paragraph, both to obtain recognition and to keep it.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "1° It is a non-profit association under the Code of Companies and Associations.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "2° It is sufficiently representative of the sectors involved in the use of soil materials. This is so if two or more professional organisations that are sufficiently representative of the sectors involved in the use of excavated soil hold a seat on its board.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "3° Its only statutory purpose is to carry out the tasks that VLAREBO gives it, to study soil materials and to give information and advice about them. For its tasks it has a quality assurance system approved by OVAM.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "4° It employs one or more persons who together have thorough knowledge of soil science or geology, physics and chemistry.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "5° It employs one or more persons with at least three years of professional experience, in the six years before the application, in an environmental sector relevant to soil remediation or to the use of waste as a raw material.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "6° It employs one or more persons with thorough knowledge of the VLAREBO chapter on the use of soil materials.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "7° It employs one or more persons with the necessary experience in assessing sampling procedures and analysis results, and in assessing whether a technical report is workable in practice.",
   "evidenceIds": [
    "e8"
   ]
  },
  {
   "text": "8° It employs one or more persons with thorough knowledge and experience to guarantee the use of soil materials in line with that chapter.",
   "evidenceIds": [
    "e9"
   ]
  },
  {
   "text": "9° It meets a quality assurance system that lets it carry out its tasks correctly, including random site checks and registers open to the supervising authority: complaints; technical reports with its remarks; soil movement permissions; declarations of conformity of technical reports; soil management reports; and irregularities. The technical reports, permissions, declarations and soil management reports are kept for five years.",
   "evidenceIds": [
    "e21",
    "e12",
    "e13",
    "e14",
    "e15",
    "e16"
   ]
  },
  {
   "text": "10° It has a procedure to trace soil materials, also through a non-recognised interim storage site, soil cleaning centre or installation for dredged and clearance material.",
   "evidenceIds": [
    "e17"
   ]
  },
  {
   "text": "11° It has a procedure to draw up a closed volume balance for the soil and other materials released.",
   "evidenceIds": [
    "e18"
   ]
  },
  {
   "text": "12° It has professional liability insurance.",
   "evidenceIds": [
    "e19"
   ]
  },
  {
   "text": "13° Its directors and the persons who can bind it have their civil and political rights and have no criminal conviction for breaches of the environmental legislation of an EU Member State.",
   "evidenceIds": [
    "e20"
   ]
  },
  {
   "text": "14° At the request of OVAM it provides data on contaminated land, on the environmental quality and use of the soil materials, and on their use as an alternative to primary surface minerals. It reports on this under a code of good practice, and gives digital data to OVAM in a readable form.",
   "evidenceIds": [
    "e22"
   ]
  },
  {
   "text": "Proof: the knowledge of 4° is shown with academic diplomas, long-type higher education diplomas or equivalent diplomas issued in an EU Member State; the experience of 5°, 7° and 8° with a curriculum vitae; and the knowledge of 6° and 8° with a curriculum vitae or an interview held by and at the request of OVAM.",
   "evidenceIds": [
    "e23"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The conditions of 12° and of 4° to 8° can be met shortly after recognition, on the basis of an unconditional undertaking in the application (art. 205): the liability insurance of 12° within thirty days, with notice of the policy to OVAM, and the employment of the persons of 4° to 8° within three months.",
   "evidenceIds": [
    "e26",
    "e24",
    "e25"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The fourteen conditions stay in one record because the text makes them one cumulative test for the same organisation, with the same consequence.",
  "The rule binds only the soil management organisation itself, not a company that uses its services.",
  "The other contents of the application (art. 205) and the recognition procedure are not stated here.",
  "Art. 22 of the Flemish Government decree of 6 December 2024 changed only condition 1°: it replaced the reference to the Act of 27 June 1921 by the Code of Companies and Associations. The date of 23 January 2025 is the start of this wording as a whole. The other conditions may be older; their start dates were not checked.",
  "Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.",
  "Change on 25 December 2026: The record now states all fourteen conditions, the proof of knowledge and experience, and the two conditions that may be met shortly after recognition.",
  "Change on 25 December 2026: The start date of the current wording is now stated, with the amending decree of 6 December 2024 as source. The timing names the numbers of the conditions that may be met shortly after recognition."
 ],
 "authorityType": "LEGISLATION",
 "legalValidity": {
  "applicationFrom": {
   "status": "KNOWN",
   "value": "2025-01-23",
   "evidenceIds": [
    "e27",
    "e28",
    "e29",
    "e30"
   ],
   "note": "The decree was published on 13 January 2025. It sets its own start date only for its arts. 5 and 13 (art. 40), so the rest applies from the tenth day after publication (art. 84, 2°, of the Special Act of 8 August 1980)."
  },
  "applicationUntil": {
   "status": "OPEN_ENDED",
   "note": "The archived text shows no end date; later amendments not checked."
  },
  "verifiedOn": "2026-12-25"
 }
}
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

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (cited)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-15e4d207450cb8abac0a457b (context)

```text
14° op verzoek van de OVAM al de volgende gegevens ter beschikken stellen :
a) de informatie over verontreinigde gronden;
b) de milieuhygiënische kwaliteit en het gebruik van de bodemmaterialen;
c) het gebruik van bodemmaterialen als alternatief voor primaire oppervlaktedelfstoffen. De organisatie rapporteert daarover conform een code van goede praktijk. Als documenten door een geïnformatiseerd systeem worden opgemaakt, uitgereikt, ontvangen of bewaard, worden de gegevens die op informatiedragers geplaatst zijn, in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
De grondige kennis, vermeld in het eerste lid, 4°, wordt aangetoond met academische diploma's, diploma's van het hoger onderwijs van het lange type of daarmee gelijkgestelde diploma's, uitgereikt in een lidstaat van de Europese Unie.
De ervaring, vermeld in het eerste lid, 5°, 7° en 8°, wordt aangetoond aan de hand van een curriculum vitae.
De grondige kennis, vermeld in het eerste lid, 6° en 8°, wordt aangetoond aan de hand van een curriculum vitae of aan de hand van een interview, afgenomen door en op verzoek van de OVAM.
```

### flemish-vlarebo-2007 p-cee1ee24391133d50df32770 (context)

```text
§ 1. Het bedrag van de retributie voor specifieke informatie als vermeld in artikel 19 is gelijk aan de kosten voor het verstrekken van de gevraagde informatie en wordt bepaald door de OVAM na de beoordeling van de ontvankelijkheid van de vraag tot maatwerk.
```

### flemish-vlarebo-2007 p-6cdc4d9b8c3dd0ff4abba97f (context)

```text
De aanvraag om erkend te worden als bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum of inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 202 en 203, wordt met een aangetekende brief gericht aan de minister, op het adres van de OVAM.
```

### flemish-vlarebo-2007 p-3bb82f807dc8a41ac4a0ea77 (cited)

```text
Om ontvankelijk te zijn, bevat de aanvraag tot erkenning minstens de volgende gegevens :
1° de statuten van de rechtspersoon;
2° de namen van de natuurlijke personen die de rechtspersoon aangesteld heeft als verantwoordelijke personen;
3° een kopie van de diploma's, vermeld in artikel 202, tweede lid, respectievelijk artikel 203, tweede lid;
4° een curriculum vitae van de personen die over de kennis en de ervaring, vermeld in artikel 202, eerste lid, 4° tot en met 8°, respectievelijk artikel 203, eerste lid, 3° tot en met 7°, beschikken, waaruit die kennis en ervaring blijkt;
5° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij de gegevens waarover hij zal beschikken, toegankelijk zal beheren;
6° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen dertig dagen na de erkenning een verzekering voor beroepsaansprakelijkheid zal sluiten als vermeld in artikel 202, eerste lid, 12°, respectievelijk artikel 203, eerste lid, 11°, en dat hij de OVAM van de gesloten polis op de hoogte zal brengen;
7° een recent getuigschrift van goed zedelijk gedrag van de personen, vermeld in artikel 202, eerste lid, 13°, respectievelijk artikel 203, eerste lid, 12° ;
8° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen drie maanden na de erkenning de personen, vermeld in artikel 202, eerste lid, 4° tot en met 8°, en artikel 203, eerste lid, 3° tot en met 7°, in dienst zal hebben;
9° wat de handelsverenigingen en de verenigingen zonder winstgevend oogmerk betreft : een recent attest waaruit blijkt dat de aanvrager aan zijn sociale en fiscale verplichtingen voldaan heeft;
10° wat de tussentijdse opslagplaatsen, grondreinigingscentra en inrichtingen voor de opslag en behandeling van bagger- en ruimingsspecie betreft : een beschrijving van de infrastructuur en de installaties, vermeld in artikel 203, eerste lid, 14°.
```

### flemish-vlarebo-2007 p-a18301da070935ccab377765 (context)

```text
De aanvragen tot erkenning als bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum of inrichting voor de opslag en behandeling van bagger- en ruimingsspecie worden volgens de volgende procedure behandeld :
1° de OVAM stuurt binnen dertig dagen na de datum van de ontvangst van de aanvraag een ontvangstbewijs naar de aanvrager, waarbij ze zich ook uitspreekt over de ontvankelijkheid van de aanvraag;
2° de OVAM verklaart de aanvraag ontvankelijk of verzoekt om de nodige aanvullingen. Als de OVAM niet binnen de termijn, vermeld in punt 1°, om aanvullingen heeft verzocht, wordt de aanvraag geacht ontvankelijk te zijn. Als de OVAM binnen de termijn, vermeld in punt 1°, om aanvullingen verzoekt, wordt de aangevulde aanvraag opnieuw met een aangetekende brief naar de OVAM gestuurd. De OVAM stuurt binnen dertig dagen na de datum van de ontvangst van de aangevulde aanvraag het ontvangstbewijs naar de aanvrager, waarbij de OVAM zich ook uitspreekt over de ontvankelijkheid van de aangevulde aanvraag;
3° de OVAM onderzoekt de ontvankelijke aanvraag en stuurt die samen met haar advies binnen negentig dagen na de datum van het ontvangstbewijs van de ontvankelijke aanvraag naar de minister;
4° de minister neemt binnen honderdtwintig dagen na de datum van het ontvangstbewijs van de ontvankelijke aanvraag een beslissing over de erkenning;
5° binnen honderdvijftig dagen na de datum van het ontvangstbewijs van de ontvankelijke aanvraag betekent de OVAM de beslissing over de erkenning met een aangetekende brief aan de aanvrager. De beslissing over de erkenning wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### be-2024011752-gazette-article p-fbc2b5719b0b54d2419da96d (context)

```text
Art. 21. In artikel 200 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 21 september 2018, wordt de zinsnede "artikel 173/1, § 2" vervangen door de zinsnede "artikel 173/1, § 1, tweede lid".
```

### be-2024011752-gazette-article p-e9085dc1a0384019ddddb983 (cited)

```text
Art. 22. In artikel 202, eerste lid, 1°, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 21 september 2018, wordt de zinsnede "de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk en de stichtingen" vervangen door de woorden "het Wetboek van vennootschappen en verenigingen".
```

### be-2024011752-gazette-article p-eee269ebc6eea478568d15c1 (context)

```text
Art. 23. In artikel 217 van hetzelfde besluit wordt het tweede lid opgeheven.
```

### be-2024011752-gazette-article p-8d8f07ea7afab39e16e95b8b (cited)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 13 januari 2025
Numac : 2024011752
2024011752
```

### be-2024011752-gazette-article p-c6d709db22fc586d237a17aa (context)

```text
Vlaamse overheid
6 DECEMBER 2024. - Besluit van de Vlaamse Regering tot wijziging van het VLAREBO-besluit van 14 december 2007, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en het VLAREL van 19 november 2010
Voor de raadpleging van de tabel, zie beeld
6 DECEMBER 2024. - Besluit van de Vlaamse Regering tot wijziging van het VLAREBO-besluit van 14 december 2007, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en het VLAREL van 19 november 2010
Rechtsgronden
Dit besluit is gebaseerd op:
- de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
- het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, artikel 5.6.2, zesde lid, en artikel 5.6.3, eerste en derde lid, ingevoegd bij het decreet van 25 april 2014, artikel 5.6.5, tweede lid, ingevoegd bij het decreet van 25 april 2014 en gewijzigd bij het decreet van 8 december 2017, artikel 16.1.2, 1°, f), ingevoegd bij het decreet van 21 december 2007, en artikel 16.4.27, derde lid, ingevoegd bij het decreet van 21 december 2007 en gewijzigd bij het decreet van 8 juni 2018;
- het Bodemdecreet van 27 oktober 2006, artikel 2, 9°, artikel 5, § 4, artikel 15, artikel 28, § 2, en artikel 38, § 2, vervangen bij het decreet van 8 december 2017, artikel 48, artikel 51, gewijzigd bij het decreet van 28 maart 2014, artikel 57, artikel 63, § 1, derde lid, en artikel 63, § 2, tweede lid, vervangen bij het decreet van 12 december 2008, artikel 66, artikel 71, § 3, artikel 95, § 2, tweede lid, artikel 98, derde lid, vervangen bij het decreet van 28 maart 2014, artikel 104, § 2, 3°, artikel 109, § 2, 3°, artikel 115, § 4, eerste lid, 2°, artikel 122, § 3, het laatst gewijzigd bij het decreet van 30 juni 2017, artikel 122, § 4, derde lid, vervangen bij het decreet van 12 december 2008, artikel 138, § 1, het laatst gewijzigd bij het decreet van 8 december 2017, artikel 138, § 2, eerste lid, en artikel 139, § 2, gewijzigd bij het decreet van 8 december 2017, artikel 152, artikel 155, § 3, artikel 161bis, ingevoegd bij het decreet van 17 mei 2024, en artikel 162, § 1;
- het decreet van 28 maart 2014 tot wijziging van diverse bepalingen van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, artikel 56 en 66.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor de begroting, heeft zijn akkoord gegeven op 3 juni 2024.
- De Minaraad heeft bij brief van 24 juli 2024 meegedeeld geen advies te geven over het besluit.
- De Sociaal-Economische Raad van Vlaanderen heeft bij brief van 1 juli 2024 meegedeeld geen advies te geven over het besluit.
- De Raad van State heeft advies nr. 77.094/16 gegeven op 28 oktober 2024, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- de verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de de-minimissteun;
- de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof;
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

### be-2024011752-gazette-article p-0c4fb1974089cfbac02a41be (context)

```text
Art. 39. In bijlage 17 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 18 maart 2016, wordt in de tabel de rij
Inhoudelijk vertrouwd raken met de bestaande standaardprocedures zodat de verschillende bodemonderzoeken en projecten correct kunnen worden uitgevoerd en gerapporteerd:
1° standaardprocedure 'beschrijvend bodemonderzoek';
2° standaardprocedure 'oriënterend en beschrijvend bodemonderzoek';
3° standaardprocedure 'bodemsaneringsproject';
4° standaardprocedure 'beperkt bodemsaneringsproject';
5° standaardprocedure 'bodemsaneringswerken, eindevaluatieonderzoek en nazorg'.
vervangen door de rij
Inhoudelijk vertrouwd raken met de bestaande standaardprocedures zodat de verschillende bodemonderzoeken en projecten correct kunnen worden uitgevoerd en gerapporteerd:
1° de standaardprocedure 'beschrijvend bodemonderzoek';
2° de standaardprocedure 'oriënterend en beschrijvend bodemonderzoek';
3° de standaardprocedure 'bodemsaneringsproject';
4° de standaardprocedure 'beperkt bodemsaneringsproject';
5° de standaardprocedure 'bodemsaneringswerken, eindevaluatieonderzoek en nazorg';
6° de standaardprocedure `gasolietankgerelateerd bodemonderzoek';
7° de standaardprocedure, vermeld in artikel 82octies van het Bodemdecreet.
".
HOOFDSTUK 4. - Slotbepalingen
```

### be-2024011752-gazette-article p-c628374541e3c11e869dcf04 (cited)

```text
Art. 40. Artikel 5 en 13 treden in werking op 1 februari 2025.
```

### be-2024011752-gazette-article p-2553059addb079629332663d (context)

```text
Art. 41. De minister, bevoegd voor de omgeving, is belast met de uitvoering van dit besluit.
Brussel, 6 december 2024.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```


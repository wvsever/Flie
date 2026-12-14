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
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b

- inputSha256: `2328f67c07de0da2585093fa4b3429f80c7e62217698c772920e738e9fb4717d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b",
 "kind": "obligation",
 "title": "E-level calculation scope for building extensions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-73851119b8901827a81f2cb6",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-73851119b8901827a81f2cb6",
   "versionId": "1465049",
   "versionStart": "2023-02-06",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-55c8933a5bc2911c750ed602",
   "versionId": "1545995",
   "versionStart": "2026-07-20",
   "versionEnd": "",
   "quote": "In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd."
  }
 ],
 "actor": {
  "text": "Party responsible for EPB calculation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Calculate E-level for the extension alone when qualifying enlargement occurs",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Extension, with or without prior demolition, adds one or more dwellings OR additional protected volume strictly above 800 m³.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Major energy renovation with extension above 800 m³ and exactly one dwelling in total: calculate E-level for the entire dwelling, with or without prior demolition.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Under the art. 9.1.17 §3 version from 20 July 2026, the joint E-level must comply with §1 of that article.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.11., publisher version 1465049; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.",
  "The 800 m³ boundary is strict; an extension of exactly 800 m³ without an additional dwelling does not meet the volume trigger. The art. 9.1.17 evidence is the version from 20 July 2026; verify earlier permit cohorts separately. General EPB scope and calculation annexes still require project-specific verification."
 ],
 "unresolvedReferences": [
  {
   "type": "DEPENDS_ON",
   "citation": "Energiebesluit art. 9.1.17 §1 and §3",
   "sourceId": "flemish-energy-decree-2010",
   "evidenceIds": [
    "e3"
   ],
   "note": "Select the applicable dated IER E-level target; no numerical target asserted."
  }
 ]
}
```

### flemish-energy-decree-2010 p-b86ba39bec7667f1b17f483d (context)

```text
§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPW-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent.
Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:
1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;
2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;
3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd.
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-73851119b8901827a81f2cb6 (cited)

```text
§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw.
In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid.
```

### flemish-energy-decree-2010 p-237b3b389fd04c82cfec5ed2 (context)

```text
De databank voor energiegebruik en energieproductie kan de volgende gegevens of categorieën van gegevens bevatten:
1° ligging van gebouwen;
2° de jaarlijkse aardgas- en elektriciteitsafname in gebouwen, afgenomen van het distributienet;
3° de jaarlijkse elektriciteits- en warmteproductie ten gevolge van verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
4° de jaarlijkse elektriciteitsinjectie in het distributienet door verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
5° de jaarlijkse energieconsumptie in gebouwen;
6° de jaarlijkse emissies ten gevolge van het energiegebruik in gebouwen;
7° de energieprestatiegegevens van een gebouw;
8° het bouwjaar van een gebouw;
9° de beschermde volumes en de bruikbare vloeroppervlakte van een gebouw;
10° de aanwezige verwarmingsinstallatie(s) en energieopwekkingsinstallatie(s) in een gebouw;
11° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties, waaronder type installatie en energiedrager;
12° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties uit toegekende premies;
13° de attesten en meldingen van de plaatsing, de keuring en het onderhoud van verwarmingsinstallaties of energieopwekkingsinstallaties;
14° het vestigingsnummer van ondernemingen;
15° het ondernemingsnummer van ondernemingen;
16° de naam van ondernemingen;
17° de sectorgegevens en NACE-code van ondernemingen.
```

### flemish-energy-decree-2010 p-22820a3f3b1e94d20399225b (context)

```text
Sport: sauna, zwembad 115 95 75 60
Technische ruimten 90 70 50 45
Gemeenschappelijk 90 90 90 60
Andere 130 120 110 80
Onbekend 130 110 90 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule, :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeis de E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eeis, fcf f de E-peil eis voor het functionele deel f, zoals in onderstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-55c8933a5bc2911c750ed602 (cited)

```text
§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid. In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd.
```

### flemish-energy-decree-2010 p-057c0ef4ec012298d977a8dd (context)

```text
§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister.
De minister kan nadere specificaties vastleggen voor de wijze waarop de karakteristieken van bestaande constructiedelen worden gestaafd.
```

## lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461

- inputSha256: `c7d50f5bad74df60de8733397cf2ea0fae8525d24b93cfb8fe4d6290154a781b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461",
 "kind": "obligation",
 "title": "Ordinary EPB renovation: thermal performance of changed components",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-934b696d12b08179bd6f16da",
   "versionId": "1414528",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "Bij de renovatie van een gebouw gelden de volgende EPB-eisen:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-934b696d12b08179bd6f16da",
   "versionId": "1414528",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-934b696d12b08179bd6f16da",
   "versionId": "1414528",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-934b696d12b08179bd6f16da",
   "versionId": "1414528",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d6b6c7e2cea067d78e571d59",
   "versionId": "1545998",
   "versionStart": "2026-07-20",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d6b6c7e2cea067d78e571d59",
   "versionId": "1545998",
   "versionStart": "2026-07-20",
   "versionEnd": "",
   "quote": "1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d6b6c7e2cea067d78e571d59",
   "versionId": "1545998",
   "versionStart": "2026-07-20",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-8e9d81d8ca86855053b497fa",
   "versionId": "1545999",
   "versionStart": "2026-07-20",
   "versionEnd": "",
   "quote": "De bestaande, niet herbouwde delen van gebouwen die vastgesteld zijn in de inventaris van het bouwkundige erfgoed worden vrijgesteld van de volgende eisen, vermeld in artikel 9.1.15 :"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-8e9d81d8ca86855053b497fa",
   "versionId": "1545999",
   "versionStart": "2026-07-20",
   "versionEnd": "",
   "quote": "1° het voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand, vermeld in bijlage VII die bij dit besluit is gevoegd, voor de gevelonderdelen die zichtbaar zijn vanaf de openbare weg;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-08a8560d341315166bbe3d52",
   "versionId": "1545995",
   "versionStart": "2026-07-20",
   "versionEnd": "",
   "quote": "Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:"
  }
 ],
 "actor": {
  "text": "Party responsible for building renovation",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Ensure new, renewed and newly insulated components satisfy maximum thermal transmittance or minimum thermal resistance in annex VII",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Ordinary building renovation within EPB scope; apply the default thermal requirement to new, renewed and post-insulated components, subject to the stated derogations.",
   "evidenceIds": [
    "e1",
    "e2",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "VEKA administrator-general may apply art. 9.1.17 on a motivated request where all indoor-climate generators are replaced and less than 75% of existing and new exterior-envelope separating structures are insulated, or at least 75% are insulated and generators were replaced at most five years earlier.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "Art. 9.1.23 version from 20 July 2026: existing non-rebuilt parts of renovations of protected monuments and existing buildings within protected cultural-historical landscapes, townscapes or village views: renewed and post-insulated components other than roofs and floors are exempt from Annex VII maximum U/minimum R values. Roof/floor derogation may be granted where compliance would unacceptably change character or appearance.",
   "evidenceIds": [
    "e5",
    "e6",
    "e7"
   ]
  },
  {
   "text": "Art. 9.1.24 version from 20 July 2026: existing non-rebuilt parts of inventoried architectural heritage are exempt from this U/R requirement for facade components visible from the public road.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  },
  {
   "text": "Major energy renovation of an EPW unit is governed by art. 9.1.17 in derogation from art. 9.1.15; use the relevant separate IER requirements.",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.1.15., publisher version 1414528; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.",
  "Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.",
  "Other requirements and exceptions in the rest of the article and annex must be assessed separately.",
  "Heritage exception evidence is dated 20 July 2026; earlier versions and permit transitions must be checked for historical projects. Annex VII numeric tables and other general scope/exemption rules not exhaustively assessed. Do not treat unknown exemption facts as false."
 ],
 "unresolvedReferences": [
  {
   "type": "DEPENDS_ON",
   "citation": "Energiebesluit Annex VII dated component tables",
   "sourceId": "flemish-energy-decree-2010",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "type": "DEPENDS_ON",
   "citation": "Energiebesluit arts. 9.1.17, 9.1.20–30 general scope, derogations and application procedure",
   "sourceId": "flemish-energy-decree-2010",
   "evidenceIds": [
    "e3",
    "e4",
    "e7",
    "e10"
   ],
   "note": "Verify applicable version and procedure, including art. 9.1.30 for individual roof/floor derogations; not automatic."
  }
 ]
}
```

### flemish-energy-decree-2010 p-66f868e1908a9c0c3965d05c (context)

```text
Bij nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte van meer dan 1000 m2, dient de bouwheer uiterlijk één maand na de indiening van de aanvraag voor een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen of na de melding een EPB-haalbaarheidsstudie in bij het VEKA.
Voor nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte kleiner dan 1000 m2 geldt de algemene haalbaarheidsstudie die voor het hele Vlaamse Gewest wordt opgesteld. De minister legt die algemene haalbaarheidsstudie vast.
```

### flemish-energy-decree-2010 p-934b696d12b08179bd6f16da (cited)

```text
Bij de renovatie van een gebouw gelden de volgende EPB-eisen:
1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;
2° het nieuw gebouwde toegevoegde deel, voldoet aan de eisen voor nieuwe gebouwen met dezelfde bestemming, vermeld in artikel 9.1.6 en artikel 9.1.7. Als een nieuw gebouwde residentiële ruimte alleen met bestaande ruimten in verbinding staat via bestaande verticale scheidingsconstructies waaraan niets vervangen, vernieuwd of verbouwd wordt, dan hoeft in die ruimte niet voldaan te worden aan :
a) de luchtafvoereisen, als de nieuw gebouwde residentiële ruimte een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte is;
b) de luchttoevoereisen, als de nieuw gebouwde residentiële ruimte een keuken, toilet, wasplaats, badkamer, droogplaats of analoge ruimte is; In geval van een uitbreiding in de hoogte wordt de oppervlakte van de verticale projectie onder deze uitbreiding als nieuw gebouwd toegevoegd deel beschouwd;
3° in de bestaande ruimten van EPW-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd. Die eis geldt niet voor keukens, toiletten, wasplaatsen, badkamers, droogplaatsen en analoge ruimten. In die bestaande ruimten van EPN-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd. Voor de toepassing van deze eis worden dakkoepels en andere transparante openingen in een plat dak of in een dak met helling kleiner dan 30° niet als vensters beschouwd;
4° de nieuw geplaatste installaties of de vernieuwde installaties voldoen aan de eisen voor technische installaties vermeld in bijlage XII.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen.
```

### flemish-energy-decree-2010 p-3c831183ca5d7ef40b54a881 (context)

```text
De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:
1° het netto geïnstalleerd thermisch vermogen, in MW, voor het warmte- of koudenet in totaliteit en opgesplitst volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
2° de netto productie van thermische energie, in TJ, geleverd aan het warmte- of koudenet in totaliteit en opgesplitst enerzijds volgens de vloeistof in warm water, stoom en koudetransportmedium en anderzijds volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
3° voor efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
4° voor niet-efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
5° de lengte van het warmte- of koudenet, in kilometer;
6° het aantal huishoudelijke en niet-huishoudelijke afnemers van thermische energie van het warmte of koudenet, zowel het totaal aantal als opgesplitst per warmte- of koudeleverancier.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (context)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (cited)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-decree-2010 p-8e9d81d8ca86855053b497fa (context)

```text
De bestaande, niet herbouwde delen van gebouwen die vastgesteld zijn in de inventaris van het bouwkundige erfgoed worden vrijgesteld van de volgende eisen, vermeld in artikel 9.1.15 :
1° het voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand, vermeld in bijlage VII die bij dit besluit is gevoegd, voor de gevelonderdelen die zichtbaar zijn vanaf de openbare weg;.
2° de luchttoevoereisen, vermeld in bijlage IX die bij dit besluit is gevoegd, in geval van residentiële gebouwen, en de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd, in geval van kantoor- en schoolgebouwen, gebouwen met een andere specifieke bestemming in de ruimten van woon-, kantoor- en schoolgebouwen en gebouwen met een andere specifieke bestemming waar alleen ramen die zichtbaar zijn vanaf de openbare weg, worden vervangen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die vastgesteld zijn in de inventaris van het bouwkundige erfgoed een vrijstelling van het S-peil.
```

### flemish-energy-decree-2010 p-ca8ed2c9cfb442a4f0c5532d (context)

```text
In afwijking van de waarden bij ontstentenis die voor een systeem van externe warmtelevering zijn geformuleerd, vermeld in artikel 9.1.10, 5°, 9.1.12/2, 9.1.12/3, en in punten 10.2.3.2, 10.3.3.4.2 van bijlage V, kan voor een EPB-eenheid die aangesloten is op een systeem van externe warmtelevering, gebruik gemaakt worden van waarden bepaald volgens door de minister vastgelegde regels.
In afwijking van het eerste lid en in afwijking van de waarden bij ontstentenis die voor een systeem van externe warmtelevering zijn geformuleerd, vermeld in artikel 9.1.10, 5°, 9.1.12/2, 9.1.12/3, en in punten 10.2.3.2, 10.3.3.4.2 van bijlage V, kan in het geval van gefaseerde uitbouw, voor één of meerdere EPB-eenheden die aangesloten zijn of worden op een systeem van externe warmtelevering, een afwijking worden aangevraagd om te worden beoordeeld met een detailberekening. Onder gefaseerde uitbouw wordt verstaan dat bepaalde delen van het systeem van externe warmtelevering pas gerealiseerd worden nadat de EPB-aangifte van de EPB-eenheid is ingediend, of desgevallend de eerste EPB-aangifte van de EPB-eenheden in de ontwikkeling, en uiterlijk binnen een termijn van drie jaar, die ingaat zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname, conform artikel 11.1.8, §1, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, van een EPB-eenheid die aangesloten is op het systeem van externe warmtelevering;
2° de beëindiging van de vergunnings- of meldingsplichtige werken of handelingen;
3° er is een periode van zes jaar verstreken na het verlenen van de omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding van de EPB-eenheid.
Met behoud van toepassing van het tweede lid worden bij de EPB-aangifte van elke EPB-eenheid waarop de afwijking van toepassing is, de volgende documenten voorgelegd :
1° een verwijzing naar het uniek nummer van de afwijking voor externe warmtelevering;
2° een contract van aansluiting met een clausule die de planning van aansluiting vastlegt binnen de uiterlijke termijn, vermeld in het tweede lid.
De minister kan nadere regels vastleggen voor de uitvoering en controle van deze maatregel.".
```

### flemish-energy-decree-2010 p-35a41aeef010376e9193425a (context)

```text
Voor EPW-eenheden in nieuw op te richten woongebouwen, bedraagt het S-peil, zoals berekend in overeenstemming met de bepalingen van bijlage XIII bij dit besluit, niet meer dan:
1° S31, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2018;
2° S28, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2022.
In afwijking van het eerste lid kan voor EPW-eenheden in nieuw op te richten woongebouwen waarvan het S-peil S29, S30 of S31 bedraagt, ook voldaan worden aan het S-peil als het E-peil niet meer bedraagt dan:
1° E25, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022 tot en met 31 december 2022;
2° E20, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
In beide gevallen, vermeld in het tweede lid, moeten de voorwaarden, vermeld in artikel 9.1.12/2, ook vervuld zijn. In het geval, vermeld in het tweede lid, 2°, moeten de voorwaarden, vermeld in artikel 9.1.12/4, tweede lid, ook vervuld zijn.
```

### flemish-energy-decree-2010 p-08a8560d341315166bbe3d52 (cited)

```text
§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:
1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:
a) het E-peil is niet hoger dan E90;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:
a) het E-peil is niet hoger dan E70;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:
a) het E-peil is niet hoger dan E60;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-6dacdbcb13c083f40cd39c3c (context)

```text
§2. Bij de ingrijpende energetische renovatie van kantoor- en schoolgebouwen gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015 :
1° het E-peil is niet hoger dan E90;
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
§2/1. Bij de ingrijpende energetische renovatie van EPN-eenheden gelden in afwijking van artikel 9.1.15, de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
1° het E-peil van EPN-eenheden met slechts één functioneel deel is niet hoger dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
Eeis, fct 2017 2018 2021 2022
Logeerfunctie 130 110 85 80
Kantoor 90 90 90 70
Onderwijs 90 90 90 65
Gezondheidszorg met verblijf 130 105 75 70
Gezondheidszorg zonder verblijf 130 110 90 75
Gezondheidszorg operatiezalen 105 80 60 60
Bijeenkomst hoge bezetting 130 100 75 75
Bijeenkomst lage bezetting 130 100 75 65
Bijeenkomst cafetaria/refter 120 100 75 65
Keuken 120 95 70 70
Handel 120 100 75 60
Sport: sporthal, sportzaal 115 85 60 60
Sport: fitness, dans 115 85 60 60
```


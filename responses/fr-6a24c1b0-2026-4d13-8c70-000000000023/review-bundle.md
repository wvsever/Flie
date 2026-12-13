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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 }
]
```

## lk-7d67a560-96d0-4bf9-847d-2d2765587650

- inputSha256: `dd58f1ece48fb50bcbab3433714349d5e286683b77a2385e9269745cdf38d231`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7d67a560-96d0-4bf9-847d-2d2765587650",
 "kind": "deadline",
 "title": "VLAREL art. 55, §§ 1/1, 2/1, 3 and 4 (lapse by law for laboratories and environmental experts, version in force from 1 January 2025 to 31 December 2026): a water laboratory's recognition for a subdomain lapses when the minister no longer sets that subdomain; the recognition of a noise and vibration expert, EIA (MER) expert, safety-report (VR) expert, EIA coordinator or environmental coordinator lapses after two consecutive calendar years without the full continuing training unless the competent division accepts force majeure; a soil remediation expert's recognition lapses after ninety consecutive days without at least one person with the required individual signing authority",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-703c7f8145ff1a2b35f861e6",
   "versionId": "",
   "versionStart": "2025-01-01",
   "versionEnd": "2026-12-31",
   "quote": "ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-a2f55c5bc4aae5cbaf3e09c5",
   "versionId": "",
   "versionStart": "2025-01-01",
   "versionEnd": "2026-12-31",
   "quote": "De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-4c0e5a6f5f41863bec3dea4a",
   "versionId": "",
   "versionStart": "2025-01-01",
   "versionEnd": "2026-12-31",
   "quote": "De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-74af18caec36e0f8648a9ff1",
   "versionId": "",
   "versionStart": "2025-01-01",
   "versionEnd": "2026-12-31",
   "quote": "vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-74af18caec36e0f8648a9ff1",
   "versionId": "",
   "versionStart": "2025-01-01",
   "versionEnd": "2026-12-31",
   "quote": "1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-74af18caec36e0f8648a9ff1",
   "versionId": "",
   "versionStart": "2025-01-01",
   "versionEnd": "2026-12-31",
   "quote": "2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-90bb5697c77a526a3d608f02",
   "versionId": "",
   "versionStart": "2025-01-01",
   "versionEnd": "2026-12-31",
   "quote": "De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."
  }
 ],
 "actor": {
  "text": "Water laboratories, noise and vibration experts, EIA and safety-report experts, EIA coordinators, environmental coordinators and soil remediation experts recognised under VLAREL.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5",
   "e6"
  ]
 },
 "action": {
  "text": "The recognition lapses by law, without a decision, in the listed cases; the competent division informs the person of the lapse.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "A water laboratory's recognition for a subdomain of a package lapses when the minister no longer sets that subdomain.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Experts under art. 6, 1°, c) (noise and vibration), d) (EIA), e) (safety report) and g) (EIA coordinator), and environmental coordinators, lose the recognition after two consecutive calendar years without the total required continuing-training hours.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "A soil remediation expert of type 1 or type 2 loses the recognition after ninety consecutive days without at least one person holding the individual signing authority for module 1 or module 2 respectively.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The training-based lapse does not occur when the competent division decides, on the holder's evidence, that force majeure prevented the training or test; it then sets a new term.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "The archived wording applies from 1 January 2025 to 31 December 2026.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Two consecutive calendar years; ninety consecutive days.",
   "evidenceIds": [
    "e3",
    "e5"
   ]
  }
 ],
 "limitations": [
  "Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.",
  "Art. 55, § 1 (lapse on the day the holder reports that it stops using the recognition) and §§ 2, 3 and 3/0 for technicians and airco-energy experts are in lk-86fe1719-b458-4464-8664-3f41dd6c894b; the suspension and lapse for an unpaid supervision fee (§ 2/2) is in lk-47315b62-9bf3-4f48-9df3-9829e368f487 (both from the part A research on VLAREL). §§ 2/3 and 2/4 (refrigeration technicians, flood-certificate experts) and the re-recognition rules for environmental coordinators recognised before 2000 or 2016 were read but not restated.",
  "The removal of the environmental coordinator from § 2/1 from 1 January 2027 matches the removal of the coordinator category by the decree of 1 October 2026 (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).",
  "Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.",
  "Successor wording (checked 10 December 2026 in the same saved Codex copy): the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes in the saved copy are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and that the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are no longer under § 2/1 but are still printed, after § 2/2 (corrected by Fable on 10 December 2026: an earlier note said they were gone). From 1 January 2027 the training-based lapse of § 2/1 names only experts under art. 6, 1°, c), d), e) and g) (passage p-40af349db8ce4902ccd16f5e: 'De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.'), so the claims about environmental coordinators end on 31 December 2026; §§ 1/1, 3 and 4 keep the same wording. No successor proposition was written because this proposition was rejected as concerning only laboratories, experts and coordinators a company hires; the removal of the coordinator is also recorded in lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde.",
  "Research proposition rejected by Fable; not legal advice and not an executable rule. It does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (context)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (context)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```


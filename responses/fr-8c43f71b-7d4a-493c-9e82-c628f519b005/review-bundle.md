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
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-0235126e-035f-4369-bd17-710737d820c2

- inputSha256: `ea198d720230c934ba2a095a071b5c7f13dad3e2af454b75ea6a46954ea670e9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0235126e-035f-4369-bd17-710737d820c2",
 "kind": "obligation",
 "title": "VLAREL arts. 6, 7°, b), 25/4, 32, § 2, 12°, and 53/9 with annex 22 (wording from 5 September 2016, 2 March 2025 and 1 January 2021): a refrigeration company (koeltechnisch bedrijf, under VLAREM II arts. 5.16.3.3, § 1bis, and 6.8.1.1) is recognised by right if it employs at least one recognised refrigeration technician and enough technicians for its expected volume of work, proves that the needed instruments and procedures are available, and has passed an inspection by a recognised inspection body that checks these conditions; the inspection body issues a certificate within one month; a company certified in another Belgian region or EEA state under art. 6 of Regulation (EU) 2015/2067 is also recognised by right",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-e9fe6adf8511efc897f52738",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "2026-12-10",
   "quote": "b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-97f81b3139c4262e6cef0788",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° minstens één erkende koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-97f81b3139c4262e6cef0788",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "2° voldoende erkende koeltechnici als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben om het verwachte activiteitenvolume te halen;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-97f81b3139c4262e6cef0788",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende koeltechnicus, vermeld in artikel 32, § 2, eerste lid, 7° ;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-97f81b3139c4262e6cef0788",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-526068b0af03f07f67f4407e",
   "versionId": "",
   "versionStart": "2025-03-02",
   "versionEnd": "2026-12-31",
   "quote": "12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-f92605f6a45319d2a2a29260",
   "versionId": "",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-f92605f6a45319d2a2a29260",
   "versionId": "",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-34f6a752ec9a67d05d67054f",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "8° de voor- en achternaam en het certificaatnummer van de koeltechnici;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-526068b0af03f07f67f4407e",
   "versionId": "",
   "versionStart": "2025-03-02",
   "versionEnd": "2026-12-31",
   "quote": "De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-51b97d46d0a78c39a0e3e32e",
   "versionId": "",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."
  }
 ],
 "actor": {
  "text": "A company that has refrigeration technicians install, maintain, repair or decommission stationary refrigeration installations or heat pumps with fluorinated gases (refrigeration company, art. 6, 7°, b)).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Employ at least one recognised refrigeration technician and enough of them for the expected activity, prove that the needed instruments and procedures are available, and pass an inspection by a recognised inspection body; the company is then recognised by right.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Alternatively, a company holding a valid certificate from another Belgian region or EEA state under art. 6 of Regulation 2015/2067 is recognised by right.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "The inspection body's monthly overview to the competent authority lists, among other data, the names and certificate numbers of the company's refrigeration technicians.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  },
  {
   "text": "The competent authority may have the use of the recognition as refrigeration technician or refrigeration company, and any installation, heat pump or refrigeration unit they worked on, checked at any time by a designated inspection body (art. 58/1, § 4, wording from 1 July 2024).",
   "evidenceIds": [
    "e11"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The inspection body issues the certificate within one month after a successful inspection.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "The recognition by right takes effect when its use is notified with the annex 19 identification data (which for a legal person include staff identification data and their recognitions).",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "VLAREM II art. 6.8.1.1 (existing proposition lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69) requires the employer of a technician doing installation, maintenance, repair or decommissioning to be a recognised refrigeration company; VLAREL sets how the company qualifies.",
  "Annex 19 identification data include national register numbers of natural persons; storing such data in Flie is a personal-data question outside this proposition.",
  "For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.",
  "Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.",
  "Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 7°, b), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 32, § 2, 12°, and the subparagraph on when that recognition by right takes effect keep the same wording in the art. 32 version from 1 January 2027 (passages p-e4bd613e027208511758215f, p-4e9e00198ad5a2a7f8c7170b and p-f3fa961199e40ec881d162ff), which only empties points 5° and 15° (environmental verifiers and coordinators) and drops the sentence on the coordinator's certificate. No successor proposition is needed because the quoted wording does not change.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (context)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (cited)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-68ecd8b3f86c39cf703d3649 (context)

```text
ART. 13/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° een natuurlijke persoon zijn;
2° voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
3° in het bezit zijn van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, f), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 2, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f);
4° ...
```

### flemish-vlarel-2010 p-06cb8a8db25aa51358e0f49c (context)

```text
ART. 25/3. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarde geldt voor een boorbedrijf als vermeld in artikel 6, 7°, a) :
1° voor elk operationeel boortoestel voor het uitvoeren van de werken in het kader van de gewenste erkenning een natuurlijke persoon in dienst hebben die aan minstens een van de volgende voorwaarden voldoet :
a) over minstens drie jaar praktische ervaring beschikken in het uitvoeren van werken in het kader van de gewenste erkenning, verworven binnen vijf jaar, voorafgaand aan de erkenningsaanvraag;
b) over een attest beschikken dat een algemene opleiding als vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg werd gevolgd binnen vijf jaar, voorafgaand aan de erkenningsaanvraag.
```

### flemish-vlarel-2010 p-97f81b3139c4262e6cef0788 (cited)

```text
ART 25/4. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
1° minstens één erkende koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben;
2° voldoende erkende koeltechnici als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende koeltechnicus, vermeld in artikel 32, § 2, eerste lid, 7° ;
4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden.
```

### flemish-vlarel-2010 p-44a5a9eaff3948a206206839 (context)

```text
ART 25/5. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) :
1° minstens één erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben;
2° voldoende erkende technici voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende technicus voor brandbeveiligingsapparatuur, vermeld in artikel 32, § 2, eerste lid, 8°.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (context)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (context)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-f92605f6a45319d2a2a29260 (cited)

```text
ART 53/9. (vanaf 2021-01-01)
De erkende keuringsinstelling, vermeld in artikel 6, 8° :
1° is geaccrediteerd als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, of behaalt die accreditatie binnen een termijn van een jaar, te rekenen vanaf de dag nadat de erkenning verkregen is;
2° wijst een of meer keurders aan die beschikken over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I of die over minstens drie jaar praktijkervaring in de koelsector beschikken;
3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit. Het certificaat bevat minstens de gegevens, vermeld in bijlage 24, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt de keuringsinstelling de instructies van de bevoegde afdeling. Het model van het certificaat wordt ter goedkeuring voorgelegd aan de de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;
4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn. Dat overzicht bevat minstens de gegevens, vermeld in bijlage 22, die bij dit besluit is gevoegd;
5° behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling;
6° moet, als daarom wordt verzocht door de bevoegde afdeling personeelsleden de mogelijkheid bieden om de keuring bij te wonen;
7° bewaart de keuringsrapporten minstens vijf jaar.
```

### flemish-vlarel-2010 p-a2159a9688e74fe7b131d156 (context)

```text
ART. 25. (vanaf 2021-07-10)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een laboratorium als vermeld in artikel 6, 5° :
1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken, gegeven op basis van de evaluatie van beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen die door een referentielaboratorium ter beschikking gesteld zijn en die door de aanvrager uitgevoerd zijn, of op basis van de evaluatie van een technische proef. De beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen of de technische proef zijn uitgevoerd volgens de methoden, vermeld in artikel 45. Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
a) in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd. Alleen de resultaten van ringtesten die georganiseerd zijn conform de voorwaarden, vermeld in bijlage 10/1, die bij dit besluit is gevoegd, komen in aanmerking voor evaluatie;
b) in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd;
2° voor ten minste één parameter per discipline waarvoor het laboratorium de erkenning aanvraagt, over een ISO/IEC 17025-accreditatie beschikken voor de te volgen methoden, vermeld in artikel 45. Als het laboratorium over een ISO/IEC 17025-accreditatie beschikt voor een parameter waarvoor het al een erkenning heeft verkregen en die deel uitmaakt van dezelfde discipline als de parameter waarvoor het de erkenning aanvraagt, wordt deze erkenningsvoorwaarde als vervuld beschouwd;
3° voor de overige parameters die het voorwerp uitmaken van de erkenningsaanvraag, beschikken over :
a) hetzij een ISO/IEC 17025-accreditatie voor de te volgen methoden, vermeld in artikel 45;
b) hetzij een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45.
In de volgende gevallen is het laboratorium vrijgesteld van de erkenningsvoorwaarde, vermeld in het eerste lid, 2° en 3°, a), op voorwaarde dat het beschikt over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45 :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend wil worden voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend wil worden voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend wil worden voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
De gunstige beoordeling, vermeld in het eerste lid, 1°, en 3°, b), en het tweede lid, mag niet ouder zijn dan één jaar, voorafgaand aan de datum van de indiening van de volledige erkenningsaanvraag.
Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat. De laboratoria waaraan de parameters worden uitbesteed, moeten erkend zijn voor de analyse van de desbetreffende parameters en moeten de analyses zelf uitvoeren.
```

### flemish-vlarel-2010 p-1a79116e49d42d1353fa1460 (context)

```text
8° ...;
9° ...;
10° het type van certificaat en de afgiftedatum van het certificaat;
11° in geval van een technicus als vermeld in artikel 6, 2°, e) tot en met i): het certificaatnummer.
BIJLAGE 19 (vanaf 2022-11-26)
Identificatiegegevens als vermeld in artikel 27, § 2, 1°, a), artikel 32, artikel 56/1, § 1 en artikel 58/3, § 1
1° in geval van een natuurlijke persoon :
a) de voor- en achternaam;
b) ...;
c) het rijksregisternummer of het BIS-nummer als men niet over een rijksregisternummer beschikt;
d) in voorkomend geval, de naam, de rechtsvorm, het ondernemingsnummer of het btw-nummer als men niet over een ondernemingsnummer beschikt en het adres van de werkgever;
e) de contactgegevens van de aanvrager;
f) als de erkenningsaanvraag uitgaat van een natuurlijke persoon die een zelfstandig beroep uitoefent : het ondernemingsnummer;
2° in geval van een rechtspersoon :
a) de naam;
b) de rechtsvorm van de rechtspersoon die de aanvraag indient of namens wie ze wordt ingediend;
c) het adres van de maatschappelijke zetel;
d) het ondernemingsnummer of het btw-nummer als de rechtspersoon niet over een ondernemingsnummer beschikt en in voorkomend geval het adres van de exploitatiezetel en het vestigingseenheidsnummer;
e) de identificatiegegevens van de personeelsleden en de erkenningen of beroepskwalificaties die ze bezitten;
f) de identificatiegegevens van de bestuurders.
```

### flemish-vlarel-2010 p-34f6a752ec9a67d05d67054f (cited)

```text
BIJLAGE 22 (vanaf 2022-11-26)
Lijst met minimumgegevens voor het overzicht van de koeltechnische bedrijven die met gunstig gevolg gekeurd zijn als vermeld in artikel 53/9, 4°
1° de naam van het bedrijf;
2° de rechtsvorm van het bedrijf;
3° het adres van de maatschappelijke zetel;
4° het ondernemingsnummer of het btw-nummer als de rechtspersoon niet over een ondernemingsnummer beschikt;
5° het telefoonnummer van het bedrijf;
6° het e-mailadres van het bedrijf;
7° de voor- en achternaam van de directeur van het bedrijf;
8° de voor- en achternaam en het certificaatnummer van de koeltechnici;
9° het erkenningsnummer dat toegekend wordt aan het bedrijf en de aanvangsdatum van de erkenning.
```

### flemish-vlarel-2010 p-fbce84dc3d40635021318e01 (context)

```text
ART 13/3. (vanaf 2023-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de deskundige overstromingsattest, vermeld in artikel 6, 1°, h):
1° een natuurlijke persoon zijn;
2° minstens een jaar erkend zijn als keurder en minstens honderd keuringen uitgevoerd hebben ter uitvoering van artikel 12/1 van het besluit van de Vlaamse Regering van 8 april 2011 houdende bepalingen van rechten en plichten van de exploitanten van een openbaar waterdistributienetwerk en hun klanten met betrekking tot de levering van water bestemd voor menselijke consumptie, de uitvoering van de saneringsverplichting voor de niet-aangesloten binneninstallatie en installaties voor tweedecircuitwater in onroerende goederen die niet aangesloten zijn of worden op het openbaar waterdistributienetwerk, en het algemeen waterverkoopreglement;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 25, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (context)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (cited)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-eec6b26d15613f505dd4f0a5 (context)

```text
ART. 58/2. (vanaf 2024-07-01)
Om aangewezen te worden als keuringsinstelling, moet een instelling aan de volgende voorwaarden voldoen :
1° een rechtspersoon zijn;
2° een of meer keurders aanwijzen die aan de volgende voorwaarden voldoen :
a) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1 : een erkenning als technicus vloeibare brandstof, of gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 1°,of 2°, bezitten en beschikken over minstens drie jaar praktijkervaring in de verwarmingssector;
b) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2 : een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°, bezitten;
c) in geval van een keuringsinstelling als vermeld in artikel 58/1, §3: een erkenning als stookolietechnicus als vermeld in artikel 32, §2, eerste lid, 4°, of een erkenning als milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als vermeld in artikel 6, 1°, a), bezitten;
d) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4 : een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I bezitten en beschikken over minstens drie jaar praktijkervaring in de koelsector;
3° in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1, voor de activiteiten, vermeld in artikel 58/1, § 1, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2, voor de activiteiten, vermeld in artikel 58/1, § 2, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, §3, voor de activiteiten, vermeld in artikel 58/1, §3, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4, voor de activiteiten, vermeld in artikel 58/1, § 4, geaccrediteerd zijn als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020, hetzij een bewijs leveren dat een aanvraag om die accreditatie te verkrijgen, aanvaard is door BELAC of een gelijkwaardig accreditatiesysteem.
de bevoegde afdeling wijst een keuringsinstelling aan voor een periode van maximaal vier jaar.
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk met betrekking tot de centrale stooktoestellen, gevoed met vloeibare brandstof, waarbij het totale aantal te besteden lesuren als richtwaarde geldt.
Het programma omvat minstens de volgende leerstof :
1° de kenmerken van de stookoliën;
2° toegepaste elektriciteit voor verwarmingstechnieken;
3° de technologie en de uitrusting van stookketels;
4° de verschillende types van oliebranders;
5° de onderdelen van een oliebrander;
```

## lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2

- inputSha256: `b1ba9f5ba4ba6ec19dd64a699dfbca3db3331cf85fd12e0b7608510b44bfa4af`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0344dcf5-87c4-4df9-9f93-2a8ce67143f2",
 "kind": "obligation",
 "title": "Omgevingshandhavingsbesluit annex 1, art. 28 (version from 1 April 2026): under Regulation (EU) No 517/2014 the failure of an operator of equipment subject to leak checks to keep records (quantity and type of F-gas, gas added, recovered, identity of the installing or servicing undertaking with certificate number, dates and results of checks, decommissioning measures), and the failure of operators and servicing undertakings to keep these records for at least five years, are administrative infringements; the list still refers to the repealed Regulation 517/2014, not to Regulation (EU) 2024/573",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-810553eaa6dabd9854b3228b",
   "versionId": "",
   "versionStart": "2026-04-01",
   "versionEnd": "",
   "quote": "Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006"
  },
  {
   "id": "e2",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-810553eaa6dabd9854b3228b",
   "versionId": "",
   "versionStart": "2026-04-01",
   "versionEnd": "",
   "quote": "6, lid 1 | Exploitanten van apparatuur die ingevolge artikel 4, lid 1, op lekken moet worden gecontroleerd, belasten zich voor elk hieronder vallend apparaat met het verrichten en bijhouden van registraties waarin de volgende informatie wordt gespecificeerd:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-810553eaa6dabd9854b3228b",
   "versionId": "",
   "versionStart": "2026-04-01",
   "versionEnd": "",
   "quote": "e) de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, gerepareerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat; f) de datums en resultaten van de volgens artikel 4, leden 1 tot en met 3, uitgevoerde controles;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-810553eaa6dabd9854b3228b",
   "versionId": "",
   "versionStart": "2026-04-01",
   "versionEnd": "",
   "quote": "a) de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde registraties; b) ondernemingen die de in lid 1, onder e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde registraties."
  },
  {
   "id": "e5",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-4e7edad199579e18abe6860c",
   "versionId": "",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "ART 3. (vanaf 2026-07-23)"
  },
  {
   "id": "e6",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-34fc72a794ef32b0eb20e226",
   "versionId": "",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-810553eaa6dabd9854b3228b",
   "versionId": "",
   "versionStart": "2026-04-01",
   "versionEnd": "",
   "quote": "ART 28. (vanaf 2026-04-01)"
  },
  {
   "id": "e8",
   "sourceId": "flemish-environmental-enforcement-government-decree-2025-05-23",
   "sourceSha256": "243711fd0d4249eca37cbc0b92cd8afdc6ceb13cf16da4cbf45776c67178a87b",
   "passageId": "p-810553eaa6dabd9854b3228b",
   "versionId": "",
   "versionStart": "2026-04-01",
   "versionEnd": "",
   "quote": "Tenzij de in lid 1 bedoelde registraties in een door de bevoegde autoriteiten van de lidstaten opgezette databank worden opgenomen, gelden de volgende regels"
  },
  {
   "id": "e9",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-bb6ddc02ae00df48cda1a69b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Verordening (EU) nr. 517/2014 wordt ingetrokken."
  },
  {
   "id": "e10",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-16d9ceef39b619d073b25fd1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X."
  },
  {
   "id": "e11",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-aedb66dee82941a2b87665ca",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"
  }
 ],
 "actor": {
  "text": "The operator of equipment that must be checked for leaks, and the undertaking that installs, services, maintains, repairs or decommissions it for the operator (for example an HVAC or refrigeration installer).",
  "evidenceIds": [
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Not keeping the F-gas records for each piece of equipment, or not keeping them (operator) or a copy (servicing undertaking) for at least five years, is listed as an infringement.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "The five-year retention rules of art. 6, lid 2 apply unless the records are entered in a database set up by the competent authorities of the Member States.",
   "evidenceIds": [
    "e8"
   ]
  },
  {
   "text": "Regulation (EU) 2024/573 repeals Regulation 517/2014 and says that references to the repealed regulation are read as references to itself, according to the correlation table in its annex X; its art. 7(1) holds the record-keeping duty of operators of equipment that must be checked for leaks under its art. 5(1). Whether that rule carries the infringement listed in annex 1, art. 28 over to art. 7 of Regulation 2024/573 is not settled (see limitations).",
   "evidenceIds": [
    "e9",
    "e10",
    "e11"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Annex version from 1 April 2026; art. 3 (version from 23 July 2026) lists Regulation (EU) 2024/573, which repeals Regulation 517/2014, as EU environmental regulation enforceable under the DABM.",
   "evidenceIds": [
    "e5",
    "e6",
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least five years' retention.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.",
  "Unresolved conflict for a human (the company and its advisor), recorded here with both readings. Annex 1, art. 28 of the enforcement decree names only Regulation (EU) No 517/2014 in each version of that article in the saved copy, while art. 3 of the decree lists Regulation (EU) 2024/573 and art. 37(1) of that regulation repeals 517/2014. Reading A: art. 37(5) of Regulation 2024/573 makes the reference to 517/2014 a reference to 2024/573, so failing to keep the records of its art. 7(1) (via the correlation table of annex X, which was not read here) is the infringement of annex 1, art. 28. Reading B: an infringement list is read strictly, so annex 1, art. 28 covers only duties under the repealed regulation, and a breach of art. 7 of 2024/573 is not listed there; whether it is an offence under title XVI DABM was not researched. The saved texts do not settle which reading a Belgian court or the enforcing authority follows. The default stays unknown; Flie must show both readings, not pick one, and never block a worker or claim compliance on either. The correlation table and the exact wording and retention period of art. 7 of Regulation 2024/573 were not quoted here. The conflict should be recorded in the open-question register (not done in this change).",
  "Annex 3, points 19° and 20°, make local restoration authorities competent for both F-gas regulations for class 2/3 and non-classified installations.",
  "Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1 in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as the current version of that annex article. The authentic Gazette text, corrections and amendments after the archive date were not verified.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."
 ]
}
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e7f990a093b441861d91dbee (context)

```text
ART 27. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, § 1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
27, lid 1 | Elke onderneming verstrekt de Commissie en, door middel van een afschrift, de bevoegde instantie van de betrokken lidstaat voor elke gereguleerde stof en elke in bijlage II genoemde nieuwe stof jaarlijks uiterlijk op 31 maart de in de leden 2 tot en met 6 vermelde gegevens over het voorafgaande kalenderjaar.
27, lid 2 | Iedere producent verstrekt de volgende gegevens: a) zijn totale productie voor elke in lid 1 bedoelde stof; b) de in de Gemeenschap op de markt gebrachte of voor eigen rekening van de producent gebruikte geproduceerde hoeveelheden, gesplitst naar productie voor gebruik als grondstof, gebruik als technische hulpstof, of andere toepassingen; c) de productie om te voorzien in de behoeften voor essentiële analytische en laboratoriumtoepassingen in de Gemeenschap waarvoor overeenkomstig artikel 10, lid 6, vergunning is verleend; d) de productie om in de essentiële analytische en laboratoriumtoepassingen van de partijen waarvoor overeenkomstig artikel 10, lid 8, toestemming is verleend, te voorzien; e) in voorkomende geval, de toename van de productie waarvoor in verband met industriële rationalisering krachtens artikel 14, leden 2, 3 en 4, toestemming is verleend; f) de gerecycleerde, geregenereerde of vernietigde hoeveelheden onder vermelding van de bij de vernietiging gebruikte techniek, met inbegrip van de in artikel 3, punt 14, bedoelde als bijproduct geproduceerde en vernietigde hoeveelheden; g) de voorraden; h) de van en aan andere producenten in de Gemeenschap gekochte en verkochte hoeveelheden.
27, lid 3 | Iedere importeur verstrekt voor elke in lid 1 bedoelde stof de volgende gegevens: a) de in de Gemeenschap in het vrije verkeer gebrachte hoeveelheden, uitgesplitst naar invoer voor gebruik als grondstof of als technische hulpstof, voor essentiële analytische en laboratoriumtoepassingen waarvoor overeenkomstig artikel 10, lid 6, vergunning is verleend, voor gebruik voor quarantainedoeleinden en toepassingen voorafgaand aan het vervoer en voor vernietiging; Importeurs die gereguleerde stoffen voor vernietiging hebben ingevoerd, vermelden tevens voor elke stof de eindbestemming of eindbestemmingen, onder vermelding, voor elke eindbestemming, van de hoeveelheden van elke stof die daar afgeleverd zijn en van de naam en het adres van de vernietigingsinstallatie; b) de hoeveelheden die volgens andere douaneprocedures zijn ingevoerd, onder aparte vermelding van de soort douaneprocedure en het aangegeven gebruik; c) de hoeveelheden gebruikte in lid 1 bedoelde stoffen die voor recycling of voor regeneratie zijn ingevoerd; d) de voorraden; e) de van en aan andere ondernemingen in de Gemeenschap gekochte en verkochte hoeveelheden; f) het land van uitvoer.
27, lid 4 | Iedere exporteur verstrekt voor elke in lid 1 bedoelde stof de volgende gegevens: a) de hoeveelheden uitgevoerde stoffen, uitgesplitst naar uitvoer naar de verschillende landen van bestemming, en naar uitvoer voor gebruik als grondstof of als technische hulpstof, voor essentiële analytische en laboratoriumtoepassingen, voor kritische toepassingen en voor toepassingen voor quarantainedoeleinden en toepassingen voorafgaand aan het vervoer; b) de voorraden; c) de van en aan andere ondernemingen in de Gemeenschap gekochte en verkochte hoeveelheden; d) het land van bestemming.
27, lid 5 | Elke onderneming die gereguleerde stoffen vernietigt als bedoeld in lid 1 en niet onder lid 2 valt, verstrekt de volgende gegevens: a) de hoeveelheden van die stoffen die werden vernietigd, met inbegrip van de hoeveelheden die zich in producten of apparaten bevonden; b) de voorraden van die stoffen die wachten op vernietiging, met inbegrip van de hoeveelheden die zich in producten of apparaten bevinden; c) de bij de vernietiging gebruikte techniek.
27, lid 6 | Elke onderneming die gereguleerde stoffen als grondstof of als technische hulpstof gebruikt, verstrekt de volgende gegevens: a) de hoeveelheden van die stoffen die als grondstof of als technische hulpstof worden gebruikt; b) de voorraden van die stoffen; c) de betrokken methoden en emissies.
27, lid 7 | Elke producent of importeur die overeenkomstig artikel 10, lid 6, een vergunning heeft verkregen, deelt de Commissie en, door middel van een afschrift, de bevoegde instantie van de betrokken lidstaat jaarlijks vóór 31 maart voor alle stoffen waarvoor hij toestemming heeft verkregen mee waarvoor die zijn gebruikt, welke hoeveelheden hij het voorgaande jaar heeft gebruikt, welke hoeveelheden hij in voorraad heeft, gerecycleerd, geregenereerd of vernietigd heeft en welke hoeveelheden producten en apparaten die deze stoffen bevatten of nodig hebben hij op de communautaire markt gebracht en/of uitgevoerd heeft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-810553eaa6dabd9854b3228b (cited)

```text
ART 28. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006, en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
6, lid 1 | Exploitanten van apparatuur die ingevolge artikel 4, lid 1, op lekken moet worden gecontroleerd, belasten zich voor elk hieronder vallend apparaat met het verrichten en bijhouden van registraties waarin de volgende informatie wordt gespecificeerd: a) de hoeveelheid en het type geïnstalleerde gefluoreerde broeikasgassen; b) de hoeveelheden tijdens installatie, onderhoud en service of door lekkage toegevoegde gefluoreerde broeikasgassen; c) of de hoeveelheden geïnstalleerde gefluoreerde broeikasgassen gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf en, waar van toepassing, het certificeringsnummer; d) de hoeveelheid teruggewonnen gefluoreerde broeikasgassen; e) de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, gerepareerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat; f) de datums en resultaten van de volgens artikel 4, leden 1 tot en met 3, uitgevoerde controles; g) indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gefluoreerde broeikasgassen terug te winnen en te verwijderen.
6, lid 2 | Tenzij de in lid 1 bedoelde registraties in een door de bevoegde autoriteiten van de lidstaten opgezette databank worden opgenomen, gelden de volgende regels: a) de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde registraties; b) ondernemingen die de in lid 1, onder e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde registraties. De in lid 1 bedoelde registraties worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of de Commissie. Voor zover dergelijke registraties informatie in verband met het milieu bevatten, is naargelang het geval Richtlijn 2003/4/EG van het Europees Parlement en de Raad of Verordening (EG) nr. 1367/2006 van het Europees Parlement en de Raad van toepassing.
19, lid 1 | Uiterlijk op 31 maart 2015 en vervolgens elk jaar rapporteert iedere producent, invoerder en uitvoerder die tijdens het voorgaande kalenderjaar een metrische ton of 100 ton CO2 -equivalent of meer gefluoreerde broeikasgassen en in bijlage II vermelde gassen heeft geproduceerd, ingevoerd of uitgevoerd, aan de Commissie de in bijlage VII beschreven gegevens over elk van deze stoffen voor het betrokken kalenderjaar. Deze bepaling is ook van toepassing op ondernemingen die een quotum ontvangen ingevolge artikel 18, lid 1.
Bijlage VII | KRACHTENS ARTIKEL 19 MEE TE DELEN GEGEVENS 1. Elke in artikel 19, lid 1, bedoelde producent brengt verslag uit over: a) de totale hoeveelheid van elke stof van de lijst in de bijlagen I en II, die hij in de Unie heeft geproduceerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan; b) de hoeveelheden van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie op de markt heeft gebracht, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor gebruik als grondstof, rechtstreekse uitvoer, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; c) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycleerd, geregenereerd en vernietigd; d) aan het begin en het einde van de verslagperiode bestaande voorraden; e) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden. 2. Elke in artikel 19, lid 1, bedoelde invoerder brengt verslag uit over: a) de hoeveelheid van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie heeft ingevoerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor vernietiging, gebruik als grondstof, rechtstreekse uitvoer, herverpakking, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycled, geregenereerd en vernietigd; c) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden; d) aan het begin en het einde van de verslagperiode bestaande voorraden. 3. Elke in artikel 19, lid 1, bedoelde uitvoerder brengt verslag uit over: a) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij uit de Unie heeft uitgevoerd voor andere doeleinden dan recycling, regeneratie of vernietiging; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij heeft uitgevoerd uit de Unie om respectievelijk te worden gerecycled, geregenereerd en vernietigd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4a80d1894c3c925f456b2e0c (context)

```text
ART 29. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Bijlage 2 van het Verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en Binnenvaart van 9 september 1996 en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
7.09 | De verlader vermeldt in de vervoersovereenkomst en vervoersdocumenten de volgende informatie: - de naam en het viercijferige nummer overeenkomstig Aanhangsel III van elke goederensoort die hij voor vervoer heeft aangeboden en, - het UN-nummer overeenkomstig Aanhangsel IIIa en, - de variabele AVFL-waarde (afhankelijk van de samenstelling van het mengsel) indien deze niet is vermeld in kolom 3 van de tabellen I tot en met III van Aanhangsel IIIa.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7cbe20897bfbece1a8e09a80 (context)

```text
ART 2. (vanaf 2026-07-23)
In dit besluit wordt verstaan onder:
1° decreet van 5 april 1995: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
2° departement: het departement Omgeving;
3° gemeentelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, derde lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
4° GPBV-installatie: een GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995;
5° gewestelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, tweede lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
6° indelingslijst: de indelingslijst, vermeld in artikel 5.1.1, 7°, van het decreet van 5 april 1995;
7° maatregelenregister: het maatregelenregister, vermeld in artikel 82 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
8° milieuhygiëneregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 1°, 5°, 5°/1, 6°, 8°, 9°, 10°, 12°, 13°bis, 17°, 17°bis, 18°, 19°, 19°bis, 19°ter, 21°, 23°, van het decreet van 5 april 1995, en de regelgeving, vermeld in artikel 3, 3°, 4°, 6°, 7°, 9° tot en met 12°, 14° t/m 21°, 23°, 25° tot en met 34°, en in artikel 4, van dit besluit;
9° referentiemeetmethode: een geschreven en publiek toegankelijke methode die voor een bepaalde meting is omschreven en die voldoet aan bepaalde vereisten zoals nader omschreven in artikel 9, §2;
10° toezichthouder, bevoegd voor omgevingshandhaving: elke toezichthouder als vermeld in artikel 8, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd is voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en/of de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4e7edad199579e18abe6860c (cited)

```text
ART 3. (vanaf 2026-07-23)
De volgende verordeningen en ook de verordeningen die door of krachtens die verordeningen worden uitgevaardigd, behoren tot de milieuregelgeving van de Europese Unie, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995:
1° verordening (EEG) nr. 3254/91 van de Raad van 4 november 1991 houdende een verbod op het gebruik van de wildklem in de gemeenschap en op het binnenbrengen in de gemeenschap van pelzen en produkten die vervaardigd zijn van bepaalde in het wild levende diersoorten uit landen waar gebruik wordt gemaakt van de wildklem of andere vangmethoden die niet stroken met de internationale normen voor humane vangst met behulp van vallen;
2° verordening (EG) nr. 338/97 van de Raad van 9 december 1996 inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
3° verordening (EG) nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de persistente organische verontreinigde stoffen en tot wijziging van Richtlijn 97/117/EEG;
4° verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 betreffende de instelling van een Europees register inzake de uitstoot en overbrenging van verontreinigende stoffen en tot wijziging van de Richtlijnen 91/689/EEG en 96/61/EG van de Raad;
5° verordening (EG) nr. 865/2006 van de Commissie van 4 mei 2006 houdende uitvoeringsbepalingen van Verordening (EG) nr. 338/97 van de Raad inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
6° verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
7° verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
8° verordening (EG) nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur;
9° verordening (EG) nr. 1418/2007 van de Commissie van 29 november 2007 betreffende de uitvoer, met het oog op terugwinning, van bepaalde in bijlage III of III A bij Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad genoemde afvalstoffen naar bepaalde landen waarop het OESO-besluit betreffende het toezicht op de grensoverschrijdende overbrenging van afvalstoffen niet van toepassing is;
10° verordening (EG) nr. 1497/2007 van de Commissie van 18 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire brandbeveiligingssystemen die bepaalde gefluoreerde broeikasgassen bevatten;
11° verordening (EG) nr. 1516/2007 van de Commissie van 19 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire koel-, klimaatregelings- en warmtepompapparatuur die bepaalde gefluoreerde broeikasgassen bevat;
12° verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en -mengsels en de veilige opslag van metallisch kwik;
13° verordening (EG) nr. 359/2009 van de Commissie van 30 april 2009 tot schorsing van het binnenbrengen in de Gemeenschap van specimens van bepaalde in het wild levende dier- en plantensoorten;
14° verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
15° verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
16° verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
17° verordening (EU) nr. 333/2011 van de raad van 31 maart 2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad;
18° verordening (EU) nr. 601/2012 van de Commissie van 21 juni 2012 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (context, excerpt; full text: grep docs/legal-knowledge/generated/sources/flemish-environmental-enforcement-government-decree-2025-05-23.md)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, op voorwaarde dat het beheersorganisme voldoet aan de verplichtingen die het worden opgelegd in deze afdeling en de aanvaardingsplichtconvenant.
3.2.1.2, § 2, derde lid | Voor huishoudelijke afvalstoffen bevat de aanvaardingsplichtconvenant of het individuele aanvaardingsplichtplan bovendien een financiële zekerheid die overeenstemt met de geschatte kosten voor het overnemen door het Vlaamse Gewest van de aanvaardingsplicht gedurende zes maanden. In een aanvaardingsplichtconvenant kunnen andere zekerheden overeengekomen worden om de voortgang van de verbintenissen uit de overeenkomst te garanderen.
3.2.1.3, § 1, eerste en tweede lid | De producent waarvoor de aanvaardingsplicht geldt, moet jaarlijks rapporteren aan de OVAM over de wijze waarop hij uitvoering geeft aan de aanvaardingsplicht. De producent kan een organisatie aanduiden om de rapportage uit te voeren. Voor de rapportering geldt dat: 1° de cijfergegevens die in het kader van de aanvaardingsplicht aan de OVAM worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling; 2° de cijfergegevens van inzamelaars, afvalstoffenhandelaars of -makelaars, hergebruikcentra en verwerkers die in het kader van de aanvaardingsplicht aan het beheersorganisme of de producent worden geleverd, worden gevalideerd door een onafhankelijke keuringsinstelling; 3° de cijfergegevens die in het kader van de aanvaardingsplicht door de producenten aan het beheersorganisme worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling. Het beheersorganisme of een door dat organisme aangestelde derde kan die taak overnemen, op voorwaarde dat alle leden minstens eenmaal om de drie jaar gecontroleerd worden en het beheersorganisme over die actie en de resultaten jaarlijks aan de OVAM rapporteert; 4° van verplichtingen, vermeld in punt 1°, 2° en 3°, kan worden afgeweken in een aanvaardingsplichtconvenant of in een individueel aanvaardingsplichtplan als de kwaliteit van de cijfergegevens op een andere manier gegarandeerd kan worden.
3.2.1.6, §2, derde lid | De beheerder van een onlinemarkplaats bezorgt aan de OVAM elk jaar uiterlijk op 1 maart een overzicht van alle producenten die het voorbije jaar op zijn onlinemarkplaats overeenkomsten op afstand hebben kunnen sluiten met particuliere huishoudens of andere gebruikers dan particuliere huishoudens op het grondgebied, en hun registratienummer bij de betrokken beheersorganisaties.
3.2.2.1, § 1 | Een aanvaardingsplichtconvenant kan gesloten worden onder de voorwaarde dat door de organisaties van ondernemingen die de producenten vertegenwoordigen waarvoor de aanvaardingsplicht geldt, een of meer beheersorganismen worden aangewezen die de aanvaardingsplicht van de bij hen aangesloten producenten waarvoor de aanvaardingsplicht geldt op zich nemen.
3.2.2.1, § 2 | Een beheersorganisme voldoet aan al de volgende voorwaarden: 1° het beheersorganisme is opgericht conform de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk en de stichtingen; 2° het beheersorganisme heeft als statutair doel het ten laste nemen van de aanvaardingsplicht voor rekening van de aangesloten producenten; 3° de beheerders of de personen die de vereniging kunnen verbinden, bezitten hun burgerlijke en politieke rechten; 4° de beheerders of de personen die de vereniging kunnen verbinden, zijn tijdens de laatste vijf jaar niet veroordeeld voor een inbreuk op de milieuwetgeving van de Gewesten of van een lidstaat van de Europese Unie; 5° het beheersorganisme beschikt over de nodige financiële, menselijke en technische middelen om de aanvaardingsplicht te vervullen; 6° het beheersorganisme bedient op homogene wijze het gehele grondgebied waar de producenten hun producten op de markt brengen zodat de inzameling, recyclage en nuttige toepassing van het afval, met het oog op het vervullen van de aanvaardingsplicht, gewaarborgd is.
3.2.2.1, § 3 | Het beheersorganisme legt uiterlijk zes maanden na de ondertekening van de aanvaardingsplichtconvenant een beheerplan voor de looptijd van de aanvaardingsplichtconvenant ter goedkeuring voor aan de OVAM, waarin het aangeeft hoe het de bepalinge
[... 4568 more characters]
```

### eu-f-gas-regulation-2024-573 p-fdbc8c86f44b9a57ad97e46a (context)

```text
Artikel 36
Wijziging van Richtlijn (EU) 2019/1937
In deel I, afdeling E, punt 2, van de bijlage bij Richtlijn (EU) 2019/1937 wordt het volgende punt toegevoegd:
“vi)
Verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014 (PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.).”.
```

### eu-f-gas-regulation-2024-573 p-bb6ddc02ae00df48cda1a69b (cited)

```text
Artikel 37
Intrekking en overgangsbepalingen
1.
Verordening (EU) nr. 517/2014 wordt ingetrokken.
2.
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (context)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (cited)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (context)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-17ce83cbc9f52e6225dd42b1 (context)

```text
Artikel 6
Lekkagedetectiesystemen
1.
De exploitanten van in artikel 5, lid 2, punten a) tot en met d), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer, of 100 kg of meer van in bijlage II, deel 1, vermelde gassen, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
2.
De exploitanten van in artikel 5, lid 2, punten e) en f), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer en die na 1 januari 2017 is geïnstalleerd, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
3.
De exploitanten van in artikel 5, lid 2, punten a) tot en met e), genoemde stationaire apparatuur waarop lid 1 of 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de twaalf maanden worden gecontroleerd, teneinde de goede werking ervan te garanderen.
4.
De exploitanten van in artikel 5, lid 2, punt f), genoemde stationaire apparatuur waarop lid 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de zes jaar worden gecontroleerd, teneinde de goede werking ervan te garanderen.
```

### eu-f-gas-regulation-2024-573 p-aedb66dee82941a2b87665ca (cited)

```text
Artikel 7
Bewaren van gegevens
1.
Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:
a)
de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;
b)
de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;
c)
de hoeveelheid teruggewonnen gassen;
d)
indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;
e)
de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;
f)
de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;
g)
indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen.
2.
Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (context)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

## lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4

- inputSha256: `4762b2d2b082db431ad9e25621def7ce715b8a3af662d9d3f1a3b11f772b1fc5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4",
 "kind": "obligation",
 "title": "Energiebesluit art. 9.3.1 §1 (version from 1 September 2026): six-year non-residential renovation measures, assessed at the authentic deed, with distinct individual-unit and whole-building scope",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022."
  },
  {
   "id": "e2",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden."
  },
  {
   "id": "e3",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K."
  },
  {
   "id": "e4",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.\nAls er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel."
  },
  {
   "id": "e5",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-d0a5296982089445b01b5c63",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen."
  },
  {
   "id": "e6",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-d0a5296982089445b01b5c63",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden."
  },
  {
   "id": "e7",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-9e9906b1789bf3262c1b895f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties."
  },
  {
   "id": "e8",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-9e9906b1789bf3262c1b895f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.\nTijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :"
  },
  {
   "id": "e10",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-9e9906b1789bf3262c1b895f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d16733db86b5d91cd6bb3562",
   "versionId": "1431031",
   "versionStart": "2022-01-01",
   "versionEnd": "",
   "quote": "De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter."
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."
  },
  {
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid.",
   "id": "e15"
  },
  {
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.",
   "id": "e16"
  },
  {
   "id": "e17",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet."
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte"
  },
  {
   "id": "e20",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen."
  },
  {
   "id": "e21",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."
  },
  {
   "id": "e22",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-1ef7dd0038f80793a0e3108f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019."
  },
  {
   "id": "e23",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;"
  }
 ],
 "actor": {
  "text": "The owner, building leaseholder or long leaseholder of a non-residential building unit acquired by a qualifying transfer (Energiebesluit art. 9.3.3, read as context, places the duty on them).",
  "evidenceIds": [
   "e1",
   "e9",
   "e11"
  ]
 },
 "action": {
  "text": "Where the qualifying statutory transfer triggers the duty, carry out the applicable roof, glazing, central heating and cooling measures within six years. Replace qualifying cooling installations with equipment not using the specified harmful refrigerants.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e5",
   "e17",
   "e18",
   "e19",
   "e20",
   "e23"
  ]
 },
 "conditions": [
  {
   "text": "When not all units of the larger building are transferred or subject to creation/transfer of the specified real rights, the transferred unit must comply for its individual components only. When the units together form a non-residential building and all are transferred or subject to those rights, all components must comply.",
   "evidenceIds": [
    "e6",
    "e15",
    "e16"
   ]
  },
  {
   "text": "The old heat-generator exception requires evidence that the space-heating installation meets the Annex XII minimum renovation requirements. Where a gas network is present in the street no new oil boiler may be installed under this replacement measure.",
   "evidenceIds": [
    "e4",
    "e18"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Protected monuments, protected townscapes and buildings in the established inventory of architectural heritage are exempt from the roof, glazing, heating and cooling measures.",
   "evidenceIds": [
    "e10",
    "e7",
    "e13"
   ]
  },
  {
   "text": "Demolition within six years after qualifying transfer exempts the building. A temporary movable construction not permanently anchored to the ground is exempt under ministerial art. 93/1; the guidance's separate two-year wording is not a condition stated in that archived article. Actual classification remains fact-dependent.",
   "evidenceIds": [
    "e8",
    "e12",
    "e14",
    "e22"
   ]
  },
  {
   "text": "Creating or transferring a building right or long lease on the roof of a non-residential building is exempt from art. 9.3.1, not from unrelated duties.",
   "evidenceIds": [
    "e21"
   ]
  }
 ],
 "timing": [
  {
   "text": "Within six years after the authentic deed (or the creation or transfer of the lease right); the six-year term also applies to transfers since 1 January 2022 that are still running.",
   "evidenceIds": [
    "e1",
    "e9"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Roof R below 0.75 m²K/W at the authentic deed triggers insulation with U at most 0.24 W/m²K; existing single glazing is replaced with glazing U at most 1 W/m²K.",
   "evidenceIds": [
    "e2",
    "e3",
    "e17",
    "e23"
   ]
  },
  {
   "text": "Central heat generators and cooling installations older than 15 years at the authentic deed; cooling refrigerant ozone-depleting or GWP at least 2500, with qualifying replacement required.",
   "evidenceIds": [
    "e4",
    "e5",
    "e18",
    "e19",
    "e20"
   ]
  }
 ],
 "limitations": [
  "flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.",
  "Context from the Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION): art. 9.3.1 in its archived version from 1 September 2026 (§ 4 likewise) and art. 9.3.3 in its version from 1 January 2022; whether that version is in force unchanged on 9 December 2026 was not verified.",
  "Conflict between guidance pages: the companion page flemish-nonresidential-energy-guidance still says \"binnen de 5 jaar\"; the archived Energiebesluit art. 9.3.1 § 1 says six years. Under AGENTS.md the legal instrument's six years is the default; the guidance is not a source of the value.",
  "For a contractor this is market information on what a client must do; the contractor carries no duty under these passages, and Flie must not tell a client that works satisfy the obligation.",
  "The earlier guidance-only scope and temporary-construction limitation are superseded by direct archived legislative evidence above. Annex XII, refrigerant calculation methodology, authentic amending act and all earlier deed cohorts still require verification; no general contractor obligation or compliance certification. Former review retained in git history; independent review of revised digest required."
 ]
}
```

### flemish-nonresidential-renovation-obligation p-206f4c5b61a9c6a9f64ab63a (cited)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor niet-residentiële gebouwen
Renovatieverplichting voor niet-residentiële gebouwen
De renovatieverplichting die sinds 1 januari 2022 geldt, is een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022.
Eigenaars van kleine niet-residentiële gebouweenheden (vb. bakker, restaurant, B&B,...) kunnen kiezen voor een aangepast traject, met de renovatieverplichting voor kleine niet-residentiële gebouwen, het energieprestatiecertificaat voor kleine niet-residentiële gebouweenheden (kNR) en het langetermijnpad dat daarbij hoort. Dat traject is afgestemd op de typische eigenschappen en noden van deze eenheden.
De renovatieplicht bestaat uit twee onderdelen, en aan beide moet worden voldaan binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht:
een minimaal maatregelenpakket
een minimaal te behalen energielabel.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Minimaal maatregelenpakket
Dakisolatie
Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden.
De keuze voor dakisolatie is geïnspireerd op de dakisolatienorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen.
Beglazing
Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K.
De keuze voor isolerende beglazing is geïnspireerd op de dubbelglasnorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen en de energievraag terug te dringen.
Verwarming
Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.
Als er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel.
Met deze maatregelen verbeteren we de efficiëntie en verminderen we de CO2-uitstoot van de verwarmingsinstallatie.
Koeling
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (context)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (context)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-nonresidential-renovation-obligation p-9e9906b1789bf3262c1b895f (cited)

```text
De hoofdbestemming is niet-residentieel, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële en residentiële delen zijn exact even groot.
25% heeft de bestemming niet-residentieel
20% heeft de bestemming wonen
55% heeft de bestemming industrie Ja.
De hoofdbestemming is niet-residentieel, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte (waardoor de hoofdbestemming per definitie niet industrie kan zijn) en het niet-residentiële deel binnen de gebouweenheid is groter dan het aandeel ‘wonen’.
Geldt de renovatieverplichting voor een niet-residentieel beschermd gebouw (erfgoed)?
Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:
het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties.
en zijn de kleine gebouweenheden ook vrijgesteld van het voldoen aan het minimaal energielabel.
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Informatieverplichting voor verkoper en notaris
Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
```

### flemish-nonresidential-renovation-obligation p-ed14a6eac1d42ff9215f7963 (context)

```text
Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Van zodra de niet-residentiële gebouweenheid die u huurt, verkocht wordt (of een andere overdracht (open definitie) plaatsvindt), zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor niet-residentiële gebouwen geen verplichtingen in voor huurders.
Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ), opstalrecht of erfpacht geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Wetgeving
Toepassingsgebied renovatieverplichting niet-residentiële gebouwen: Energiebesluit artikel 9.3.1
Uitzonderingen: Energiebesluit artikel 9.3.2
Sancties: Energiedecreet artikel 13.4.9/1
Definities
Definitie niet-residentieel: Energiebesluit artikel 1.1.1, 72°/0/1
Definitie kleine niet-residentiële eenheid: Energiebesluit artikel 1.1.1, 60°/1
Definitie hoofdbestemming: Energiebesluit artikel 1.1.1, 47°/2/1
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-decree-2010 p-cd898b843bd279c5965ecddd (context)

```text
...
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (cited)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (context)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (context)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-ministerial-decision p-8ae631de0c04b79e0bda4e77 (context)

```text
Titel 7/1. Renovatieverplichting (18/11/2024 - ...)
```

### flemish-energy-ministerial-decision p-1ef7dd0038f80793a0e3108f (cited)

```text
Artikel 93/1. ( 18/11/2024 - ... )
Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019.
```

### flemish-energy-ministerial-decision p-eefd681904ae816f391b5ef3 (context)

```text
Titel 8. Opheffingsbepalingen (... - ...)
```

## lk-5911cf88-dcb7-4f65-847b-939adb14c723

- inputSha256: `e2ba5561b2c895de637e6315d5388363ddf270477b58e18cb977fd2164ca5be3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5911cf88-dcb7-4f65-847b-939adb14c723",
 "kind": "obligation",
 "title": "VLAREL art. 40/1, 2°, 8° and 9° (wording from 26 November 2022): a recognised refrigeration technician gives the owner or manager of a stationary refrigeration installation or heat pump with fluorinated greenhouse gases or ozone-depleting substances a copy of the registrations of each initial installation or change of charge or refrigerant, each top-up or recovery (type, quantity, date, reason, technician's name and recognition number, company), each leak check, the nominal charge if unknown and each decommissioning, and enters them in the installation logbook where applicable; for refrigeration units on refrigerated trucks and trailers he keeps comparable registrations for at least five years",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2e52a9041e9e6698f0693f9",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2e52a9041e9e6698f0693f9",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :\n1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2e52a9041e9e6698f0693f9",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :\n1) het type koelmiddel;\n2) de hoeveelheid, uitgedrukt in metrische eenheid;\n3) de datum van bijvulling of aftapping;\n4) de reden van bijvulling of aftapping;\n5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-1d38b99ade3ee9fdcc16de03",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-1d38b99ade3ee9fdcc16de03",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :\n1) de datum van de lekkagecontrole;\n2) een beschrijving en de resultaten van de uitgevoerde controles;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-1d38b99ade3ee9fdcc16de03",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "e) bij een buitendienststelling :\n1) de datum van de buitendienststelling;\n2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-1d38b99ade3ee9fdcc16de03",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-11c21afcd42298f0121a4475",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "9° houdt de registraties als vermeld in punt 8° ten minste vijf jaar bij."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-1d38b99ade3ee9fdcc16de03",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-c2e52a9041e9e6698f0693f9",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :"
  }
 ],
 "actor": {
  "text": "A recognised refrigeration technician (art. 6, 2°, e)).",
  "evidenceIds": [
   "e10",
   "e1"
  ]
 },
 "action": {
  "text": "Give the owner or manager of the stationary refrigeration installation or heat pump a copy of the prescribed registrations and, where applicable, note them in the installation logbook.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "At initial installation or a change of nominal charge or refrigerant type: nominal charge in metric units and, for fluorinated gases, in tonnes CO2 equivalent; refrigerant type; use of recycled or reclaimed gas; technician's name and recognition number; the company's name and recognition number.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "At each top-up or recovery: refrigerant type, quantity, date, reason, technician's name and recognition number, the company where applicable, and for installations under VLAREM II art. 5.16.3.3, § 5, the relative leak loss after each top-up.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "At each leak check under art. 4 of Regulation 517/2014 or art. 23 of Regulation 1005/2009: date, description and results, and the technician; the nominal charge if it is not known; at decommissioning: date, recovery and disposal measures, technician and company.",
   "evidenceIds": [
    "e5",
    "e6",
    "e9"
   ]
  },
  {
   "text": "For refrigerated trucks and trailers with a refrigeration unit containing fluorinated gases, comparable registrations go to the vehicle's owner or manager.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The registrations for refrigerated trucks and trailers are kept by the technician for at least five years.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The text says when each registration is made (at installation, top-up, leak check, decommissioning) but sets no deadline for handing the copy to the owner.",
  "Leak-check frequency and logbook duties of the operator are in VLAREM II and the EU F-gas regulation, not in VLAREL.",
  "A job record in Flie could hold these fields as the company's own work data; the legal content of the record must be checked by the company.",
  "Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-973ef77545704b99a006f985 (context)

```text
§ 10. De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-c2e52a9041e9e6698f0693f9 (cited)

```text
ART 40/1. (vanaf 2022-11-26)
De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :
1° die in het bezit is van een certificaat van categorie I, II, III of IV mag de volgende werkzaamheden uitvoeren aan stationaire koelinstallaties of warmtepompen met zowel gefluoreerde broeikasgassen als ozonlaagafbrekende stoffen of aan koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten :
a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;
b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;
c) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;
d) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
```

### flemish-vlarel-2010 p-1d38b99ade3ee9fdcc16de03 (context)

```text
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
4° slaagt vijfjaarlijks voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling. Als het certificaat van bekwaamheid als vermeld in artikel 17/1, 2°, of artikel 32, § 2, eerste lid, 7°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, slaagt hij voor het actualisatie-examen of voor een gelijkwaardig examen vóór hij de erkenning kan gebruiken. De examens die gelijkwaardig worden bevonden, worden gepubliceerd op de website van de bevoegde afdeling;
5° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
6° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
7° beschikt over een vertaling van zijn certificaat van categorie I, II, III of IV naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven;
8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:
a) bij de initiële installatie of een aanpassing van de koeleenheid waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt:
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid en eveneens in ton CO2-equivalent;
```

### flemish-vlarel-2010 p-11c21afcd42298f0121a4475 (context)

```text
2) het type koelmiddel;
3) indien bij de koeleenheid gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden: de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de koeleenheid uitgevoerd heeft;
b) als gefluoreerde broeikasgassen werden bijgevuld of afgetapt:
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 uitgevoerd worden:
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de koelinstallatie, uitgedrukt in metrische eenheid, en eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling:
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
9° houdt de registraties als vermeld in punt 8° ten minste vijf jaar bij.
```

### flemish-vlarel-2010 p-e6ae504d7bd697e413952ea6 (context)

```text
ART. 43/3. (vanaf 2022-11-26)
```

## lk-6e64fd9e-4903-484f-84f9-84586c33aea3

- inputSha256: `f9e98c1aa56af7f0472669de05c634fe19fa20c54450ea1e952fc701cb3678dc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6e64fd9e-4903-484f-84f9-84586c33aea3",
 "kind": "obligation",
 "title": "VLAREL art. 53/7, 1° to 3° (wording from 26 November 2022): a recognised refrigeration company ensures that recognition-bound work on stationary refrigeration installations or heat pumps with fluorinated gases or ozone-depleting substances is done by recognised refrigeration technicians, gives the owner or manager a copy of the prescribed registrations, and keeps for at least five years per operator and installation the registrations, the quantities of fluorinated gases purchased (date, supplier), the quantities disposed of (date, carrier, destination) and its written notices of excessive relative leak loss",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-2c390905117a6255981c1902",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-2c390905117a6255981c1902",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "3° houdt de volgende zaken ten minste vijf jaar bij :\na) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;\nb) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;\nc) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;\nd) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-2c390905117a6255981c1902",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"
  }
 ],
 "actor": {
  "text": "A recognised refrigeration company (art. 6, 7°, b)).",
  "evidenceIds": [
   "e5"
  ]
 },
 "action": {
  "text": "Have recognition-bound work done only by recognised refrigeration technicians; give the owner or manager a copy of the registrations (same content as the technician's, art. 40/1, 2°) and note them in the logbook where applicable; keep the listed records.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "A company certified in another language than Dutch, French, German or English holds a translation of its certificate.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Records are kept at least five years: registrations per operator and per installation or heat pump; purchased fluorinated gas quantities with date and supplier; disposed quantities with date, carrier and destination; written notices about exceeding the maximum relative leak loss.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The registration content is the same list as in the technician proposition (art. 40/1, 2°); it is not repeated here.",
  "A company using Flie to plan refrigeration jobs might keep these records elsewhere; Flie would hold them only as company data, and the five-year period would have to be weighed against Flie's own retention rules.",
  "Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (context)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context)

```text
ART. 54. (vanaf 2022-11-26)
```


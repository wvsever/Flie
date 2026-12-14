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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-415d1600-f492-4df2-b5a2-ba776e5d3c64

- inputSha256: `f509c863e5a0262724c3ce4f6b656eb42364737c6eff2f5f1032d73c1d01336d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-415d1600-f492-4df2-b5a2-ba776e5d3c64",
 "kind": "threshold",
 "title": "Mijn VerbouwPremie outer wall insulation certificate MVP-03-010326, facade parts (official form, not law): outer wall insulation needs an Rd value of at least 3 m²K/W on the outside and 2 m²K/W on the inside, not counting existing or finishing layers; inside insulation is placed either by a contractor with a certificate of competence (number starting with BIM) or under an accompanying architect, who then also fills in and signs the certificate; the contractor declares that invoices cover only directly or indirectly heated spaces and not common walls of semi-detached or terraced buildings",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-9222545c952f7227151e35b2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden"
  },
  {
   "id": "e2",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-9222545c952f7227151e35b2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een"
  },
  {
   "id": "e3",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-9222545c952f7227151e35b2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bestaande isolatielaag of van de afwerkingslaag telt niet mee."
  },
  {
   "id": "e4",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-e9e5e2becee7b8e4c9a432c6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij plaatsing van de isolatie aan de binnenkant van de"
  },
  {
   "id": "e5",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-e9e5e2becee7b8e4c9a432c6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "buitenmuur, vult ook de begeleidende architect dit attest in."
  },
  {
   "id": "e6",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-5a8c7078833d5d8bc1947762",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in."
  },
  {
   "id": "e7",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-5a8c7078833d5d8bc1947762",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het nummer begint met BIM, gevolgd door een aantal cijfers."
  },
  {
   "id": "e8",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-5a8c7078833d5d8bc1947762",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in."
  },
  {
   "id": "e9",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Ik verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande"
  },
  {
   "id": "e10",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o dat de isolaKefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten"
  },
  {
   "id": "e11",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o dat de Rd-waarde van bestaande isolaKelagen of afwerkingslagen niet mee zijn verrekend;"
  },
  {
   "id": "e12",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-263017744f54f92e05f93cdc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Rd-waarde (m²K/W) , , , ,\naantal isolatielagen\ntotale dikte (cm) cm cm cm cm\ngeïsoleerde m² m² m² m² m²"
  },
  {
   "id": "e13",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W."
  },
  {
   "id": "e14",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel\nDe Rd-waarde (open definitie) bedraagt minstens 2 m² K/W."
  },
  {
   "id": "e15",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010"
  },
  {
   "id": "e16",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd."
  },
  {
   "id": "e17",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o dat de isolaKefacturen alleen betrekking hebben op isolaKe van direct of indirect verwarmde ruimtes;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-51982e1c55cac822aa1c2207",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid."
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "8° de plaatsing van binnenmuurisolatie."
  }
 ],
 "actor": {
  "text": "The contractor who insulated the outer wall and, where insulation on the inside of the outer wall was placed under the accompaniment of an architect, that accompanying architect.",
  "evidenceIds": [
   "e4",
   "e5",
   "e8",
   "e9",
   "e16"
  ]
 },
 "action": {
  "text": "Records per layer the Rd value, number of layers, thickness and insulated m²; gives either a certificate-of-competence number starting with BIM (the insulation was placed by a certified contractor) or the details of the architect who accompanied the works; where an architect accompanied inside insulation, the architect also signs the certificate.",
  "evidenceIds": [
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e12",
   "e16"
  ]
 },
 "conditions": [
  {
   "text": "Insulation on the inside of the outer wall: Rd at least 2 m²K/W; on the outside: Rd at least 3 m²K/W.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "According to the category page, insulation on the inside of the outer wall is placed either by a contractor holding a certificate of competence (or aspirant) as in art. 8.5.1, § 1, 8° of the Energy Decision (Energiebesluit, the Flemish Government decree of 19 November 2010), or by a contractor accompanied by an architect registered with the Order of Architects, whose certificate is then added; this is the case split behind the form's BIM number and architect fields.",
   "evidenceIds": [
    "e15",
    "e16"
   ]
  },
  {
   "text": "Under art. 8.5.1, § 2 of the Energy Decision (law), certificates issued under the criteria of Directive (EU) 2018/2001 by a body authorised by another region or another EU member state are equivalent to the Flemish certificate of competence, whose category 8° is the placing of inside wall insulation (§ 1); the form's field describes only the BIM-prefixed number, and how such an equivalent certificate is entered on the form is not stated.",
   "evidenceIds": [
    "e18",
    "e19"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The Rd value of an existing insulation layer or finishing layer does not count.",
   "evidenceIds": [
    "e3",
    "e11"
   ]
  },
  {
   "text": "The insulation invoices do not relate to common walls of semi-detached and terraced buildings.",
   "evidenceIds": [
    "e10"
   ]
  },
  {
   "text": "The insulation invoices relate only to insulation of directly or indirectly heated spaces (contractor declaration).",
   "evidenceIds": [
    "e17"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Rd at least 2 m²K/W (inside) and 3 m²K/W (outside); form and category page agree.",
   "evidenceIds": [
    "e2",
    "e13",
    "e14"
   ]
  }
 ],
 "limitations": [
  "Source: Mijn VerbouwPremie form MVP-03-010326 ('Attest van de aannemer over buitenmuurisolatie'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis (the single-desk decree of 4 February 2022, art. 3, and the technical ministerial decrees of 26 June 2025 and 25 February 2026) is not read in this proposition. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.",
  "Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-outer-wall (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It states the same Rd values.",
  "The form section on page 3 ('Buitenmuurisolatie langs de binnenkant van de buitengevel') repeats the same two Rd values. Which of the BIM certificate and the architect's details applies is given by the category page (inside insulation: a certificate of competence under art. 8.5.1, § 1, 8° of the Energy Decision, or an accompanying architect); the form's own sentence that 'also the accompanying architect' fills in the certificate for inside insulation is read with that alternative, so the architect signs only where an architect accompanied the works. Reading, not stated: the BIM number is that certificate of competence. Art. 8.5.1, §§ 1 and 2 of the Energy Decision (Energiebesluit, the Flemish Government decree of 19 November 2010; not the Energy Decree of 8 May 2009) was read in its archived version from 8 January 2026; the certificate is introduced there on a voluntary basis. The PDF extraction renders 'ti' as 'K' in several words ('isolaKefacturen'); quotes keep the extracted text.",
  "The form's purpose line ('Waarvoor dient dit attest?') says the certificate is attached to an application 'voor kelder- of vloerisolatie' (basement or floor insulation), apparently a drafting error on this outer-wall form; the scope here is taken from the form title and its sections.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.",
  "LR5 improvement 2026-12-11: title, actor and action corrected so the accompanying architect signs only in the architect alternative, not for all inside insulation; the 'directly or indirectly heated spaces' declaration added with its quote; Energy Decision art. 8.5.1 § 2 equivalence of certificates from another region or member state added; the purpose-line drafting error recorded."
 ]
}
```

### mvp-contractor-certificate-outer-wall-insulation p-fec7157511f2ca759a3d25ba (context)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Spouwmuurisolatie
Technische gegevens
Spouwmuurisolatie is de isolatie van een bestaande spouw door het inblazen of injecteren van isolatiemateriaal. De
spouw heeft een minimale breedte van 50 mm en moet volledig opgevuld worden met isolatiemateriaal. De
lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065W/m.K bedragen. Voorafgaand aan het
isoleren mag er nog geen isolatiemateriaal aanwezig zijn in de spouw.
bio-ecologisch minerale wol EPS andere isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-9222545c952f7227151e35b2 (cited)

```text
(thermparels)
merk isolatie
type isolatie
lambdawaarde (W/mK) , , , ,
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
De gebruikte materialen, plaatsingstechnieken en plaatsers moeten voldoen aan STS 71-1. Vul het STS-nummer in.
STS-nummer
STS-nummer 71 . 1 - -
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden
met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een
bestaande isolatielaag of van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
```

### mvp-contractor-certificate-outer-wall-insulation p-263017744f54f92e05f93cdc (context)

```text
merk isolatie
type isolatie
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Attest van de aannemer over buitenmuurisolatie - pagina 2 van 4
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de binnenkant van de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. Bij isolatie aan de binnenkant van de buitenmuur is de Rd-
waarde minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een bestaande isolatielaag of
van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
merk isolatie
type isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-e9e5e2becee7b8e4c9a432c6 (cited)

```text
MVP-03-010326
Attest van de aannemer over buitenmuurisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Bij plaatsing van de isolatie aan de binnenkant van de
buitenmuur, vult ook de begeleidende architect dit attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-outer-wall-insulation p-5a8c7078833d5d8bc1947762 (cited)

```text
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Gegevens aannemer of architect
De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in.
Het nummer begint met BIM, gevolgd door een aantal cijfers.
BIM
De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in.
naam
stamnummer
ondernemingsnummer
Ondertekening door de aannemer
Ik verklaar:
o dat de gebruikte materialen, plaatsingstechnieken en plaatsers volledig voldoen aan de STS (zie arKkel 1, 1°,
van het koninklijk besluit van 1 februari 2018 betreﬀende de statuten en de procedure voor de vaststelling
van de Technische SpeciﬁcaKe);
o dat ik isolaKe heb geplaatst op het hierboven opgegeven uitvoeringsadres;
o dat de geplaatste isolaKe voldoet aan de normen en eisen vermeld op
```

### mvp-contractor-certificate-outer-wall-insulation p-c1bb121e812a192479522f44 (context)

```text
www.vlaanderen.be/mijnverbouwpremie;
Attest van de aannemer over buitenmuurisolatie - pagina 3 van 4
o dat de lambdawaarden voor de berekening van de Rd-waarde zijn bepaald volgens de richtlijnen van ETA
(Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijbehorende DOP (Verklaring
van PrestaKe) van het product;
o dat de Rd-waarde van bestaande isolaKelagen of afwerkingslagen niet mee zijn verrekend;
o dat de isolaKefacturen alleen betrekking hebben op isolaKe van direct of indirect verwarmde ruimtes;
o dat de isolaKefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten
bebouwing.
datum dag maand jaar
handtekening
Ondertekening door de begeleidende architect
Ik verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande
uitvoeringsadres. De geplaatste buitenmuurisolatie aan de binnenkant van de buitenmuur voldoet aan de normen
en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie.
datum dag maand jaar
handtekening
Attest van de aannemer over buitenmuurisolatie - pagina 4 van 4
```

### mvp-guidance-outer-wall p-1c2c820fd42a39a1fa200122 (context)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie buitenmuur. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
U kunt een premie aanvragen voor het isoleren van een ruimte die verwarmd wordt of voor een ruimte die hieraan grenst ( beschermd volume (open definitie) ).
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de buitenmuur, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende buitenmuurisolatie (zie technische voorwaarden). De eindfactuur van de geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Voorwaarden na-isolatie van de spouwmuur
De maximale lambdawaarde van het gebruikte materiaal is 0,065W/m.K.
De lambdawaarden (open definitie) die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De spouw is volledig opgevuld en heeft een minimale breedte van 50 mm.
De na-isolatie van spouwmuren die al gedeeltelijk voorzien zijn van spouwmuurisolatie, komt niet in aanmerking.
De afwerking van buitenmuren met gevelsteen, gevelbekleding of -bepleistering in speciaal daartoe bestemde materialen telt alleen mee in combinatie met het aanbrengen van buitenmuurisolatie langs de binnen- of buitenkant van de buitengevel.
De spouwmuurisolatie moet geplaatst worden door een STS 71-1 erkende aannemer die een Verklaring van Overeenkomstigheid met STS 71-1 toevoegt. Punt 5.5 van de STS71-1 is daarbij niet van toepassing.
Waarschuwing - Na-isolatie van spouwmuren.
Deze waarschuwing heeft betrekking op het na-isoleren van bestaande spouwmuren, ongeacht het toegepaste isolatiemateriaal. Om deze risico’s zoveel mogelijk uit te sluiten en de toepassing van correcte uitvoering te voorzien is er een technische specificatie de STS 71-1 “Na-isolatie van spouwmuren door in-situ vullen van de luchtspouw met een nominale breedte van ten minste 50 mm”
Indien er ondanks de zorgvuldige richtlijnen, omschreven in de STS 71-1, onverhoopt toch schade optreedt, kunt u hiervoor het best contact opnemen met de uitvoerende aannemer.
Wanneer de schade van een dusdanige aard is, is het vaak mogelijk om het isolatiemateriaal terug uit de gevel te laten zuigen door een gespecialiseerde firma.
```

### mvp-guidance-outer-wall p-1f320fce421604eae23ac2fc (cited)

```text
Specifiek voor het na-isoleren van bestaande spouwmuren met minerale wol heeft het BCCA/Buildwise de afgelopen periode (2024-2025) aanvullende onderzoeken uitgevoerd. Waar nodig is de STS-71-1 aangescherpt. De herziene versie van de STS 71-1 is voorgelegd aan de FOD (publicatie oktober 2025). Voortaan zal rekening gehouden worden met de gewijzigde voorwaarden en de aangescherpte toelatingseisen waaraan het isolatieproduct moet voldoen. Dit moet ervoor zorgen dat na-isolatie van spouwmuren met minerale wol veilig en correct kan worden uitgevoerd onder de herziene STS 71-1.
Meer informatie over deze waarschuwing, vindt u terug op de website van de BCCA. U kunt er ook vochtproblemen of klachten melden.
Voorwaarden isolatie van de muur langs de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend. Indien de totale muur in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale muuroppervlakte van alle geïsoleerde delen.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 2 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De isolatie moet geplaatst worden door:
een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010
of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag moet minimaal 1.000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### mvp-guidance-outer-wall p-1c5117e576ce8a48dba4beca (context)

```text
Premiebedrag
Benieuwd welke premies u in 2026/2027 kunt aanvragen en op welk premiebedrag u recht hebt? Raadpleeg de simulator.
De aanvraagdatum van Mijn VerbouwPremie bepaalt tot welke doelgroep (inkomenscategorie) u behoort en voor welk premiebedrag u in aanmerking komt.
Ga naar de simulator 2026 opent in nieuw venster
Ga naar de simulator 2027 opent in nieuw venster
1. Woningen en privatieve delen appartement
Eigenaar-bewoner uit inkomenscategorie 4 of verhuurder aan een woonmaatschappij
U kunt een premie krijgen tot 50% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 5.000 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 3
U kunt een premie krijgen tot 35% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 3.500 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 2
Voor aanvragen tot en met 28 februari 2026
U kunt een premie krijgen van 7,5 euro per m² spouwmuurisolatie, 15 euro per m² buitenmuurisolatie langs de binnenkant en 22,5 euro per m² buitenmuurisoaltie langs de buitenkant. Het aantal m² buitenmuurisolatie dat in aanmerking komt is begrensd op 100m². De premie bedraagt maximum 2.250 euro (afhankelijk van de wijze van isoleren) en niet meer dan 25% van het netto factuurbedrag.
Het totale factuurbedrag van de categorie buitenmuur moet minimaal 1.000 euro (exclusief btw) zijn.
Voor aanvragen vanaf 1 maart 2026
Er is geen premie meer mogelijk voor de categorie buitenmuur.
Totaalrenovatiebonus (BENO-pass)
Activeerde u voor 30 juni 2022 de BENO-pass bij Fluvius voor de totaalrenovatiebonus? Dan moet u wel Mijn VerbouwPremie aanvragen. Via Mijn VerbouwPremie zullen deze werken immers automatisch worden toegevoegd aan uw een bestaande BENO-pass. Op Mijn Fluvius kunt u nagaan of u een BENO-pass heeft.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (context)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (cited)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (context)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

## lk-99bd0fe1-42a0-466c-849c-52d017d18fbd

- inputSha256: `cf775ae067df0ef4e4f532ed8d0306ad1562d9d84c6d21fe647e64d509970da4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-99bd0fe1-42a0-466c-849c-52d017d18fbd",
 "kind": "obligation",
 "title": "Mijn VerbouwPremie heat pump certificate for a residential building MVP-03-260501 (official form, not law), read with the ministerial decree of 25 February 2026, art. 2, 1° (from 1 March 2026): the heat pump must be validated by a person holding the certificate of competence of Energiebesluit art. 8.5.1, § 1, 6° (or 7° for geothermal), whose RESCERT number is given; the form asks the refrigerant, replacement of electric heating, gas-grid connectability, sole central heating (always so for an air-water heat pump) and fossil-free status; an air-air heat pump may actively cool only if it is the sole central heating and the building is fully fossil-free, otherwise under the decree cooling must be irreversibly disabled, shown only by a unit without the 'reversible' option or not reversible as standard (software or temporary limits do not count), whereas the form also offers 'an option bought and installed' (form wording, guidance only); the contractor declares on-site control by a certified installer and a 110% package label for hybrids; the form's declaration that the efficiency requirement is COP divided by 2.5 for every heat pump differs from the decree's annex 1, which requires product labels up to 70 kW (geothermal A++, air-water A+) or 12 kW (air-air A+), 150% and 123% above 70 kW under Regulation (EU) No 813/2013, 160% under Regulation (EU) No 206/2012 for air-air without a combination label, and COP/2.5 only for air-air above 12 kW (137%)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen"
  },
  {
   "id": "e2",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De functie van actieve koeling wordt alleen toegestaan als de lucht-luchtwarmtepomp de enige centrale verwarming is"
  },
  {
   "id": "e3",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor het gehele gebouw en het gebouw volledig fossielvrij is."
  },
  {
   "id": "e4",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Is het gebouw na plaatsing van de lucht-luchtwarmtepomp volledig fossielvrij?"
  },
  {
   "id": "e5",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Welke koelvloeistof in de warmtepomp?"
  },
  {
   "id": "e6",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Gaat het om een vervanging van een bestaande elektrische verwarming in de volledige woning of appartement?"
  },
  {
   "id": "e7",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet"
  },
  {
   "id": "e8",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de"
  },
  {
   "id": "e9",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld"
  },
  {
   "id": "e10",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,"
  },
  {
   "id": "e11",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-b51dce9c47e1c882511a81b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel"
  },
  {
   "id": "e12",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-090ed91dbb140ed9acb081a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "minimale energie-efficiëntie (Ns) bij thermisch vermogen groter\ndan 70 kW (appartementsgebouwen) , %"
  },
  {
   "id": "e13",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(als er geen Europees productlabel beschikbaar is voor de\ngeplaatste combinatie van buiten- en binnenunit(s) of bij een\nthermisch vermogen groter dan 12 kW) , %"
  },
  {
   "id": "e14",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-fcebdeac8779e3b4ee6eb8d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming"
  },
  {
   "id": "e15",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-fcebdeac8779e3b4ee6eb8d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming"
  },
  {
   "id": "e16",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-fcebdeac8779e3b4ee6eb8d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming"
  },
  {
   "id": "e17",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C."
  },
  {
   "id": "e18",
   "sourceId": "eu-space-heater-energy-labelling-regulation-811-2013",
   "sourceSha256": "bdf48f3ac81f3ac1756006f8a36cbaa13f4a6ea65ed7b72f57fc0e06c9a24ede",
   "passageId": "p-4ae78f30e0408e3636616760",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW"
  },
  {
   "id": "e19",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Is de warmtepomp de enige centrale verwarming voor de hele premiewoning?"
  },
  {
   "id": "e20",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit is altijd van toepassing bij een lucht-waterwarmtepomp."
  },
  {
   "id": "e21",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw,"
  },
  {
   "id": "e22",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o de warmtepomp standaard niet actief kan koelen"
  },
  {
   "id": "e23",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer"
  },
  {
   "id": "e24",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) ."
  },
  {
   "id": "e25",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."
  },
  {
   "id": "e26",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."
  },
  {
   "id": "e27",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is."
  },
  {
   "id": "e28",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"
  },
  {
   "id": "e29",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is"
  },
  {
   "id": "e30",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-64acc00a6cb6cabdeb957933",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);"
  },
  {
   "id": "e31",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-64acc00a6cb6cabdeb957933",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is"
  },
  {
   "id": "e32",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;"
  },
  {
   "id": "e33",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;"
  },
  {
   "id": "e34",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid"
  },
  {
   "id": "e35",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"
  },
  {
   "id": "e36",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning"
  },
  {
   "id": "e37",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;"
  },
  {
   "id": "e38",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling"
  },
  {
   "id": "e39",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Is het gebouw aansluitbaar op het aardgasnet?\nDit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp."
  },
  {
   "id": "e40",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-64acc00a6cb6cabdeb957933",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;"
  },
  {
   "id": "e41",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"
  },
  {
   "id": "e42",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;"
  },
  {
   "id": "e43",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-ecff76706f78f9991acda914",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW"
  },
  {
   "id": "e44",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-ecff76706f78f9991acda914",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "1.Geothermisch A++ A++ 150% <= Ns*"
  },
  {
   "id": "e45",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "2. Lucht/water A+ A+ 123% <= Ns*"
  },
  {
   "id": "e46",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "3. Lucht/lucht A+ 137% <= Ns**"
  },
  {
   "id": "e47",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***"
  },
  {
   "id": "e48",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013"
  },
  {
   "id": "e49",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "** als volgt wordt vastgelegd:\nNs = COP/2,5\nwaarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;"
  },
  {
   "id": "e50",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012"
  },
  {
   "id": "e51",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie."
  }
 ],
 "actor": {
  "text": "The contractor who installed the heat pump in a house, apartment or apartment building, and the person who validates the quality of the installation, who under the 2026 decree must hold the certificate of competence of Energiebesluit art. 8.5.1, § 1, 6° (heat pumps) or, for a geothermal heat pump, 6° or 7° (the form calls this a RESCERT installer).",
  "evidenceIds": [
   "e1",
   "e8",
   "e32",
   "e33",
   "e35"
  ]
 },
 "action": {
  "text": "Gives the certification number of the validating person, answers the form's questions on refrigerant, replacement of electric heating, gas-grid connectability and fossil-free status, and signs the declarations.",
  "evidenceIds": [
   "e1",
   "e4",
   "e5",
   "e6",
   "e7",
   "e34",
   "e39"
  ]
 },
 "conditions": [
  {
   "text": "Law (ministerial decree of 25 February 2026, art. 2, 1°, c) and d), from 1 March 2026): an air-air heat pump may not be used for active cooling; if it has an active cooling function, that function must be irreversibly disabled, which can only be shown by 'reversible' being a product option not provided in the unit or by the unit not being reversible as standard; a software or other temporary limitation does not count as irreversible. By derogation, the air-air heat pump may actively cool only if it is the sole central heating of the dwelling or building and that dwelling or building is fully fossil-free on the application date. The application file must hold, where applicable, the technical sheet showing that the unit cannot be used for active cooling, or, where cooling is not irreversibly disabled, a declaration of sole central heating and no fossil fuel use (art. 2, 1°, i), 10) and 11)). The same decree conditions are held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1. Form wording (guidance, not law): if the air-air heat pump is not the sole central heating, the contractor declares that the unit cannot actively cool by default or that 'an option was bought and installed' that permanently prevents active cooling; the category page says the cooling function must then be irreversibly disabled. The form's 'option bought and installed' route is not among the decree's two ways of proof; where they differ the decree is the default (D-047877e9) and the form's wording does not establish eligibility.",
   "evidenceIds": [
    "e26",
    "e27",
    "e28",
    "e29",
    "e30",
    "e31",
    "e2",
    "e3",
    "e4",
    "e21",
    "e22",
    "e23",
    "e25"
   ]
  },
  {
   "text": "Law (2026 decree, art. 2, 1°, a), b), f) and i), 7)): the air-water heat pump, including any integrated resistance heating for legionella protection, is the only central heating of the dwelling or building, and the file contains a declaration to that effect; heat is emitted through a system with a maximum emission temperature of 55°C; a hybrid air-water heat pump is a new electric air-water heat pump used at least for space heating combined with a new or existing gas condensing boiler on the same emission system under a common control. The form asks whether the heat pump is the only central heating for the whole dwelling and notes that this always applies to an air-water heat pump (for an air-air heat pump only where it is used for active cooling); the gas-grid question need not be answered for a hybrid. The decree asks, where applicable and for a geothermal, air-water or air-air heat pump, a declaration that the building lies in an area without a natural-gas distribution network at the time of the works (art. 2, 1°, i), 14)); how the form's 'aansluitbaar op het aardgasnet' question maps onto this is not stated.",
   "evidenceIds": [
    "e19",
    "e20",
    "e24",
    "e36",
    "e37",
    "e38",
    "e39",
    "e40",
    "e17"
   ]
  },
  {
   "text": "Law (ministerial decree of 25 February 2026, art. 2, 1°, e) and i), 8), and annex 1, from 1 March 2026; binding default): the heat pump meets the minimum energy efficiency of annex 1, and the file holds the European product label, product fiche or package label with the minimum seasonal efficiency, or proof of the minimum efficiency. Annex 1 per heat pump type and thermal output (up to 12 kW / above 12 kW up to 70 kW / above 70 kW): geothermal product label A++ / A++ / 150% ≤ Ns; air-water A+ / A+ / 123% ≤ Ns, the percentages for both determined under Regulation (EU) No 813/2013; air-air A+ up to 12 kW and 137% ≤ Ns above 12 kW, where Ns = COP/2.5 with the COP measured at 6°C wet-bulb outdoor and 20°C indoor temperature under EN 14511; by derogation from the A+ label, an air-air heat pump with no European product label for its outdoor and indoor combination needs 160% ≤ Ns, determined under Regulation (EU) No 206/2012; a hybrid air-water heat pump needs a European package label with at least 110% seasonal space-heating efficiency for gas boiler, heat pump and control combined at every output, any solar thermal system not counted. The same annex is held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1. Form wording (guidance, not law; differs from the decree, which is the default under D-047877e9): the contractor declares that the minimum energy-efficiency requirement 'van de warmtepomp' is calculated as the COP divided by 2.5 (6°C wet-bulb outdoor, 20°C indoor, EN 14511), without limiting this to air-air heat pumps above 12 kW; under annex 1 COP/2.5 applies only there, and the form's declaration does not establish that a geothermal, air-water or label-less air-air heat pump meets its minimum. The form's 110% package-label declaration for hybrids matches the annex.",
   "evidenceIds": [
    "e41",
    "e42",
    "e43",
    "e44",
    "e45",
    "e46",
    "e47",
    "e48",
    "e49",
    "e50",
    "e51",
    "e9",
    "e10",
    "e11"
   ]
  },
  {
   "text": "The form asks the minimum energy efficiency (Ns) for geothermal and air-water heat pumps above 70 kW thermal output (apartment buildings), and for air-air heat pumps without a European product label for the installed combination or above 12 kW; this matches the cases in which annex 1 of the 2026 decree sets a percentage instead of a product label. Regulation (EU) No 811/2013 sets labels only for space heaters and packages up to 70 kW, which fits the form asking a minimum efficiency instead above 70 kW.",
   "evidenceIds": [
    "e12",
    "e13",
    "e18",
    "e43",
    "e44",
    "e45",
    "e46",
    "e50"
   ]
  },
  {
   "text": "According to the category page (guidance), in houses and apartments energy efficiency is shown by the European product label: A++ or better for heating for a geothermal heat pump and A+ or better for an air-water or air-air heat pump; an air-air heat pump with no product label for its indoor and outdoor combination meets the minimum efficiency for non-residential buildings; the heat emission temperature of the system is at most 55°C (law: see the 2026 decree, art. 2, 1°, f), above). The page states the labels without the output limits of annex 1 (labels apply up to 70 kW for geothermal and air-water and up to 12 kW for air-air); where they differ, annex 1 is the default.",
   "evidenceIds": [
    "e14",
    "e15",
    "e16",
    "e17"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Annex 1 of the 2026 decree: product label A++ (geothermal, up to 70 kW) or A+ (air-water up to 70 kW, air-air up to 12 kW); 150% (geothermal) and 123% (air-water) above 70 kW; 137% for air-air above 12 kW with Ns = COP/2.5 (6°C wet-bulb outdoor, 20°C indoor, EN 14511); 160% for air-air without a combination label; 110% package efficiency for hybrids; output limits 12 kW and 70 kW.",
   "evidenceIds": [
    "e43",
    "e44",
    "e45",
    "e46",
    "e47",
    "e49",
    "e50",
    "e10",
    "e11",
    "e12",
    "e13"
   ]
  }
 ],
 "limitations": [
  "Source: Mijn VerbouwPremie form MVP-03-260501 ('Attest van de aannemer over een warmtepomp'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis: the technical ministerial decree of 25 February 2026, art. 2, 1° (version from 1 March 2026), is now read and quoted; its annex 1 minimum values (also held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1) are quoted from the LR5 improvement of 11 December 2026; the single-desk decree of 4 February 2022, art. 3, and the earlier decree of 26 June 2025 are not quoted here. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.",
  "Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-heat-pump (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It names Delegated Regulation (EU) No 811/2013 for heat pumps in houses and apartments and No 626/2011 for air conditioners.",
  "The RESCERT installer list and certification scheme are not archived; the legal requirement behind it (2026 decree, art. 2, 1°, g) and h), referring to the certificate of competence of Energiebesluit art. 8.5.1, § 1, 6° or 7°) is archived and quoted; § 2 of that article (equivalent certificates) was not read for this proposition. Whether the contractor's own or the validating installer's certificate number must be valid on the installation date is not stated in the passages. EN 14511 is not archived (paid standard). Regulation (EU) No 811/2013 is now archived as published (eu-space-heater-energy-labelling-regulation-811-2013; amendments and any replacement not checked): its scope (art. 1(1)) is quoted above; the label classes and the package-label method in its annexes were not read for this proposition, and Regulation (EU) No 626/2011 is not archived. Regulations (EU) No 813/2013 and No 206/2012, under which annex 1 determines the 150%, 123% and 160% values, and Regulation (EU) 2016/2281 (named in annex 1 for the air-air product fiche) are not archived and were not read; how a seasonal efficiency is determined under them is therefore not stated here.",
  "The form states the COP/2.5 rule as a declaration for every heat pump; the category page says the seasonal efficiency is calculated as COP/2.5 and gives minimum seasonal efficiencies per type and output for non-residential buildings and for air-air heat pumps without a product label, relying on the product or package label otherwise. Both are guidance; under annex 1 of the 2026 decree an air-air heat pump without a combination label needs 160% determined under Regulation (EU) No 206/2012, and COP/2.5 applies only to air-air heat pumps above 12 kW. The page also says the air-air active-cooling condition applies to applications from 1 March 2026 and that earlier applications only needed the heat pump to be the sole central heating.",
  "The refrigerant question offers R32, R134a, R407C, R404A, R410A, R290, R600a, R717, R744 or other; whether a refrigerant affects eligibility, and any F-gas duty (REG-156e4988), is not established here.",
  "Not split although the record bundles installer certification, the heating-configuration and cooling conditions and the efficiency declarations: all are declarations and questions of one administrative form (not law) whose versions change together; a future form version should be re-read as a whole.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.",
  "LR5 improvement 2026-12-11: the sole-central-heating condition for air-water heat pumps and the alternative for air-air heat pumps that are not the sole central heating (cooling unavailable by default or permanently disabled) added with their form and category-page quotes; the COP/2.5 condition reworded as the form's calculation method rather than a minimum value.",
  "LR5 improvement 2026-12-11: the binding ministerial decree of 25 February 2026, art. 2, 1°, a)-d), f)-h) and i), 9)-11) and 14), added as LEGISLATION evidence with Energiebesluit art. 8.5.1, § 1, 6°; the air-air cooling condition now states the decree's narrower proof of irreversible disabling (no 'reversible' product option or not reversible as standard; software or temporary limits do not count) as the default, and the form's 'option bought and installed' route as form wording only (D-047877e9); the hybrid definition, the 55°C limit and the gas-grid question added; the decree conditions are linked to lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1 rather than repeated.",
  "LR5 improvement 2026-12-11 (efficiency): per two LR5 final reviews, the efficiency condition now states the binding ministerial decree of 25 February 2026, art. 2, 1°, e) and i), 8), and annex 1 as the default (product labels up to 70 kW or 12 kW; 150% and 123% above 70 kW under Regulation (EU) No 813/2013; 137% with Ns = COP/2.5 only for air-air above 12 kW; 160% under Regulation (EU) No 206/2012 for air-air without a combination label; 110% package label for hybrids), quoted as LEGISLATION evidence; the form's general COP/2.5 declaration is kept as form wording that differs from the decree (D-047877e9); title, quantities, the category-page condition and limitation 4 corrected accordingly. Regulations 813/2013, 206/2012 and 2016/2281 and EN 14511 are not archived or read."
 ]
}
```

### mvp-contractor-certificate-heat-pump-residential p-3edebdce9ebb881983cb75b4 (context)

```text
(als er geen Europees productlabel beschikbaar is voor de
geplaatste combinatie van buiten- en binnenunit(s) of bij een
thermisch vermogen groter dan 12 kW) , %
hybride lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees pakketlabel voor de combinatie van de warmtepomp,
gascondensatieketel en regeling – minimale energie-efficiëntie
(Ns) , %
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 2 van 4
Welke koelvloeistof in de warmtepomp?
R32 R134a R407C R404A
R410A R290 R600a R717
R744 andere:
Gaat het om een vervanging van een bestaande elektrische verwarming in de volledige woning of appartement?
ja nee
Is het gebouw aansluitbaar op het aardgasnet?
Dit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp.
```

### mvp-contractor-certificate-heat-pump-residential p-4daaeb61aa2d5006eeec9837 (cited)

```text
ja nee
Kan de lucht-luchtwarmtepomp gebruikt worden voor actieve koeling?
De functie van actieve koeling wordt alleen toegestaan als de lucht-luchtwarmtepomp de enige centrale verwarming is
voor het gehele gebouw en het gebouw volledig fossielvrij is.
ja nee
Is de warmtepomp de enige centrale verwarming voor de hele premiewoning?
Dit is altijd van toepassing bij een lucht-waterwarmtepomp. Bij de lucht-luchtwarmtepomp is dit van toepassing als de
warmtepomp gebruikt wordt voor actieve koeling.
ja nee
Is het gebouw na plaatsing van de lucht-luchtwarmtepomp volledig fossielvrij?
ja nee
RESCERT-certificeringsnummer
De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen
RESCERT-certificeringsnummer in of het RESCERT-certificeringsnummer en de naam van de installateur die de
controle heeft uitgevoerd.
RESCERT- 0
certificeringsnummer
voor- en achternaam
aannemer validatie
(indien van toepassing)
```

### mvp-contractor-certificate-heat-pump-residential p-38203f32f22fc10aa9d90864 (context)

```text
Ondertekening
Ik verklaar dat
- ik de warmtepomp heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;
- de geïnstalleerde pomp voldoet aan de normen en eisen vermeld op
www.vlaanderen.be/mijnverbouwpremie;
- de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet
ikzelf;
- ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de
aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde
werken;
- de lucht-luchtwarmtepomp alleen gebruikt kan worden voor actieve koeling als de warmtepomp de enige
centrale verwarming is voor het gehele gebouw en het volledige gebouw fossielvrij is;
- als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw,
o de warmtepomp standaard niet actief kan koelen
o of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer
actief kan koelen;
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 3 van 4
- de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld
door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,
volgens EN 14511;
```

### mvp-contractor-certificate-heat-pump-residential p-090ed91dbb140ed9acb081a2 (context)

```text
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen) , %
lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) kW
,
gaswarmtepomp: geïnstalleerd gasvermogen (kW) kW
,
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen)
lucht-luchtwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns)
```

### mvp-contractor-certificate-heat-pump-residential p-b51dce9c47e1c882511a81b6 (context)

```text
- de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening (EU)
nr. 811/2013 van de commissie van 18 februari 2013 voor ruimteverwarmingstoestellen met warmtepomp en
combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale
seizoensgebonden energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van
110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel
zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden
energie-efficiëntie.
Plaats in het vak hiernaast de stempel van uw onderneming.
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 4 van 4
```

### mvp-contractor-certificate-heat-pump-residential p-542f259396ebc80ab4022127 (context)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-guidance-heat-pump p-b03c2375566a5d3c82f5fb81 (context)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepomp krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
De warmtepomp staat in voor ruimteverwarming, eventueel in combinatie met productie van sanitair warm water en zwembadverwarming.
De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) .
Een lucht-luchtwarmtepomp die actief kan koelen, komt enkel in aanmerking voor een premie
als die de enige centrale verwarming (open definitie) is voor het woongebouw
en als het woongebouw op de datum van de premieaanvraag volledig fossielvrij (open definitie) is.
Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
De installatie of de validatie van de installatie van de warmtepomp moet gebeuren door een Rescert-installateur (open definitie) die minstens over één van onderstaande certificaten beschikt:
voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen
voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen.
Voorwaarde energie-efficiëntie
De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C.
Voor de energie-efficiëntie bij warmtepompen in woningen en appartementen kijken we naar het productlabel of het pakketlabel.
```

### mvp-guidance-heat-pump p-fcebdeac8779e3b4ee6eb8d4 (cited)

```text
Een geothermische warmtepomp, lucht-luchtwarmtepomp en lucht-waterwarmtepomp hebben een productlabel. Ze hebben maar 1 opwekker voor warmte, maar kunnen wel 2 verschillende functies hebben (ruimteverwarming en sanitair warm water). Zo’n productlabel bestaat uit een etiket (met kleurenbalkjes en een letter) en een productkaart (met meer detailinfo). Het etiket volstaat hier om de energie-efficiëntie aan te tonen.
een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming
een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming
een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming
Een hybride lucht-waterwarmtepomp werkt samen met een gascondensatieketel en heeft een pakketlabel. Hier zijn dus twee verschillende opwerkkers voor warmte. Het pakketlabel geldt dus voor de combinatie van de gascondensatieketel en de lucht-waterwarmtepomp. Het pakketlabel bestaat ook uit een etiket (met kleurenbalkjes) en een productkaart met meer informatie. Bij een hybride warmtepomp volstaat het etiket niet, maar is ook de productkaart nodig. Het etiket geeft onvoldoende informatie, omdat dit enkel het label en niet de seizoensgebonden energie-efficiëntie vermeldt. U vindt een voorbeeld van een pakketlabel en productkaart op de pagina ‘Pakketlabel voor verwarmings- en warmwatertoestellen’
een hybride lucht-waterwarmtepomp moet een pakketlabel (open definitie) hebben met een minimale seizoensgebonden energie-efficiëntie ( Ns (open definitie) ) van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem voor sanitair warm water mag niet worden meegerekend. U voegt de productkaart van het pakketlabel van de hybride warmtepomp aan de premieaanvraag toe.
De energie-efficiëntie bij warmtepompen in niet-woongebouwen:
de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is.
Minimum-eis voor verwarming
bij warmtepomp
met vermogen ≤ 12 kW (open definitie) bij warmtepomp
met >12 kW (open definitie) en ≤ 70 kW (open definitie) bij warmtepomp
met > 70 kW (open definitie)
Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns
Lucht-lucht
160% ≤ Ns
137% ≤ Ns
137% ≤ Ns
Lucht-water
123% ≤ Ns 123% ≤ Ns 123% ≤ Ns
```

### mvp-guidance-heat-pump p-aa56dc47560e88587ecd0d80 (context)

```text
Hybride lucht-water 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel
Energie-efficiëntie van de warmtepomp
De energie-efficiëntie van een warmtepomp wordt bepaald volgens Europese regels.
Voor woningen en appartementen gelden:
Gedelegeerde Verordening (EU) nr. 811/2013 over de energie-etikettering van verwarmingstoestellen;
voor airconditioners: Gedelegeerde Verordening (EU) nr. 626/2011 over de energie-etikettering van airconditioners.
Voor niet-woongebouwen gelden:
Verordening (EU) nr. 813/2013 over de eisen inzake ecologisch ontwerp voor verwarmingstoestellen;
voor lucht-luchtwarmtepompen: Verordening (EU) nr. 206/2012 over de eisen inzake ecologisch ontwerp voor airconditioners.
Extra voorwaarden lucht-luchtwarmtepomp
Heel wat warmtepompen kunnen naast verwarmen de ruimte ook koelen (aircofunctie). Plaatst u een lucht-water-, een hybride lucht-water- of een geothermische warmtepomp? Dan mag die warmtepomp actief koelen, zonder bijkomende voorwaarden.
Maar voor toestellen die enkel of hoofdzakelijk bedoeld zijn als airco is een premie niet mogelijk. Daarom zijn er bijkomende voorwaarden voor een lucht-luchtwarmtepomp.
Ofwel is de actieve koelfunctie van de lucht-luchtwarmtepomp permanent uitgeschakeld.
Heeft de lucht-luchtwarmtepomp nog een koelfunctie (dus koelfunctie is niet permanent uitgeschakeld)? Dan is een premie voor de warmtepomp enkel mogelijk als aan deze twee voorwaarden is voldaan:
De lucht-luchtwarmtepomp is de enige centrale verwarming voor uw woning op de datum van de premie aanvraag. Naast de lucht-luchtwarmtepomp is er geen centrale verwarming.
En uw woning is volledig fossielvrij op de datum van de premieaanvraag. Er is geen enkel systeem voor verwarming, sanitair warm water of koken aanwezig dat werkt op fossiele brandstoffen zoals aardgas, stookolie, propaangas.
Voorbeelden
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-2928962c9debe07e05ffe779 (context)

```text
(11) | Voor het vaststellen van de eisen inzake ecologisch ontwerp, moet de op het etiket te vermelden informatie worden verkregen door middel van betrouwbare, nauwkeurige en reproduceerbare methoden die beantwoorden aan erkende moderne meet- en berekeningstechnieken, met inbegrip van, voor zover beschikbaar, geharmoniseerde normen die door Europese normalisatie-instanties zijn opgesteld op verzoek van de Commissie, in overeenstemming met de procedures bepaald in Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften en regels betreffende de diensten van de informatiemaatschappĳ (4).
(12) | In deze verordening moeten een eenvormig ontwerp en een eenduidige inhoud van de productetiketten voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen worden gespecificeerd.
(13) | Voorts moeten in deze verordening eisen worden vastgesteld voor de productkaart en de technische documentatie van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen.
(14) | Daarnaast moeten bij deze verordening eisen worden vastgesteld voor de informatie die moet worden verstrekt bij elke vorm van verkoop op afstand van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen, alsook in de reclame en het technisch promotiemateriaal voor deze verwarmingstoestellen.
(15) | Naast de bij deze verordening bepaalde productetiketten en de productkaarten voor onafhankelijk werkende ruimteverwarmingstoestellen en voor combinatieverwarmingstoestellen, moeten op de productkaarten van de leveranciers gebaseerde etiketten en productkaarten voor pakketten waarborgen dat de eindgebruiker een gemakkelijke toegang heeft tot informatie over de energieprestatie van pakketten van verwarmingstoestellen in combinatie met zonne-energie-installaties en/of temperatuurregelaars. Dergelijke pakketten kunnen de meest efficiënte klasse A+++ bereiken.
(16) | Het is passend deze verordening te herzien in het licht van de technologische vooruitgang,
HEEFT DE VOLGENDE VERORDENING VASTGESTELD:
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-4ae78f30e0408e3636616760 (cited)

```text
Artikel 1
Onderwerp en toepassingsgebied
1. Bij deze verordening worden eisen vastgesteld voor de energie-etikettering van en het verstrekken van aanvullende productinformatie voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen ≤ 70 kW, met temperatuurregelaars en zonne-energie-installaties.
2. Deze verordening is niet van toepassing op:
a) | verwarmingstoestellen die specifiek zijn ontworpen om te werken op gasvormige of vloeibare brandstoffen die voornamelijk zijn geproduceerd uit biomassa;
b) | verwarmingstoestellen die gebruikmaken van vaste brandstoffen;
c) | verwarmingstoestellen die binnen de werkingssfeer vallen van Richtlijn 2010/75/EU van het Europees Parlement en de Raad (5);
d) | verwarmingstoestellen die uitsluitend warmte opwekken voor het verstrekken van warm drinkwater en warm water voor sanitaire toepassingen;
e) | verwarmingstoestellen voor het opwarmen en distribueren van gasvormige media voor warmteoverdracht zoals damp of lucht;
f) | ruimteverwarmingstoestellen met warmtekrachtkoppeling met een maximaal elektrisch vermogen van 50 kW of hoger.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-6b0036df3de498e8edde146c (context)

```text
Artikel 2
Definities
In aanvulling op de in artikel 2 van Richtlijn 2010/30/EG vastgestelde definities gelden voor de doeleinden van deze verordening de volgende definities:
1. „verwarmingstoestel”: een ruimteverwarmingstoestel of een combinatieverwarmingstoestel;
2. „ruimteverwarmingstoestel”: een toestel dat
a) | warmte levert aan een centraal verwarmingssysteem dat is gevuld met water, om de binnentemperatuur in een gesloten ruimte, zoals een gebouw, een woning, een verblijfplaats of een kamer op een gewenst niveau te brengen en te handhaven, en
b) | uitgerust is met één of meerdere warmtegeneratoren;
3. „combinatieverwarmingstoestel”: een ruimteverwarmingstoestel dat ook is ontworpen om warmte te leveren voor warm drinkwater of warm water voor sanitaire doeleinden op bepaalde temperaturen, in bepaalde hoeveelheden en aan bepaalde debieten met bepaalde tussenpozen, en dat gekoppeld is aan een externe voorziening van drinkwater of water voor sanitaire doeleinden;
4. „centraal verwarmingssysteem op basis van water”: een systeem dat water als middel voor de warmteoverdracht gebruikt om centraal opgewekte warmte te distribueren over warmtelichamen voor ruimteverwarming in gebouwen, of delen daarvan;
5. „warmtegenerator”: het onderdeel van een verwarmingstoestel dat de warmte genereert via een of meerdere van de volgende processen:
a) | verbranding van fossiele brandstoffen en/of biobrandstoffen;
b) | gebruik van het joule-effect in verwarmingselementen met elektrische weerstand;
c) | opvangen van omgevingswarmte uit een luchtbron, waterbron of grondbron, en/of afvalwarmte;
6. „nominale warmteafgifte” (Prated): de aangegeven warmteafgifte van het verwarmingstoestel bij het voorzien van ruimteverwarming onder nominale standaardomstandigheden, uitgedrukt in kW; voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp zijn de nominale standaardomstandigheden voor het vaststellen van de nominale warmteafgifte de referentieontwerpvoorwaarden, als bepaald in bijlage VII, tabel 10;
7. „nominale standaardomstandigheden”: de functioneringsomstandigheden van verwarmingstoestellen onder gemiddelde klimaatomstandigheden voor de vaststelling van de nominale warmteafgifte, de seizoensgebonden energie-efficiëntie voor ruimteverwarming, de energie-efficiëntie voor waterverwarming en het geluidsvermogensniveau;
8. „biomassa”: de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische herkomst uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, alsmede de biologisch afbreekbare fractie van industrieel en huishoudelijk afval;
9. „biobrandstof”: een gasvormige of vloeibare brandstof die gewonnen is uit biomassa;
10. „fossiele brandstof”: een gasvormige of vloeibare brandstof van fossiele oorsprong;
11. „ruimteverwarmingstoestel met warmtekrachtkoppeling”: een toestel dat in een enkel proces zowel warmte als elektriciteit genereert;
12. „temperatuurregelaar”: het apparaat dat met de eindgebruiker communiceert ten aanzien van de waarden en tijden van de gewenste binnentemperatuur en dat relevante gegevens levert aan een interface van het verwarmingstoestel, zoals een centrale verwerkingseenheid, om de binnentemperatuur/-temperaturen te helpen regelen;
```

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (context)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (cited)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (context)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### mvp-technical-ministerial-decree-2026 p-5a70408ba277ba7fcefa3b02 (context)

```text
De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (context)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (cited)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### mvp-technical-ministerial-decree-2026 p-d2ce736bf1a1c320abb08c75 (context)

```text
2. Lucht/water A+ A+ 123% <= Ns*
3. Lucht/lucht A+ 137% <= Ns**
137% <= Ns**
4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
*** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft.
```

## lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e

- inputSha256: `9773d28fc7b318082736f6547b6ff6c64ab3cce81d163d6e0313e9cb6dbb1d33`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e",
 "kind": "obligation",
 "title": "Flemish ministerial decree of 28 December 2018, art. 50, third to fifth paragraphs (version from 1 January 2019): for the certificate of competence or aspirant certificate, a candidate for category 3° (combined solar thermal) must already hold the exam certificate for category 2°; category 6° (heat pumps) is open to the basic professions of electrotechnical activities, central heating/air-conditioning/gas/sanitary installation and refrigeration installer; and the relevant professional experience required by art. 8.5.1, § 3, 3° of the Energy Order is defined per category (1°, 2°, 3°, 5°, 6°, 7° and 8°; no entry for categories 1°/1 and 4°)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 50. ( 01/01/2019 - ... )"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant te verkrijgen voor de categorie, vermeld in artikel 8.5.1, § 1, 3° van het Energiebesluit van 19 november 2010, moet de kandidaat reeds een getuigschrift hebben behaald voor het slagen voor het examen voor de categorie, vermeld in artikel 8.5.1, § 1, 2° van het Energiebesluit van 19 november 2010."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant voor de categorie, vermeld in artikel 8.5.1, § 1, 6° van het Energiebesluit van 19 november 2010, te verkrijgen, komen de volgende basisberoepen in aanmerking:\n1° Elektrotechnische activiteiten;\n2° Installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;\n3° Installateur-frigorist."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De beroepservaring, vermeld in artikel 8.5.1, § 3, 3° van het Energiebesluit van 19 november 2010, betreft volgende ervaring:"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° voor de categorie vermeld in artikel 8.5.1, § 1, 1° : elektrotechnische activiteiten of dakdekkers- en waterdichtingsactiviteiten;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° voor de categorie vermeld in artikel 8.5.1, § 1, 2° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of dakdekkers- en waterdichtingsactiviteiten;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° voor de categorie vermeld in artikel 8.5.1, § 1, 3° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° voor de categorie vermeld in artikel 8.5.1, § 1, 5° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° voor de categorie vermeld in artikel 8.5.1, § 1, 6° : elektrotechnische activiteiten of installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of installateur-frigorist;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "6° voor de categorie vermeld in artikel 8.5.1, § 1, 7° : boorder of geologie;"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "7° voor de categorie vermeld in artikel 8.5.1, § 1, 8° : binnenmuurisolatiewerkzaamheden."
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-81420ea41c11bbcbad85f728",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-81420ea41c11bbcbad85f728",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "de installatie van een biomassakachel voor gedecentraliseerde verwarming;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-81420ea41c11bbcbad85f728",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;"
  }
 ],
 "actor": {
  "text": "A natural person applying for the certificate of competence or the aspirant certificate for an installer category.",
  "evidenceIds": [
   "e2",
   "e3",
   "e13"
  ]
 },
 "action": {
  "text": "Meet the category-specific prerequisite (category 3°: prior exam certificate for category 2°), basic-profession condition (category 6°) and the kind of professional experience listed for the category.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Category 3°: the candidate must already hold a certificate (getuigschrift) of passing the exam for category 2°.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Category 6°: eligible basic professions are electrotechnical activities; installation of central heating, air-conditioning, gas and sanitary; refrigeration installer (installateur-frigorist).",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Professional experience per category: 1° electrotechnical or roofing and waterproofing; 2° central heating/air-conditioning/gas/sanitary installation or roofing and waterproofing; 3° and 5° central heating/air-conditioning/gas/sanitary installation; 6° electrotechnical, central heating/air-conditioning/gas/sanitary installation or refrigeration installer; 7° driller or geology; 8° interior wall insulation work. The Energy Order requires at least one month of relevant experience for the category (art. 8.5.1, § 3, 3°) and lets the minister set its content.",
   "evidenceIds": [
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "e10",
    "e11",
    "e12",
    "e16"
   ]
  },
  {
   "text": "Art. 50 has no experience entry for category 1°/1 (photovoltaic systems with energy storage and demand-responsive charge points) or category 4° (biomass stove for decentralised heating), both listed in art. 8.5.1, § 1 of the Energy Order; what experience counts for them is unknown, not 'none required'.",
   "evidenceIds": [
    "e4",
    "e14",
    "e15"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.",
  "Energy Order of 19 November 2010 (source flemish-energy-decree-2010, Codex consolidation, art. 8.5.1 version from 8 January 2026) read for §§ 1 to 3: § 1 lists categories 1°, 1°/1 (photovoltaic systems with energy storage and demand-responsive charge points), 2° to 8°; § 3 requires a natural person, the training, an exam certificate not older than twelve months, at least one month of relevant professional experience and the minister's basic-profession conditions. Art. 50 (version from 2019) names no experience for category 1°/1 (added to § 1 later) or 4° (biomass stove). What experience counts for those categories is unknown: the archived text does not say, and this must not be read as 'no experience required'.",
  "Flie could store a worker's certificate category and basic profession as company data and warn, for display only, when a premium-related job is planned without a recorded holder; it cannot verify the certificate.",
  "Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or holds a valid certificate. Empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist.",
  "LR5 improvement 2026-12-11: created as an atomic successor of lk-884cd71a-91c8-4413-bd5b-62d845624f71, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled art. 49 and the separate rules of art. 50."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-884cd71a-91c8-4413-bd5b-62d845624f71",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor: the category prerequisites, basic professions and professional experience of art. 50, third to fifth paragraphs, which the original bundled with art. 49 and the module rule."
  }
 ]
}
```

### flemish-energy-ministerial-decision p-de27433c1db64ca22208715d (context)

```text
Onderafdeling 2. Certificering van aannemers en installateurs (... - ...)
```

### flemish-energy-ministerial-decision p-26fb8f571955b6a483e69d28 (cited)

```text
Artikel 50. ( 01/01/2019 - ... )
Om een getuigschrift van een opleidingsinstelling voor een bepaalde categorie, vermeld in artikel 8.5.1, § 1 van het Energiebesluit van 19 november 2010, te krijgen, moet de kandidaat alle modules van de voor die categorie van toepassing zijnde opleiding hebben gevolgd.
In afwijking van het eerste lid moet een kandidaat om een getuigschrift van een opleidingsinstelling voor de categorie, vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, te krijgen, minstens volgende modules van de opleiding hebben gevolgd:
1° module over wettelijk kader, subsidieregeling en essentiële aspecten bij de plaatsing van binnenmuurisolatie, in minimaal 1 lesuur;
2° alle modules, indien een deelnemer de opleiding moet volgen alvorens opnieuw te kunnen deelnemen aan het examen, zoals vermeld in artikel 8.5.1, § 5, vijfde lid van het Energiebesluit van 19 november 2010, in minimaal 7 lesuren.
Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant te verkrijgen voor de categorie, vermeld in artikel 8.5.1, § 1, 3° van het Energiebesluit van 19 november 2010, moet de kandidaat reeds een getuigschrift hebben behaald voor het slagen voor het examen voor de categorie, vermeld in artikel 8.5.1, § 1, 2° van het Energiebesluit van 19 november 2010.
Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant voor de categorie, vermeld in artikel 8.5.1, § 1, 6° van het Energiebesluit van 19 november 2010, te verkrijgen, komen de volgende basisberoepen in aanmerking:
1° Elektrotechnische activiteiten;
2° Installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
3° Installateur-frigorist.
De beroepservaring, vermeld in artikel 8.5.1, § 3, 3° van het Energiebesluit van 19 november 2010, betreft volgende ervaring:
1° voor de categorie vermeld in artikel 8.5.1, § 1, 1° : elektrotechnische activiteiten of dakdekkers- en waterdichtingsactiviteiten;
2° voor de categorie vermeld in artikel 8.5.1, § 1, 2° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of dakdekkers- en waterdichtingsactiviteiten;
3° voor de categorie vermeld in artikel 8.5.1, § 1, 3° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
4° voor de categorie vermeld in artikel 8.5.1, § 1, 5° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
5° voor de categorie vermeld in artikel 8.5.1, § 1, 6° : elektrotechnische activiteiten of installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of installateur-frigorist;
6° voor de categorie vermeld in artikel 8.5.1, § 1, 7° : boorder of geologie;
7° voor de categorie vermeld in artikel 8.5.1, § 1, 8° : binnenmuurisolatiewerkzaamheden.
```

### flemish-energy-ministerial-decision p-0c0ad90f9c6bf221344a0bca (context)

```text
[Onderafdeling 3. Verlenging (ing. MB 10 december 2020, art. 4, I: 1 januari 2021)] (... - ...)
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (cited)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-energy-decree-2010 p-85daf17d88995287cf939e5b (context)

```text
§ 4. ...
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```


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
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-06b6920e-1d54-498f-8bd4-0333c112ab1f

- inputSha256: `f5139b71e3066f19fe799a15a2bd7fd6e336fa621586c523e2b428bc08ce8a9a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-06b6920e-1d54-498f-8bd4-0333c112ab1f",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 6: intentionally added asbestos fibres",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-57d42c3879418cbfc643f090",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-57d42c3879418cbfc643f090",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn."
  }
 ],
 "actor": {
  "text": "Manufacturers, suppliers and users of the listed asbestos fibres or articles and mixtures intentionally containing them.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not manufacture, place on the market or use the covered fibres, articles or mixtures.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Legacy articles installed or operating before 1 January 2005 may remain in use until removal or replacement, subject to national restrictions.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 6, points 1–2. The special chrysotile electrolysis derogation ended on 1 July 2025 in the archived wording. Legacy use is not permission to install or reuse asbestos; Belgian removal, waste and worker-protection rules require separate evidence.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

## lk-0d239501-5d3b-41e2-be46-0388dfc76d6c

- inputSha256: `55ce0e64231e309d641376c9c160946518bbfc20711c32b699f6d52f5b953e78`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0d239501-5d3b-41e2-be46-0388dfc76d6c",
 "kind": "threshold",
 "title": "Flemish VLAREM II art. 4.4.7.2.2bis (non-channelled dust emissions): silos for dusty substances of dust category SC1 (dust-sensitive, not wettable) or SC2 (dust-sensitive, wettable) are fitted with a dust removal installation, with a dust emission limit value of 10 mg/Nm³; for installations permitted before 1 July 2014 this applies from 1 July 2017",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9df34378171a26e81b9b36d",
   "versionId": "",
   "versionStart": "2014-10-02",
   "versionEnd": "",
   "quote": "Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9df34378171a26e81b9b36d",
   "versionId": "",
   "versionStart": "2014-10-02",
   "versionEnd": "",
   "quote": "Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9df34378171a26e81b9b36d",
   "versionId": "",
   "versionStart": "2014-10-02",
   "versionEnd": "",
   "quote": "ART. 4.4.7.2.2bis. (vanaf 2014-10-02)"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-87fd1d1174fb9dab07442b57",
   "versionId": "",
   "versionStart": "2013-04-19",
   "versionEnd": "",
   "quote": "§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9df34378171a26e81b9b36d",
   "versionId": "",
   "versionStart": "2014-10-02",
   "versionEnd": "",
   "quote": "Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-fd355f6b8c5aa3b9e6eca6b0",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-dfa05101451144b877e58355",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Cement | vochtgehalte 0,3 % | SC1 | 5)"
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-bba69c450484a67ccd845958",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Gips | | SC1"
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-d088c7e86d113785730a343c",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)"
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-aae6ff484820d53a326d2261",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2"
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b95b106c96f5ee35348b7ce6",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3"
  }
 ],
 "actor": {
  "text": "The operator of a classified installation with silos storing SC1 or SC2 dusty substances.",
  "evidenceIds": [
   "e1",
   "e5",
   "e4"
  ]
 },
 "action": {
  "text": "Fits the silos with a dust removal installation meeting the dust emission limit value.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Applies to silos storing dusty substances of dust category SC1 or SC2.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  },
  {
   "text": "Annex 4.4.7.1 (version from 1 October 2019) places cement (moisture 0.3 %) and gypsum in SC1 and fly ash (moisture < 1 %) and coarse sand for concrete, masonry and filter use in SC2, so silos of these products fall under the rule; coarse aggregate for concrete (gravel, limestone, granulate) is SC3 and does not.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9",
    "e10",
    "e11",
    "e12"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "For installations permitted before 1 July 2014, the rule applies from 1 July 2017.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Dust emission limit value 10 mg/Nm³ (the source shows 'mg/Nm®'; the quote stops before that character; see the limitations).",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "limitations": [
  "Research package rq-294c1b34fbdcf3b344f145678c4f00bc (flemish-vlarem-ii-1995). Assigned passage p-b9df34378171a26e81b9b36d; context passages p-4a670db8708e3fb17d08efb8 (art. 4.4.7.2.1, version from 1 October 2019, dust categories) and p-87fd1d1174fb9dab07442b57 (art. 4.4.7.1.1 § 1).",
  "Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.4.7.1.1 (version from 19 April 2013), art. 4.4.7.2.1 (version from 1 October 2019) and art. 4.4.7.2.2bis (version from 2 October 2014) as the current versions, with no later or announced future version. Annex 4.4.7.1 is cited in its version from 1 October 2019, also current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.",
  "Unit (phase-2 follow-up): the character after 'mg/Nm' is U+00AE ('®') in Codex Vlaanderen itself, both in the consolidated article (WetgevingArtikelVersie 1250473, read on 9 December 2026) and in Codex's copy of the inserting provision (art. 4.1.2.4 of the Flemish government decree of 16 May 2014, 'titel III van het VLAREM', Belgian Official Gazette 22 September 2014, p. 74170, numac 2014035934); it is not an error of Flie's conversion. The Gazette original could not be read (the Gazette site answered with a bot challenge). VLAREM II writes every comparable limit as 'mg/Nm³' or 'mg/Nm3' and the same character appears once more, in an NOx limit, so 'mg/Nm³' is the evident reading, but it stays unconfirmed against the Gazette; the quote stops before the character. Section 4.4.7 applies to classified installations; whether a mobile cement silo on a construction site is part of a classified installation was not verified (art. 5.30.0.1 § 2 excludes concrete and mortar mixers and works-linked mineral treatment from chapter 5.30, and rubric 30.3 classifies mortar and concrete plants by installed power, see lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf).",
  "The scope rule for the special dust provisions (art. 4.4.7.2.3) is proposed in a concurrent batch (lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213); it names arts. 4.4.7.2.4 to 4.4.7.2.9, so whether it also limits art. 4.4.7.2.2bis was not established.",
  "For Flie: no measurement belongs in Flie; a company that runs a classified depot with silos could record the permit condition as its own data.",
  "Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-76ada976dabee51405961405 (context)

```text
ART. 4.1.13.5. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-b9df34378171a26e81b9b36d (cited)

```text
ART. 4.4.7.2.2bis. (vanaf 2014-10-02)
Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie. Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm®.
Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-d2c6233d5f77b873cd28916e (context)

```text
ART. 5.20.3.1. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d022b594267c49b159220165 (context)

```text
ART. 4.4.7.1.1. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-87fd1d1174fb9dab07442b57 (cited)

```text
§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden.
De maatregelen houden rekening met het type en de eigenschappen van de stuivende stoffen of zijn componenten, de (ont)ladingsinstallatie en -methode, de massastroom, de meteorologische omstandigheden, storingen aan installaties en de locatie van de (ont)laadplaats. Ook veiligheidsaspecten worden in rekening gebracht.
```

### flemish-vlarem-ii-1995 p-63fd265cf3468851b75d0c71 (context)

```text
§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren. Stoffilters worden tijdig vervangen om de goede werking te verzekeren.
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (context)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-ac549ce3116ebb21404893c2 (context)

```text
| fluid cokes | SC1
Derivaten en aanverwante producten | aardappelmeel | SC1
| aardappelschijfjes | SC1
| alfalfapellets | SC1
| amandelmeel | SC1
| appelpulppellets | SC1
| babassupellets | SC1
| babassuschroot | SC1
| beendermeel | SC1
| beenderschroot | SC1
| bierbostelpellets | SC1
| bladmeelpellets | SC1
| boekweitmeel | SC1
| cacaobonen | SC1 | 3)
| corndistillergrainpellets | SC1
| corndistillergrainmeel | SC1
| corncobpellets | SC1
| cornplantpellets | SC1
| citruspellets | SC1
| D.F.G. pellets (maiskiempellets) | SC1
```

### flemish-vlarem-ii-1995 p-b02719ff4d4c63be4aa3f3ed (context)

```text
| sweetpotatopellets | SC1
| tapiochips | SC1
| tapiocabrokjes | SC1
| tapiocapellets, hard | SC1
| tapiocapellets, natives | SC1
| tarwemeel | SC1
| tarwepellets | SC1
| theepellets | SC1
| tucumschroot | SC1
| veevoederpellets | SC1
| zonnebloemzaadpellets | SC1
| zonnebloemzaadschroot | SC1
Dolomiet | brokken | SC3
| gemalen | SC1
Erts | amarilerts, brokken | SC3
| chroomerts | SC2
| ijzererts (zie IJzererts)
| kopererts | SC2
| looderts | SC2
| mangaanerts | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-bba69c450484a67ccd845958 (cited)

```text
| tantalieterts | SC2
| titaanerts (zie Titaan)
| zinkblende | SC2
Ferrochroom, brokken | | SC3
Ferrofosfor, brokken | | SC3
Ferromangaan, brokken | | SC3
Ferrosilicium, brokken | | SC1
Fosfaat | gehalte vrij vocht >4 gew % | SC2
| gehalte vrij vocht <1 gew % | SC1
Gips | | SC1
| gipsstof grof (vochtgehalte 33,5 %) | SC2 | 4)
Glasafval | | SC3
Graan | boekweit | SC1
| gerst (vochtgehalte 4,2 %) | SC1 | 5)
| gort | SC1
| haver | SC3
| haverscreenings | SC1
| kaficorn | SC1
| lijnzaadscreenings | SC1
| maïs | SC1
```

### flemish-vlarem-ii-1995 p-b95b106c96f5ee35348b7ce6 (context)

```text
| milicorn | SC1
| mout | SC1
| raapzaadscreenings | SC1
| ricehusk | SC1
| rogge | SC1
| rijst | SC3
| sojagrits | SC1
| sorghumzaad | SC1
| tarwe | SC1
Graniet | | SC2 | 4)
Grind
Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3
Grond | grond (vochtgehalte 4,5 %) | SC2 | 4)
| leemgrond (vochtgehalte 3,6 %) | SC2 | 4)
| veengrond (vochtgehalte 50 %) | SC2 | 5)
| veengrond (vochtgehalte 60 %) | SC3 | 5)
| Klei- en leemgrond | SC2
Hoogovenslakken | | SC2
| slakken (vochtgehalte 0,2 %) | SC2 | 5)
Huisvuil | | ..
```

### flemish-vlarem-ii-1995 p-9a380d236452f66cc3cf9e09 (context)

```text
| linzen | SC1
| lupinezaad | SC1
| paardenbonen | SC1
| sojabonen | SC1
| sojabeanhusk | SC1
| sojascreenings | SC1
| wikken | SC1
Piekijzer | | SC2
Puin | te breken en te zeven - bevochtigbaar | SC2
| te breken en te zeven - niet bevochtigbaar | SC1
Puingranulaat | | SC3 | 5)
Pyrietas | | SC2
Polymeerprodukten | kunststofpoeder | SC1
Potas | | SC1
Puimsteen | | SC3
Roet | | SC1
Schroot | ferrometaal met een belangrijke mate van roestvorming | SC2
| schroot als reststof uit een afvalverbrandingsinstallatie | SC2
Shredderafval | lichte fractie (fluff en fines) en zware fractie | SC2
Shreddervoormateriaal | schroot en metaalhoudende materialen die bestemd zijn om verwerkt te worden in een metaalshredder | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-d088c7e86d113785730a343c (cited)

```text
Sillimaniet | | SC3
Sintels, slakken | | SC2
Sintermagnesiet | | SC1
Soda | | SC1
Suiker | | SC3
Talk | gemalen | SC1
| gebroken | SC1
Tapioca (zie Derivaten)
Titaan | ilmeniet | SC3
| rutiel | SC1
| rutielzand | SC1
| rutielslakken | SC3
Toonaarde (zie Aluinaarde)
Ureum | | SC1
Vanadiumslakken | | SC2
Veltspaat | | SC3
Vermiculiet | brokken | SC1
| gemalen | SC1
Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)
Vloeispaat | | SC3
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (context)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (context)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-7449c19f7a1e012d8e492100 (context)

```text
IJzererts | Beeshoek, fijn erts | SC3 | 1)
| Beeshoek, stuk erts | SC3 | 1)
| Bomi Hill, stuk erts | SC2
| Bong Range pellets | SC3 | 1)
| Bong Range concentraat | SC2 | 2)
| Braz. Nat. erts | SC2
| Carol Lake pellets | SC3 | 1)
| Carol Lake concentraat | SC2 | 2)
| Cassinga, fijn erts | SC2
| Cassinga, stuk erts | SC3 | 1)
| Cassinga pellets | SC3
| Cerro Bolivar erts | SC2
| Coto Wagner erts | SC3 | 2)
| Dannemora erts | SC2
| El Pao, fijn erts | SC2
| Fabrica pellets | SC3 | 1)
| Fabrica Sinter Feed | SC3
| Fabrica Special pellet ore | SC3
| F'Derik Ho | SC2
| Fire Lake pellets | SC3 | 1)
```

## lk-2e357e8a-9bf4-41df-8d25-fdf4d0ef631d

- inputSha256: `494c74c531cad9c573830e0f0e84c2710639a09cdf4d1029e204ce58c8b56881`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2e357e8a-9bf4-41df-8d25-fdf4d0ef631d",
 "kind": "obligation",
 "title": "VLAREM II art. 6.12.4: during demolition in dry weather or in wind that causes visible dust spread, misting or another form of wetting is provided to prevent dust spreading to the surroundings, as far as compatible with safety rules and road-user safety; demolition lasting less than a day is excepted",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-6408a60dc5b0bb3d5aa2f9aa",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Bij sloopwerkzaamheden onder droge weersomstandigheden of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, wordt, voor zover dit verenigbaar is met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg, in een verneveling of andere vorm van bevochtiging voorzien om stofverspreiding naar de omgeving te voorkomen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-6408a60dc5b0bb3d5aa2f9aa",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Uitgezonderd zijn de sloopwerkzaamheden die minder dan een dag duren."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7994c675b60f28b2be8bcd8a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ba0b0de9b2f5ff9755e3678c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."
  }
 ],
 "actor": {
  "text": "The executor of the works (the article uses an impersonal form; art. 6.12.8 names the executor).",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Provide misting or another form of wetting during demolition to prevent dust spreading to the surroundings.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Chapter 6.12 applies to all outdoor building, demolition and infrastructure works carried out by a contractor (art. 6.12.1).",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Demolition in dry weather or in wind that causes visibly perceptible dust spread.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "As far as compatible with safety rules and the safety of public-road users.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Demolition works lasting less than a day.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "Applies to the executor from 1 January 2017.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "'Droge weersomstandigheden' and visible dust spread are not defined further in the passage; any weather-based prompt in Flie would be the company's own judgement.",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-319024e51a70d8bfa3b292e9 (context)

```text
ART 6.12.3. (vanaf 2016-09-05)
De uitvoerder van de werken neemt maatregelen om de stofemissies die afkomstig zijn van breekwerken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, te voorkomen. Daarvoor neemt de uitvoerder van de werken, rekening houdend met de lokale situatie, minstens een van de volgende maatregelen, voor zover ze realiseerbaar zijn rekening houdend met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg :
1° de afscherming van de locatie waar de activiteiten worden uitgevoerd, met doeken of zeilen zodat stofverspreiding naar de omgeving wordt voorkomen;
2° de beneveling van de locatie waar de activiteiten worden uitgevoerd;
3° de bevochtiging ter hoogte van de apparatuur die leidt tot stofvorming;
4° het gebruik van een rechtstreekse stofafzuiging op breekhamers, polijstmachines, slijpschijven, boormachines, freesmachines en schuurmachines.
Dit artikel is niet van toepassing op werven waarvan de totale duur van de werken minder dan een dag bedraagt.
```

### flemish-vlarem-ii-1995 p-6408a60dc5b0bb3d5aa2f9aa (cited)

```text
ART 6.12.4. (vanaf 2016-09-05)
Bij sloopwerkzaamheden onder droge weersomstandigheden of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, wordt, voor zover dit verenigbaar is met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg, in een verneveling of andere vorm van bevochtiging voorzien om stofverspreiding naar de omgeving te voorkomen. Uitgezonderd zijn de sloopwerkzaamheden die minder dan een dag duren.
```

### flemish-vlarem-ii-1995 p-3cf714be7f9d14af80ec4365 (context)

```text
ART 6.12.5. (vanaf )
Technische installaties die stofemissies veroorzaken en installaties voor de reductie van stofemissies worden onderhouden en gecontroleerd om stofemissies te voorkomen. Stoffilters worden tijdig vervangen om de goede werking ervan te verzekeren.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (context)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (cited)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (context)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

## lk-656bcec1-028e-4fd5-893b-60c4cf1f5396

- inputSha256: `b5e898b7efa10d259569168480ca6e3eeec9c73cbc70595e9963128fa061a5b1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-656bcec1-028e-4fd5-893b-60c4cf1f5396",
 "kind": "obligation",
 "title": "VLAREM II art. 6.12.3: the executor of outdoor building, demolition or infrastructure works prevents dust from crushing, sandblasting, polishing, grinding, drilling, milling, sawing and demolition by taking, depending on the local situation, at least one of four measures (screening with sheets or tarpaulins, misting, wetting at the equipment, direct dust extraction on the tools), as far as compatible with safety rules and road-user safety; not for sites whose works last less than a day",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-319024e51a70d8bfa3b292e9",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken neemt maatregelen om de stofemissies die afkomstig zijn van breekwerken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, te voorkomen. Daarvoor neemt de uitvoerder van de werken, rekening houdend met de lokale situatie, minstens een van de volgende maatregelen, voor zover ze realiseerbaar zijn rekening houdend met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-319024e51a70d8bfa3b292e9",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° de afscherming van de locatie waar de activiteiten worden uitgevoerd, met doeken of zeilen zodat stofverspreiding naar de omgeving wordt voorkomen;\n2° de beneveling van de locatie waar de activiteiten worden uitgevoerd;\n3° de bevochtiging ter hoogte van de apparatuur die leidt tot stofvorming;\n4° het gebruik van een rechtstreekse stofafzuiging op breekhamers, polijstmachines, slijpschijven, boormachines, freesmachines en schuurmachines."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-319024e51a70d8bfa3b292e9",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Dit artikel is niet van toepassing op werven waarvan de totale duur van de werken minder dan een dag bedraagt."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7994c675b60f28b2be8bcd8a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ba0b0de9b2f5ff9755e3678c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."
  }
 ],
 "actor": {
  "text": "The executor of the works.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Prevent dust emissions from crushing, sandblasting, polishing, grinding, drilling, milling, sawing and demolition by taking at least one of the listed measures.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Chapter 6.12 applies to all outdoor building, demolition and infrastructure works carried out by a contractor (art. 6.12.1).",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "The measure is chosen taking the local situation into account and only as far as it is feasible given safety rules and the safety of public-road users.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Sites whose works last less than a day in total.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Applies to the executor from 1 January 2017.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least one of four measures: screening with sheets or tarpaulins, misting the location, wetting at the dust-producing equipment, direct dust extraction on breakers, polishers, grinders, drills, milling and sanding machines.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Whether the measure taken must be recorded or shown to a supervisor is not stated in this article.",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (context)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

### flemish-vlarem-ii-1995 p-319024e51a70d8bfa3b292e9 (cited)

```text
ART 6.12.3. (vanaf 2016-09-05)
De uitvoerder van de werken neemt maatregelen om de stofemissies die afkomstig zijn van breekwerken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, te voorkomen. Daarvoor neemt de uitvoerder van de werken, rekening houdend met de lokale situatie, minstens een van de volgende maatregelen, voor zover ze realiseerbaar zijn rekening houdend met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg :
1° de afscherming van de locatie waar de activiteiten worden uitgevoerd, met doeken of zeilen zodat stofverspreiding naar de omgeving wordt voorkomen;
2° de beneveling van de locatie waar de activiteiten worden uitgevoerd;
3° de bevochtiging ter hoogte van de apparatuur die leidt tot stofvorming;
4° het gebruik van een rechtstreekse stofafzuiging op breekhamers, polijstmachines, slijpschijven, boormachines, freesmachines en schuurmachines.
Dit artikel is niet van toepassing op werven waarvan de totale duur van de werken minder dan een dag bedraagt.
```

### flemish-vlarem-ii-1995 p-6408a60dc5b0bb3d5aa2f9aa (context)

```text
ART 6.12.4. (vanaf 2016-09-05)
Bij sloopwerkzaamheden onder droge weersomstandigheden of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, wordt, voor zover dit verenigbaar is met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg, in een verneveling of andere vorm van bevochtiging voorzien om stofverspreiding naar de omgeving te voorkomen. Uitgezonderd zijn de sloopwerkzaamheden die minder dan een dag duren.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (context)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (cited)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

## lk-66823804-3150-4460-9b0c-8e13b858e6f9

- inputSha256: `5d5f5fc6f2f3b1e3cb7dcd88b24d7848531362305909588b5ea5ab86dd9ab796`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-66823804-3150-4460-9b0c-8e13b858e6f9",
 "kind": "obligation",
 "title": "VLAREM II art. 6.4.0.1, § 1: when asbestos is used or asbestos-containing products are worked on, the necessary measures are taken to reduce and prevent asbestos emissions and asbestos waste at source as far as reasonably possible, including that asbestos fibres or dust are not released during transport, loading and unloading of asbestos waste, that such waste is treated, packed or covered so no particles enter the environment, and that no asbestos enters the environment during demolition of asbestos-containing buildings, structures and installations",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8ea3a6976d956aa61866630c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "§ 1. Overeenkomstig de EG-richtlijn 87/217/EEG van 19 maart 1987 dienen bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorkomen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8ea3a6976d956aa61866630c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;\n2° afvalstoffen die asbestvezels of -stof bevatten, zodanig worden behandeld, verpakt zijn of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8ea3a6976d956aa61866630c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "4° bij de sloop van asbestbevattende gebouwen, constructies en installaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen geen asbest in het milieu terechtkomt. Tevens zijn hierop van toepassing de emissiegrenswaarden zoals vermeld in bijlage 4.4.2, 15°."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8ea3a6976d956aa61866630c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieuverontreiniging door asbestvezels of -stof veroorzaken;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e15c4e2489ceef55a1caced5",
   "versionId": "",
   "versionStart": "2025-12-05",
   "versionEnd": "",
   "quote": "15° de volgende vezelachtige silicaten (asbest) :"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e15c4e2489ceef55a1caced5",
   "versionId": "",
   "versionStart": "2025-12-05",
   "versionEnd": "",
   "quote": "- 5000 mo/uur of meer | | 0,1 mg/Nm3\n- < 5000 mo/uur | | 500 mg asbest/ uur"
  }
 ],
 "actor": {
  "text": "Anyone using asbestos or working with asbestos-containing products (the passage names no specific actor).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take the necessary measures to reduce and prevent asbestos emissions to the environment and asbestos waste at source, as far as reasonably possible.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Transport, loading and unloading of waste containing asbestos fibres or dust: no release to air and no loss of liquids that may contain fibres.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Waste containing asbestos fibres or dust is treated, packed or covered so that no asbestos particles enter the environment.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Activities connected with working with asbestos-containing products cause no significant environmental pollution by asbestos fibres or dust.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Demolition of asbestos-containing buildings, structures and installations and removal of asbestos from them: no asbestos enters the environment; the emission limit values of annex 4.4.2, 15° also apply.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Annex 4.4.2, 15° (version from 5 December 2025), emission limit for asbestos by waste-gas flow: 0.1 mg/Nm3 at 5,000 or more per hour, 500 mg asbestos per hour below that. The flow unit is garbled in the saved copy ('mo/uur'); cubic metres per hour is a reading.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "limitations": [
  "Environmental rule in part 6 (non-classified installations); it sits beside the federal worker-protection rules on asbestos (Codex on well-being at work, title VI.3) and the Flemish asbestos-inventory rules, which were not read here. The sentence of § 1 on best available technologies when asbestos is used is not claimed here.",
  "Art. 4.7.0.1 (classified installations, version from 1 March 2009) has a parallel text. Compared at the review of 10 December 2026: its first paragraph has the same four points but limits point 2° to waste deposited at permitted sites and does not refer to annex 4.4.2, 15°.",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-0e7982394fbcb8339ab42f41 (context)

```text
ART. 6.4.0.1. (vanaf 2016-09-05)
```

### flemish-vlarem-ii-1995 p-8ea3a6976d956aa61866630c (cited)

```text
§ 1. Overeenkomstig de EG-richtlijn 87/217/EEG van 19 maart 1987 dienen bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorkomen. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technologieën, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, zodanig worden behandeld, verpakt zijn of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieuverontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en installaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen geen asbest in het milieu terechtkomt. Tevens zijn hierop van toepassing de emissiegrenswaarden zoals vermeld in bijlage 4.4.2, 15°.
```

### flemish-vlarem-ii-1995 p-753e7c0528b92092bdd12c7a (context)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-0eb0fe78995e24febe707f06 (context)

```text
- cadmium en zijn verbindingen, uitgedrukt in Cd | | 0,2 mg/Nm3
- kwik en zijn verbindingen, uitgedrukt in Hg | | 0,2 mg/Nm3
- thallium en zijn verbindingen, uitgedrukt in Tl | | 0,2 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies (**) LUC/I/002 voor de stofvormige fractie aan metalen en LUC/III/010 voor het totaalgehalte aan metalen (som van de stofvormige- en gasvormige fractie) moeten worden toegepast.
13° de volgende stofvormige anorganische stoffen bij een massastroom van 5 g/h of meer (*) (**) :
- arseen en zijn verbindingen, uitgedrukt in As | | 1 mg/Nm3
- nikkel en zijn verbindingen, uitgedrukt in Ni | | 1 mg/Nm3
- seleen en zijn verbindingen, uitgedrukt in Se | | 1 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies (**) LUC/I/002 voor de stofvormige fractie aan metalen en LUC/III/010 voor het totaalgehalte aan metalen (som van de stofvormige- en gasvormige fractie) moeten worden toegepast.
14° de volgende stofvormige anorganische stoffen bij een massastroom van 25 g/h of meer (*) (**) :
- antimoon en zijn verbindingen, uitgedrukt in Sb | | 5 mg/Nm3
- lood en zijn verbindingen, uitgedrukt in Pb | | 5 mg/Nm3
- chroom en zijn verbindingen, uitgedrukt in Cr | | 5 mg/Nm3
- kobalt en zijn verbindingen, uitgedrukt in Co | | 5 mg/Nm3
- gemakkelijk oplosbare cyaniden, uitgedrukt in CN | | 5 mg/Nm3
- gemakkelijk oplosbare fluoriden, uitgedrukt in F | | 5 mg/Nm3
- koper en zijn verbindingen, uitgedrukt in Cu | | 5 mg/Nm3
- mangaan en zijn verbindingen, uitgedrukt in Mn | | 5 mg/Nm3
- platina en zijn verbindingen, uitgedrukt in Pt | | 5 mg/Nm3
- vanadium en zijn verbindingen, uitgedrukt in V | | 5 mg/Nm3
```

### flemish-vlarem-ii-1995 p-e15c4e2489ceef55a1caced5 (cited)

```text
- tin en zijn verbindingen, uitgedrukt in Sn | | 5 mg/Nm3
(*) Als door omstandigheden van druk en temperatuur in de afgassen deze stoffen ook in gasvorm of in druppelvorm voorkomen, gelden de massaconcentraties en de massastromen van deze rubriek voor de som van vaste, vloeibare en gasvormige emissies. (**) Voor metalen moet LUC/I/002 voor de stofvormige fractie en LUC/III/010 voor het totaalgehalte (som van de stofvormige- en gasvormige fractie aan metalen) worden toegepast.
15° de volgende vezelachtige silicaten (asbest) :
- actinoliet | | | overeenkomstig de methode vastgesteld in de bijlage bij het besluit van de Vlaamse Regering van 14 december 1988 houdende vaststelling van maatregelen ter voorkoming en bestrijding van verontreiniging van de lucht door asbest
- amosiet (bruin asbest)
- anthofylliet
- chrysotiel (wit asbest)
- crocidoliet (blauw asbest)
- tremoliet
uitgedrukt in asbest, bij een afgasstroom van :
- 5000 mo/uur of meer | | 0,1 mg/Nm3
- < 5000 mo/uur | | 500 mg asbest/ uur
BIJLAGE 5.3.2. 9 (vanaf 2025-12-05)
9. Cokesfabrieken (inrichtingen als vermeld in rubriek 20.1.1 van de indelingslijst): a) lozing in oppervlaktewater:
ondergrens pH | 6,5 | pH-eenheid
bovengrens pH | 9,0 | pH-eenheid
temperatuur | 30,0 | ° C
zwevende stoffen | 60,0 | mg/l
bezinkbare stoffen | 0,50 | ml/l
perchloorethyleenextraheerbare apolaire stoffen | 5,0 | mg/l
```

### flemish-vlarem-ii-1995 p-19b55427123c37ef75b107c8 (context)

```text
som van anionische, niet-ianogene en kationische oppervlakteactieve stoffen | 3,0 | mg/l
olie en vet | n.v.w.b.
ammonium | 100,0 | mg N/l
benz(a)pyreen | 500,0 | ng/l
BZV | 100,0 | mg O2/l
vrij cyanide | 0,50 | mg/l
CZV | 500,0 | mg O2/l
fenolen | 1,0 | mg/l
lozing bluswater | verbod
rhodaniden SCN | 1,0 | mg S/l
sulfaten | 500,0 | mg SO4/l
sulfide | 1,0 | mg S/l
b) lozing in riolering:
ondergrens pH | 6,0 | pH-eenheid
bovengrens pH | 9,5 | pH-eenheid
temperatuur | 45,0 | ° C
afmeting zwevende stoffen | 10,0 | mm
zwevende stoffen | 1000,0 | mg/l
petroleumetherextraheerbare stoffen | 500,0 | mg/l
fenolen | 750,0 | mg/l
```

## lk-877bd244-2801-473f-9ea2-90a3044c44db

- inputSha256: `1e9a27df207bf70831e94c03787622abf58f16bcbfb5f6a0d160fd142f568857`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-877bd244-2801-473f-9ea2-90a3044c44db",
 "kind": "definition",
 "title": "VLAREM II annex 4.4.7.1 (version from 1 October 2019), used by art. 4.4.7.2.1: dust-sensitivity categories for sand and other bulk materials",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-fd355f6b8c5aa3b9e6eca6b0",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47a5a6205711e214ab9e730b",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47a5a6205711e214ab9e730b",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47a5a6205711e214ab9e730b",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47a5a6205711e214ab9e730b",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "5. ingedeeld op basis van meting met Lundgrenmethode"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"
  }
 ],
 "actor": {
  "text": "Operators handling or storing dust-sensitive bulk materials subject to article 4.4.7.2.1.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Annex 4.4.7.1 assigns each listed product a dust-sensitivity category (SC1, SC2, SC3) used by article 4.4.7.2.1; for example play sand (coarse sand, 2.5% moisture) and silver sand at 2.0% moisture are SC2 and silver sand at 3.8% moisture is SC3.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Art. 4.4.7.2.1 classes dusty substances through annex 4.4.7.1 into SC1 (dust-sensitive, not wettable), SC2 (dust-sensitive, wettable) and SC3 (hardly dust-sensitive).",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  },
  {
   "text": "The category of some products depends on the stated moisture content.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "Rows marked with footnote 5 were classified on the basis of a measurement with the Lundgren method.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "From 1 January 2014 the operator sets the category itself, by comparison with the annex or a specific test, when a listed substance's properties on site put it in another category or when the substance is not listed, and keeps the category and its reasons available to the supervisor.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Silver sand: SC2 at 2.0% moisture, SC3 at 3.8% moisture.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "limitations": [
  "Only the heading and the final table rows (sand types to sulphur, and the footnotes) are in this package; the rows for cement, gravel, clay, rubble (puin), masonry rubble and recycled granulates are in neighbouring passages outside this batch and may be covered by another batch.",
  "Art. 4.4.7.2.1 (version from 1 October 2019) is now read for what the categories mean; the measures attached to each category (arts. 4.4.7.2.2 and following) and which installations section 4.4.7 covers were not read, so the category alone does not establish which measures apply on a building site. The register entry is the environmental permit conditions (REG-21d350fa).",
  "Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.4.7.2.1 and annex 4.4.7.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.",
  "Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (context)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (context)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (cited)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-13fec7f716bb24aa71f305ab (context)

```text
Dit deel beslaat alle gevaarlijke stoffen die onder de gevarencategorieën, vermeld in kolom 1, vallen:
kolom 1 | kolom 2 | kolom 3
gevarencategorieën overeenkomstig Verordening (EG) nr. 1272/2008 | drempelwaarden (in ton) van toepassing voor :
VLAREM-rubriek 17.2.1 | VLAREM-rubriek 17.2.2
rubriek „H” - GEZONDHEIDSGEVAREN
H1 ACUUT TOXISCH categorie 1, alle blootstellingsroutes | 5 | 20
H2 ACUUT TOXISCH - | categorie 2, alle blootstellingsroutes - | categorie 3, inademingsblootstellingsroute (zie noot 7) | 50 | 200
H3 SPECIFIEKE DOELORGAANTOXICITEIT (SPECIFIC TARGET ORGAN TOXICITY, STOT) — EENMALIGE BLOOTSTELLING STOT SE Categorie 1 | 50 | 200
Rubriek „P” — FYSISCHE GEVAREN
P1a ONTPLOFBARE STOFFEN (zie aantekening 8) - | instabiele ontplofbare stoffen, of - | ontplofbare stoffen van subklasse 1.1, 1.2, 1.3, 1.5 of 1.6, of - | stoffen of mengsels met explosieve eigenschappen volgens methode A.14 van Verordening (EG) nr. 440/2008 (zie aantekening 9) die niet behoren tot de gevarenklassen organische peroxiden of zelfontledende stoffen en mengsels | 10 | 50
P1b ONTPLOFBARE STOFFEN (zie aantekening 8) ontplofbare stoffen van subklasse 1.4 (zie aantekening 10) | 50 | 200
P2 ONTVLAMBARE GASSEN ontvlambare gassen van categorie 1 of 2 | 10 | 50
P3a ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die ontvlambare gassen van categorie 1 of 2 of ontvlambare vloeistoffen van categorie 1 bevatten | 150 (netto) | 500 (netto)
P3b ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die geen ontvlambare gassen van categorie 1 of 2, noch ontvlambare vloeistoffen van categorie 1 bevatten (zie aantekening 11.2) | 5000 (netto) | 50.000 (netto)
P4 OXIDERENDE GASSEN oxiderende gassen van categorie 1 | 50 | 200
P5a ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 1 of - | ontvlambare vloeistoffen van categorie 2 of 3 die bij een temperatuur hoger dan hun kookpunt worden gehouden, of — overige vloeistoffen met een vlampunt ≤ 60 °C, die bij een temperatuur hoger dan hun kookpunt worden gehouden (zie aantekening 12) | 10 | 50
P5b ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 2 of 3, waarbij bijzondere procescondities, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen doen ontstaan, of - | overige vloeistoffen met een vlampunt ≤ 60 °C, waarbij bijzondere verwerkingsomstandigheden, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen geven (zie aantekening 12) | 50 | 200
P5c ONTVLAMBARE VLOEISTOFFEN ontvlambare vloeistoffen van categorie 2 of 3 die niet onder P5a en P5b vallen | 5000 | 50.000
P6a ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type A of B of organische peroxiden van type A of B | 10 | 50
P6b ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type C, D, E of F of organische peroxiden van type C, D, E of F | 50 | 200
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

## lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d

- inputSha256: `7b4ed26f513a423dbee0585ecbe1bb5e1f5b8e55eed0e53dd37a3cd197a28a20`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d",
 "kind": "obligation",
 "title": "VLAREM II art. 4.4.7.2.4 with art. 4.4.7.1.1 § 2: information on the maintenance of technical installations that can cause dust emissions and of dust-reduction installations is kept and made available for inspection by the supervising authority",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-2a81824dcea2fa57d8d5fe02",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-43a2c3799b69fe5f7930a825",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :\n1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;\n2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;\n3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar."
  }
 ],
 "actor": {
  "text": "Operator of a classified installation covered by section 4.4.7 (non-ducted dust emissions) that has one of the characteristics of art. 4.4.7.2.3.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Keep information on maintenance of the technical installations referred to in art. 4.4.7.1.1 § 2 and hold it available for inspection by the supervising authority.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Art. 4.4.7.2.4 applies only to installations with a storage capacity for dusty substances of more than 5,000 m² of ground area, or an average transshipment over the three previous calendar years, or an expected transshipment in the coming calendar year, of more than 70,000 tonnes a year.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The environmental permit may provide otherwise.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "More than 5,000 m² storage ground area; more than 70,000 tonnes of transshipment a year.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.",
  "The size thresholds of art. 4.4.7.2.3 are the subject of proposition lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, which also quotes art. 4.4.7.2.4; a small contractor depot below the thresholds is not bound by this record duty.",
  "Art. 4.4.7.1.1 § 2 (outside this batch, read as context only) covers technical installations that can cause dust emissions and dust-reduction installations, which must be maintained and checked in time and whose dust filters are replaced in time; the provision sets no retention period or format.",
  "Applicability to a contractor's depot, crusher or screening installation depends on classification and permit conditions, which were not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (context)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (cited)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-881f420ca36d5cf9967370da (context)

```text
ART 4.6.0.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e88c1571299869c1bd31f039 (context)

```text
ART. 4.4.7.2.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-43a2c3799b69fe5f7930a825 (cited)

```text
Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :
1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;
2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;
3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

## lk-9cd28853-c75b-4549-afb9-80cfaa43d862

- inputSha256: `4d477cd34860cbdae41ac5bc3804e5135299eb188bb839f94c11915d741b3575`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9cd28853-c75b-4549-afb9-80cfaa43d862",
 "kind": "obligation",
 "title": "VLAREM II art. 4.1.2.1 § 1 (version from 23 February 2017): the operator must, as a normally careful person, always apply the best available techniques to protect people and the environment, both in treating emissions and in source measures (production techniques, raw materials, energy), taking into account the criteria of annex 3.3; the duty also covers changes to classified installations and activities that are not themselves subject to a permit or notification",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e40b3557afd0d58a870c6e6c",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e40b3557afd0d58a870c6e6c",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer)."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e40b3557afd0d58a870c6e6c",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-e40b3557afd0d58a870c6e6c",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-daba1ad11a1c421daa62aa5a",
   "versionId": "",
   "versionStart": "2017-02-23",
   "versionEnd": "",
   "quote": "Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-33cbefc39387747fd40c7c27",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "",
   "quote": "BIJLAGE 3.3. (vanaf 2026-11-03)"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-33cbefc39387747fd40c7c27",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "",
   "quote": "Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-33cbefc39387747fd40c7c27",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "",
   "quote": "8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-33cbefc39387747fd40c7c27",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "",
   "quote": "3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval;"
  }
 ],
 "actor": {
  "text": "The operator (exploitant) of a classified installation or activity.",
  "evidenceIds": [
   "e1",
   "e5"
  ]
 },
 "action": {
  "text": "Always applies the best available techniques (BBT) to protect people and the environment, in emission treatment and in source measures.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "BAT is determined taking into account the criteria of annex 3.3 (version from 3 November 2026), among them low-waste techniques, less hazardous substances, recovery and recycling, the time needed to switch to a better technique, and the consumption of raw materials, water and resources, re-use and decarbonisation.",
   "evidenceIds": [
    "e3",
    "e6",
    "e7",
    "e8",
    "e9"
   ]
  },
  {
   "text": "The duty also applies to changes to classified installations and to activities that are not themselves subject to a permit or notification.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-e40b3557afd0d58a870c6e6c; context passages p-daba1ad11a1c421daa62aa5a.",
  "Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.2.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.2.1 and art. 3.1.1 (both from 23 February 2017) and of annex 3.3 (from 3 November 2026) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.2.1 or art. 3.1.1. Annex 3.3 in the version from 3 November 2026 is the result of art. 43 of the industrial-emissions decree: it replaced point 2° (now 'minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen'), point 9° (now including water, resource efficiency, re-use and decarbonisation) and point 10° (now including biodiversity), inserted digital tools in point 5° and human health in point 11°; quotes e7 and e8 therefore show wording that applies only from 3 November 2026, while point 3° (e9) is unchanged. Art. 3 of the same decree reinserts art. 1.2.2.2, under which the Flemish minister may allow a temporary deviation of at most thirty months from, among others, art. 4.1.2.1 § 1 to test emerging techniques; that exception is not quoted here and is unlikely to concern a construction company. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 193 (p-e18544ee845983c37a204d39) replaces 'van bijlage 18 van titel I van het VLAREM' by 'van bijlage 3.3' in art. 4.1.2.1 § 1 (quote e3) and 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 2, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 3.3 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.2.1 were not traced in the archive, so that wording still rests on Codex.",
  "Scope follows art. 3.1.1 § 1: parts 3 to 5 apply to classified installations or activities; the phrase 'activities that are not themselves subject to a permit or notification' is read here as activities of such an installation; this reading was not verified. Phase 2 (9 December 2026): annex 3.3 (twelve criteria, p-33cbefc39387747fd40c7c27) was read; its version applies only from 3 November 2026; what changed then is set out in the force limitation (round 3). § 2 of the article was not read.",
  "For Flie: an open, general duty; nothing for Flie to compute. It may justify keeping the company's own environmental measures as documents.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-vlarem-ii-1995 p-f9ad4c0e03def92fc80a4129 (context)

```text
ART. 4.1.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e40b3557afd0d58a870c6e6c (cited)

```text
§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu, en dit zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer). Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen. Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn.
```

### flemish-vlarem-ii-1995 p-db9ae63b00a7360ee7fd3eb8 (context)

```text
§ 2. De naleving van de voorwaarden in dit besluit en/of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt geacht overeen te stemmen met de verplichting uit § 1.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-ff39217d0905ae791997a65a (context)

```text
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
SG | 700 | 700
g) | primers | WG | 50 | 30
SG | 450 | 350
h) | hechtprimers | WG | 50 | 30
SG | 750 | 750
i) | performante eencomponentscoatings | WG | 140 | 140
SG | 600 | 500
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | WG | 140 | 140
SG | 550 | 500
k) | meerkleurige coatings | WG | 150 | 100
SG | 400 | 100
l) | coatings met decoratief effect | WG | 300 | 200
SG | 500 | 200
```

### flemish-vlarem-ii-1995 p-33cbefc39387747fd40c7c27 (cited)

```text
noot: WG = watergedragen coating, SG = solventgedragen coating
B. Maximale grenswaarden voor het VOS-gehalte van producten voor het overspuiten van voertuigen
| productsubcategorie | coatings | VOS g/l gebruiksklaar product (*) vanaf 1 januari 2007
a) | voorbehandeling en reiniging | voorbehandeling | 850
oppervlaktereinigers | 200
b) | vulmiddelen en plamuur/stopmiddelen | alle types | 250
c) | primers | surfacer/vulmiddel en algemene (metaal)primers | 540
washprimers | 780
d) | aflakken | alle types | 420
e) | apeciale aflakken | alle types | 840
(*) Met uitzondering van subcategorie a) moet het watergehalte van het gebruiksklare product buiten beschouwing worden gelaten.
noot C:
(niet opgenomen: grafiek)
BIJLAGE 1.1.2. (vanaf 2026-11-03)
...
BIJLAGE 3.3. (vanaf 2026-11-03)
BIJLAGE 3.3. - Criteria voor de bepaling van de beste beschikbare technieken
Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen; 3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval; 4° | vergelijkbare processen, apparaten of exploitatiemethoden die met succes op industriële schaal zijn beproefd; 5° | de vooruitgang van de techniek en de ontwikkeling, met inbegrip van digitale hulpmiddelen, van de wetenschappelijke kennis; 6° | de aard, de effecten en de omvang van de emissies in kwestie; 7° | de data van ingebruikneming van de nieuwe of bestaande installaties of inrichtingen; 8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie; 10° | de noodzaak de gevolgen van de emissies en de risico's voor het milieu, met inbegrip van de biodiversiteit, te voorkomen of tot een minimum te beperken; 11° | de noodzaak om ongevallen te voorkomen en de gevolgen daarvan voor het milieu en de menselijke gezondheid te beperken; 12° | informatie die gepubliceerd is door publiekrechtelijke internationale organisaties.
BIJLAGE 5.3.2. 4 (vanaf 2026-11-03)
4. Chloor (fabricatie van, door elektrolyse, door het kwik- of het diafragmaprocedé, met inbegrip van de voorbereiding en de zuivering van de pekel voor de fabricatie van chloor) (inrichtingen, vermeld in rubriek 7.11 van de indelingslijst): a) lozing in oppervlaktewater:
```

### flemish-vlarem-ii-1995 p-16cd58c776c10ba4dccb326a (context)

```text
ondergrens pH | 6,0 | pH-eenheid
bovengrens pH | 9,0 | pH-eenheid
temperatuur | 30,0 | ° C
zwevende stoffen | 150,0 | mg/l
bezinkbare stoffen | 0,5 | ml/l
perchloorethyleenextraheerbare apolaire stoffen | 3,0 | mg/l
som van anionische, niet-ianogene en kationische oppervlakteactieve stoffen | 3,0 | mg/l
BZV | 25,0 | mg O2/l
vrije chloor | 1,0 | mg/l
AOX | 2,0 | mg Cl/l
hexachloorbenzeen (HCB):
maandgemiddelde | 1,5 | mg/l
daggemiddelde | 3,0 | mg/l
kwik
- in de pekelstroom:
- totaal kwik als daggemiddelde | 0,50 | g/ton geïnstalleerde Cl-productiecapaciteit
- in het totaal afvalwater
- bestaande bedrijven:
- maandgemiddelde | 0,05 | mg/l
- daggemiddelde | 0,20 | mg/l
```

## lk-c28ed0a5-245d-4c85-8913-53d04132c9a6

- inputSha256: `ae5ef862f1119f9da920bd0d4fed81107263e80af570adf798e17346ffc5c84f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c28ed0a5-245d-4c85-8913-53d04132c9a6",
 "kind": "threshold",
 "title": "VLAREM II art. 6.12.6: to limit dust, vehicles on building sites drive no faster than 20 km/h; at road works, vehicles of 3,500 kg gross weight or more drive no faster than 30 km/h and lighter vehicles no faster than 40 km/h",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-5216def3cde0038e31859ab6",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Op bouwwerven rijden voertuigen niet sneller dan 20 kilometer per uur, zodat het opwaaien van stof wordt beperkt."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-5216def3cde0038e31859ab6",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Bij wegwerkzaamheden rijden voertuigen met een brutogewicht van 3500 kg of meer niet sneller dan 30 kilometer per uur en voertuigen met een brutogewicht van minder dan 3500 kg niet sneller dan 40 kilometer per uur, zodat het opwaaien van stof wordt beperkt."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7994c675b60f28b2be8bcd8a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ba0b0de9b2f5ff9755e3678c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."
  }
 ],
 "actor": {
  "text": "Vehicles on building sites and at road works (the executor of the works is bound by art. 6.12.8).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Keep vehicle speed at or below the stated limits to limit dust being blown up.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Chapter 6.12 applies to all outdoor building, demolition and infrastructure works carried out by a contractor (art. 6.12.1).",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Building site (bouwwerf) or road works (wegwerkzaamheden).",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Applies to the executor from 1 January 2017.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Building sites: 20 km/h.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Road works: 30 km/h for vehicles of 3,500 kg gross weight or more; 40 km/h for vehicles under 3,500 kg.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "How these limits relate to traffic signs and the Road Code on a public road under works was not researched. Flie does not track vehicle speed and must not (no continuous location tracking).",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-3cf714be7f9d14af80ec4365 (context)

```text
ART 6.12.5. (vanaf )
Technische installaties die stofemissies veroorzaken en installaties voor de reductie van stofemissies worden onderhouden en gecontroleerd om stofemissies te voorkomen. Stoffilters worden tijdig vervangen om de goede werking ervan te verzekeren.
```

### flemish-vlarem-ii-1995 p-5216def3cde0038e31859ab6 (cited)

```text
ART 6.12.6. (vanaf 2016-09-05)
Op bouwwerven rijden voertuigen niet sneller dan 20 kilometer per uur, zodat het opwaaien van stof wordt beperkt. Bij wegwerkzaamheden rijden voertuigen met een brutogewicht van 3500 kg of meer niet sneller dan 30 kilometer per uur en voertuigen met een brutogewicht van minder dan 3500 kg niet sneller dan 40 kilometer per uur, zodat het opwaaien van stof wordt beperkt.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (context)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (cited)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (context)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

## lk-ed48f3df-2489-4fbc-9cb6-2043bab37615

- inputSha256: `0dc2913ddbbcb38efdd7a8c06f2e47511ab037af21f4a05afd9ba13ca14f1b52`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ed48f3df-2489-4fbc-9cb6-2043bab37615",
 "kind": "obligation",
 "title": "VLAREM II art. 4.4.7.2.1: dusty substances are classed SC1 (dust-sensitive, cannot be wetted), SC2 (dust-sensitive, can be wetted) or SC3 (hardly dust-sensitive) in annex 4.4.7.1; from 1 January 2014 the operator itself determines and records the category, with its reasons, for a substance not listed or one whose properties on site differ, before the goods are received, and acts at once to minimise dust if a delivery turns out to belong to another category",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :\n1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-4a670db8708e3fb17d08efb8",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;"
  }
 ],
 "actor": {
  "text": "Operator of a classified installation that stores, transports or handles dusty substances (section 4.4.7 on non-ducted dust emissions).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Determine the dust category (SC1, SC2 or SC3) of a substance by comparison with annex 4.4.7.1 or by a specific test, record the category and its reasons and keep them available for the supervising authority.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "The substance is not listed in annex 4.4.7.1, or it is listed but its physico-chemical properties on the site constantly place it in another category.",
   "evidenceIds": [
    "e3",
    "e5"
   ]
  },
  {
   "text": "For goods received on the site, the category and reasons are recorded before the goods arrive.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Applies from 1 January 2014.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "When a delivery turns out to belong to another category than expected, measures to minimise dust are taken immediately.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Three dust categories: SC1 dust-sensitive and not wettable, SC2 dust-sensitive and wettable, SC3 hardly dust-sensitive.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.",
  "Annex 4.4.7.1 (the list of substances and their categories) and the measures per category in the rest of section 4.4.7 were not read; which construction materials (sand, gravel, rubble, cement) fall into which category is not established here.",
  "Section 4.4.7 applies to classified installations; whether a contractor's yard or a temporary site installation is classified, and under which rubric, was not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```


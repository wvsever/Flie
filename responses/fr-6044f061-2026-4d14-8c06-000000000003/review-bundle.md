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
  "seconds": 7.7,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 }
]
```

## lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c

- inputSha256: `e4352844851e2948a950d2270f5dd30b67925902f1bc3b52a9e5a10c1b1a0839`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c",
 "kind": "threshold",
 "title": "Codex on well-being at work arts. VII.1-20 to VII.1-22: isolation units with patients or animals infected with group 3 or 4 agents use containment measures from annex VII.1-2 column A; laboratories and animal rooms work with a group 2, 3 or 4 agent only in zones of at least containment level 2, 3 or 4 respectively (the highest group for several agents), with at least level 2 where it is uncertain whether pathogens are present; industrial processes using group 2 to 4 agents apply the same principles with annex VII.1-3",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-5ebf4230e5610c2c0e0eaf06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-44781ddc99bef33ea9477538",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"
  }
 ],
 "actor": {
  "text": "Employers running isolation units, laboratories, animal rooms or industrial processes with biological agents.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Match the containment level to the agent group.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "At least level 2 where pathogens may be present but are not deliberately handled.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Group 2, 3 or 4 agent: containment level at least 2, 3 or 4.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-0ecf1865ee92b2d5d6d85987, p-44781ddc99bef33ea9477538, p-5ebf4230e5610c2c0e0eaf06.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Not a typical construction situation; recorded for completeness (for example construction work inside a hospital isolation unit or laboratory may need to respect the operator's containment). Annexes VII.1-2 and VII.1-3 were not read.",
  "Art. VII.1-26 (assigned, no proposition) concerns sharp medical instruments in health care and is not relevant to construction.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (context)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (context)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (context)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

## lk-4957b17a-810f-436a-8b11-9a31ba667785

- inputSha256: `93fbf5c7f9cc5d64ec3a46ee893d4cd405a15ed405e3961f8045db2a526a5480`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4957b17a-810f-436a-8b11-9a31ba667785",
 "kind": "obligation",
 "title": "PC 124 basic safety training centres must apply a quality assurance system (art. 4 CAO 12 May 2022, supplemented 2023)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-50257cbc9555c43d957381b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 3. Artikei 4 van de cao van 12 mei 2022"
  },
  {
   "id": "e2",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-50257cbc9555c43d957381b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt door volgende bepaling vervolledigd:"
  },
  {
   "id": "e3",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-50257cbc9555c43d957381b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "\"Conform artikel 50quater van het koninklijk"
  },
  {
   "id": "e4",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-50257cbc9555c43d957381b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "besluit van 25 januari 2001, moeten de door vorige"
  },
  {
   "id": "e5",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-50257cbc9555c43d957381b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "lid geviseerde opleidingscentra een"
  },
  {
   "id": "e6",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-50257cbc9555c43d957381b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kwaliteitsborgingssysteem toepassen.\""
  },
  {
   "id": "e7",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-4e9883341f0130ad1473d921",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel7. Deze overeenkomst wordt gesloten voor"
  },
  {
   "id": "e8",
   "sourceId": "pc124-cao-2023-09-14-basic-safety",
   "sourceSha256": "89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be",
   "passageId": "p-4e9883341f0130ad1473d921",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onbepaalde duur. Zij treedt in werking op 15 april"
  }
 ],
 "actor": {
  "text": "Training centres referred to in the preceding paragraph of art. 4 of the PC 124 basic safety training CAO of 12 May 2022.",
  "evidenceIds": [
   "e1",
   "e4",
   "e5"
  ]
 },
 "action": {
  "text": "Must apply a quality assurance system, in accordance with art. 50quater of the royal decree of 25 January 2001 on temporary or mobile construction sites.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Amending CAO concluded for an indefinite period, in force from 15 April 2023.",
   "evidenceIds": [
    "e7",
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-50257cbc9555c43d957381b9). The preceding paragraph of art. 4 of the 2022 CAO was not quoted here: it concerns the training centres recognised by the Constructiv management committee (art. 23 of the Constructiv statutes) that give the basic VCA or equivalent training required on sites where a safety coordinator is mandatory. Overlap: proposition lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c states art. 4 as a whole and already records this 2023 supplement as a condition.",
  "The underlying duty comes from art. 50quater of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023, which was not read. For Flie this only matters when validating whether a worker's basic safety certificate comes from an acceptable centre.",
  "Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024); the amended CAO of 12 May 2022 by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17). Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.",
  "The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### pc124-cao-2023-09-14-basic-safety p-7442816d555ebd4f062826e5 (context)

```text
174204/CO/124) om haar in overeenstemming te 174204/CO/124) afin de la mettre en conformité
brengen met de artikelen 50bis t.e.m. 50septies aux articles 50bis à 50septies de l'arrêté royal du
van het koninklijk besluit van 25 januari 2001 25 janvier 2001 concernant les chantiers
betreffende de tijdelijke of mobiele bouwplaatsen, temporaires ou mobiles, tels qu'ajoutés par
zoals toegevoegd door het koninklijk besluit van 7 l'arrêté royal du 7 avril 2023 fixant une formation
april 2023 tot vaststelling van een de base en sécurité concernant les chantiers
basisveiligheidsopleiding met betrekking tot temporaires ou mobiles et visant l'amélioration
tijdelijke of mobiele bouwplaatsen en tot de la communication sur les chantiers
verbetering van de communicatie op tijdelijke of temporaires ou mobiles (Moniteur du 14 avril
mobiele bouwplaatsen (Staatsblad van 14 april 2023).
2023).
```

### pc124-cao-2023-09-14-basic-safety p-50257cbc9555c43d957381b9 (cited)

```text
Artikel 3. Artikei 4 van de cao van 12 mei 2022 Article 3. L'article 4 de la cet du 12 mai 2022 est
wordt door volgende bepaling vervolledigd: complété par l'alinéa suivant:
"Conform artikel 50quater van het koninklijk "Conformément à l'article 50quater de l'arrêté
besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation
lid geviseerde opleidingscentra een visés à l'alinéa précédent doivent aussi appliquer
kwaliteitsborgingssysteem toepassen." un système de contrôle de la qualité."
```

### pc124-cao-2023-09-14-basic-safety p-99c5c84c755036d3a3a3e8ba (context)

```text
Artikel 4. § 1. In artikel 6 van de cao van 12 mei Article 4. § 1. La 3ème boule de l'article 6 de la cet
2022 wordt 3de bullet vervangen door volgende du 12 mai 2022 est remplacé par la disposition
bepaling: suivante:
.. "ze in de afgelopen 10 jaar ten minste 5 jaar Il "qu'ils ont au moins 5 ans d'expérience dans
ervaring in de bouwsector hebben opgedaan, le secteur de la construction dans les 10
of". dernières années, ou".
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 1
```

### pc124-cao-2023-09-14-basic-safety p-2726273ffb67ef35f507dc50 (context)

```text
§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en
vigueur le 15 avril 2023.
```

### pc124-cao-2023-09-14-basic-safety p-4e9883341f0130ad1473d921 (cited)

```text
Artikel 6. Artikel 14 van de voormelde cao van 12 Article 6. L'article 14 de la CCT du 12 mai 2022
mei 2002 wordt vervangen door de volgende précitée est remplacé par la disposition suivante:
bepaling:
"Het Beheerscomité bedoeld in artikel 23 van de "Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv wordt belast met een statuts de Constructiv est chargé d'une évaluation
evaluatie om de 2 jaar van de toepassing van deze tous les 2 ans de l'application de cette convention
overeenkomst en van de opleidingen die door deze et des formations organisées par cette
overeenkomst worden georganiseerd." convention."
Artikel7. Deze overeenkomst wordt gesloten voor Article 7. Cette convention est conclue pour une
onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15
2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités
opzeggingsmodaliteiten als de cao die zij wijzigt. de dénonciation que la cet qu'elle modifie.
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 2
```

## lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141

- inputSha256: `dd81122c16893af29963b68aab63398fe8aceedf63ced32715e2ad21e8d5b40e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141",
 "kind": "amendment",
 "title": "Environmental recognitions (VLAREL, decree of the Flemish Government of 19 November 2010, art. 6, 5°, b), as amended by art. 40 of the decree of 1 October 2026, from 11 December 2026): the reference to the act of 28 December 1964 on combating air pollution is replaced by a reference to title V, chapter 6 and title IX of the decree of 5 April 1995 on general provisions of environmental policy (DABM); the decree changes no recognition category, condition or holder",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-1e784e4c92e42ce37f2befa9",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "ART 40. (vanaf 2026-12-11)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-1e784e4c92e42ce37f2befa9",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-1e784e4c92e42ce37f2befa9",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-045547985e3d7e305a6b281d",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "Dit besluit treedt in werking op 11 december 2026."
  }
 ],
 "actor": {
  "text": "The Flemish Government, amending VLAREL (the Flemish regulation on environmental recognitions).",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Replaces, in VLAREL art. 6, 5°, b), the reference to the act of 28 December 1964 on combating air pollution by a reference to title V, chapter 6 and title IX of the DABM.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "The amended wording applies from 11 December 2026 (arts. 40 and 42).",
   "evidenceIds": [
    "e1",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "VLAREL is not archived in the repository, so the content of art. 6, 5°, b) (which recognitions it lists, for example those of heating or air-measurement technicians) was not read; this proposition records only the change of the cited legal basis. The report to the Government (explanatory text, passage p-6cdb32b08286d448e887534f, not law) describes title V, chapter 6 of the DABM as the general rules on recognitions and title IX as new.",
  "Title IX of the DABM, referred to in the legal-basis section of the decree as inserted by a decree of 13 May 2026, was not archived or read.",
  "No change to the conditions, validity or holders of any existing recognition follows from this text; whether an existing recognition must be renewed or re-issued was not examined and should not be assumed.",
  "Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.",
  "Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.",
  "Update, 9 December 2026: VLAREL (`flemish-vlarel-2010`) and the DABM (`flemish-dabm-decree-1995`, including title IX) are now archived; the limitations above that say they were not archived or read are out of date. See the research reports flemish-vlarel-2010-part-a.md, flemish-vlarel-2010-part-b.md and flemish-dabm-decree-1995.md, and lk-e9081024-305b-422d-8f49-63dfcd29dfc4 on how quality standards bind."
 ]
}
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (context)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (cited)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (context)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

## lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583

- inputSha256: `7742dc857ff92dbdf3bbad209d6e577d73174f59582f64e86aee3525b3110789`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583",
 "kind": "exception",
 "title": "Royal decree no. 7 on imports, art. 27, §§ 1-3 (unofficial FisconetPlus coordination): goods imported by approved public or charitable bodies for free distribution to disaster victims in the EU can be imported free of VAT after a European Commission decision, but materials and equipment for rebuilding the disaster areas are excluded",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-d4d2c8992ed4877d3f4f1a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou\nde plusieurs Etats membres"
  },
  {
   "id": "e2",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-d4d2c8992ed4877d3f4f1a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou\nphilanthropique agréés par le Ministre des Finances ou son délégué"
  },
  {
   "id": "e3",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-2cee66137e5ca52693218e00",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones\nsinistrées."
  },
  {
   "id": "e4",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-05ba3d8551e74c232a8fca81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "L'octroi de l'exonération est subordonné à une décision de la Commission européenne."
  }
 ],
 "actor": {
  "text": "Public institutions and approved charitable or philanthropic bodies importing goods from outside the EU.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "May import goods free of VAT to distribute them free of charge to, or put them at the disposal of, victims of disasters affecting one or more Member States.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The exemption depends on a decision of the European Commission (pending it, import under suspension against an undertaking to pay).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Materials and equipment intended for the reconstruction of the disaster areas are excluded from the exemption.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-9b27722299051a9dbdec22193917e774 (batch P1-069). Assigned passages p-d4d2c8992ed4877d3f4f1a9e, p-2cee66137e5ca52693218e00, p-05ba3d8551e74c232a8fca81; §§ 4-7 (control, loan or transfer, loss of conditions) were read without a separate proposition.",
  "Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 7 of 29 December 1992 on imports. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.",
  "For Flie: a construction company rebuilding after a disaster cannot rely on this import exemption for its materials. No product change.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8cce1d4eb68be70179bd92b9 (context)

```text
Article 27
(Le texte de l’AR n° 7, article 27, est remplacé à partir du 24.07.2015 (Art. 2, AR 29.06.2015, M.B. 14.07.2015, p. 45887))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d4d2c8992ed4877d3f4f1a9e (cited)

```text
§ 1er. Sont admis définitivement en exonération de la taxe :
1° les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou
philanthropique agréés par le Ministre des Finances ou son délégué, en vue:
a) soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou
de plusieurs Etats membres;
b) soit d'être mis gratuitement à la disposition des victimes de telles catastrophes tout en restant
la propriété des organismes considérés;
2° les biens importés dans les mêmes conditions que sous 1° par les unités de secours pour couvrir leurs
besoins pendant la durée de leur intervention.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2cee66137e5ca52693218e00 (context)

```text
§ 2. Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones
sinistrées.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-05ba3d8551e74c232a8fca81 (context)

```text
§ 3. L'octroi de l'exonération est subordonné à une décision de la Commission européenne.
Dans l'attente de la notification de la décision de la Commission, l'importation des biens peut être autorisée
aux fins prévues au paragraphe 1er en suspension de la taxe y afférente, moyennant l'engagement de
l'organisme importateur de l'acquitter si l'exonération n'est pas accordée.
- AR n° 7 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-97e3a0868546138bf82bb59a (context)

```text
§ 4. L'exonération n'est accordée qu'aux organismes dont les écritures permettent à l'administration de
contrôler leurs opérations et qui offrent toutes les garanties estimées nécessaires.
```

## lk-631d9121-aeec-4d2e-9507-653e896cea07

- inputSha256: `ab5a72b8faf4ec62c93e01ef60e6c23fe889c92d54a5e623be8654b583557391`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-631d9121-aeec-4d2e-9507-653e896cea07",
 "kind": "reference",
 "title": "VLAREL art. 58 and annex 11 (supervision and enforcement): supervision, administrative enforcement and safety measures for VLAREL follow chapters III, IV and VII of title XVI of the DABM, and failure to meet the VLAREL obligations listed in annex 11 (added as annex XXII to the decree of 12 December 2008 implementing DABM title XVI), such as the signing of certificates and reports by the recognised person and a laboratory's statement of which results are covered by its recognition, is an environmental infringement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-1e03ca8c1abbf1919ae5aab1",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-0ae2b8e0962989afd5062595",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-80346f13bf1ce086400c9e79",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b9822e81cd3467c3e96dd8c3",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-83cc2f4d52fb3f634ae36861",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."
  }
 ],
 "actor": {
  "text": "Supervisors and enforcement authorities under title XVI of the DABM, acting on recognised persons under VLAREL.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Supervise and enforce VLAREL under chapters III, IV and VII of DABM title XVI; non-compliance with the obligations listed in annex 11 counts as an environmental infringement.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Examples of listed obligations: signing of certificates, findings and reports by the recognised person (art. 34, § 4, second sentence) and a recognised laboratory's clear statement on its reports of which samplings, measurements, tests and analyses it is recognised for (art. 49).",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Annex 11 was added to the enforcement decree of 12 December 2008 as its annex XXII by VLAREL art. 86, from 1 January 2011.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.",
  "Annex 11 reproduces the obligations in their 2011 wording (for example art. 49 without the recognition logo added later). The decree of 12 December 2008 that annex 11 amends has, according to other research in this repository, been followed by an enforcement decree of 23 May 2025; whether annex XXII still applies, or where the list now sits, was not checked and must be verified before relying on it.",
  "The infringement concerns the recognised person, not the company that hires it. Fines and sanctions themselves are in DABM title XVI, which was not read for this proposition.",
  "Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### flemish-vlarel-2010 p-21bd34ffd848242345771a15 (context)

```text
ART. 106. (vanaf 2011-01-01)
Dit besluit wordt aangehaald als het VLAREL.
```

### flemish-vlarel-2010 p-0ae2b8e0962989afd5062595 (cited)

```text
ART. 107. (vanaf 2011-01-01)
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid is belast met de uitvoering van dit besluit.
BIJLAGE 5 (vanaf 2011-01-01)
1.1. De academisch gerichte opleidingen en de daarop betrekking hebbende graden in of over de volgende studiegebieden of delen van studiegebieden :
1.1.1. wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.2. toegepaste wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.3. toegepaste biologische wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend.
1.2. De opleidingen en de daarop betrekking hebbende graden in de volgende studiegebieden :
1.2.1. Industriële wetenschappen en technologie, waarvoor :
a) in het hoger professioneel onderwijs de graad van bachelor kan worden verleend;
b) binnen een associatie in het academisch onderwijs de graden van bachelor en master kunnen worden verleend.
BIJLAGE 11 (vanaf 2011-01-01)
« Bijlage XXII
Lijst van de milieu-inbreuken, ter uitvoering van artikel 16.1.2, 1°, f), en artikel 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk.
Artikel | Wettelijke verplichting
```

### flemish-vlarel-2010 p-80346f13bf1ce086400c9e79 (context)

```text
Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
```

### flemish-vlarel-2010 p-13888ca241ecc63a13fc4b9b (context)

```text
Art. 37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2), houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, bevat.
```

### flemish-vlarel-2010 p-0fc42a4dd171f2650d31fd86 (context)

```text
Art. 46, § 2 | Het erkende laboratorium stelt aan de bevoegde personeelsleden van de VITO alle inlichtingen en documenten ter beschikking die ze vragen met betrekking tot de erkenning.
```

### flemish-vlarel-2010 p-b9822e81cd3467c3e96dd8c3 (cited)

```text
Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet. De meet- en analyseresultaten worden zodanig uitgedrukt dat toetsing aan de emissiegrenswaarde of norm onmiddellijk mogelijk is.
```

### flemish-vlarel-2010 p-e9b632f7c44936b7caf39f8e (context)

```text
Art. 50, tweede zin | Die gegevens blijven gedurende ten minste vijf jaar bewaard en worden ter beschikking gehouden van de afdeling en de VITO.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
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

## lk-889141c4-031c-4b4e-a276-286d1299c1e1

- inputSha256: `8ce9410f26cf30b131fd16f2c83510b1e6261346146f7252890750c50c571597`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-889141c4-031c-4b4e-a276-286d1299c1e1",
 "kind": "obligation",
 "title": "Social Penal Code, articles 19 and 20: legitimation card and proportionate use of inspection powers",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt."
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen."
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-9e4b5916c26f7e22be69899c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-8e32747f3e3f6c9302f61dd5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-8e32747f3e3f6c9302f61dd5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de"
  }
 ],
 "actor": {
  "text": "Social inspectors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Carry their legitimation card and must always show it, and ensure that the means they use are appropriate and necessary for supervising compliance.",
  "evidenceIds": [
   "e1",
   "e2",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "When testing compliance with anti-discrimination legislation under article 42/1, the card need not be shown and the inspectors need not disclose their capacity.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-8e32747f3e3f6c9302f61dd5, p-9e4b5916c26f7e22be69899c).",
  "Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.",
  "Flie relevance: background for any inspection-support material; no product behaviour follows directly.",
  "Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### social-penal-code-2010 p-8e32747f3e3f6c9302f61dd5 (context)

```text
Art. 19. Proportionaliteitsbeginsel
Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te
zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de
bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten
waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-9e4b5916c26f7e22be69899c (cited)

```text
Art. 20.Legitimatiebewijs
De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt.
De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen.
De Koning bepaalt het model van dit legitimatiebewijs.
[1 Wanneer de sociaal inspecteurs optreden met het oog op het opsporen en vaststellen van inbreuken op de
antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het
legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1
----------
(1)<W 2018-01-15/02, art. 33, 026; Inwerkingtreding : 01-04-2018>
```

### social-penal-code-2010 p-c992b7342dede5672a63780c (context)

```text
Art. 21.De beoordelingsbevoegdheid van de sociaal inspecteurs
Onverminderd het vorderingsrecht van het openbaar ministerie en van de onderzoeksrechter, bedoeld in de
artikelen 28ter, § 3, en 56, § 2, van het Wetboek van strafvordering, bezitten de sociaal inspecteurs een
beoordelingsbevoegdheid om :
1° inlichtingen en adviezen te verschaffen, met name met betrekking tot de meest doeltreffende middelen voor
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek II van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten, waarop ze toezicht houden;
2° waarschuwingen te geven;
3° de overtreder een termijn te verlenen om zich in regel te stellen;
4° de maatregelen te nemen, bedoeld in de artikelen 23 tot 49;
[1 4°/1 aan de opdrachtgever, de aannemers of de onderaannemers zoals bedoeld in artikel 35/1 van de wet
van 12 april 1965 betreffende de bescherming van het loon der werknemers, een schriftelijke kennisgeving over
te zenden zoals bepaald in artikel 49/1.]1
[2 4°/2 aan de aannemers en opdrachtgevers bedoeld in artikel 35/9 tot 35/11 van de wet van 12 april 1965
betreffende de bescherming van het loon der werknemers, de in artikel 49/2 van dit Wetboek bedoelde
schriftelijke kennisgeving te verrichten.]2
[3 4°/3 aan de hoofdelijk aansprakelijke personen bedoeld in de artikelen 35/6/1 tot 35/6/3 van de wet van 12
april 1965 betreffende de bescherming van het loon der werknemers, de in artikel 49/3 van dit Wetboek
bedoelde schriftelijke kennisgeving te verrichten.]3
```

### social-penal-code-2010 p-7e59cdb8e9dc781b0ef1c2bf (context)

```text
Art. 18. Finaliteitsbeginsel
De sociaal inspecteurs oefenen de in dit hoofdstuk bedoelde bevoegdheden uit met het oog op het toezicht op
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede met het oog op het
toezicht op de naleving van de bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

## lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13

- inputSha256: `05655fd86c1cd27c7e23d58dbb326bfd97f521c89739437dff4936d07f1243b7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13",
 "kind": "amendment",
 "title": "Maintenance and inspection of central heating appliances (decree of the Flemish Government of 8 December 2006, art. 2, 5°, as amended by art. 39 of the decree of 1 October 2026, from 11 December 2026): the reference to the 2008 environmental enforcement decree and the body supervising the 1964 air-pollution act is replaced by a reference to art. 2, 10° of the Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit); the decree changes no maintenance, inspection or technician duty of the 2006 decree",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-8be5beafe9774b5a31875a07",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-8be5beafe9774b5a31875a07",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-8be5beafe9774b5a31875a07",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "ART 39. (vanaf 2026-12-11)"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01",
   "sourceSha256": "2e85b545ac33a24b4d6c681ba9a01021047b8abdcf256e86823bb11d1c76594c",
   "passageId": "p-045547985e3d7e305a6b281d",
   "versionId": "",
   "versionStart": "2026-12-11",
   "versionEnd": "",
   "quote": "Dit besluit treedt in werking op 11 december 2026."
  }
 ],
 "actor": {
  "text": "The Flemish Government, amending the decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Replaces, in art. 2, 5° of that decree, the reference to the decree of 12 December 2008 implementing title XVI of the DABM (the body supervising the act of 28 December 1964 on air pollution) by a reference to art. 2, 10° of the decree of 23 May 2025 on environmental enforcement.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "The amended wording applies from 11 December 2026, the entry into force of the amending decree (art. 42).",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The 2006 decree on central heating appliances itself (in particular art. 2, 5°, which is not reproduced) is not archived in the repository: which body or official art. 2, 5° defines, and what art. 2, 10° of the Omgevingshandhavingsbesluit designates, were not verified. The report to the Government (explanatory text, passage p-127c1a9d509b4cecefd595ec, not law) says only that the reference to the Milieuhandhavingsbesluit is replaced because the Omgevingshandhavingsbesluit replaces it from 1 April 2026.",
  "Nothing in the decree of 1 October 2026 changes who may maintain or inspect central heating appliances, the intervals, certificates or technician recognitions; those duties stay in the 2006 decree and VLAREL as they read before, and were not researched here.",
  "Whether the reference was already dead between 1 April 2026 and 11 December 2026 (the period during which, according to the explanatory note, the Omgevingshandhavingsbesluit had replaced the Milieuhandhavingsbesluit) was not examined.",
  "Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.",
  "Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.",
  "Update after research on 9 December 2026: the 2006 decree is now archived as source flemish-central-heating-maintenance-decree-2006-12-08 (Codex consolidated text, SHA-256 33a9bae6…7b8ab3). Codex shows art. 2 in a version from 1 July 2024 to 10 December 2026 (passage p-106972f6665d7c325021f19f), where 5° defines 'de toezichthouder' by reference to the 2008 decree, and a future version from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3) where 5° reads 'de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving'; the other definitions of art. 2 are the same in both versions. This confirms that 5° defines the supervisor to whom certificates and reports are shown; the maintenance, inspection and reporting duties of the decree are proposed in lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-4c47150d-5b2b-4beb-81f8-9bb92382c167 and lk-8241c809-f724-46f0-8a9a-80570440fb41. Art. 2, 10° of the Omgevingshandhavingsbesluit itself was not read.",
  "Update, 9 December 2026: the Omgevingshandhavingsbesluit of 23 May 2025 is now archived (`flemish-environmental-enforcement-government-decree-2025-05-23`); see the report flemish-environmental-enforcement-government-decree-2025-05-23.md for its supervisors and annexes. Art. 2, 10° of that decree was not separately researched."
 ]
}
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-373cbabf766284d31a30f363 (context)

```text
ART 38. (vanaf 2026-12-11)
In hetzelfde besluit worden de volgende bijlagen opgeheven:
1° bijlage 2.5.3.11, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 23
december 2011;
2° bijlage 2.5.3.12, bijlage 5.3.13 en bijlage 2.5.3.14, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
3° bijlage 2.5.3.15, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 oktober 2017 en 3 mei 2019;
4° bijlage 2.5.3.16, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 2016, 10 februari 2017 en 28 april 2023.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (cited)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (context)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

## lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71

- inputSha256: `55ca85811a655dba54ceea1f43dfa9daae780869edce16a75cb5f463e23d9048`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71",
 "kind": "prohibition",
 "title": "Social Penal Code, article 24: when social inspectors may enter inhabited rooms",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-6ee93de0fd9f67172d9ab109",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :"
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-6ee93de0fd9f67172d9ab109",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;"
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-6ee93de0fd9f67172d9ab109",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-6ee93de0fd9f67172d9ab109",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-6ee93de0fd9f67172d9ab109",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- in geval van brand of overstroming;"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-6ee93de0fd9f67172d9ab109",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de"
  },
  {
   "id": "e7",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-3aa6f72235f2b6fa595c84bb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek."
  },
  {
   "id": "e8",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-3aa6f72235f2b6fa595c84bb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tegen deze beslissing is geen beroep mogelijk."
  },
  {
   "id": "e9",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-fea356e9abe17aa11a6d6035",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt"
  },
  {
   "id": "e10",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-505b2baa3a161f6dea333327",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden"
  },
  {
   "id": "e11",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-505b2baa3a161f6dea333327",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,"
  },
  {
   "id": "e12",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-505b2baa3a161f6dea333327",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot"
  },
  {
   "id": "e13",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-6ee93de0fd9f67172d9ab109",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- in geval van oproep vanuit die plaats;"
  },
  {
   "id": "e14",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-505b2baa3a161f6dea333327",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>"
  }
 ],
 "actor": {
  "text": "Social inspectors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May enter inhabited rooms only in the five listed cases: to establish an infringement in the act, at the written prior request or with the written prior consent of the person who actually occupies the room, in case of a call from that place, in case of fire or flood, or with a search authorisation issued by the investigating judge.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e13",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "During a visit of inhabited rooms the inspectors have the powers of sections 1 to 3 of the chapter, except the search for information carriers of article 28 and the powers of articles 30, 31, 32, 33 and 34, second paragraph; under § 5 (added by the Act of 15 May 2024, in force 1 July 2024) they may call on the police to carry out a search authorisation.",
   "evidenceIds": [
    "e10",
    "e11",
    "e12",
    "e14"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The investigating judge decides within at most 48 hours of receiving the request, without appeal; a visit between 21:00 and 05:00 requires a specially reasoned request.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-3aa6f72235f2b6fa595c84bb, p-505b2baa3a161f6dea333327, p-6ee93de0fd9f67172d9ab109). Context passages outside the package: p-fea356e9abe17aa11a6d6035.",
  "Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.",
  "The exceptions in § 4 are only partly quoted. Flie relevance: background only.",
  "Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### social-penal-code-2010 p-c971b4213ad9a2f2b36bcfda (context)

```text
Art. 24.Toegang tot de bewoonde ruimten
```

### social-penal-code-2010 p-6ee93de0fd9f67172d9ab109 (cited)

```text
§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :
- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;
- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het
verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;
- in geval van oproep vanuit die plaats;
- in geval van brand of overstroming;
- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de
onderzoeksrechter.
```

### social-penal-code-2010 p-fea356e9abe17aa11a6d6035 (context)

```text
§ 2. Voor het bekomen van een machtiging tot visitatie richten de sociaal inspecteurs een met redenen omkleed
verzoek aan de onderzoeksrechter. Dit verzoek bevat minstens de volgende gegevens :
- de identificatie van de bewoonde ruimten die het voorwerp zijn van de visitatie;
- de wetgeving die het voorwerp is van het toezicht en waarvoor de sociaal inspecteurs van oordeel zijn een
machtiging tot visitatie nodig te hebben;
- wanneer dit het geval is, de eventuele inbreuken die het voorwerp zijn van het toezicht;
- alle bescheiden en inlichtingen waaruit blijkt dat het gebruik van dit middel nodig is.
Een machtiging tot visitatie kan door de sociaal inspecteurs worden bekomen voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt
gemotiveerd.
```

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (cited)

```text
§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek.
De beslissing van de onderzoeksrechter is met redenen omkleed.
De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd.
Tegen deze beslissing is geen beroep mogelijk.
Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan
worden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot
het bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het
dossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd.
```

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (context)

```text
§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden
bedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van
informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,
tweede lid.
[1 § 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot
visitatie uit te voeren.]1
----------
(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
```

## lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5

- inputSha256: `78ca37e6694ea2e27e1a773cc329ed56f65bf2f1cc813930a28ba112091b95d8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5",
 "kind": "reference",
 "title": "Social Penal Code, article 39: inspectors' images in inhabited rooms and their evidential value",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-87bd590fedb882b5dcb8ad75",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1"
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken"
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-15673ff26b9dec068acb87b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-15673ff26b9dec068acb87b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen."
  },
  {
   "id": "e7",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan"
  },
  {
   "id": "e8",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan"
  },
  {
   "id": "e9",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is"
  },
  {
   "id": "e10",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;"
  }
 ],
 "actor": {
  "text": "Social inspectors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May make findings by means of images; in inhabited rooms only with an authorisation of the investigating judge, regardless of the technical means or carrier.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Findings made with such images count as evidence until proven otherwise if the listed conditions are met, including recording the day, date, time and exact place, and attaching the images to the official report.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The judge's authorisation is not required in the case described in the article, linked to an infringement during work after which a workplace accident occurred or could occur (wording only partly quoted).",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-14e19e4fa305f7ce6439158d, p-1d011a9824134d693136fb56). Context passages outside the package: p-15673ff26b9dec068acb87b7, p-87bd590fedb882b5dcb8ad75.",
  "Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.",
  "The mechanical label of passage p-1d011a98 says article 24 § 3; the text belongs to article 39 § 3. Flie relevance: background; Flie's own work-order photos are not inspector images.",
  "Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### social-penal-code-2010 p-a77c8e3271f616da56914c55 (context)

```text
Art. 39.Vaststellingen door beeldmateriaal
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (cited)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (context)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (context)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (context)

```text
§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan
Pagina 24 van 130 Copyright Belgisch S taatsblad 10-09-2026
door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan
de hierna vermelde voorwaarden :
1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk
door middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens
moet bevatten :
- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;
- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is
gemaakt;
- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;
- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;
- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;
[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;
[1 - wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,
die eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op
de beelden is te zien]1;
2° [1 ...]1
----------
(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context)

```text
Art. 40. De bevoegdheid maatregelen te bevelen
De sociaal inspecteurs mogen :
1° bevelen dat de documenten die moeten worden aangeplakt ingevolge de wetgevingen waarop zij toezicht
uitoefenen, daadwerkelijk aangeplakt worden en blijven, binnen een termijn die zij bepalen of zonder uitstel;
2° indien ze zulks nodig achten in het belang van de rechthebbenden van de sociale zekerheid of van hen die er
aanspraak op maken, opdracht geven aan de instellingen van sociale zekerheid om aan voormelde personen,
binnen de termijn die ze vaststellen, de sociale gegevens van persoonlijke aard mee te delen die op hen
betrekking hebben of om, eveneens binnen de termijn die ze vaststellen, de onjuiste, onvolledige, onnauwkeurige
of overbodige sociale gegevens die ze bewaren, te verbeteren, uit te wissen of niet te gebruiken.
```


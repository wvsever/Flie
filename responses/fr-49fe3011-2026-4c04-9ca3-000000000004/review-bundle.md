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
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 }
]
```

## lk-0233dfbc-d6b1-4976-99bf-80a6c300e51b

- inputSha256: `544fa5eca3cd3d07784bec5b08ebfad3bc7631c9def708c5cd9762fd05f7c980`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0233dfbc-d6b1-4976-99bf-80a6c300e51b",
 "kind": "prohibition",
 "title": "No paid-sportsperson employment contract below the minimum age set under the Act of 24 February 1978",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-436105e921b38c5a30d79880",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars."
  }
 ],
 "actor": {
  "text": "Employer of a person below the age limit set in or under art. 6 of the Act of 24 February 1978 on paid sportspersons.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must not employ that person under an employment contract for paid sportspersons.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "Not relevant to construction; the age limit itself is not in this source.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### labour-act-1971 p-c41018141022578d322ead46 (context)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

## lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701

- inputSha256: `b6460d05841ba632a074df75e8cff035a6b592e4a1f9445977e5439b835819fd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701",
 "kind": "reference",
 "title": "RSZ evaluation reports on Dimona for occasional workers due by 15 October 2007 and 1 March 2009",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-416033577be867e70ff52c00",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers."
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-416033577be867e70ff52c00",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid"
  }
 ],
 "actor": {
  "text": "RSZ/ONSS.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Had to deliver evaluation reports on Dimona for occasional workers (traceability of corrections and cancellations, feedback per employer, inspection of late corrections) to the ministers and the National Labour Council.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "By 15 October 2007, and by 1 March 2009 for hotel and catering occasional workers.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Historical; deadlines have passed. No obligation for employers.",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (context)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

### dimona-royal-decree-2002 p-416033577be867e70ff52c00 (cited)

```text
Art. 9septies.[1 � 1. Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers.
Dit evaluatierapport moet betrekking hebben op wat volgt :
- de traceerbaarheid van de corrigerende aangiften en de annuleringen;
- de feedback per werkgever, uitgevoerd door het bestuur van de sociale zekerheid, met name over de annuleringen van de DIMONA;
- een onderzoek door de inspectiediensten van de gevallen waarin de werkgevers hun corrigerende aangifte of de annulering te laat verrichten en de redenen die de werkgevers daarvoor geven.
In dat opzicht moeten duidelijke stromen worden ge�dentificeerd om de anomalie�n en de eventuele technieken voor afspraken tussen werkgevers en werknemers aan het licht te brengen.
� 2. Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over het stelsel van DIMONA dat vanaf 1 juli 2007 van kracht is voor de gelegenheidswerknemers in de sector van het hotelbedrijf.
Dit evaluatierapport moet betrekking hebben op de elementen vermeld in � 1, lid 2 en 3.]1
----------
(1)<KB 2007-04-30/42, art. 6, 008; Inwerkingtreding : 01-07-2007>
```

### dimona-royal-decree-2002 p-df488782640fee1bf1dbb84f (context)

```text
Art. 9octies.
<Opgeheven bij KB 2013-11-12/06, art. 7, 013; Inwerkingtreding : 01-10-2013>
```

## lk-36f92498-94d3-444c-9f92-1e626db6be3a

- inputSha256: `587990fca1cb71d29499851fcdb69390ef474240cf00e5effc8bacd94117bd5d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-36f92498-94d3-444c-9f92-1e626db6be3a",
 "kind": "reference",
 "title": "Voluntary dissolution of Constructiv: joint committee appoints liquidators and allocates assets close to the fund's purposes",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-9c0921929a886304fea38237",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 41. In geval van vrijwillige ontbinding van"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-9c0921929a886304fea38237",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Constructiv, stelt het Paritair Comité vereffenaars"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-9c0921929a886304fea38237",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze bestemming zal zo nauw mogelijk aansluiten"
  }
 ],
 "actor": {
  "text": "The PC 124 joint committee.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "On voluntary dissolution of Constructiv, appoints liquidators, sets their powers and decides on the allocation of assets after paying debts, as close as possible to Constructiv's purposes.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "No effect on Flie.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-fca9f44f3a344438a892b3de (context)

```text
Artikel 40. Over een statutenwijziging kan slechts Article 40. Une modification des statuts peut
beraadslaagd worden indien deze uitdrukkelijk seulement faire l'objet d'une délibération si elle a
vermeld werd in de agenda van de uitnodiging voor été explicitement annoncée dans l'ordre du jour de
de vergadering van het Paritair Comité voor het la convocation à la réunion de la Commission
bouwbedrijf. paritaire de la construction.
Titel VIII - Wijze van ontbinding, Titre VIII - Mode de dissolution, de
verevening en aanwending van liquidation et d'affectation du
het vermogen patrimoine
```

### constructiv-statutes-cao-2016 p-9c0921929a886304fea38237 (cited)

```text
Artikel 41. In geval van vrijwillige ontbinding van Article 41. En cas de dissolution volontaire de
Constructiv, stelt het Paritair Comité vereffenaars Constructiv, la Commission paritaire nomme des
aan, bepaalt hun bevoegdheden en beslist over de liquidateurs, détermine leurs pouvoirs et décide de
bestemming van de goederen en de waarden van l'affectation des biens et valeurs de Constructiv,
Constructiv na vereffening van de schulden. après acquittement du passif.
Deze bestemming zal zo nauw mogelijk aansluiten Cette affectation doit se rapprocher autant que
op de doelen waarvoor Constructiv werd opgericht. possible des objets pour lesquels Constructiv a été
créé.
***** *****
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 23/23
```

## lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f

- inputSha256: `b95dc64e8ef47b5f3a2b45b42b7a83b8d5c189f2628e784e852590ac32c41fc5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f",
 "kind": "deadline",
 "title": "Longer working day than declared: adapt Dimona hours within eight hours after the announced end time",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet de werkgever de gegevens aanpassen betreffende de arbeidstijd"
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt."
  },
  {
   "id": "e3",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag."
  }
 ],
 "actor": {
  "text": "Employer whose worker (under an hour-based Dimona) works longer than announced at the start of the day.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must adapt the working-time data in the Dimona.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At the latest within eight hours after the end time in the initial declaration; if that end time is between 20:00 and 24:00, until 08:00 the next calendar day.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "8 hours; 20:00-24:00 window; 08:00 next day.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Same scope limits as art. 9ter (hour-based declarations).",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-23ee406f7dfdf156c4475a1a (context)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002 p-3279475c267de8638d7e6b0b (cited)

```text
Art. 9quinquies.<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006> Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, � 2, 2�, en � 3, eerste lid, 1�, artikel 6, 6�, 2� en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt. Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag.
----------
(1)<W 2013-11-11/01, art. 4, 012; Inwerkingtreding : 01-10-2013; zie ook 2013-11-11/01, art. 7>
(2)<W 2016-12-01/13, art. 2,4�, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (context)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

## lk-efebddf2-3795-4da6-b062-6448ca7171e1

- inputSha256: `80a67ad1da6fedeebbbb828d61b7332a3cadc9f5b2909be592bd792324f89bcb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-efebddf2-3795-4da6-b062-6448ca7171e1",
 "kind": "reference",
 "title": "Transitional designation of Constructiv's directors, chair and vice-chairs for 3 years and 3 months at entry into force",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-2999446db74927468ba49ef2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-2999446db74927468ba49ef2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aanduiding voor 3 jaar en 3 maanden van de"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-0ea974cb5eb3b2662720c497",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. Constructiv wordt bestuurd door een raad van"
  }
 ],
 "actor": {
  "text": "The PC 124 joint committee for construction.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "By derogation from art. 18, §§ 3, 5 and 6, designates Constructiv's directors, chair and vice-chairs for 3 years and 3 months when this agreement enters into force.",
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
   "text": "At entry into force of the agreement (1 October 2016), for 3 years and 3 months.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Term of 3 years and 3 months; the board has fourteen directors (art. 18, § 1).",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "Governance only; no effect on Flie.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-2604ffbd347a3f34a0b33579 (context)

```text
§ 6. Het Paritair Comité voor het bouwbedrijf § 6. La Commission paritaire de la construction
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts _30.06.2016 13/23
benoemt eveneens om de drie jaar de twee nomme également tous les trois ans, les deux vice-
ondervoorzitters, die worden voorgesteld door de présidents proposés par le conseil d'administration,
raad van bestuur, de ene vanuit de groep van de l'un émanant du groupe des travailleurs et l'autre
werknemers en de andere vanuit de groep van de émanant du groupe des employeurs.
werkgevers.
Wanneer de voorzitter verhinderd is op een En cas d'empêchement du président pour une
vergadering van de raad van bestuur, neemt één réunion du conseil d'administration, un des vice-
van de ondervoorzitters zijn ambt waar. présidents exerce ses fonctions.
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (cited)

```text
§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat § 7. Par dérogation à l'article 18 § 3, § 5 et § 6 et
het Paritair Comité voor het Bouwbedrijf bij de lors de l'entrée en vigueur de la présente CCT, la
inwerkingtreding van de huidige CAO over tot de Commission paritaire de la construction procède à
aanduiding voor 3 jaar en 3 maanden van de la désignation pour 3 ans et 3 mois, des
bestuurders, de voorzitter eri de ondervoorzitters administrateurs, président et vice-présidents de
van Constructiv. Constructiv.
Artikel19 - Bevoegdheden van de raad van Article 19 - Compétences du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (context)

```text
§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de
van de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission
bouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de
activiteiten tegenover deze laatste. son activité vis-à-vis de cette dernière.
De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année
na het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un
inbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant
Comité voor het bouwbedrijf. la Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-9fae18837c3cb3a03d24bbc8 (context)

```text
Artikel 18 - Samenstelling van de raad van Article 18 - Composition du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-0ea974cb5eb3b2662720c497 (cited)

```text
§ 1. Constructiv wordt bestuurd door een raad van § 1. Constructiv est administré par un conseil
bestuur die is samengesteld uit veertien d'administration, composé de quatorze
Constructiv _ statuten_ 30.06.2016 Constructiv _ statuts _ 30.06.2016 12/23
bestuurders die door en onder de leden van het administrateurs désignés par et parmi les membres
Paritair Comité voor het bouwbedrijf worden de la Commission paritaire de la construction.
aangeduid.
```

### constructiv-statutes-cao-2016 p-c380c12b5a573c4d7dd541d1 (context)

```text
§ 2. Deze bestuurders worden voor de helft § 2. Ces administrateurs sont désignés pour moitié
aangeduid op voordracht van de organisaties die de sur proposition des organisations qui représentent
werkgevers vertegenwoordigen en voor de andere les employeurs et pour l'autre moitié, sur
helft op voordracht van de organisaties die de proposition des organisations qui représentent les
werknemers vertegenwoordigen: travailleurs:
1 zeven
0
vertegenwoordigers van de 1 sept représentants des organisations des
0
werkgeversorganisaties, waarvan: employeurs dont:
a) vier aangeduid door de Confederatie Bouw; a) quatre désignés par la Confédération
b) twee aangeduid door Bouwunie; Construction;
c) een aangeduid door FEMA. b) deux désignés par Bouwunie ;
c) un désigné par FEMA.
2 0
zeven vertegenwoordigers van de 2 sept
0
représentants des organisations
werknemersorganisaties, waarvan: syndicales dont:
a) drie aangeduid door ACV~BIE; a) trois désignés par la CSC~BIE;
```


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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at fd8a46e1a6791ef7e2f00dc4037d9fb1a73ee5a8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at fd8a46e1a6791ef7e2f00dc4037d9fb1a73ee5a8"
 }
]
```

## lk-c6e74e41-1743-4e19-9fd1-32a3abd85059

- inputSha256: `3c0a8ab4a98c44fdc327021d35ed372b40ea9eea8d51bc25840d2b02bda0a65b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c6e74e41-1743-4e19-9fd1-32a3abd85059",
 "kind": "obligation",
 "title": "When contractors' works in a host employer's establishment add a fire-risk factor, the host must give prior written permission in a document stating place, nature of works, risk analysis and measures plus the contractor's extra measures, signed by the host, its safety prevention adviser and the contractor, who gets a copy (Code arts. III.3-27, III.3-28)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-890d35b80b54dc9ef9153325",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer, ten gevolge van de informatie bedoeld in artikel III.3-27, de werkgever vaststelt dat de uit te voeren werkzaamheden een bijkomende risicofactor inhouden, onderwerpt de werkgever de uitvoering van de werkzaamheden aan zijn voorafgaande toestemming."
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-890d35b80b54dc9ef9153325",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de plaats waar de werkzaamheden worden uitgevoerd, de aard van de uit te voeren werkzaamheden alsook de risicoanalyse en de preventiemaatregelen die moeten genomen worden;"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-890d35b80b54dc9ef9153325",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de door de aannemer of de onderaannemer als noodzakelijk beoordeelde bijkomende preventiemaatregelen"
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-890d35b80b54dc9ef9153325",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het document wordt ondertekend door de werkgever, zijn preventieadviseur arbeidsveiligheid en de aannemer, of in voorkomend geval de onderaannemer, die een afschrift ontvangt."
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-7839be2d915e765750a33507",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever in wiens inrichting werkzaamheden worden uitgevoerd door aannemers of, in voorkomend geval, onderaannemers, verstrekt aan de aannemers de voor hen relevante informatie betreffende:"
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-7839be2d915e765750a33507",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever ziet erop toe dat de aannemers, en in voorkomend geval de onderaannemers, die werkzaamheden komen uitvoeren in de inrichting van de werkgever, hem de informatie betreffende de brandrisico's eigen aan de uit te voeren werkzaamheden verstrekken."
  }
 ],
 "actor": {
  "text": "Employer in whose establishment contractors or subcontractors carry out works (the host).",
  "evidenceIds": [
   "e1",
   "e5"
  ]
 },
 "action": {
  "text": "Makes the works subject to its prior permission when, from the information exchanged under art. III.3-27, they involve an additional fire-risk factor.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Context (art. III.3-27): the host gives contractors the relevant information on fire risks and prevention measures, and makes sure contractors tell it the fire risks of their own works.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  },
  {
   "text": "The permission is recorded in a document stating the place and nature of the works, the risk analysis and prevention measures, and any extra measures the contractor or subcontractor considers necessary.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "The document is signed by the host employer, its safety prevention adviser and the contractor or subcontractor, who receives a copy.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-ce6e50f9bd99a411534edda6e47eaad9 (wellbeing-at-work-code-2017). Passages: p-890d35b80b54dc9ef9153325 (Art. III.3-28). Context passages outside the packages: p-7839be2d915e765750a33507 (Art. III.3-27).",
  "Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.",
  "Book III title 3 applies to workplaces of art. III.1-1 (the host's buildings and grounds), not to temporary or mobile construction sites. Art. III.3-27 is a context passage outside the package.",
  "Relevance to Flie: for hot works or similar at a client employer's premises, a work order could hold the signed permit as an attachment and show 'permit received' as the company's own entry; Flie must not claim the permit is valid or complete.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-7839be2d915e765750a33507 (context)

```text
Art. III.3-27. � 1. De werkgever in wiens inrichting werkzaamheden worden uitgevoerd door aannemers of, in voorkomend geval, onderaannemers, verstrekt aan de aannemers de voor hen relevante informatie betreffende:
1� de risico's die inzonderheid voortvloeien uit:
a) de inrichting van de lokalen;
b) de stoffen die er opgeslagen zijn of behandeld worden;
c) de nabijheid van gevaarlijke installaties;
d) de activiteiten in de onmiddellijke omgeving van de uit te voeren werkzaamheden;
2� de preventiemaatregelen getroffen in toepassing van artikel III.3-4, 1� tot 3� ;
3� de informatie bedoeld in artikel III.3-25, nuttig voor het goed begrijpen van de preventiemaatregelen bedoeld in 2�.
De werkgever vergewist zich ervan dat de aannemers de informatie die hen is verstrekt begrijpen.
� 2. De werkgever ziet erop toe dat de aannemers, en in voorkomend geval de onderaannemers, die werkzaamheden komen uitvoeren in de inrichting van de werkgever, hem de informatie betreffende de brandrisico's eigen aan de uit te voeren werkzaamheden verstrekken.
```

### wellbeing-at-work-code-2017 p-890d35b80b54dc9ef9153325 (cited)

```text
Art. III.3-28. Wanneer, ten gevolge van de informatie bedoeld in artikel III.3-27, de werkgever vaststelt dat de uit te voeren werkzaamheden een bijkomende risicofactor inhouden, onderwerpt de werkgever de uitvoering van de werkzaamheden aan zijn voorafgaande toestemming.
De voorafgaande toestemming van de werkgever wordt opgenomen in een document dat inzonderheid de volgende elementen bevat:
1� de plaats waar de werkzaamheden worden uitgevoerd, de aard van de uit te voeren werkzaamheden alsook de risicoanalyse en de preventiemaatregelen die moeten genomen worden;
2� de door de aannemer of de onderaannemer als noodzakelijk beoordeelde bijkomende preventiemaatregelen, bovenop deze bedoeld in 1�.
Het document wordt ondertekend door de werkgever, zijn preventieadviseur arbeidsveiligheid en de aannemer, of in voorkomend geval de onderaannemer, die een afschrift ontvangt.
```

### wellbeing-at-work-code-2017 p-1513416ac67fd75a552969d6 (context)

```text
Art. III.3-29. Wanneer de werkzaamheden worden uitgevoerd door een werknemer van de werkgever in wiens inrichting de werkzaamheden worden uitgevoerd, wordt de voorafgaande toestemming, bedoeld in artikel III.3-28, gegeven aan het lid van de hi�rarchische lijn die belast is met de leiding van de dienst die de werkzaamheden uitvoert.
TITEL 4. - RUIMTEN MET RISICO'S VOOR EEN EXPLOSIEVE ATMOSFEER
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-6bd3df50ccad9047ff71c14e (context)

```text
Art. III.3-26. � 1.- Overeenkomstig artikel I.2-21, geeft de werkgever aan de werknemers de nodige vorming betreffende de preventiemaatregelen bedoeld in deze titel.
� 2. De opleiding heeft voor de werknemers inzonderheid tot doel de volgende bekwaamheden te verwerven:
1� de bekwaamheid een gedrag aan te nemen dat van die aard is om het ontstaan van een brand tijdens de uitvoering van hun taken te voorkomen;
2� de bekwaamheid om op gepaste wijze te reageren in geval van de ontdekking van een brand of de aanwezigheid van rook;
3� de bekwaamheid om de waarschuwing te geven;
4� het begrijpen van de waarschuwings- en alarmsignalen;
5� de bekwaamheid om, in geval van alarm, de instructies betreffende de evacuatie te volgen en correct toe te passen, opdat deze evacuatie kan gebeuren zonder paniek en zonder gevaar en opdat het werk van de leden van de brandbestrijdingsdienst niet gehinderd wordt.
Daartoe omvat de opleiding inzonderheid evacuatieoefeningen die tenminste ��n keer per jaar worden georganiseerd.
� 3. De opleidingen worden georganiseerd overeenkomstig de schriftelijke procedures bedoeld in artikel III.3-23.
HOOFDSTUK VII. - Werkzaamheden uitgevoerd in de inrichting van een werkgever
```

## lk-c77298f4-be82-4a63-9147-f31f6d38ea97

- inputSha256: `d68df09948fabd07f9c6519ab61e511e5f61e7cd7292bfb97c045a8adc1fafe0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c77298f4-be82-4a63-9147-f31f6d38ea97",
 "kind": "obligation",
 "title": "Codex on well-being at work arts. V.4-9 and V.4-12: the employer gives every worker in hyperbaric work a workbook and keeps, for every activity, a register that stays on site available to workers and inspectors, listing employer and client, date, duration and place, work plan, nature of work and equipment, names and functions of the workers, breathing gas, pressure, hospital or first-aid address, accidents or incidents and the nearest decompression chamber; the register is kept for 20 years",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0cf3e8d3f23b079e4a115592",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bezorgt de werkgever een werkboekje aan elke werknemer die een werkzaamheid in hyperbare omgeving moet uitvoeren;"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0cf3e8d3f23b079e4a115592",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "houdt de werkgever voor elke werkzaamheid in een hyperbare omgeving een register voor werkzaamheden in een hyperbare omgeving bij."
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet steeds op de werf blijven en ter beschikking worden gehouden van de werknemers en van de met het toezicht belaste ambtenaren."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de naam en de functie van al de werknemers die ter plaatse bij de werkzaamheden betrokken zijn;"
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "elk ongeval of incident bij de uitvoering van de werkzaamheden;"
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het register van werkzaamheden in een hyperbare omgeving wordt door de werkgever gedurende een periode van 20 jaar bewaard."
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de datum, duur en plaats van de werkzaamheden;"
  },
  {
   "id": "e8",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de identificatie van de werkgever en van de opdrachtgever;"
  },
  {
   "id": "e9",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aard van de werkzaamheden en gebruikte arbeidsmiddelen;"
  },
  {
   "id": "e10",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de samenstelling van de ademhalingsgassen;"
  },
  {
   "id": "e11",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de druk bij blootstelling;"
  },
  {
   "id": "e12",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het adres van het ziekenhuis of van de instelling waar de eerste hulp kan worden verstrekt;"
  },
  {
   "id": "e13",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het adres van de dichtstbijzijnde decompressiekamer."
  },
  {
   "id": "e14",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in voorkomend geval, de inhoud van het in artikel V.4-28 bedoelde werkplan;"
  },
  {
   "id": "e15",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van reddingswerkzaamheden bevat het register van werkzaamheden in hyperbare omgeving de inlichtingen, bedoeld in het tweede lid, 2"
  },
  {
   "id": "e16",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-825e69065c58db1905037a48",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het wordt bijgehouden op de zetel van het korps van de plaats waar de reddingswerkzaamheden worden uitgevoerd."
  }
 ],
 "actor": {
  "text": "The employer of workers in a hyperbaric environment.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Give each worker a workbook; keep a register per activity, on site and available to workers and inspectors, stating employer and client, date, duration and place, the work plan where there is one, nature of the work and equipment, names and functions of the workers on the spot, breathing gases, pressure, the hospital or first-aid address, every accident or incident and the nearest decompression chamber.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e7",
   "e4",
   "e5",
   "e8",
   "e9",
   "e10",
   "e11",
   "e12",
   "e13",
   "e14"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "For rescue operations the register holds only items 2 and 4 to 10 (not the employer and client or the work plan) and is kept at the seat of the corps of the place of the rescue, not on site.",
   "evidenceIds": [
    "e15",
    "e16"
   ]
  }
 ],
 "timing": [
  {
   "text": "Keep the register for 20 years.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-0cf3e8d3f23b079e4a115592, p-825e69065c58db1905037a48.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Art. V.4-10 and V.4-11 (context, not assigned) set the workbook content (training, last health assessment, pressure, decompression time).",
  "For Flie: the register overlaps with site attendance data, but Flie does not support hyperbaric work and must not present its timeline as this register.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-a2a189bc584f7b6db5c418ea (context)

```text
Art. V.4-8. De elementen die hebben bijgedragen tot de risicoanalyse, de resultaten van de risicoanalyse en de te nemen maatregelen worden vermeld in een document dat bij het globaal preventieplan wordt gevoegd. Dit document wordt ter advies aan het Comit� voorgelegd en wordt ter beschikking gehouden van de met het toezicht belaste ambtenaren.
Afdeling 2. - Specifieke verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-0cf3e8d3f23b079e4a115592 (cited)

```text
Art. V.4-9. Onverminderd de algemene verplichtingen bepaald in afdeling 1:
1� bezorgt de werkgever een werkboekje aan elke werknemer die een werkzaamheid in hyperbare omgeving moet uitvoeren;
2� houdt de werkgever voor elke werkzaamheid in een hyperbare omgeving een register voor werkzaamheden in een hyperbare omgeving bij.
```

### wellbeing-at-work-code-2017 p-da575c12e154f95951c360c8 (context)

```text
Art. V.4-10.Het werkboekje is individueel en onoverdraagbaar.
Het wordt door de werkgever bijgehouden en bevat de volgende inlichtingen:
1� de identificatie van de werkgever en van de betrokken werknemer;
2� de vorming bedoeld in artikel V.4-13;
3� de datum van de laatste [1 ...]1 periodieke gezondheidsbeoordeling en van de beslissing waarbij de arbeidsgeschiktheid werd vastgesteld;
4� de naam van de betrokken [2 preventieadviseur-arbeidsarts]2.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-1fe8494df9139715bff1abd9 (context)

```text
Art. V.4-11. Na elke werkzaamheid die werd uitgevoerd in een hyperbare omgeving vermeldt de werkgever in het werkboekje van elke betrokken werknemer de volgende inlichtingen:
1� de datum en plaats van de werkzaamheden;
2� de maximale druk tijdens de werkzaamheden;
3� de duur van het verblijf in de decompressiekamer;
4� de naam van de verantwoordelijke van de werkzaamheden.
Het werkboekje wordt door de werkgever of door de verantwoordelijke van de werkzaamheden die hij heeft aangeduid ondertekend.
```

### wellbeing-at-work-code-2017 p-825e69065c58db1905037a48 (cited)

```text
Art. V.4-12. Het register van werkzaamheden in hyperbare omgeving moet steeds op de werf blijven en ter beschikking worden gehouden van de werknemers en van de met het toezicht belaste ambtenaren.
Het bevat de volgende inlichtingen :
1� de identificatie van de werkgever en van de opdrachtgever;
2� de datum, duur en plaats van de werkzaamheden;
3� in voorkomend geval, de inhoud van het in artikel V.4-28 bedoelde werkplan;
4� de aard van de werkzaamheden en gebruikte arbeidsmiddelen;
5� de naam en de functie van al de werknemers die ter plaatse bij de werkzaamheden betrokken zijn;
6� de samenstelling van de ademhalingsgassen;
7� de druk bij blootstelling;
8� het adres van het ziekenhuis of van de instelling waar de eerste hulp kan worden verstrekt;
9� elk ongeval of incident bij de uitvoering van de werkzaamheden;
10� het adres van de dichtstbijzijnde decompressiekamer.
In geval van reddingswerkzaamheden bevat het register van werkzaamheden in hyperbare omgeving de inlichtingen, bedoeld in het tweede lid, 2�, en 4� tot 10�. Het wordt bijgehouden op de zetel van het korps van de plaats waar de reddingswerkzaamheden worden uitgevoerd.
Het register van werkzaamheden in een hyperbare omgeving wordt door de werkgever gedurende een periode van 20 jaar bewaard.
Afdeling 3. - Vorming van de werknemers
```

### wellbeing-at-work-code-2017 p-c7b2129d40fa3a9779779aa5 (context)

```text
Art. V.4-13.De werkgever zorgt ervoor dat de werknemers die zullen worden tewerkgesteld aan werkzaamheden in een hyperbare omgeving een specifieke vorming ontvangen waardoor zij in staat zijn om die werkzaamheden uit te voeren met een minimum aan risico.
Deze vorming houdt rekening met de vereiste technische kennis om werkzaamheden in een hyperbare omgeving uit te voeren en houdt rekening met de procedures bedoeld in artikel V.4-6.
Zij wordt gegeven voordat de werknemers aan deze werkzaamheden worden tewerkgesteld.
Bovendien verstrekt de werkgever aan de werknemers passende instructies betreffende de procedures bedoeld in artikel V.4-6 evenals de basishandleiding [1 ...]1 bedoeld in artikel V.4-7.
----------
(1)<KB 2024-05-12/20, art. 106, 029; Inwerkingtreding : 20-06-2024>
Afdeling 4. - Gezondheidstoezicht
```

## lk-cb91a56d-c94c-49b7-8435-434980794716

- inputSha256: `6ae6bdbfd50eb2dfa28be1206f822345c5dc49495275d0676f070ddc6b3fbd1d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cb91a56d-c94c-49b7-8435-434980794716",
 "kind": "obligation",
 "title": "Codex on well-being at work arts. VI.3-50 to VI.3-52: demolition and removal of asbestos or asbestos-containing material is done only by companies recognised under book VI title 4, but simple operations under art. VI.3-54 may also be done by companies on the list of art. VI.4-23 and by employers working only in their own company under art. VI.4-20; for every demolition or removal the employer draws up a work plan, which also requires removal before demolition unless riskier and a clearance procedure before work resumes, is followed strictly and any deviation justified in an addendum; the removal techniques apply without prejudice to the other provisions of title 3, unless chapter X sets specific provisions",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-16f8037e5e50330c83281713",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek."
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-16f8037e5e50330c83281713",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-411569aeacdc4f6bc15666f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-411569aeacdc4f6bc15666f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd"
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-411569aeacdc4f6bc15666f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk."
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-411569aeacdc4f6bc15666f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit werkplan wordt nauwgezet gevolgd."
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-b86184b8f8d5e1edc8249485",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "doet geen afbreuk aan de toepassing van de andere bepalingen van deze titel"
  },
  {
   "id": "e8",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-411569aeacdc4f6bc15666f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;"
  },
  {
   "id": "e9",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-411569aeacdc4f6bc15666f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan."
  },
  {
   "id": "e10",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-b86184b8f8d5e1edc8249485",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tenzij er in hoofdstuk X van deze titel specifieke bepalingen zijn vastgesteld."
  },
  {
   "id": "e11",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-16f8037e5e50330c83281713",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onder de aldaar vermelde voorwaarden."
  }
 ],
 "actor": {
  "text": "Companies carrying out demolition or removal of asbestos or asbestos-containing material.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Carry out demolition and removal only as a recognised company; draw up and strictly follow a work plan for every such job, with removal before demolition (unless removal is the greater risk for the workers) and a clearance procedure; justify any deviation for technical or safety reasons in an addendum to the plan.",
  "evidenceIds": [
   "e1",
   "e3",
   "e4",
   "e5",
   "e6",
   "e8",
   "e9"
  ]
 },
 "conditions": [
  {
   "text": "Applying the techniques of chapter X does not set aside the other provisions of title 3, unless chapter X itself lays down specific provisions.",
   "evidenceIds": [
    "e7",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Simple operations (art. VI.3-54) may also be done by listed companies (art. VI.4-23) and by employers working only in their own company (art. VI.4-20, second paragraph), under the conditions stated there.",
   "evidenceIds": [
    "e2",
    "e11"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-16f8037e5e50330c83281713, p-411569aeacdc4f6bc15666f7, p-b86184b8f8d5e1edc8249485.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Paragraph 2 of art. VI.3-50 inserted by the royal decree of 19 December 2025 (in force 22 December 2025). Art. VI.3-54 (context) limits simple operations to the cases in annex VI.3-2 A with the measures of annex VI.3-2 B; the annex was not read.",
  "The P1-059 FAQ propositions (guidance) describe a simple-handling list from before this reform; the FAQ may be outdated on who may carry out simple operations. Not resolved here.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-19e1f3f34c95ff810de28a55 (context)

```text
Art. VI.3-49. In toepassing van de bepalingen van de artikelen VI.3-22, VI.3-23, VI.3-36 en VI.3-37 verstrekt hij aan de werknemers inlichtingen over de aard en het verloop van de werken en de specifieke bescherming in elk stadium ervan. Deze inlichtingen zijn in een schriftelijk document voor de werknemers beschikbaar.
HOOFDSTUK X. - Specifieke technische preventiemaatregelen bij sloop- en verwijderingswerken van asbest of asbesthoudend materiaal
Afdeling 1. - Organisatie van de werkzaamheden
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (cited)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (context)

```text
Art. VI.3-51.Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op.
Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan :
a) dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd, behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de procedure die zal worden gevolgd wanneer de sloop- en verwijderingswerkzaamheden van asbest of asbesthoudend materiaal be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>
Afdeling 2. -Toe te passen technieken
```

### wellbeing-at-work-code-2017 p-b86184b8f8d5e1edc8249485 (context)

```text
Art. VI.3-52. De toepassing van de technieken bedoeld in dit hoofdstuk doet geen afbreuk aan de toepassing van de andere bepalingen van deze titel, tenzij er in hoofdstuk X van deze titel specifieke bepalingen zijn vastgesteld.
```

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (context)

```text
Art. VI.3-53.Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever ��n van de volgende technieken toe :
1� eenvoudige handelingen;
2� de couveusezak-methode;
3� de hermetisch afgesloten zone.
De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken.
Hij informeert zijn Comit� en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek.
Deze laatste werkgever informeert op zijn beurt zijn [1 preventieadviseur-arbeidsarts]1 en zijn preventieadviseur arbeidsveiligheid, en zijn Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Eenvoudige handelingen
```

## lk-cfa06dcd-d3c4-47b3-90fb-3cb8a4a81243

- inputSha256: `84bd2a6c2396be376001f64e08c2f63a3fcbf4d0c6e2495954a4830e13e92605`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cfa06dcd-d3c4-47b3-90fb-3cb8a4a81243",
 "kind": "obligation",
 "title": "Codex on well-being at work arts. IV.4-10 to IV.4-14: lifting accessories are stored so they cannot be damaged; overlapping lifting equipment needs measures against collisions; mobile lifting equipment is secured against tipping or sliding; a signaller in contact with the operator is appointed when the operator cannot follow the whole path of the load; manual slinging is organised so the worker keeps control",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-8e5fec06-2c21-4866-a437-72607cea98c9"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-5b69fc134c4838ca38c295ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De hijs- en hefhulpstukken moeten zodanig worden opgeslagen dat zij niet kunnen worden beschadigd of aangetast."
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-57e16c0d26bb090dc4cc95a4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten passende maatregelen worden genomen om botsingen tussen de lasten en/of delen van de arbeidsmiddelen zelf te voorkomen."
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-ea3fe353e19c345b8661ada2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten maatregelen worden genomen om te vermijden dat het arbeidsmiddel kantelt, omkipt en eventueel in beweging komt of wegglijdt."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-4c77b62aeb59b31d8537e6e3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "noch rechtstreeks noch door middel van de nodige informatie verstrekkende hulpmiddelen de volledige baan van de last kan volgen, moet een met de bediener in verbinding staande seingever worden aangewezen"
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-71078968a03208b400eb6967",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wanneer een werknemer een last met de hand vast- of losmaakt, deze handelingen in alle veiligheid kunnen worden verricht"
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-57e16c0d26bb090dc4cc95a4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "twee of meer arbeidsmiddelen die dienen voor het hijsen of heffen van niet-geleide lasten"
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-ea3fe353e19c345b8661ada2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er moet op worden toegezien dat de maatregelen naar behoren worden uitgevoerd."
  }
 ],
 "actor": {
  "text": "The employer using lifting equipment and lifting accessories (book IV title 4 of the Codex).",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Store lifting accessories so they cannot be damaged; take measures against collisions where the working areas of two or more lifting machines for non-guided loads overlap; prevent a mobile lifting machine from tilting, overturning, moving or sliding during use and supervise that the measures are carried out; organise manual slinging and unslinging so it can be done safely with the worker keeping direct or indirect control.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e7",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Collision measures apply where two or more machines for lifting non-guided loads are installed so that their working areas overlap.",
   "evidenceIds": [
    "e6",
    "e2"
   ]
  },
  {
   "text": "A signaller in contact with the operator is appointed, with organisational measures against collisions, where the operator cannot follow the whole path of the load directly or through aids.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-de722190374ebc9715669009f8143825 (wellbeing-at-work-code-2017). Assigned passages p-4c77b62aeb59b31d8537e6e3, p-57e16c0d26bb090dc4cc95a4, p-5b69fc134c4838ca38c295ee, p-71078968a03208b400eb6967, p-ea3fe353e19c345b8661ada2.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Art. IV.4-5 states that the employer takes measures so that lifting equipment is used in line with chapters II to V of title 4; the equipment requirements of art. IV.4-1 to IV.4-4 and the inspection rules of the ARAB were not read for this proposition.",
  "For Flie: a lifting plan or signaller field on a work order is a possible optional office feature; Flie must not certify that lifting work is safe.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-623d0f17a6e1b823f9d7a048 (context)

```text
Art. IV.4-9. De hijs- en hefhulpstukken moeten worden gekozen op grond van de te hanteren lasten, de aanvatpunten, de haakvoorziening en de weersomstandigheden, daarbij rekening houdend met de wijze van aanslaan van de last en het gebruikte soort hijs- of hefmiddel.
De tot een geheel samengevoegde hijs- en hefhulpstukken moeten duidelijk worden gemarkeerd om de gebruiker in staat te stellen de kenmerken daarvan te kennen, wanneer zij na gebruik niet worden losgemaakt.
```

### wellbeing-at-work-code-2017 p-5b69fc134c4838ca38c295ee (cited)

```text
Art. IV.4-10. De hijs- en hefhulpstukken moeten zodanig worden opgeslagen dat zij niet kunnen worden beschadigd of aangetast.
HOOFDSTUK III. - Specifieke bepalingen betreffende het gebruik van arbeidsmiddelen voor het hijsen of heffen van niet-geleide lasten
```

### wellbeing-at-work-code-2017 p-57e16c0d26bb090dc4cc95a4 (context)

```text
Art. IV.4-11. Wanneer twee of meer arbeidsmiddelen die dienen voor het hijsen of heffen van niet-geleide lasten zodanig op een arbeidsplaats worden ge�nstalleerd of gemonteerd dat hun werkgebieden elkaar overlappen, moeten passende maatregelen worden genomen om botsingen tussen de lasten en/of delen van de arbeidsmiddelen zelf te voorkomen.
```

### wellbeing-at-work-code-2017 p-ea3fe353e19c345b8661ada2 (context)

```text
Art. IV.4-12. Tijdens het gebruik van een mobiel arbeidsmiddel dat dient voor het hijsen of heffen van niet-geleide lasten moeten maatregelen worden genomen om te vermijden dat het arbeidsmiddel kantelt, omkipt en eventueel in beweging komt of wegglijdt. Er moet op worden toegezien dat de maatregelen naar behoren worden uitgevoerd.
```

### wellbeing-at-work-code-2017 p-4c77b62aeb59b31d8537e6e3 (context)

```text
Art. IV.4-13. Wanneer de bediener van een arbeidsmiddel dat dient voor het hijsen of heffen van niet-geleide lasten noch rechtstreeks noch door middel van de nodige informatie verstrekkende hulpmiddelen de volledige baan van de last kan volgen, moet een met de bediener in verbinding staande seingever worden aangewezen om hem te leiden en moeten organisatorische maatregelen worden genomen om botsingen van de last te voorkomen die de werknemers in gevaar kunnen brengen.
```

### wellbeing-at-work-code-2017 p-71078968a03208b400eb6967 (context)

```text
Art. IV.4-14. De werkzaamheden moeten zodanig worden georganiseerd dat, wanneer een werknemer een last met de hand vast- of losmaakt, deze handelingen in alle veiligheid kunnen worden verricht, door er met name voor te zorgen dat de werknemer hierover direct of indirect de controle behoudt.
```

### wellbeing-at-work-code-2017 p-8cbe8128e39abd875aa01cbd (context)

```text
Art. IV.4-15. Alle handelingen voor het hijsen of heffen moeten correct gepland en onder adequaat toezicht worden uitgevoerd teneinde de veiligheid van de werknemers te garanderen.
Met name wanneer een last gelijktijdig moet worden gehesen of geheven door twee of meer arbeidsmiddelen die dienen voor het hijsen of heffen van niet-geleide lasten moet een procedure worden opgesteld en toegepast om een goede co�rdinatie van de handelingen van de bedieners te waarborgen.
```

## lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8

- inputSha256: `fb1a3e1713e2d00f7436bacd9a905c8f14875934d2b7d31da97425e70ea45bda`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8",
 "kind": "obligation",
 "title": "Codex on well-being at work art. V.1-6: from 1 November to 31 March, open work rooms and outdoor workplaces have enough heating devices, switched on when the weather requires and in any case below 5 °C outdoor temperature; with prior agreement of the workers' representatives they may be placed in rooms or temporary structures where workers can warm up at intervals",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a7d607fa09253d11b44919b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tijdens de periode tussen 1 november en 31 maart van het daaropvolgende jaar worden de open werklokalen en de arbeidsplaatsen in open lucht van een voldoende aantal verwarmingsinrichtingen voorzien."
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a7d607fa09253d11b44919b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer het ingevolge de weersomstandigheden nodig blijkt en in elk geval wanneer de buitentemperatuur lager is dan 5"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a7d607fa09253d11b44919b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten deze verwarmingsinrichtingen in werking worden gesteld."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a7d607fa09253d11b44919b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vooraf hun akkoord geven mogen deze verwarmingstoestellen worden opgesteld in lokalen, in voorlopige constructies of op andere plaatsen"
  }
 ],
 "actor": {
  "text": "Employers with open work rooms or outdoor workplaces, such as construction sites.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide enough heating devices and switch them on when the weather requires.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "With prior agreement of the workers' representatives in the Committee (or the union delegation), the heaters may stand in rooms, temporary structures or elsewhere so workers can warm up at intervals.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Period from 1 November to 31 March of the following year.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Heaters must run in any case when the outdoor temperature is below 5 °C.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-a7d607fa09253d11b44919b7.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Art. V.1-7 (assigned, no proposition) concerns outdoor retail counters and does not concern construction.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-dae3faa5b2269d600f22b666 (context)

```text
Art. V.1-5.Wanneer de heersende temperaturen in gekoelde lokalen wegens technologische redenen lager zijn dan de minimale temperaturen bedoeld in artikel V.1-3, � 1, tweede lid neemt de werkgever de volgende maatregelen :
1� de werknemers worden voorzien van aangepaste werkkledij en PBM;
2� de luchtstroomsnelheid in deze lokalen wordt, wanneer er werknemers aanwezig zijn, beperkt tot een minimumniveau dat compatibel is met de werking van de installaties;
3� er worden technische middelen voorzien om de beschermkledij na gebruik te drogen;
4� er worden zonder kosten voor de werknemers warme dranken ter beschikking van de werknemers gesteld.
Telkens de [1 preventieadviseur-arbeidsarts]1 het noodzakelijk oordeelt voor de gezondheid van de werknemers, voorziet de werkgever bovendien in een rusttijd in een rustlokaal, overeenkomstig de bepalingen van artikel V.1-4, � 1, derde lid.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Overmatige koude van klimatologische oorsprong
```

### wellbeing-at-work-code-2017 p-a7d607fa09253d11b44919b7 (cited)

```text
Art. V.1-6. Tijdens de periode tussen 1 november en 31 maart van het daaropvolgende jaar worden de open werklokalen en de arbeidsplaatsen in open lucht van een voldoende aantal verwarmingsinrichtingen voorzien.
Wanneer het ingevolge de weersomstandigheden nodig blijkt en in elk geval wanneer de buitentemperatuur lager is dan 5 � C, moeten deze verwarmingsinrichtingen in werking worden gesteld.
Indien de vertegenwoordigers van de werknemers in het Comit�, of bij ontstentenis de vakbondsafvaardiging, vooraf hun akkoord geven mogen deze verwarmingstoestellen worden opgesteld in lokalen, in voorlopige constructies of op andere plaatsen, teneinde de werknemers de mogelijkheid te bieden zich bij tussenpozen te verwarmen.
```

### wellbeing-at-work-code-2017 p-5c6fadc9af6c79f37d90ab70 (context)

```text
Art. V.1-7. Bij een buitentemperatuur van minder dan 5 � C is het de exploitanten van winkels voor detailverkoop verboden werknemers tewerk te stellen aan toonbanken of winkelbanken die zich buiten en in de onmiddellijke nabijheid van de winkel bevinden.
Bij een buitentemperatuur van minder dan 10 � C moeten de aan voornoemde banken tewerkgestelde werknemers over een voldoende krachtige verwarmingsinrichting beschikken, tenzij maatregelen worden genomen waardoor deze werknemers zich geregeld en zo dikwijls als nodig kunnen verwarmen.
Bovendien beschikken die werknemers over een vloer, waardoor rechtstreeks contact met de grond wordt voorkomen, en worden ze zoveel mogelijk tegen weer en wind beschermd.
Deze werknemers mogen dergelijke arbeid niet verrichten v��r 8 uur of na 19 uur, ook niet langer dan 2 uur zonder onderbreking van ten minste ��n uur, noch meer dan 4 uren per dag.
HOOFDSTUK V. - Maatregelen in geval van overmatige warmte
Afdeling 1. - Overmatige warmte van technologische oorsprong
```

## lk-d44e6428-d6b7-4fca-acab-6d77cfe46e03

- inputSha256: `6d6f7831ef9f1b1caccaabfe9718468306af3565ad70373325c3ae79c8175369`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d44e6428-d6b7-4fca-acab-6d77cfe46e03",
 "kind": "obligation",
 "title": "Where workers meet other persons at work, the employer's psychosocial risk analysis takes account of the register of facts caused by third parties, kept by the confidential person or psychosocial adviser, anonymous unless the worker agrees, accessible only to listed persons and kept five years (Code art. I.3-3)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever wiens werknemers bij de uitvoering van hun werk in contact komen met andere personen op de arbeidsplaats"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "houdt de werkgever onder meer rekening met de verklaringen van de werknemers die opgenomen zijn in het register van feiten van derden."
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit register wordt bijgehouden door de vertrouwenspersoon of de preventieadviseur psychosociale aspecten."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Ze vermelden de identiteit van de werknemer niet, tenzij deze laatste met de vermelding ervan instemt."
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alleen de werkgever, de preventieadviseur psychosociale aspecten, de vertrouwenspersoon en de preventieadviseur belast met de leiding van de interne dienst hebben toegang tot dit register."
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar."
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever bewaart de verklaringen inzake de feiten die in het register zijn opgenomen gedurende vijf jaren te rekenen vanaf de dag dat de werknemer deze verklaringen heeft laten optekenen."
  },
  {
   "id": "e8",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-c3c119bf2613f85f5adfefef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gedurende vijf jaren"
  }
 ],
 "actor": {
  "text": "The employer whose workers come into contact with other persons at the workplace (for example clients on a site).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take account in the risk analysis and prevention measures of workers' statements in the register of facts by third parties, describing violence, harassment or unwanted sexual behaviour by other persons and the dates.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The register is kept by the confidential person or the psychosocial adviser (or the head of the internal service if the adviser is external and no confidential person is designated); statements do not mention the worker's identity unless he agrees; only the employer, the advisers and the confidential person have access; it is available to the inspector.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The employer keeps the statements for five years from the day the worker had them recorded.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Retention: five years.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "limitations": [
  "Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.",
  "The register is kept by the confidential person or adviser, not by the employer's ordinary systems; if a company ever chose to keep it in Flie, access, anonymity and five-year retention would need dedicated controls. This batch does not recommend that.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-9bf65eea81f95391c935dd98 (context)

```text
Art. I.3-2. De werkgever treft, voor zover hij een impact heeft op het gevaar, de passende preventiemaatregelen om de psychosociale risico's op het werk te voorkomen, in toepassing van de algemene preventiebeginselen bedoeld in artikel 5, � 1 van de wet.
Deze maatregelen worden genomen overeenkomstig artikel I.2-7.
Wanneer de preventieadviseur psychosociale aspecten werd betrokken bij deze analyse, vraagt de werkgever zijn advies alvorens deze maatregelen te treffen.
```

### wellbeing-at-work-code-2017 p-c3c119bf2613f85f5adfefef (cited)

```text
Art. I.3-3. � 1. De werkgever wiens werknemers bij de uitvoering van hun werk in contact komen met andere personen op de arbeidsplaats, houdt bij de risicoanalyse bedoeld in artikel I.3-1 en het bepalen van de preventiemaatregelen rekening met dit specifieke element.
Met het oog hierop, houdt de werkgever onder meer rekening met de verklaringen van de werknemers die opgenomen zijn in het register van feiten van derden.
Dit register wordt bijgehouden door de vertrouwenspersoon of de preventieadviseur psychosociale aspecten.
Het wordt bijgehouden door de preventieadviseur belast met de leiding van de interne dienst indien de preventieadviseur psychosociale aspecten deel uitmaakt van een externe dienst en er geen enkele vertrouwenspersoon werd aangewezen.
Deze verklaringen omvatten een beschrijving van de feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk die werden veroorzaakt door andere personen op de arbeidsplaats en waarvan de werknemer meent het voorwerp te zijn geweest, evenals de data van die feiten. Ze vermelden de identiteit van de werknemer niet, tenzij deze laatste met de vermelding ervan instemt.
Alleen de werkgever, de preventieadviseur psychosociale aspecten, de vertrouwenspersoon en de preventieadviseur belast met de leiding van de interne dienst hebben toegang tot dit register.
Het wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar.
De werkgever bewaart de verklaringen inzake de feiten die in het register zijn opgenomen gedurende vijf jaren te rekenen vanaf de dag dat de werknemer deze verklaringen heeft laten optekenen.
� 2. De preventieadviseur psychosociale aspecten brengt een advies uit over de keuze van de gespecialiseerde diensten of instellingen bedoeld in artikel 32quinquies van de wet.
```

### wellbeing-at-work-code-2017 p-816e19a7d111cd8fe662f3ea (context)

```text
Art. I.3-4. Naast de algemene risicoanalyse bedoeld in artikel I.3-1, kan een risicoanalyse van de psychosociale risico's op het werk gebeuren op het niveau van een specifieke arbeidssituatie waarin een gevaar werd vastgesteld.
Deze risicoanalyse moet worden uitgevoerd wanneer een lid van de hi�rarchische lijn of ten minste ��n derde van de werknemersvertegenwoordigers in het Comit� hierom vragen.
Ze wordt uitgevoerd door de werkgever met medewerking van de werknemers. De werkgever betrekt er de preventieadviseur psychosociale aspecten bij wanneer hij deel uitmaakt van de interne dienst. Bij ontstentenis, betrekt hij er de preventieadviseur psychosociale aspecten van de externe dienst bij wanneer de complexiteit van de situatie het vereist.
Ze houdt rekening met de elementen bedoeld in artikel I.3-1, derde lid.
In de hypothese dat de preventieadviseur psychosociale aspecten niet bij de analyse wordt betrokken, moeten de werknemers de mogelijkheid hebben informatie op een anonieme wijze mee te delen. In de hypothese dat de preventieadviseur psychosociale aspecten bij de analyse wordt betrokken, deelt hij aan de werkgever slechts de anonieme gegevens mee die voortvloeien uit de gesprekken met de werknemers.
```

## lk-d947128d-aa98-48b0-a707-7a8e5093c464

- inputSha256: `e23418a5d7b4f04c4ad040cad238730e8dcf2bf861bd4a0e9a9f620cd2252b04`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d947128d-aa98-48b0-a707-7a8e5093c464",
 "kind": "obligation",
 "title": "During a declared epidemic emergency and for two months after it, the employer takes special prevention measures (presumed sufficient when following the FPS Generic Guide and sector additions), informs workers and third parties present at the workplace, and everyone present must apply them, including on sites with several employers (Code art. I.2-27)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-780d9ef1-f339-41fe-8732-1c158757b304"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a2ffa2118c7b2dfe71e0d9e0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van een epidemie of pandemie neemt de werkgever tijdig de bijzondere en passende preventiemaatregelen"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-eeba4bf7d2a750aef1e48dd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever informeert ook tijdig derden en de andere personen die aanwezig zijn op de arbeidsplaats over de geldende preventiemaatregelen."
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-eeba4bf7d2a750aef1e48dd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn ertoe gehouden de in de onderneming geldende preventiemaatregelen toe te passen."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a2ffa2118c7b2dfe71e0d9e0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zolang de epidemische noodsituatie door de Koning is afgekondigd"
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a2ffa2118c7b2dfe71e0d9e0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tijdens een periode van 2 maanden die volgt op het einde van de epidemische noodsituatie"
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a2ffa2118c7b2dfe71e0d9e0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "maatregelen bij contact met derden, inzonderheid met externen, bij werken met werknemers van buitenaf of met meerdere werkgevers op eenzelfde arbeidsplaats"
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-eeba4bf7d2a750aef1e48dd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt vermoed de bijzondere preventiemaatregelen te hebben genomen"
  },
  {
   "id": "e8",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-eeba4bf7d2a750aef1e48dd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>"
  },
  {
   "id": "e9",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-eeba4bf7d2a750aef1e48dd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en na advies van de bevoegde preventieadviseur(s), neemt de werkgever de passende bijzondere preventiemaatregelen bedoeld in dit artikel"
  },
  {
   "id": "e10",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-eeba4bf7d2a750aef1e48dd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever informeert de werknemers tijdig over de geldende preventiemaatregelen en verschaft hen de vereiste opleiding en instructies."
  },
  {
   "id": "e11",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-eeba4bf7d2a750aef1e48dd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet hij kunnen aantonen dat deze andere maatregelen minstens een gelijkwaardig niveau van bescherming bieden."
  }
 ],
 "actor": {
  "text": "The employer; workers and other persons at the workplace.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Take appropriate special measures after the prevention adviser's advice and in line with social consultation; inform workers and, in time, third parties and others present at the workplace; train and instruct workers. Employer, workers and others present must apply the measures in force.",
  "evidenceIds": [
   "e2",
   "e3",
   "e9",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "Applies while the King has declared an epidemic emergency under the Act of 14 August 2021, and at least the phase 1 measures for two months after it ends; measures include contacts with third parties, work with outside workers or several employers at one workplace, and off-site work on sites, public domain and roads.",
   "evidenceIds": [
    "e4",
    "e5",
    "e6"
   ]
  },
  {
   "text": "An employer applying the Generic Guide (with sector additions) is presumed compliant; an employer taking other measures must be able to show that they offer at least an equivalent level of protection.",
   "evidenceIds": [
    "e7",
    "e11"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Inserted by the royal decree of 21 February 2022, in force 7 March 2022.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.",
  "§§ 1 to 4 are in passage p-a2ffa2118c7b2dfe71e0d9e0, read as context. Whether an epidemic emergency is declared on any date was not checked; none is assumed.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-63ef3bb4b25786522038ba19 (context)

```text
Art. I.2-26. Een werknemer die, in geval van een niet te vermijden, ernstig en onmiddellijk gevaar, zijn werkpost of een gevaarlijke zone verlaat, mag daar geen nadeel van ondervinden en moet worden beschermd tegen alle ongerechtvaardigde nadelige gevolgen daarvan.
Hij stelt onmiddellijk het bevoegde lid van de hi�rarchische lijn en de interne dienst hiervan in kennis.
HOOFDSTUK VI. [1 - Bijzondere preventiemaatregelen in geval van een epidemie of een pandemie]1
----------
(1)<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>
```

### wellbeing-at-work-code-2017 p-a2ffa2118c7b2dfe71e0d9e0 (cited)

```text
Art. I.2-27.[1 � 1. In geval van een epidemie of pandemie neemt de werkgever tijdig de bijzondere en passende preventiemaatregelen zoals bedoeld in dit artikel, ten aanzien van de werknemers en de andere personen die zich op de arbeidsplaats bevinden. Dit is het geval zolang de epidemische noodsituatie door de Koning is afgekondigd krachtens artikel 3 van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie.
Tijdens een periode van 2 maanden die volgt op het einde van de epidemische noodsituatie bedoeld in het eerste lid, neemt de werkgever minstens de bijzondere en passende preventiemaatregelen die gelden tijdens fase 1 zoals bepaald in � 3.
� 2. De bijzondere preventiemaatregelen zijn veiligheids- en gezondheidsmaatregelen van materi�le, technische en/of organisatorische aard om het bewaren van voldoende afstand tussen personen maximaal te garanderen, het verspreiden van het infectieus agens op het werk te voorkomen, en de gevolgen van de epidemie of pandemie op de arbeidsplaats te beheersen en te beperken, met als doel ervoor te zorgen dat werknemers in een veilige en gezonde werkomgeving kunnen blijven werken in de context van een epidemie of pandemie. Het gaat om:
1� algemene maatregelen inzake informatie, instructies, sensibilisering, telewerk, ventilatie en verluchting, het bewaren van voldoende afstand tussen personen, het dragen van een mondmasker en hygi�ne;
2� maatregelen bij verplaatsingen van en naar de onderneming en bij dienstverplaatsingen;
3� maatregelen binnen de onderneming, inzonderheid op de werkplek, bij circulatie binnen de onderneming, tijdens rust- en lunchpauzes, in kleedkamers, douches en toiletten, tijdens vergaderingen en opleidingen, en tijdens bedrijfsfeesten, drinks, teambuildings en evenementen;
4� maatregelen bij contact met derden, inzonderheid met externen, bij werken met werknemers van buitenaf of met meerdere werkgevers op eenzelfde arbeidsplaats, of bij werken op verplaatsing, bij offsite werkzaamheden op werven, openbaar domein, parken en wegen;
5� maatregelen bij ziekte(symptomen), quarantaine en isolatie.
� 3. De bijzondere preventiemaatregelen vari�ren in functie van de ernst van de epidemie of van de pandemie in de onderneming en in de samenleving. Daartoe worden zij ingedeeld in 3 fases:
1� fase 1 (waakzaamheidsfase): maatregelen om de verspreiding van een infectieus agens in de onderneming te beheersen. Deze fase omvat het basisniveau van bescherming in geval van een epidemie of pandemie; deze fase is automatisch en minstens van toepassing van zodra de epidemie of pandemie door de Koning wordt afgekondigd, en eindigt 2 maanden na het einde van de epidemische noodsituatie.
2� fase 2 (interventiefase): maatregelen om een (dreigende) uitbraak onder controle te krijgen en/of de verspreiding van een infectieus agens te beperken, onder meer in het kader van clusterbeheer. Deze fase wordt geactiveerd:
- in de onderneming: door de werkgever na advies van de preventieadviseur-arbeidsarts, wanneer er sprake is van een verhoogde circulatie van het infectieus agens en/of een (dreigende) uitbraak in de onderneming;
- in alle ondernemingen van een sector: door een protocol gesloten in het (de) bevoegde paritaire comit�(s), wanneer er sprake is van een verhoogde circulatie van het infectieus agens en/of (dreigende) uitbraken in de betrokken sector;
- in alle of bepaalde ondernemingen of voor bepaalde activiteiten : door de bevoegde overheid, wanneer er sprake is van een verhoogde circulatie van het infectieus agens in het land of in ��n of meerdere delen ervan.
3� fase 3 (kritische fase): maatregelen om een (wijdverspreide) epidemie of pandemie in te dijken en een (gehele of gedeeltelijke) lockdown of sluiting van de onderneming(en) te vermijden. Deze fase wordt geactiveerd :
- in de onderneming: door de werkgever na advies van de preventieadviseur-arbeidsarts, wanneer er sprake is van een uitbraak en/of een sterk verhoogde circulatie van het infectieus agens in de onderneming;
- in alle ondernemingen van een sector: door een protocol gesloten in het (de) bevoegde paritaire comit�(s), wanneer er sprake is van uitbraken en/of een sterk verhoogde circulatie van het infectieus agens in de betrokken sector;
- in alle of bepaalde ondernemingen of voor bepaalde activiteiten: door de bevoegde overheid, wanneer er sprake is van een sterk verhoogde circulatie van het infectieus agens in het land of in ��n of meerdere delen ervan.
In geval van een verbetering van de epidemische situatie in de onderneming, de sector of in alle of bepaalde ondernemingen of voor bepaalde activiteiten, gebeurt de terugkeer naar een vorige fase volgens dezelfde procedure en door dezelfde bevoegde instantie als bij het activeren van een fase, zonder dat dit evenwel afbreuk kan doen aan de beslissing tot activering van een strengere fase genomen op een hoger beslissingsniveau.
� 4. De [2 FOD Werkgelegenheid]2 geeft in overleg met de sociale partners van de Hoge Raad invulling aan de bijzondere preventiemaatregelen in de vorm van een "Generieke Gids Veilig Werken tijdens een epidemie of een pandemie", rekening houdend met de aard en de specifieke eigenschappen van het infectieus agens en met de ernst van de epidemie of pandemie. Zij passen deze Gids indien nodig aan aan de evolutie van het infectieus agens en de actuele wetenschappelijke inzichten.
```

### wellbeing-at-work-code-2017 p-eeba4bf7d2a750aef1e48dd2 (context)

```text
De Generieke Gids kan op sectorniveau worden aangevuld met maatregelen die specifiek zijn voor de sector, na akkoord tussen de sociale partners van de sector.
De Generieke Gids en de sectorale aanvullingen worden bekendgemaakt op de website van de [2 FOD Werkgelegenheid]2.
� 5. Rekening houdend met de resultaten van de risicoanalyse, de aanbevelingen van experten en overheden, de circulatie van het infectieus agens in de samenleving en de re�le epidemische situatie in de onderneming, en na advies van de bevoegde preventieadviseur(s), neemt de werkgever de passende bijzondere preventiemaatregelen bedoeld in dit artikel, die aangepast zijn aan de concrete arbeidsomstandigheden en werkcontext. Hij neemt deze preventiemaatregelen op het niveau van de onderneming met inachtneming van de geldende regels van het sociaal overleg in de onderneming, inzonderheid met de ondernemingsraad en/of het comit�, overeenkomstig hun respectievelijke bevoegdheden.
De werkgever die de maatregelen neemt zoals bepaald in de Generieke Gids, in voorkomend geval aangevuld met maatregelen op sectorniveau, wordt vermoed de bijzondere preventiemaatregelen te hebben genomen en te hebben gehandeld in overeenstemming met � 1. Als de werkgever andere preventiemaatregelen neemt dan de maatregelen die zijn opgenomen in de Generieke Gids, moet hij kunnen aantonen dat deze andere maatregelen minstens een gelijkwaardig niveau van bescherming bieden.
� 6. De werkgever informeert de werknemers tijdig over de geldende preventiemaatregelen en verschaft hen de vereiste opleiding en instructies.
De werkgever informeert ook tijdig derden en de andere personen die aanwezig zijn op de arbeidsplaats over de geldende preventiemaatregelen.
� 7. Werkgever, werknemers en andere personen die zich op de arbeidsplaats bevinden, zijn ertoe gehouden de in de onderneming geldende preventiemaatregelen toe te passen.]1
----------
(1)<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
TITEL 3. - PREVENTIE VAN PSYCHOSOCIALE RISICO'S OP HET WERK
HOOFDSTUK I. - Risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-99fce003013385e573d49fcf (context)

```text
Art. I.3-1. In het kader van de risicoanalyse uitgevoerd overeenkomstig artikel I.2-6 identificeert de werkgever inzonderheid de situaties die aanleiding kunnen geven tot psychosociale risico's op het werk.
Hij houdt inzonderheid rekening met de situaties die aanleiding kunnen geven tot stress of burn-out veroorzaakt door het werk of tot schade aan de gezondheid die voortvloeit uit conflicten verbonden aan het werk of uit geweld, pesterijen of ongewenst seksueel gedrag op het werk.
Hij bepaalt en evalueert de psychosociale risico's op het werk rekening houdend met de gevaren verbonden aan de elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk.
De risicoanalyse van de psychosociale risico's wordt uitgevoerd door de werkgever met medewerking van de werknemers. De werkgever betrekt er de preventieadviseur psychosociale aspecten bij wanneer hij deel uitmaakt van de interne dienst. Bij ontstentenis, betrekt hij er de preventieadviseur psychosociale aspecten van de externe dienst bij wanneer de complexiteit van de analyse het vereist.
```

## lk-d98c21bf-4dad-4f4e-a0df-5a19e9e68f49

- inputSha256: `f9ab2424351a776468b84516c3fe38f484e0bc1076ce186f9dcf064462305a93`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d98c21bf-4dad-4f4e-a0df-5a19e9e68f49",
 "kind": "prohibition",
 "title": "Lifting persons is allowed only with equipment designed for it (other equipment only exceptionally with adequate safety measures); workers must not stay under suspended loads unless needed, loads must not pass over unprotected workplaces where workers usually are, mobile lifting equipment must stay stable on the ground, and accessories are chosen for load, attachment and weather and marked when kept assembled (Code arts. IV.4-6 to IV.4-9)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-544f13940d6ad4faf09f3aee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het hijsen of heffen van werknemers is uitsluitend toegestaan met behulp van speciaal daarvoor bestemde arbeidsmiddelen."
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-544f13940d6ad4faf09f3aee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij wijze van uitzondering mogen niet daarvoor bestemde arbeidsmiddelen worden gebruikt voor het hijsen of heffen van werknemers, mits passende maatregelen zijn genomen om de veiligheid te waarborgen"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3ea990d5614e5d8d2b625b7f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er moeten maatregelen worden getroffen opdat werknemers zich niet ophouden onder hangende lasten, tenzij zulks is vereist voor het goede verloop van de werkzaamheden."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3ea990d5614e5d8d2b625b7f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is niet toegestaan hangende lasten te verplaatsen boven niet beschermde werkplekken waar zich gewoonlijk werknemers bevinden."
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3ea990d5614e5d8d2b625b7f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien het goede verloop van de werkzaamheden anders niet kan worden gewaarborgd, moeten passende procedures worden vastgesteld en toegepast."
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ac318a8e7fdc091d7a1eb94",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten zodanig worden gebruikt dat de stabiliteit van het arbeidsmiddel tijdens het gebruik onder alle voorzienbare omstandigheden, rekening houdend met de aard van de bodem, wordt gewaarborgd."
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-623d0f17a6e1b823f9d7a048",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De hijs- en hefhulpstukken moeten worden gekozen op grond van de te hanteren lasten, de aanvatpunten, de haakvoorziening en de weersomstandigheden"
  },
  {
   "id": "e8",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-623d0f17a6e1b823f9d7a048",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De tot een geheel samengevoegde hijs- en hefhulpstukken moeten duidelijk worden gemarkeerd"
  },
  {
   "id": "e9",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-4050d668394067574cf5365e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever treft de nodige maatregelen opdat de arbeidsmiddelen voor het hijsen of heffen van lasten worden gebruikt in overeenstemming met de bepalingen van de hoofdstukken II tot V van deze titel."
  }
 ],
 "actor": {
  "text": "Employer whose workers use lifting equipment.",
  "evidenceIds": [
   "e1",
   "e9"
  ]
 },
 "action": {
  "text": "Uses only equipment designed for that purpose to lift persons, and prevents workers from staying under suspended loads and loads from passing over unprotected workplaces where workers usually are.",
  "evidenceIds": [
   "e1",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Demountable or mobile lifting equipment is used so that its stability is ensured in all foreseeable conditions, taking account of the ground.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "Lifting accessories are chosen for the loads, gripping points, attachment and weather, and assembled accessories left assembled are clearly marked.",
   "evidenceIds": [
    "e7",
    "e8"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Exceptionally, equipment not designed to lift persons may be used if adequate safety measures are taken under chapters IV and V of title 4.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Where the work cannot otherwise proceed properly, appropriate procedures are set and applied for loads over workplaces; workers may stay under loads only where needed for the work.",
   "evidenceIds": [
    "e3",
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-698d9fb5b33b88363934cf95dffaebc4 (wellbeing-at-work-code-2017). Context passage outside the package: p-4050d668394067574cf5365e (Art. IV.4-5). Passages: p-544f13940d6ad4faf09f3aee (Art. IV.4-7), p-3ea990d5614e5d8d2b625b7f (Art. IV.4-8), p-0ac318a8e7fdc091d7a1eb94 (Art. IV.4-6), p-623d0f17a6e1b823f9d7a048 (Art. IV.4-9).",
  "Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.",
  "Chapters IV and V of book IV title 4 (exceptional lifting of persons) were not read. Relevance to Flie: informative; a toolbox-talk or site-instruction document could cite these rules, which stay the company's responsibility.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-0ac318a8e7fdc091d7a1eb94 (context)

```text
Art. IV.4-6. Demonteerbare of mobiele arbeidsmiddelen die dienen voor het hijsen of heffen van lasten moeten zodanig worden gebruikt dat de stabiliteit van het arbeidsmiddel tijdens het gebruik onder alle voorzienbare omstandigheden, rekening houdend met de aard van de bodem, wordt gewaarborgd.
```

### wellbeing-at-work-code-2017 p-544f13940d6ad4faf09f3aee (cited)

```text
Art. IV.4-7. Het hijsen of heffen van werknemers is uitsluitend toegestaan met behulp van speciaal daarvoor bestemde arbeidsmiddelen.
Bij wijze van uitzondering mogen niet daarvoor bestemde arbeidsmiddelen worden gebruikt voor het hijsen of heffen van werknemers, mits passende maatregelen zijn genomen om de veiligheid te waarborgen, overeenkomstig de bepalingen van de hoofdstukken IV en V van deze titel.
```

### wellbeing-at-work-code-2017 p-3ea990d5614e5d8d2b625b7f (context)

```text
Art. IV.4-8. Er moeten maatregelen worden getroffen opdat werknemers zich niet ophouden onder hangende lasten, tenzij zulks is vereist voor het goede verloop van de werkzaamheden.
Het is niet toegestaan hangende lasten te verplaatsen boven niet beschermde werkplekken waar zich gewoonlijk werknemers bevinden. Indien het goede verloop van de werkzaamheden anders niet kan worden gewaarborgd, moeten passende procedures worden vastgesteld en toegepast.
```

### wellbeing-at-work-code-2017 p-623d0f17a6e1b823f9d7a048 (context)

```text
Art. IV.4-9. De hijs- en hefhulpstukken moeten worden gekozen op grond van de te hanteren lasten, de aanvatpunten, de haakvoorziening en de weersomstandigheden, daarbij rekening houdend met de wijze van aanslaan van de last en het gebruikte soort hijs- of hefmiddel.
De tot een geheel samengevoegde hijs- en hefhulpstukken moeten duidelijk worden gemarkeerd om de gebruiker in staat te stellen de kenmerken daarvan te kennen, wanneer zij na gebruik niet worden losgemaakt.
```

### wellbeing-at-work-code-2017 p-4050d668394067574cf5365e (context)

```text
Art. IV.4-5. De werkgever treft de nodige maatregelen opdat de arbeidsmiddelen voor het hijsen of heffen van lasten worden gebruikt in overeenstemming met de bepalingen van de hoofdstukken II tot V van deze titel.
```

### wellbeing-at-work-code-2017 p-5b69fc134c4838ca38c295ee (context)

```text
Art. IV.4-10. De hijs- en hefhulpstukken moeten zodanig worden opgeslagen dat zij niet kunnen worden beschadigd of aangetast.
HOOFDSTUK III. - Specifieke bepalingen betreffende het gebruik van arbeidsmiddelen voor het hijsen of heffen van niet-geleide lasten
```

### wellbeing-at-work-code-2017 p-aad9c0bd7ff91b616aba2927 (context)

```text
Art. IV.4-4. Arbeidsmiddelen voor het hijsen, heffen of verplaatsen van werknemers, moeten zodanig worden uitgerust dat :
a) met behulp van passende voorzieningen wordt voorkomen dat de kooi, indien aanwezig, naar beneden valt;
b) wordt voorkomen dat de gebruiker uit de eventuele kooi valt;
c) wordt voorkomen dat de gebruiker wordt verpletterd, beklemd geraakt of wordt aangestoten, met name als gevolg van een onopzettelijk contact met een voorwerp;
d) de veiligheid van de bij een ongeval in de kooi opgesloten werknemers wordt gegarandeerd en hun bevrijding mogelijk wordt gemaakt.
Wanneer de in het eerste lid, onder a) vermelde risico's om redenen in verband met de terreinomstandigheden en het hoogteverschil niet met behulp van een veiligheidsvoorziening kunnen worden vermeden, moet een kabel met een verhoogde veiligheidsco�ffici�nt worden ge�nstalleerd en moet de goede staat daarvan elke werkdag worden gecontroleerd.
HOOFDSTUK II. - Algemene bepalingen betreffende het gebruik van arbeidsmiddelen voor het hijsen of heffen van lasten
```

## lk-d9b41498-aa06-4f37-8ef4-eab575e7c804

- inputSha256: `cb3ed177ee3802dad4af5a237dc81eec0174234fb54f13273dee31d536ca1547`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d9b41498-aa06-4f37-8ef4-eab575e7c804",
 "kind": "obligation",
 "title": "Codex on well-being at work arts. VI.3-42 and VI.3-43 (chapter IX: repair or maintenance work where the asbestos limit value is expected to be possibly exceeded despite preventive technical measures, art. VI.3-41): before works on installations, machines, boilers and the like, the employer examines, where technically possible, whether asbestos must first be treated, giving priority to removal over repair or encapsulation (removal follows chapter X); before the work it draws up a work plan with removal before repair or maintenance unless riskier, nature, sequence and duration, a layout with collective measures, methods, PPE, decontamination and protection equipment and the end-of-works clearance procedure; inspectors get a copy on request before the start, the plan stays on site for workers, Committee and inspectors, is followed strictly and any deviation is justified in an addendum",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3d318244f777fa2aef748ae0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3d318244f777fa2aef748ae0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3d318244f777fa2aef748ae0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe."
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "stelt de werkgever een werkplan op."
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het asbest of het asbesthoudend materiaal verwijderen voordat herstel- of onderhoudswerkzaamheden worden uitgevoerd, behalve wanneer deze verwijderingswerken voor de werknemers een groter risico zouden inhouden"
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de opgave van de aard, de opeenvolging en de waarschijnlijke duur van de werkzaamheden;"
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn."
  },
  {
   "id": "e8",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit werkplan bevindt zich op de plaats waar de werkzaamheden worden uitgevoerd en kan door de werknemers, het Comit"
  },
  {
   "id": "e9",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit werkplan wordt nauwgezet gevolgd."
  },
  {
   "id": "e10",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan."
  },
  {
   "id": "e11",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De met het toezicht belaste ambtenaren ontvangen op hun verzoek en v"
  },
  {
   "id": "e12",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3d318244f777fa2aef748ae0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bij werken aan installaties, machines, ketels, enz."
  },
  {
   "id": "e13",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de opgave door middel van een schema van de plaats waar de werkzaamheden worden verricht en van de collectieve preventiemaatregelen bedoeld in artikel VI.3-44;"
  },
  {
   "id": "e14",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de opgave van de methodes die worden gebruikt wanneer met asbest of asbesthoudend materiaal wordt gewerkt;"
  },
  {
   "id": "e15",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het verstrekken van de PBM bedoeld in artikel VI.3-47;"
  },
  {
   "id": "e16",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-8dd9b31d16f11672b1396068",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de opgave van de kenmerken van de apparatuur die gebruikt wordt voor :"
  },
  {
   "id": "e17",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-3d318244f777fa2aef748ae0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor zover dit technisch mogelijk is"
  },
  {
   "id": "e18",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-313c70db84f1b5c0babc80f6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks"
  },
  {
   "id": "e19",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-313c70db84f1b5c0babc80f6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe."
  }
 ],
 "actor": {
  "text": "The employer carrying out work such as repair or maintenance on installations, machines, boilers or similar containing asbestos, where the limit value is expected to be possibly exceeded despite all possible preventive technical measures (art. VI.3-41).",
  "evidenceIds": [
   "e12",
   "e18",
   "e19"
  ]
 },
 "action": {
  "text": "Examine, as far as technically possible, whether asbestos must first be treated, prioritising removal; draw up a work plan before the work covering removal first unless riskier, nature, sequence and duration, a layout of the workplace with the collective measures, the methods, the PPE, the equipment for protection and decontamination and the end-of-works clearance procedure; keep it on site, follow it strictly and justify deviations in an addendum.",
  "evidenceIds": [
   "e1",
   "e2",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e13",
   "e14",
   "e15",
   "e16",
   "e17"
  ]
 },
 "conditions": [
  {
   "text": "Arts. VI.3-42 and VI.3-43 stand in chapter IX of title 3, whose measures the employer sets and applies for certain work such as repair and maintenance where the limit value is expected to be possibly exceeded despite all possible preventive technical measures (art. VI.3-41).",
   "evidenceIds": [
    "e18",
    "e19"
   ]
  },
  {
   "text": "If asbestos must be removed, chapter X (demolition and removal) applies.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Inspectors receive a copy on request before the works start.",
   "evidenceIds": [
    "e11"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-3d318244f777fa2aef748ae0, p-8dd9b31d16f11672b1396068.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Priority to removal inserted by the royal decree of 19 December 2025; the addendum rule by the royal decree of 12 February 2023.",
  "Art. VI.3-41 (opening article of chapter IX, read for the scope) also requires the chapter's measures to be submitted to the Committee for advice before the works start; that duty is not part of this proposition.",
  "For Flie: attaching the asbestos work plan to the work order and making it visible on site in the app is a plausible optional feature.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-313c70db84f1b5c0babc80f6 (context)

```text
Art. VI.3-41.Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks [1 het treffen van alle mogelijke]1 preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe.
Deze maatregelen worden v��r de aanvang van de werken voorgelegd voor advies aan het Comit�.
----------
(1)<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-3d318244f777fa2aef748ae0 (cited)

```text
Art. VI.3-42.V��r het uitvoeren van de eigenlijke werkzaamheden en voor zover dit technisch mogelijk is, bij werken aan installaties, machines, ketels, enz., onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden [1 behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling]1.
Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe.
----------
(1)<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8dd9b31d16f11672b1396068 (context)

```text
Art. VI.3-43.V��r de aanvang van de werkzaamheden stelt de werkgever een werkplan op.
Dit werkplan vermeldt de maatregelen die worden genomen en de informatie die wordt verstrekt om [2 het welzijn]2 van de werknemers te waarborgen, inzonderheid :
a) het asbest of het asbesthoudend materiaal verwijderen voordat herstel- of onderhoudswerkzaamheden worden uitgevoerd, behalve wanneer deze verwijderingswerken voor de werknemers een groter risico zouden inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de opgave van de aard, de opeenvolging en de waarschijnlijke duur van de werkzaamheden;
c) de opgave door middel van een schema van de plaats waar de werkzaamheden worden verricht en van de collectieve preventiemaatregelen bedoeld in artikel VI.3-44;
d) de opgave van de methodes die worden gebruikt wanneer met asbest of asbesthoudend materiaal wordt gewerkt;
e) het verstrekken van de PBM bedoeld in artikel VI.3-47;
f) de opgave van de kenmerken van de apparatuur die gebruikt wordt voor :
1� de bescherming en ontsmetting van de met de werkzaamheden belaste werknemers;
2� de bescherming van de andere personen die zich op of nabij de arbeidsplaats bevinden;
g) de opgave van de procedure die zal worden gevolgd wanneer de herstelwerkzaamheden of onderhoudswerkzaamheden be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn.
De met het toezicht belaste ambtenaren ontvangen op hun verzoek en v��r aanvang van de werkzaamheden een kopie van het werkplan.
Dit werkplan bevindt zich op de plaats waar de werkzaamheden worden uitgevoerd en kan door de werknemers, het Comit� en de met het toezicht belaste ambtenaren worden ingezien.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 9, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-9c4ca5166393446c3050cd98 (context)

```text
Art. VI.3-44. De werkgever neemt collectieve preventiemaatregelen zoals de isolering, ventilatie, afzuiging, bevochtiging, onderhoud van de lokalen, keuze van de technieken, apparatuur en gereedschap, en het ter beschikking stellen van sanitaire installaties.
```

### wellbeing-at-work-code-2017 p-8cb19f28e8b0de08efebca09 (context)

```text
Art. VI.3-40.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK IX. - Specifieke technische preventiemaatregelen bij herstel- of onderhoudswerkzaamheden waarbij verwacht wordt dat ondanks preventieve technische maatregelen de grenswaarde kan overschreden worden
```

## lk-de868649-83c3-4e2d-a304-72bbb714022f

- inputSha256: `3ebb872b6b2cccf787a3752abf89b83b00bfd8e0d031c0e3726d57961d197057`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-de868649-83c3-4e2d-a304-72bbb714022f",
 "kind": "obligation",
 "title": "An asbestos remover's technical referential must include a written notification procedure; the notification to the administration and to the client employer contains at least the site location and zones, the asbestos types and quantities, the works and processes, a list of persons likely to work there with their individual training certificates and last health-assessment date, the start date and duration, the exposure-limiting measures and equipment, the laboratory and the identity and contact details of the site manager, company managers and client (Codex annex VI.4-2, point 1.6.1)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een document dat de procedure voor melding aan de bevoegde administratie en aan de werkgever die opdrachtgever van de werken is, beschrijft. De melding omvat ten minste de volgende inlichtingen:"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de ligging van de bouwplaats, de plaats waar de werkzaamheden worden verricht en, indien relevant, de specifieke zones waar de werkzaamheden plaatsvinden;"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het aantal betrokken personen: een lijst van de personen die waarschijnlijk op de plaats in kwestie zullen werken, hun individuele opleidingsgetuigschriften en in voorkomend geval, de datum van hun laatste gezondheidsbeoordeling"
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de begindatum van de werken, alsmede de duur ervan;"
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de identificatie van het laboratorium bedoeld in artikel VI.3-18;"
  },
  {
   "id": "e6",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de identiteit en contactgegevens van de werfleider, de bedrijfsverantwoordelijken en de opdrachtgever van de werken. S"
  },
  {
   "id": "e7",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-a2a55746f9a8cda20111157c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Technisch referentieel bedoeld in artikel VI.4-4,"
  },
  {
   "id": "e8",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze validaties moeten uiterlijk 2 jaar na de melding gebeuren."
  },
  {
   "id": "e9",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de gebruikte of gehanteerde soorten en hoeveelheden asbest en de beschrijving van het asbest waaraan de werknemers kunnen worden blootgesteld;"
  },
  {
   "id": "e10",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de verrichte werkzaamheden en toegepaste proc"
  },
  {
   "id": "e11",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-1c67d6e7c728f1ce7b3ae9ce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de maatregelen die zijn genomen om de blootstelling van de werknemers aan asbest te beperken, met inbegrip van een overzicht van de gebruikte uitrusting;"
  }
 ],
 "actor": {
  "text": "Undertaking that demolishes or removes asbestos (technical referential of art. VI.4-4, 3°).",
  "evidenceIds": [
   "e7"
  ]
 },
 "action": {
  "text": "Keep a written document describing the notification procedure to the competent administration and the client employer; each notification contains at least the listed data, including the list of persons likely to work on the site with their training certificates and, where applicable, the date of their last health assessment.",
  "evidenceIds": [
   "e1",
   "e2",
   "e9",
   "e10",
   "e3",
   "e4",
   "e11",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "For simple handling, the general work methods must be validated with representative exposure measurements at the latest 2 years after the notification (point 2.1.3).",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passages cited: p-a2a55746f9a8cda20111157c, p-1c67d6e7c728f1ce7b3ae9ce.",
  "Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.",
  "Training hours, refresher and the site register in the same annex are already covered by lk-cc437424-1686-4550-a92c-70dab1f9bca0 and lk-94216ba2-5791-4da8-b439-1ebd8c451085 (royal decree of 19 December 2025); the notification itself by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4. \"S\" marks documents kept at the head office. For Flie: a site crew list with training proof dates is the kind of data this notification needs; Flie must not file it.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-5bb591b9e4c5200eb9e12aed (context)

```text
1.3.1 Formulieren op naam voor de voorafgaande gezondheidsbeoordeling. S
1.3.2 Formulieren op naam voor de periodieke gezondheidsbeoordeling (jaarlijks). S
1.3.3 Register van de blootgestelde werknemers. - Namen van de werknemers.
- Aard en duur van de activiteit. - Blootstellingsniveaus. S
1.4. Werkwijze voor het opstellen van de risicoanalyse
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.4.1 Een document dat de methode en de middelen beschrijft die gebruikt worden voor de analyse van de risico's voor de gezondheid en de veiligheid bij de uitvoering van alle fasen van een werf (specifieke situatie) rekening houdend met de organisatie, de plaatsen, de materialen, de processen, enz... De methode houdt noodzakelijkerwijze de volgende stappen in:
- de identificatie van de gevaren voor de gezondheid en de veiligheid;
- de bepaling en de evaluatie van de risico's;
- de bepaling van de te nemen preventiemaatregelen. S
1.5. Werkwijze voor het opstellen van het werkplan
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.5.1 Een document dat de verschillende stappen bij de realisatie van het werkplan en de verantwoordelijkheden en competenties van de betrokkenen beschrijft. Het opstellen van het werkplan omvat ten minste de volgende stappen:
- het voorafgaand bezoek aan de plaatsen waar de werken zullen plaatsvinden;
- de identificatie en lokalisatie van de ABM(3);
- de risicobeoordeling;
- de keuze van de werkmethodes;
- het opstellen van het eigenlijke werkplan (zie 2.2.11 of 2.3.26) en de instructies voor de werknemers, aangepast aan de specifieke omstandigheden van de werf. S
1.6. Werkwijze voor de melding van asbestwerkzaamheden
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
```

### wellbeing-at-work-code-2017 p-1c67d6e7c728f1ce7b3ae9ce (cited)

```text
1.6.1 Een document dat de procedure voor melding aan de bevoegde administratie en aan de werkgever die opdrachtgever van de werken is, beschrijft. De melding omvat ten minste de volgende inlichtingen:
- de ligging van de bouwplaats, de plaats waar de werkzaamheden worden verricht en, indien relevant, de specifieke zones waar de werkzaamheden plaatsvinden;
- de gebruikte of gehanteerde soorten en hoeveelheden asbest en de beschrijving van het asbest waaraan de werknemers kunnen worden blootgesteld;
- de verrichte werkzaamheden en toegepaste proc�d�s, onder meer voor de bescherming en ontsmetting van werknemers, voor afvalverwijdering en, indien relevant, voor luchtverversing bij werkzaamheden in gesloten ruimten;
- het aantal betrokken personen: een lijst van de personen die waarschijnlijk op de plaats in kwestie zullen werken, hun individuele opleidingsgetuigschriften en in voorkomend geval, de datum van hun laatste gezondheidsbeoordeling overeenkomstig hoofdstuk VII, afdeling 3 van deze titel;
- de begindatum van de werken, alsmede de duur ervan;
- de maatregelen die zijn genomen om de blootstelling van de werknemers aan asbest te beperken, met inbegrip van een overzicht van de gebruikte uitrusting;
- de identificatie van het laboratorium bedoeld in artikel VI.3-18;
- de identiteit en contactgegevens van de werfleider, de bedrijfsverantwoordelijken en de opdrachtgever van de werken. S
2. Technische vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
2.1. Eenvoudige handelingen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
2.1.1 Eigenschappen van de uitrusting Technische fiches met de relevante eigenschappen (b.v. van fixatiemiddelen) of gebruiksaanwijzingen. S
2.1.2 Beschrijving van de voorbereiding en opbouw van de werf Verifi�ren van de toepasbaarheid van de methode, maatregelen in het geval van aanpassing van de werkvoorwaarden, afbakening en signalisatie. S
2.1.3 Werkmethode (algemeen) Beschrijving van de algemene werkmethode(n) en validatie(s) van deze werkmethode(n) met blootstellingsgegevens verkregen door representatieve metingen, uitgevoerd volgens bepalingen van de titels 1 en 3 van dit boek. Deze validaties moeten uiterlijk 2 jaar na de melding gebeuren. S
2.1.4 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.1.4.1 Ademhalingstoestellen Beschrijving van de ademhalingstoestellen en procedures voor het gebruik (waaronder fit tests en fit checks), het onderhoud en de periodieke controle met visum van de preventieadviseur-arbeidsarts, controles. S
Beoordelingsrapport van de ademhalingstoestellen, met het advies van de preventieadviseur-arbeidsarts. S
2.1.5 Metingen Beschrijving van de soort en frequenties van de metingen, controles. S
```

### wellbeing-at-work-code-2017 p-2b7126437dc6e0a17eee30d3 (context)

```text
2.1.6 Afval Beschrijving van de werkwijzen voor de verpakking, de tijdelijke opslag en de verwijdering van het afval. S
2.1.7 Maatregelen bij overschrijding van de grenswaarde Beschrijving van de correctieve maatregelen. S
2.1.8 Algemene procedure voor de ontsmetting van het materiaal en de uitrusting Ontsmetting en verpakking van het materiaal en de uitrusting in de zone.
Ontsmetting van het materiaal en de uitrusting bij onderhoud en reparatie in het bedrijf. S
2.1.9 Controle op de afwezigheid van het asbestrisico bij het be�indigen van de activiteiten Verantwoordelijkheden, werkwijzen, beschrijving van de te verrichten controles en rapportering. S
2.1.10 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 omschreven methode. De analyse omvat alle fasen van de werf, inclusief de voorbereiding. C
2.1.11 Werkplan (specifiek) Het telkens aan de specifieke omstandigheden van de werf in kwestie aangepaste werkplan omvat:
- de aard, opeenvolging, duur van de activiteiten;
- een schema van de lokalisatie van de ABM(3);
- de werkmethodes en instructies voor de werknemers, aangepast aan het specifiek karakter van de werf en betrekking hebbende op alle fasen van de uitvoering van het werk;
- de PBM (*);
- de eigenschappen van de uitrusting (voor ontsmetting, bescherming);
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is. (*)(*) Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopie�n daarvan op de werf ter beschikking zijn. Elke wijziging aan de procedures moet worden gemotiveerd en omschreven.
2.2. Couveusezak (4)
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
2.2.1 Eigenschappen van de uitrusting Technische fiches met de relevante eigenschappen, met name voor de couveusezakken en de stofzuigers. S
2.2.2 Beschrijving van de voorbereiding en opbouw van de werf Verifi�ren van de toepasbaarheid van de methode, maatregelen in het geval van aanpassing van de werkvoorwaarden, afbakening en signalisatie. S
2.2.3 Werkmethode (algemeen) Beschrijving van de algemene werkmethode. S
2.2.4 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.2.4.1 Ademhalingstoestellen Beschrijving van de ademhalingstoestellen en procedures voor het gebruik (waaronder fit tests en fit checks), het onderhoud en de periodieke controle met visum van de preventieadviseur-arbeidsarts, controles. S
```

### wellbeing-at-work-code-2017 p-9d985b08439fc581460de921 (context)

```text
Art. NVI.4-1. Bijlage
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-06-2017, p. 61546)
```

### wellbeing-at-work-code-2017 p-a2a55746f9a8cda20111157c (cited)

```text
Art. NVI.4-2.[1 BIJLAGE VI.4-2
Technisch referentieel bedoeld in artikel VI.4-4, 3�
1. Algemene vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
1.1. Normen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.1 De van toepassing zijnde normen. In een toegankelijke vorm. S
1.2. Informatie en opleiding voor werknemers die sloop- en verwijderingswerken uitvoeren
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.2.1 Opleidingsprogramma. De lijst van werknemers en functies die een specifieke bekwaamheid vereisen (asbestverwijderaar, werfleider, ...).
Een basisopleiding (32u voor de techniek van de couveusezak en de hermetische zone, 8u voor de techniek van de eenvoudige handelingen).
Een jaarlijkse bijscholing (8u).
Een theoretisch gedeelte.
Een praktisch gedeelte.
Een inhoud van de opleidingen die ten minste betrekking heeft op:
- de eigenschappen van asbest en de effecten van asbest op de gezondheid, met inbegrip van het synergetische effect van roken;
- de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
- de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
- de vereisten en voorschriften inzake het gezondheidstoezicht;
- de veilige werkmethoden en meettechnieken;
```

### wellbeing-at-work-code-2017 p-fbdb98407469154f1598eb6d (context)

```text
- het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de noodprocedures, met inbegrip van eerste hulp op de bouwplaats en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de ontsmettingsprocedures en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de reglementering inzake sloop en verwijdering van asbest of asbesthoudende materialen;
- de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor de veiligheid en gezondheid;
- het gebruik van technologische apparatuur en machines om het vrijkomen en de verspreiding van asbestvezels tijdens de arbeidsprocessen te beperken;
- de specifieke regels en technieken voor de behandeling en de verwijdering van asbestafval.
De co�rdinaten van de externe organisator.
Buitenlandse opleidingen waarvan de inhoud equivalent is zijn toegelaten voor zover er een bijkomende opleiding over de Belgische reglementering wordt gegeven. Deze bijkomende opleiding wordt gegeven onder de vorm van een bijscholing. S
1.2.2 Een opleidingshandboek. Overeenkomstig het gevolgde programma. S
1.2.3 De individuele nota's. Inlichtingen en instructies bedoeld in artikel VI.2-12. S
1.2.4 De opleidingsgetuigschriften van de basisopleiding van elke verwijderaar en werfleider. Naam, voornaam
Data van de opleiding
Aard van de opleiding basis bijscholing
Inhoud van de opleiding theorie praktijk verwijderaar/werfleider
Duur van de opleiding
Evaluatie van de opleiding S
1.2.5 Het bewijs van deelname van de jaarlijkse bijscholing van elke verwijderaar en werfleider. Naam, hoedanigheid, handtekening van de opleidingsverantwoordelijke S
1.3. Gezondheidstoezicht
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
```


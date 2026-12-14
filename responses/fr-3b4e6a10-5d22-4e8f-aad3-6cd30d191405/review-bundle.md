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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 870729248b88fb40ea8223980031d27576fe5d52"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.8,
  "detail": "run by the remote factory executor at 870729248b88fb40ea8223980031d27576fe5d52"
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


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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 79f0a5b6d0b54aa9662aa4672eb24f03dfd4100f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at 79f0a5b6d0b54aa9662aa4672eb24f03dfd4100f"
 }
]
```

## lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc

- inputSha256: `b63057aa9ff926d09cbc6e25d6ab6086b3db18bc4bc7983f77f9ad197ffc4009`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc",
 "kind": "definition",
 "title": "Benefit base for temporary unemployment is the average daily wage for the current work cycle",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-bd2499c88bd94b78f54ae8fa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus."
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-bd2499c88bd94b78f54ae8fa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :"
  },
  {
   "id": "e3",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-bd2499c88bd94b78f54ae8fa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;"
  },
  {
   "id": "e4",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-bd2499c88bd94b78f54ae8fa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een deeltijdse werknemer betreft die overeenkomstig artikel 104"
  },
  {
   "id": "e5",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-bd2499c88bd94b78f54ae8fa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "deeltijdse werknemer met behoud van rechten betreft."
  }
 ],
 "actor": {
  "text": "RVA/ONEM and payment institutions calculating benefits for a temporarily unemployed worker.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The wage base is the average daily wage the worker would be entitled to for the current work cycle.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The article 65 wage (full-unemployment base) applies instead for a worker who resumed work after 30 June 2000 aged at least 45, unless the current-cycle wage is higher.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "The article 65 wage also applies for a part-time worker receiving an income guarantee allowance under article 104 of the royal decree and for a part-time worker with maintained rights.",
   "evidenceIds": [
    "e2",
    "e4",
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Age threshold of 45 at resumption after 30 June 2000.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "Benefit calculation is performed by RVA/ONEM and payment institutions; Flie must not compute or display official benefit amounts. Ceilings, percentages and indexation are in other provisions not verified here.",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."
 ]
}
```

### unemployment-ministerial-decree-1991 p-71afdcd8107556b947b27397 (context)

```text
Art. 65. � 1. Voor de volledig werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt het (gemiddeld dagloon, waarop hij normaal recht had op het einde van de recentste ononderbroken periode van tenminste vier weken tijdens dewelke hij in dienst was bij dezelfde werkgever). <MB 2003-01-10/34, art. 5, 061; Inwerkingtreding : 01-01-2003>
(Tweede en derde lid opgeheven). <MB 2008-01-15/31, art. 1, 085; Inwerkingtreding : 01-02-2008>
� 2. (Bij gebrek aan loon in de zin van � 1, of ingeval het loon lager is dan het referteloon bedoeld in artikel 5, wordt de werkloosheidsuitkering berekend op basis van dat referteloon.) <MB 1995-11-30/32, art. 8, 028; Inwerkingtreding : 01-01-1996>
Voor de werknemer die, op het tijdstip waarop hij volledig werkloos wordt gesteld, onderbrekingsuitkeringen geniet ten gevolge van de onderbreking van zijn beroepsloopbaan of de vermindering van de arbeidsprestaties, wordt voor de toepassing van � 1 rekening gehouden met het loon dat hij zou verdiend hebben, indien hij zijn beroepsloopbaan niet onderbroken had of zijn arbeidsprestaties niet verminderd had.
```

### unemployment-ministerial-decree-1991 p-bd2499c88bd94b78f54ae8fa (cited)

```text
Art. 66.Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus. <MB 2003-01-10/34, art. 6, 061; Inwerkingtreding : 01-01-2003>
[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1
1� (werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;) <MB 2000-07-09/33, art. 1, 050; Inwerkingtreding : 01-07-2000>
2� [1 een deeltijdse werknemer betreft die overeenkomstig artikel 104, � 1bis, van het koninklijk besluit een inkomensgarantie-uitkering geniet;]1
(3� deeltijdse werknemer met behoud van rechten betreft.) <MB 1993-05-27/30, art. 6, 013; Inwerkingtreding : 01-06-1993>
----------
(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>
```

### unemployment-ministerial-decree-1991 p-873a4c4b5be6bfdd6850d57d (context)

```text
Art. 67. � 1. Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon.
Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6.
Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk,) en vermenigvuldigd met Q/6. <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S.
Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel.
� 2. In afwijking van � 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6.
Het gemiddeld uurloon wordt bekomen door het loon dat de werknemer ontvangen heeft voor de arbeidscyclus (, met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) te delen door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk). <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
```

## lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b

- inputSha256: `ad1db7ef81132c59feb9a82bb2943b11cb00bb47ea0afbc9fb4c0f0da0347b4e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b",
 "kind": "obligation",
 "title": "Codex on well-being at work arts. VII.1-59 and VII.1-60: before vaccinating or testing, the vaccinating doctor asks whether the worker was recently vaccinated (asking for a medical statement of type and date) and checks contra-indications, and schedules vaccinations according to each vaccine's timetable so immunisation is valid",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-46ea56786f99c24dd80e85a9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-46ea56786f99c24dd80e85a9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zich ervan vergewissen of er geen contra-indicaties zijn."
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-cf5ef35f1200c6b1839999de",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema"
  }
 ],
 "actor": {
  "text": "The vaccinating doctor.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ask about recent vaccinations, check contra-indications and follow each vaccine's timetable.",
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
  "Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-46ea56786f99c24dd80e85a9, p-cf5ef35f1200c6b1839999de.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Medical matter; no Flie feature.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-69e9b2cb1999c7f1260ef6d6 (context)

```text
Art. VII.1-58. De keuzemogelijkheid bedoeld in artikel VII.1-57 is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten.
Wanneer de werknemers van deze mogelijkheid gebruik maken, moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed.
```

### wellbeing-at-work-code-2017 p-46ea56786f99c24dd80e85a9 (cited)

```text
Art. VII.1-59. Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:
1� de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;
2� zich ervan vergewissen of er geen contra-indicaties zijn.
```

### wellbeing-at-work-code-2017 p-cf5ef35f1200c6b1839999de (context)

```text
Art. VII.1-60. Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is.
```

### wellbeing-at-work-code-2017 p-078125df03800fbb177ac49e (context)

```text
Art. VII.1-61. Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen.
De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken.
Art. VII.[2 Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.]2
Bij contra-indicatie geeft hij in het vak "Opmerkingen" van dat document, de reden van zijn beslissing. Hij vermeldt eveneens de datum waarop hij de betrokken werknemer zal weerzien.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 122, 029; Inwerkingtreding : 20-06-2024>
```

## lk-261193a7-00e0-47cc-a040-54a927cfaccc

- inputSha256: `d2bed541d1367c0e4423a71c4447046e1c2718e28ccbdc559d08986c01642531`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-261193a7-00e0-47cc-a040-54a927cfaccc",
 "kind": "obligation",
 "title": "Flemish chain liability (art. 12/4, version in force from the 2023 amendment): contractor liable for direct subcontractor's illegal employment unless written statement and due diligence",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-780d9ef1-f339-41fe-8732-1c158757b304"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-ac4635f9c9cf11d58d29efa7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in"
  },
  {
   "id": "e2",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-ac4635f9c9cf11d58d29efa7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen"
  },
  {
   "id": "e3",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-ac4635f9c9cf11d58d29efa7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid"
  },
  {
   "id": "e4",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-ac4635f9c9cf11d58d29efa7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;"
  },
  {
   "id": "e5",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-ac4635f9c9cf11d58d29efa7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte."
  },
  {
   "id": "e6",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-ac4635f9c9cf11d58d29efa7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt"
  },
  {
   "id": "e7",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-ac4635f9c9cf11d58d29efa7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."
  },
  {
   "id": "e8",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-8c702c801b37e52b62548619",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>"
  },
  {
   "id": "e9",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-8c702c801b37e52b62548619",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer"
  },
  {
   "id": "e10",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-8c702c801b37e52b62548619",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."
  },
  {
   "id": "e11",
   "sourceId": "foreign-workers-act-1999",
   "sourceSha256": "e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189",
   "passageId": "p-8c702c801b37e52b62548619",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in"
  },
  {
   "id": "e12",
   "sourceId": "flemish-foreign-workers-amendment-2024-04-26-gazette",
   "sourceSha256": "3bb2fe0dc4f9bfd9d3b8316abf53c3cd7da64d30931f04a3913ab2da09ee8dd7",
   "passageId": "p-dfcdc5f09b1e6b0f24f24440",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De volgende regelgevende teksten treden in werking op 1 januari 2025"
  },
  {
   "id": "e13",
   "sourceId": "flemish-foreign-workers-amendment-2024-12-20",
   "sourceSha256": "68a778f7b05522f9fdeae701f692aca1aac11aa1206be9686007642efc115f51",
   "passageId": "p-84d487f67eab8f1fb546a962",
   "versionId": "1521432",
   "versionStart": "2024-12-31",
   "versionEnd": "",
   "quote": "wordt het jaartal “2025” vervangen door het jaartal “2026”"
  },
  {
   "id": "e14",
   "sourceId": "flemish-foreign-workers-amendment-2024-12-20",
   "sourceSha256": "68a778f7b05522f9fdeae701f692aca1aac11aa1206be9686007642efc115f51",
   "passageId": "p-2c7a94324071413467302c5e",
   "versionId": "1521433",
   "versionStart": "2024-12-31",
   "versionEnd": "",
   "quote": "Dit besluit treedt in werking op 31 december 2024."
  }
 ],
 "actor": {
  "text": "Contractor (outside a chain) or intermediate contractor (in a chain) whose direct subcontractor commits an offence of arts. 12/1, §1 or 12/2 or of art. 22, 1° of the decree of 15 October 2021; main and intermediate contractors and the principal for indirect subcontractors or their contractor when they knew.",
  "evidenceIds": [
   "e1",
   "e9",
   "e11"
  ]
 },
 "action": {
  "text": "Is punished as if it committed the offence itself, unless it holds a written statement from its direct subcontractor that it does not and will not employ illegally staying third-country nationals and it exercised due diligence at appointment (having the subcontractor supply identification data and data on its foreign workers and self-employed, asking again for missing data and reporting a refusal immediately to the social inspectors).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Main and intermediate contractors are liable for an indirect subcontractor's offence, and the principal for its contractor's, only if they knew beforehand.",
   "evidenceIds": [
    "e9",
    "e10",
    "e11"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Even with statement and due diligence, it is punished if it knew beforehand that its direct subcontractor employed illegally staying third-country nationals; knowledge may be proven by any means.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "The 2023 wording (art. 6 of the decree of 27 October 2023) enters into force on 1 January 2026: art. 2 of the decree of 26 April 2024 first said 1 January 2025, and the decree of 20 December 2024 replaced that by 2026 before it took effect. Justel's footnote still gives 1 January 2025.",
   "evidenceIds": [
    "e8",
    "e12",
    "e13",
    "e14"
   ]
  }
 ],
 "quantities": [
  {
   "text": "6 months to 3 years and/or EUR 600 to 6,000, multiplied per foreign national concerned, capped at 100 times the maximum.",
   "evidenceIds": [
    "e1",
    "e7"
   ]
  }
 ],
 "limitations": [
  "Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/4 (current version shown before the 'toekomstig recht' version).",
  "Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.",
  "The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD (and some numeric entities) by the extractor; quotes keep them exactly. Check the original with its declared encoding. The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Justel prints a later 'TOEKOMSTIG RECHT' version adding the principal from 1 January 2026 (separate proposition). Which version applied on a given date depends on the conflicting start dates (open question Q-f3643870-6cd7-4451-992a-17dfcad015cf). Flie must never decide liability; it can only keep the statement and evidence the company records.",
  "Second-reader check 2026-12-08: no claim changed. This is not the wording to apply today. In the later version in the same copy (passage p-17de30dafa592b7fe1c5fd10, not quoted here) footnote (4) dates the addition of the principal and the risk-sector limit from 1 January 2026. So the wording recorded here applied on its own during 2025 at most (if Justel's 1 January 2025 is right) or never (if art. 6 started on 1 January 2026, as art. 2 of the archived government decree of 26 April 2024 says). docs/open-questions-details.md records the question as closed on 6 December 2026 with 1 January 2026; the Gazette text of 4 June 2024 is still not archived. \"As if it committed the offence itself\" in the action is a paraphrase: the article sets its own penalty.",
  "Update 8 December 2026: the Belgian Official Gazette of 4 June 2024 is now archived (excerpt `flemish-foreign-workers-amendment-2024-04-26-gazette`, PDF pages 33 to 36). As first published, art. 2 of the government decision of 26 April 2024 puts arts. 6 and 8, 2° of the decree of 27 October 2023 into force on 1 January 2025 (Dutch and French text), which matches Justel. The Vlaamse Codex shows art. 2 in a version starting 1 January 2026 that says 1 January 2026; no archived act explains that change. Open question Q-f3643870-6cd7-4451-992a-17dfcad015cf is reopened as a conflict between sources: the company's administrator sets the date it applies after consulting its own advisor; the default is the published text's 1 January 2025 (decision D-047877e9-2593-41f5-8123-bc55b8264a28). With the published date, the 2023 wording recorded here applied on its own during 2025.",
  "Update 8 December 2026, later the same day: the conflict is settled. The Flemish government decree of 20 December 2024 (Gazette 10 January 2025, `flemish-foreign-workers-amendment-2024-12-20`, Codex Vlaanderen), art. 1, replaces \"2025\" by \"2026\" in art. 2 of the decree of 26 April 2024, in force 31 December 2024 (art. 2), because the reporting application would not be ready on 1 January 2025. The 1 January 2025 in the Gazette of 4 June 2024 is the original wording that never took effect; Justel's 1 January 2025 is out of date. The date is 1 January 2026 and Q-f3643870-6cd7-4451-992a-17dfcad015cf is closed again. From 1 January 2026 the later version naming the principal applies, so this 2023 wording never applied on its own.",
  "No executable rule; empty collections do not imply absence of conditions, exceptions or timing."
 ]
}
```

### foreign-workers-act-1999 p-086ec861b24246a8bd8064a6 (context)

```text
2&#1040; de identiteit en het adres van de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in 1&#1040; heeft tewerkgesteld;
3&#1040; de plaats waar de illegaal verblijvende onderdanen van derde landen de prestaties bedoeld in 1&#1040; hebben geleverd;
4&#1040; de identiteit en het adres van de bestemmeling van de kennisgeving.
Een afschrift van deze kennisgeving wordt door de sociaal inspecteurs overgezonden aan de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in het derde lid, 1&#1040;, heeft tewerkgesteld.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 102, 015; Inwerkingtreding : 01-07-2023>
Art. 12/3_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als ze [3 ...]3 :
1� een buitenlandse onderdaan Belgi� hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van een buitenlandse onderdaan voor wie de werkgever na zijn aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook hebben [3 gevraagd]3 of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
4� [5 zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of met de controle en het toezicht op deze wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de autoriteiten, vermeld in punt b)]5.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 30, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 10, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (cited)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (context, excerpt; full text: grep docs/legal-knowledge/generated/sources/foreign-workers-act-1999.md)

```text
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden de volgende personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen :
1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2� de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanste
[... 1653 characters after]
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (context, excerpt; full text: grep docs/legal-knowledge/generated/sources/foreign-workers-act-1999.md)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een ver
[... 172 more characters]
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (context)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

## lk-5c3def68-cf3f-479f-bf39-992551d347bd

- inputSha256: `d5aa443cad9e6d61ca321b32660d0378b570b21d9b0e4eb4128d6e2a5d7c5dc1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5c3def68-cf3f-479f-bf39-992551d347bd",
 "kind": "deadline",
 "title": "Temporary unemployment benefit dossier must reach the unemployment office within two months after the month concerned",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-4433ffbb6664d45953b28a42",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau"
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-4433ffbb6664d45953b28a42",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :"
  },
  {
   "id": "e3",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-4433ffbb6664d45953b28a42",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd."
  },
  {
   "id": "e4",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-4433ffbb6664d45953b28a42",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133"
  },
  {
   "id": "e5",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-4433ffbb6664d45953b28a42",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out."
  },
  {
   "id": "e6",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-4433ffbb6664d45953b28a42",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met"
  }
 ],
 "actor": {
  "text": "The payment institution (uitbetalingsinstelling) that files the benefit dossier with the competent unemployment office.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "For a benefit application for temporary unemployment, the dossier must reach the unemployment office within two months.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "The dossier concerns a benefit application (uitkeringsaanvraag).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A three-year period applies to applications under article 133 of the royal decree, points b) or d) referred to in the passage (not resolved here).",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "A six-month period applies where the unemployment is the direct or indirect result of a strike or lock-out.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "If the payment institution notifies the office within the period of the worker's identity and the start date of the requested benefits, the filing period is extended (by one month per the wording of paragraph 5).",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "The two-month period starts on the first day of the month following the month for which benefits are requested.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The three-year and six-month periods start on the same day (first day of the following month).",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Two months (default); three years; six months (strike or lock-out).",
   "evidenceIds": [
    "e2",
    "e4",
    "e5"
   ]
  }
 ],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "This is a deadline for the payment institution's filing of the worker's dossier, not an employer deadline; employer-side electronic declarations (DRS/ASR scenario 5) and the C3.2A rules are not in this passage.",
  "The content of article 133, paragraph 1, 4°, b) and d) of the royal decree was not resolved; the extension wording continues with characters the archive could not render ('één maand').",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."
 ]
}
```

### unemployment-ministerial-decree-1991 p-a48fb51e73bd2e797c703259 (context)

```text
Art. 91. <MB 1999-04-11/57, art. 1, 045; Inwerkingtreding : 01-05-1999> Voor de toepassing van artikel 133, � 1, 2�, van het koninklijk besluit moet verstaan worden onder onderbreking van het genot van de uitkeringen een niet vergoede periode van 28 opeenvolgende kalenderdagen.
```

### unemployment-ministerial-decree-1991 p-4433ffbb6664d45953b28a42 (cited)

```text
Art. 92.� 1. De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau, na op alle stukken een stempel te hebben aangebracht, vermeldende de datum waarop zij ze ontvangen heeft.
[1 In afwijking van het eerste lid, houdt de uitbetalingsinstelling de datum waarop zij stukken die zij door middel van een elektronische techniek ontvangt, op elektronische wijze bij en dient zij deze stukken door middel van elektronische gegevensbestanden in bij het hoofdbestuur van de Rijksdienst, dat deze bestanden overmaakt aan het bevoegde werkloosheidsbureau.
In het geval bedoeld in het tweede lid, wordt voor de toepassing van dit besluit het hoofdbestuur van de Rijksdienst gelijkgesteld met het bevoegde werkloosheidsbureau.]1
� 2. Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :
1� in geval van volledige werkloosheid, de dag volgend op de eerste dag waarvoor de uitkeringen worden aangevraagd;
2� in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd.
(In afwijking van het eerste lid, 2�, moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133, � 1, 4�, [3 b) of]3 d), van het koninklijk besluit.) <MB 2006-09-24/48, art. 1, 079; Inwerkingtreding : 01-10-2006>
[2 In afwijking van het eerste lid, 2�, moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out.]2
[4 ...]4.
� 3. Indien het een wijzigende gebeurtenis betreft die zich voordeed gedurende de werkloosheid dan moet het dossier toekomen op het werkloosheidsbureau uiterlijk de laatste dag van de kalendermaand volgend op deze tijdens dewelke de wijzigende gebeurtenis zich heeft voorgedaan.
Nochtans mag, indien de wijzigende gebeurtenis plaatsvindt vooraleer een uitkeringsaanvraag toegekomen is op het werkloosheidsbureau, de aangifte van deze gebeurtenis ook ingediend worden samen met uitkeringsaanvraag binnen de termijn voorzien in � 2.
(� 4. Wanneer de uitbetalingsinstelling bij de indiening bedoeld in de vorige paragrafen vaststelt dat er ingevolge blijvende onmogelijkheid geen volledig dossier zal kunnen ingediend worden, deelt zij dit aan het werkloosheidsbureau mee, vergezeld van het bewijs van de redenen van de blijvende onmogelijkheid.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat hij de nodige onderzoekingen heeft laten verrichten; het dossier wordt voor de toepassing van de artikelen 95 of 96 beschouwd als volledig. Wanneer de directeur de blijvende onmogelijkheid niet erkent, wordt de procedure voorzien in artikel 93, � 2, toegepast.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen en, desgevallend, omtrent de niet aanvaarding.) <MB 1999-04-30/34, art. 1, 046; Inwerkingtreding : 01-06-1999>
(� 5. Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in � 2, eerste lid, of � 3, kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met ��n maand verlengd.) <MB 2002-06-14/33, art. 1, 059; Inwerkingtreding : 01-07-2002>
----------
(1)<MB 2017-01-20/12, art. 2, 112; Inwerkingtreding : 08-02-2017>
(2)<MB 2017-06-14/12, art. 2, 117; Inwerkingtreding : 01-01-2018>
(3)<MB 2024-06-20/03, art. 1, 131; Inwerkingtreding : 26-06-2024>
(4)<W 2025-07-18/06, art. 206, 134; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-5ef66dabc9e8818e18945b72 (context)

```text
Art. 93. � 1. (Het werkloosheidsbureau registreert de datum van ontvangst van alle stukken die de uitbetalingsinstelling aan dat bureau toezendt, hetzij door er een datumstempel op aan te brengen, hetzij door die datum op elektronische wijze bij te houden. In het laatste geval voegt het werkloosheidsbureau, in geval van overdracht van het dossier aan de arbeidsrechtbank, een attest toe vermeldend de betreffende data van ontvangst.) <MB 2005-11-29/33, art. 1, 073; Inwerkingtreding : 01-01-2006>
Het gaat na of de ingediende formulieren behoorlijk werden ingevuld en of alle stukken die noodzakelijk zijn om een beslissing te treffen aangaande het recht op uitkeringen en het bedrag ervan werden ingediend.
� 2. Indien het dossier onvolledig is, zendt het werkloosheidsbureau het dossier terug naar de uitbetalingsinstelling vergezeld van een formulier " terugzending van het dossier " C 51 vermeldend alle ontbrekende stukken en inlichtingen.
Het dossier moet behoorlijk aangevuld op het werkloosheidsbureau toekomen, vergezeld van het formulier C 51, binnen een termijn van ��n maand ingaand de dag volgend op deze waarop het werkloosheidsbureau het dossier terugzond.
De laatste dag van deze herindieningstermijn mag echter niet gelegen zijn v��r de laatste dag van de termijn bedoeld in artikel 92, � 2.
� 3. Wanneer de uitbetalingsinstelling onmogelijk het dossier kan vervolledigen binnen de termijn bedoeld in � 2, zendt ze het onvolledig dossier binnen die termijn terug naar het werkloosheidsbureau vergezeld van het bewijs van de redenen van onmogelijkheid.
Wanneer de directeur erkent dat het tijdelijk onmogelijk is het dossier te vervolledigen, zendt hij het opnieuw terug naar de uitbetalingsinstelling en kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat de nodige onderzoekingen heeft laten verrichten.
(Het laattijdig heringediende dossier dat op het werkloosheidsbureau toekomt v��r het einde van de vijfde maand volgend op de in artikel 92 vermelde indieningstermijnen, wordt als tijdig heringediend beschouwd indien de redenen van onmogelijkheid door de directeur worden erkend.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen.) <MB 1999-04-30/34, art. 2, 046; Inwerkingtreding : 01-06-1999>
```

## lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34

- inputSha256: `d578e473e8c422c36d4e00f7d0182888b396f6609a9bf4a0da81aeda63920b22`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34",
 "kind": "deadline",
 "title": "Incomplete unemployment dossier returned with form C51 must be completed and re-filed within one month",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-5ef66dabc9e8818e18945b72",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zendt het werkloosheidsbureau het dossier terug naar de uitbetalingsinstelling vergezeld van een formulier \" terugzending van het dossier \" C 51 vermeldend alle ontbrekende stukken en inlichtingen."
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-5ef66dabc9e8818e18945b72",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het dossier moet behoorlijk aangevuld op het werkloosheidsbureau toekomen, vergezeld van het formulier C 51, binnen een termijn van"
  },
  {
   "id": "e3",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-5ef66dabc9e8818e18945b72",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De laatste dag van deze herindieningstermijn mag echter niet gelegen zijn v"
  },
  {
   "id": "e4",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-5ef66dabc9e8818e18945b72",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending."
  }
 ],
 "actor": {
  "text": "The unemployment office and the payment institution handling an incomplete benefit dossier.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The office returns an incomplete dossier with form C51 listing missing items; the completed dossier must come back with the C51 within the re-filing period.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "If the director recognises a temporary impossibility to complete the dossier, an additional two-month filing period is granted from the day after the return.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "The re-filing period runs from the day after the office returned the dossier (one month per the archived wording, partly unrendered).",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The last day of the re-filing period may not fall before the last day of the article 92 period.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Additional period of two months where temporary impossibility is recognised.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "The archived text renders 'één maand' with unreadable characters; the one-month figure is read from context and must be checked in the authentic text.",
  "Payment-institution and RVA/ONEM procedure; no direct employer or Flie obligation follows from this passage.",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."
 ]
}
```

### unemployment-ministerial-decree-1991 p-4433ffbb6664d45953b28a42 (context)

```text
Art. 92.� 1. De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau, na op alle stukken een stempel te hebben aangebracht, vermeldende de datum waarop zij ze ontvangen heeft.
[1 In afwijking van het eerste lid, houdt de uitbetalingsinstelling de datum waarop zij stukken die zij door middel van een elektronische techniek ontvangt, op elektronische wijze bij en dient zij deze stukken door middel van elektronische gegevensbestanden in bij het hoofdbestuur van de Rijksdienst, dat deze bestanden overmaakt aan het bevoegde werkloosheidsbureau.
In het geval bedoeld in het tweede lid, wordt voor de toepassing van dit besluit het hoofdbestuur van de Rijksdienst gelijkgesteld met het bevoegde werkloosheidsbureau.]1
� 2. Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :
1� in geval van volledige werkloosheid, de dag volgend op de eerste dag waarvoor de uitkeringen worden aangevraagd;
2� in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd.
(In afwijking van het eerste lid, 2�, moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133, � 1, 4�, [3 b) of]3 d), van het koninklijk besluit.) <MB 2006-09-24/48, art. 1, 079; Inwerkingtreding : 01-10-2006>
[2 In afwijking van het eerste lid, 2�, moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out.]2
[4 ...]4.
� 3. Indien het een wijzigende gebeurtenis betreft die zich voordeed gedurende de werkloosheid dan moet het dossier toekomen op het werkloosheidsbureau uiterlijk de laatste dag van de kalendermaand volgend op deze tijdens dewelke de wijzigende gebeurtenis zich heeft voorgedaan.
Nochtans mag, indien de wijzigende gebeurtenis plaatsvindt vooraleer een uitkeringsaanvraag toegekomen is op het werkloosheidsbureau, de aangifte van deze gebeurtenis ook ingediend worden samen met uitkeringsaanvraag binnen de termijn voorzien in � 2.
(� 4. Wanneer de uitbetalingsinstelling bij de indiening bedoeld in de vorige paragrafen vaststelt dat er ingevolge blijvende onmogelijkheid geen volledig dossier zal kunnen ingediend worden, deelt zij dit aan het werkloosheidsbureau mee, vergezeld van het bewijs van de redenen van de blijvende onmogelijkheid.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat hij de nodige onderzoekingen heeft laten verrichten; het dossier wordt voor de toepassing van de artikelen 95 of 96 beschouwd als volledig. Wanneer de directeur de blijvende onmogelijkheid niet erkent, wordt de procedure voorzien in artikel 93, � 2, toegepast.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen en, desgevallend, omtrent de niet aanvaarding.) <MB 1999-04-30/34, art. 1, 046; Inwerkingtreding : 01-06-1999>
(� 5. Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in � 2, eerste lid, of � 3, kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met ��n maand verlengd.) <MB 2002-06-14/33, art. 1, 059; Inwerkingtreding : 01-07-2002>
----------
(1)<MB 2017-01-20/12, art. 2, 112; Inwerkingtreding : 08-02-2017>
(2)<MB 2017-06-14/12, art. 2, 117; Inwerkingtreding : 01-01-2018>
(3)<MB 2024-06-20/03, art. 1, 131; Inwerkingtreding : 26-06-2024>
(4)<W 2025-07-18/06, art. 206, 134; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-5ef66dabc9e8818e18945b72 (cited)

```text
Art. 93. � 1. (Het werkloosheidsbureau registreert de datum van ontvangst van alle stukken die de uitbetalingsinstelling aan dat bureau toezendt, hetzij door er een datumstempel op aan te brengen, hetzij door die datum op elektronische wijze bij te houden. In het laatste geval voegt het werkloosheidsbureau, in geval van overdracht van het dossier aan de arbeidsrechtbank, een attest toe vermeldend de betreffende data van ontvangst.) <MB 2005-11-29/33, art. 1, 073; Inwerkingtreding : 01-01-2006>
Het gaat na of de ingediende formulieren behoorlijk werden ingevuld en of alle stukken die noodzakelijk zijn om een beslissing te treffen aangaande het recht op uitkeringen en het bedrag ervan werden ingediend.
� 2. Indien het dossier onvolledig is, zendt het werkloosheidsbureau het dossier terug naar de uitbetalingsinstelling vergezeld van een formulier " terugzending van het dossier " C 51 vermeldend alle ontbrekende stukken en inlichtingen.
Het dossier moet behoorlijk aangevuld op het werkloosheidsbureau toekomen, vergezeld van het formulier C 51, binnen een termijn van ��n maand ingaand de dag volgend op deze waarop het werkloosheidsbureau het dossier terugzond.
De laatste dag van deze herindieningstermijn mag echter niet gelegen zijn v��r de laatste dag van de termijn bedoeld in artikel 92, � 2.
� 3. Wanneer de uitbetalingsinstelling onmogelijk het dossier kan vervolledigen binnen de termijn bedoeld in � 2, zendt ze het onvolledig dossier binnen die termijn terug naar het werkloosheidsbureau vergezeld van het bewijs van de redenen van onmogelijkheid.
Wanneer de directeur erkent dat het tijdelijk onmogelijk is het dossier te vervolledigen, zendt hij het opnieuw terug naar de uitbetalingsinstelling en kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat de nodige onderzoekingen heeft laten verrichten.
(Het laattijdig heringediende dossier dat op het werkloosheidsbureau toekomt v��r het einde van de vijfde maand volgend op de in artikel 92 vermelde indieningstermijnen, wordt als tijdig heringediend beschouwd indien de redenen van onmogelijkheid door de directeur worden erkend.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen.) <MB 1999-04-30/34, art. 2, 046; Inwerkingtreding : 01-06-1999>
```

### unemployment-ministerial-decree-1991 p-114333a0e050918ec60f96d0 (context)

```text
Art. 94. De directeur in wiens ambtsgebied de werknemer laatst zijn gewone verblijfplaats had, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die geen gekende (hoofdverblijfplaats) in Belgi� meer heeft. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
De directeur bevoegd voor het ambtsgebied waarin respectievelijk Moeskroen, Turnhout, Verviers of Aarlen gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die werkzaam is in Belgi�, tijdelijk werkloos wordt gesteld en zijn (hoofdverblijfplaats) heeft, respectievelijk in Frankrijk, Nederland, de Duitse Bondsrepubliek of het Groothertogdom Luxemburg. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
(De directeur in wiens ambtsgebied de haven is gelegen, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 1� van het koninklijk besluit.) <MB 1994-12-23/43, art. 3, 025; Inwerkingtreding : 14-11-1994>.
(De directeur in wiens ambtsgebied Gent gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 3� van het koninklijk besluit.) <MB 1997-12-22/54, art. 3, 040; Inwerkingtreding : 01-01-1998>
(De directeur in wiens ambtsgebied Brugge gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld artikel 28, � 3, 4� van het koninklijk besluit.) <MB 2004-07-05/31, art. 1, 066; Inwerkingtreding : 01-09-2004>
```

## lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a

- inputSha256: `f8900ff3fb655b65f8d809e27aeb0a7c9e882bd8c63febb6bf690175eae89300`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a",
 "kind": "obligation",
 "title": "Programme Act (I) 2006 art. 139, second paragraph (historical, until 30 June 2013): posted trainee or the trainee's institution declared to RSZ before the traineeship started; repealed from 1 July 2013 by the Act of 11 November 2013",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-780d9ef1-f339-41fe-8732-1c158757b304"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-cc5b7f2bbc1587a0ff64fce2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voorafgaandelijk aan aanvang van zijn stage op het Belgische"
  },
  {
   "id": "e2",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-cc5b7f2bbc1587a0ff64fce2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "grondgebied, moet de gedetacheerde stagiair of de instelling waar hij"
  },
  {
   "id": "e3",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-cc5b7f2bbc1587a0ff64fce2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale"
  },
  {
   "id": "e4",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-cc5b7f2bbc1587a0ff64fce2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zekerheid een elektronische melding doen, opgemaakt overeenkomstig"
  },
  {
   "id": "e5",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-156fcbfeca561e666804f27b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "artikel 140, volgens de modaliteiten bepaald door de Koning."
  },
  {
   "id": "e6",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-aeeef0ced697c0a0d1007aa8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>"
  }
 ],
 "actor": {
  "text": "The posted trainee (gedetacheerde stagiair) or the institution where the trainee follows studies or vocational training.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Must make an electronic declaration to RSZ, drawn up in accordance with art. 140, under arrangements set by the King.",
  "evidenceIds": [
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Before the start of the traineeship on Belgian territory.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Repealed from 1 July 2013 (Act of 11 November 2013, art. 4).",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Historical: no current obligation; Flie must not build on it. Original Gazette text of 28 December 2006 (registry status SUPERSEDED); the repeal is shown in the Justel consolidation programme-act-2006-12-27 (text to 4 June 2024).",
  "Of limited relevance to Flie's construction employers; recorded for completeness of the assigned passages. Definitions of trainee and posted trainee are in art. 137, 4° and 5° (not cited here).",
  "Research proposition only, not legal advice and not an executable rule; review is pending.",
  "Second-reader check 2026-12-08: the limitation only said to verify the current wording, but the archive answers it. In the archived Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) the second paragraph of art. 139 and art. 137, 4° and 5° are deleted by the Act of 11 November 2013 with effect from 1 July 2013: the trainee declaration no longer exists. This proposition is history only.",
  "Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Repealed text, kept as history. Posted trainees have no Limosa declaration duty under the consolidated art. 139 since 1 July 2013; the current employee rule is lk-a322e43e-741e-4047-87ae-9f13d4d84f86."
 ]
}
```

### programme-act-2006-limosa p-13348c4dcb72b2d88eddd8dc (context)

```text
Art. 139. Voorafgaandelijk aan de tewerkstelling van een werkne­ Art. 139. Préalablement à l’occupation d’un travailleur salarié déta­
mer gedetacheerd op het Belgische grondgebied moet zijn werkgever of chésur le territoire belge, son employeur, ou un préposé ou mandataire
een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale de celui-ci doit effectuer une déclaration par voie électronique, auprès
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig de l’Office national de sécurité sociale, établie conformément à l’article
```

### programme-act-2006-limosa p-cc5b7f2bbc1587a0ff64fce2 (cited)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. 140, selon les modalités déterminées par le Roi.
Voorafgaandelijk aan aanvang van zijn stage op het Belgische Préalablement au début de son stage sur le territoire belge, le
grondgebied, moet de gedetacheerde stagiair of de instelling waar hij stagiaire étranger détaché ou l’institution auprès de laquelle il suit ses
zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale études ou sa formation professionnelle doit effectuer, auprès de l’Office
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig national de sécurité sociale une déclaration par voie électronique,
```

### programme-act-2006-limosa p-156fcbfeca561e666804f27b (context)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. établie conformément à l’article 140, selon les modalités déterminées
par le Roi.
Wanneer de werkgever of een aangestelde of zijn lasthebber of de Lorsque l’employeur, son préposé ou mandataire ou le stagiaire
gedetacheerde stagiair of de instelling waar hij zijn studies of beroep­ détaché ou l’institution auprès de laquelle il suit ses études ou sa
sopleiding volgt, in de onmogelijkheid verkeren om deze melding via formation professionnelle sont dans l’incapacité de faire cette déclara­
elektronische weg te doen, mogen zij deze zenden per fax of per brief tion par voie électronique, ils peuvent l’adresser, par fax ou par
aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten courrier, à l’Office national de sécurité sociale, selon les modalités ﬁxées
bepaald door deze Rijksdienst. par cet Office.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt Dès que la déclaration visée aux alinéas précédents est effectuée, le
de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet déclarant reçoit un accusé de réception conformément à l’article 3 de la
van 24 februari 2003 betreffende de modernisering van het beheer van loi du 24 février 2003 concernant la modernisation de la gestion de la
de sociale zekerheid en betreffende de elektronische communicatie sécurité sociale et concernant la communication électronique entre des
tussen ondernemingen en de federale overheid. Indien de melding is entreprises et l’autorité fédérale. Lorsque la déclaration a été faite par
gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid fax ou par courrier l’Office national de sécurité sociale délivre un accusé
een ontvangstmelding af per fax of per brief overeenkomstig een model de réception par fax ou par courrier suivant un modèle qu’il établit.
dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding Le Roi détermine le délai dans lequel une déclaration préalable peut
kan worden geannuleerd. être annulée.
Indien de detachering langer duurt dan de initieel gemelde duur, Lorsque le détachement se prolonge au delà de la durée initialement
moet de aangever, voorafgaand aan het einde van de gemelde duur, een déclarée, le déclarant doit procéder à une nouvelle déclaration préala­
```

### programme-act-2006-limosa p-695ddfc6d721a155eae0ea4c (context)

```text
nieuwe melding doen. blement à la ﬁn de la durée déclarée.
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

## lk-98f04a28-a263-43c6-9a57-8a463f6159c2

- inputSha256: `fb4ddaaa3749f970640f037d3b6306a1f6170070ac280624084bb79a0bbbb744`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-98f04a28-a263-43c6-9a57-8a463f6159c2",
 "kind": "deadline",
 "title": "Public procurement, yearly reporting of low-value contracts per supplier (Public Procurement Act of 17 June 2016, art. 165 § 2, from 1 January 2025): by 15 February each year every contracting authority or entity reports to the federal contact point the total value of low-value contracts concluded in the previous year, split per beneficiary enterprise (identified for Belgian enterprises by their enterprise number in the Crossroads Bank for Enterprises) and by works, supplies or services, using the federal electronic form; contracts awarded below EUR 3,000 are excluded and compliance indicators are published per authority",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163"
  },
  {
   "id": "e2",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten."
  },
  {
   "id": "e3",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen."
  },
  {
   "id": "e4",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro."
  },
  {
   "id": "e5",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder."
  },
  {
   "id": "e6",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>"
  },
  {
   "id": "e7",
   "sourceId": "public-procurement-act-2016",
   "sourceSha256": "55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48",
   "passageId": "p-4d33ff4369b92fe151669e06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zij maken hiervoor gebruik van het elektronisch formulier"
  }
 ],
 "actor": {
  "text": "Every contracting authority or entity (aanbesteder) that concluded low-value contracts.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Reports the total value of low-value contracts of the previous year, split per beneficiary enterprise and by works, supplies or services, using the federal electronic form.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "Compliance indicators are published per authority on an electronic platform.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Contracts with an award amount below EUR 3,000 are not covered.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "By 15 February of each year, for contracts concluded in the previous year; paragraph in force from 1 January 2025.",
   "evidenceIds": [
    "e1",
    "e6"
   ]
  }
 ],
 "quantities": [
  {
   "text": "EUR 3,000 award amount floor.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-81c1ec0e2346e387bee68c82ddccba4a (public-procurement-act-2016). Assigned passages p-4d33ff4369b92fe151669e06.",
  "Source: Justel consolidated Dutch text of the Act of 17 June 2016 on public procurement (Wet inzake overheidsopdrachten), text updated to 16 February 2026. On 9 December 2026 Justel served this text byte-identical to the archived copy (still 'updated to 16 February 2026', last consolidated amending act 2026-02-10/01). A Justel consolidation is not the Official Gazette text: amending acts that Justel has not yet consolidated were not searched in the Gazette.",
  "Encoding: the Justel copy is ISO-8859-1 and the index reads it as UTF-8, so '§', '°' and accented letters appear as '�' in the extracted text. Quotes are exact substrings of the extracted text; where wording with such characters matters, it is given here from the original read as ISO-8859-1.",
  "Art. 165 is in title 4 and covers title 2 and title 3 buyers. The duty is the buyer's; contractors only appear in the data under their enterprise number. Combinations of operators that cannot be split are reported separately (second paragraph, not quoted).",
  "For Flie: no duty for the company; the public buyer's reports may later be compared with the company's own records of small public jobs, which is the office's affair.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### public-procurement-act-2016 p-9bee65ebdc82a292a5ee8ae0 (context)

```text
4� in voorkomend geval, de redenen voor het gebruik van niet-elektronische communicatiemiddelen bij het indienen van offertes;
5� in voorkomend geval, de in artikel 52, � 1, bedoelde passende maatregelen.
Indien de aankondiging van gegunde opdracht, opgesteld overeenkomstig artikel 143 of artikel 160, � 3, de in deze paragraaf vereiste informatie bevat, mogen de aanbestedende entiteiten naar die aankondiging verwijzen.
� 3. De in de paragrafen 1 en 2 bedoelde informatie of de belangrijkste elementen daarvan worden desgevraagd aan het in artikel 163, � 2, bedoelde aanspreekpunt, aan de gemeenschaps- of gewestregeringen of aan de betrokken toezichthoudende instanties bezorgd.
� 4. De aanbesteders documenteren het verloop van alle plaatsingsprocedures, ongeacht of deze al dan niet elektronisch worden verricht. Daartoe zien zij erop toe dat zij voldoende documentatie bijhouden om de besluiten in alle stadia van de plaatsingsprocedures te kunnen motiveren, zoals documentatie over de communicatie met ondernemers en interne beraadslagingen, het opstellen van de opdrachtdocumenten, de eventuele dialoog of onderhandeling, en de selectie en gunning van de opdracht. Deze documentatie wordt ten minste gedurende tien jaar bewaard vanaf de datum van sluiting van de opdracht en in ieder geval tot het einde van de waarborgtermijn, onverminderd het bepaalde in wetten, decreten en ordonnanties inzake archieven.
De onderhavige paragraaf is van toepassing op elke opdracht of raamovereenkomst die onder het toepassingsgebied van titel 2 of 3 valt, ook op de opdrachten waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking. De onderhavige paragraaf is echter niet van toepassing op de in de hoofdstuk 7 van titel 2 of in hoofdstuk 7 van titel 3 bedoelde overheidsopdrachten van beperkte waarde.
Statistische verplichtingen
```

### public-procurement-act-2016 p-4d33ff4369b92fe151669e06 (cited)

```text
Art. 165. � 1. De aanbesteders bezorgen het in artikel 163, � 2, bedoelde aanspreekpunt desgevraagd alle statistische inlichtingen en gegevens die nodig zijn voor het opmaken van statistieken betreffende de overheidsopdrachten waarvan het geraamde bedrag gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking.
� 2. [1 Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163, � 2, bedoelde aanspreekpunt de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten. De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen. Zij maken hiervoor gebruik van het elektronisch formulier dat met dit oogmerk is ontwikkeld en wordt ter beschikking gesteld door de federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten. De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro.
Indien er meerdere begunstigde ondernemingen zijn ingevolge de tussenkomst van een combinatie van ondernemers en de aanbesteder de totale waarde van de opdracht niet kan opsplitsen per begunstigde onderneming voor de betreffende opdracht, maakt hij hier melding van. Meer bepaald vermeldt de aanbesteder het aantal opdrachten waarvoor het niet mogelijk was de waarde op te splitsen en de totale waarde van deze opdrachten, opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten.
De federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder. De methode om deze indicatoren te ontwikkelen wordt door de Koning bepaald na advies van het Comit� opgericht door artikel 163/1.]1
----------
(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>
Administratieve samenwerking
```

### public-procurement-act-2016 p-27304a211036f3b04282f2a8 (context)

```text
Art. 166. De bevoegde overheden verstrekken, ieder wat hem betreft, de inlichtingen die opgevraagd worden in het kader van het informatiesysteem interne markt, hierna "IMI", ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie, teneinde de informatie uit te wisselen zoals bedoeld in de artikelen 53 tot 55, 67 tot 70, 73, 75, 77 en 84, voor de klassieke sectoren, en in de artikelen 133, 5�, 152 en 153, eerste lid, 3�, gelezen in samenhang met de artikelen 55, 77 en 84, voor de speciale sectoren.
Op vraag van een gemeenschaps- of gewestregering, of van het in artikel 163, � 2, bedoelde aanspreekpunt, verstrekken de aanbesteders de in het eerste lid bedoelde inlichtingen.
TITEL 5. - Slot-, wijzigings-, opheffings- en diverse bepalingen
HOOFDSTUK 1. - Diverse bepalingen
Berekening termijnen
```

## lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101

- inputSha256: `279f429c444098a178dde1fd01020b0a76b891c3cbf5aeaa16211f239fbf4335`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101",
 "kind": "deadline",
 "title": "Book 7 digital-product defect proof presumption",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode."
  },
  {
   "id": "e3",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten."
  },
  {
   "id": "e4",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-390e0805b7582151bd7f8986",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn."
  }
 ],
 "actor": {
  "text": "Undertaking supplying a digital product to a consumer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.49 presumes a digital defect appearing within one year of delivery existed at delivery for single or separate deliveries; for continuous supply the presumption runs throughout the agreed period.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Presumption does not apply when the undertaking proves technical incompatibility and clear precontractual disclosure.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.",
  "Further cooperation and burden-shifting conditions in the same paragraph must be read in full. Not an entitlement to invasive diagnostics.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-3a3533433baab0ee5b8417ee (context)

```text
Art. 7.2.48. Bewijslast bij een conformiteitsgebrek van een huisdier
Het conformiteitsgebrek bij een huisdier dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, bij de levering te hebben bestaan.
```

### civil-code-book-7-act-2026 p-390e0805b7582151bd7f8986 (cited)

```text
Art. 7.2.49. Bewijslast bij een conformiteitsgebrek van een digitaal product
� 1. Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering.
Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode.
� 2. Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten.
Om na te gaan of de oorzaak van een conformiteitsgebrek van het digitale product toe te schrijven is aan de digitale omgeving van de consument op de tijdstippen bepaald in paragraaf 1, werkt de consument samen met de onderneming, voor zover dit redelijkerwijze mogelijk en noodzakelijk is. De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn. Als de consument verzuimt samen te werken en als de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze van deze vereiste op de hoogte heeft gesteld, draagt de consument de bewijslast van het bestaan van het conformiteitsgebrek op de tijdstippen bepaald in paragraaf 1.
Onderafdeling 3. Termijnen
```

### civil-code-book-7-act-2026 p-2cd9d0ddcc634f5eb610801b (context)

```text
Art. 7.2.50. Vrijwaringstermijnen
� 1. Bij de verkoop van een consumptiegoed door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar te rekenen vanaf de dag van de levering.
Als de consument kiest voor herstelling van een consumptiegoed overeenkomstig artikel 7.2.54, wordt de vrijwaringstermijn in het eerste lid eenmaal met een jaar verlengd.
In het geval van een goed met digitale elementen, wanneer het contract voorziet in continue levering van een digitaal product gedurende een bepaalde periode, is de onderneming ook aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of aan het licht komt binnen twee jaar na het tijdstip waarop het goed met digitale elementen werd geleverd. Als het contract voorziet in continue levering gedurende meer dan twee jaar, is de onderneming aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of kenbaar wordt in de periode gedurende welke het digitaal product volgens het contract moet worden geleverd.
In afwijking van het eerste en het derde lid kunnen de onderneming en de consument bij de verkoop van een tweedehands consumptiegoed een kortere termijn overeenkomen zonder dat die korter mag zijn dan een jaar.
� 2. Bij de verkoop van een huisdier door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van een jaar te rekenen vanaf de dag van de levering.
In afwijking van het eerste lid is de termijn twee jaar als de onderneming de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine-, of kwekerijvoorwaarden niet heeft nageleefd.
� 3. Bij een contract tot levering van een digitaal product door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar vanaf de dag van de levering, wanneer het contract voorziet in een enkele levering of in een reeks afzonderlijke leveringen, of binnen de contractueel bepaalde leveringstermijn, wanneer het contract voorziet in continue levering gedurende een periode.
� 4. De termijnen bedoeld in dit artikel worden geschorst tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van voldoende ernstige onderhandelingen tussen de onderneming en de consument.
```

## lk-f9547b27-8111-4f15-b752-f041d732adba

- inputSha256: `7e0a77714f2ddcb69ec5130d5211e3650ff052e0ef14e313887736da6dd45c2e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f9547b27-8111-4f15-b752-f041d732adba",
 "kind": "amendment",
 "title": "Book 7 enactment: default risk allocation for contributions in ownership",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-9ce86beda78f17f9b5f64360",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom."
  }
 ],
 "actor": {
  "text": "Company receiving a contribution in ownership.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Bears risk of contributed property according to Civil Code article 5.80.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Unless otherwise agreed.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Book 7 enactment; check commencement and transitional articles, applicable contractual regime, mandatory exceptions and current amendments before applying. This does not establish present applicability.",
  "Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### civil-code-book-7-act-2026 p-d9fb4c78db4e9194bc4c2584 (context)

```text
Art. 20. In artikel 2277 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 21 december 2018, worden de woorden "huren van huizen en pachten van landeigendommen" opgeheven.
Afdeling 3. - Wijzigingen van het Wetboek van vennootschappen en verenigingen
```

### civil-code-book-7-act-2026 p-9ce86beda78f17f9b5f64360 (cited)

```text
Art. 21. In artikel 1:10 van het Wetboek van vennootschappen en verenigingen, gewijzigd bij de wet van 28 april 2022, wordt paragraaf 1 als volgt vervangen:
" � 1. Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom.".
```

### civil-code-book-7-act-2026 p-c4d2c8801e3706b46a720969 (context)

```text
Art. 22. In artikel 5:51, � 1, van hetzelfde Wetboek worden de woorden "de artikelen 1984 tot 2010" vervangen door de woorden "artikel 1.8".
```

## lk-fb78d612-27a7-4af7-adea-575cf340fdf1

- inputSha256: `7f481afb4a426bc9086e3c4adec5c247b7aac1a5d07c9e6bb3300fdcf7b3175f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fb78d612-27a7-4af7-adea-575cf340fdf1",
 "kind": "obligation",
 "title": "Book 7 digital content retrieval after dissolution",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming."
  },
  {
   "id": "e3",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geen nut heeft buiten de context van het geleverde digitale product;"
  },
  {
   "id": "e4",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;"
  },
  {
   "id": "e5",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten;"
  }
 ],
 "actor": {
  "text": "Undertaking and consumer following dissolution of a covered digital-product supply contract.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.59 provides retrieval on request of qualifying nonpersonal content supplied or created by the consumer, free of charge within a reasonable time, in a commonly used machine-readable format without barriers.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Specified contextual, activity-only and inseparably aggregated content exceptions apply to retrieval.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.",
  "Not identical to GDPR portability. Jointly generated content has a different continued-use exception; review the full paragraph. Legacy encoding replacement in evidence.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-e267b33b237d4a2f27e05cb0 (context)

```text
Art. 7.2.58. Subsidiaire sancties bij een huisdier
� 1. Onverminderd de toepassing van artikel 7.2.57, maakt de consument bij een conformiteitsgebrek van een huisdier aanspraak op prijsvermindering of ontbinding als:
1� uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat het huisdier niet zal genezen of niet zonder ernstige overlast voor het huisdier of voor de consument zal worden vervangen;
2� het huisdier als gevolg van een conformiteitsgebrek is overleden; of
3� de kostprijs om het huisdier te genezen, hoger is dan de wettelijke beperking in artikel 7.2.56, � 1.
� 2. De consument is niet gehouden het huisdier terug te bezorgen aan de onderneming als het door een conformiteitsgebrek overleden is. In dit geval betaalt de onderneming de kosten terug van een onafhankelijke autopsie die de consument heeft laten uitvoeren voor zover deze noodzakelijk is voor de vaststelling van een conformiteitsgebrek en deze daadwerkelijk heeft geleid tot de vaststelling van een conformiteitsgebrek waarvoor de onderneming aansprakelijk is. De consument die zich op deze paragraaf wil beroepen, stelt de onderneming vooraf in kennis van zijn voornemen een autopsie te laten uitvoeren en van de identiteit van de onafhankelijke deskundige die hij met de autopsie wil belasten.
```

### civil-code-book-7-act-2026 p-6d4cf7182e8a0e67d6a90262 (cited)

```text
Art. 7.2.59. Subsidiaire sancties bij een digitaal product
� 1. Na de ontbinding ziet de consument af van het gebruik van het digitale product en van de terbeschikkingstelling daarvan aan derden.
� 2. Als de digitale inhoud op een materi�le gegevensdrager werd geleverd, geeft de consument deze op verzoek en op kosten van de onderneming onverwijld terug. Als de onderneming besluit om teruggave van de materi�le gegevensdrager te verzoeken, moet zij haar verzoek binnen 14 dagen indienen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om te ontbinden.
� 3. De consument is niet gehouden te betalen voor het gebruik of genot van het digitale product in de periode voorafgaand aan de ontbinding waarin het digitale product niet conform was.
� 4. Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug.
In gevallen waarin het contract echter de levering omvat van het digitale product tegen betaling van een prijs en gedurende een periode, en het digitale product gedurende een periode v��r de ontbinding conform was, betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden.
De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57.
De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken.
De onderneming rekent de consument voor die terugbetaling geen enkele kost aan.
� 5. De onderneming kan elk verder gebruik van het digitale product door de consument beletten, met name door het digitale product voor de consument ontoegankelijk te maken of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd de rechten van de consument met betrekking tot de persoonsgegevens.
De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die de consument had verstrekt of gecre�erd bij het gebruik van het geleverde digitale product, behalve als die inhoud:
1� geen nut heeft buiten de context van het geleverde digitale product;
2� alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
Behalve in de situaties bedoeld in het tweede lid, 1� tot 3�, maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd.
De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming.
```

### civil-code-book-7-act-2026 p-cced0ed69bf11b4cf7fdee4b (context)

```text
Art. 7.2.60. Buitengerechtelijke inwerkingstelling van sancties
De sancties bepaald in de artikelen 7.2.54 tot 7.2.59 kunnen buitengerechtelijk in werking worden gesteld door middel van een schriftelijke kennisgeving op risico van de consument.
```


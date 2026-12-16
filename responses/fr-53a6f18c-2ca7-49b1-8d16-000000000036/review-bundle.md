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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 0062d68bb4057f2e8bc96cc05473621a1d431e22"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 0062d68bb4057f2e8bc96cc05473621a1d431e22"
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

## lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa

- inputSha256: `50d02c28636fb2c414500275764dacbbe9a9e79de8377531fb7e5722ce54ae9c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa",
 "kind": "definition",
 "title": "Frost days paid by the construction Fund for Subsistence Security count as professional past for benefit duration",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-dae12658753ef3822b16ec9b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt verstaan onder beroepsverleden:"
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-dae12658753ef3822b16ec9b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de dagen waarop niet werd gewerkt wegens vorst, die door het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf werden vergoed;"
  },
  {
   "id": "e3",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-dae12658753ef3822b16ec9b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan."
  },
  {
   "id": "e4",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-dae12658753ef3822b16ec9b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden met alle rechtsmiddelen bewezen."
  },
  {
   "id": "e5",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-3dab4a68efc9e4d5fc654a94",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>"
  }
 ],
 "actor": {
  "text": "RVA/ONEM assessing the salaried professional past (beroepsverleden) of a worker, in particular construction workers.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Days not worked because of frost that were compensated by the Fund for Subsistence Security of construction workers (Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf) count as professional past for article 114, paragraph 2, second subparagraph, of the royal decree.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The frost days were actually compensated by the construction subsistence-security fund.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Such days count to the same extent and are computed in the same way as the working days preceding them.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The days may be proven by all legal means.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The bracketed text of article 70 is attributed to the Law of 18 July 2025, art. 203, recorded as in force on 1 March 2026.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "Article 114 of the royal decree (benefit periods) and the current construction fund (FBZ/FSE Constructiv) frost-compensation scheme were not verified; whether the Fund still pays frost compensation is unknown.",
  "The days can be proven by all legal means; Flie's internal weather-stoppage records are not official proof and must not be presented as such.",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines.",
  "Second-reader check 2026-12-08: no claim changed; two 'not verified' notes are out of date. Art. 114 of the royal decree of 25 November 1991 is archived (unemployment-royal-decree-1991) and does concern the periods for which a fully unemployed person has a right to benefits, extended by professional past. Frost allowances paid by Constructiv, the construction workers' fund, are in the archived PC 124 agreements of 5 February 2026 (pc124-cao-2026-02-05-supplementary-unemployment-allowances and pc124-cao-2026-02-05-special-frost-allowance); whether those allowances are the days 'compensated by the Fund' meant by art. 70, § 2, 7° was not established."
 ]
}
```

### unemployment-ministerial-decree-1991 p-79fbb6cae8f41be62f15a669 (context)

```text
----------
(1)<MB 2011-03-23/05, art. 1, 092; Inwerkingtreding : 01-03-2011. Overgangsbepalingen : art. 2>
(2)<MB 2015-07-20/05, art. 2, 105; Inwerkingtreding : 01-07-2015>
Afdeling III. - Het begrip beroepsverleden als loontrekkende.
```

### unemployment-ministerial-decree-1991 p-dae12658753ef3822b16ec9b (cited)

```text
Art. 70.[1 � 1. Voor de toepassing van artikel 114, � 1, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden als loontrekkende:
1� de arbeidsdagen bedoeld in artikel 37 van het koninklijk besluit;
2� de gelijkgestelde dagen bedoeld in artikel 38 van het koninklijk besluit.
� 2. Voor de toepassing van artikel 114, � 2, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden:
1� de arbeidsdagen bedoeld in artikel 37 van het koninklijk besluit;
2� arbeidsprestaties, onderworpen aan de regeling voorzien in de wet van 17 juli 1963 betreffende de overzeese sociale zekerheid wanneer zij verricht werden in een dienstbetrekking die in Belgi� aanleiding zou geven tot inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid en slechts indien de werknemer, na de in het buitenland verrichte arbeid, tenminste een periode als loontrekkende heeft gewerkt krachtens de Belgische regeling, ongeacht de duur;
3� de gelijkgestelde dagen bedoeld in artikel 38 van het koninklijk besluit;
4� de dagen die aanleiding hebben gegeven tot betaling van een uitkering bij toepassing van de wetgeving op de verplichte verzekering voor geneeskundige verzorging en uitkeringen, de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar en van het werk en beroepsziekten;
5� de dagen gedekt door een invaliditeitspensioen voor mijnwerkers;
6� de carenzdag;
7� de dagen waarop niet werd gewerkt wegens vorst, die door het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf werden vergoed;
8� andere dagen afwezigheid op het werk zonder behoud van loon ten belope van ten hoogste tien dagen per kalenderjaar;
9� de dagen waarop effectief een beroepsopleiding in de zin van artikel 27, 6�, van het koninklijk besluit waarvan het aantal uur per cyclus gemiddeld minstens 18 uur per week bedraagt, werd gevolgd of waarop de werknemer actief was in het kader van een stage bedoeld in artikel 36quater van het koninklijk besluit, ten belope van ten hoogste 96 dagen;
10� de dagen van volledige werkloosheid indien de werkloze op deze dagen een beroepsopleiding heeft gevolgd waarvan het aantal uur per cyclus gemiddeld minstens 18 uur per week bedraagt, tewerkgesteld is geweest in een beschermde werkplaats in de hoedanigheid van moeilijk te plaatsen mindervalide werkloze of tewerkgesteld is geweest in toepassing van artikel 161 van het koninklijk besluit van 20 december 1963 betreffende arbeidsvoorziening en werkloosheid;
11� de dagen van aanwezigheid onder de wapens wegens oproeping of wederoproeping alsmede de dagen van dienst als gewetensbezwaarde of de dagen van prestaties als dienstplichtige die krachtens de betrokken wetgeving met legerdienst gelijkgesteld worden.
De dagen bedoeld in het eerste lid, 3� tot 10� worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.
� 3. De dagen bedoeld in paragrafen 1 en 2, worden met alle rechtsmiddelen bewezen.
Voor de toepassing van artikel 114, � 1, tweede lid, van het koninklijk besluit, wordt het beroepsverleden bekomen door het aantal arbeids- en gelijkgestelde dagen te delen door 104. Indien de rest 52 of meer bedraagt, wordt het beroepsverleden met ��n eenheid verhoogd. Een rest van minder dan 52 komt niet in aanmerking.
Voor de toepassing van artikel 114, � 2, tweede lid, van het koninklijk besluit:
1� het bekomen aantal arbeids- en gelijkgestelde dagen in de zin van paragraaf 2, gedeeld door 312, geeft het aantal jaren beroepsverleden als loontrekkende. Indien de rest 156 of meer bedraagt, wordt het aantal jaren beroepsverleden met ��n eenheid verhoogd. Een rest van minder dan 156 komt niet in aanmerking;
```

### unemployment-ministerial-decree-1991 p-3dab4a68efc9e4d5fc654a94 (context)

```text
2� het beroepsverleden als loontrekkende wordt verhoogd met twee jaar indien de werknemer voor de maximale periode voorzien door de pensioenregelgeving een overgangsuitkering heeft ontvangen.
� 4. Voor de toepassing van dit artikel op de uitkeringsgerechtigde vrijwillig deeltijdse werknemer, worden halve arbeidsdagen als arbeidsdagen aanzien, zonder meer dan 312 arbeidsdagen per jaar in rekening te mogen brengen.]1
----------
(1)<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>
Afdeling IV. [1 - Het begrip opleiding in voorbereiding op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige]1
----------
(1)<MB 2026-10-20/01, art. 2, 136; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-524d9f3122d515ed434371a8 (context)

```text
Art. 71.[1 De opleidingen die voorbereiden op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige, bedoeld in artikel 114, � 2/1, van het koninklijk besluit, worden opgenomen in een lijst als bijlage bij dit besluit.]1
----------
(1)<MB 2026-10-20/01, art. 3, 136; Inwerkingtreding : 01-03-2026>
Afdeling V. - Het begrip gemiddeld dagloon voor de minder-valide werknemer. (opgeheven) <MB 2003-04-08/48, art. 2, 064; Inwerkingtreding : 01-04-2003>
```

## lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4

- inputSha256: `aefa2be245277c0861696a3f3cfb00fb9b1f414a1362c52b03944fb2845165c9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4",
 "kind": "definition",
 "title": "Average daily wage: monthly wage / 26, hourly wage x Q/6, variable pay excludes overtime",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-873a4c4b5be6bfdd6850d57d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon."
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-873a4c4b5be6bfdd6850d57d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6."
  },
  {
   "id": "e3",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-873a4c4b5be6bfdd6850d57d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren"
  },
  {
   "id": "e4",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-873a4c4b5be6bfdd6850d57d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6."
  }
 ],
 "actor": {
  "text": "RVA/ONEM and payment institutions determining the average daily wage used as unemployment benefit base.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The average daily wage is 1/26 of a fixed monthly wage, or a fixed hourly wage multiplied by Q/6; without a fixed wage, wage for the work cycle (excluding overtime pay under art. 29 Labour Law) divided by paid hours (excluding overtime hours) and multiplied by Q/6.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "For a voluntary part-time worker, the average hourly wage multiplied by S/6.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Divisor 26 for monthly wages; factor Q/6 for hourly and variable wages; S/6 for voluntary part-time workers.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "Q and S are defined elsewhere in the decree or royal decree (typically weekly hours of the worker and of a full-time reference worker) and were not resolved from this passage.",
  "Explains why hourly-wage, weekly-hours and overtime data in payroll exports matter, but Flie must not calculate official benefits.",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."
 ]
}
```

### unemployment-ministerial-decree-1991 p-bd2499c88bd94b78f54ae8fa (context)

```text
Art. 66.Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus. <MB 2003-01-10/34, art. 6, 061; Inwerkingtreding : 01-01-2003>
[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1
1� (werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;) <MB 2000-07-09/33, art. 1, 050; Inwerkingtreding : 01-07-2000>
2� [1 een deeltijdse werknemer betreft die overeenkomstig artikel 104, � 1bis, van het koninklijk besluit een inkomensgarantie-uitkering geniet;]1
(3� deeltijdse werknemer met behoud van rechten betreft.) <MB 1993-05-27/30, art. 6, 013; Inwerkingtreding : 01-06-1993>
----------
(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>
```

### unemployment-ministerial-decree-1991 p-873a4c4b5be6bfdd6850d57d (cited)

```text
Art. 67. � 1. Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon.
Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6.
Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk,) en vermenigvuldigd met Q/6. <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S.
Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel.
� 2. In afwijking van � 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6.
Het gemiddeld uurloon wordt bekomen door het loon dat de werknemer ontvangen heeft voor de arbeidscyclus (, met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) te delen door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk). <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
```

### unemployment-ministerial-decree-1991 p-1137812c133c4985a47ec933 (context)

```text
Art. 68. <MB 2003-01-10/34, art. 8, 061; Inwerkingtreding : 01-01-2003> Voor de houthakker die per taak wordt bezoldigd, de huisarbeider die een stuk- of een taakloon ontvangt en elke andere werknemer die per taak wordt bezoldigd wordt de werkloosheidsuitkering berekend op het referteloon bedoeld in artikel 5 indien de werknemer voor het kwartaal voorafgaand aan het kwartaal van de uitkeringsaanvraag, zoals bedoeld in artikel 3, � 1, eerste lid, van het koninklijk besluit van 10 juni 2001 betreffende het gemiddeld dagloon, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, geen loon ontvangen heeft of een loon ontvangen heeft dat minder dan driemaal het referteloon bedraagt.
Wanneer de uitkeringsaanvraag uitgesteld werd ten gevolge van overmacht, wordt het kwartaal bedoeld in het eerste lid vervangen door het kwartaal voorafgaand aan het kwartaal waarin de eerste dag van de overmacht gesitueerd wordt.
```

## lk-a625e791-c6c6-407b-9579-a9d77fd49399

- inputSha256: `f54bd15e3c7537d7e6af105f3f264aedd7d1043e5f8827f74d227d958386d20b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a625e791-c6c6-407b-9579-a9d77fd49399",
 "kind": "financial",
 "title": "Royal decree no. 3 art. 21ter (historical, only for tax that became chargeable before 1 January 2019): a taxable person letting a building with VAT under VAT Code art. 44, § 3, 2°, d) could regularise the deduction for unused goods and services and capital goods, reduced by one fifth or one fifteenth per year, through box 71 of the periodic return, with full mention in the last 2019 return",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-de2d5b6548d8408aeefc9434",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019"
  },
  {
   "id": "e2",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-bfc8a05ec8e3e1c104e6bf5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:"
  },
  {
   "id": "e3",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-bfc8a05ec8e3e1c104e6bf5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9"
  },
  {
   "id": "e4",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-45f75a697a916dd686ccc6e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte"
  },
  {
   "id": "e5",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-45f75a697a916dd686ccc6e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019."
  },
  {
   "id": "e6",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-c47642cb974816a28d4d756e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019."
  },
  {
   "id": "e7",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-fb248562aa689b69141f5ab2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht."
  },
  {
   "id": "e8",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-de2d5b6548d8408aeefc9434",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "werd ingevoegd met ingang van 27.05.2019"
  }
 ],
 "actor": {
  "text": "Taxable person letting a building or part of a building with VAT under VAT Code art. 44, § 3, 2°, d).",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Could regularise the deduction of input VAT that did not give a full right to deduct when it became chargeable.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Only for tax that became chargeable before 1 January 2019.",
   "evidenceIds": [
    "e1",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Article inserted from 27 May 2019; regularisation set against box 71; amounts not used in the first eleven monthly or three quarterly 2019 returns go in full into the twelfth monthly or fourth quarterly 2019 return.",
   "evidenceIds": [
    "e8",
    "e4",
    "e5"
   ]
  },
  {
   "text": "The Minister of Finance sets the detailed rules.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Capital goods: non-deducted tax reduced by one fifth or one fifteenth per year.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-2edab4b09f113d4dfeacf972c03d683c.",
  "Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.",
  "Historical transitional rule for optional VAT on building lettings; of no current effect for new operations. § 2 (inventory) is outside this package.",
  "For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-royal-decree-3 p-392b49c77b42e956c50feb21 (context)

```text
§ 4. Door of vanwege de Minister van Financiën worden de toepassingsmodaliteiten van de herziening en de wijze bepaald waarop deze wordt verricht.
[Top]
```

### vat-royal-decree-3 p-de2d5b6548d8408aeefc9434 (cited)

```text
Artikel 21ter
(De tekst van KB nr. 3, artikel 21ter, werd ingevoegd met ingang van 27.05.2019 (Art. 6, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443). Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4) (*))
[historiek]
```

### vat-royal-decree-3 p-bfc8a05ec8e3e1c104e6bf5f (context)

```text
§ 1. Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:
1° de belasting geheven van de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, wanneer die goederen en diensten vervolgens gebruikt worden om handelingen te verrichten bedoeld in dit lid;
2° de belasting geheven van de bedrijfsmiddelen die het voorwerp uitmaken van de handelingen bedoeld in dit lid en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken;
3° de belasting geheven van de bedrijfsmiddelen waarmee de belastingplichtige handelingen verricht bedoeld in dit lid, en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken.
Voor de belasting geheven van bedrijfsmiddelen is het bedrag van de regularisatie gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, per jaar, vanaf 1 januari van het jaar dat overeenkomstig de artikelen 2 en 9 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de verhuur bedoeld in het eerste lid een aanvang neemt.
Deze regularisatie gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3.
```

### vat-royal-decree-3 p-efd438a3e1d9b1405cd8b5fd (context)

```text
§ 2. De regularisatie is afhankelijk van de indiening bij de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de goederen en diensten bedoeld in paragraaf 1, eerste lid.
Die inventaris wordt opgemaakt in twee exemplaren waarvan er één bestemd is voor de in het eerste lid bedoelde dienst. Hij vermeldt op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de regularisatie, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag.
```

### vat-royal-decree-3 p-45f75a697a916dd686ccc6e6 (cited)

```text
§ 3. De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek. Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van het bedrag van de belasting in vak 71 van die aangiften. Het bedrag van de aftrekbare belasting bedoeld in paragraaf 1 dat niet kon worden toegerekend in de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019, wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019.
In afwijking van artikel 81, § 3, derde lid, van het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde, geschiedt geen ordonnancering of verrichting gelijkgesteld met een betaling voor de tijdvakken waarop de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019 betrekking hebben.
```

### vat-royal-decree-3 p-c47642cb974816a28d4d756e (context)

```text
§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019.
```

### vat-royal-decree-3 p-fb248562aa689b69141f5ab2 (context)

```text
§ 5. De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht.
(*) Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4)
[Top]
```

### vat-royal-decree-3 p-3580d28231d604597bce8926 (context)

```text
Artikel 21quater
(De tekst van artikel 21quater, werd ingevoegd met ingang van 27.05.2019 (Art. 7, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443)
[historiek]
Wanneer een belastingplichtige die een gebouw of een gedeelte van een gebouw verhuurt met toepassing van artikel 44, § 3, 2°, d), van het Wetboek, dat goed overdraagt met vrijstelling van de belasting of een zakelijk recht vestigt of overdraagt op dat goed met vrijstelling van de belasting ten behoeve van een belastingplichtige, en de bestaande huurovereenkomst verder blijft lopen:
1° wordt er naar aanleiding van de overdracht van dat goed geen herziening toegepast in hoofde van de overdrager ervan;
2° worden eventuele herzieningen met betrekking tot de oorspronkelijk in aftrek gebrachte belasting met betrekking tot dat goed die voortvloeien uit gebruikswijzigingen na de overdracht van het goed of na de overdracht of wederoverdracht van een zakelijk recht op dat goed, uitsluitend verricht in hoofde van de overnemer van dat goed.
[Top]
```

## lk-ad6c7175-a808-43e7-b654-1a6c4ad37849

- inputSha256: `746756303dfc46bcfad67a5424941acb6ea55e48346021abb55f0f5ae6378261`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ad6c7175-a808-43e7-b654-1a6c4ad37849",
 "kind": "amendment",
 "title": "Historical (text in force from 1 January 1990 until 31 December 1992 per FisconetPlus): VAT Code art. 53, § 1 made the customer jointly liable with the supplier for the VAT when the invoice was not issued or had wrong names, addresses, nature or quantity, price or VAT, unless the customer proved the supplier's identity and payment of price and VAT; § 2 put supplementary VAT after an expert valuation on the person against whom it is brought; § 3 put VAT on certain services by foreign suppliers on the recipient",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk"
  },
  {
   "id": "e2",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt."
  },
  {
   "id": "e3",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen."
  },
  {
   "id": "e4",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-f472cdf9aad9d7dcca40b304",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld."
  },
  {
   "id": "e5",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-c2ca8ad68f1afd1350e766b5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is."
  },
  {
   "id": "e6",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-4b6bc511c2674667e1628ab6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))"
  },
  {
   "id": "e7",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting."
  },
  {
   "id": "e8",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-b37a8ae52a92b6d48ac3a7f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))"
  }
 ],
 "actor": {
  "text": "The customer of a supplier of goods or services (1990-1992 text).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Was jointly liable with the supplier for the VAT when the required invoice was missing or contained the listed errors.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Supplementary VAT after an expert valuation was owed by the person against whom the valuation procedure was brought; VAT on certain services located in Belgium by foreign suppliers was owed by the recipient, the supplier being jointly liable.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Released to the extent the customer proved the supplier's identity and payment of the price and VAT.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The joint liability of § 1 did not apply where the customer was personally liable for the VAT under art. 52, last paragraph.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "timing": [
  {
   "text": "Text shown as in force from 1 January 1990; replaced from 1 January 1993.",
   "evidenceIds": [
    "e6",
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-b000b4ecfedca7f234daa26bf08ddf45. Passages cited: p-2fb2125737c8db6ba3b6075f (§ 1), p-f472cdf9aad9d7dcca40b304 (§ 2), context p-c2ca8ad68f1afd1350e766b5 (§ 3) and p-4b6bc511c2674667e1628ab6 (version heading).",
  "Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.",
  "Historical text only; it no longer applies. Whether a similar joint liability of the customer exists today (for example in VAT Code art. 51bis) was not checked and must not be inferred from this text.",
  "For Flie: no product rule.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-code-art-53 p-4b6bc511c2674667e1628ab6 (context)

```text
Artikel 53
(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))
```

### vat-code-art-53 p-2fb2125737c8db6ba3b6075f (cited)

```text
§ 1. De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk, waarvan het uitreiken is voorgeschreven door de artikelen 50 en 52 of door de ter uitvoering ervan gegeven regelen, niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt.
De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen.
De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting.
```

### vat-code-art-53 p-f472cdf9aad9d7dcca40b304 (context)

```text
§ 2. Wanneer ten aanzien van goederen en diensten waarvoor de in artikel 59, § 2, bedoelde deskundige schatting kan worden gevorderd bevonden wordt dat de belasting werd voldaan over een onvoldoende maatstaf, is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld.
```

### vat-code-art-53 p-c2ca8ad68f1afd1350e766b5 (context)

```text
§ 3. De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is. Deze belastingplichtige is hoofdelijk gehouden tot de betaling van de belasting.
De Koning bepaalt de toepassingsmodaliteiten voor de betaling van deze belasting.
[Top]
```

### vat-code-art-53 p-b37a8ae52a92b6d48ac3a7f7 (context)

```text
Artikel 53
(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))
Belastingplichtigen, met uitzondering van degenen die geen enkel recht op aftrek hebben, zijn gehouden :
1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van hun werkzaamheid;
2° een factuur of een als zodanig geldend stuk uit te reiken voor de door hen verrichte leveringen van goederen en voor de door hen verstrekte diensten;
3° iedere maand aangifte te doen van het bedrag der in dit Wetboek bedoelde handelingen die zij hebben verricht of die aan hen werden verstrekt, gedurende de vorige maand in het kader van hun economische activiteit, van het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen, en van de gegevens die de Koning noodzakelijk acht om te voldoen aan de door de Europese Gemeenschappen uitgevaardigde reglementering inzake statistieken en om de controle op de toepassing van de belasting te verzekeren;
4° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 3° voorgeschreven aangifte.
In afwijking van het eerste lid zijn de in artikel 56, § 2, bedoelde belastingplichtigen gehouden tot de in 1° en 2° van dit lid bepaalde verplichtingen.
[Top]
```

### vat-code-art-53 p-bb38ce2692132d9bb30299fa (context)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en die hem geen enkel recht op aftrek verlenen, is ertoe gehouden een factuur uit te reiken aan zijn medecontractant of ervoor te zorgen dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt :
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een in artikel 15, §§ 4 en 5, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
3° wanneer hij een in artikel 39bis, eerste lid, 2°, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer, vóór de levering van een goed of vóór de voltooiing van een dienst bedoeld in 1° en 2°, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, en 22, § 2;
5° wanneer, vóór een in artikel 39bis, eerste lid, 1° tot 3°, bedoelde levering, de prijs geheel of gedeeltelijk wordt ontvangen.
De uitreiking van facturen door de medecontractant wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de goederen levert of de diensten verstrekt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur en dient te worden uitgereikt door dezelfde persoon als degene die de oorspronkelijke factuur heeft uitgereikt.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de in België verrichte leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
[Top]
```


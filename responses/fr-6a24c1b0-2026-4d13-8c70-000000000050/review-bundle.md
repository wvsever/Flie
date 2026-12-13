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
  "seconds": 15.7,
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

## lk-830a6449-8678-4c52-84fc-25b64953de63

- inputSha256: `ebe9fe4b1837cd546c2b69ad46b03a7432cbda70d7146834bde3576f858ae472`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-830a6449-8678-4c52-84fc-25b64953de63",
 "kind": "deadline",
 "title": "Late or incomplete unemployment dossier shifts the start of benefits to the date the complete dossier arrives",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-0ac04d47e12198612b14d4dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag wanneer :"
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-0ac04d47e12198612b14d4dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, "
  },
  {
   "id": "e3",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-0ac04d47e12198612b14d4dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het recht op uitkeringen wordt toegekend vanaf de datum waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :"
  },
  {
   "id": "e4",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-0ac04d47e12198612b14d4dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen."
  },
  {
   "id": "e5",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-0ac04d47e12198612b14d4dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de directeur erkent dat het blijvend onmogelijk is het te vervolledigen."
  },
  {
   "id": "e6",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-0ac04d47e12198612b14d4dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van het tweede lid wordt het recht op uitkeringen toegekend vanaf de datum waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92,"
  }
 ],
 "actor": {
  "text": "The unemployment office (director) deciding the start date of the right to benefits.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Benefits are granted from the date of the application when the complete dossier arrives within the article 92/93 periods; otherwise from the date the complete dossier arrives.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Benefits start only on the date the complete dossier arrives in the two cases the article lists: 1° the periods of article 92, § 2, or article 93 are not respected; 2° the director does not recognise a temporary or permanent impossibility to complete the dossier.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "An incomplete dossier filed in time also gives rights from the application date if the director recognises a permanent impossibility to complete it.",
   "evidenceIds": [
    "e1",
    "e5"
   ]
  },
  {
   "text": "By derogation (third paragraph), where an incomplete dossier arrived outside the article 92, § 2 period, the right starts on the date that incomplete dossier arrived when the complete dossier arrives within the article 93 period or the director recognises a permanent impossibility to complete it.",
   "evidenceIds": [
    "e6",
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "Shows why timely employer documents matter to workers, but the passage imposes no employer obligation; employer documentation duties sit in the royal decree and RVA/ONEM instructions, not verified here.",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines.",
  "Second-reader check 2026-12-08: the condition read the article's two listed cases (periods not respected; no recognition of impossibility) as cumulative ('combined with'); the text lists them as 1° and 2° without saying they must both be met, in the same form as the first paragraph's two alternative cases, so the condition now restates the list. Whether the two are alternative or cumulative is not said in the text and stays open. The third paragraph's derogation (incomplete dossier that arrived late) was missing and is added with evidence e6."
 ]
}
```

### unemployment-ministerial-decree-1991 p-114333a0e050918ec60f96d0 (context)

```text
Art. 94. De directeur in wiens ambtsgebied de werknemer laatst zijn gewone verblijfplaats had, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die geen gekende (hoofdverblijfplaats) in Belgi� meer heeft. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
De directeur bevoegd voor het ambtsgebied waarin respectievelijk Moeskroen, Turnhout, Verviers of Aarlen gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die werkzaam is in Belgi�, tijdelijk werkloos wordt gesteld en zijn (hoofdverblijfplaats) heeft, respectievelijk in Frankrijk, Nederland, de Duitse Bondsrepubliek of het Groothertogdom Luxemburg. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
(De directeur in wiens ambtsgebied de haven is gelegen, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 1� van het koninklijk besluit.) <MB 1994-12-23/43, art. 3, 025; Inwerkingtreding : 14-11-1994>.
(De directeur in wiens ambtsgebied Gent gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 3� van het koninklijk besluit.) <MB 1997-12-22/54, art. 3, 040; Inwerkingtreding : 01-01-1998>
(De directeur in wiens ambtsgebied Brugge gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld artikel 28, � 3, 4� van het koninklijk besluit.) <MB 2004-07-05/31, art. 1, 066; Inwerkingtreding : 01-09-2004>
```

### unemployment-ministerial-decree-1991 p-0ac04d47e12198612b14d4dc (cited)

```text
Art. 95. Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 2, of artikel 93;
2� het onvolledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 2, en artikel 93 en de directeur erkent dat het blijvend onmogelijk is het te vervolledigen.
Het recht op uitkeringen wordt toegekend vanaf de datum waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :
1� de termijnen bepaald in artikel 92, � 2, of artikel 93 niet worden nageleefd;
2� de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen.
In afwijking van het tweede lid wordt het recht op uitkeringen toegekend vanaf de datum waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92, � 2, wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijn bepaald in artikel 93;
2� de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke het recht op uitkeringen wordt toegekend.
```

### unemployment-ministerial-decree-1991 p-1673668ef490b1c9506693d0 (context)

```text
Art. 96. � 1. De wijzigende gebeurtenis die zicht heeft voorgedaan gedurende de werkloosheid en die niet tot gevolg heeft dat de werkloze het recht op uitkeringen verliest of recht heeft op een bedrag dat lager is dan datgene waarop hij voorheen aanspraak kon maken, heeft invloed op de uitkering vanaf de dag waarop deze gebeurtenis zich heeft voorgedaan wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 3, of artikel 93;
2� het onvolledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, � 3, of artikel 93 en de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De wijzigende gebeurtenis heeft invloed op de uitkering vanaf de dag waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :
1� de termijnen bepaald in artikel 92, � 3, e artikel 93 niet worden nageleefd;
2� de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen.
In afwijking van het tweede lid heeft deze wijzigende gebeurtenis invloed op de uitkering vanaf de dag waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92, � 3, wanneer :
1� het volledig dossier toekomt op het werkloosheidsbureau binnen de termijn bepaald in artikel 93;
2� de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke de wijzigende gebeurtenis invloed heeft op de uitkering.
� 2. De wijzigende gebeurtenis die zich heeft voorgedaan gedurende de werkloosheid en die tot gevolg heeft dat de werkloze het recht op uitkeringen verliest of recht heeft op een bedrag dat lager is dan datgene waarop hij voorheen aanspraak kon maken heeft invloed op de uitkering vanaf de dag waarop deze gebeurtenis zich heeft voorgedaan.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke de wijzigende gebeurtenis invloed heeft op de uitkering.
Nochtans, wanneer de uitbetalingsinstelling aan het werkloosheidsbureau meedeelt dat zij betalingen heeft verricht voor de periode gelegen tussen de dag waarop de gebeurtenis plaatsvond en de dag waarop zij ervan in kennis werd gesteld, draagt de uitkeringskaart ten aanzien van de uitbetalingsinstelling als geldigheidsdatum de eerste van de maand waarin de uitbetalingsinstelling in kennis werd gesteld van de gebeurtenis.
HOOFDSTUK XVIIbis. - (Bepalingen ter uitvoering van artikel 164 van het koninklijk besluit, betreffende de verificatie van de uitgaven). <MB 1999-01-27/31, art. 1; Inwerkingtreding : 01-01-1999>
```

## lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0

- inputSha256: `8478ec386220f7ac5ed6ef54b609b625b37e70d1d919de47d2e44f8230efb932`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0",
 "kind": "obligation",
 "title": "Unemployed worker must complete, sign and submit the control card to the payment institution at month end",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-b98241ff51f7bb12884055a5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever."
  },
  {
   "id": "e2",
   "sourceId": "unemployment-ministerial-decree-1991",
   "sourceSha256": "d5bc01cc120acbe6811923485362699c441e060107e0044d99b28a0dcb558122",
   "passageId": "p-b98241ff51f7bb12884055a5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling."
  }
 ],
 "actor": {
  "text": "The unemployed worker holding a control card (controlekaart).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must state their identity and the month on the control card, complete it according to RVA/ONEM instructions, sign it and hand it to the payment institution.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Identity and month need not be entered if already filled in by the payment institution or the employer.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "Identity and month at the latest on the first effective day of unemployment of the month.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "The card is handed to the payment institution at the earliest at the end of the month.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.",
  "The passage does not say whether this card is the C3.2A of temporarily unemployed blue-collar workers or the card of fully unemployed persons; chapter IX implements article 71 of the royal decree, which was not verified, nor electronic control cards.",
  "Worker-side obligation. Flie may at most remind or export internal data; it must not complete or sign control cards for workers.",
  "Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."
 ]
}
```

### unemployment-ministerial-decree-1991 p-a71f82bd3849de776a360dda (context)

```text
Art. 40. <MB 2006-03-05/37, art. , 074; Inwerkingtreding : 15-12-2005> De inhoud en het model van de controlekaart worden door het beheerscomit� vastgesteld.
```

### unemployment-ministerial-decree-1991 p-b98241ff51f7bb12884055a5 (cited)

```text
Art. 41. <MB 2006-03-05/37, art. 5, � 3, 074; Inwerkingtreding : 15-12-2005> De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever.
De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling.
```

### unemployment-ministerial-decree-1991 p-ad94885eadd790de933548ef (context)

```text
Art. 42. (Opgeheven) <MB 2006-03-05/37, art. 5, � 4, 074; Inwerkingtreding : 15-12-2005>
```


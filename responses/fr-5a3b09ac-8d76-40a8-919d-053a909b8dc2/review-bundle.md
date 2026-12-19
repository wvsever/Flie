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
  "seconds": 9.1,
  "detail": "run by the remote factory executor at f889d276da52d4805c5c80cb0f18ccfe965c4cf9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at f889d276da52d4805c5c80cb0f18ccfe965c4cf9"
 }
]
```

## lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4

- inputSha256: `aefa2be245277c0861696a3f3cfb00fb9b1f414a1362c52b03944fb2845165c9`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-bd2499c88bd94b78f54ae8fa (context), unemployment-ministerial-decree-1991/p-873a4c4b5be6bfdd6850d57d (cited), unemployment-ministerial-decree-1991/p-1137812c133c4985a47ec933 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4","kind":"definition","title":"Average daily wage: monthly wage / 26, hourly wage x Q/6, variable pay excludes overtime","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon."},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren"},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6."}],"actor":{"text":"RVA/ONEM and payment institutions determining the average daily wage used as unemployment benefit base.","evidenceIds":["e1"]},"action":{"text":"The average daily wage is 1/26 of a fixed monthly wage, or a fixed hourly wage multiplied by Q/6; without a fixed wage, wage for the work cycle (excluding overtime pay under art. 29 Labour Law) divided by paid hours (excluding overtime hours) and multiplied by Q/6.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"For a voluntary part-time worker, the average hourly wage multiplied by S/6.","evidenceIds":["e4"]}],"quantities":[{"text":"Divisor 26 for monthly wages; factor Q/6 for hourly and variable wages; S/6 for voluntary part-time workers.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","Q and S are defined elsewhere in the decree or royal decree (typically weekly hours of the worker and of a full-time reference worker) and were not resolved from this passage.","Explains why hourly-wage, weekly-hours and overtime data in payroll exports matter, but Flie must not calculate official benefits.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."]}
```

## lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa

- inputSha256: `50d02c28636fb2c414500275764dacbbe9a9e79de8377531fb7e5722ce54ae9c`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-79fbb6cae8f41be62f15a669 (context), unemployment-ministerial-decree-1991/p-dae12658753ef3822b16ec9b (cited), unemployment-ministerial-decree-1991/p-3dab4a68efc9e4d5fc654a94 (cited), unemployment-ministerial-decree-1991/p-524d9f3122d515ed434371a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa","kind":"definition","title":"Frost days paid by the construction Fund for Subsistence Security count as professional past for benefit duration","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"wordt verstaan onder beroepsverleden:"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"de dagen waarop niet werd gewerkt wegens vorst, die door het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf werden vergoed;"},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"worden met alle rechtsmiddelen bewezen."},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3dab4a68efc9e4d5fc654a94","quote":"<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"RVA/ONEM assessing the salaried professional past (beroepsverleden) of a worker, in particular construction workers.","evidenceIds":["e1"]},"action":{"text":"Days not worked because of frost that were compensated by the Fund for Subsistence Security of construction workers (Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf) count as professional past for article 114, paragraph 2, second subparagraph, of the royal decree.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The frost days were actually compensated by the construction subsistence-security fund.","evidenceIds":["e2"]},{"text":"Such days count to the same extent and are computed in the same way as the working days preceding them.","evidenceIds":["e3"]},{"text":"The days may be proven by all legal means.","evidenceIds":["e4"]}],"timing":[{"text":"The bracketed text of article 70 is attributed to the Law of 18 July 2025, art. 203, recorded as in force on 1 March 2026.","evidenceIds":["e5"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","Article 114 of the royal decree (benefit periods) and the current construction fund (FBZ/FSE Constructiv) frost-compensation scheme were not verified; whether the Fund still pays frost compensation is unknown.","The days can be proven by all legal means; Flie's internal weather-stoppage records are not official proof and must not be presented as such.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines.","Second-reader check 2026-12-08: no claim changed; two 'not verified' notes are out of date. Art. 114 of the royal decree of 25 November 1991 is archived (unemployment-royal-decree-1991) and does concern the periods for which a fully unemployed person has a right to benefits, extended by professional past. Frost allowances paid by Constructiv, the construction workers' fund, are in the archived PC 124 agreements of 5 February 2026 (pc124-cao-2026-02-05-supplementary-unemployment-allowances and pc124-cao-2026-02-05-special-frost-allowance); whether those allowances are the days 'compensated by the Fund' meant by art. 70, § 2, 7° was not established."]}
```

## lk-830a6449-8678-4c52-84fc-25b64953de63

- inputSha256: `ebe9fe4b1837cd546c2b69ad46b03a7432cbda70d7146834bde3576f858ae472`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-114333a0e050918ec60f96d0 (context), unemployment-ministerial-decree-1991/p-0ac04d47e12198612b14d4dc (cited), unemployment-ministerial-decree-1991/p-1673668ef490b1c9506693d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-830a6449-8678-4c52-84fc-25b64953de63","kind":"deadline","title":"Late or incomplete unemployment dossier shifts the start of benefits to the date the complete dossier arrives","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag wanneer :"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, "},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"Het recht op uitkeringen wordt toegekend vanaf de datum waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :"},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen."},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"de directeur erkent dat het blijvend onmogelijk is het te vervolledigen."},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"In afwijking van het tweede lid wordt het recht op uitkeringen toegekend vanaf de datum waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92,"}],"actor":{"text":"The unemployment office (director) deciding the start date of the right to benefits.","evidenceIds":["e1","e3"]},"action":{"text":"Benefits are granted from the date of the application when the complete dossier arrives within the article 92/93 periods; otherwise from the date the complete dossier arrives.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Benefits start only on the date the complete dossier arrives in the two cases the article lists: 1° the periods of article 92, § 2, or article 93 are not respected; 2° the director does not recognise a temporary or permanent impossibility to complete the dossier.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"An incomplete dossier filed in time also gives rights from the application date if the director recognises a permanent impossibility to complete it.","evidenceIds":["e1","e5"]},{"text":"By derogation (third paragraph), where an incomplete dossier arrived outside the article 92, § 2 period, the right starts on the date that incomplete dossier arrived when the complete dossier arrives within the article 93 period or the director recognises a permanent impossibility to complete it.","evidenceIds":["e6","e5"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","Shows why timely employer documents matter to workers, but the passage imposes no employer obligation; employer documentation duties sit in the royal decree and RVA/ONEM instructions, not verified here.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines.","Second-reader check 2026-12-08: the condition read the article's two listed cases (periods not respected; no recognition of impossibility) as cumulative ('combined with'); the text lists them as 1° and 2° without saying they must both be met, in the same form as the first paragraph's two alternative cases, so the condition now restates the list. Whether the two are alternative or cumulative is not said in the text and stays open. The third paragraph's derogation (incomplete dossier that arrived late) was missing and is added with evidence e6."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-bd2499c88bd94b78f54ae8fa (context by lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4)

```text
Art. 66.Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus. <MB 2003-01-10/34, art. 6, 061; Inwerkingtreding : 01-01-2003>
[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1
1� (werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;) <MB 2000-07-09/33, art. 1, 050; Inwerkingtreding : 01-07-2000>
2� [1 een deeltijdse werknemer betreft die overeenkomstig artikel 104, � 1bis, van het koninklijk besluit een inkomensgarantie-uitkering geniet;]1
(3� deeltijdse werknemer met behoud van rechten betreft.) <MB 1993-05-27/30, art. 6, 013; Inwerkingtreding : 01-06-1993>
----------
(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>
```

### unemployment-ministerial-decree-1991 p-873a4c4b5be6bfdd6850d57d (cited by lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4)

```text
Art. 67. � 1. Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon.
Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6.
Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk,) en vermenigvuldigd met Q/6. <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S.
Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel.
� 2. In afwijking van � 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6.
Het gemiddeld uurloon wordt bekomen door het loon dat de werknemer ontvangen heeft voor de arbeidscyclus (, met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) te delen door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk). <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
```

### unemployment-ministerial-decree-1991 p-1137812c133c4985a47ec933 (context by lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4)

```text
Art. 68. <MB 2003-01-10/34, art. 8, 061; Inwerkingtreding : 01-01-2003> Voor de houthakker die per taak wordt bezoldigd, de huisarbeider die een stuk- of een taakloon ontvangt en elke andere werknemer die per taak wordt bezoldigd wordt de werkloosheidsuitkering berekend op het referteloon bedoeld in artikel 5 indien de werknemer voor het kwartaal voorafgaand aan het kwartaal van de uitkeringsaanvraag, zoals bedoeld in artikel 3, � 1, eerste lid, van het koninklijk besluit van 10 juni 2001 betreffende het gemiddeld dagloon, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, geen loon ontvangen heeft of een loon ontvangen heeft dat minder dan driemaal het referteloon bedraagt.
Wanneer de uitkeringsaanvraag uitgesteld werd ten gevolge van overmacht, wordt het kwartaal bedoeld in het eerste lid vervangen door het kwartaal voorafgaand aan het kwartaal waarin de eerste dag van de overmacht gesitueerd wordt.
```

### unemployment-ministerial-decree-1991 p-79fbb6cae8f41be62f15a669 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
----------
(1)<MB 2011-03-23/05, art. 1, 092; Inwerkingtreding : 01-03-2011. Overgangsbepalingen : art. 2>
(2)<MB 2015-07-20/05, art. 2, 105; Inwerkingtreding : 01-07-2015>
Afdeling III. - Het begrip beroepsverleden als loontrekkende.
```

### unemployment-ministerial-decree-1991 p-dae12658753ef3822b16ec9b (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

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

### unemployment-ministerial-decree-1991 p-3dab4a68efc9e4d5fc654a94 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
2� het beroepsverleden als loontrekkende wordt verhoogd met twee jaar indien de werknemer voor de maximale periode voorzien door de pensioenregelgeving een overgangsuitkering heeft ontvangen.
� 4. Voor de toepassing van dit artikel op de uitkeringsgerechtigde vrijwillig deeltijdse werknemer, worden halve arbeidsdagen als arbeidsdagen aanzien, zonder meer dan 312 arbeidsdagen per jaar in rekening te mogen brengen.]1
----------
(1)<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>
Afdeling IV. [1 - Het begrip opleiding in voorbereiding op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige]1
----------
(1)<MB 2026-10-20/01, art. 2, 136; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-524d9f3122d515ed434371a8 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 71.[1 De opleidingen die voorbereiden op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige, bedoeld in artikel 114, � 2/1, van het koninklijk besluit, worden opgenomen in een lijst als bijlage bij dit besluit.]1
----------
(1)<MB 2026-10-20/01, art. 3, 136; Inwerkingtreding : 01-03-2026>
Afdeling V. - Het begrip gemiddeld dagloon voor de minder-valide werknemer. (opgeheven) <MB 2003-04-08/48, art. 2, 064; Inwerkingtreding : 01-04-2003>
```

### unemployment-ministerial-decree-1991 p-114333a0e050918ec60f96d0 (context by lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 94. De directeur in wiens ambtsgebied de werknemer laatst zijn gewone verblijfplaats had, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die geen gekende (hoofdverblijfplaats) in Belgi� meer heeft. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
De directeur bevoegd voor het ambtsgebied waarin respectievelijk Moeskroen, Turnhout, Verviers of Aarlen gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die werkzaam is in Belgi�, tijdelijk werkloos wordt gesteld en zijn (hoofdverblijfplaats) heeft, respectievelijk in Frankrijk, Nederland, de Duitse Bondsrepubliek of het Groothertogdom Luxemburg. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
(De directeur in wiens ambtsgebied de haven is gelegen, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 1� van het koninklijk besluit.) <MB 1994-12-23/43, art. 3, 025; Inwerkingtreding : 14-11-1994>.
(De directeur in wiens ambtsgebied Gent gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, � 3, 3� van het koninklijk besluit.) <MB 1997-12-22/54, art. 3, 040; Inwerkingtreding : 01-01-1998>
(De directeur in wiens ambtsgebied Brugge gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld artikel 28, � 3, 4� van het koninklijk besluit.) <MB 2004-07-05/31, art. 1, 066; Inwerkingtreding : 01-09-2004>
```

### unemployment-ministerial-decree-1991 p-0ac04d47e12198612b14d4dc (cited by lk-830a6449-8678-4c52-84fc-25b64953de63)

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

### unemployment-ministerial-decree-1991 p-1673668ef490b1c9506693d0 (context by lk-830a6449-8678-4c52-84fc-25b64953de63)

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


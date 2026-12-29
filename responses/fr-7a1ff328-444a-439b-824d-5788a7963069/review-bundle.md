# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 16.3,
  "detail": "run by the remote factory executor at 0066a5be381d7fef4f75098a0729de0bf8f3dd0b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 0066a5be381d7fef4f75098a0729de0bf8f3dd0b"
 }
]
```

## lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa

- inputSha256: `50d02c28636fb2c414500275764dacbbe9a9e79de8377531fb7e5722ce54ae9c`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-79fbb6cae8f41be62f15a669 (context), unemployment-ministerial-decree-1991/p-dae12658753ef3822b16ec9b (cited), unemployment-ministerial-decree-1991/p-3dab4a68efc9e4d5fc654a94 (cited), unemployment-ministerial-decree-1991/p-524d9f3122d515ed434371a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa","kind":"definition","title":"Frost days paid by the construction Fund for Subsistence Security count as professional past for benefit duration","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"wordt verstaan onder beroepsverleden:"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"de dagen waarop niet werd gewerkt wegens vorst, die door het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf werden vergoed;"},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"worden met alle rechtsmiddelen bewezen."},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3dab4a68efc9e4d5fc654a94","quote":"<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"RVA/ONEM assessing the salaried professional past (beroepsverleden) of a worker, in particular construction workers.","evidenceIds":["e1"]},"action":{"text":"Days not worked because of frost that were compensated by the Fund for Subsistence Security of construction workers (Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf) count as professional past for article 114, paragraph 2, second subparagraph, of the royal decree.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The frost days were actually compensated by the construction subsistence-security fund.","evidenceIds":["e2"]},{"text":"Such days count to the same extent and are computed in the same way as the working days preceding them.","evidenceIds":["e3"]},{"text":"The days may be proven by all legal means.","evidenceIds":["e4"]}],"timing":[{"text":"The bracketed text of article 70 is attributed to the Law of 18 July 2025, art. 203, recorded as in force on 1 March 2026.","evidenceIds":["e5"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","Article 114 of the royal decree (benefit periods) and the current construction fund (FBZ/FSE Constructiv) frost-compensation scheme were not verified; whether the Fund still pays frost compensation is unknown.","The days can be proven by all legal means; Flie's internal weather-stoppage records are not official proof and must not be presented as such.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines.","Second-reader check 2026-12-08: no claim changed; two 'not verified' notes are out of date. Art. 114 of the royal decree of 25 November 1991 is archived (unemployment-royal-decree-1991) and does concern the periods for which a fully unemployed person has a right to benefits, extended by professional past. Frost allowances paid by Constructiv, the construction workers' fund, are in the archived PC 124 agreements of 5 February 2026 (pc124-cao-2026-02-05-supplementary-unemployment-allowances and pc124-cao-2026-02-05-special-frost-allowance); whether those allowances are the days 'compensated by the Fund' meant by art. 70, § 2, 7° was not established."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-79fbb6cae8f41be62f15a669 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
----------
(1)<MB 2011-03-23/05, art. 1, 092; Inwerkingtreding : 01-03-2011. Overgangsbepalingen : art. 2>
(2)<MB 2015-07-20/05, art. 2, 105; Inwerkingtreding : 01-07-2015>
Afdeling III. - Het begrip beroepsverleden als loontrekkende.
```

### unemployment-ministerial-decree-1991 p-dae12658753ef3822b16ec9b (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 70.[1 § 1. Voor de toepassing van artikel 114, § 1, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden als loontrekkende:
1° de arbeidsdagen bedoeld in artikel 37 van het koninklijk besluit;
2° de gelijkgestelde dagen bedoeld in artikel 38 van het koninklijk besluit.
§ 2. Voor de toepassing van artikel 114, § 2, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden:
1° de arbeidsdagen bedoeld in artikel 37 van het koninklijk besluit;
2° arbeidsprestaties, onderworpen aan de regeling voorzien in de wet van 17 juli 1963 betreffende de overzeese sociale zekerheid wanneer zij verricht werden in een dienstbetrekking die in België aanleiding zou geven tot inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid en slechts indien de werknemer, na de in het buitenland verrichte arbeid, tenminste een periode als loontrekkende heeft gewerkt krachtens de Belgische regeling, ongeacht de duur;
3° de gelijkgestelde dagen bedoeld in artikel 38 van het koninklijk besluit;
4° de dagen die aanleiding hebben gegeven tot betaling van een uitkering bij toepassing van de wetgeving op de verplichte verzekering voor geneeskundige verzorging en uitkeringen, de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar en van het werk en beroepsziekten;
5° de dagen gedekt door een invaliditeitspensioen voor mijnwerkers;
6° de carenzdag;
7° de dagen waarop niet werd gewerkt wegens vorst, die door het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf werden vergoed;
8° andere dagen afwezigheid op het werk zonder behoud van loon ten belope van ten hoogste tien dagen per kalenderjaar;
9° de dagen waarop effectief een beroepsopleiding in de zin van artikel 27, 6°, van het koninklijk besluit waarvan het aantal uur per cyclus gemiddeld minstens 18 uur per week bedraagt, werd gevolgd of waarop de werknemer actief was in het kader van een stage bedoeld in artikel 36quater van het koninklijk besluit, ten belope van ten hoogste 96 dagen;
10° de dagen van volledige werkloosheid indien de werkloze op deze dagen een beroepsopleiding heeft gevolgd waarvan het aantal uur per cyclus gemiddeld minstens 18 uur per week bedraagt, tewerkgesteld is geweest in een beschermde werkplaats in de hoedanigheid van moeilijk te plaatsen mindervalide werkloze of tewerkgesteld is geweest in toepassing van artikel 161 van het koninklijk besluit van 20 december 1963 betreffende arbeidsvoorziening en werkloosheid;
11° de dagen van aanwezigheid onder de wapens wegens oproeping of wederoproeping alsmede de dagen van dienst als gewetensbezwaarde of de dagen van prestaties als dienstplichtige die krachtens de betrokken wetgeving met legerdienst gelijkgesteld worden.
De dagen bedoeld in het eerste lid, 3° tot 10° worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.
§ 3. De dagen bedoeld in paragrafen 1 en 2, worden met alle rechtsmiddelen bewezen.
Voor de toepassing van artikel 114, § 1, tweede lid, van het koninklijk besluit, wordt het beroepsverleden bekomen door het aantal arbeids- en gelijkgestelde dagen te delen door 104. Indien de rest 52 of meer bedraagt, wordt het beroepsverleden met één eenheid verhoogd. Een rest van minder dan 52 komt niet in aanmerking.
Voor de toepassing van artikel 114, § 2, tweede lid, van het koninklijk besluit:
1° het bekomen aantal arbeids- en gelijkgestelde dagen in de zin van paragraaf 2, gedeeld door 312, geeft het aantal jaren beroepsverleden als loontrekkende. Indien de rest 156 of meer bedraagt, wordt het aantal jaren beroepsverleden met één eenheid verhoogd. Een rest van minder dan 156 komt niet in aanmerking;
```

### unemployment-ministerial-decree-1991 p-3dab4a68efc9e4d5fc654a94 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
2° het beroepsverleden als loontrekkende wordt verhoogd met twee jaar indien de werknemer voor de maximale periode voorzien door de pensioenregelgeving een overgangsuitkering heeft ontvangen.
§ 4. Voor de toepassing van dit artikel op de uitkeringsgerechtigde vrijwillig deeltijdse werknemer, worden halve arbeidsdagen als arbeidsdagen aanzien, zonder meer dan 312 arbeidsdagen per jaar in rekening te mogen brengen.]1
----------
(1)<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>
Afdeling IV. [1 - Het begrip opleiding in voorbereiding op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige]1
----------
(1)<MB 2026-10-20/01, art. 2, 136; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-524d9f3122d515ed434371a8 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 71.[1 De opleidingen die voorbereiden op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige, bedoeld in artikel 114, § 2/1, van het koninklijk besluit, worden opgenomen in een lijst als bijlage bij dit besluit.]1
----------
(1)<MB 2026-10-20/01, art. 3, 136; Inwerkingtreding : 01-03-2026>
Afdeling V. - Het begrip gemiddeld dagloon voor de minder-valide werknemer. (opgeheven) <MB 2003-04-08/48, art. 2, 064; Inwerkingtreding : 01-04-2003>
```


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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at dd9d5687cc7986aad06b7c4e4e35f79e5f522c63"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at dd9d5687cc7986aad06b7c4e4e35f79e5f522c63"
 }
]
```

## lk-5c3def68-cf3f-479f-bf39-992551d347bd

- inputSha256: `d5aa443cad9e6d61ca321b32660d0378b570b21d9b0e4eb4128d6e2a5d7c5dc1`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-a48fb51e73bd2e797c703259 (context), unemployment-ministerial-decree-1991/p-4433ffbb6664d45953b28a42 (cited), unemployment-ministerial-decree-1991/p-5ef66dabc9e8818e18945b72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c3def68-cf3f-479f-bf39-992551d347bd","kind":"deadline","title":"Temporary unemployment benefit dossier must reach the unemployment office within two months after the month concerned","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :"},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133"},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out."},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met"}],"actor":{"text":"The payment institution (uitbetalingsinstelling) that files the benefit dossier with the competent unemployment office.","evidenceIds":["e1"]},"action":{"text":"For a benefit application for temporary unemployment, the dossier must reach the unemployment office within two months.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The dossier concerns a benefit application (uitkeringsaanvraag).","evidenceIds":["e2"]}],"exceptions":[{"text":"A three-year period applies to applications under article 133 of the royal decree, points b) or d) referred to in the passage (not resolved here).","evidenceIds":["e4"]},{"text":"A six-month period applies where the unemployment is the direct or indirect result of a strike or lock-out.","evidenceIds":["e5"]},{"text":"If the payment institution notifies the office within the period of the worker's identity and the start date of the requested benefits, the filing period is extended (by one month per the wording of paragraph 5).","evidenceIds":["e6"]}],"timing":[{"text":"The two-month period starts on the first day of the month following the month for which benefits are requested.","evidenceIds":["e3"]},{"text":"The three-year and six-month periods start on the same day (first day of the following month).","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Two months (default); three years; six months (strike or lock-out).","evidenceIds":["e2","e4","e5"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","This is a deadline for the payment institution's filing of the worker's dossier, not an employer deadline; employer-side electronic declarations (DRS/ASR scenario 5) and the C3.2A rules are not in this passage.","The content of article 133, paragraph 1, 4°, b) and d) of the royal decree was not resolved; the extension wording continues with characters the archive could not render ('één maand').","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-a48fb51e73bd2e797c703259 (context by lk-5c3def68-cf3f-479f-bf39-992551d347bd)

```text
Art. 91. <MB 1999-04-11/57, art. 1, 045; Inwerkingtreding : 01-05-1999> Voor de toepassing van artikel 133, � 1, 2�, van het koninklijk besluit moet verstaan worden onder onderbreking van het genot van de uitkeringen een niet vergoede periode van 28 opeenvolgende kalenderdagen.
```

### unemployment-ministerial-decree-1991 p-4433ffbb6664d45953b28a42 (cited by lk-5c3def68-cf3f-479f-bf39-992551d347bd)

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

### unemployment-ministerial-decree-1991 p-5ef66dabc9e8818e18945b72 (context by lk-5c3def68-cf3f-479f-bf39-992551d347bd)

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


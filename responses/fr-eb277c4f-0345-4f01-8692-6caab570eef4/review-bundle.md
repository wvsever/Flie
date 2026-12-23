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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 }
]
```

## lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc

- inputSha256: `d134ed67b8f16ac64fc1c6108de2957ebebb024cffca40fc1912ddad35fd288e`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-71afdcd8107556b947b27397 (cited), unemployment-ministerial-decree-1991/p-bd2499c88bd94b78f54ae8fa (cited), unemployment-ministerial-decree-1991/p-873a4c4b5be6bfdd6850d57d (context), unemployment-ministerial-decree-1991/p-77ad4d0ba566a69524b338fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc","kind":"definition","title":"Temporary unemployment benefit is based on the average daily wage for the current work cycle (ministerial decree of 26 November 1991, art. 66)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus."},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"Voor de volledig werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt het (gemiddeld dagloon, waarop hij normaal recht had op het einde van de recentste ononderbroken periode van tenminste vier weken tijdens dewelke hij in dienst was bij dezelfde werkgever)."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"Bij gebrek aan loon in de zin van § 1, of ingeval het loon lager is dan het referteloon bedoeld in artikel 5, wordt de werkloosheidsuitkering berekend op basis van dat referteloon."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :"},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"een deeltijdse werknemer betreft die overeenkomstig artikel 104, § 1bis, van het koninklijk besluit een inkomensgarantie-uitkering geniet;"},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"deeltijdse werknemer met behoud van rechten betreft."}],"actor":{"text":"The unemployment authorities that set the benefit of a temporarily unemployed worker.","evidenceIds":["e1"]},"action":{"text":"Take as the basis the average daily wage to which the worker would be entitled for the current work cycle.","evidenceIds":["e1"]},"conditions":[{"text":"Where art. 65 applies, the basis is the average daily wage to which the worker was normally entitled at the end of the most recent uninterrupted period of at least four weeks with the same employer. Without such a wage, or if it is lower than the reference wage of art. 5, the reference wage applies.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The wage of art. 65 applies instead for a worker who resumed work after 30 June 2000 and was at least 45 at that time, unless the wage for the current work cycle is higher than the wage that previously served as the basis.","evidenceIds":["e4","e5"]},{"text":"The wage of art. 65 also applies to a part-time worker who receives an income guarantee benefit under art. 104, § 1bis, of the royal decree and to a part-time worker who keeps rights.","evidenceIds":["e4","e6","e7"]}],"quantities":[{"text":"45 years of age at the resumption of work after 30 June 2000.","evidenceIds":["e5"]}],"limitations":["Ministerial decree of 26 November 1991, read in the archived Justel consolidation updated to 23 October 2026. The Gazette text, later amendments and the transitional rules of the Act of 18 July 2025 were not checked.","Art. 67 defines how the average daily wage is calculated for each pay system; that calculation, the wage ceilings, percentages and indexation are not covered here.","The benefit is set by the National Employment Office; an employer does not calculate it.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-5c3def68-cf3f-479f-bf39-992551d347bd

- inputSha256: `c003cfa510a8041009e6eed6971a69afc623f8581c1724b35eaa2dec38aedc3c`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-a48fb51e73bd2e797c703259 (context), unemployment-ministerial-decree-1991/p-4433ffbb6664d45953b28a42 (cited), unemployment-ministerial-decree-1991/p-5ef66dabc9e8818e18945b72 (context), unemployment-royal-decree-1991/p-109c529bb8b4abe95b4dc4da (context), unemployment-royal-decree-1991/p-4119770423d9dea987d8737e (cited), unemployment-royal-decree-1991/p-52a91765ccd37ac7ec2641ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c3def68-cf3f-479f-bf39-992551d347bd","kind":"deadline","title":"Dossier for temporary unemployment benefit must reach the unemployment office within two months (ministerial decree of 26 November 1991, art. 92, § 2)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"§ 2. Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :\n1° in geval van volledige werkloosheid, de dag volgend op de eerste dag waarvoor de uitkeringen worden aangevraagd;\n2° in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"In afwijking van het eerste lid, 2°, moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133, § 1, 4°, [3 b) of]3 d), van het koninklijk besluit."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"b) bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S, bedoeld in artikel 99;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"d) bij de eerste dag tijdelijke werkloosheid gelegen in elke periode van 1 oktober tot 30 september van het daarop volgende jaar, indien de werknemer een hogere uitkering wenst te bekomen; de aanvraag die uitsluitend valt onder de toepassing van deze littera [11 , en in voorkomend geval onder de toepassing van littera b),]11 wordt ambtshalve door de uitbetalingsinstelling ingediend;"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"§ 5. Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in § 2, eerste lid, of § 3, kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met één maand verlengd."},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"§ 4. Wanneer de uitbetalingsinstelling bij de indiening bedoeld in de vorige paragrafen vaststelt dat er ingevolge blijvende onmogelijkheid geen volledig dossier zal kunnen ingediend worden, deelt zij dit aan het werkloosheidsbureau mee, vergezeld van het bewijs van de redenen van de blijvende onmogelijkheid."},{"id":"e9","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat hij de nodige onderzoekingen heeft laten verrichten; het dossier wordt voor de toepassing van de artikelen 95 of 96 beschouwd als volledig."}],"actor":{"text":"The payment institution that files the dossier with the competent unemployment office.","evidenceIds":["e1"]},"action":{"text":"Has the dossier with an application for temporary unemployment benefit reach the unemployment office within two months.","evidenceIds":["e2"]},"exceptions":[{"text":"Three years where the application falls under art. 133, § 1, 4°, b) or d), of the royal decree: a changed factor Q or S, or a higher benefit for a period from 1 October to 30 September. The payment institution files applications based only on these points of its own motion.","evidenceIds":["e3","e4","e5"]},{"text":"Six months where the unemployment is the direct or indirect result of a strike or lock-out.","evidenceIds":["e6"]},{"text":"If the payment institution finds that it cannot file a complete dossier within the period of § 2, first paragraph, or § 3, it may within that period notify the office of the identity of the worker and the date from which benefits are requested. The period is then extended by one month (§ 5).","evidenceIds":["e7"]},{"text":"Where the payment institution reports, with proof of the reasons, that a complete dossier is permanently impossible and the director accepts this, the director decides after investigation and the dossier counts as complete for arts. 95 and 96 (§ 4).","evidenceIds":["e8","e9"]}],"timing":[{"text":"The periods of two months, three years and six months start on the first day of the month following the month for which benefits are requested.","evidenceIds":["e2","e3","e6"]}],"quantities":[{"text":"Two months; three years; six months; an extension of one month.","evidenceIds":["e2","e3","e6","e7"]}],"limitations":["Ministerial decree of 26 November 1991, read in the archived Justel consolidation updated to 23 October 2026. The Gazette text, later amendments and the transitional rules of the Act of 18 July 2025 were not checked.","This period binds the payment institution, not the employer. The electronic declarations and documents of the employer have their own rules, which are not covered here.","Art. 133 of the royal decree also exists in a version for the Flemish Region; points b) and d) were found to be the same there.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34

- inputSha256: `1f47a3c4c7ae98a8190d24c06d8bfbcc9ea69990e2b885dc0e6131d1f4ca1601`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-4433ffbb6664d45953b28a42 (context), unemployment-ministerial-decree-1991/p-5ef66dabc9e8818e18945b72 (cited), unemployment-ministerial-decree-1991/p-114333a0e050918ec60f96d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34","kind":"deadline","title":"An incomplete unemployment dossier sent back with form C51 must be completed within one month (ministerial decree of 26 November 1991, art. 93)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"§ 2. Indien het dossier onvolledig is, zendt het werkloosheidsbureau het dossier terug naar de uitbetalingsinstelling vergezeld van een formulier \" terugzending van het dossier \" C 51 vermeldend alle ontbrekende stukken en inlichtingen."},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"Het dossier moet behoorlijk aangevuld op het werkloosheidsbureau toekomen, vergezeld van het formulier C 51, binnen een termijn van één maand ingaand de dag volgend op deze waarop het werkloosheidsbureau het dossier terugzond."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"§ 3. Wanneer de uitbetalingsinstelling onmogelijk het dossier kan vervolledigen binnen de termijn bedoeld in § 2, zendt ze het onvolledig dossier binnen die termijn terug naar het werkloosheidsbureau vergezeld van het bewijs van de redenen van onmogelijkheid."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"Wanneer de directeur erkent dat het tijdelijk onmogelijk is het dossier te vervolledigen, zendt hij het opnieuw terug naar de uitbetalingsinstelling en kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending."},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat de nodige onderzoekingen heeft laten verrichten."},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"Het laattijdig heringediende dossier dat op het werkloosheidsbureau toekomt vóór het einde van de vijfde maand volgend op de in artikel 92 vermelde indieningstermijnen, wordt als tijdig heringediend beschouwd indien de redenen van onmogelijkheid door de directeur worden erkend."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"De laatste dag van deze herindieningstermijn mag echter niet gelegen zijn vóór de laatste dag van de termijn bedoeld in artikel 92, § 2."}],"actor":{"text":"The payment institution to which the unemployment office sends back an incomplete dossier with form C51 listing all missing documents and information.","evidenceIds":["e1"]},"action":{"text":"Has the completed dossier reach the unemployment office, with the form C51, within one month.","evidenceIds":["e2"]},"exceptions":[{"text":"If the payment institution cannot complete the dossier in time, it sends the incomplete dossier back within that period with proof of the reasons. If the director accepts that completion is temporarily impossible, a further two months are granted from the day after the dossier is sent back again.","evidenceIds":["e3","e4"]},{"text":"If the director accepts that completion is permanently impossible, the director decides on the right to benefits after the necessary investigations.","evidenceIds":["e5"]},{"text":"A dossier re-filed late that arrives before the end of the fifth month after the filing periods of art. 92 counts as filed in time if the director accepts the reasons for the impossibility.","evidenceIds":["e6"]}],"timing":[{"text":"One month from the day after the day on which the unemployment office sent the dossier back.","evidenceIds":["e2"]},{"text":"The last day of that period may not fall before the last day of the period of art. 92, § 2.","evidenceIds":["e7"]}],"quantities":[{"text":"One month; a further two months; the end of the fifth month.","evidenceIds":["e2","e4","e6"]}],"limitations":["Ministerial decree of 26 November 1991, read in the archived Justel consolidation updated to 23 October 2026. The Gazette text, later amendments and the transitional rules of the Act of 18 July 2025 were not checked.","The rule binds the payment institution and the unemployment office. It gives an employer no direct duty.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-5eb18683-842c-4bc0-a9fe-06a311b0a502

- inputSha256: `66e34bf0a348ba64406d20bf150f93faaf765a3ec3b710dbd3639845e8e843e3`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-7b7b4e6eb61a3da721b2ce49 (cited), labour-act-1971/p-3263da25f47b8d74d8508dc5 (cited), labour-act-1971/p-9ff48c2827cfa21a54d20e86 (cited), labour-act-1971/p-abb8772fdeca0eb1eabd55b5 (context), labour-act-1971/p-a456173ae86363327de67984 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5eb18683-842c-4bc0-a9fe-06a311b0a502","kind":"financial","title":"Child performers: the applicant pays the child's cash pay into an individual savings account in the child's name by the fourth working day of the next month (Labour Act art. 7.13)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3263da25f47b8d74d8508dc5","quote":"Het loon in geld van het kind, bedoeld bij artikel 7.12 moet door de bij artikel 7.6 bedoelde aanvrager van de individuele afwijking, gestort worden op een geïndividualiseerde spaarrekening op naam van het kind bij een financiële instelling. De intrest wordt gekapitaliseerd. Elke andere betalingswijze is nietig."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-7b7b4e6eb61a3da721b2ce49","quote":"1.1. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind ontvangt overeenkomstig de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-7b7b4e6eb61a3da721b2ce49","quote":"1.2. het geld of de in geld waardeerbare voordelen dat het kind, zijn vader, moeder of voogd ontvangt in strijd met de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-7b7b4e6eb61a3da721b2ce49","quote":"1.3. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind, zijn vader, moeder of voogd ontvangt ingevolge het verrichten van arbeid door het kind, verboden op grond van artikel 7.1 of ingevolge het uitvoeren van een werkzaamheid door het kind waarvoor geen individuele afwijking, zoals bedoeld bij artikel 7.2 werd toegestaan."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-7b7b4e6eb61a3da721b2ce49","quote":"Onverminderd de bepalingen van de artikelen 7.13 en 7.14 is de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers van overeenkomstige toepassing op het in 1 bedoelde loon van het kind."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-9ff48c2827cfa21a54d20e86","quote":"Buiten het loon in geld of de in geld waardeerbare voordelen bedoeld bij artikel 7.12, mogen naar aanleiding van het uitvoeren van een werkzaamheid door het kind, enkel de gebruikelijke geschenken worden gegeven, mits deze aan de leeftijd, de ontwikkeling en de vorming van het kind zijn aangepast."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3263da25f47b8d74d8508dc5","quote":"Over deze geïndividualiseerde spaarrekening, zowel wat de hoofdsom als de intresten betreft, mag niet worden beschikt door een ander persoon dan de titularis."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-3263da25f47b8d74d8508dc5","quote":"Onverminderd het bepaalde in de wet van 30 april 1958 betreffende de handelingsbekwaamheid van de minderjarige voor sommige spaarverrichtingen, kan de Koning de gevallen, de voorwaarden en nadere regelen bepalen waaronder de vader, de moeder of de voogd geld kunnen afhalen van deze geïndividualiseerde spaarrekening, enkel in het belang van het kind."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3263da25f47b8d74d8508dc5","quote":"Dit loon moet uiterlijk uitbetaald worden op de vierde werkdag van de maand volgend op de maand waarin de werkzaamheid door het kind werd uitgevoerd."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-3263da25f47b8d74d8508dc5","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"The applicant for the individual derogation referred to in art. 7.6 (Labour Act art. 7.13, 1).","evidenceIds":["e1"]},"action":{"text":"Pays the child's cash pay into an individualised savings account in the child's name at a financial institution, with capitalised interest. Any other way of payment is void.","evidenceIds":["e1"]},"conditions":[{"text":"Treated as pay: money or benefits in money terms that the child is entitled to or receives in accordance with art. 7.13, 1, for an art. 7.2 activity with an individual derogation (art. 7.12, 1.1); what the child, father, mother or guardian receives in breach of art. 7.13, 1, for such an activity (1.2); and what the child is entitled to, or the child, father, mother or guardian receives, for labour prohibited by art. 7.1 or for an activity without the individual derogation of art. 7.2 (1.3).","evidenceIds":["e2","e3","e4"]},{"text":"The Wage Protection Act of 12 April 1965 applies by analogy to that pay, without prejudice to arts. 7.13 and 7.14.","evidenceIds":["e5"]},{"text":"Besides that pay only customary gifts may be given on the occasion of the activity, provided they suit the age, development and education of the child (art. 7.14).","evidenceIds":["e6"]}],"exceptions":[{"text":"Nobody but the account holder may dispose of the account, principal or interest. Without prejudice to the Act of 30 April 1958 on the capacity of minors for certain savings operations, the King may determine the cases, conditions and rules under which the father, mother or guardian may withdraw money, solely in the child's interest (art. 7.13, 3).","evidenceIds":["e7","e8"]}],"timing":[{"text":"At the latest on the fourth working day of the month after the month in which the child carried out the activity.","evidenceIds":["e9"]},{"text":"Inserted by the Act of 5 August 1992, in force from 1 February 1993 according to the consolidation note.","evidenceIds":["e10"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Later amendments were not checked, and the inserting Act of 5 August 1992 was read only through the consolidation notes; whether the text is unchanged on the date of use is UNKNOWN.","Ordinary construction labour is not in the list of art. 7.2. The list does include recordings and photo sessions for advertising (1.2 and 1.3), so a company in any sector that organises such an activity with a child can fall under this rule.","Royal rules under art. 7.13, 3, on withdrawals by a parent or guardian were not found in the archive; whether they exist is UNKNOWN. The Act of 30 April 1958 is archived and has its own rules for minors' savings books; how they work together with art. 7.13, 3, is not decided here.","Art. 7.13, 1, names only the applicant for the derogation as payer. Who must pay in this way where no derogation was applied for is not stated in the article.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8

- inputSha256: `3cb92dea0981a38e41cfc10c067707a08b80ac0c698d72e0ec978d12465c4de1`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-f1b8c62efd02123abf4c32cf (context), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8","kind":"reference","title":"Labour Act art. 4: the King may extend or disapply the provisions named in art. 3, on a proposal of the joint committees and after advice of the National Labour Council","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen."}],"actor":{"text":"The King, on a proposal of the competent joint committees and after advice of the National Labour Council.","evidenceIds":["e1"]},"action":{"text":"May declare the provisions named in art. 3, if necessary under conditions he sets, wholly or partly applicable to the workers named in that article, or not applicable to workers who fall under them.","evidenceIds":["e1"]},"conditions":[{"text":"Where the National Labour Council performs the task given to the joint committees, it deliberates and decides validly only if at least half of the employer members and half of the worker members are present; only the representatives of employers and workers have a decisive vote; the proposal must also be adopted unanimously.","evidenceIds":["e2"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Later amendments were not checked, and the inserting Act of 5 August 1992 was read only through the consolidation notes; whether the text is unchanged on the date of use is UNKNOWN.","This is a power of the King. The article itself exempts no employer or worker; an exemption or extension needs a royal decree. Royal decrees under art. 4 were not found in the archive; which exist is UNKNOWN.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-830a6449-8678-4c52-84fc-25b64953de63

- inputSha256: `37301a514b8cdec9585d1e4a9ea0c564826aeccb35589468f095484e2e34440b`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-114333a0e050918ec60f96d0 (context), unemployment-ministerial-decree-1991/p-0ac04d47e12198612b14d4dc (cited), unemployment-ministerial-decree-1991/p-1673668ef490b1c9506693d0 (context), unemployment-ministerial-decree-1991/p-a48fb51e73bd2e797c703259 (context), unemployment-ministerial-decree-1991/p-4433ffbb6664d45953b28a42 (cited), unemployment-ministerial-decree-1991/p-5ef66dabc9e8818e18945b72 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-830a6449-8678-4c52-84fc-25b64953de63","kind":"deadline","title":"Start date of unemployment benefits by date of arrival of the dossier (ministerial decree of 26 November 1991, art. 95)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag wanneer :\n1° het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, § 2, of artikel 93;\n2° het onvolledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, § 2, en artikel 93 en de directeur erkent dat het blijvend onmogelijk is het te vervolledigen."},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"Het recht op uitkeringen wordt toegekend vanaf de datum waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :\n1° de termijnen bepaald in artikel 92, § 2, of artikel 93 niet worden nageleefd;\n2° de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-0ac04d47e12198612b14d4dc","quote":"In afwijking van het tweede lid wordt het recht op uitkeringen toegekend vanaf de datum waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92, § 2, wanneer :\n1° het volledig dossier toekomt op het werkloosheidsbureau binnen de termijn bepaald in artikel 93;\n2° de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat hij de nodige onderzoekingen heeft laten verrichten; het dossier wordt voor de toepassing van de artikelen 95 of 96 beschouwd als volledig."},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"§ 5. Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in § 2, eerste lid, of § 3, kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met één maand verlengd."},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"Wanneer de directeur erkent dat het tijdelijk onmogelijk is het dossier te vervolledigen, zendt hij het opnieuw terug naar de uitbetalingsinstelling en kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-5ef66dabc9e8818e18945b72","quote":"Het laattijdig heringediende dossier dat op het werkloosheidsbureau toekomt vóór het einde van de vijfde maand volgend op de in artikel 92 vermelde indieningstermijnen, wordt als tijdig heringediend beschouwd indien de redenen van onmogelijkheid door de directeur worden erkend."}],"actor":{"text":"The unemployment office that grants the right to benefits.","evidenceIds":["e1"]},"action":{"text":"Grants benefits from the date of the application, from the date on which the complete dossier arrives, or from the date on which a late incomplete dossier arrived, depending on the case of art. 95.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"From the date of the application, art. 95, first paragraph, lists: 1° the complete dossier arrives within the periods of art. 92, § 2, or art. 93; 2° the incomplete dossier arrives within the periods of art. 92, § 2, and art. 93 and the director accepts that it is permanently impossible to complete it.","evidenceIds":["e1"]},{"text":"From the date on which the complete dossier arrives, the second paragraph lists: 1° the periods of art. 92, § 2, or art. 93 are not observed; 2° the director does not accept that completion is temporarily or permanently impossible.","evidenceIds":["e2"]},{"text":"By derogation from the second paragraph, from the date on which the incomplete dossier arrived outside the period of art. 92, § 2, the third paragraph lists: 1° the complete dossier arrives within the period of art. 93; 2° the director accepts that completion is permanently impossible.","evidenceIds":["e3"]}],"exceptions":[{"text":"A dossier counts as complete for art. 95 where the director accepted a permanent impossibility (art. 92, § 4). The filing period is one month longer after timely notice (art. 92, § 5). Under art. 93, § 3, two further months may be granted and a dossier re-filed late may count as filed in time.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Ministerial decree of 26 November 1991, read in the archived Justel consolidation updated to 23 October 2026. The Gazette text, later amendments and the transitional rules of the Act of 18 July 2025 were not checked.","Art. 95 numbers its cases without a connecting word. Whether the numbered cases of one paragraph are alternatives or must be met together is not said in the text and stays UNKNOWN.","The article gives an employer no duty.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-883752e0-a43d-432d-a5b7-f221dab1f76e

- inputSha256: `114ececa033392624f7961bd9b5808149cfeabd2b38abcdce3143d3bc15aab66`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-45521bacb179f4b394b39679 (context), labour-act-1971/p-0ec5088b892517cd43f0ded6 (cited), labour-act-1971/p-0f07f6c1861030e82e10e41e (cited), labour-act-1971/p-89d4f0389f29a19cc1a11f78 (context), labour-act-1971/p-9f7469cc6cb38d950e3de93f (cited), labour-act-1971/p-6b4a079e62415b622caf782f (cited), labour-act-1971/p-0e1bab590e7724cb8fa67aa9 (context), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (cited), labour-act-1971/p-5d0a561bb84f5e46f9d4566b (cited), labour-act-1971/p-732901de47fb9a9845ea42ae (context), child-labour-royal-decree-1993-03-11/p-5fe4bb79acde3f694333660d (context), child-labour-royal-decree-1993-03-11/p-83f6a430b33e49b7513b26d9 (cited), child-labour-royal-decree-1993-03-11/p-88a96e1039107eb6fb63bc67 (context), labour-act-1971/p-abb8772fdeca0eb1eabd55b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-883752e0-a43d-432d-a5b7-f221dab1f76e","kind":"prohibition","title":"Children may not perform an art. 7.2 activity before the applicant has a written individual derogation (Labour Act arts. 7.6 to 7.10)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0ec5088b892517cd43f0ded6","quote":"Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-9f7469cc6cb38d950e3de93f","quote":"De aanvraag tot het bekomen van een individuele afwijking kan enkel ingediend worden door een natuurlijke persoon die in België zijn woonplaats heeft en die de verantwoordelijkheid heeft voor het organiseren van een activiteit in het kader waarvan het kind een in artikel 7.2 bedoelde werkzaaheid zal uitvoeren."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-1c1aa5f9cdfd7bbb7db4ce61","quote":"Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :\n1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :\na) toneel, opera, operette, ballet of circus;\nb) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;\n1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;\n1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;\n1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-1c1aa5f9cdfd7bbb7db4ce61","quote":"De Koning kan, bij een in Ministerraad overlegd besluit, de opsomming van de gevallen waarin individuele afwijkingen kunnen worden toegestaan beperken of uitbreiden."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-6b4a079e62415b622caf782f","quote":"Een individuele afwijking kan enkel toegestaan worden nadat de schriftelijke aanvraag aan een onderzoek werd onderworpen.\n2. De individuele afwijking kan enkel schriftelijk worden toegestaan."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-5d0a561bb84f5e46f9d4566b","quote":"1.1. de persoon die de individuele afwijking aanvraagt zich ertoe verbindt erop toe te zien dat het uitvoeren van de bij artikel 7.2 bedoelde werkzaamheid, waarvoor de afwijking aangevraagd wordt, geen nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit niet in gevaar brengt en niet schadelijk is voor enig aspect van zijn welzijn;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-5d0a561bb84f5e46f9d4566b","quote":"1.2. de vader, moeder of de voogd, voorafgaand hun schriftelijke toelating geven voor het uitvoeren van deze werkzaamheid;\n1.3. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende algemene voorwaarden die de Koning kan bepalen voor het uitvoeren van deze werkzaamheid, na te leven;\n1.4. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende bijzondere voorwaarden die in de individuele afwijking kunnen bepaald worden voor het uitvoeren van deze werkzaamheid, na te leven."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-5d0a561bb84f5e46f9d4566b","quote":"Deze individuele afwijkingen worden maar toegestaan voor een bepaalde tijd en voor een bepaalde werkzaamheid."},{"id":"e9","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-83f6a430b33e49b7513b26d9","quote":"De individuele afwijkingen moeten aangevraagd worden op de daartoe bestemde formulieren uitgereikt door de Inspectie van de Sociale Wetten.\nHet behoorlijk ingevuld formulier moet bij de Inspectie van de Sociale Wetten - Centrale Brigade - toekomen uiterlijk één maand vóór de datum van de eerste werkzaamheid, hetzij bij overhandiging tegen ontvangstbewijs, hetzij bij een ter post aangetekende brief, hetzij bij fax.\nAls bijlage bij dit formulier voegt de aanvrager :\n- de schriftelijke toelating van de vader, de moeder, of de voogd van het kind;\n- het advies van het schoolhoofd van de school waar het kind is ingeschreven wanneer schoolverzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren; dit advies moet onder meer betrekking hebben op de weerslag van de werkzaamheden op de schoolprestaties van het kind."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-0f07f6c1861030e82e10e41e","quote":"De schriftelijke individuele afwijking die de aanvrager ontvangen heeft van de bevoegde ambtenaar moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-0ec5088b892517cd43f0ded6","quote":"De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens één maand, te rekenen van de indiening van de geldige aanvraag."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-0ec5088b892517cd43f0ded6","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Anyone who has or lets a child carry out an activity referred to in art. 7.2. The derogation can be requested only by a natural person who has their domicile in Belgium and is responsible for organising the activity (art. 7.6).","evidenceIds":["e1","e2"]},"action":{"text":"Must not have or let the child carry out the activity before the applicant has obtained a written individual derogation from the competent official.","evidenceIds":["e1"]},"conditions":[{"text":"Individual derogations are possible only for the listed activities: performances of a cultural, scientific, educational or artistic kind, image or sound recordings and live broadcasts, photo sessions (recordings, broadcasts and photo sessions whether or not for advertising), and fashion shows and presentations of clothing collections (art. 7.2, 1). The King may restrict or extend that list by a decree deliberated in the Council of Ministers (art. 7.2, 2).","evidenceIds":["e3","e4"]},{"text":"The derogation is given only after a written request has been examined and only in writing (art. 7.7, 1 and 2).","evidenceIds":["e5"]},{"text":"It is given only if the applicant undertakes to safeguard the development, integrity and well-being of the child and to observe the general and special conditions, and the father, mother or guardian has given written permission beforehand; it covers a fixed period and a specified activity (art. 7.3).","evidenceIds":["e6","e7","e8"]},{"text":"The request is made on the form of the Inspectorate of Social Laws, with the written permission of the father, mother or guardian and, where absence from school is indispensable, the advice of the head teacher (royal decree of 11 March 1993, art. 6).","evidenceIds":["e9"]},{"text":"During the activity the applicant, or the person the applicant has designated for it, shows the written derogation on request to judicial police officers or the persons referred to in art. 49 (art. 7.10).","evidenceIds":["e10"]}],"timing":[{"text":"The completed form must arrive at the latest one month before the date of the first activity (royal decree of 11 March 1993, art. 6).","evidenceIds":["e9"]},{"text":"The competent official, not the applicant, must reply within at most one month from the filing of the valid request (art. 7.9).","evidenceIds":["e11"]},{"text":"Art. 7.9 was inserted by the Act of 5 August 1992, in force from 1 February 1993 according to the consolidation note.","evidenceIds":["e12"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Later amendments were not checked, and the inserting Act of 5 August 1992 was read only through the consolidation notes; whether the text is unchanged on the date of use is UNKNOWN.","Ordinary construction labour is not in the list of art. 7.2. The list does include recordings and photo sessions for advertising (1.2 and 1.3), so a company in any sector that organises such an activity with a child can fall under this rule.","No royal decree under art. 7.2, 2, that restricts or extends the list of activities was found in the archive; whether one exists is UNKNOWN.","The royal decree of 11 March 1993 on child labour was read in the archived Justel text updated to 15 June 1999; later changes, including the present name of the competent service, were not checked.","The Child Labour Advisory Council (art. 7.7, 3 to 5) advises the Minister and the official; its advice is no condition that the applicant must meet.","Light work by minors aged fifteen under art. 7.15 is a separate regime and is not covered here.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0

- inputSha256: `f15e4a95be7fd5a5fe7a3d9c8e94d0e769fc95e219b5ac3474ff04b63bdbf025`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-a71f82bd3849de776a360dda (context), unemployment-ministerial-decree-1991/p-b98241ff51f7bb12884055a5 (cited), unemployment-ministerial-decree-1991/p-ad94885eadd790de933548ef (context), unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-295a6f0470d923c044599f68 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0","kind":"obligation","title":"Unemployed worker completes and signs the paper control card and hands it over at the earliest at the end of the month (ministerial decree of 26 November 1991, art. 41)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De volledig werkloze die opteert voor deze elektronische techniek, dient deze keuze elektronisch via de daartoe door de Rijksdienst ter beschikking gestelde toepassing te bevestigen. Door deze keuze kunnen de verplichtingen bedoeld in artikel 71, eerste lid, enkel nog elektronisch worden voldaan."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e6","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:"},{"id":"e7","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6°, door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht."},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ce4dbde25e4ffa6388fe6d64","quote":"Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven."}],"actor":{"text":"An unemployed worker who uses a paper control card.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Completes the card in accordance with the instructions of the National Employment Office, signs it and hands it to the payment institution.","evidenceIds":["e4"]},"conditions":[{"text":"States their identity and the month on the card, unless the payment institution or the employer has already filled these in.","evidenceIds":["e1"]}],"exceptions":[{"text":"Since 1 January 2025 a temporarily unemployed worker who claims benefits under arts. 106, 107 or 108 of the royal decree must meet the obligations of art. 71 through an electronic application (art. 71ter, § 4). Until 30 June 2025 paper use remained possible on conditions; the Minister could move that date to 31 December 2025 at the latest.","evidenceIds":["e2","e5","e6","e7"]},{"text":"A fully unemployed person who chose the electronic application meets the obligations of art. 71 only electronically (art. 71ter, § 1). Entries in the application count as entries on the control card, and confirmation is possible from the penultimate working day of the month, with exceptions (§ 2).","evidenceIds":["e3","e8","e9"]},{"text":"The royal decree of 9 July 2024 does not apply to employers and workers under the joint committee for sheltered workshops, social workshops and tailored-work companies.","evidenceIds":["e10"]}],"timing":[{"text":"Identity and month: at the latest on the first effective day of unemployment of the month.","evidenceIds":["e1"]},{"text":"Handing over the card: at the earliest at the end of the month. The article sets no final date.","evidenceIds":["e4"]}],"limitations":["Ministerial decree of 26 November 1991, read in the archived Justel consolidation updated to 23 October 2026. The Gazette text, later amendments and the transitional rules of the Act of 18 July 2025 were not checked.","For a temporarily unemployed construction worker the electronic application, not this article, is the starting point since 1 January 2025. Whether the Minister moved the transitional date of 30 June 2025 was not found and stays UNKNOWN.","Art. 40 leaves the model and content of the card to the National Employment Office; its instructions were not read.","The duty rests on the worker.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-b740989b-154d-4f4b-aef6-7ffb31326279

- inputSha256: `e33c6abd22cc968932d0024d36158d289484ffd31feb2fc16e9ae0fe90a853e9`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0f07f6c1861030e82e10e41e (context), labour-act-1971/p-abb8772fdeca0eb1eabd55b5 (cited), labour-act-1971/p-7b7b4e6eb61a3da721b2ce49 (context), labour-act-1971/p-0e1bab590e7724cb8fa67aa9 (context), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (cited), labour-act-1971/p-5d0a561bb84f5e46f9d4566b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b740989b-154d-4f4b-aef6-7ffb31326279","kind":"prohibition","title":"Intermediaries may not promote child performances for which no individual derogation is requested (Labour Act art. 7.11)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-abb8772fdeca0eb1eabd55b5","quote":"Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-1c1aa5f9cdfd7bbb7db4ce61","quote":"Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :\n1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :\na) toneel, opera, operette, ballet of circus;\nb) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;\n1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;\n1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;\n1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-abb8772fdeca0eb1eabd55b5","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Anyone acting as intermediary or broker, whether or not for payment.","evidenceIds":["e1"]},"action":{"text":"Must not make proposals, perform legal acts or advertise in order to promote or help bring about art. 7.2 activities for which no individual derogation is requested.","evidenceIds":["e1"]},"conditions":[{"text":"The activities are those listed in art. 7.2, 1, which include recordings and photo sessions for advertising.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by the Act of 5 August 1992, in force from 1 February 1993 according to the consolidation note.","evidenceIds":["e3"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Later amendments were not checked, and the inserting Act of 5 August 1992 was read only through the consolidation notes; whether the text is unchanged on the date of use is UNKNOWN.","Ordinary construction labour is not in the list of art. 7.2. The list does include recordings and photo sessions for advertising (1.2 and 1.3), so a company in any sector that organises such an activity with a child can fall under this rule. It must then act as intermediary or broker for the activity; ordinary advertising for its own business is not addressed by art. 7.11.","No royal decree under art. 7.2, 2, that restricts or extends the list of activities was found in the archive; whether one exists is UNKNOWN.","The trigger is that no derogation is requested. The separate prohibition of art. 7.9 concerns performance before the derogation has been obtained.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-ecb35ede-df15-407e-b77d-40b916fa75a4

- inputSha256: `78a68f37cef1832565ee5d8a5a3e5fc53d0d6cfe232fa5f84a53f36348b5484e`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-6b4a079e62415b622caf782f (context), labour-act-1971/p-45521bacb179f4b394b39679 (cited), labour-act-1971/p-0ec5088b892517cd43f0ded6 (context), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (context), labour-act-1971/p-5d0a561bb84f5e46f9d4566b (cited), labour-act-1971/p-732901de47fb9a9845ea42ae (cited), labour-act-1971/p-89d4f0389f29a19cc1a11f78 (context), child-labour-royal-decree-1993-03-11/p-f3efabc928c4d3c599621315 (context), child-labour-royal-decree-1993-03-11/p-92b5173d1902ce9781b8aa53 (cited), child-labour-royal-decree-1993-03-11/p-2963a3cf06d5e994133f8329 (cited), child-labour-royal-decree-1993-03-11/p-1a55b4465805b327a3a6bfe7 (cited), child-labour-royal-decree-1993-03-11/p-5fe4bb79acde3f694333660d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ecb35ede-df15-407e-b77d-40b916fa75a4","kind":"obligation","title":"Individual derogations for child performers set additional special conditions (Labour Act art. 7.8)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"In de individuele afwijking bepaalt de bevoegde ambtenaar bijkomende bijzondere voorwaarden voor het uitvoeren van de werkzaamheden bedoeld bij artikel 7.2."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2. Deze bijkomende bijzondere voorwaarden hebben onder meer betrekking op :\n2.1. het geheel van de voorwaarden in verband met het aanvangs- en het einduur, de duur en de frequentie van de werkzaamheden waarvoor een individuele afwijking kan worden toegestaan, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede in verband met de reistijden;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.2. de begeleiding en de opvang van het kind tijdens deze werkzaamheden, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede tijdens de reistijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"een individuele afwijking kan enkel worden toegestaan indien een dergelijk verzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren en nadat daaromtrent het advies van het betrokken schoolhoofd werd ingewonnen;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.4. de verplichting om het kind een deskundigenonderzoek te laten ondergaan of een begeleiding te voorzien door een deskundige, inzonderheid wanneer de kans op het creëren van een zogenaamde kindster reëel is;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"het sluiten van de nodige verzekeringen;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.6. de maatregelen die de aanvrager moet treffen om te voorkomen dat het uitvoeren van de werkzaamheid waarvoor de individuele afwijking wordt toegestaan een nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit in gevaar brengt of schadelijk is voor enig aspect van zijn welzijn;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-45521bacb179f4b394b39679","quote":"2.7. de vaststelling van het feit of het kind al dan niet instemt met het uitvoeren van de werkzaamheid waarbij aan de mening van het kind passend belang wordt gehecht in overeenstemming met zijn leeftijd en rijpheid."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-5d0a561bb84f5e46f9d4566b","quote":"1.4. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende bijzondere voorwaarden die in de individuele afwijking kunnen bepaald worden voor het uitvoeren van deze werkzaamheid, na te leven."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-732901de47fb9a9845ea42ae","quote":"2. Voor werkzaamheden van een kind tot en met 6 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 19 uur.\n3. Voor werkzaamheden van een kind van 7 tot en met 11 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 22 uur.\n4. Voor werkzaamheden van een kind van 12 tot 15 jaar of dat nog onderworpen is aan de voltijdse leerplicht kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 23 uur."},{"id":"e11","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-92b5173d1902ce9781b8aa53","quote":"De maximumduur van de in artikel 1 bedoelde werkzaamheden wordt vastgesteld als volgt :\n- vier uren per dag voor werkzaamheden van kinderen tot en met 6 jaar;\n- zes uren per dag voor werkzaamheden van kinderen van 7 tot en met 11 jaar;\n- acht uren per dag voor werkzaamheden van kinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de vltijdse leerplicht."},{"id":"e12","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-2963a3cf06d5e994133f8329","quote":"Een half uur ononderbroken rust moet worden toegekend aan :\n- kinderen tot en met 6 jaar wanneer de werkzaamheden twee uren hebben geduurd;\n- kinderen van 7 tot en met 11 jaar wanneer de werkzaamheden drie uren hebben geduurd;\n- kinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht wanneer de werkzaamheden vier uren hebben geduurd; wanneer de werkzaamheden meer dan zes uren duren, moet een bijkomende rustperiode van een half uur worden gegeven.\n§ 2. In afwijking van § 1 kan de bevoegde ambtenaar bedoeld bij artikel 6 van dit besluit een andere spreiding van de rusttijden toestaan, op voorwaarde dat elke rusttijd minimum vijftien minuten duurt.\n§ 3. De tijd tussen de beëindiging en de hervatting van de werkzaamheid moet ten minste veertien achtereenvolgende uren bedragen."},{"id":"e13","sourceId":"child-labour-royal-decree-1993-03-11","passageId":"p-1a55b4465805b327a3a6bfe7","quote":"Kinderen tot en met 6 jaar mogen niet meer dan zes werkzaamheden in het totaal binnen die leeftijdscategorie uitvoeren.\nKinderen van 7 tot en met 11 jaar mogen niet meer dan twaalf werkzaamheden per jaar uitvoeren.\nKinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht mogen niet meer dan vierentwintig werkzaamheden per jaar uitvoeren.\n§ 2. In afwijking van § 1 kan de bevoegde ambtenaar bedoeld bij artikel 6 van dit besluit voor de kinderen van 7 tot 15 jaar, of die nog onderworpen zijn aan de voltijdse leerplicht, een groter aantal werkzaamheden per jaar toestaan voor de werkzaamheden bedoeld bij artikel 7.2.1.1.a en bij artikel 7.2.1.2. van de voormelde wet van 16 maart 1971 waneer zij geen reclamedoeleinden hebben, op voorwaarde dat :\n- de kinderen van 7 tot en met 11 jaar niet méér dan vierentwintig werkzaamheden per jaar uitvoeren;\n- de kinderen van 12 tot 15 jaar, of die nog onderworpen zijn aan de voltijdse leerplicht, niet méér dan zesendertig werkzaamheden per jaar uitvoeren.\nIn geen geval mogen de in de §§ 1 en 2 bedoelde werkzaamheden verricht worden gedurende méér dan vijf achtereenvolgende dagen zonder een onderbreking van minstens achtenveertig opeenvolgende uren in te lassen."}],"actor":{"text":"The competent official who grants an individual derogation for an art. 7.2 activity.","evidenceIds":["e1"]},"action":{"text":"Sets additional special conditions in the individual derogation for carrying out the activity.","evidenceIds":["e1"]},"conditions":[{"text":"Among other things on start and end times, duration and frequency, including preparation, waiting and rest times and travel times (2.1).","evidenceIds":["e2"]},{"text":"On supervision and care of the child during the activity, including preparation, waiting, rest and travel times (2.2).","evidenceIds":["e3"]},{"text":"On absence from school: a derogation can then be given only if the absence is indispensable for the activity and after the advice of the head teacher concerned (2.3).","evidenceIds":["e4"]},{"text":"On the obligation to have the child examined by an expert or to provide guidance by an expert, in particular where there is a real chance of creating a child star (2.4).","evidenceIds":["e5"]},{"text":"On taking out the necessary insurance (2.5).","evidenceIds":["e6"]},{"text":"On the measures the applicant must take to prevent the activity from harming the development, integrity or well-being of the child (2.6).","evidenceIds":["e7"]},{"text":"On establishing whether the child agrees to the activity, with appropriate weight given to the opinion of the child in accordance with its age and maturity (2.7).","evidenceIds":["e8"]},{"text":"The applicant must undertake to observe these special conditions (art. 7.3, 1.4).","evidenceIds":["e9"]}],"timing":[{"text":"Statutory time windows apply next to the special conditions: between 8 and 19 hours up to and including age 6, between 8 and 22 hours from age 7 to 11, and between 8 and 23 hours from age 12 to 15 or while subject to full-time compulsory education (art. 7.4, 2 to 4).","evidenceIds":["e10"]}],"quantities":[{"text":"General maximum duration per day: four hours up to and including age 6, six hours from age 7 to 11, eight hours from age 12 to 15 or while subject to full-time compulsory education (royal decree of 11 March 1993, art. 2).","evidenceIds":["e11"]},{"text":"General rest: an uninterrupted half hour after two, three or four hours of activity for these age groups, a further half hour for the oldest group when the activity lasts more than six hours, and at least fourteen consecutive hours between end and resumption; the official may allow another spread of rest times if each lasts at least fifteen minutes (art. 3).","evidenceIds":["e12"]},{"text":"General frequency: at most six activities in total up to and including age 6, twelve a year from age 7 to 11 and twenty-four a year for the oldest group; under art. 4, § 2, the official may allow up to twenty-four and thirty-six a year for certain activities without advertising purposes; never more than five consecutive days without a break of at least forty-eight consecutive hours (art. 4).","evidenceIds":["e13"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Later amendments were not checked, and the inserting Act of 5 August 1992 was read only through the consolidation notes; whether the text is unchanged on the date of use is UNKNOWN.","Ordinary construction labour is not in the list of art. 7.2. The list does include recordings and photo sessions for advertising (1.2 and 1.3), so a company in any sector that organises such an activity with a child can fall under this rule.","The royal decree of 11 March 1993 on child labour was read in the archived Justel text updated to 15 June 1999; later changes, including the present name of the competent service, were not checked.","The list in art. 7.8, 2, is not exhaustive (\"onder meer\").","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-71afdcd8107556b947b27397 (cited by lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc)

```text
Art. 65. § 1. Voor de volledig werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt het (gemiddeld dagloon, waarop hij normaal recht had op het einde van de recentste ononderbroken periode van tenminste vier weken tijdens dewelke hij in dienst was bij dezelfde werkgever). <MB 2003-01-10/34, art. 5, 061; Inwerkingtreding : 01-01-2003>
(Tweede en derde lid opgeheven). <MB 2008-01-15/31, art. 1, 085; Inwerkingtreding : 01-02-2008>
§ 2. (Bij gebrek aan loon in de zin van § 1, of ingeval het loon lager is dan het referteloon bedoeld in artikel 5, wordt de werkloosheidsuitkering berekend op basis van dat referteloon.) <MB 1995-11-30/32, art. 8, 028; Inwerkingtreding : 01-01-1996>
Voor de werknemer die, op het tijdstip waarop hij volledig werkloos wordt gesteld, onderbrekingsuitkeringen geniet ten gevolge van de onderbreking van zijn beroepsloopbaan of de vermindering van de arbeidsprestaties, wordt voor de toepassing van § 1 rekening gehouden met het loon dat hij zou verdiend hebben, indien hij zijn beroepsloopbaan niet onderbroken had of zijn arbeidsprestaties niet verminderd had.
```

### unemployment-ministerial-decree-1991 p-bd2499c88bd94b78f54ae8fa (cited by lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc)

```text
Art. 66.Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus. <MB 2003-01-10/34, art. 6, 061; Inwerkingtreding : 01-01-2003>
[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1
1° (werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;) <MB 2000-07-09/33, art. 1, 050; Inwerkingtreding : 01-07-2000>
2° [1 een deeltijdse werknemer betreft die overeenkomstig artikel 104, § 1bis, van het koninklijk besluit een inkomensgarantie-uitkering geniet;]1
(3° deeltijdse werknemer met behoud van rechten betreft.) <MB 1993-05-27/30, art. 6, 013; Inwerkingtreding : 01-06-1993>
----------
(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>
```

### unemployment-ministerial-decree-1991 p-873a4c4b5be6bfdd6850d57d (context by lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc)

```text
Art. 67. § 1. Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon.
Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6.
Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk,) en vermenigvuldigd met Q/6. <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S.
Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel.
§ 2. In afwijking van § 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6.
Het gemiddeld uurloon wordt bekomen door het loon dat de werknemer ontvangen heeft voor de arbeidscyclus (, met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) te delen door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk). <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
```

### unemployment-ministerial-decree-1991 p-77ad4d0ba566a69524b338fa (context by lk-0571b5a2-9167-42df-abbe-cd5f9f6835dc)

```text
Art. 64. <MB 2001-11-30/31, art. 4, 055; Inwerkingtreding : 01-01-2002> De bedragen vermeld in deze afdeling worden gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113 van het koninklijk besluit.
Afdeling II. - Het begrip gemiddeld dagloon.
```

### unemployment-ministerial-decree-1991 p-a48fb51e73bd2e797c703259 (context by lk-5c3def68-cf3f-479f-bf39-992551d347bd, lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 91. <MB 1999-04-11/57, art. 1, 045; Inwerkingtreding : 01-05-1999> Voor de toepassing van artikel 133, § 1, 2°, van het koninklijk besluit moet verstaan worden onder onderbreking van het genot van de uitkeringen een niet vergoede periode van 28 opeenvolgende kalenderdagen.
```

### unemployment-ministerial-decree-1991 p-4433ffbb6664d45953b28a42 (cited by lk-5c3def68-cf3f-479f-bf39-992551d347bd, lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34, lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 92.§ 1. De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau, na op alle stukken een stempel te hebben aangebracht, vermeldende de datum waarop zij ze ontvangen heeft.
[1 In afwijking van het eerste lid, houdt de uitbetalingsinstelling de datum waarop zij stukken die zij door middel van een elektronische techniek ontvangt, op elektronische wijze bij en dient zij deze stukken door middel van elektronische gegevensbestanden in bij het hoofdbestuur van de Rijksdienst, dat deze bestanden overmaakt aan het bevoegde werkloosheidsbureau.
In het geval bedoeld in het tweede lid, wordt voor de toepassing van dit besluit het hoofdbestuur van de Rijksdienst gelijkgesteld met het bevoegde werkloosheidsbureau.]1
§ 2. Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :
1° in geval van volledige werkloosheid, de dag volgend op de eerste dag waarvoor de uitkeringen worden aangevraagd;
2° in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd.
(In afwijking van het eerste lid, 2°, moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133, § 1, 4°, [3 b) of]3 d), van het koninklijk besluit.) <MB 2006-09-24/48, art. 1, 079; Inwerkingtreding : 01-10-2006>
[2 In afwijking van het eerste lid, 2°, moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out.]2
[4 ...]4.
§ 3. Indien het een wijzigende gebeurtenis betreft die zich voordeed gedurende de werkloosheid dan moet het dossier toekomen op het werkloosheidsbureau uiterlijk de laatste dag van de kalendermaand volgend op deze tijdens dewelke de wijzigende gebeurtenis zich heeft voorgedaan.
Nochtans mag, indien de wijzigende gebeurtenis plaatsvindt vooraleer een uitkeringsaanvraag toegekomen is op het werkloosheidsbureau, de aangifte van deze gebeurtenis ook ingediend worden samen met uitkeringsaanvraag binnen de termijn voorzien in § 2.
(§ 4. Wanneer de uitbetalingsinstelling bij de indiening bedoeld in de vorige paragrafen vaststelt dat er ingevolge blijvende onmogelijkheid geen volledig dossier zal kunnen ingediend worden, deelt zij dit aan het werkloosheidsbureau mee, vergezeld van het bewijs van de redenen van de blijvende onmogelijkheid.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat hij de nodige onderzoekingen heeft laten verrichten; het dossier wordt voor de toepassing van de artikelen 95 of 96 beschouwd als volledig. Wanneer de directeur de blijvende onmogelijkheid niet erkent, wordt de procedure voorzien in artikel 93, § 2, toegepast.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen en, desgevallend, omtrent de niet aanvaarding.) <MB 1999-04-30/34, art. 1, 046; Inwerkingtreding : 01-06-1999>
(§ 5. Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in § 2, eerste lid, of § 3, kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met één maand verlengd.) <MB 2002-06-14/33, art. 1, 059; Inwerkingtreding : 01-07-2002>
----------
(1)<MB 2017-01-20/12, art. 2, 112; Inwerkingtreding : 08-02-2017>
(2)<MB 2017-06-14/12, art. 2, 117; Inwerkingtreding : 01-01-2018>
(3)<MB 2024-06-20/03, art. 1, 131; Inwerkingtreding : 26-06-2024>
(4)<W 2025-07-18/06, art. 206, 134; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-5ef66dabc9e8818e18945b72 (cited by lk-5c3def68-cf3f-479f-bf39-992551d347bd, lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34, lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 93. § 1. (Het werkloosheidsbureau registreert de datum van ontvangst van alle stukken die de uitbetalingsinstelling aan dat bureau toezendt, hetzij door er een datumstempel op aan te brengen, hetzij door die datum op elektronische wijze bij te houden. In het laatste geval voegt het werkloosheidsbureau, in geval van overdracht van het dossier aan de arbeidsrechtbank, een attest toe vermeldend de betreffende data van ontvangst.) <MB 2005-11-29/33, art. 1, 073; Inwerkingtreding : 01-01-2006>
Het gaat na of de ingediende formulieren behoorlijk werden ingevuld en of alle stukken die noodzakelijk zijn om een beslissing te treffen aangaande het recht op uitkeringen en het bedrag ervan werden ingediend.
§ 2. Indien het dossier onvolledig is, zendt het werkloosheidsbureau het dossier terug naar de uitbetalingsinstelling vergezeld van een formulier " terugzending van het dossier " C 51 vermeldend alle ontbrekende stukken en inlichtingen.
Het dossier moet behoorlijk aangevuld op het werkloosheidsbureau toekomen, vergezeld van het formulier C 51, binnen een termijn van één maand ingaand de dag volgend op deze waarop het werkloosheidsbureau het dossier terugzond.
De laatste dag van deze herindieningstermijn mag echter niet gelegen zijn vóór de laatste dag van de termijn bedoeld in artikel 92, § 2.
§ 3. Wanneer de uitbetalingsinstelling onmogelijk het dossier kan vervolledigen binnen de termijn bedoeld in § 2, zendt ze het onvolledig dossier binnen die termijn terug naar het werkloosheidsbureau vergezeld van het bewijs van de redenen van onmogelijkheid.
Wanneer de directeur erkent dat het tijdelijk onmogelijk is het dossier te vervolledigen, zendt hij het opnieuw terug naar de uitbetalingsinstelling en kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat de nodige onderzoekingen heeft laten verrichten.
(Het laattijdig heringediende dossier dat op het werkloosheidsbureau toekomt vóór het einde van de vijfde maand volgend op de in artikel 92 vermelde indieningstermijnen, wordt als tijdig heringediend beschouwd indien de redenen van onmogelijkheid door de directeur worden erkend.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen.) <MB 1999-04-30/34, art. 2, 046; Inwerkingtreding : 01-06-1999>
```

### unemployment-royal-decree-1991 p-109c529bb8b4abe95b4dc4da (context by lk-5c3def68-cf3f-479f-bf39-992551d347bd)

```text
Art. 132. De werkloze kiest vrij zijn uitbetalingsinstelling.
De Minister bepaalt, na advies van het beheercomité, de voorwaarden en modaliteiten om van een uitbetalingsinstelling naar een andere over te gaan en de datum vanaf dewelke de overgang uitwerking heeft.
```

### unemployment-royal-decree-1991 p-4119770423d9dea987d8737e (cited by lk-5c3def68-cf3f-479f-bf39-992551d347bd)

```text
Art. 133.§ 1. Een dossier bevattende een uitkeringsaanvraag en alle stukken welke de directeur nodig heeft om over het recht op uitkeringen te beslissen en het bedrag ervan te bepalen, moet bij de uitbetalingsinstelling ingediend worden door:
1° De werkloze die voor het eerst uitkeringen wenst te bekomen;
2° de volledig werkloze na een onderbreking van het genot van de uitkeringen;
3° [5 de deeltijdse werknemer met behoud van rechten en de deeltijdse werknemer bedoeld in artikel 104, § 1bis :
a) wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt of later, wanneer hij uitkeringen wenst te verkrijgen;
b) bij het einde van de periode van ononderbroken opeenvolgende deeltijdse tewerkstellingen, zoals bedoeld in artikel 137, § 1, derde lid;]5
4° (de tijdelijk werkloze :
a) bij de eerste dag tijdelijke werkloosheid [6 ...]6, waarvoor hij uitkeringen wenst te bekomen en bij de eerste dag van tijdelijke werkloosheid gelegen na een onderbreking van het genot van de uitkeringen als tijdelijk werkloze gedurende ten minste 36 kalendermaanden;
b) bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S, bedoeld in artikel 99; [11 de aanvraag die uitsluitend valt onder toepassing van deze littera, en in voorkomend geval onder de toepassing van littera d), wordt ambtshalve door de uitbetalingsinstelling ingediend;]11
c) bij de eerste dag tijdelijke werkloosheid, waarvoor hij uitkeringen wenst te bekomen na de indiensttreding bij een nieuwe werkgever;
d) bij de eerste dag tijdelijke werkloosheid gelegen in elke periode van 1 oktober tot 30 september van het daarop volgende jaar, indien de werknemer een hogere uitkering wenst te bekomen; de aanvraag die uitsluitend valt onder de toepassing van deze littera [11 , en in voorkomend geval onder de toepassing van littera b),]11 wordt ambtshalve door de uitbetalingsinstelling ingediend;) <KB 2006-09-24/46, art. 2, 157; Inwerkingtreding : 01-10-2006>
[6 e) [9 ...]9]6
5° [8 ...]8
6° de werkloze die verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
7° de werkloze die het voorwerp uitmaakte van een beslissing inzake ontzegging, uitsluiting of schorsing van het recht op uitkeringen en die opnieuw uitkeringen wenst te bekomen;
8° (de werknemer bedoeld in artikel 28, § 3, 1° en 3°, de erkende zeevisser bedoeld in artikel 28, § 3, 4 ° en de havenarbeider, ter gelegenheid van elke uitbetaling van uitkeringen.) <KB 1995-03-14/32, art. 3, 044; Inwerkingtreding : 01-04-1995>
9° [2 de jonge werknemer die de jeugdvakantie-uitkering bedoeld in artikel 78bis, § 1, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
(9°bis [2 de werknemer die de seniorvakantie-uitkering bedoeld in artikel 78bis, § 2, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
10° [4 de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, bij de aanvang van de tewerkstelling;]4
11° [4 ...]4;
```

### unemployment-royal-decree-1991 p-52a91765ccd37ac7ec2641ff (context by lk-5c3def68-cf3f-479f-bf39-992551d347bd)

```text
12° [4 ...]4;
13° (de werknemer die de kinderopvangtoeslag bedoeld in artikel 131septies /1 aanvraagt; dit dossier bevat een kopie van de arbeidsovereenkomst of een bewijs van aansluiting bij een sociaal verzekeringsfonds voor zelfstandigen.) <KB 2009-01-15/37, art. 5, 179; Inwerkingtreding : 01-02-2009; zie ook art. 7>
[1 14° [12 ...]12]1
[2 15° [12 ...]12]2
[10 16° de werknemer bedoeld in artikel 27, 21°, die voor het eerst de toepassing van hoofdstuk XII vraagt en telkens hij de vernieuwing ervan aanvraagt of die de toepassing vraagt van hoofdstuk XII op grond van artikel 184, § 1 of § 2;
17° de werkloze die voor het eerst vraagt om de uitkering bedoeld in artikel 114bis te ontvangen.]10
§ 2. Het dossier bedoeld in § 1 moet inzonderheid een aangifte van de persoonlijke en familiale toestand bevatten indien:
1° de werkloze voor het eerst uitkeringen wenst te bekomen [7 en de werkloze voor het eerst uitkeringen als volledig werkloze wenst te bekomen]7;
2° het genot van de uitkeringen onderbroken werd gedurende meer dan één jaar;
3° de werkloze zijn overgang vraagt van een uitbetalingsinstelling naar een andere;
4° de werkloze verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
5° er zich een wijzigende gebeurtenis heeft voorgedaan in de persoonlijke of familiale toestand van de werkloze die van invloed is op het recht op uitkeringen of op het bedrag ervan;
[7 6° de werkloze opnieuw uitkeringen als volledig werkloze aanvraagt na een onderbreking van het genot van de uitkeringen waarbij hij voor minstens één kalendermaand geen aanspraak op uitkeringen als volledig werkloze heeft gemaakt, indien de uitbetalingsinstelling in de periode van onderbreking, tijdens een maand waarin geen aanspraak op uitkeringen als volledig werkloze werd gemaakt, een wijzigingsbericht zoals bedoeld in artikel 24, § 2, 5°, van het Rijksregister of de Kruispuntbankregisters heeft ontvangen. Deze bepaling is niet van toepassing indien de uitbetalingsinstelling naar aanleiding van de ontvangst van het wijzigingsbericht bedoeld in artikel 24, § 2, 5°, in toepassing van artikel 134ter een indiening bij het werkloosheidsbureau heeft verricht;]7
[10 7° de werkloze die voor het eerst vraagt om de uitkering bedoeld in artikel 114bis te ontvangen.]10
----------
(1)<KB 2010-04-19/04, art. 3, 190; Inwerkingtreding : 01-05-2010>
(2)<KB 2012-09-06/02, art. 5, 207; Inwerkingtreding : 01-11-2012>
(3)<KB 2013-06-07/03, art. 11, 216; Inwerkingtreding : 01-07-2013>
(4)<KB 2015-07-17/06, art. 8, 242; Inwerkingtreding : 01-08-2015>
(5)<KB 2014-08-31/13, art. 1, 244; Inwerkingtreding : 01-01-2016>
```

### unemployment-ministerial-decree-1991 p-114333a0e050918ec60f96d0 (context by lk-5dd96c7c-4dda-4d30-9e65-dd7739a44c34, lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 94. De directeur in wiens ambtsgebied de werknemer laatst zijn gewone verblijfplaats had, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die geen gekende (hoofdverblijfplaats) in België meer heeft. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
De directeur bevoegd voor het ambtsgebied waarin respectievelijk Moeskroen, Turnhout, Verviers of Aarlen gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemer die werkzaam is in België, tijdelijk werkloos wordt gesteld en zijn (hoofdverblijfplaats) heeft, respectievelijk in Frankrijk, Nederland, de Duitse Bondsrepubliek of het Groothertogdom Luxemburg. <MB 2003-02-06/38, art. 5, 062; Inwerkingtreding : 01-04-2003>
(De directeur in wiens ambtsgebied de haven is gelegen, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, § 3, 1° van het koninklijk besluit.) <MB 1994-12-23/43, art. 3, 025; Inwerkingtreding : 14-11-1994>.
(De directeur in wiens ambtsgebied Gent gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld in artikel 28, § 3, 3° van het koninklijk besluit.) <MB 1997-12-22/54, art. 3, 040; Inwerkingtreding : 01-01-1998>
(De directeur in wiens ambtsgebied Brugge gelegen is, neemt alle beslissingen over het recht op uitkeringen ten aanzien van de werknemers bedoeld artikel 28, § 3, 4° van het koninklijk besluit.) <MB 2004-07-05/31, art. 1, 066; Inwerkingtreding : 01-09-2004>
```

### labour-act-1971 p-7b7b4e6eb61a3da721b2ce49 (cited by lk-5eb18683-842c-4bc0-a9fe-06a311b0a502, lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.12. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Met loon wordt gelijkgesteld :
1.1. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind ontvangt overeenkomstig de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.2. het geld of de in geld waardeerbare voordelen dat het kind, zijn vader, moeder of voogd ontvangt in strijd met de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.3. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind, zijn vader, moeder of voogd ontvangt ingevolge het verrichten van arbeid door het kind, verboden op grond van artikel 7.1 of ingevolge het uitvoeren van een werkzaamheid door het kind waarvoor geen individuele afwijking, zoals bedoeld bij artikel 7.2 werd toegestaan.
2. Onverminderd de bepalingen van de artikelen 7.13 en 7.14 is de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers van overeenkomstige toepassing op het in 1 bedoelde loon van het kind.
```

### labour-act-1971 p-3263da25f47b8d74d8508dc5 (cited by lk-5eb18683-842c-4bc0-a9fe-06a311b0a502)

```text
Art. 7.13. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het loon in geld van het kind, bedoeld bij artikel 7.12 moet door de bij artikel 7.6 bedoelde aanvrager van de individuele afwijking, gestort worden op een geïndividualiseerde spaarrekening op naam van het kind bij een financiële instelling. De intrest wordt gekapitaliseerd. Elke andere betalingswijze is nietig.
2. Dit loon moet uiterlijk uitbetaald worden op de vierde werkdag van de maand volgend op de maand waarin de werkzaamheid door het kind werd uitgevoerd.
3. Over deze geïndividualiseerde spaarrekening, zowel wat de hoofdsom als de intresten betreft, mag niet worden beschikt door een ander persoon dan de titularis.
Onverminderd het bepaalde in de wet van 30 april 1958 betreffende de handelingsbekwaamheid van de minderjarige voor sommige spaarverrichtingen, kan de Koning de gevallen, de voorwaarden en nadere regelen bepalen waaronder de vader, de moeder of de voogd geld kunnen afhalen van deze geïndividualiseerde spaarrekening, enkel in het belang van het kind.
```

### labour-act-1971 p-9ff48c2827cfa21a54d20e86 (cited by lk-5eb18683-842c-4bc0-a9fe-06a311b0a502)

```text
Art. 7.14. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Buiten het loon in geld of de in geld waardeerbare voordelen bedoeld bij artikel 7.12, mogen naar aanleiding van het uitvoeren van een werkzaamheid door het kind, enkel de gebruikelijke geschenken worden gegeven, mits deze aan de leeftijd, de ontwikkeling en de vorming van het kind zijn aangepast.
Onderafdeling 5. [1 Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
```

### labour-act-1971 p-abb8772fdeca0eb1eabd55b5 (cited by lk-5eb18683-842c-4bc0-a9fe-06a311b0a502, lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.11. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen.
Onderafdeling 4. - Loon.
```

### labour-act-1971 p-a456173ae86363327de67984 (context by lk-5eb18683-842c-4bc0-a9fe-06a311b0a502)

```text
Art. 7.15. [1 In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
Afdeling 2. _ Verbod om bepaalde arbeid te verrichten.
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (context by lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### unemployment-ministerial-decree-1991 p-0ac04d47e12198612b14d4dc (cited by lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 95. Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag wanneer :
1° het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, § 2, of artikel 93;
2° het onvolledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, § 2, en artikel 93 en de directeur erkent dat het blijvend onmogelijk is het te vervolledigen.
Het recht op uitkeringen wordt toegekend vanaf de datum waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :
1° de termijnen bepaald in artikel 92, § 2, of artikel 93 niet worden nageleefd;
2° de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen.
In afwijking van het tweede lid wordt het recht op uitkeringen toegekend vanaf de datum waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92, § 2, wanneer :
1° het volledig dossier toekomt op het werkloosheidsbureau binnen de termijn bepaald in artikel 93;
2° de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke het recht op uitkeringen wordt toegekend.
```

### unemployment-ministerial-decree-1991 p-1673668ef490b1c9506693d0 (context by lk-830a6449-8678-4c52-84fc-25b64953de63)

```text
Art. 96. § 1. De wijzigende gebeurtenis die zicht heeft voorgedaan gedurende de werkloosheid en die niet tot gevolg heeft dat de werkloze het recht op uitkeringen verliest of recht heeft op een bedrag dat lager is dan datgene waarop hij voorheen aanspraak kon maken, heeft invloed op de uitkering vanaf de dag waarop deze gebeurtenis zich heeft voorgedaan wanneer :
1° het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, § 3, of artikel 93;
2° het onvolledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald in artikel 92, § 3, of artikel 93 en de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De wijzigende gebeurtenis heeft invloed op de uitkering vanaf de dag waarop het volledig dossier toekomt op het werkloosheidsbureau wanneer :
1° de termijnen bepaald in artikel 92, § 3, e artikel 93 niet worden nageleefd;
2° de directeur niet erkent dat het tijdelijk of blijvend onmogelijk is het dossier te vervolledigen.
In afwijking van het tweede lid heeft deze wijzigende gebeurtenis invloed op de uitkering vanaf de dag waarop het onvolledig dossier toegekomen is op het werkloosheidsbureau buiten de termijn bedoeld in artikel 92, § 3, wanneer :
1° het volledig dossier toekomt op het werkloosheidsbureau binnen de termijn bepaald in artikel 93;
2° de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke de wijzigende gebeurtenis invloed heeft op de uitkering.
§ 2. De wijzigende gebeurtenis die zich heeft voorgedaan gedurende de werkloosheid en die tot gevolg heeft dat de werkloze het recht op uitkeringen verliest of recht heeft op een bedrag dat lager is dan datgene waarop hij voorheen aanspraak kon maken heeft invloed op de uitkering vanaf de dag waarop deze gebeurtenis zich heeft voorgedaan.
De uitkeringskaart draagt als geldigheidsdatum de datum vanaf dewelke de wijzigende gebeurtenis invloed heeft op de uitkering.
Nochtans, wanneer de uitbetalingsinstelling aan het werkloosheidsbureau meedeelt dat zij betalingen heeft verricht voor de periode gelegen tussen de dag waarop de gebeurtenis plaatsvond en de dag waarop zij ervan in kennis werd gesteld, draagt de uitkeringskaart ten aanzien van de uitbetalingsinstelling als geldigheidsdatum de eerste van de maand waarin de uitbetalingsinstelling in kennis werd gesteld van de gebeurtenis.
HOOFDSTUK XVIIbis. - (Bepalingen ter uitvoering van artikel 164 van het koninklijk besluit, betreffende de verificatie van de uitgaven). <MB 1999-01-27/31, art. 1; Inwerkingtreding : 01-01-1999>
```

### labour-act-1971 p-45521bacb179f4b394b39679 (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.8. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> In de individuele afwijking bepaalt de bevoegde ambtenaar bijkomende bijzondere voorwaarden voor het uitvoeren van de werkzaamheden bedoeld bij artikel 7.2.
2. Deze bijkomende bijzondere voorwaarden hebben onder meer betrekking op :
2.1. het geheel van de voorwaarden in verband met het aanvangs- en het einduur, de duur en de frequentie van de werkzaamheden waarvoor een individuele afwijking kan worden toegestaan, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede in verband met de reistijden;
2.2. de begeleiding en de opvang van het kind tijdens deze werkzaamheden, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede tijdens de reistijden;
2.3. het schoolverzuim; een individuele afwijking kan enkel worden toegestaan indien een dergelijk verzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren en nadat daaromtrent het advies van het betrokken schoolhoofd werd ingewonnen;
2.4. de verplichting om het kind een deskundigenonderzoek te laten ondergaan of een begeleiding te voorzien door een deskundige, inzonderheid wanneer de kans op het creëren van een zogenaamde kindster reëel is;
2.5. het sluiten van de nodige verzekeringen;
2.6. de maatregelen die de aanvrager moet treffen om te voorkomen dat het uitvoeren van de werkzaamheid waarvoor de individuele afwijking wordt toegestaan een nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit in gevaar brengt of schadelijk is voor enig aspect van zijn welzijn;
2.7. de vaststelling van het feit of het kind al dan niet instemt met het uitvoeren van de werkzaamheid waarbij aan de mening van het kind passend belang wordt gehecht in overeenstemming met zijn leeftijd en rijpheid.
```

### labour-act-1971 p-0ec5088b892517cd43f0ded6 (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.9. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen.
De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens één maand, te rekenen van de indiening van de geldige aanvraag.
```

### labour-act-1971 p-0f07f6c1861030e82e10e41e (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.10. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De schriftelijke individuele afwijking die de aanvrager ontvangen heeft van de bevoegde ambtenaar moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek.
```

### labour-act-1971 p-89d4f0389f29a19cc1a11f78 (context by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.5. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De Koning stelt de nadere procedureregelen vast tot het verkrijgen van de in artikel 7.2 bedoelde individuele afwijking.
Hij wijst de ambtenaren aan die deze individuele afwijkingen kunnen toestaan.
```

### labour-act-1971 p-9f7469cc6cb38d950e3de93f (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e)

```text
Art. 7.6. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Een individuele afwijking kan enkel toegestaan worden wanneer een schriftelijke aanvraag daartoe werd ingediend.
De aanvraag tot het bekomen van een individuele afwijking kan enkel ingediend worden door een natuurlijke persoon die in België zijn woonplaats heeft en die de verantwoordelijkheid heeft voor het organiseren van een activiteit in het kader waarvan het kind een in artikel 7.2 bedoelde werkzaaheid zal uitvoeren.
```

### labour-act-1971 p-6b4a079e62415b622caf782f (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.7. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Een individuele afwijking kan enkel toegestaan worden nadat de schriftelijke aanvraag aan een onderzoek werd onderworpen.
2. De individuele afwijking kan enkel schriftelijk worden toegestaan.
3. Bij het Mininisterie van Tewerkstelling en Arbeid wordt een Adviesraad Kinderarbeid opgericht.
De Koning bepaalt de samenstelling en de werkwijze van deze Raad.
4. De Adviesraad Kinderarbeid heeft tot opdracht :
4.1. aan de Minister van Tewerkstelling en Arbeid en aan de bevoegde ambtenaren, hetzij uit eigen beweging, hetzij op hun aanvraag, advies uit te brengen of voorstellen te doen inzake de algemene vraagstukken betreffende de kinderarbeid in de vorm van verslagen die de verschillende in zijn midden uiteengezette standpunten weergeven;
4.2. op vraag van de bevoegde ambtenaar hem van advies te dienen bij het onderzoek van de aanvraag en de opvolging van de naleving van de toegestane individuele afwijking;
4.3. de documentatie in verband met kinderarbeid te verzamelen;
4.4. het onderzoek op het gebied van de kinderarbeid te coördineren, op te volgen en te evalueren;
4.5. een jaarverslag op te stellen over zijn activiteiten en over de toepassing van de wetgeving op de kinderarbeid. Dit jaarverslag moet aan de Minister van Tewerkstelling en Arbeid en aan de Nationale Arbeidsraad worden toegezonden.
De Koning kan, bij een in Ministerraad overlegd besluit, de opdrachten van deze Adviesraad uitbreiden.
5. Bij het onderzoek van de aanvraag en de opvolging van de naleving van de toegestane individuele afwijking kan de bevoegde ambtenaar zich laten bijstaan door één of meer deskundigen of door de Adviesraad Kinderarbeid.
```

### labour-act-1971 p-0e1bab590e7724cb8fa67aa9 (context by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-b740989b-154d-4f4b-aef6-7ffb31326279)

```text
Art. 7.1. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren.
2. Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind op pedagogisch, intellectueel of sociaal vlak, zijn fysieke, psychische of morele integriteit in gevaar brengt of die schadelijk is voor enig aspect van zijn welzijn.
Onderafdeling 3. - Individuele afwijking.
```

### labour-act-1971 p-1c1aa5f9cdfd7bbb7db4ce61 (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-b740989b-154d-4f4b-aef6-7ffb31326279, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.2. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :
1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :
a) toneel, opera, operette, ballet of circus;
b) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;
1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;
1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;
1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen.
2. De Koning kan, bij een in Ministerraad overlegd besluit, de opsomming van de gevallen waarin individuele afwijkingen kunnen worden toegestaan beperken of uitbreiden.
```

### labour-act-1971 p-5d0a561bb84f5e46f9d4566b (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-b740989b-154d-4f4b-aef6-7ffb31326279, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.3. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De bij artikel 7.2 bedoelde individuele afwijkingen kunnen enkel worden toegestaan op voorwaarde dat :
1.1. de persoon die de individuele afwijking aanvraagt zich ertoe verbindt erop toe te zien dat het uitvoeren van de bij artikel 7.2 bedoelde werkzaamheid, waarvoor de afwijking aangevraagd wordt, geen nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit niet in gevaar brengt en niet schadelijk is voor enig aspect van zijn welzijn;
1.2. de vader, moeder of de voogd, voorafgaand hun schriftelijke toelating geven voor het uitvoeren van deze werkzaamheid;
1.3. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende algemene voorwaarden die de Koning kan bepalen voor het uitvoeren van deze werkzaamheid, na te leven;
1.4. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende bijzondere voorwaarden die in de individuele afwijking kunnen bepaald worden voor het uitvoeren van deze werkzaamheid, na te leven.
2. Deze individuele afwijkingen worden maar toegestaan voor een bepaalde tijd en voor een bepaalde werkzaamheid.
```

### labour-act-1971 p-732901de47fb9a9845ea42ae (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 7.4. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Binnen de grenzen bepaald door deze afdeling stelt de Koning de voorwaarden en nadere regelen vast voor het uitvoeren van de werkzaamheden waarvoor een individuele afwijking bedoeld bij artikel 7.2 kan toegestaan worden, onder andere inzake het aanvangs- en einduur, de duur en de frequentie van deze werkzaamheden, alsmede inzake de rusttijden.
2. Voor werkzaamheden van een kind tot en met 6 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 19 uur.
3. Voor werkzaamheden van een kind van 7 tot en met 11 jaar kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 22 uur.
4. Voor werkzaamheden van een kind van 12 tot 15 jaar of dat nog onderworpen is aan de voltijdse leerplicht kunnen enkel individuele afwijkingen toegestaan worden wanneer deze werkzaamheden uitgevoerd worden tussen 8 en 23 uur.
```

### child-labour-royal-decree-1993-03-11 p-5fe4bb79acde3f694333660d (context by lk-883752e0-a43d-432d-a5b7-f221dab1f76e, lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 5. De Inspecteur-generaal van de Inspectie van de Sociale Wetten van de Administratie van de Arbeidsbetrekkingen en reglementering van het Ministerie van Tewerkstelling en Arbeid wordt belast met het verlenen van individuele afwijkingen bedoeld in artikel 7.2 van voormelde wet.
Bij afwezigheid wordt hij vervangen door de hoofdinspecteur-directeur van dezelfde administratie met de meeste graadanciënniteit.
```

### child-labour-royal-decree-1993-03-11 p-83f6a430b33e49b7513b26d9 (cited by lk-883752e0-a43d-432d-a5b7-f221dab1f76e)

```text
Art. 6. De individuele afwijkingen moeten aangevraagd worden op de daartoe bestemde formulieren uitgereikt door de Inspectie van de Sociale Wetten.
Het behoorlijk ingevuld formulier moet bij de Inspectie van de Sociale Wetten - Centrale Brigade - toekomen uiterlijk één maand vóór de datum van de eerste werkzaamheid, hetzij bij overhandiging tegen ontvangstbewijs, hetzij bij een ter post aangetekende brief, hetzij bij fax.
Als bijlage bij dit formulier voegt de aanvrager :
- de schriftelijke toelating van de vader, de moeder, of de voogd van het kind;
- het advies van het schoolhoofd van de school waar het kind is ingeschreven wanneer schoolverzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren; dit advies moet onder meer betrekking hebben op de weerslag van de werkzaamheden op de schoolprestaties van het kind.
```

### child-labour-royal-decree-1993-03-11 p-88a96e1039107eb6fb63bc67 (context by lk-883752e0-a43d-432d-a5b7-f221dab1f76e)

```text
Art. 7. De beslissing van de in artikel 6 bedoelde ambtenaar wordt aan de aanvrager betekend :
- hetzij bij overhandiging tegen ontvangstbewijs;
- hetzij bij een ter post aangetekende brief, die uitwerking heeft de derde werkdag na de datum van verzending;
- hetzij bij fax, die uitwerking heeft de dag zelf van zijn verzending.
Hoofdstuk III. <Ingevoegd bij KB 1999-05-31/34, art. 2; Inwerkingtreding : 15-06-1999> - Samenstelling en werkwijze van de Adviesraad Kinderarbeid.
Afdeling 1. <Ingevoegd bij KB 1999-05-31/34, art. 2; Inwerkingtreding : 15-06-1999> - Samenstelling van de Adviesraad Kinderarbeid.
```

### unemployment-ministerial-decree-1991 p-a71f82bd3849de776a360dda (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 40. <MB 2006-03-05/37, art. , 074; Inwerkingtreding : 15-12-2005> De inhoud en het model van de controlekaart worden door het beheerscomité vastgesteld.
```

### unemployment-ministerial-decree-1991 p-b98241ff51f7bb12884055a5 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 41. <MB 2006-03-05/37, art. 5, § 3, 074; Inwerkingtreding : 15-12-2005> De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever.
De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling.
```

### unemployment-ministerial-decree-1991 p-ad94885eadd790de933548ef (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 42. (Opgeheven) <MB 2006-03-05/37, art. 5, § 4, 074; Inwerkingtreding : 15-12-2005>
```

### unemployment-royal-decree-1991 p-84d1dd5a1ed0dfc0fe0f572e (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
(5)<KB 2022-07-30/10, art. 7, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-23a1eafc9d2c02dcd0e8482a (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 71ter.[1 § 1. De volledig werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 100 of 103 kan de verplichtingen voorzien in artikel 71, naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De volledig werkloze die opteert voor deze elektronische techniek, dient deze keuze elektronisch via de daartoe door de Rijksdienst ter beschikking gestelde toepassing te bevestigen. Door deze keuze kunnen de verplichtingen bedoeld in artikel 71, eerste lid, enkel nog elektronisch worden voldaan.
[2 De keuze geldt voor onbepaalde duur en kan door de [4 volledig]4 werkloze tijdelijk, voor de lopende en de volgende maand, of volledig worden herroepen via een gemotiveerde verklaring die ingediend wordt bij de uitbetalingsinstelling en die door haar ingediend wordt bij het werkloosheidsbureau. [4 ...]4]2
[2 De volledige herroeping heeft uitwerking vanaf de eerste dag van de maand volgend op de ontvangst van de verklaring door het werkloosheidsbureau.]2
§ 2. De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart.
Een inschrijving door een werkgever in het personeelsregister, uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat, stelt de werkloze vrij van de verplichting voorzien in artikel 71, eerste lid, 4°.
De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6°, door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht.
De in toepassing van het vorige lid bevestigde gegevens worden gelijkgesteld met de gegevens van een controlekaart voor de toepassing van de artikelen 160, § 1, derde lid, 161, eerste lid, en de verificatieprocedure voorzien in de artikelen 164 en volgende.
De toepassing van de elektronische techniek stelt de werkloze niet vrij van de eventuele verplichting om een papieren verantwoordingsstuk betreffende de beschouwde maand in te dienen, inzonderheid het aanwezigheidsattest betreffende het volgen van een opleiding, het verblijfsbewijs bedoeld in artikel 66bis en het prestatieformulier bedoeld in artikel 79.
De bevestiging vóór de voorlaatste werkdag van de maand is evenwel toegelaten:
1° vanaf de voorlaatste werkdag voorafgaand aan de datum waarop het beheerscomité overeenkomstig artikel 161, vierde lid, de betaling van uitkeringen vóór het einde van de maand heeft toegelaten;
2° indien uit de door de werkloze ingevoerde gegevens blijkt dat hij geen aanspraak meer maakt op uitkeringen voor de periode van de beschouwde maand, volgend op de bevestiging.
Voor de toepassing van deze paragraaf worden alle dagen van de week, met uitzondering van de zaterdagen, de zondagen en de feestdagen, als werkdagen beschouwd.
§ 3. In geval de werkloze in de onmogelijkheid is de verplichting bedoeld in artikel 71, eerste lid, 4°, elektronisch te vervullen, inzonderheid ingevolge technische problemen of ingevolge het feit dat de gebeurtenis plaats vindt na de bevestiging bedoeld in § 2, stelt hij het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk in kennis van de arbeid door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
Indien er een andere gebeurtenis die de vergoedbaarheid verhindert, dan deze bedoeld in het vorige lid, plaats vindt na de bevestiging bedoeld in § 2, stelt de werkloze het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk hiervan in kennis door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
[2 ...]2.]1
[2 § 4. [4 De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.]4]2
----------
(1)<Ingevoegd bij KB 2014-08-23/08, art. 2, 234; Inwerkingtreding : 20-09-2014>
```

### unemployment-royal-decree-1991 p-1fafe2f78a23b33d5b92142d (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
(2)<KB 2016-07-12/03, art. 2, 254; Inwerkingtreding : 01-08-2016>
(3)<KB 2022-12-11/03, art. 1, 308; Inwerkingtreding : 26-12-2022>
(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-0d7a28815f6213382ef475ef (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 72.
<Opgeheven bij KB 2020-05-13/09, art. 1, 296; Inwerkingtreding : 01-07-2020>
Afdeling 7. - Bijzondere regelingen.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-295a6f0470d923c044599f68 (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 5. In artikel 154, vijfde lid, van hetzelfde besluit, vervangen bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij het koninklijk besluit van 12 juli 2016, worden de woorden "de tijdelijk werkloze, bedoeld in artikel 71, vierde lid, die nog niet in het bezit is van een vervangende controlekaart aangezien de aangifte niet gepaard ging met een persoonlijke aanmelding en op" geschrapt.
```

### child-labour-royal-decree-1993-03-11 p-f3efabc928c4d3c599621315 (context by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Artikel 1. § 1. Dit hoofdstuk is van toepassing op de in artikel 7.2 van de arbeidswet van 16 maart 1971 bedoelde werkzaamheden.
§ 2. Voor de toepassing van dit besluit wordt verstaan onder " werkzaamheid " elke aanwezigheid van het kind op de plaats waar het zijn werkzaamheid uitvoert.
```

### child-labour-royal-decree-1993-03-11 p-92b5173d1902ce9781b8aa53 (cited by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 2. De maximumduur van de in artikel 1 bedoelde werkzaamheden wordt vastgesteld als volgt :
- vier uren per dag voor werkzaamheden van kinderen tot en met 6 jaar;
- zes uren per dag voor werkzaamheden van kinderen van 7 tot en met 11 jaar;
- acht uren per dag voor werkzaamheden van kinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de vltijdse leerplicht.
```

### child-labour-royal-decree-1993-03-11 p-2963a3cf06d5e994133f8329 (cited by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 3. § 1. Een half uur ononderbroken rust moet worden toegekend aan :
- kinderen tot en met 6 jaar wanneer de werkzaamheden twee uren hebben geduurd;
- kinderen van 7 tot en met 11 jaar wanneer de werkzaamheden drie uren hebben geduurd;
- kinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht wanneer de werkzaamheden vier uren hebben geduurd; wanneer de werkzaamheden meer dan zes uren duren, moet een bijkomende rustperiode van een half uur worden gegeven.
§ 2. In afwijking van § 1 kan de bevoegde ambtenaar bedoeld bij artikel 6 van dit besluit een andere spreiding van de rusttijden toestaan, op voorwaarde dat elke rusttijd minimum vijftien minuten duurt.
§ 3. De tijd tussen de beëindiging en de hervatting van de werkzaamheid moet ten minste veertien achtereenvolgende uren bedragen.
```

### child-labour-royal-decree-1993-03-11 p-1a55b4465805b327a3a6bfe7 (cited by lk-ecb35ede-df15-407e-b77d-40b916fa75a4)

```text
Art. 4. § 1. Kinderen tot en met 6 jaar mogen niet meer dan zes werkzaamheden in het totaal binnen die leeftijdscategorie uitvoeren.
Kinderen van 7 tot en met 11 jaar mogen niet meer dan twaalf werkzaamheden per jaar uitvoeren.
Kinderen van 12 tot 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht mogen niet meer dan vierentwintig werkzaamheden per jaar uitvoeren.
§ 2. In afwijking van § 1 kan de bevoegde ambtenaar bedoeld bij artikel 6 van dit besluit voor de kinderen van 7 tot 15 jaar, of die nog onderworpen zijn aan de voltijdse leerplicht, een groter aantal werkzaamheden per jaar toestaan voor de werkzaamheden bedoeld bij artikel 7.2.1.1.a en bij artikel 7.2.1.2. van de voormelde wet van 16 maart 1971 waneer zij geen reclamedoeleinden hebben, op voorwaarde dat :
- de kinderen van 7 tot en met 11 jaar niet méér dan vierentwintig werkzaamheden per jaar uitvoeren;
- de kinderen van 12 tot 15 jaar, of die nog onderworpen zijn aan de voltijdse leerplicht, niet méér dan zesendertig werkzaamheden per jaar uitvoeren.
In geen geval mogen de in de §§ 1 en 2 bedoelde werkzaamheden verricht worden gedurende méér dan vijf achtereenvolgende dagen zonder een onderbreking van minstens achtenveertig opeenvolgende uren in te lassen.
HOOFDSTUK II. - Procedure tot het verkrijgen van een individuele afwijking.
```


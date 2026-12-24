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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-55db2d4e-9368-4791-8cbd-e0f22d61e444

- inputSha256: `d6a53d6beb389b6fea46146b1239eaf697201f07a7cb96b9a7588f97430bf161`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-55db2d4e-9368-4791-8cbd-e0f22d61e444","kind":"threshold","title":"Labour Act art. 26bis §§ 1bis and 2bis: internal limit of 143 hours above the average, and 91 hours a year the worker may ask not to count (raisable to 130 or 143)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer and employee tracking overtime within the art. 26bis reference period, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e3","e7"]},"action":{"text":"At no point in the reference period may total hours worked exceed the permitted average times the weeks elapsed by more than 143 hours; at the worker's request 91 hours per calendar year of overtime under art. 25 or art. 26, § 1, 3° are not counted for the average or the internal limit.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The worker asks before the end of the pay period in which the hours were worked.","evidenceIds":["e5"]}],"exceptions":[{"text":"A generally binding collective agreement may raise the 143-hour limit; the 91 hours can be raised to 130 or 143 by procedures set by the King.","evidenceIds":["e2","e6"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"timing":[{"text":"Request before the pay period of the hours expires.","evidenceIds":["e5"]}],"quantities":[{"text":"Internal limit 143 hours; 91 hours per calendar year (130 or 143 by procedure).","evidenceIds":["e1","e3","e6"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","REG-f8914123 records that the PC 124 agreement of 12 June 2014 refers to 91 and 143 hours; whether those run per calendar year or recovery year is noted there as unknown. Amendments by the Act of 18 May 2026 (art. 3) are shown in the text; verify.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."]}
```

## lk-5c74040e-41bd-4c0a-b16f-e80d163069e4

- inputSha256: `8fa4e63b5b05d5e3747c4eb3c190c601d8de30a7c61e36a2d984a192325aa253`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-bc3295d6a8b18164afb8d61d (context), labour-act-1971/p-e91eee8a8c761096426c99ac (cited), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c74040e-41bd-4c0a-b16f-e80d163069e4","kind":"definition","title":"Labour Act scope: employees and employers, plus persons working under another's authority without an employment contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"werkgevers: de personen die de onder 1"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"tekstbijwerking tot 01-06-2026)"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-e91eee8a8c761096426c99ac","quote":"(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>"},{"id":"e9","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e10","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Labour Act of 16 March 1971, art. 1.","evidenceIds":["e1"]},"action":{"text":"Applies to employees and employers; persons who work under the authority of another person other than under an employment contract are assimilated to employees, and those who employ them to employers.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Exclusions from the assimilation that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons performing services under chapters 1 and 2 of title 2 of the Act of 18 July 2018 (meeting its art. 26 conditions) and for persons providing services for the allowance of art. 90, first paragraph, 1° bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for persons doing association work under the Act of 24 December 2020 (meeting its art. 42 conditions), added from 1 January 2021, lost its object when that Act ceased to have effect on 31 December 2021 (its art. 72), so it only matters for work done in 2021.","evidenceIds":["e6","e4","e7","e8","e9","e10"]}],"timing":[{"text":"Consolidated text up to 1 June 2026.","evidenceIds":["e5"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Self-employed subcontractors working under their own authority are outside this definition; whether a given worker is under authority is a fact question not answered here.","Quotes are exact extracted text of the archived HTML; some were cut. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. According to the Court's information note on its website (read on 24 December 2026), it annuls the Act of 18 July 2018, so also its art. 33, which inserted the first exclusion, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of art. 1 does not mark the annulment. The archived Act of 18 May 2026 (labour-act-2026-05-18, the amending Act, not a consolidation) changes only arts. 35 to 38 of the Labour Act (its arts. 11 to 16), and the cited consolidation already carries those changes (version 050, in force 1 June 2026), so the cited wording is unchanged by it."]}
```

## lk-6540f0df-2a16-4299-956e-722ddb0b395c

- inputSha256: `78ba6009f36d6d29ac10268c58989daab80118a8f0c85c83986f0e6f835a0b09`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6540f0df-2a16-4299-956e-722ddb0b395c","kind":"deadline","title":"Labour Act art. 26bis §§ 2-3: catch-up rest for overtime, one full rest day per exceedance reaching the daily limit, within 13 weeks or three months (or a longer period set by the King); no longer granted if it could not be granted during a period of more than six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer whose workers exceeded the limits under art. 22, 3° or, without art. 20bis, under arts. 25 and 26, § 2, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e6"]},"action":{"text":"Grants catch-up rest: for art. 22, 3° within thirteen weeks; for arts. 25 and 26, § 2 the average may be exceeded by 65 hours (or more set by the King) if catch-up rest is granted within three months, or a longer period set by the King, after the reference period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Under § 3, in the paragraphs after its first paragraph in the consolidated text: one full rest day per exceedance that reaches the daily working time of art. 19; it must fall on a day the worker would normally have worked and counts as working time for the average.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Where the rest cannot be granted in time (the cross-referenced third paragraph), it is granted within three months after the end of the period in which it could not be granted; if that last period lasted more than six months, the catch-up rest is no longer granted.","evidenceIds":["e5"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"13 weeks after the exceedance (art. 22, 3°); 3 months, or a longer period set by the King, after the reference period (arts. 25, 26, § 2). Where rest could not be granted in time: within 3 months after the end of the period in which it could not be granted, and no longer at all if that period lasted more than six months.","evidenceIds":["e1","e2","e5"]}],"quantities":[{"text":"65 hours above the average, or a higher number set by the King; one full rest day per daily exceedance.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The provision's internal cross-references (\"het eerste lid\", \"het derde lid\") are ambiguous in the consolidated text; read the original structure before applying.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The condition stands in the paragraphs of § 3 after its first paragraph; whether these also govern the thirteen-week rest of § 2 is not stated in the consolidated text, and which cases the \"derde lid\" of the exception covers is not settled by it.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."]}
```

## lk-67137446-3b9f-4cc7-b013-f82e7ed287f9

- inputSha256: `c7bf47d67de2fa784727331cb948f01ad2af6841098fe8fd3f95dce50d8d2add`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-10435762d4155c792932ce97 (cited), joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (cited), joint-committees-royal-decree-1971-02-09/p-22cbb9da7165a6ebeec5af82 (cited), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (context), joint-committees-royal-decree-1971-02-09/p-29618799dc83ee81b364ccd3 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67137446-3b9f-4cc7-b013-f82e7ed287f9","kind":"definition","title":"Joint Committee for cleaning: manual workers of undertakings cleaning for third parties without repair work, except activities under the construction committee and seven other committees","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"te weten de ondernemingen die voor rekening van derden hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders schoonmaakactiviteiten verrichten."},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"alle activiteiten die tot finaliteit hebben schoon te maken, en waarbij geen herstellingsarbeid wordt verricht en/of stukken worden vervangen"},{"id":"e3","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"de binnen- of buitenschoonmaak van roerende of onroerende goederen of installaties;"},{"id":"e4","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"het verwijderen van graffiti."},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"het uitbaten van stortplaatsen, uitgezonderd het vervoer van de containers."},{"id":"e6","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"huis aan huis ophalen, inclusief de inontvangstneming, het laden en het wegbrengen tot het lospunt."},{"id":"e8","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"<KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>"},{"id":"e9","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-10435762d4155c792932ce97","quote":"Voor de werknemers die hoofdzakelijk handenarbeid verrichten en hun werkgevers"},{"id":"e10","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk een van de volgende activiteiten uitoefenen :"},{"id":"e11","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"3° de uitbating van zwembaden, met uitzondering van bijkomstige hotel-, restaurant- en café-activiteiten, de uitbating van baden, douches of toiletten;"},{"id":"e12","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"de ondernemingen die hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders, al dan niet gesorteerd afval in bulk of in recipiënt,"},{"id":"e13","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"Onder huis-aan-huis ophaling wordt verstaan, een activiteit van ophaling die uitgevoerd wordt met een bepaalde frequentie, volgens een kalender die is vastgesteld door de Staat, een parastataal, een provincie, een intercommunale, een stad of een gemeente en dus niet op verzoek van de particulieren of ondernemingen."},{"id":"e14","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"Het Paritair Comité voor de schoonmaak is niet bevoegd voor de activiteiten die vallen onder de bevoegdheid van het Paritair Comité voor het textielverzorging, van het Paritair Comité voor de metaal-, machine- en elektrische bouw, van het Paritair Comité voor het garagebedrijf, van het Paritair Comité voor de scheikundige nijverheid, van het Paritair Comité voor het bouwbedrijf, van het Paritair Comité voor het vervoer, van het Paritair Comité voor de ondernemingen waar teruggewonnen grondstoffen opnieuw ter waarde worden gebracht en van het Paritair Comité voor de socio-culturele sector."},{"id":"e15","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"De ophaling van andere dan hierboven bedoelde containers behoort niet tot de bevoegdheid van het Paritair Comité voor de schoonmaak."},{"id":"e16","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- het restaureren, reinigen en wassen van gevels en monumenten;"}],"actor":{"text":"Joint Committee for cleaning (Paritair Comité voor de schoonmaak), under § 1 of art. 1.","evidenceIds":["e1"]},"action":{"text":"Covers employees who mainly do manual work, and their employers, in undertakings that, for third parties, mainly or with a clearly distinct group of workers carry out cleaning activities: activities aimed at cleaning without repair work or replacing parts (other than dry technical filters or grids), nor repair, supervision, adjustment, assembly or disassembly, apart from subordinate pre- or after-treatment; examples are inside or outside cleaning of movable or immovable goods or installations, washing rolling stock, chimney sweeping and graffiti removal.","evidenceIds":["e1","e2","e3","e4","e9"]},"conditions":[{"text":"Also covered when it is the main activity: disinfection, pest control, running swimming pools (except incidental hotel, restaurant and café activities) and baths, showers or toilets, keeping workplaces, hotel rooms or public areas of hotels and restaurants in order (except on removals), running incinerators, container parks open to private persons (excluding container transport) and landfills (excluding container transport).","evidenceIds":["e10","e11","e5"]},{"text":"Also covered when it is the main activity or is done with a clearly distinct group of workers: door-to-door collection of waste, sorted or not, in bulk or in containers, at a set frequency on a calendar fixed by a public authority and not at the request of private persons or undertakings.","evidenceIds":["e12","e6","e13"]}],"exceptions":[{"text":"Not competent for activities within the competence of the joint committees for textile care, metal, machine and electrical construction, garages, the chemical industry, construction, transport, undertakings recovering raw materials, and the socio-cultural sector. The works listed for the construction committee include restoring, cleaning and washing façades and monuments (royal decree of 4 March 1975, art. 1).","evidenceIds":["e14","e16"]},{"text":"The collection of containers other than in the door-to-door collection described above is outside its competence.","evidenceIds":["e15"]}],"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. This text attaches the committee to undertakings that carry out the activities mainly or, for cleaning and door-to-door waste collection, with a clearly distinct group of workers; whether that is so for a given company cannot be established from this text alone.","Relevant for façade cleaning and post-construction cleaning: the exclusion is worded by activity, not by the undertaking's main activity, so an activity that falls under the construction committee is outside this committee. An employer can fall under the construction committee on the basis of a normal, non-occasional activity that need not be its main activity, according to FOD WASO guidance (not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b). The exclusion is also recorded in lk-b2072409-c6fe-4a83-93d1-021af40a2c79. How a given cleaning job on a building site is classified is not settled by these texts.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-10","evidenceIds":["e8"],"note":"Start of the wording of the cleaning paragraph quoted in this record, inserted by the royal decree of 7 May 2007. An earlier wording may have applied before this date. The opening words of § 1 on manual workers were replaced from 1 January 2023; their earlier wording is not in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4

- inputSha256: `06155c0b238b958f4bfc296b89e74385fd1dbd1c62fc1c062d2ee2a331858971`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-f0e12d2f86d0b78adbeaa24c (cited), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context), judicial-code-part-5-seizure-1967/p-fc12d8b5553c0fedae2f55b9 (cited), judicial-code-part-5-seizure-1967/p-75a003f886069aa348ad198f (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), judicial-code-part-5-seizure-1967/p-ea95c8ff476fccebdfd841c2 (context), judicial-code-part-5-seizure-1967/p-6f2e0a27b7c1424efe1e5e1f (cited), judicial-code-part-5-seizure-1967/p-af160afe01ed83fa1bec00df (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), attachable-wage-amounts-royal-decree-2025-12-03/p-dd747a73894ef8ca9094cbd9 (context), attachable-wage-amounts-royal-decree-2025-12-03/p-3feac6f7500d37d111cf7ff5 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-c2ed3987868894e8634e2c68 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-3645b60a4be4e93aa2f1beac (context), attachable-wage-amounts-royal-decree-2025-12-03/p-cf088cdd027ef4c683a74bc9 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-428e50feede8e1189a5a54d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4","kind":"threshold","title":"Wages can be assigned or seized only in slices: the net monthly amount up to a protected floor not at all, the next slices up to one fifth, 30% and 40%, above the top ceiling without limit; reduced per dependent child, all employment income aggregated, base amounts indexed yearly; maintenance debts are excepted (Judicial Code arts. 1409-1412)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie"},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal"},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal."},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"verminderd met [2 81 euro]2 per kind ten laste."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"is het aanvangsindexcijfer dat van de maand [2 november 2022]2."},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f0e12d2f86d0b78adbeaa24c","quote":"<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen"},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte"},{"id":"e16","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410,"},{"id":"e19","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203"},{"id":"e20","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"vindt bovendien toepassing op:"},{"id":"e22","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:"},{"id":"e23","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"81 x 133,07/123,47 = 87,297886 EUR"},{"id":"e24","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.316 x 133,07/123,47 = 1.418, 321212 EUR"},{"id":"e25","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.414 x 133,07/123,47 = 1.523, 940876 EUR"},{"id":"e26","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.560 x 133,07/123,47 = 1.681, 292622 EUR"},{"id":"e27","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.706 x 133,07/123,47 = 1.838, 644367 EUR"},{"id":"e28","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:"},{"id":"e29","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR."},{"id":"e30","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-cf088cdd027ef4c683a74bc9","quote":"van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing."},{"id":"e32","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier"},{"id":"e33","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte."},{"id":"e34","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"van de bewijsmiddelen bedoeld in artikel 1409quater"},{"id":"e35","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid."}],"actor":{"text":"An employer (or other payer) that pays wages and receives a notice of assignment or seizure of those wages as third-party debtor (derde-beslagene).","evidenceIds":["e1","e14"]},"action":{"text":"Applies the statutory limits: of a worker’s monthly income from work, the part up to the protected floor is neither assignable nor attachable; the next slices are assignable or attachable only up to one fifth, 30% and 40% in total; the part above the top ceiling without limit.","evidenceIds":["e1","e3","e6","e4","e5","e7"]},"conditions":[{"text":"The protected income of art. 1409 § 1 includes amounts paid under an employment contract, apprenticeship, statute or subscription, work under another’s authority outside an employment contract, and holiday pay. The benefits listed in art. 1410 § 1, such as unemployment benefits and payments by funds for subsistence security, follow the scale of art. 1409 § 1bis instead: the same floor and top ceiling, at most one fifth of the first slice and at most two fifths of everything between the second threshold and the top ceiling.","evidenceIds":["e1","e2","e17","e20","e21"]},{"text":"Amounts are counted after deduction of tax and social security withholdings and of deductions under private and collective agreements on supplementary social security benefits, and income from several such sources received by the same person is aggregated to determine the attachable part.","evidenceIds":["e16","e35","e15"]},{"text":"The attachable amount is reduced per dependent child; the reduction applies from the month after the third-party debtor receives the worker’s declaration, if it has ten working days before the usual payment date, the child’s status is established by the form and one of the proofs of art. 1409quater, and the worker declares on honour that the child has no income above the amount set by the King or that its income was part of a joint tax return.","evidenceIds":["e8","e14","e32","e33","e34"]},{"text":"Meal vouchers that meet the conditions of art. 19bis of the royal decree of 28 November 1969 are not attachable or assignable at all.","evidenceIds":["e9"]}],"exceptions":[{"text":"The limits do not apply when the assignment or seizure is made for maintenance obligations under the listed Civil Code articles.","evidenceIds":["e18","e19"]}],"timing":[{"text":"The base amounts are indexed each year on the smoothed health index of November (base index November 2022); new amounts take effect on 1 January of the following year. The King also adjusts them during the year when the index has moved by more than 5% since the last adjustment. The amounts for 2026 were set by the royal decree of 3 December 2025 on the index of November 2025 and take effect on 1 January 2026.","evidenceIds":["e10","e11","e12","e13","e31","e22","e30"]}],"quantities":[{"text":"Base amounts in the archived text (index November 2022), per calendar month: not attachable up to EUR 1,316; one fifth of the slice EUR 1,316-1,414; 30% of the slice EUR 1,414-1,560; 40% of the slice EUR 1,560-1,706; no limit above EUR 1,706; reduction EUR 81 per dependent child.","evidenceIds":["e7","e6","e4","e5","e3","e8"]},{"text":"Amounts from 1 January 2026 (royal decree of 3 December 2025, arts. 1 and 2), per calendar month: not attachable up to EUR 1,419; one fifth of the slice EUR 1,419-1,524; 30% of the slice EUR 1,524-1,682; 40% of the slice EUR 1,682-1,839; no limit above EUR 1,839; reduction EUR 88 per dependent child.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","Some quotes were cut and stop mid-phrase. Read the original before relying on the wording.","The euro amounts in the Judicial Code text are base amounts tied to the November 2022 index. The royal decree of 3 December 2025 that sets the 2026 amounts is archived (attachable-wage-amounts-royal-decree-2025-12-03, Justel text) and its arts. 1 and 2 and note were read and added; the entry-into-force date of 1 January 2026 comes from the note published with the decree and from art. 1409 § 2. Whether an in-year adjustment under § 2bis changed the 2026 amounts was not verified. Reported by secondary sources, not verified in the archive: a royal decree of 9 December 2026 (Gazette of 17 December 2026) sets new amounts from 1 January 2027 (floor EUR 1,478; thresholds EUR 1,588, EUR 1,752 and EUR 1,916; EUR 91 per dependent child), so the 2026 amounts must not be used from that date.","The procedure for the third-party debtor (declarations, payment to the creditor, the central register of notices) and the Wage Protection Act rules on assignment were not read; see also the proposition on the simplified tax garnishment circular (lk-1bfd87fe-7b67-436b-8c60-d93733da988d). Art. 1410 lists further benefits under the same limits and benefits that are never attachable; only those most relevant to construction workers are summarised.","For Flie: Flie does not compute pay or deductions; the company’s payroll provider applies any assignment or seizure. Flie must not compute attachable amounts or present them as correct. This is an interpretation.","Art. 1410 § 1 opens with “Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op:”; the quote starts after the list of paragraphs. Art. 1412 has two further cases besides maintenance debts (payment to a spouse or other beneficiary under the listed Civil Code articles, and art. 387ter of the Civil Code) that are not summarised here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the Wage Protection Act of 12 April 1965 is archived as wage-protection-act-1965 (Justel consolidated text updated to 14 April 2026) and its chapter on assignment of wages (arts. 27 to 35) was read. It does not contradict the claims, which rest on the Judicial Code, and adds the procedure for an assignment: a deed separate from the main obligation, on pain of nullity (art. 27, p-83f398a454ce6fc766591b23); the assignment takes effect only after the assignee has notified the worker of the intention to execute it, sent the employer confirmation of that notice and, after the opposition period, sent the employer its decision to execute (art. 28, p-6599dbc135a0302c7ae14e29), the notice to the worker enclosing the dependent-child declaration form (art. 28bis); the worker may oppose within ten days by informing the employer, who must inform the assignee within five days and may then withhold nothing until the justice of the peace validates the assignment (arts. 29 and 31); notices by registered post, bailiff's writ or, for those to the employer, an agreed electronic procedure (art. 30); the chapter does not apply to an assignment in an authentic deed (art. 34, p-b09b01a7dbd107609bf7238d). The amounts for 2026 are archived separately (attachable-wage-amounts-royal-decree-2025-12-03, see above). Current force not certified."]}
```

## lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8

- inputSha256: `993b92c5d977d351d7cfd86032d74607d7cc911d990431ecf1d8c43dbaafd4bc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-f1b8c62efd02123abf4c32cf (context), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8","kind":"reference","title":"Labour Act art. 4: the King may extend or disapply the provisions named in art. 3, on a proposal of the joint committees and after advice of the National Labour Council","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen."}],"actor":{"text":"The King, on a proposal of the competent joint committees and after advice of the National Labour Council.","evidenceIds":["e1"]},"action":{"text":"May declare the provisions named in art. 3, if necessary under conditions he sets, wholly or partly applicable to the workers named in that article, or not applicable to workers who fall under them.","evidenceIds":["e1"]},"conditions":[{"text":"Where the National Labour Council performs the task given to the joint committees, it deliberates and decides validly only if at least half of the employer members and half of the worker members are present; only the representatives of employers and workers have a decisive vote; the proposal must also be adopted unanimously.","evidenceIds":["e2"]}],"limitations":["Labour Act of 16 March 1971 (numac 1971031602), read in the archived Justel consolidation updated to 1 June 2026. Art. 4 carries no amendment note in that consolidation. Later amendments were not checked; whether the text is unchanged on the date of use is UNKNOWN.","This is a power of the King. The article itself exempts no employer or worker; an exemption or extension needs a royal decree. Royal decrees under art. 4 were not found in the archive; which exist is UNKNOWN.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3

- inputSha256: `7f501413ae3a2abc3e965f5f2df4fb56c09007e77d401d2507ef1b64479c7e9c`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3","kind":"exception","title":"Labour Act art. 29 § 4: a collective agreement may convert the overtime premium into extra catch-up rest (at least half an hour per 50% hour, one hour per 100% hour)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"kan toelaten dat de krachtens"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"verschuldigde toeslag in bijkomende inhaalrust wordt omgezet."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"<W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"<W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer and employees covered by a collective agreement allowing conversion, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e6"]},"action":{"text":"The overtime premium due under § 1 may be converted into additional catch-up rest.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only under a collective agreement concluded under the Act of 5 December 1968 that allows it.","evidenceIds":["e1"]}],"exceptions":[{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 29 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"Provision in force since 10 July 1993 per the Justel annotation.","evidenceIds":["e4"]}],"quantities":[{"text":"At least half an hour of rest per overtime hour at 50%; at least one hour per overtime hour at 100%.","evidenceIds":["e3"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Whether a PC 124 or company agreement provides such a conversion was not checked. Such rest days count as working time for the art. 26bis average (art. 26bis, § 1).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-07-10","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 29. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-980fb672-e4d9-44be-a863-e2d8476f7a6a

- inputSha256: `a073953f1cc1f796eba7f2a8b14f2058920009d283bf03ee80a31b3325300170`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-30ecc4881ddf991c374898d9 (context), fps-employment-posting-sheet-pc124-fr/p-ecf352347b17665de72d9bad (cited), fps-employment-posting-sheet-pc124-fr/p-3c21055c6a4dd16c3420fcb0 (cited), fps-employment-posting-sheet-pc124-fr/p-662eb36265fce00979bbc866 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-47dc78613078a6a0eeb977c7 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-7de99f986d93e6d2ab5063bf (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-d6f75bb4d48484676491e121 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-25f9b0ff362a185c4190da2a (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c9752298e6496306b6c58778 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-c1a57754649aa12425fd8167 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3127bd479b02719c7314fd84 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-abe90738442a7e1dcdafcbee (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-980fb672-e4d9-44be-a863-e2d8476f7a6a","kind":"threshold","title":"PC 124 posting sheet (FR): accession procedure raises the non-recovery quota of Labour Act art. 26bis, § 2bis from 91 to at most 143 hours; the agreement's raise of the § 1bis internal limit has had no effect since the Act itself set 143 hours from 1 February 2017","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ecf352347b17665de72d9bad","quote":"Art. 4. La procédure des actes ou des CCT d'adhésion déterminée par les articles 7 et suivants de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ecf352347b17665de72d9bad","quote":"cette CCT doit être suivie pour porter la limite interne de 91 heures à 143 heures maximum par année"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"Art. 5. §1er. Lorsque les heures supplémentaires sont fondées sur l'article 25 (surcroît extraordinaire"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"suivants de cette CCT doit être suivie pour porter de 91 heures à 143 heures maximum par année la"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"limite interne et/ou le nombre d'heures pour lesquelles l'ouvrier peut choisir de ne pas récupérer en"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"application de l'article 26bis, §2bis, de la même loi.»"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26,"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e13","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-7de99f986d93e6d2ab5063bf","quote":"Art. 3. In artikel 26bis, § 1bis, van dezelfde wet, ingevoegd bij de wet van 17 augustus 2013 en vervangen bij wet van 5 maart 2017, wordt het derde lid opgeheven."},{"id":"e14","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-abe90738442a7e1dcdafcbee","quote":"Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-fdecc95ae80dc6e03d970048","quote":"het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e18","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e19","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e20","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e21","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer wanting a higher internal overtime limit or non-recovery quota (agreement of 12 June 2014, 123.050, arts. 4 and 5, as reproduced).","evidenceIds":["e1","e3"]},"action":{"text":"For overtime based on art. 25 (exceptional increase of work) or art. 26, § 1, 3° (unforeseen necessity), follows the accession-act or accession-agreement procedure of arts. 7 and following to raise from 91 to at most 143 hours the number of hours the worker may choose not to recover under Labour Act art. 26bis, § 2bis. The agreement (arts. 4 and 5, as reproduced) also names raising the internal limit of art. 26bis, § 1bis from 91 to 143 hours, but the Labour Act itself has set that limit at 143 hours since 1 February 2017 and only a collective agreement made generally binding by the King can raise it further, so the accession changes nothing for that limit.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"timing":[{"text":"Labour Act art. 26bis, § 1bis sets the internal limit at 143 hours in the wording in force from 1 February 2017 (Act of 5 March 2017, art. 5); the third paragraph of § 1bis was repealed from 1 April 2026 by art. 3 of the Act of 18 May 2026 on voluntary overtime and the Social Penal Code (2026-05-18/09); that Act leaves the 143-hour limit and the power to raise it by a generally binding agreement unchanged. The wording of the repealed paragraph is not in the archived texts. The wording of § 1bis before 1 February 2017 is not archived.","evidenceIds":["e7","e8","e9","e12","e13","e14"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces arts. 4, 5 and 7 to 11. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e17","e18","e19","e15","e16","e20","e21","e22","e23"]}],"quantities":[{"text":"Non-recovery quota (§ 2bis): 91 hours per calendar year under the Act; the accession may raise it to at most 143 hours 'par année' (agreement wording); the Act allows 130 or 143 hours under procedures set by the King.","evidenceIds":["e4","e5","e6","e10","e11"]},{"text":"Internal limit (§ 1bis): 143 hours under the Act itself since 1 February 2017; the agreement's 91-to-143 raise for this limit has no effect.","evidenceIds":["e2","e7","e8","e9"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications. For agreement 123050 this is settled by the archived royal decree of 10 April 2015 (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015; see timing).","The saved Labour Act sets the § 1bis internal limit at 143 hours since 1 February 2017, so the accession adds nothing for that limit. For the statutory quota, § 2bis counts 91 hours per calendar year; how the agreement's 'par année' 143 hours are counted (calendar or other year) is unknown. The 180-hour combined cap with royal decree no. 213 is on the next sheet page (not in these passages). A higher internal limit of 280 hours applies to certain road-works undertakings under agreement 155213/CO/124 (see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b) and is not covered here.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: according to the archived labour-act-1971 art. 26bis (p-121770d601780853e9c32a7a, p-b1b2620b0375fa0dd3c87764), § 1bis reads 143 hours from 1 February 2017 (W 2017-03-05/03, art. 5) and only a generally binding agreement can raise it, while § 2bis keeps 91 hours per calendar year raisable to 130 or 143 hours. The current claim is restricted to the § 2bis quota; the § 1bis part is kept as overtaken. The third paragraph of § 1bis was repealed from 1 April 2026 by art. 3 of the Act of 18 May 2026 (W 2026-05-18/09, archived as voluntary-overtime-social-penal-code-act-2026-05-18); its earlier wording is not archived. Art. 3 of the agreement says that it was concluded in application of, among others, the royal decree of 11 September 2013 on the raising procedures (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, p-3127bd479b02719c7314fd84); that decree is not archived, so whether the accession procedure meets its conditions was not checked."]}
```

## lk-afca372f-c806-48f4-b32d-699b4b24d3fd

- inputSha256: `cf78b4b88e0a4a7bda2b515cf8f73ef3250639875a4daf42ed4414d230a13cb5`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afca372f-c806-48f4-b32d-699b4b24d3fd","kind":"exception","title":"Labour Act art. 20bis: annualised \"small flexibility\" through the work rules or a collective agreement (±2 h a day up to 9 h, ±5 h a week up to 45 h)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Deze overschrijding kan enkel toegestaan worden door een in het paritair comit"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer whose work rules or collective agreement introduce a variable schedule under art. 20bis, and its employees, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e11"]},"action":{"text":"May exceed the limits of art. 19, provided the work rules or agreement state at least the average weekly working time and the hours to be worked over a reference period of a calendar year (or another fixed period of twelve consecutive months), and the permitted deviations from the daily and weekly limits.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily deviation at most two hours, daily working time at most nine hours; weekly deviation at most five hours, weekly working time at most 45 hours.","evidenceIds":["e3","e4"]},{"text":"Public holidays and periods of suspension of the employment contract count as working time for the annual calculation (§ 2). Exceedances of the art. 19 limits that result from art. 26, § 1, 1° (work because of an accident that has happened or threatens) and 2° (urgent work on machines or equipment) are not counted in the annual working time (§ 3).","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"The annual number of hours may be exceeded by up to 65 hours per calendar year when arts. 25 and 26, § 1, 3° apply, only by a collective agreement concluded in the joint committee when additional hiring is not possible.","evidenceIds":["e6","e7"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e11","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]}],"timing":[{"text":"Reference period: one calendar year or another fixed period of twelve consecutive months; it cannot be departed from.","evidenceIds":["e2"]}],"quantities":[{"text":"±2 h/day, max 9 h/day; ±5 h/week, max 45 h/week; +65 h per calendar year in the § 4 case.","evidenceIds":["e3","e4","e6"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The new schedules must also be adapted in the work rules (art. 6, 1° of the Act of 8 April 1965); that procedure is not analysed here.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: Art. 20bis as amended by the Act of 5 March 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30

- inputSha256: `d7c44a347728835d9addac6ebfb8cd592f2e1fe741917408664b0475278e0fb2`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e2e1a4df97b6e1e79fd13dcd (context), fps-employment-posting-sheet-pc124-en/p-37a6eca33d8a2caebf6c1505 (cited), fps-employment-posting-sheet-pc124-en/p-f73262305b26d2200fdbdbfb (cited), fps-employment-posting-sheet-pc124-en/p-eb52ed739533b96a3b4e5b74 (context), fps-employment-posting-sheet-pc124-fr/p-d97cf598863e8beab37bc425 (context), fps-employment-posting-sheet-pc124-fr/p-854acaa8eb7e66ad09e29083 (cited), fps-employment-posting-sheet-pc124-fr/p-7afe4c5e8938c34a84e75191 (cited), fps-employment-posting-sheet-pc124-fr/p-2fe3b97ca0dd7a2b28417be9 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30","kind":"definition","title":"PC 124 categories IIA and III: above-average category II workers, marble and stone cutters, drivers under 18 t (IIA); skilled tradespeople with three years' practice and drivers of 18 t or more (III)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"Art. 8. The category III includes the blue collar workers who know their job thoroughly and whose"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"• for the workers who are in possession of a final diploma awarded by a vocational training"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"The operators of motor vehicles with a loading capacity of 18 tonnes and more are assimilated to blue"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-854acaa8eb7e66ad09e29083","quote":"Dans les entreprises de marbrerie et de taille de pierre bleue et blanche, les ouvriers tels que visés à"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"Cette période de trois ans peut être réduite, selon l'appréciation de l'employeur :"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"ouvriers de la catégorie III s'ils possèdent une expérience de 3 ans au moins"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico."},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"caat hebben behaald na 32 uur basisopleiding en na twee positieve"},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"De nieuwkomers die binnen het jaar na aanwerving niet werden"},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"ingeschreven in een opleiding om het bedoelde persoonscertificaat te"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e19","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer classifying a PC 124 manual worker in category IIA or III.","evidenceIds":["e1","e3"]},"action":{"text":"Category IIA: category II workers with more than average ability in the employer's opinion; category II workers in marble and white/blue stone cutting companies; drivers of company vehicles under 18 t loading capacity. Category III: workers who know their trade thoroughly through serious apprenticeship and have practised it skilfully for at least three years; drivers of motor vehicles of 18 t or more; drivers of other trucks with at least 3 years' experience.","evidenceIds":["e1","e2","e3","e5","e6","e8"]},"exceptions":[{"text":"The three-year period may be reduced (per FR: at the employer's discretion) for holders of a vocational school final diploma and for asbestos demolition and removal workers.","evidenceIds":["e4","e7"]},{"text":"Asbestos demolition and removal workers who use specific protective equipment and are exposed to the asbestos risk also move up under art. 6 (category II), as replaced from 1 December 2021: their wage rises to at least that of category II A once they have the person's certificate after 32 hours of basic training and two positive evaluations with the same employer, and after a positive evaluation they move to category III after 2 years. New entrants not enrolled in the certificate training within the year after recruitment move to category II A automatically after 1 year.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"The asbestos rule of art. 6 of agreement 123570/CO/124 was replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021 and made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule is generally binding from 22 December 2021.","evidenceIds":["e18","e19","e20","e21","e22","e23"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Category IV (art. 9) is in passage p-eb52ed739533b96a3b4e5b74, outside these packages, and is not covered here.","The asbestos route is set out in full in lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25. The move to category II A of workers hired after an individual vocational training (art. 5, category I A) is not covered here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-b7d6c858-c482-4a4a-8b1d-fd9f24c42a8d

- inputSha256: `a1da0a2b5ee20630b02ecb9ac4a4b9fa3863ac41e03b6433f4cbc8ab0b9904bf`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-f5afdba6443e432595376d7d (cited), labour-act-1971/p-d9190caa9eae66e3b8b1bee8 (cited), labour-act-1971/p-3a095c551bbc51bfe5690552 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7d6c858-c482-4a4a-8b1d-fd9f24c42a8d","kind":"prohibition","title":"Labour Act art. 39: converted maternity leave for the father or co-parent, with dismissal protection until one month after the leave and a six-month pay indemnity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"in geval van overlijden of hospitalisatie van de moeder, de schorsing van de uitvoering van de arbeidsovereenkomst of de afwezigheden bedoeld in dit artikel, worden omgezet in een verlof voor de werknemer die"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"mag hij niet door de werkgever worden ontslagen totdat een periode van een maand is verstreken die ingaat op het einde van het verlof, behalve om redenen die vreemd zijn aan dit verlof."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De werkgever draagt de bewijslast van deze redenen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De Koning bepaalt de gevallen waarin de in het vorige lid bedoelde vergoeding niet verschuldigd is."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-d9190caa9eae66e3b8b1bee8","quote":"<W 2022-10-07/08, art. 3, 046; Inwerkingtreding : 10-11-2022>"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van deze redenen."}],"actor":{"text":"Employer of a worker who is the father or co-mother (or who meets the conditions of art. 30, § 2 of the Employment Contracts Act of 3 July 1978) and who notifies conversion of maternity leave (death or hospitalisation of the mother, as regulated by the King).","evidenceIds":["e1"]},"action":{"text":"May not dismiss the worker from the notification until one month after the end of the leave, except for reasons unrelated to the leave, which the employer must prove and, at the worker's request, communicate to the worker in writing.","evidenceIds":["e2","e3","e8"]},"exceptions":[{"text":"Dismissal for reasons unrelated to the leave.","evidenceIds":["e2"]},{"text":"The King determines the cases in which the six-month indemnity is not due.","evidenceIds":["e6"]}],"timing":[{"text":"From notice of conversion until one month after the leave ends; acts after the period prepared during it count as dismissal.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Indemnity equal to six months' gross pay if the reason is not unrelated or absent, on top of other termination indemnities.","evidenceIds":["e4"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Duration and conditions of the conversion are set by royal decree (not read).","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 39. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bac26262-b3dd-434a-90a2-6e4653da3fd2

- inputSha256: `e55e6d28ba9f82f0d0c207843bc420f7e4ecf32016a76f550f7089ccdfe354d0`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (context), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (cited), fps-employment-posting-sheet-pc124-en/p-6c4483c7d8d619052c6b29d4 (cited), fps-employment-posting-sheet-pc124-en/p-f0e8a44a011b49a422cf011f (context), pc124-public-holidays-replacement-binding-2026-09-07/p-b389332a5b7e523a460442d9 (context), pc124-public-holidays-replacement-binding-2026-09-07/p-2aecb1e98d1ef99b45a87529 (cited), pc124-public-holidays-replacement-binding-2026-09-07/p-03eba25de0f4531b40fd4ff4 (context), pc124-public-holidays-replacement-binding-2026-09-07/p-c257d110316cb4630ffab260 (context), pc124-public-holidays-replacement-binding-2026-09-07/p-2613838024573546a0f03b93 (cited), pc124-public-holidays-replacement-binding-2026-09-07/p-648795fa40945f1e22c639b9 (context), pc124-public-holidays-replacement-decision-2026-07-02/p-e09ce623cbe3005f1b1ca3af (context), pc124-public-holidays-replacement-decision-2026-07-02/p-10f781d7fc242d0b7dcde548 (cited), pc124-public-holidays-replacement-decision-2026-07-02/p-20005068a2c233dfe540c885 (cited), pc124-public-holidays-replacement-decision-2026-07-02/p-967932132e07037a0b1f940f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bac26262-b3dd-434a-90a2-6e4653da3fd2","kind":"reference","title":"Posting sheet PC 124: ten public holidays (royal decree of 18 April 1974) with replacement days for 2023-2026 and, by a separate binding decision, for 2027-2028, and 20 legal holiday days in a five-day system based on days worked","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7a8c3d24f71275b4942f1c09","quote":"10 Public Holidays (R.D.18 April 1974 art.1) :"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"• Ascension (15/8)"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"20 Legal Holidays (in five-day system):"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"The legal holidays which the worker is entitled to, shall be calculated annually as a function of the sum"},{"id":"e6","sourceId":"pc124-public-holidays-replacement-binding-2026-09-07","passageId":"p-2aecb1e98d1ef99b45a87529","quote":"Artikel 1. De in bijlage overgenomen beslissing van 2 juli 2026 van het Paritair Comité voor het bouwbedrijf betreffende de vervanging van feestdagen in de periode 2027-2028 wordt algemeen verbindend verklaard."},{"id":"e7","sourceId":"pc124-public-holidays-replacement-binding-2026-09-07","passageId":"p-2613838024573546a0f03b93","quote":"Publicatie: 14 september 2026"},{"id":"e8","sourceId":"pc124-public-holidays-replacement-binding-2026-09-07","passageId":"p-2613838024573546a0f03b93","quote":"Inwerkingtreding : 24 september 2026"},{"id":"e9","sourceId":"pc124-public-holidays-replacement-decision-2026-07-02","passageId":"p-10f781d7fc242d0b7dcde548","quote":"- de feestdag van 1 mei 2027 die samenvalt met een zaterdag, vervangen door vrijdag 7 mei 2027;\n- de feestdag van 15 augustus 2027 die samenvalt met een zondag, vervangen door vrijdag 13 augustus 2027;\n- de feestdag van 25 december 2027 die samenvalt met een zaterdag, vervangen door maandag 27 december 2027."},{"id":"e10","sourceId":"pc124-public-holidays-replacement-decision-2026-07-02","passageId":"p-20005068a2c233dfe540c885","quote":"- de feestdag van 1 januari 2028 die samenvalt met een zaterdag, vervangen door maandag 3 januari 2028;\n- de feestdag van 11 november 2028 die samenvalt met een zaterdag, vervangen door dinsdag 26 december 2028."}],"actor":{"text":"Employers of workers in PC 124, including posting employers.","evidenceIds":["e1"]},"action":{"text":"Must respect ten public holidays (New Year, Easter Monday, 1 May, Ascension, Whit Monday, 21 July, 15 August, 1 November, 11 November, Christmas), with replacement days fixed by the committee's decision of 10 February 2022 for 2023-2026 and by its decision of 2 July 2026 for 2027-2028 (generally binding by royal decree of 7 September 2026), and 20 legal holiday days (five-day system) calculated yearly from days worked and equivalent days in the holiday service year.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"The decision of 2 July 2026 was made generally binding by the royal decree of 7 September 2026 (Gazette of 14 September 2026), in force 24 September 2026. Replacement days for 2027: 1 May by 7 May, 15 August by 13 August and 25 December by 27 December 2027; for 2028: 1 January by 3 January and 11 November by 26 December 2028.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The EN sheet labels 15 August as \"Ascension\" (it is Assumption); a translation error in the source. The public holidays and annual holidays legislation and the replacement royal decrees are the authoritative texts: for 2023-2026 the royal decree of 1 April 2022, amended by the royal decree of 30 October 2025 (both cited from the sheet, not read), and for 2027-2028 the royal decree of 7 September 2026 (archived as pc124-public-holidays-replacement-binding-2026-09-07, the decision as pc124-public-holidays-replacement-decision-2026-07-02), which the sheet does not mention.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-c72c620b-67d4-4732-90b2-9849d7377dd4

- inputSha256: `39c1947e0262884495bf875437d3934261cef8c599703ce0593c57983dd40af7`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c72c620b-67d4-4732-90b2-9849d7377dd4","kind":"threshold","title":"Labour Act art. 27: maximum of 11 hours a day and 50 hours a week even when derogations combine (12 h / 50 h or 56 h in art. 22, 2° cases); not for art. 26, § 1, 1°-2° and § 2 cases","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"bedoelde gevallen mag de arbeidsduur nooit"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, "},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorie"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers applying one or more working-time derogations, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e10"]},"action":{"text":"Working time may never exceed eleven hours a day or fifty hours a week, even when several provisions apply simultaneously.","evidenceIds":["e1"]},"conditions":[{"text":"Applying these derogations does not affect Directive 2003/88/EC on working time.","evidenceIds":["e5"]}],"exceptions":[{"text":"Not for cases under art. 22, 2° and art. 26, § 1, 1° and 2° and § 2; in art. 22, 2° cases the limit is 12 h/day and 50 h/week (56 h if no day exceeds 8 h), and those limits too may be exceeded when art. 26, § 1, 1° and 2° and § 2 apply. The King may allow exceeding the 50-hour limit in sectors, categories or branches of undertakings where it cannot be applied, except for workers in an art. 38, § 4 night regime.","evidenceIds":["e2","e3","e6","e7"]},{"text":"The derogations of arts. 22, 1° and 2°, 23 and 24 do not apply to night workers whose work involves special risks or heavy physical or mental strain; a generally binding collective agreement or, failing one, the King defines those risks and strains and may declare some of these derogations wholly or partly applicable to such night workers.","evidenceIds":["e4","e8"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 27 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e10","e18","e19"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e20","e21","e22"]}],"quantities":[{"text":"11 h/day and 50 h/week; 12 h/day, 50 h/week or 56 h/week in art. 22, 2° cases.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Arts. 22 and 26 are not in this package. Directive 2003/88/EC remains applicable (§ 5). Useful as an upper bound for schedule warnings, not as permission.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cb7e2891-6887-4608-8c4d-09d70f2db3af

- inputSha256: `2176649005b50ec63a64701045ee6a39ab7d4011366b4d34368cceae63adf2bf`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-1451bf3bdfa57e2783cc87ec (context), fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (cited), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (context), pc124-cao-2014-06-12-worker-categories/p-2ecfcfdbc0f61a3e6a642827 (context), pc124-cao-2014-06-12-worker-categories/p-5949c77240f8785fc55561c2 (cited), pc124-cao-2014-06-12-worker-categories/p-58cee29776f0a9f979466860 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-e32b843d513904262b4b26ab (context), fps-employment-posting-sheet-pc124-nl/p-b8cb2c3db9302475c07b874e (cited), fps-employment-posting-sheet-pc124-nl/p-b1bf62a76edab3db64df4fe8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb7e2891-6887-4608-8c4d-09d70f2db3af","kind":"definition","title":"PC 124 category I: very simple work and starters without a construction diploma; employer evaluates after nine months at the latest and raises to at least category IA if positive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers responsible for the implementation of very simple work, such as cleaning-up the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers who begin their working life without having obtained a construction diploma after"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"framework of an industrial apprenticeship or an alternating work-linked training. For these"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"workers, the employer shall assess and report after nine months, the degree of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"professionalism and increase, in case of positive evaluation, the wage to at least those of"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"de werkgever uiterlijk na 9 maanden de graad van"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"triel et l'apprentissage construction. Après 9 mois"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"tout au plus, l'employeur évalue le degré de com-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"het industrieel leerlingenwezen en de elterneren-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"gunstige evaluatie, het loon tot minimaal dat van"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze"}],"actor":{"text":"Employer of a PC 124 manual worker in category I.","evidenceIds":["e1","e2"]},"action":{"text":"Category I covers workers doing very simple work requiring no specialisation (site and hut cleaning, moving equipment and materials) and starters without a construction diploma after full-time education or who successfully followed training under the industrial apprenticeship and the alternating construction training; for these starters the employer must evaluate the degree of professional competence after nine months at the latest and, if the evaluation is positive, raise the wage to at least that of category IA.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9","e10","e19","e20"]},"timing":[{"text":"Evaluation after nine months at the latest (agreement art. 4: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus'). The English sheet says 'assess and report after nine months'; the agreement has no fixed moment and no duty to report.","evidenceIds":["e4","e6","e7","e8","e19"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Job classification CLA of 12 June 2014 (123570) as amended in 2019, 2020 and 2022 according to the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Change 2026-12-08: no claim changed at that time. The French sheet version of art. 4 (FR p-c32d97e660dd26c6bf353a71) differs from the English sheet text on three points: the evaluation is due 'après 9 mois tout au plus' (after nine months at most, a latest date and not a fixed moment); it says the employer 'évalue' and has no equivalent of 'and report'; and the second training route is 'l'apprentissage industriel et l'apprentissage construction' where the English says 'industrial apprenticeship or an alternating work-linked training'.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 4 agrees with the French sheet on all three points, in Dutch and French: nine months is a latest date, the employer evaluates (no 'report'), and the training route is the industrial apprenticeship and the alternating construction training ('alternerende bouwopleiding', 'apprentissage construction'). The claim and title were corrected; the English sheet wording is kept only as the sheet's reading. This is the 2014 text; the archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update; the binding royal decree is archived separately (see the update of 9 December).","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Art. 4 (category I) is unchanged by the 2019, 2020 and 2022 amendments; no claim changed. The binding royal decrees are archived separately (see the update of 9 December).","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. Agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 4 (evaluation after nine months at the latest: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus') as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. The royal decree of 6 March 2020 (Gazette of 13 May 2020) binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214; its art. 3 only adds an indent to art. 5 (category IA) and does not touch art. 4. Amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 4, passage p-b8cb2c3db9302475c07b874e) is now archived and was read. It reads as the agreement and the French sheet on the three points noted on 8 December: 'uiterlijk na 9 maanden' (a latest date), the employer 'evalueert' (no duty to report) and 'het industrieel leerlingenwezen en de alternerende bouwopleiding'; the English sheet is the only version that differs.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a

- inputSha256: `1e39f0d010dd9f37f52211b165cf4779d0694ca38141864a1ce232b2cde56bbc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a","kind":"exception","title":"Labour Act art. 14, § 1: in retail shops where Sunday work is not already allowed under art. 13, workers may work on Sunday from 08:00 to noon","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"Nochtans kan de Koning in bepaalde gemeenten :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag verbieden of de duur ervan beperken;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers of retail shops other than those where Sunday work is allowed under art. 13, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e5"]},"action":{"text":"May employ workers on Sunday from 08:00 to noon.","evidenceIds":["e1"]},"exceptions":[{"text":"In certain municipalities the King may prohibit this Sunday work or limit its duration.","evidenceIds":["e2","e3"]},{"text":"In certain municipalities the King may allow it for at most six weeks a year at other hours or for longer when special circumstances require.","evidenceIds":["e2","e4"]},{"text":"Section 1 of chapter III, which holds art. 14, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e13","e10","e11","e12"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"08:00 to 12:00; at most six weeks a year of other or longer hours by royal decree.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Royal decrees made under this paragraph for certain municipalities were not searched. The royal decree of 3 December 1987 repealed two earlier municipal decrees: that of 30 December 1920 (sixteen Brussels municipalities) and that of 9 October 1922 (Ghent, Liège, Antwerp and suburbs).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that extend or limit these exclusions were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1)."}]}
```

## lk-e8a8e493-9a64-4ef9-ba45-18260654f134

- inputSha256: `39e4c77c5d3c785f32ffc261dfe47788e135b146729bf62b8756e13662ccbf8f`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8a8e493-9a64-4ef9-ba45-18260654f134","kind":"reference","title":"Labour Act art. 28: limits may be lowered by generally binding agreement; reductions may not reduce pay; the company's agreed working time counts for arts. 26bis and 29","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers and social partners setting working time, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e6"]},"action":{"text":"Maximum working-time limits may be shortened by a generally binding collective agreement; reductions resulting from the Act may never cause a pay cut; for arts. 26bis and 29 the working time set by the collective agreement applicable in the company counts, even if not generally binding.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"In unhealthy, dangerous or arduous sectors the King may reduce working time below 40 hours a week.","evidenceIds":["e5"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 28 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Consequence for overtime: under art. 29, § 2 overtime is work above lower limits set under art. 28, so the sector or company working time (e.g. a PC 124 weekly schedule below 40 h) can determine when overtime pay starts; the applicable PC 124 working-time agreement must be checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."]}
```

## lk-ed91f1e9-eb94-4abc-b344-6aa30b390664

- inputSha256: `a0b8e1e9947390576ad819c0936c9b97a273db98e2b672b0b9e5f4f61fa4e931`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed91f1e9-eb94-4abc-b344-6aa30b390664","kind":"obligation","title":"Labour Act art. 38: a night-work regime is introduced by collective agreement with all unions in the delegation or by the work-rules procedure, after consulting worker representatives and subject to NAR accompanying measures","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer introducing a work regime with night performances (as defined by royal decree), within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e5","e12"]},"action":{"text":"Introduces it either by collective agreement with all organisations represented in the union delegation or through the work-rules procedure of arts. 11 and 12 of the Act of 8 April 1965, after first consulting worker representatives on necessary adaptations of working conditions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Consultation in the works council, failing that the union delegation, failing both the staff.","evidenceIds":["e4"]},{"text":"The regime may only be applied if the employer respects the NAR collective agreements on accompanying measures for shift work with night performances and for other forms of work with night performances, and the collective agreements concluded in implementation of them.","evidenceIds":["e6","e11"]}],"exceptions":[{"text":"Distribution and e-commerce undertakings (art. 35, § 2) may use a collective agreement or the work-rules procedure without the all-unions requirement; other undertakings may introduce night work for e-commerce logistics by collective agreement.","evidenceIds":["e7","e9"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 38 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e12","e20","e21"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e22","e23","e24"]}],"timing":[{"text":"§§ 1-2 as amended from 1 June 2026.","evidenceIds":["e8"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The NAR agreements (e.g. no. 46 and no. 49) are not cited; the royal decree defining a night regime is recorded under REG-f8914123 but not quoted here.","No executable rule; empty collections do not imply absence. Not legal advice.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ef4dc49f-473e-440b-a91d-24e625e30da8

- inputSha256: `21a4a6c3ac8e4149c2f5012c09925a0f1fda97dee48d7ddc4cd44adfa5826d93`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (cited), joint-subcommittees-royal-decree-1985-03-13/p-e367f87c55232d5dc054bf74 (context), joint-subcommittees-royal-decree-1985-03-13/p-ce33cd4db86655bbf47faecd (cited), joint-subcommittees-royal-decree-1985-03-13/p-2021504232c8b42fe26d2d76 (context), joint-subcommittees-royal-decree-1985-03-13/p-6ed01121a9eb340ab3b83468 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef4dc49f-473e-440b-a91d-24e625e30da8","kind":"definition","title":"Joint sub-committee for the metal trade: manual workers of undertakings mainly trading civil-engineering and other metal goods, chandeliers, sanitary and central-heating equipment without installation, or operating vending machines (royal decree of 13 March 1985, art. 1, 4)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-ce33cd4db86655bbf47faecd","quote":"Inwerkingtreding : 26 april 1985"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :"},{"id":"e4","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :"},{"id":"e5","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,"},{"id":"e6","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"2° fietsen,"},{"id":"e7","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"3° landbouwmateriaal, met inbegrip van de landbouwtractoren,"},{"id":"e8","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,"},{"id":"e9","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"5° mechanische, elektrische of elektronische kantoormachines,"},{"id":"e10","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;"},{"id":"e11","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"b) de handel in kroonluchters;"},{"id":"e12","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"c) de handel in sanitair en centrale verwarming zonder plaatsing;"},{"id":"e13","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen."},{"id":"e14","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit."},{"id":"e15","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen."},{"id":"e16","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf."},{"id":"e17","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit."},{"id":"e18","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>"}],"actor":{"text":"Joint Sub-committee for the metal trade (Paritair Subcomité voor de metaalhandel), set up by art. 1, 4 of the royal decree of 13 March 1985.","evidenceIds":["e3"]},"action":{"text":"Is competent for manual workers and their employers in undertakings that mainly carry out: a) wholesale (including import-export) or retail of civil-engineering and/or internal-transport equipment, bicycles, agricultural equipment including tractors, electrical and electronic equipment specifically for road vehicles, mechanical, electrical or electronic office machines, and any other metal object and/or mechanical appliance, even if they usually work, finish, maintain, repair or fit these goods; b) trade in chandeliers; c) trade in sanitary and central-heating equipment without installation; d) operation, including repair or maintenance, of vending machines, billiards and other electrical or electronic games; e) one or more operations of handling or distribution of goods (storage, stowing, dispatch, packing or repacking into smaller units, marking or any other activity aimed at keeping, selling or delivering goods) for undertakings under this sub-committee or for undertakings established abroad carrying out the same activity, provided these activities are an inseparable part of a trading activity.","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"conditions":[{"text":"For the trade under point a) only: the sub-committee applies only where the undertaking is not under the electricians' sub-committee (installation and distribution) or the precious-metals sub-committee.","evidenceIds":["e4"]},{"text":"For point e) only: the handling or distribution operations must be an inseparable part of a trading activity.","evidenceIds":["e14"]}],"exceptions":[{"text":"Excluded: undertakings under the Joint Committees for metal, machine and electrical construction, garages, department stores or large retail.","evidenceIds":["e3"]},{"text":"Point e): the sub-committee is not competent where the undertaking mainly carries out transport for third parties or falls under the Joint Committee for the port industry.","evidenceIds":["e16"]},{"text":"Excluded: undertakings assimilated to undertakings carrying out only logistics for third parties as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a trading activity.","evidenceIds":["e17"]}],"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012 (royal decree of 24 October 2012, art. 1). Amendments or repeal after the archived consolidation of 13 December 2012 are not verified; current applicability is unverified. Sub-committee numbers (such as 149.0x) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this sub-committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test (see the remark on PC 124).","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Relevance to construction: a sanitary or heating firm that sells without installing may fall under this sub-committee rather than PC 124, which covers installing them; point a) also covers trade in civil-engineering equipment even where the trader fits it. Not verified for any company. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity. A trader that also regularly installs can therefore fall under PC 124.","The logistics-exclusion sentence appears identically after items 1 and 2 of art. 1 in the preceding passage; e17 is the one in this passage, closing item 4 (metal trade).","LR5 improvement 2026-12-11: split from the compound record lk-5e6669cd-b650-4be2-8067-ff4f866660c9, which defined three sub-committees with different scopes and exclusions in one proposition and stated none of their exclusions. This record is based on the same archived consolidated art. 1; the original keeps its text, evidence and history.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-subcommittees-royal-decree-1985-03-13 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"1985-04-26","evidenceIds":["e2"],"note":"Entry into force of the royal decree of 13 March 1985 according to the archived Justel metadata."},"applicationUntil":{"status":"UNKNOWN","note":"The archived consolidation (updated to 13 December 2012) shows no end date; later amendments or repeal were not verified."},"transitional":[{"text":"Point e) and the logistics exclusion were inserted by the royal decree of 24 October 2012, art. 1, in force 23 December 2012 according to the Justel note.","evidenceIds":["e14","e17","e18"]}],"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5e6669cd-b650-4be2-8067-ff4f866660c9","evidenceIds":["e3"],"note":"Atomic successor: the metal-trade sub-committee (art. 1, 4), with its full scope including point e) and its committee, transport, port and logistics exclusions."}]}
```

## lk-f3badd61-a25b-4f29-967c-11da79a2c61d

- inputSha256: `aa6547df644fb52888c629475e1ecd65dd6bf513359d2e5ee8509ccc1aba0bac`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-090af73db45f2aab30209eb4 (context), fps-employment-posting-sheet-pc124-en/p-0c1e7e265e534f349cc5da8d (cited), fps-employment-posting-sheet-pc124-en/p-d7f00053dcf7bc9ceb56b3ac (cited), fps-employment-posting-sheet-pc124-en/p-5ea19936b25cfbdd08cf810b (context), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c5fa099f2a7970b464f2ce6b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-9d861fa29e7bd017e7260eac (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-a036e4cc44a00f6da7e820a4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3badd61-a25b-4f29-967c-11da79a2c61d","kind":"deadline","title":"PC 124 catch-up period (CLA 123050 art. 6): the period for recovering exceedances of working time under Labour Act art. 26bis is one year, from 1 April to 31 March; from 1 July to 30 June for firms installing heating, ventilation and air-conditioning or sanitary installations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0c1e7e265e534f349cc5da8d","quote":"The catch-up period of one year is set from 1 April to 31 March."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"• the construction of installations for heating, ventilation and air conditioning;"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0c1e7e265e534f349cc5da8d","quote":"Art. 6. § 1. Pursuant to Article 26 bis of the Labour Code of March 16, 1971, the catch-up period for"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"§ 2. In deviation of paragraph 1, the catch-up period of one year is set from 1 July to 30 June for the"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"• the construction of sanitary facilities."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"récupération des dépassements de la durée du"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"travail est portée à une année."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"van 1 april tot 31 maart."},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"annuelle de récupération est fixée du 1er juillet au"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• de travaux d'installation de chauffage, de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• de travaux d'installations sanitaires."},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-c5fa099f2a7970b464f2ce6b","quote":"De inhaalperiode van één jaar wordt vastgesteld van 1 april tot 31 maart."},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-9d861fa29e7bd017e7260eac","quote":"§ 2. In afwijking van paragraaf 1, wordt de inhaalperiode van één jaar vastgesteld van 1 juli tot 30 juni voor de ondernemingen waarvan de activiteit bestaat uit het uitvoeren van :\n- het aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;\n- het aanleggen van sanitaire installaties."},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e18","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e19","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers whose manual workers exceed the working-time limits and must recover the exceedances under Labour Act art. 26bis.","evidenceIds":["e3","e6"]},"action":{"text":"In implementation of Labour Act art. 26bis, the recovery (catch-up) period for exceedances of working time is one year, fixed from 1 April to 31 March.","evidenceIds":["e1","e3","e6","e7","e8","e13"]},"exceptions":[{"text":"By derogation, the one-year period runs from 1 July to 30 June for firms whose activity consists of installing heating, ventilation and air-conditioning or sanitary installations.","evidenceIds":["e2","e4","e5","e9","e10","e11","e14"]}],"timing":[{"text":"Reference year 1 April to 31 March; 1 July to 30 June for heating, ventilation, air-conditioning and sanitary installation firms.","evidenceIds":["e1","e4","e8","e9"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces art. 6. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e15","e16","e17","e13","e14","e18","e19","e20","e21"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, in force 1 January 2014 per its art. 14 § 1), the royal decree of 10 April 2015 declaring it generally binding (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015, with the agreement as annex) and the FPS Employment posting sheet for joint committee 124, English version (guidance, INSTRUCTION). Later amendments to arts. 5 and 6 were not found in the archived PC 124 texts but are not certified absent.","The same periods are also recorded in lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a. How exceedances are counted and recovered is governed by Labour Act art. 26bis, not read in full for this record.","LR5 improvement 2026-12-11: split from the compound record lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910, which recorded this period as the timing of the art. 5 § 2 opt-out exception (now lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455). Art. 6 is a separate, independently amendable rule. The deposited CLA 123050 is cited, including its sanitary-installations indent.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910","evidenceIds":["e6"],"note":"Atomic successor: CLA 123050 art. 6 (one-year catch-up period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927

- inputSha256: `a733b242d7d947c73a3e6dcacabada697b009dd22cda51aa27f2b0ad59a5813c`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-87150b8ed5571b7e039a88b9 (context), joint-committee-pc124-royal-decree-1975/p-0a9019546cbeccacc75dc80f (cited), joint-committee-pc124-royal-decree-1975/p-2fe60992d7820e45523daae8 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), fps-employment-competent-joint-committee/p-603f3df9b99b811819cd1217 (context), fps-employment-competent-joint-committee/p-7b5bc1932485fe1fd20a3786 (cited), fps-employment-competent-joint-committee/p-49c844a90909f0221fae7276 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927","kind":"definition","title":"Joint Committee for construction (PC 124): manual workers of undertakings whose usual activity is building work, and of undertakings that fit wooden objects that become immovable; exclusions for third-party logistics, some wholesalers and waste processing, and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen"},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de studiebureaus voor grondonderzoek en stabiliteitsstudies;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-0a9019546cbeccacc75dc80f","quote":"Inwerkingtreding : 29 april 1975"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen in onroerende goederen). <KB 15-10-1982>"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen;"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren."},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;"},{"id":"e14","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>"},{"id":"e15","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e16","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e17","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>"},{"id":"e18","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"},{"id":"e19","sourceId":"fps-employment-competent-joint-committee","passageId":"p-7b5bc1932485fe1fd20a3786","quote":"een werkgever onder het paritair comité kan vallen op basis van een normale activiteit, gedefinieerd als een activiteit die de occasionele activiteit uitsluit maar die niet noodzakelijk de hoofdactiviteit vormt (bijvoorbeeld het paritair comité voor de bouwnijverheid nr. 124)"}],"actor":{"text":"Joint Committee for construction (Paritair Comité voor het bouwbedrijf).","evidenceIds":["e1"]},"action":{"text":"Is competent for employees who mainly do manual work, and their employers, in undertakings whose usual activities are building, altering, finishing, maintaining, repairing or demolishing buildings and works (point a), and in undertakings that make and also fit, or only fit, wooden objects and products that become immovable by destination (point b).","evidenceIds":["e1","e2","e10"]},"conditions":[{"text":"Also listed under point a): undertakings and private persons who regularly put up buildings for their own account or for sale; undertakings hiring out equipment to those undertakings; undertakings for sea and river investigation that do not fall under another joint committee; real-estate undertakings; wholesale of new or recovered building materials; treatment, storage, sorting and processing of waste, other residues and soil released by building works; soil-investigation and stability-study bureaus.","evidenceIds":["e3","e4","e11","e5","e6","e7","e9"]},{"text":"FOD WASO guidance (not law) on the 'normal' (gewone) activity: PC 124 is an example of a committee whose scope decree departs from the principle that the committee follows the main activity; an employer can fall under it on the basis of a normal activity, which excludes an occasional activity but need not be the main activity.","evidenceIds":["e19","e2"]}],"exceptions":[{"text":"Wholesale of building materials: not the undertakings whose workers fall under another joint committee because of the specific nature of the building materials traded.","evidenceIds":["e12"]},{"text":"Waste, residues and soil from building works: not the recovery or processing of waste of plastics or other chemical products, nor the operation, industrial treatment and recovery of waste, by-products and sludge by physico-chemical or chemical processes.","evidenceIds":["e13"]},{"text":"Not competent for undertakings assimilated to undertakings that carry out only logistics activities for third parties, as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a trading activity.","evidenceIds":["e14"]},{"text":"Not competent for the seagoing staff of undertakings that carry out dredging at sea (since 1 July 2014).","evidenceIds":["e15","e16"]}],"timing":[{"text":"The decree entered into force on 29 April 1975. Later decrees changed art. 1: those of 1982 and 2001, among others, added listed activities; that of 1987 (in force 26 October 1987) added occasional builders; those of 7 May 2007 (in force 10 June 2007) and 4 August 2014 (in force 1 July 2014) added exclusions, for third-party logistics undertakings and for the seagoing staff of undertakings dredging at sea.","evidenceIds":["e8","e9","e17","e18","e14","e16"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Art. 1 attaches the committee to undertakings whose 'usual' (gewone) activities are of the listed kind and does not define that term; whether a given company has such an activity cannot be established from this text alone. That a normal activity need not be the main activity rests on FOD WASO guidance (see lk-32ead0a0-8118-493b-ad1b-e234c970064b).","White-collar staff of construction companies fall under other committees (not in this text).","The occasional builders of the last part of art. 1 are recorded in lk-67e95639-28d3-4660-bd83-c3159f4635fd; the list of works carried out by or assimilated to these undertakings, with its own exclusions, is recorded in lk-069f8763-be82-40b5-8204-c5abfae8db9d and is not repeated here.","No executable rule; empty collections do not imply absence of further conditions or exceptions."]}
```

## lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d

- inputSha256: `d58c7153220b5202dbc4fa7f41d3142f0f26f942a94437622cb327b129c32d7a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (cited), fps-employment-posting-sheet-pc124-en/p-d8d80f6cf587bdce99268966 (context), fps-employment-posting-sheet-pc124-en/p-662cacc9c5b5b38d3436fcdb (cited), fps-employment-posting-sheet-pc124-en/p-826a3ddff4badd39074a973e (cited), fps-employment-posting-sheet-pc124-en/p-b0e705ea26b68bb4922309fc (context), fps-employment-posting-sheet-pc124-fr/p-ad89dc7cf6123530493c5567 (context), fps-employment-posting-sheet-pc124-fr/p-51bf59dda4d2799b79e95c31 (cited), fps-employment-posting-sheet-pc124-fr/p-82bec81c5947adebbe0506d3 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (cited), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5ce04b79083f3ce32b9bb53 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-66010546c6e6480ad1d6cd0b (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-32af23e4046d664e29b8d8b3 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-4d5c8eba83559f29ccd78abc (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-af79276fca6ec5c6abe54c5a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6a5a2f9f8b0ea80540768c2e (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e20d759a4ea58abe5f765a46 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-bfed1ca2fe44426c717d0937 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-78732f57abcfe695be19e42f (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-d5e1d28f638854e61cbfb27a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-28031d8c22c31a45f70a32f1 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d","kind":"threshold","title":"PC 124 ready-mixed concrete: up to 10 hours a day, average 40 hours a week over 1 April to 31 March, kept as a rule by rest days; above a 24-hour pot, also by shorter days of at least 6 uninterrupted hours with the agreement of art. 7 § 5; no negative balance; schedules introduced after the information procedure of arts. 7 and 8","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"As far as the conditions laid down by art.4bis are respected, the working week is observed by granting"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"hours. The working day cannot be interrupted. A negative balance shall not be tolerated."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"est interdit d'avoir des soldes négatifs."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-67c76f2de85f22a2a95fbd7d","quote":"Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-662cacc9c5b5b38d3436fcdb","quote":"§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"arbeidsduur vastgesteld worden op 10 uren per dag."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5ce04b79083f3ce32b9bb53","quote":"gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"§ 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde"},{"id":"e30","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"§ 2. De compensatie gebeurt naar rato van één rustdag per 8"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-502f72b2177cc902cc147674","quote":"de interne limiet van 65 uren, bedoeld in artikel 26bis van de"},{"id":"e33","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"is de rusttijd tussen twee prestaties ten minste 11 uren."},{"id":"e34","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"§ 2. De werkgever overhandigt aan de syndicale afvaardiging de"},{"id":"e35","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"diging tekenen een ontvangstbewijs en overhandigen dit aan de"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne-"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"king van een bericht in de lokalen van de onderneming met de tekst"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin-"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"komst. Een kopie van het ontvangstbewijs wordt bij deze informatie"},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"worden aangeplakt in de onderneming en maken integrerend deel uit"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"van het arbeidsreglement vanaf de verzending aan de voorzitter van"},{"id":"e42","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e43","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e44","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e47","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-3b9debf016b10b94e07b14fe","quote":"regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de"},{"id":"e48","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-d5e1d28f638854e61cbfb27a","quote":"§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt."},{"id":"e49","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."}],"actor":{"text":"Employer of manual workers in a ready-mixed concrete company.","evidenceIds":["e1","e27","e28"]},"action":{"text":"May set working time at 10 hours per day, provided the average weekly working time over 1 April to 31 March does not exceed 40 hours, kept by paid full rest days and/or shorter schedules.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"As a rule the 40-hour average is kept by granting rest days (art. 4bis § 1), at one rest day per 8 additional hours worked (§ 2); the compensatory rest must fall on a day the worker would normally have worked. Rest must also be granted in full days when the internal limit of art. 26bis of the Labour Act of 16 March 1971 is reached (65 hours in the text of the 2009 agreement; art. 26bis, § 1bis of the Act itself has set 143 hours since 1 February 2017, and whether the 65 hours of the agreement still trigger the rest is not settled), or when the days of §§ 1 and 2 do not suffice before the end of the 12-month period (§ 3).","evidenceIds":["e29","e30","e31","e32","e45","e46"]},{"text":"Art. 4ter says that art. 4bis leaves untouched the internal limit of 130 hours set by art. 3 of the agreement of 29 September 2005 (77062/CO/124). That agreement was repealed from 1 January 2014 by art. 14 § 3 of agreement 123050/CO/124 of 12 June 2014, so the 130-hour limit no longer rests on it; the Labour Act now sets 143 hours (art. 26bis, § 1bis).","evidenceIds":["e47","e48","e49","e45"]},{"text":"Beyond a pot of 24 hours recovered as full days, shorter schedules are allowed with a minimum of 6 hours a day, without interruption, and no negative balance.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"The shorter-schedule regime of art. 4bis § 4 may be introduced only with the agreement of the union delegation or, where there is none, of the workers; that agreement is submitted through an employers' organisation to the joint committee for approval (art. 7 § 5 of agreement 80435 as completed by agreement 96323).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Where the starting time is changed under art. 3 § 1, the rest between two shifts is at least 11 hours (art. 4 § 1, third paragraph, as replaced).","evidenceIds":["e33"]},{"text":"Introduction of the new schedules (art. 7 of agreement 80435): the employer hands the agreement's text to the union delegation and informs its members beforehand, who sign a receipt (§ 2); without a union delegation, the workers are informed beforehand by posting a notice with the agreement's text in the company premises, and they sign a receipt, which may be a list of names and signatures (§ 3); after that prior information the company informs the chair of the joint committee, attaching a copy of the receipt (§ 4). The schedules are posted and form part of the work rules from the sending of that information to the chair (art. 8).","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41"]}],"timing":[{"text":"The rules summarised here are art. 4 of agreement 80435/CO/124 as replaced, and art. 4bis as inserted, by art. 3 of agreement 96323/CO/124 of 8 October 2009, in force from 1 October 2009. Agreement 96323 was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); agreement 80435 by the royal decree of 18 May 2008. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 October 2009 is less than a year before 20 August 2010, so the replaced art. 4 and the new art. 4bis bind generally from 1 October 2009.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"No later amendment of arts. 4 and 4bis is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e42","e43","e44"]}],"quantities":[{"text":"Overtime allowance due above 10 hours a day or 1,752 hours in the reference period.","evidenceIds":["e8"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-662cacc9c5b5b38d3436fcdb, p-67c76f2de85f22a2a95fbd7d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA of 26 June 2006 (80435), amended by CLA of 8 October 2009 (96323), as summarised on the sheet; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-b0e705ea26b68bb4922309fc and p-67c76f2de85f22a2a95fbd7d (art. 4ter, art. 5) are context; the sheet still gives art. 4ter with the inner limit of 130 hours under the CLA of 29 September 2005 (77062/CO/124), which was repealed from 1 January 2014 (see the conditions).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decree of 13 June 2010 binding agreement 96323 is now archived as pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 (Gazette of 20 August 2010, annex in Dutch and French) and was read, with the royal decree of 18 May 2008 binding 80435 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18). They settle what the sheet only asserted: art. 4 § 1 (10 hours a day), art. 4 § 2 (weekly average of 40 hours over 1 April to 31 March, kept by paid full rest days and/or shorter schedules, subject to art. 4bis) and art. 4bis § 4 (above a pot of 24 hours recovered in full days, shorter schedules of at least 6 hours a day, without interruption, no negative balance) read as summarised here and are generally binding from 1 October 2009. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. Also in the annex, and stated in the conditions: art. 4 § 1 keeps 11 hours of rest between two shifts when the start time is changed under art. 3 § 1; art. 4bis §§ 1 to 3 make rest days the rule (one rest day per 8 additional hours, to be granted on bad-weather days or in periods of lack of work, and in full days when the internal limit, 65 hours in that text, is reached); under the new art. 7 § 5 the art. 4bis § 4 regime needs the agreement of the union delegation or, without one, of the workers with approval by the joint committee. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. The overtime thresholds are art. 5 of 80435 in the 2008 Gazette annex (supplement due when working time exceeds 10 hours a day or 1,752 hours over the period of art. 4 § 2), which 96323 does not change.","LR5 improvement 2026-12-11: the title now states rest days as the rule (art. 4bis § 1) and shorter days only above the 24-hour pot with the art. 7 § 5 agreement; conditions were added for art. 4bis §§ 1 to 3 (rest days, full days at the internal limit, 65 hours in the 2009 text), the 11-hour rest of art. 4 § 1 and the introduction procedure of arts. 7 §§ 2-4 and 8 (Gazette annex of 2008, which 96323 completes only with § 5); the actor now cites art. 1 of 80435. Amendments after 2009, as far as the archive goes: agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only; it is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e8a8e493-9a64-4ef9-ba45-18260654f134)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e8a8e493-9a64-4ef9-ba45-18260654f134)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e8a8e493-9a64-4ef9-ba45-18260654f134)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-5c74040e-41bd-4c0a-b16f-e80d163069e4, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8, lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-e8a8e493-9a64-4ef9-ba45-18260654f134, lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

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

### labour-act-1971 p-bc3295d6a8b18164afb8d61d (context by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (cited by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Art. 61. In artikel 90 van het Wetboek van de inkomstenbelastingen 1992, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, laatstelijk gewijzigd bij de wet 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, worden de woorden "1°ter," ingevoegd tussen de woorden "onverminderd het bepaalde in 1°bis, "en de woorden "8° en 10°, winst of baten,";
2° in het eerste lid, 1°bis, worden in de bepaling onder b), ingevoegd bij de wet van 1 juli 2016, gewijzigd bij de wet van 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de woorden "of een elektronisch platform dat door een overheid wordt georganiseerd" opgeheven;
3° in het eerste lid wordt in de plaats van de bepaling onder 1°ter, ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de volgende bepaling onder 1°ter ingevoegd :
"1°ter de vergoedingen voor verenigingswerk als bedoeld in hoofdstuk 8 van de wet van 24 december 2020 betreffende het verenigingswerk, wanneer aan alle onderstaande voorwaarden is voldaan :
a) het betreft vergoedingen die de belastingplichtige, die gewoonlijk en hoofdzakelijk een beroepsactiviteit uitoefent overeenkomstig één van de in artikel 4, § § 1 en 2, van de voormelde wet vermelde voorwaarden of bij toepassing van artikel 4, § § 3 en 4, van diezelfde wet van die tewerkstellingsvoorwaarde is vrijgesteld, verkrijgt van een organisatie als bedoeld in artikel 2, 3°, van diezelfde wet voor prestaties als bedoeld in artikel 3 van diezelfde wet en die vergoedingen beantwoorden aan de in artikel 27, § 1, derde lid, van dezelfde wet vastgelegde voorwaarde inzake de minimumvergoeding;
b) voor de prestaties is een schriftelijke overeenkomst gesloten overeenkomstig artikel 6 van de voormelde wet;
c) alle prestaties evenals de voor de prestaties overeengekomen vergoeding worden elektronisch geregistreerd overeenkomstig artikel 35 van de voormelde wet;".
```

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-5c74040e-41bd-4c0a-b16f-e80d163069e4)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### joint-committees-royal-decree-1971-02-09 p-10435762d4155c792932ce97 (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. [10 Voor de werknemers die hoofdzakelijk handenarbeid verrichten en hun werkgevers of, voor zover dit uitdrukkelijk bepaald wordt, voor de werknemers in het algemeen en hun werkgevers:]10
[Paritair Comité voor het groefbedrijf, te weten de leisteengroeven, coticulegroeven en groeven van slijpsteen voor scheermessen; marmergroeven en -zagerijen; hardsteengroeven en groeven van uit te houwen kalksteen; porfiergroeven; zandsteen- en kwartsietgroeven; graverijen en groeven van niet uit te houwen kalksteen; bitterspaatsteengroeven en bitterspaatovens; porseleinaardegroeven; steengroeven, cementfabrieken en kalkovens van het administratief arrondissement Doornik met uitzondering van de cementfabrieken die deel uitmaken van ondernemingen uit het cementbedrijf waarvan de activiteiten en de tewerkstelling hoofdzakelijk buiten het administratief arrondissement Doornik plaatsgrijpen; exploitaties van grint en van zand; exploitaties van vuurstenen, uitgenomen de vuursteengroeven afhangende van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; het steenkapperswerk verricht hetzij op de werven die in de onmiddellijke aanhorigheid van de ontginningen gelegen zijn, hetzij op de werven die er aan grenzen, hetzij in de ondernemingen die slechts steen bewerken en in een bepaalde straal van de plaats of plaatsen van ontginning gelegen zijn; de ondernemingen waar steenkoolafval wordt teruggewonnen, die niet ressorteren onder een ander paritair comité] <KB 1992-01-08/32, art. 1, 012; Inwerkingtreding : 31-01-1992>
Paritair Comité voor de ijzernijverheid, te weten voor de ondernemingen die als hoofdactiviteit een of meerdere van volgende bedrijvigheden uitoefenen :
klaarmaken en agglomereren van ijzererts;
voortbrenging van gietijzer;
voortbrenging van ruw staal en ruw ijzer in staven of in half-fabrikaten door middel van voortdurend gieten;
warmwalsen;
koudwalsen van plaatijzer;
koudwalsen van bandijzer voor de fabricage van blik;
fabricage van ongelaste buizen;
laboratoria voor controle en navorsing op het gebied van de ijzernijverheid.
De bevoegdheid van het comité strekt zich eveneens uit tot al de bedrijvigheden uitgeoefend door ondernemingen, zowel optredend afzonderlijk als onderling gegroepeerd, en die het bijkomstig uitmaken van een van die welke in het eerste lid werden beoogd. Maken dergelijke nevenbedrijvigheden uit :
de voortbrenging van cokes, elektrische drijfkracht en zuurstof;
de behandeling van bijprodukten der cokesfabrieken, hoogovens, staalfabrieken en walserijen;
de onderhoudswerkplaatsen van de ijzernijverheidsinstallaties;
fabricage van vormen in gietijzer en van vormen in staal;
het smeden, persen en fabricage van schroefdraadartikelen;
het koudwalsen en het plooien van ander bandijzer dan dat wat voor de blikfabricage is bestemd;
de metallieke of chemische bekleding van plaatijzer en van bandijzer;
```

### joint-committees-royal-decree-1971-02-09 p-e8ae0cc866ad5ae87b0a1f9c (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
het draadtrekken van machinedraad en de aanverwante bedrijvigheden;
fabricage van gelaste buizen.
[Paritair Comité voor de non-ferro metalen, te weten voor de ondernemingen die als hoofdactiviteit hebben , de voortbrenging van non-ferro metalen of de eerste activiteiten van hun verwerking tot half-fabrikaten.] <KB 1984-07-09/31, art. 1, 005>
[Paritair Comité voor het ceramiekbedrijf, te weten de volgende bedrijfssectoren : vaatwerk in faience en in porselein of in andere ceramiekprodukten; fantasieartikelen in ceramiek; elektrotechnisch en industrieel porseleinwerk; ceramiekbekleding in faience en in zandsteen; vloertegels in fijn aardwerk en in half-zandsteen; sanitaire artikelen in ceramiek, vuurvaste bakstenen in kiezelachtige aluinaarde, in silicium en andere vuurvaste produkten, de isolerende vuurvaste produkten inbegrepen; smeltkroezen in grafiet- en potlooderts; vloerstenen voor fabrieken; pannen en bijprodukten; slijpstenen, schuurlinnen en schuurpapier; [...]; bouwkundige stukken voor de bekleding van binnen- en buitenmuren, muurbekleding; [...]; emaillering op een steunmiddel in ceramiek, daarin het steunmiddel in gebakken aarde begrepen; ontginning van grondstoffen voor het ceramiekbedrijf zoals potaarde, kwarts, strandkeitjes, veldspaat; veldsteengroeven afhangend van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; ondergrondse ontginningen van vormaarde van het Condrozgebied en openluchtexploitaties tussen Samber en Maas en van de oude gemeenten Baudour, Hautrage, Sirault en Villerot die thans van de stad Saint-Ghislain afhangen;] [de versiering van ceramiekprodukten;] [potten als gebruiks- en siervoorwerp.] [1 NOTA : het KB 2010-02-10/07 tot wijziging van onderhavig besluit wat betreft het Paritair Comité voor gewoon pottengoed in potaarde, art. 1, beschikt dat in onderhavig § 1, gewijzigd bij KB van 20 september 2009 (wijziging waarvan Justel geen kennis heeft), het lid 6 opgeheven wordt.]1 <KB 20-12-1978> <KB 1983-07-06/32, art. 1, 003> <KB 1993-08-27, art. 1, 014; Inwerkingtreding : 24-09-1993>
[Het Paritair Comité voor de schoonmaak, te weten de ondernemingen die voor rekening van derden hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders schoonmaakactiviteiten verrichten.
Onder schoonmaakactiviteiten worden verstaan : alle activiteiten die tot finaliteit hebben schoon te maken, en waarbij geen herstellingsarbeid wordt verricht en/of stukken worden vervangen (met uitzondering van droge technische filters (filterdoeken) en/of roosters), noch herstellings-, toezichts- of regelarbeid, noch montage of demontage, met uitzondering van de activiteiten die in een voorbehandeling of nabehandeling noodzakelijk zijn om machines toestellen of installaties schoon te maken of na de schoonmaak opnieuw bedrijfsklaar te maken en voor zover dat de voor- en nabehandelingstijd ondergeschikt is aan de behandelingstijd die aan schoonmaak besteed wordt.
Worden, bij wijze van voorbeeld, als schoonmaakactiviteiten beschouwd, de volgende activiteiten :
1° de binnen- of buitenschoonmaak van roerende of onroerende goederen of installaties;
2° het wassen van rollend materieel;
3° het schoorsteenvegen;
4° het verwijderen van graffiti.
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk een van de volgende activiteiten uitoefenen :
1° de ontsmetting van roerende of onroerende goederen;
2° de verdelging van ratten of ander ongedierte;
3° de uitbating van zwembaden, met uitzondering van bijkomstige hotel-, restaurant- en café-activiteiten, de uitbating van baden, douches of toiletten;
4° de activiteiten inzake het in orde of bedrijfsklaar houden of de optimalisatie van de werkomgeving in ondernemingen, scholen, ziekenhuizen, overheidsinstellingen en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
5° de activiteiten inzake het in orde of bedrijfsklaar houden van kamers of publieke ruimten in hotels, restaurants en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
6° het uitbaten van afvalverbrandingsinstallaties;
7° het uitbaten van voor particulieren toegankelijke containerparken, uitgezonderd het vervoer van de containers;
8° het uitbaten van stortplaatsen, uitgezonderd het vervoer van de containers.
```

### joint-committees-royal-decree-1971-02-09 p-22cbb9da7165a6ebeec5af82 (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders, al dan niet gesorteerd afval in bulk of in recipiënt, zoals huishoudelijk afval, grof huisvuil, papier, karton, Plastieken / Metalen / Drankkartons verpakkingen, organisch en ander afval, huis aan huis ophalen, inclusief de inontvangstneming, het laden en het wegbrengen tot het lospunt.
Onder huis-aan-huis ophaling wordt verstaan, een activiteit van ophaling die uitgevoerd wordt met een bepaalde frequentie, volgens een kalender die is vastgesteld door de Staat, een parastataal, een provincie, een intercommunale, een stad of een gemeente en dus niet op verzoek van de particulieren of ondernemingen.
De ophaling van andere dan hierboven bedoelde containers behoort niet tot de bevoegdheid van het Paritair Comité voor de schoonmaak.
Het Paritair Comité voor de schoonmaak is niet bevoegd voor de activiteiten die vallen onder de bevoegdheid van het Paritair Comité voor het textielverzorging, van het Paritair Comité voor de metaal-, machine- en elektrische bouw, van het Paritair Comité voor het garagebedrijf, van het Paritair Comité voor de scheikundige nijverheid, van het Paritair Comité voor het bouwbedrijf, van het Paritair Comité voor het vervoer, van het Paritair Comité voor de ondernemingen waar teruggewonnen grondstoffen opnieuw ter waarde worden gebracht en van het Paritair Comité voor de socio-culturele sector.] <KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>
Paritair Comité voor gewoon pottengoed in potaarde, voor gewoon pottengoed in potaarde.
[Lid 7 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
Paritair Comité voor de voortbrenging van papierpap, papier en karton, te weten volgende bedrijfssectoren : de papierpap-, papier- en kartonfabricage.
Paritair Comité voor het tabaksbedrijf, te weten het sigaren-, sigarillos- en sigarettenbedrijf, alsmede het rook-, kauw- en snuiftabakbedrijf.
[.....] <KB 1985-06-17/30, art. 3, 006>
De elektrische centrales en de gasfabrieken, welke aan een onderneming gehecht zijn, die een andere hoofdbedrijvigheid heeft dan het produceren van gas en elektriciteit, ressorteren onder het paritair comité waarvan de onderneming afhangt.
[elfde lid opgeheven] <KB 1995-09-19/32, art. 1, 017; Inwerkingtreding : 27-10-1995>
[Lid 12 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
[lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[5 Paritair Comité voor de landbouw, [11 bevoegd voor de werknemers in het algemeen en hun werkgevers,]11 te weten :
1. de eigenlijke landbouwondernemingen;
2. de grasteelt en weideboomgaarden, de tabaksteelt en -drogerij, de hopteelt en -drogerij, de teelt van geneeskrachtige kruiden, de teelt van suikerbieten, de teelt van cichoreiwortels, de teelt van landbouwzaad en pootaardappelen, de teelt van teenwilg;
3. de fokkerij, de pluimveeteelt, de bijenteelt, de visteelt, de mosselteelt, de oesterteelt, de kunstmatige bevruchting, met inbegrip van de geheel of gedeeltelijk uitgeoefende activiteiten voor rekening van derden;
4. het onderhouden en verzorgen van paarden, het verhuren van paardenboxen, stallingen en het onderhoud ervan, het geven van instructies in verband met paardrijden, met uitzondering van de werknemers tewerkgesteld aan activiteiten ressorterende onder de bevoegdheid van het Paritair Comité voor het hotelbedrijf;
5. de door de bevoegde overheid erkende diensten voor bedrijfsverzorging in de landbouw;]5
[9 6. de vlasteelt, de hennepteelt, de eerste verwerking van vlas en/of hennep. Onder eerste verwerking wordt verstaan: het scheiden van de verschillende onderdelen van de plant.]9
```

### joint-committees-royal-decree-1971-02-09 p-5feda3ab75ad2fc7d05b295a (context by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
[12 Het Paritair Comité voor de landbouw is niet bevoegd voor de bedienden die ressorteren onder een specifiek bevoegd paritair comité of onder het Aanvullend Paritair Comité voor de non-profitsector.]12
[3 ...]3
Paritair Comité voor het bont en kleinvel, te weten het bereiden en verven der konijnenvellen en andere vellen; de haarsnijderijen, de fabricage van industrieel bontwerk, het ambachtelijk bontwerk; het bereiden en verven tegen maakloon van pelterijen.
[.....] <KB 1983-01-04/30, art. 2, 002>
§ 2. Voor de werknemers die hoofdzakelijk intellectuele arbeid verrichten en hun werkgevers :
Paritair Comité voor de bedienden uit de hardsteengroeven, te weten de ondernemingen voor exploitatie van hardsteengroeven.
[2 ...]2
[.....] <KB 1985-06-17/30, art. 3, 006>
[Lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[Vijfde lid opgeheven] <KB 1995-04-06/36, art. 2, 016; Inwerkingtreding : 07-05-1995>
Paritair Comité voor de notarisbedienden, alsmede voor degenen die tewerkgesteld zijn in elk organisme met eigen notarieel karakter zoals :
Koninklijke Federatie van Belgische Notarissen en de diensten ervan;
Tuchtkamers;
Huizen van notarissen.
§ 3. Voor de werknemers in het algemeen en hun werkgevers :
Paritair Comité voor het filmbedrijf, [te weten de ondernemingen voor de productie of de verdeling van langspeelfilms, de bioscoopzalen en de ondernemingen voor de technische filmbedrijvigheid]. <KB 2001-05-31/40, art. 1, 020; Inwerkingtreding : onbepaald >
Paritair Comité voor het verzekeringswezen, te weten de verzekeringsmaatschappijen met vaste premie en de onderlinge verzekeringsmaatschappijen, zowel de in België gevestigde zetels van buitenlandse maatschappijen als de Belgische maatschappijen.
Paritair Comité voor de makelarij en verzekeringsagentschappen, voor de makelarij en de verzekeringsagentschappen.
[8 ...]8
[13 ...]13
```

### joint-committees-royal-decree-1971-02-09 p-29618799dc83ee81b364ccd3 (context by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9, lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9, lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9, lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
- (de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- het maken en/of het plaatsen van sierschoorstenen;
- het plaatsen van afsluitingen;
- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comité voor het groefbedrijf ressorteert;
- het vervoer te water eventueel door een der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
(- aanmaak van asfalt uitsluitend voor wegenbouw in daartoe speciaal uitgeruste centrales;
- bekistings- en/of ontkistingswerkzaamheden;
- aanleggen van zwembaden;
- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt, met inbegrip van ex situ en in situ reiniging, opslaan en/of behandelen van uitgegraven en getransporteerde grond;
- de verwerking van inerte en niet-gevaarlijke afvalstoffen in installaties die overwegend dienen voor afvalstoffen afkomstig van bouwwerken;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan.
(Tot de bevoegdheid van het paritair comité behoren eveneens, de ondernemingen, met name de natuurlijke personen of de rechtspersonen, of de particulieren, die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.) <KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>
[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1
----------
(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand.
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van die bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een in Ministerraad overlegd koninklijk besluit] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 2°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004 wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Voor 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die voor 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
[1 § 1ter . De maaltijdcheques bedoeld in artikel 19bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis , § § 2 en 3, van hetzelfde koninklijk besluit.
Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412.]1
§ 2. Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan, rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar.
Voor de bedragen vermeld in de eerste drie leden van § 1 en § 1bis is het aanvangsindexcijfer dat van de maand [2 november 2022]2. Voor het bedrag vermeld in het vierde lid van § 1 en § 1bis is het aanvangsindexcijfer [2 dat van de maand november 2022]2.
Elke verhoging of verlaging van het indexcijfer brengt een verhoging of verlaging van de bedragen met zich mee, overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag, vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond tot [3 op de hogere euro]3.
Het aldus aangepaste laatste bedrag mag evenwel nooit lager zijn dan het bedrag bepaald bij [2 artikel 14, § 1, eerste lid, van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, dat van kracht zal zijn op 1 januari van het jaar volgend op de aanpassing, afgerond tot [3 op de hogere euro]3]2.
[2 Voor 31]2 december van elk jaar, worden de nieuwe bedragen bekendgemaakt in het Belgisch Staatsblad. Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing.
[2 § 2bis. De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.
De nieuwe bedragen worden bekendgemaakt binnen de maand die volgt op de verhoging of verlaging. Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.]2
§ 3. De Koning kan bovendien de in § 1 en § 1bis bepaalde bedragen [2 bij een besluit vastgesteld na overleg in de Ministerraad]2 aanpassen, rekening houdend met de economische toestand.
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-f0e12d2f86d0b78adbeaa24c (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
<KB 2015-12-14/03, art. 1 en 2, 092; Inwerkingtreding : 01-01-2016>
<KB 2016-12-11/02, art. 1, 2 en 3, 098; Inwerkingtreding : 01-01-2017>
<KB 2017-12-17/14, art. 1-3, 101; Inwerkingtreding : 01-01-2018>
<KB 2018-12-16/06, art. 1-3, 111; Inwerkingtreding : 01-01-2019>
<KB 2019-12-09/04, art. 1-3, 121; Inwerkingtreding : 01-01-2020>
<W 2020-12-20/02, art. 6, 124; Inwerkingtreding : 24-12-2020; Opheffing : 31-03-2021>
<KB 2021-12-17/06, art. 1-3, 127; Inwerkingtreding : 03-01-2022>
<KB 2023-12-12/05, art. 1, 136; Inwerkingtreding : 28-12-2023>
<KB 2024-12-05/09, art. 1, 140; Inwerkingtreding : 23-12-2024>
<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>
----------
(1)<W 2009-05-06/03, art. 12, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>
(3)<W 2026-02-08/04, art. 55, 147; Inwerkingtreding : 26-02-2026>
```

### judicial-code-part-5-seizure-1967 p-5bdce872b04d149bcd8d86ba (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409bis. <ingevoegd bij W 1993-01-14/34, art. 8, Inwerkingtreding : 1993-03-02> De schuldenaar die niet beschikt over inkomsten als bedoeld in artikel 1409, kan voor hem en zijn gezin de noodzakelijke inkomsten behouden welke berekend worden overeenkomstig de artikelen 1409 (, § 1,) en 1411. <W 2000-03-24/50, art. 3, 034; Inwerkingtreding : 14-05-2000>
Iedere aanspraak van de schuldenaar, steunend op het eerste lid, wordt aan de beslagrechter voorgelegd overeenkomstig artikel 1408, § 3. Deze kan de duur beperken tijdens welke deze inkomsten van de schuldenaar niet voor beslag vatbaar zijn.
```

### judicial-code-part-5-seizure-1967 p-fc12d8b5553c0fedae2f55b9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409ter.<W 2006-07-20/39, art. 16, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De beslagen schuldenaar die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de derde-beslagene en, in afschrift, aan de beslaglegger of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
Per procedure is evenwel één enkele verklaring van kind ten laste vereist, ongeacht het aantal erbij betrokken schuldeisers in elk stadium ervan.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater en de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de beslaglegger of de beslagen schuldenaar aan de beslagrechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De beslaglegger en de beslagen schuldenaar worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De derde-beslagene wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de beslagen schuldenaar en de beslaglegger loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de beslaglegger, van de beslagen schuldenaar en van de derde-beslagene.
Indien de vermeerdering niet werd toegepast door de derde-beslagene, zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze voor zover hij beschikt over een termijn van tien werkdagen vóor de gewone datum van de betaling.
Indien de vermeerdering werd toegepast door de derde-beslagene en in overeenstemming met het tweede lid in zijn handen onbeschikbaar werd gemaakt, wordt het bedrag van de onbeschikbaar geworden vermeerdering al naargelang het geval gestort aan de beslagen schuldenaar of aan de beslaglegger.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast overeenkomstig de paragrafen 2 en 3.
Indien de beslagen schuldenaar onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig paragraaf 3, zonder enige beperking gereïntegreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### judicial-code-part-5-seizure-1967 p-75a003f886069aa348ad198f (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quater.<Ingevoegd bij KB 2004-12-27/41, art. 2; Inwerkingtreding : 30-01-2007> Onverminderd andere mogelijks in te roepen bewijsmiddelen wordt de hoedanigheid van kind ten laste aangetoond ten genoege van recht op een of meer van de volgende wijzen :
een verklaring afgeleverd door een verzekeringsinstelling in het kader van de ziektekostenverzekering, waarin bepaald wordt dat het kind ten laste is van de titularis van de beslagen of overgedragen inkomsten, in de zin van de wetgeving inzake de ziektekostenverzekering;
het attest van gezinssamenstelling die de verblijfplaats van het kind vaststelt op de woonplaats van de genieter van de beslagen of overgedragen inkomsten;
de gerechtelijke beslissing of de overeenkomst die de gedeelde materiële bewaring vastelt, alsook een verklaring op erewoord dat de gerechtelijke beslissing of de overeenkomst wordt nagekomen;
de rekeninguittreksels die een geregelde storting aantonen van een bijdrage in het onderhoud voor een bedrag hoger dan de gevraagde verhoging van het niet voor beslag vatbare bedrag.
```

### judicial-code-part-5-seizure-1967 p-e2edd4ec1cadc34ff80fff5b (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
----------
(1)<W 2013-06-28/04, art. 36, 077; Inwerkingtreding : 01-08-2013>
(2)<W 2014-05-05/01, art. 18, 082; Inwerkingtreding : 01-01-2015>
(3)<W 2014-04-25/77, art. 78, 084; Inwerkingtreding : 16-06-2014>
(4)<W 2016-03-18/03, art. 90, 094; Inwerkingtreding : 01-04-2016>
(5)<KB 2018-05-15/05, art. 3,2°, 105; Inwerkingtreding : 01-01-2018>
(6)<KB 2018-09-06/13, art. 2, 109; Inwerkingtreding : 01-01-2017>
(7)<ORD 2018-12-21/35, art. 31, 112; Inwerkingtreding : 01-01-2019>
(8)<KB 22 2020-06-04/12, art. 28, 122; Inwerkingtreding : 11-03-2020>
(9)<W 2019-05-07/07, art. 9, 118; Inwerkingtreding : 01-04-2019>
(10)<W 2018-12-21/09, art. 135, 113; Inwerkingtreding : 01-01-2017>
(11)<W 2019-03-01/39, art. 11, 115; Inwerkingtreding : 21-04-2019>
(12)<W 2022-12-26/01, art. 208, 129; Inwerkingtreding : 01-01-2023>
(13)<W 2022-12-26/05, art. 13, 131; Inwerkingtreding : 09-01-2023>
(14)<ORD 2024-04-04/24, art. 200, 141; Inwerkingtreding : 01-01-2025>
(15)<ORD 2024-05-16/69, art. 192, 144; Inwerkingtreding : 01-01-2026>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### judicial-code-part-5-seizure-1967 p-ea95c8ff476fccebdfd841c2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quinquies.(Opgeheven) <W 2006-07-20/39, art. 17, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
```

### judicial-code-part-5-seizure-1967 p-6f2e0a27b7c1424efe1e5e1f (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1410.§ 1. Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op: <W 2000-03-24/50, art. 4, 034; Inwerkingtreding : 14-05-2000>
1° (de al dan niet provisionele uitkeringen tot onderhoud, door de rechter toegewezen, alsmede de uitkeringen die na echtscheiding aan de niet schuldige echtgenoot worden toegekend; <W 09-07-1975, art. 3>
2° de (pensioenen, aanpassingsuitkeringen, [2 overgangsuitkeringen,]2 renten, rentebijslagen) of als pensioen geldende voordelen betaald krachtens een wet, een statuut of een overeenkomst; <W 12-05-1971, art. 9,1°>
(2°bis. het vakantiegeld en de aanvullende toeslag bij het vakantiegeld betaald krachtens de wetgeving betreffende het rust- en overlevingspensioen voor werknemers;) <W 2004-07-09/30, art. 300, 046; Inwerkingtreding : 25-07-2004>
3° de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;
4° de uitkeringen wegens arbeidsongeschiktheid en de invaliditeitsuitkeringen betaald krachtens de wetgeving op de ziekte- en invaliditeitsverzekering of de wet van 16 juni 1960 die onder meer de maatschappelijke prestaties waarborgt ten gunste van de gewezen werknemers van Belgisch-Congo en Ruanda-Urundi en de wetgeving betreffende de overzeese sociale zekerheid;
5° de (uitkeringen, renten en toelagen) betaald krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen of beroepsziekten, of de genoemde wet van 16 juni 1960 of verzekeringsovereenkomsten aangegaan bij toepassing van de wetgeving op de overzeese sociale zekerheid, met uitzondering van het gedeelte van de uitkering bedoeld in § 2, 4°, van dit artikel; <W 12-05-1971, art.9,2°>
6° (...) <W 2005-12-27/31, art. 3, 054; Inwerkingtreding : 09-01-2006>
7° de militievergoedingen bedoeld bij de wet van 9 juli 1951;
(8° de uitkering toegekend bij onderbreking van de beroepsloopbaan.) <W 1993-01-14/34, art. 9, 1°, 011; Inwerkingtreding : 1993-03-02>
§ 2. (De volgende schuldvorderingen zijn niet vatbaar voor overdracht of beslag ten laste van de rechthebbende :) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
1° (de gezinsbijslagen, met inbegrip van deze betaald krachtens de wetgeving betreffende de soldijtrekkende militairen;) <W 12-05-1971, art.9,3°>
2° de wezenpensioenen of -renten betaald krachtens een wet, een statuut of een overeenkomst;
3° (de tegemoetkomingen aan minder-validen;) <W 27-06-1969, art. 31, §1>
4° het gedeelte van de vergoedingen uitgekeerd krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen die 100 pct. overschrijdt en toegekend wordt aan zwaar verminkten wier toestand de hulp van een andere persoon volstrekt en (normaal vergt, evenals de bedragen toegekend voor de behoefte aan andermans hulp krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994); <W 1999-12-24/36, art. 95, 033; Inwerkingtreding : 10-01-2000>
5° (de bedragen uit te keren :
1. aan de rechthebbende van geneeskundige verstrekkingen als tegemoetkoming ten laste van de verzekering voor geneeskundige verzorging en uitkeringen of krachtens de wet van 16 juni 1960 of de wetgeving betreffende de overzeese sociale zekerheid;
2. als kosten voor geneeskundige, heelkundige, farmaceutische en verplegingszorgen of als kosten voor prothesen en orthopedische toestellen aan een door een arbeidsongeval of een beroepsziekte getroffen persoon krachtens de wetgeving betreffende de arbeidsongevallen of de beroepsziekten.) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
(6° de bedragen uitgekeerd als gewaarborgd inkomen voor bejaarden of als inkomensgarantie voor ouderen.) <W 2001-03-22/31, art. 3, 038; Inwerkingtreding : 01-06-2001>
7° (de bedragen uitgekeerd als bestaansminimum;) <W 07-08-1974, art. 21, §2>
```

### judicial-code-part-5-seizure-1967 p-af160afe01ed83fa1bec00df (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4; excerpt; retrieve the complete passage with source.passages)

```text
(8° de bedragen uitgekeerd als maatschappelijke dienstverlening door de openbare centra voor maatschappelijk welzijn.) <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02>
9° [11 de financiële uitkering voorzien in hoofdstuk 3 van titel 9 van de programmawet van 26 december 2022]11;
(10° de al dan niet provisionele vergoedingen voor prothesen, medische hulpmiddelen en implantaten.) <W 2003-04-22/42, art. 2, 042; Inwerkingtreding : 29-05-2003>
(11° de bedragen bepaald in artikel 120 van de programmawet (I) van 27 december 2006 uitgekeerd als tussenkomst van het Schadeloosstellingsfonds voor asbestslachtoffers;) <W 2006-12-27/30, art. 130, 060; Inwerkingtreding : 01-04-2007>
[8 12° de kostenvergoedingen bedoeld in artikel 10 van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;]8
[10 13° de bedragen bepaald in de artikelen 15 en 16 van het koninklijk besluit nr. 22 van 4 juni 2020 tot oprichting van een Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers uitgekeerd als tussenkomst van het Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers;]10
[12 14° de terugbetalingen van medische zorg en de herstelpensioenen bedoeld in de wet van 18 juli 2017 betreffende de oprichting van het statuut van nationale solidariteit, de toekenning van een herstelpensioen en de terugbetaling van medische zorg ingevolge daden van terrorisme.]12
[8 De begunstigde van de in de bepaling onder 12° bedoelde kostenvergoedingen kan afstand doen van de onvatbaarheid voor beslag en van de onoverdraagbaarheid van de kostenvergoedingen.]8
§ 3. In afwijking van § 1, kan twee derde van het pensioen en van de sociale uitkeringen der personen in een ziekenhuis opgenomen op kosten van de commissies van openbare onderstand en van het speciaal onderstandsfonds, aan die instellingen worden overgedragen.
(De Koning kan de in het eerste lid bepaalde verhouding wijzigen.) <W 12-05-1971, art. 9, 5°>
§ 4. (In afwijking van de bepalingen van de §§ 1 en 2, kunnen de prestaties die ten onrechte uitgekeerd zijn uit de middelen van [9 de Rijksdienst voor Sociale Zekerheid, het Federaal agentschap voor beroepsrisico's, of van openbare of particuliere instellingen belast met de toepassing van de wetgeving betreffende het sociaal statuut van de zelfstandigen, hetzij uit de middelen die ingeschreven zijn in de begroting van de Federale Overheidsdienst Sociale Zekerheid of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van de Programmatorische federale Overheidsdienst Maatschappelijke Integratie, Armoedebestrijding en Sociale Economie ]9 of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van het ministerie van Sociale Zaken en uit die ingeschreven in de begrotingen van de openbare centra voor maatschappelijk welzijn, [3 hetzij uit de financiële middelen die aan de gemeenschappen en de gemeenschappelijke gemeenschapscommissie ter beschikking staan voor de betaling van de gezinsbijslag vanaf 1 januari 2015]3 ambtshalve teruggevorderd worden ten belope van 10 % van iedere latere prestatie die aan de debiteur van het onverschuldigde bedrag of aan zijn rechthebbenden wordt uitgekeerd. [1 Hetzelfde geldt voor de intresten op die prestaties ingeval de onterechte betaling frauduleus werd uitgekeerd.]1
Voor het bepalen van deze 10 % wordt het bedrag van die prestatie desgevallend verhoogd met de overeenkomstige prestatie die krachtens één of meerdere buitenlandse regelingen wordt genoten.
Wanneer de in het eerste, derde en vierde lid, bedoelde terugvordering, niet meer kan worden uitgevoerd door de instelling of door de uitbetalingsdienst bij gebrek aan nog te betalen prestaties, kan die terugvordering op haar verzoek ambtshalve worden uitgevoerd door een instelling of dienst die één der prestaties bedoeld in § 1, 2°, 3°, 4°, 5° en 8° verschuldigd is, ten belope van 10 % van dat bedrag.
Werd de betaling ten onrechte bedrieglijk verkregen, dan kan de ambtshalve terugvordering [1 van de onverschuldigd betaalde prestaties en intresten op die bedragen]1 slaan op het geheel van de latere prestaties van éénzelfde aard of die door dezelfde instelling of dienst worden uitgekeerd.
Werden de gezinsbijslagen ten onrechte verkregen ingevolge een nalatigheid of een verzuim van de rechthebbende of van de bijslagtrekkende, dan kan de terugvordering slaan op het geheel van de gezinsbijslag die later verschuldigd is aan dezelfde bijslagtrekkende.
Indien de debiteur of zijn rechthebbenden het bewijs leveren dat het inkomen, zoals berekend volgens de principes vastgelegd in de wet van 7 augustus 1974 tot instelling van het recht op een bestaansminimum, lager ligt of komt te liggen ingevolge de ambtshalve terugvordering dan het bedrag van het bestaansminimum naargelang de onderscheiden categorieën vastgelegd in dezelfde wet, wordt de terugvordering naargelang het geval geschorst of beperkt.
Ter verificatie van de voorgelegde stukken beschikken de instellingen over de bevoegdheid om een onderzoek naar de bestaansmiddelen te voeren.
Alle federale overheidsdiensten, alle instellingen die belast zijn met de toepassing van een wetgeving betreffende de sociale zekerheid, de arbeidsongevallen en de beroepsziekten, de openbare centra voor maatschappelijk welzijn, alsook de gerechtigden, hun lasthebbers, hun erfgenamen of rechtverkrijgenden zijn verplicht aan de instellingen en uitbetalingsdiensten, op eenvoudig verzoek, alle dienstige stukken voor te leggen.
De instelling of dienst die een voordeel uitbetaalt, voorzien in §§ 1 en 2, en met terugwerkende kracht verkregen, kan van de vervallen en nog niet uitb
[... 719 more characters]
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### judicial-code-part-5-seizure-1967 p-c2d1848bb1cfd535734573e9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412. <W 1987-03-31/52, art. 87, 004; Inwerkingtreding : 06-06-1987> (De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410, § 1, § 2, 1° tot 7°, §3 en § 4 voorzien, zijn niet van toepassing:) <W 1993-01-14/34, art. 11, 1°, 011; Inwerkingtreding : 1993-03-02>
1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203, 203bis, 205, 206, 207, 213, 223, 301, 303, (...) 336 of 364 van het Burgerlijk Wetboek, in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek; <W 2007-04-27/00, art. 39, 1°, 062; Inwerkingtreding : 01-09-2007>
2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221, (301, § 11) van het Burgerlijk Wetboek of van artikel 1280, vijfde lid, van dit Wetboek; <W 2007-04-27/00, art. 39, 2°, 062; Inwerkingtreding : 01-09-2007>
(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.) <W 2006-07-18/38, art. 5, 057; Inwerkingtreding : 14-09-2006>
Wanneer de bedragen die aan de (onderhoudsplichtige)verschuldigd zijn hem geheel of gedeeltelijk niet mogen worden uitgekeerd om een van de redenen in het eerste lid bedoeld, zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald, krachtens de wetsbepalingen die in het eerste lid worden genoemd. <W 1993-01-14/34, art. 11, 2°, 011; Inwerkingtreding : 1993-03-02>
```

### judicial-code-part-5-seizure-1967 p-4edc04c3564b786595d07ebd (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412bis. <ingevoegd bij W 1994-06-30/32, art. 1, Inwerkingtreding : 21-01-1995> § 1. De goederen die toebehoren aan de Staat, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de instellingen van openbaar nut en, in het algemeen, aan alle publiekrechtelijke rechtspersonen, zijn niet vatbaar voor beslag.
§ 2. Onverminderd het bepaalde in artikel 8, tweede lid, van de wet van 21 maart 1991 betreffende de hervorming van sommige ecomomische overheidsbedrijven, zijn echter wel vatbaar voor beslag :
1° de goederen ten aanzien waarvan de in § 1 bedoelde publiekrechtelijke rechtspersonen verklaard hebben dat ze in beslag genomen kunnen worden. Deze verklaring moet uitgaan van de bevoegde organen. Ze moet worden neergelegd op de plaatsen die door artikel 42 zijn bepaald voor de betekening van de gerechtelijke akten.
De Koning bepaalt de wijze waarop deze neerlegging geschiedt;
2° bij gebreke van een dergelijke verklaring of wanneer de tegeldemaking van de erin opgenomen goederen niet volstaat tot voldoening van de schuldeiser, de goederen die voor deze rechtspersonen kennelijk niet nuttig zijn voor de uitoefening van hun taak of voor de continuïteit van de openbare dienst.
§ 3. De in § 1 bedoelde publiekrechtlijke rechtspersonen wier goederen overeenkomstig § 2, 2°, in beslag genomen worden, kunnen verzet doen. Ze kunnen aan de beslagleggende schuldeiser andere goederen ter beslagneming aanbieden. Het aanbod is bindend voor de beslagleggende schuldeiser indien het goed op het Belgisch grondgebied gelegen is en de tegeldemaking volstaat tot voldoening van de schuldeiser.
Indien de beslagleggende schuldeiser aanvoert dat niet is voldaan aan de in het vorige lid bedoelde voorwaarden inzake de vervanging van het in beslag genomen goed, wendt de meest gerede partij zich tot de rechter onder de in artikel 1395 gestelde voorwaarden.
§ 4. Verzet kan alleen worden gedaan bij exploot te betekenen aan de beslaglegger, samen met een dagvaarding om te verschijnen voor de beslagrechter. De eis schorst de tenuitvoerlegging en moet, op straffe van verval, worden ingesteld binnen een maand te rekenen van het beslagexploot betekend aan de schuldenaar.
Het vonnis kan niet bij voorraad ten uitvoer worden gelegd. Het is niet vatbaar voor verzet.
De termijn om hoger beroep in te stellen is een maand te rekenen van de betekening van het vonnis. De rechter in hoger beroep doet uitspraak met voorrang boven alle andere zaken. Tegen een bij verstek gewezen arrest kan geen verzet worden gedaan.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-dd747a73894ef8ca9094cbd9 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Tekst
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3feac6f7500d37d111cf7ff5 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:
1.81 x 133,07/123,47 = 87,297886 EUR
2.1.316 x 133,07/123,47 = 1.418, 321212 EUR
3.1.414 x 133,07/123,47 = 1.523, 940876 EUR
4.1.560 x 133,07/123,47 = 1.681, 292622 EUR
5.1.706 x 133,07/123,47 = 1.838, 644367 EUR
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-c2ed3987868894e8634e2c68 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3645b60a4be4e93aa2f1beac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-cf088cdd027ef4c683a74bc9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Parlementaire werkzaamheden
Nota{BR}(1) Overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-428e50feede8e1189a5a54d2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Handtekening
Gegeven te Brussel, 3 december 2025.
FILIP
Van Koningswege :
De Minister van Justitie
A. VERLINDEN
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e8a8e493-9a64-4ef9-ba45-18260654f134)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, lk-e8a8e493-9a64-4ef9-ba45-18260654f134)

```text
Art. 29.<KBN225 07-12-1983, art. 9> § 1. Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen.
§ 2. (Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28.
In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt.) <W 1985-01-22/30,art. 83, 002>
(§ 3. De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen.) <W 1989-12-22/31, art. 183, 006; Inwerkingtreding : 09-01-1990>
(§ 4. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet.
In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust.) <W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 69, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>
Afdeling 3. - Arbeidstijdregeling voor jeugdige werknemers.
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (context by lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### fps-employment-posting-sheet-pc124-fr p-30ecc4881ddf991c374898d9 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 3. Cette CCT est notamment conclue en exécution des dispositions :
• de la loi du 17 mars 1987 et de la convention collective de travail n° 42 du 2 juin 1987 relatives
à l'instauration de nouveaux régimes de travail dans les entreprises,
• de la loi du 17 août 2013 relative à la modernisation du droit du travail et portant des
dispositions diverses
• de l'arrêté royal du 11 septembre 2013 déterminant les procédures de négociations pour
augmenter la limite interne de la durée du travail à respecter dans le courant d'une période de
référence et le quota d'heures supplémentaires pour lesquelles le travailleur peut renoncer à la
récupération en vertu de l'article 26bis § 1erbis et § 2bis de la loi du 16 mars 1971 sur travail.
4.4.11 Mise en œuvre de l'article 26bis de la loi du 16 mars 1971 sur le travail
```

### fps-employment-posting-sheet-pc124-fr p-ecf352347b17665de72d9bad (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 4. La procédure des actes ou des CCT d'adhésion déterminée par les articles 7 et suivants de
cette CCT doit être suivie pour porter la limite interne de 91 heures à 143 heures maximum par année
en exécution de l'article 26bis, §1"bis de la loi du 16 mars 1971 sur le travail.
```

### fps-employment-posting-sheet-pc124-fr p-3c21055c6a4dd16c3420fcb0 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 5. §1er. Lorsque les heures supplémentaires sont fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1', 3°(travaux commandés par une nécessité imprévue) de la loi du 16
mars 1971 sur le travail, la procédure des actes ou des CCT d'adhésion déterminée par les articles 7 et
suivants de cette CCT doit être suivie pour porter de 91 heures à 143 heures maximum par année la
limite interne et/ou le nombre d'heures pour lesquelles l'ouvrier peut choisir de ne pas récupérer en
application de l'article 26bis, §2bis, de la même loi.»
```

### fps-employment-posting-sheet-pc124-fr p-662eb36265fce00979bbc866 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
§ 2. Ne sont pas comprises dans ce maximum de 91 heures (143 heures en cas d'adhésion) par
année que l'ouvrier peut choisir de ne pas récupérer, les heures fondées sur l'article 7 de l'arrêté royal
n° 213 du 26 septembre 1983.
CP 124 32
Dernière adaptation: 13/10/2026
Néanmoins, lorsque l'entreprise utilise l'article 7 de l'AR n° 213 précité et que l'ouvrier, outre
l'application de ce régime de travail, dépasse également les limites normales du temps de travail en
application des articles 25 et/ou 26, §1 er, 3° de la loi du 16 mars 1971 sur le travail, le nombre
d'heures que l'ouvrier peut choisir de ne pas récupérer est égal à 180 heures maximum par année.
L'ouvrier garde la liberté du choix pour la récupération ou non de ces heures
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-47dc78613078a6a0eeb977c7 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 2. In artikel 25bis van de Arbeidswet van 16 maart 1971, ingevoegd bij wet van 5 maart 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "100 uren" vervangen door de woorden "360 uren";
2° in paragraaf 1 wordt het tweede lid opgeheven;
3° paragraaf 2 wordt vervangen als volgt:
" § 2. Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden.";
4° het artikel wordt aangevuld met de paragrafen 3 en 4, luidende:
" § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.".
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-7de99f986d93e6d2ab5063bf (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 3. In artikel 26bis, § 1bis, van dezelfde wet, ingevoegd bij de wet van 17 augustus 2013 en vervangen bij wet van 5 maart 2017, wordt het derde lid opgeheven.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-d6f75bb4d48484676491e121 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 4. In artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, ingevoegd bij de wet van 15 januari 2018, worden de volgende wijzigingen aangebracht:
1° de woorden "100 uren" worden vervangen door de woorden "360 uren";
2° de woorden "360 uren" worden vervangen door de woorden "450 uren".
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-25f9b0ff362a185c4190da2a (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 7. De Rijksdienst voor Sociale Zekerheid bezorgt jaarlijks, uiterlijk op 1 juni, aan de ministers van Werk, Sociale Zaken en Financiën een verslag met betrekking tot het gebruik van de vrijwillige overuren, zoals bedoeld in artikel 25bis van de Arbeidswet van 16 maart 1971, in het voorafgaande kalenderjaar.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c9752298e6496306b6c58778 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027.
Het akkoord van de werknemer dat vóór 1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan.
Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan.
HOOFDSTUK 3. - Wijzigingen van het Sociaal Strafwetboek
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c1a57754649aa12425fd8167 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 9. In artikel 153, eerste lid, 1°, van het Sociaal Strafwetboek, worden de woorden "een werknemer of" opgeheven.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3127bd479b02719c7314fd84 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 3. Deze collectieve arbeidsovereenkomst is gesloten onder meer in toepassing van de bepalingen van :
- het sectoraal akkoord van 10 april 2014;
- de arbeidswet van 16 maart 1971;
- de wet van 17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen;
- de wet van 17 augustus 2013 betreffende de modernisering van het arbeidsrecht en houdende diverse bepalingen;
- het koninklijk besluit van 11 september 2013 tot vaststelling van de onderhandelingsprocedures voor het verhogen van de interne grens van de arbeidsduur die in de loop van een referteperiode moet worden nageleefd en van het quotum overuren waarvoor de werknemer kan afzien van de inhaalrust in toepassing van artikel 26bis, § 1bis en § 2bis, van de arbeidswet van 16 maart 1971.
HOOFDSTUK III. - Uitvoering van artikel 26bis
van de arbeidswet van 16 maart 1971
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-abe90738442a7e1dcdafcbee (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-afca372f-c806-48f4-b32d-699b4b24d3fd; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door 
[... 1826 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### fps-employment-posting-sheet-pc124-en p-e2e1a4df97b6e1e79fd13dcd (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
obtain the relevant person's certificate, automatically move to category II A after one year.
- Various: carter; driver of stationary or mobile steam engines; operator of simple lifting equipment.
2.1.2.5 Category II A
```

### fps-employment-posting-sheet-pc124-en p-37a6eca33d8a2caebf6c1505 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those
workers who demonstrate in the opinion of the employer a more than average ability.
In the marble processing companies and in companies where white and blue stone is cut, the blue
collar workers referred to in Article 6 shall be considered as workers belonging to the category II A.
The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue
collar workers of the category II A.
2.1.2.6 Category III
```

### fps-employment-posting-sheet-pc124-en p-f73262305b26d2200fdbdbfb (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. The category III includes the blue collar workers who know their job thoroughly and whose
knowledge is acquired only through a serious apprenticeship in the workshop, on a construction site
JC 124 9
Latest modification: 13/10/2026
or in a vocational training school, exercising their profession efficiently and skilfully for at least three
years.
This three-year period may be reduced:
• for the workers who are in possession of a final diploma awarded by a vocational training
school;
• for the degraders and removers of asbestos or materials containing asbestos.
The operators of motor vehicles with a loading capacity of 18 tonnes and more are assimilated to blue
collar workers of the category III. The operators of the other trucks are also assimilated to blue collar
workers of the category III provided they have at least 3 years of experience.
2.1.2.7 Category IV
```

### fps-employment-posting-sheet-pc124-en p-eb52ed739533b96a3b4e5b74 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 9. Under the category IV come the blue collar workers whose professional skills are obviously
higher than those of the blue collar workers of the category III.
Their number, in comparison to the total number of the blue collar workers, may vary depending on the
considered professions, inter alia:
a) in the enterprises engaged in shell construction, the number of blue collar workers of the
category IV may exceed the ratio of one in five employed workers, regardless the professional
qualifications of the latter. The blue collar workers who operate the following machines
should, however, when the machines develop a power of 50 HP, receive the pay of a blue
collar worker of the category IV, provided they practice at least two years (the practice period
is reduced to one year for blue collar workers having successful taken vocational courses or
courses for accelerated training in centres for operators of civil engineering machines
recognized by the Fund for Vocational Training for the Construction Industry,)
b) in the roofing enterprises, the number of blue collar workers of the category IV exceeds the
ratio of one in three employed blue collar workers, regardless the professional qualifications
of the latter;
c) in the companies installing sanitary installations, gas installations, the companies processing
lead and zinc, the number of blue collar workers in the category IV may exceed the ratio of one
in four employed blue collar workers, regardless the professional qualifications of the latter;
• in the tiler companies, all the so-called "tile installers-setters of ceramics";
d) in the companies installing central heating, ventilation and pipes in industry: all the mounters
```

### fps-employment-posting-sheet-pc124-fr p-d97cf598863e8beab37bc425 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
d'évaluation élaboré par Constructiv, le fonds de sécurité d'existence institué pour le secteur de (a
construction.
Les nouveaux entrants qui dans l'année suivant l'engagement n'ont pas été inscrits à une formation
afin d'obtenir le certificat de personne visé, passent automatiquement après 1 ans dans la catégorie
IIA.
Divers: charretiers; chauffeurs de machines à vapeur fixes ou mobiles; préposés aux appareils simples
de levage.
CP 124 9
Dernière adaptation: 13/10/2026
2.1.2.5 Catégorie II A
```

### fps-employment-posting-sheet-pc124-fr p-854acaa8eb7e66ad09e29083 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. Appartiennent à la catégorie II A, les ouvriers visés à l'article 6 qui selon l'appréciation de
l'employeur ont une aptitude supérieure à la moyenne.
Dans les entreprises de marbrerie et de taille de pierre bleue et blanche, les ouvriers tels que visés à
l'article 6 sont considérés comme des ouvriers de la catégorie Il A.
Les chauffeurs de véhicules automobiles utilitaires de moins de 18 tonnes de charge utile sont
considérés comme des ouvriers de la catégorie II A.
2.1.2.6 Catégorie III
```

### fps-employment-posting-sheet-pc124-fr p-7afe4c5e8938c34a84e75191 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. Appartiennent à la catégorie III, les ouvriers qui possèdent la connaissance approfondie d'un
métier qui ne s'acquiert qu'à la faveur d'un apprentissage sérieux, soit à l'atelier ou sur un chantier, soit
dans une école professionnelle et exercent celui-ci depuis trois ans au moins avec une habileté et un
rendement normal.
Cette période de trois ans peut être réduite, selon l'appréciation de l'employeur :
• pour les ouvriers porteurs d'un diplôme de fin d'études d'une école professionnelle ;
• pour les ouvriers affectés à la démolition et au retrait de l'asbeste ou de matériaux contenant
de l'asbeste.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de charge utile sont assimilés à des
ouvriers de la catégorie III. Les chauffeurs des autres camions sont également assimilés à des
ouvriers de la catégorie III s'ils possèdent une expérience de 3 ans au moins
2.1.2.7 Catégorie IV
Appartiennent à la catégorie IV, les ouvriers possédant des aptitudes nettement supérieures à celles
des ouvriers de la catégorie III.
```

### fps-employment-posting-sheet-pc124-fr p-2fe3b97ca0dd7a2b28417be9 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 9. Leur nombre par rapport à l'effectif total peut varier suivant les métiers en cause, entre autres :
a. dans les entreprises de gros œuvre, le nombre d'ouvriers de la catégorie IV peut excéder la
pro- portion d'un ouvrier par tranche de cinq ouvriers occupés, quelle que soit la qualification
professionnelle de ceux-ci. Toutefois, les ouvriers qui conduisent les engins mentionnés ci-
après, dès lors que ces engins développent une puissance de 50 CV au moins, ont à recevoir
le salaire de l'ouvrier de la catégorie IV s'ils ont une expérience pratique de deux années au
moins (cette période de pratique est réduite à un an pour les ouvriers ayant terminé avec
succès les cours d'un cycle de formation ou de formation accélérée dans les centres pour
conducteurs d'engins de génie civil agréés par le "Fonds de formation professionnelle de la
construction") :
b. dans les entreprises s'occupant de la couverture des constructions, le nombre d'ouvriers de la
catégorie IV peut excéder la proportion d'un ouvrier par tranche de trois ouvriers occupés,
quelle que soit la qualification professionnelle de ceux-ci ;
c. dans les entreprises s'occupant d'installations sanitaires, d'installations de chauffage au gaz,
de plomberie et de zinguerie, le nombre d'ouvriers de la catégorie IV peut excéder la
proportion d'un ouvrier par tranche de quatre ouvriers occupés, quelle que soit la qualification
professionnelle de ceux-ci ;
d. dans les entreprises de carrelage : tous les ouvriers dénommés "carreleurs-poseurs de
faïence";
e. dans les entreprises s'occupant d'installations de chauffage central, ventilation et tuyauterie
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### labour-act-1971 p-0f2c99baac6e50da0355314b (context by lk-b7d6c858-c482-4a4a-8b1d-fd9f24c42a8d)

```text
Art. 38quater. <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998> § 1. De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren.
De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34.
§ 2. Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door de Koning voor de werkgevers die niet onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 3. Bij ontstentenis van een collectieve arbeidsovereenkomst gesloten in toepassing van § 2 of van een koninklijk besluit, wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt.
§ 4. Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval.
HOOFDSTUK IV. - Moederschapsbescherming.
```

### labour-act-1971 p-f5afdba6443e432595376d7d (cited by lk-b7d6c858-c482-4a4a-8b1d-fd9f24c42a8d; excerpt; retrieve the complete passage with source.passages)

```text
[... 2783 characters before]
-2009; zie ook art. 132>
[6 ...]6
Ingeval van geboorte van een meerling, wordt op verzoek van de werkneemster de periode van arbeidsonderbreking na de negende week, eventueel verlengd overeenkomstig het bepaalde (in het derde en het vierde lid), verlengd met een periode van (maximaal) twee weken. <W 2006-07-20/39, art. 271, 2°, 026; Inwerkingtreding : 01-09-2006>
Wanneer het pasgeboren kind na de eerste zeven dagen te rekenen vanaf zijn geboorte in de verplegingsinrichting moet opgenomen blijven, kan op verzoek van de werkneemster de postnatale rustperiode verlengd worden met een duur gelijk aan de periode dat haar kind na die eerste zeven dagen in de verplegingsinrichting opgenomen blijft. De duur van deze verlenging mag vierentwintig weken niet overschrijden. Met dat doel bezorgt de werkneemster aan haar werkgever :
a) bij het einde van de postnatale rustperiode, een getuigschrift van de verplegingsinrichting waaruit blijkt dat het pasgeboren kind in de verplegingsinrichting opgenomen blijft na de eerste zeven dagen vanaf zijn geboorte en met vermelding van de duur van de opname;
b) in voorkomend geval een nieuw getuigschrift van de verplegingsinrichting bij het einde van de verlenging die voortvloeit uit het bepaalde in dit lid waaruit blijkt dat tijdens deze verlenging het pasgeboren kind de verplegingsinrichting nog niet heeft mogen verlaten en met vermelding van de duur van de opname.
[2 [4 De Koning bepaalt de duur alsmede de voorwaarden en de nadere regels waaronder, in geval van overlijden of hospitalisatie van de moeder, de schorsing van de uitvoering van de arbeidsovereenkomst of de afwezigheden bedoeld in dit artikel, worden omgezet in een verlof voor de werknemer die [7 de vader of de meemoeder]7 is of die voldoet aan de in artikel 30, § 2, [7 eerste tot zevende lid]7, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bepaalde voorwaarden. De Koning kan in geval van omzetting van het moederschapsverlof een andere werknemer gelijkstellen met de werknemer die [7 de vader of de meemoeder]7 is.]4]2
[3 [4 Vanaf het ogenblik dat de werknemer zijn werkgever in kennis stelt van de omzetting van het moeder-schapsverlof, mag hij niet door de werkgever worden ontslagen totdat een periode van een maand is verstreken die ingaat op het einde van het verlof, behalve om redenen die vreemd zijn aan dit verlof.]4
De werkgever draagt de bewijslast van deze redenen. [7 Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van deze redenen.]7
Indien de reden die wordt aangehaald ter staving van het ontslag, niet beantwoordt aan de voorschriften vermeld in het achtste lid of bij ontstentenis van een reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen, aan de werknemer verschuldigd in geval van verbreking van de arbeidsovereenkomst.
De Koning bepaalt de gevallen waarin de in het vorige lid bedoelde vergoeding niet verschuldigd is.]3
[7 Voor de toepassing van het zevende tot het tiende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]7
----------
(1)<W 2009-05-06/03, art. 53, 028; Inwerkingtreding : 01-03-2009>
(2)<W 2011-04-13/09, art. 4, 032; Inwerkingtreding : 20-05-2011>
(3)<W 2011-06-11/16, art. 2, 033; Inwerkingtreding : 30-07-2011>
(4)<W 2014-04-25/77, art. 12, 036; Inwerkingtreding : 16-06-2014>
(5)<W 2018-12-19/31, art. 2, 042; Inwerkingtreding : 31-03-2019>
```

### labour-act-1971 p-d9190caa9eae66e3b8b1bee8 (cited by lk-b7d6c858-c482-4a4a-8b1d-fd9f24c42a8d)

```text
(6)<W 2020-06-12/06, art. 3, 043; Inwerkingtreding : 01-03-2020>
(7)<W 2022-10-07/08, art. 3, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-3a095c551bbc51bfe5690552 (context by lk-b7d6c858-c482-4a4a-8b1d-fd9f24c42a8d)

```text
Art. 39bis. <ingevoegd bij W 1995-04-03/44, art. 1, 014; Inwerkingtreding : 10-05-1995> De zwangere werkneemster, die de werkgever heeft op de hoogte gebracht van haar toestand heeft het recht om van het werk afwezig te zijn, met behoud van haar normaal loon, gedurende de tijd die nodig is om zwangerschapsonderzoeken te kunnen ondergaan, wanneer deze niet kunnen plaatsvinden buiten de arbeidsuren. Om gerechtigd te zijn op het loon, moet de werkneemster de werkgever vooraf op de hoogte stellen van haar afwezigheid.
Indien een collectieve arbeidsovereenkomst of het arbeidsreglement zulks voorschrijft, of bij ontstentenis van zodanig voorschrift, op verzoek van de werkgever, legt de werkneemster aan deze laatste een geneeskundig getuigschrift voor dat haar afwezigheid rechtvaardigt.
```

### fps-employment-posting-sheet-pc124-en p-13aec82843a65aa2736c1e24 (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Art. 9. The pay slip shall include the amount of the mobility allowance.
The employer is required to issue a written breakdown to the worker every month.
The breakdown shall include per day the actual number of kilometres travelled according to the
method of calculation applied by the employer in accordance with Article 3 of this collective labour
agreement and the amount granted. The detail shall be issued at the same time as the pay slip.
JC 124 26
Latest modification: 13/10/2026
The manual worker individually or the trade union delegation collectively may exempt the employer
from this obligation.
No changes shall be made to the existing provisions at company level relating to the method and
procedures for calculating the distance actually travelled.
Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period.
Art.1 comes into effect on 1 January 2019.
```

### fps-employment-posting-sheet-pc124-en p-7a8c3d24f71275b4942f1c09 (cited by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
§3. By way of derogation from the first paragraph, the provisions of Articles 1 and 10 shall take effect
from January 1st, 2019 and shall be concluded for the same period of validity and subject to the same
conditions as those set out in §1.
4 Working hours
4.1 Working hours
Working hours on an annual basis: 38 hours.
* CLA of 22 December 2005 (78810) (R.D. 24/09/2006 – B.O.G. 15/12/2006)
This CLA comes into effect on 1 January 2006 for an indefinite period.
* CLA of 10 February 2022 (172954) (R.D. 08/01/2023- B.O.G. 30/03/2023), amended by CLA of 28 Oktober
2025 (196413) (he universal applicability of the CLA is requested)
This CLA comes into effect on 1 January 2023 and and ceases to be in force on 31 December 2026
* R.D. of 18 May 2022 setting the rest days granted to blue-collar workers employed by employers belonging to
the Joint Committee for Construction as a reduction in working hours (B.O.G. 13/06/2022)
4.2 Public Holidays
10 Public Holidays (R.D.18 April 1974 art.1) :
• New Year's Day (1/1)
• Easter Monday
• Labour Day (1/5)
• Ascension
• Whit Monday
```

### fps-employment-posting-sheet-pc124-en p-6c4483c7d8d619052c6b29d4 (cited by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
• National Holiday (21/7)
• Ascension (15/8)
• All Saints day (1/11)
• Armistice Day (11/11)
• Christmas (25/12)
Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D.
01/04/2022- B.O.G. 02/05/2022)
Royal Decree amending Royal Decree of 1 April 2022 concerning the replacement of public holidays in in period
2023-2026 (R.D. 30/10/2025 -B.O.G. 10/11/2025)
More information on the site of the FPS ELSD:
JC 124 27
Latest modification: 13/10/2026
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
case-posting-belgium/public-holidays
4.3 Legal Holidays
20 Legal Holidays (in five-day system):
The legal holidays which the worker is entitled to, shall be calculated annually as a function of the sum
of the number of worked days and equivalent days in the holiday service year.
More information on the site of the FPS ELSD:
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
```

### fps-employment-posting-sheet-pc124-en p-f0e8a44a011b49a422cf011f (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
case-posting-belgium/minimum-paid
4.4 Working hours organization
CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)
amended by the CLA of 8 October 2009 (96322) (R.D.13/06/2010 - B.O.G.20/08/2010)
amended by the CLA of26 June 2023 (181723) (R.D. 25/12/2023 -B.O.G. 23/01/2024)
(Art. 54 is amended by CLA 96322 and CLA 181723)
4.4.1 General principles
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-b389332a5b7e523a460442d9 (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Tekst
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-2aecb1e98d1ef99b45a87529 (cited by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Artikel 1. De in bijlage overgenomen beslissing van 2 juli 2026 van het Paritair Comité voor het bouwbedrijf betreffende de vervanging van feestdagen in de periode 2027-2028 wordt algemeen verbindend verklaard.
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-03eba25de0f4531b40fd4ff4 (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-c257d110316cb4630ffab260 (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2026090703
Naar boven
Naar boven
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-2613838024573546a0f03b93 (cited by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Titel
2026202043
7 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de beslissing van het Paritair Comité voor het bouwbedrijf (PC 124) betreffende de vervanging van feestdagen in de periode 2027-2028
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 14 september 2026
Nummer: 2026202043
bladzijde: 49871
Dossiernummer: 2026-09-07/03
Inwerkingtreding : 24 september 2026
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-648795fa40945f1e22c639b9 (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Inhoudstafel
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-e09ce623cbe3005f1b1ca3af (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Artikel 1. Deze beslissing is van toepassing op de werknemers en de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf.
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-10f781d7fc242d0b7dcde548 (cited by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Art. 2. Voor het jaar 2027, wordt:
- de feestdag van 1 mei 2027 die samenvalt met een zaterdag, vervangen door vrijdag 7 mei 2027;
- de feestdag van 15 augustus 2027 die samenvalt met een zondag, vervangen door vrijdag 13 augustus 2027;
- de feestdag van 25 december 2027 die samenvalt met een zaterdag, vervangen door maandag 27 december 2027.
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-20005068a2c233dfe540c885 (cited by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Art. 3. Voor het jaar 2028, wordt:
- de feestdag van 1 januari 2028 die samenvalt met een zaterdag, vervangen door maandag 3 januari 2028;
- de feestdag van 11 november 2028 die samenvalt met een zaterdag, vervangen door dinsdag 26 december 2028.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 september 2026 waarbij algemeen verbindend wordt verklaard de beslissing van het Paritair Comité voor het bouwbedrijf (PC 124) betreffende de vervanging van feestdagen in de periode 2027-2028.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-967932132e07037a0b1f940f (context by lk-bac26262-b3dd-434a-90a2-6e4653da3fd2)

```text
Handtekening
Gegeven te Brussel, 7 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-e8a8e493-9a64-4ef9-ba45-18260654f134)

```text
Art. 27.<W 1998-12-04/31, art. 6, 019; Inwerkingtreding : 27-12-1998> § 1. Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen.
§ 2. Wanneer arbeid wordt verricht in toepassing van artikel 22, 2°, is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt. Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, § 1, 1° en 2°, en § 2.
§ 3. De Koning kan de overschrijving van de in §§ 1 en 2 voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waarin deze grens niet kan worden toegepast, behoudens wanneer de werknemer tewerkgesteld wordt in het kader van een arbeidsregeling bedoeld in artikel 38, § 4.
§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.
Deze bijzondere risico's of belangrijke lichamelijke of geestelijke spanningen worden gedefinieerd door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst of bij ontstentenis van een dergelijke collectieve arbeidsovereenkomst, door de Koning. Deze collectieve arbeidsovereenkomst of, bij ontstentenis ervan, de Koning, kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid.
[1 § 5. De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG van het Europees Parlement en de Raad van 4 november 2003 betreffende een aantal aspecten van de organisatie van de arbeidstijd.]1
----------
(1)<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>
```

### fps-employment-posting-sheet-pc124-en p-1451bf3bdfa57e2783cc87ec (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies.
2.1.2.2 Category I
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4: Belong to the category I:
• the workers responsible for the implementation of very simple work, such as cleaning-up the
construction site, cleaning the buildings and of the site hut, as well as activities for which no
specialization is required, such as for moving equipment and materials;
• the workers who begin their working life without having obtained a construction diploma after
full-time education, as well as those who have completed training successfully within the
framework of an industrial apprenticeship or an alternating work-linked training. For these
workers, the employer shall assess and report after nine months, the degree of
professionalism and increase, in case of positive evaluation, the wage to at least those of
Class I A.
2.1.2.3 Category I A
```

### fps-employment-posting-sheet-pc124-en p-96761786145ddd590996d53a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Belong to the category I A:
• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer
more than average ability;
• the blue collar workers who begin their working life and who have obtained a construction
diploma at the end of their full time education. After 6 months their wage amounts minimum
to that of the category II. Within a period of maximum 24 months from the recruitment, they
pass over to the category II A (same employer).The period of 24 months may be reduced by
the employer if the blue collar worker deserves so in his opinion.
JC 124 8
Latest modification: 13/10/2026
• The blue collar workers recruited after completion of an "individuele beroepsopleiding"
(vocational training - IBO via VDAB), a "formation professionnelle individuelle en entreprise"
(individual vocational training in companies - FPle via Bruxelles Formation) and a "Plan
Formation-Insertion" (PFI via FOREM) or an “Individuelle Berufsausbildung im Unternehmen”
(IBU via ADG).
After six months their wage amounts minimum to that of the category II. Within a maximum period of
24 months from recruitment, they shall move to category II A (same employer). At the discretion of the
employer, the period of 24 months can be reduced.
2.1.2.4 Category II
```

### pc124-cao-2014-06-12-worker-categories p-2ecfcfdbc0f61a3e6a642827 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 3. Een aanvullende overeenkomst regelt be- Article 3. Une convention complémentaire régit cer-
paalde arbeidsvoorwaarden van de aan boord van taines des conditions de travail des ouvriers occupés
het baggermaterieel tewerkgestelde arbeiders, als- à bord du matériel de dragage, ainsi que des ouvriers
mede van de arbeiders die na het aanleggen van de occupés à la déverse après confection des digues, à
deen op het stort zijn tewerkgesteld, met uitzonde- l'exclusion de ceux occupés à la préparation de la
ring van diegenen die tewerkgesteld zijn aan de voor- déverse et au surhaussement des digues.
bereiding van het stort en aan het ophogen van de
dijken.
Een andere aanvullende overeenkomst regelt be- Une autre convention complémentaire régit certaines
paalde arbeidsvoorwaarden van de arbeiders tewerk- des conditions de travail des ouvriers occupés dans
gesteld in de betoncentrales die stortklaar beton pro- les centrales à béton qui produisent et fournissent du
duceren en leveren aan derden. béton préparé à des tiers.
Voor de bij deze aanvullende overeenkonnsten niet Les cas non visés par ces conventions complémen-
beoogde gevallen, geldt de huidige CAO. taires tombent sous l'application de la présente con-
vention collective de travail.
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers — 1
Hoofdstuk 2 — Categorieén van arbeiders: Chapitre 2 — Catégories d'ouvriers:
definities définitions
```

### pc124-cao-2014-06-12-worker-categories p-5949c77240f8785fc55561c2 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 4. Categorie I Article 4. Catégorie I
Tot de categorie I behoren de arbeiders: Appartiennent à la catégorie I:
de arbeiders die instaan voor de uitvoering van les ouvriers qui sont chargés de l'exécution de tra-
zeer eenvoudige werken, zoals de opruiming van vaux très simples, tels que le déblai du chantier,
de bouwplaats, het reinigen van de gebouwen en le nettoyage des bâtiments et des baraques, ainsi
van de keet, alsmede de uitvoering van werken que de l'exécution de travaux ne nécessitant au-
waarvoor geen enkele specialisatie vereist is, zo- cune spécialisation, tels que la manutention du
als voor het verplaatsen van materieel en materi- matériel et des matériaux;
alen;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profession-
en die geen bouwdiploma na voltijds onderwijs nelle et qui ne disposent pas d'un diplôme cons-
hebben behaeld, alsook diegenen die een oplei- truction après avoir suivi l'enseignement à temps
ding gevolgd hebben met vrucht in het kader van plein, ainsi que ceux qui ont suivi avec fruit une
het industrieel leerlingenwezen en de elterneren- formation dans le cadre de l'apprentissage indus-
de bouwopleiding. Voor deze arbeiders evalueert triel et l'apprentissage construction. Après 9 mois
de werkgever uiterlijk na 9 maanden de graad van tout au plus, l'employeur évalue le degré de com-
beroepsbekwaamheid en verhoogt, in geval van pétence professionnelle qu'ont atteint ces ouvriers
gunstige evaluatie, het loon tot minimaal dat van et augmente leur salaire dans le cas d'une éva-
categorie I A. luation positive, jusqu'au moins celui de la catégo-
rie I A.
```

### pc124-cao-2014-06-12-worker-categories p-58cee29776f0a9f979466860 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 5. Categorie I A Article 5. Catégorie I A
Tot de categorie I A behoren: Appartiennent à la catégorie I A:
- de arbeiders bedoeld in artikel 4 die naar het oor- - les ouvriers visés à l'article 4 qui selon l'apprécia-
deel van de werkgever blijk geven van een meer tion de l'employeur ont une aptitude supérieure à
dan gemiddelde bekwaamheid; la moyenne;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profes-
en die een bouwdiploma na voltijds onderwijs sionnelle et qui ont décroché un diplôme cons-
'hebben behaald. Na 6 maanden bedraagt hun truction après avoir suivi l'enseignement à temps
loon minimaal dat van categorie II. Binnen een plein. Après 6 mois, leur salaire s'élève à au
periode van maximum 24 maanden vanaf de aan- moins celui de la catégorie II. Dans une période
werving, gaan zij over naar categorie II A (zelfde de maximum 24 mois à compter de l'embauche,
werkgever). Naar het oordeel van de werkgever ils passent à la catégorie II A (même employeur).
kan de periode van 24 maanden verminderd wor- Cette période de 24 mois peut être réduite à l'ap-
den. préciation de l'employeur.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### fps-employment-posting-sheet-pc124-nl p-e32b843d513904262b4b26ab (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden
bepaald in deze CAO ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen,
zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die
in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### fps-employment-posting-sheet-pc124-nl p-b8cb2c3db9302475c07b874e (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO.
2.1.2.2 Categorie I
Art.4. Tot de categorie I behoren:
• de arbeiders die instaan voor de uitvoering van zeer eenvoudige werken, zoals de opruiming
van de bouwplaats, het reinigen van de gebouwen en van de keet, alsmede de uitvoering van
werken waarvoor geen enkele specialisatie vereist is, zoals voor het verplaatsen van materieel
en materialen;
• de arbeiders die hun beroepsloopbaan beginnen en die geen bouwdiploma na voltijds
onderwijs hebben behaald, alsook diegenen die een opleiding gevolgd hebben met vrucht in
het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze
arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid
en verhoogt, in geval van gunstige evaluatie, het loon tot minimaal dat van categorie I A.
PC 124 8
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-b1bf62a76edab3db64df4fe8 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
2.1.2.3 Categorie I A
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (cited by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 14.§ 1.In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld.
Nochtans kan de Koning in bepaalde gemeenten :
1° deze tewerkstelling op zondag verbieden of de duur ervan beperken;
2° deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen.
§ 2. [1 In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar.
De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1
----------
(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (cited by lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (context by lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 34bis. <Ingevoegd bij W 1997-02-17/47, art. 4; Inwerkingtreding : 08-04-1998> § 1. Jeugdige werknemers mogen geen nachtarbeid verrichten.
Jeugdige werknemers ouder dan zestien jaar mogen evenwel in de bij artikel 26 bedoelde gevallen tot 23 uur worden tewerkgesteld. De werkgever die in toepassing van deze afwijking nachtarbeid doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
De Koning kan, zo nodig en onder de door Hem vast te stellen voorwaarden, toelaten dat er 's nachts wordt gewerkt in bepaalde bedrijfstakken, bedrijven of beroepen voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
De Koning mag deze bevoegdheid enkel uitoefenen voor de jeugdige werknemers ouder dan 16 jaar, tenzij voor een werkzaamheid bedoeld bij hoofdstuk II, afdeling I, onderafdeling 3.
§ 2. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
Deze tijdsgrenzen worden vastgesteld op hetzij 22 en 6 uur, hetzij 23 en 7 uur voor de jeugdige werknemers ouder dan 16 jaar die :
1° arbeid verrichten die wegens de aard niet mag worden onderbroken;
2° arbeid in opeenvolgende ploegen verrichten.
§ 3. Voor jeugdige werknemers en in geval van toepassing van § 1, derde lid, blijft nachtarbeid verboden tussen middernacht en vier uur.
```

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (context by lk-ed91f1e9-eb94-4abc-b344-6aa30b390664)

```text
Art. 35.[1 § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-ef4dc49f-473e-440b-a91d-24e625e30da8)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-ef4dc49f-473e-440b-a91d-24e625e30da8)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (cited by lk-ef4dc49f-473e-440b-a91d-24e625e30da8)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### joint-subcommittees-royal-decree-1985-03-13 p-e367f87c55232d5dc054bf74 (context by lk-ef4dc49f-473e-440b-a91d-24e625e30da8)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1985031335
Naar boven
Naar boven
```

### joint-subcommittees-royal-decree-1985-03-13 p-ce33cd4db86655bbf47faecd (cited by lk-ef4dc49f-473e-440b-a91d-24e625e30da8)

```text
Titel
1985012194
13 MAART 1985. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 05-10-1985 en tekstbijwerking tot 13-12-2012)
Bron: Tewerkstelling en Arbeid
Publicatie: 16 april 1985
Nummer: 1985012194
bladzijde: 5207
Dossiernummer: 1985-03-13/35
Inwerkingtreding : 26 april 1985
7 gearchiveerde versies
5 uitvoeringbesluiten
```

### joint-subcommittees-royal-decree-1985-03-13 p-2021504232c8b42fe26d2d76 (context by lk-ef4dc49f-473e-440b-a91d-24e625e30da8)

```text
Inhoudstafel
```

### joint-subcommittees-royal-decree-1985-03-13 p-6ed01121a9eb340ab3b83468 (context by lk-ef4dc49f-473e-440b-a91d-24e625e30da8)

```text
Art. 2. <KB 1985-09-05/34, art. 1, 002> Het aantal leden van de bij artikel 1 opgerichte paritaire subcomités wordt als volgt vastgesteld :
1. (het Paritair Subcomité voor de elektriciens : installatie en distributie bestaat uit achttien gewone en achttien plaatsvervangende leden;) <KB 2000-03-01/34, art. 1, 005; Inwerkingtreding : 5555-55-55>
2. het Paritair Subcomité voor het koetswerk bestaat uit veertien gewone en veertien plaatsvervangende leden;
(3. het Paritair Subcomité voor de edele metalen bestaat uit tien gewone en tien plaatsvervangende leden;) <KB 1999-06-21/49, art. 1, 004; Inwerkingtreding : 1999-09-25>
4. het Paritair Subcomité voor de metaalhandel bestaat uit achttien gewone en achttien plaatsvervangende leden.
```

### fps-employment-posting-sheet-pc124-en p-090af73db45f2aab30209eb4 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Are not included in this limit of 91 hours (143 hours in case of accession) per year- for which the
worker may choose to opt out of compensatory rest, the hours based on Art. 7 of the R.D.No. 213 of
26 September 1983.
Nevertheless, when the company uses Art. 7 of the aforementioned R.D.No. 213, and the blue collar
worker, in addition to the application of this work regime, also exceeds the normal working hours
limits in application of Articles 25 and / or 26, § 1, 3 ° of the Labour Act of 16 March 1971, the number
or hours for which the blue collar worker may choose to opt out of compensatory rest amounts to a
maximum of 180 hours per year.
The worker is free to opt out or not for these hours.
```

### fps-employment-posting-sheet-pc124-en p-0c1e7e265e534f349cc5da8d (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 6. § 1. Pursuant to Article 26 bis of the Labour Code of March 16, 1971, the catch-up period for
exceedances of the working hours is established at one year.
The catch-up period of one year is set from 1 April to 31 March.
```

### fps-employment-posting-sheet-pc124-en p-d7f00053dcf7bc9ceb56b3ac (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In deviation of paragraph 1, the catch-up period of one year is set from 1 July to 30 June for the
companies whose activity consists in:
• the construction of installations for heating, ventilation and air conditioning;
• the construction of sanitary facilities.
4.4.11.1 Section 1. Accession modalities
```

### fps-employment-posting-sheet-pc124-en p-5ea19936b25cfbdd08cf810b (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 7. § 1. The employer shall, depending on the case, use the accession form bearing the heading
"act of accession" or "joint accession agreement"; the specimens of which are attached to this
agreement.
```

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2014-06-12-working-time-organisation p-806bca6eb584aedca571d9e1 (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In afwijking van paragraaf 1, wordt de § 2. Par dérogation au paragraphe 1 er, la période
inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au
30 juni vbor de ondernemingen waarvan de 30 juin pour l'es entreprises dont l'activité consiste
activiteit bestaat uit het uitvoeren van: en l'exécution:
• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de
ming, luchtverversing en klimaatregeling; ventilation et de conditionnement d'air;
• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires.
Afdelinq 1. Toetredinqsmodaliteiten Section 1. Modalités d'adhésion
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c5fa099f2a7970b464f2ce6b (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 6. § 1. In uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971, wordt de inhaalperiode voor de overschrijdingen van de arbeidsduur op één jaar gebracht.
De inhaalperiode van één jaar wordt vastgesteld van 1 april tot 31 maart.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-9d861fa29e7bd017e7260eac (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In afwijking van paragraaf 1, wordt de inhaalperiode van één jaar vastgesteld van 1 juli tot 30 juni voor de ondernemingen waarvan de activiteit bestaat uit het uitvoeren van :
- het aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- het aanleggen van sanitaire installaties.
Afdeling 1. - Toetredingsmodaliteiten
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-a036e4cc44a00f6da7e820a4 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 7. § 1. De werkgever gebruikt, afhankelijk van het geval, het toetredingsformulier met als opschrift "toetredingsakte" of "collectieve toetredingsovereenkomst" waarvan de modellen bij deze overeenkomst zijn gevoegd.
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-87150b8ed5571b7e039a88b9 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1975030401
Naar boven
Naar boven
```

### joint-committee-pc124-royal-decree-1975 p-0a9019546cbeccacc75dc80f (cited by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Titel
1975030401
4 MAART 1975. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 16-10-1987 en tekstbijwerking tot 21-08-2014)
Publicatie: 19 april 1975
Nummer: 1975030401
bladzijde: 4844
Dossiernummer: 1975-03-04/01
Inwerkingtreding : 29 april 1975
6 gearchiveerde versies
4 uitvoeringbesluiten
```

### joint-committee-pc124-royal-decree-1975 p-2fe60992d7820e45523daae8 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Inhoudstafel
```

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### fps-employment-competent-joint-committee p-603f3df9b99b811819cd1217 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Reële activiteit uitgeoefend in België
Het belangrijkste criterium om het bevoegd paritair comité te bepalen is de activiteit die werkelijk wordt uitgeoefend door de werkgever op het Belgisch grondgebied:
deze activiteit kan worden gedefinieerd als die welke het bestaan rechtvaardigt en de aard bepaalt van de onderneming of van de vereniging. Bijvoorbeeld, een vervoersactiviteit uitgeoefend in een onderneming van handel in bouwmaterialen wordt niet beschouwd als de reële activiteit van de werkgever maar als een activiteit die bijdraagt tot de verwezenlijking van de activiteit die het bestaan van de onderneming rechtvaardigt;
dit betekent eveneens dat de activiteiten die worden onderaanbesteed door een onderneming niet moeten in aanmerking worden genomen;
tenslotte moet eveneens een onderscheid worden gemaakt tussen de activiteit uitgeoefend door de werkgever en de functies uitgeoefend in de onderneming door de werknemers : een verkoper in een onderneming voor metaalfabricage zal bijvoorbeeld tot de sector van de metaalfabrikaten behoren en niet tot de sector van de handel.
De elementen die het mogelijk maken om de activiteit van een onderneming te bepalen zijn met name de volgende:
de activiteit uitgeoefend door de onderneming zelf;
de activiteit waarin het personeel is tewerkgesteld;
objectieve criteria zoals de fabricageprocédés, gebruikte werktuigen, de aard en de bestemming van de geproduceerde of verkochte producten, de verdeling van de omzet tussen posten zoals handel, fabricage, verwerking, montage, verpakking, onderhoud, plaatsing, vervoer, enz.
De volgende criteria zijn daarentegen niet relevant om de activiteit van de onderneming af te bakenen: het sociaal oogmerk; het type van arbeidsovereenkomst, de opleiding of de taken van de werknemer; het lidmaatschap bij een werkgeversfederatie; de activiteit aangegeven bij het handelsregister; het RSZ-kengetal of de bepalingen van de collectieve arbeidsovereenkomsten.
Tenslotte bestaat er een uitzondering op dit principe: sommige paritaire comités worden toegekend op basis van het beroep of de overeenkomst van de werknemers, zoals bijvoorbeeld het nationaal paritair comité voor de sport nr. 223, bevoegd voor de betaalde sportbeoefenaars, of het paritair comité voor het beheer van gebouwen en voor de dienstboden nr. 323, bevoegd voor de werknemers met een arbeidsovereenkomst voor huispersoneel.
```

### fps-employment-competent-joint-committee p-7b5bc1932485fe1fd20a3786 (cited by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Eén paritair comité per werkgever
Een werkgever valt in principe onder één enkel paritair comité, volgens het principe "de bijzaak volgt de hoofdzaak". De hoofdactiviteit is de economische activiteit waaraan de meeste arbeidsuren worden besteed of waaraan de meeste personeelsleden worden tewerkgesteld.
Er bestaan echter uitzonderingen op deze regel:
er bestaan specifieke paritaire comités voor arbeiders en voor bedienden; een onderneming kan dus onder verschillende paritaire comités vallen voor haar arbeiders en haar bedienden (voorbeelden: de scheikundige nijverheid, de voedingsnijverheid,…);
sommige koninklijke besluiten tot vaststelling van de bevoegdheid van de paritaire comités wijken af van het principe dat de bijzaak de hoofdzaak volgt en preciseren dat een werkgever onder het paritair comité kan vallen op basis van een normale activiteit, gedefinieerd als een activiteit die de occasionele activiteit uitsluit maar die niet noodzakelijk de hoofdactiviteit vormt (bijvoorbeeld het paritair comité voor de bouwnijverheid nr. 124), of op basis van een bijkomstige activiteit (bijvoorbeeld het paritair comité voor het vermakelijkheidsbedrijf nr. 304);
een onderneming die verschillende activiteiten uitoefent zonder onderlinge verwantschap, uitgeoefend in verschillende lokalen met personeel dat uitsluitend wordt ingezet voor elk van deze activiteiten, kan onder verschillende paritaire comités vallen;
wanneer valabele argumenten kunnen worden verstrekt, bijvoorbeeld in functie van de traditie of van een oude gewoonte, kunnen verschillende paritaire comités worden toegekend.
```

### fps-employment-competent-joint-committee p-49c844a90909f0221fae7276 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Rol van de Algemene Directie van de Collectieve Arbeidsbetrekkingen
De Algemene Directie van de Collectieve Arbeidsbetrekkingen heeft een opdracht inzake informatie en advies aan de werkgevers en derden opdat deze op een efficiënte manier de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités (PDF, 165.44 KB) zouden kunnen naleven of doen naleven.
In de praktijk brengt de Algemene Directie van de Collectieve Arbeidsbetrekkingen, op verzoek van een werkgever of van een derde, advies uit tot bepaling van het bevoegd paritair comité, op basis van een onderzoek dat ter plaatse gebeurt door de Arbeidsinspectie - Algemene Directie Toezicht op de Sociale Wetten.
Het advies dat verstrekt wordt door de administratie heeft geen enkele bindende kracht en heeft geen enkel juridisch gevolg. Het advies vormt geen administratieve handeling.
Enkel de arbeidsrechtbank kan een bindend besluit nemen betreffende het behoren tot een paritair comité. Enkel de individuele geschillen kunnen echter voor de rechtbank komen, met name in geval van geschil tussen werkgever en werknemer betreffende de toepassing van de sectorale collectieve arbeidsovereenkomsten of tussen de werkgever en de RSZ of een Fonds voor Bestaanszekerheid betreffende de inning van de bijdragen. De beslissing van de rechtbank zal slechts een individuele draagkracht hebben en zal geen invloed hebben op sectoraal niveau.
```

### fps-employment-posting-sheet-pc124-en p-927f346d78496cc2a107dc6d (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. The working hours are spread over the first five days of the week.
```

### fps-employment-posting-sheet-pc124-en p-e88ca8b9108ecb41a68007ab (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per
day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of
the following year may not exceed 40 hours.
As far as the conditions laid down by art.4bis are respected, the working week is observed by granting
paid full rest days and / or by entering schedules with a duration that is shorter than the weekly
working time set out in paragraph 1 of this section.
```

### fps-employment-posting-sheet-pc124-en p-d8d80f6cf587bdce99268966 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. As a rule, the weekly working hours set by art. 4, §2, are observed by granting rest days.
```

### fps-employment-posting-sheet-pc124-en p-662cacc9c5b5b38d3436fcdb (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in
```

### fps-employment-posting-sheet-pc124-en p-826a3ddff4badd39074a973e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
art. 4 § 2, may be observed by entering schedules of shorter duration than the duration prescribed in
the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6
hours. The working day cannot be interrupted. A negative balance shall not be tolerated.
```

### fps-employment-posting-sheet-pc124-en p-b0e705ea26b68bb4922309fc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Art.4bis does not affect the application of the rule of the inner limit of 130 hours established
by art. 3 of the CLA of 29 September 2005 implementing art.26bis of the Labour Act of 16 March
1971.
```

### fps-employment-posting-sheet-pc124-fr p-ad89dc7cf6123530493c5567 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à l'article 4, § 2 est réalisé par
l'octroi de jours de repos.
```

### fps-employment-posting-sheet-pc124-fr p-51bf59dda4d2799b79e95c31 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Au-delà d'un pot de 24 heures à récupérer sous forme de journées complètes, le respect de la
durée hebdomadaire fixée à l'article 4, § 2 peut être réalisé par l'introduction d'horaires d'une durée
inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de
travail par jour ne peut être inférieure à 6 heures. La journée de travail ne peut pas être entrecoupée. Il
est interdit d'avoir des soldes négatifs.
```

### fps-employment-posting-sheet-pc124-fr p-82bec81c5947adebbe0506d3 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. L'article 4bis ne porte pas préjudice à l'application de la règle de la limite interne des 130
heures, déterminée par l'article 3 de la CCT du 29 septembre 2005 portant exécution de l'article 26bis
de la loi sur le travail du 16 mars 1971."
CP 124 23
Dernière adaptation: 13/10/2026
```

### fps-employment-posting-sheet-pc124-en p-67c76f2de85f22a2a95fbd7d (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours
during the period fixed art.4 § 2.
2.2.8.3 Wage Supplement
```

### fps-employment-posting-sheet-pc124-en p-5888d9675434a7b370962362 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work
performed before 7 a.m. and after 7 p.m.
A wage supplement of 25% is granted for the performances rendered after 10 p.m. and before 6 a.m..
This supplement cannot be combined with a wage supplement as provided in the preceding
paragraph.
2.2.8.4 Meal allowance
Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2010. Donné à Bruxelles, le 13 juin 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 8 oktober 2009 Convention collective de travail du 8 octobre 2009
Wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 Modification de la convention collective de travail du 22 juin 2006
betreffende de uitwerking van nieuwe arbeidsregelingen voor relative à la mise en œuvre de nouveaux régimes de travail dans
bepaalde ondernemingen die ressorteren onder het Paritair Comité certaines entreprises ressortissant à la Commission paritaire de la
voor het bouwbedrijf (Overeenkomst geregistreerd op 10 decem- construction (Convention enregistrée le 10 décembre 2009 sous le
ber 2009 onder het nummer 96323/CO/124) numéro 96323/CO/124)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5c57316e61ae87e00f7eaf6 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. Artikel 7 van de voormelde collectieve arbeidsovereenkomst Art. 5. L’article 7 de la convention collective de travail du 22 juin 2006
van 22 juni 2006 wordt aangevuld met volgende bepaling : précitée est complété par la dispositions suivante :
″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling ″ § 5. Le régime de travail visé au paragraphe 4 de l’article 4bis peut
kan in de in artikel 1 bedoelde ondernemingen worden ingevoerd mits être instauré dans les entreprises visées à l’article 1er moyennant
akkoord van de syndicale afvaardiging. l’accord de la délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre- A défaut de délégation syndicale, ce régime peut être instauré
geling mits akkoord van de werknemers worden ingevoerd. Dit moyennant l’accord des travailleurs. Cet accord est soumis par une
akkoord wordt via een werkgeversorganisatie aan het paritair comité organisation patronale à la commission paritaire pour approbation.
ter goedkeuring voorgelegd.
De organisaties die deze collectieve arbeidsovereenkomst hebben Les organisations signataires de cette convention collective de travail
ondertekend, verbinden zich uitdrukkelijk niet te onderhandelen over s’engagent expressément à ne pas négocier d’avantages supplémentai-
bijkomende voordelen bij de invoering van deze arbeidsregeling.″. res lors de l’introduction de ce régime de travail.″.
HOOFDSTUK III. — Slotbepalingen CHAPITRE III. — Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5acc2e6829642847142b06f8 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le
1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde 1er octobre 2009. Elle a une durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij identiques à la convention collective de travail qu’elle modifie.
wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2010.
13 juni 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2884 [2010/203216] F. 2010 — 2884 [2010/203216]
15 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 15 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 6 okto- collective de travail du 6 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor de maatschappijen Commission paritaire pour les sociétés de prêts hypothécaires,
voor hypothecaire leningen, sparen en kapitalisatie, tot wijziging d’épargne et de capitalisation, modifiant la convention collective de
van de collectieve arbeidsovereenkomst van 19 september 2001 tot travail du 19 septembre 2001 déterminant l’intervention de
vaststelling van de tussenkomst van de werkgever in de vervoers- l’employeur dans les frais de transport des travailleurs (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-9ff901e9d70df7ccfee1d7a4 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
kosten van de werknemers (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-67d96507cd12dc7b40c24541 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-7f3cfc57f909cb76c372e81e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. In uitvoering van de bepalingen van artikel 2, kan de Art. 4. § 1er. En exécution des dispositions visées à l’article 2, la
arbeidsduur vastgesteld worden op 10 uren per dag. durée du travail par jour peut être fixée à 10 heures.
De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er ne porte pas préjudice au temps de
toepassing van de beschikbaarheidstrijd zoals vastgesteld door het disponibilité tel que défini par l’arrêté royal portant exécution de
koninklijk besluit ter uitvoering van artikel 19, lid 3, 2o van de l’article 19, alinéa 3, 2o de la loi sur le travail du 16 mars 1971 dans les
arbeidswet van 16 maart 1971 in de ondernemingen bedoeld in artikel entreprises visées à l’article 1er de cette convention collective de travail.
1 van deze collectieve arbeidsovereenkomst.
Wanneer een beroep gedaan wordt op de bepaling van artikel 3, § 1, Lorsqu’il est fait application de l’article 3, § 1er, l’intervalle de repos
is de rusttijd tussen twee prestaties ten minste 11 uren. entre deux présentations est de minimum 11 heures.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5ce04b79083f3ce32b9bb53 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur berekend op jaarbasis § 2. La durée hebdomadaire moyenne du travail, calculée sur une
gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40 période d’un an débutant le 1er avril et se terminant le 31 mars de
uren niet overschrijden. l’année suivante, ne peut excéder 40 heures.
Voor zover de door artikel 4bis vastgelegde voorwaarden worden Pour autant que les conditions fixées par l’article 4bis soient
gerespecteerd, geschiedt het naleven van de wekelijkse arbeidsduur respectées, le respect de la durée hebdomadaire s’opère par l’octroi de
door de toekenning van betaalde volledige rustdagen en/of door het jours complets de repos rémunérés et/ou par l’introduction d’horaires
invoeren van uurregelingen met een duur die korter is dan de in alinea de travail d’une durée inférieure à la durée hebdomadaire fixée à
1 van deze paragraaf vastgestelde wekelijkse duur. l’alinéa 1er de ce paragraphe.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-66010546c6e6480ad1d6cd0b (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à
wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd. l’article 4, § 2 est réalisé par l’octroi de jours de repos. Ce repos
De inhaalrust moet samenvallen met een dag waarop de arbeider compensatoire doit coïncider avec un jour durant lequel l’ouvrier aurait
normaal zou hebben gewerkt indien deze arbeider geen inhaalrust had normalement travaillé si cet ouvrier n’avait pas bénéficié du repos
genomen. compensatoire.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-502f72b2177cc902cc147674 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De rust moet ook in volledige dagen op andere ogenblikken dan § 3. Le repos doit aussi être octroyé sous forme de journées complètes
bedoeld in paragraaf 2 worden toegekend wanneer : à d’autres moments que ceux visés au paragraphe 2 dans les cas où :
— de interne limiet van 65 uren, bedoeld in artikel 26bis van de — la limite interne de 65 heures visée à l’article 26bis de la loi sur le
arbeidswet van 16 maart 1971, werd bereikt; travail du 16 mars 1971 est atteinte;
— de dagen of periodes die in paragrafen 1 en 2 worden bepaald, — les journées ou périodes déterminées par les paragraphes 1er et 2
onvoldoende zijn om het saldo van bijkomende uren weg te werken sont insuffisantes pour résorber le solde d’heures complémentaires
vóór het einde van de ononderbroken periode van 12 maanden, avant la fin de la période ininterrompue de 12 mois visée à
bedoeld in artikel 4, § 2. l’article 4, § 2.
54224 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-207049a491c4d0ee30d27243 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Boven een pot van 24 uren die onder de vorm van volledige § 4. Au-delà d’un pot de 24 heures à récupérer sous forme de journées
dagen moeten gerecupereerd worden, kan de in artikel 4, § 2 complètes, le respect de la durée hebdomadaire fixée à l’article 4, § 2
vastgestelde wekelijkse duur worden nageleefd door het invoeren van peut être réalisé par l’introduction d’horaires d’une durée inférieure à
uurrelingen van kortere duur dan in de artikel 3, § 2 van deze la durée fixée à l’article 3, § 2 de cette convention. Dans ce cas, la durée
overeenkomst voorgeschreven duur. In dat geval mag de minimale minimale de travail par jour ne peut être inférieure à 6 heures. La
dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet journée de travail ne peut pas être entrecoupée. Il est interdit d’avoir
onderbroken worden. Het is verboden om negatieve saldi te hebben. des soldes négatifs.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-3b9debf016b10b94e07b14fe (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Artikel 4bis doet geen afbreuk aan de toepassing van de Art. 4ter. L’article 4bis ne porte pas préjudice à l’application de la
regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de règle de la limite interne des 130 heures, déterminée par l’article 3 de la
collectieve arbeidsovereenkomst van 29 september 2005 ter uitvoering convention collective de travail du 29 septembre 2005 portant exécution
van artikel 26bis van de arbeidswet van 16 maart 1971.″. de l’article 26bis de la loi sur le travail du 16 mars 1971.″.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1e3abba3a25342132e80ac79 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-32af23e4046d664e29b8d8b3 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De compensatie gebeurt naar rato van één rustdag per 8 § 2. La compensation s’opère à raison d’un jour de repos par tranche
gepresteerde bijkomende uren. de 8 heures complémentaires prestées.
Zij moet aan de arbeiders worden toegekend tijdens de ononderbro- Elle doit être octroyée aux ouvriers durant la période ininterrompue
ken periode van 12 maanden, bedoeld in artikel 4, § 2 zodra : de 12 mois visée à l’article 4, § 2 dès que survient :
— één of meerdere dagen slecht weer voorkomen die, indien er geen — une ou plusieurs journées d’intempéries qui, à défaut de repos,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- auraient justifié la mise en chômage temporaire de ces ouvriers;
ders zouden gerechtvaardigd hebben;
— zich een periode van gebrek aan werk aandient die, indien er geen — une période de manque de travail pour causes économiques qui,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- à défaut de repos, aurait justifié la mise en chômage temporaire de ces
ders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-4d5c8eba83559f29ccd78abc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 7. § 1. Deze collectieve arbeidsovereenkomst heeft een directe Art. 7. § 1er. La présente convention collective de travail a un effet
uitwerking in de ondernemingen bedoeld in artikel 1. direct dans les entreprises visées à l’article 1er.
35498 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-af79276fca6ec5c6abe54c5a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De werkgever overhandigt aan de syndicale afvaardiging de § 2. Lorsqu’il y a une délégation syndicale dans l’entreprise,
tekst van deze collectieve arbeidsovereenkomst en informeert vooraf- l’employeur remet le texte de la présente convention collective de
gaandelijk de leden van de syndicale afvaardiging over de invoering travail et informe les membres de la délégation syndicale préalablement
van de nieuwe arbeidsuurroosters. De leden van de syndicale afvaar- à l’introduction des nouveaux horaires de travail. Les membres de la
diging tekenen een ontvangstbewijs en overhandigen dit aan de délégation syndicale signent un accusé de réception et le remettent à
werkgever. l’employeur.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6a5a2f9f8b0ea80540768c2e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne- § 3. Lorsqu’il n’y a pas de délégation syndicale dans l’entreprise,
ming, informeert de werkgever de arbeiders. Deze informatie gaat de l’employeur procède à une information de ses travailleurs. Cette
invoering van de nieuwe arbeidsuurroosters vooraf, via een aanplak- information a lieu préalablement à l’introduction des nouveaux
king van een bericht in de lokalen van de onderneming met de tekst horaires de travail par affichage d’un avis et du texte de la présente
van deze collectieve arbeidsovereenkomst. De arbeiders van de onder- convention collective de travail dans les locaux de l’entreprise. Les
neming tekenen een ontvangstbewijs. Dit ontvangstbewijs kan de vorm travailleurs de l’entreprise signent un accusé de réception. Cet accusé
aannemen van een lijst met de naam van de arbeider, gevolgd door zijn de réception peut prendre la forme d’une liste reprenant le nom du
handtekening. travailleur et sa signature.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e20d759a4ea58abe5f765a46 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin- § 4. Au terme de la période d’information préalable, les entreprises
gen bedoeld in artikel 1 de voorzitter van het Paritair Comité voor het visées à l’article 1er informent par courrier le président de la Commis-
bouwbedrijf over de toepassing van deze collectieve arbeidsovereen- sion paritaire de la construction de l’application de la présente
komst. Een kopie van het ontvangstbewijs wordt bij deze informatie convention collective de travail dans l’entreprise. Une copie de l’accusé
gevoegd. de réception est jointe en annexe au courrier.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-bfed1ca2fe44426c717d0937 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 8. De arbeidsuurroosters opgesteld overeenkomstig de bepalin- Art. 8. Les horaires de travail établis en application des dispositions
gen van hoofdstuk II van deze collectieve arbeidsovereenkomst, du chapitre II de la présente convention collective de travail sont
worden aangeplakt in de onderneming en maken integrerend deel uit affichés dans l’entreprise et font partie intégrante du règlement de
van het arbeidsreglement vanaf de verzending aan de voorzitter van travail dès l’envoi du courrier visé à l’article 7, § 4, au président de la
het Paritair Comité voor het bouwbedrijf van de informatie bedoeld in Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-78732f57abcfe695be19e42f (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 7, § 4.
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-d5e1d28f638854e61cbfb27a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
Bijlage 1 aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
Paritair Comité voor het bouwbedrijf
Toetredingsakte van . . . . . (1) van de onderneming . . . . .
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, ter attentie van
De voorzitter van het Paritair Comité voor het bouwbedrijf
Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. Identificatie van de werkgever
Naam en voornaam of handelsnaam : . . . . .
. . . . .
Woonplaats of maatschappelijke zetel : Straat . . . . .
. . . . . . . . . . n° . . . . .
Postcode : . . . . . Gemeente : . . . . . . . . . .
Telefoon : . . . . .
Identiteit van de werkgever(2) : . . . . .
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-28031d8c22c31a45f70a32f1 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Functie : . . . . .
Inschrijvingsnummer bij de R.S.Z. : . . . . .
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni van het jaar voorafgaand aan het jaar van toetreding : . . . . .
2. Tenuitvoerlegging van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 (verhoging van de interne grens)
In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerlegging van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 (verhoging van het quotum overuren)
In uitvoering van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk) of van artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis, van dezelfde wet, wordt op maximaal 143 uur per jaar gebracht.
4. Geldigheidsduur van de toetredingsakte(3)
Deze toetredingsakte is geldig
O( voor onbepaalde duur. De akte kan worden opgezegd per aangetekend van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een bepaalde duur van 2 jaar. De akte wordt stilzwijgend verlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vóór het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging. In dit geval is een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart 1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het beperkt comité van het Paritair Comité voor het bouwbedrijf. De akte treedt in werking op
5. Verklaringen van de werkgever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en dat de procedure van raadpleging van de arbeiders van de onderneming werd toegepast overeenkomstig de bepalingen van artikel 7 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, bij het arbeidsreglement te voegen.
6. Bijlagen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd bij toepassing van artikel 8 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ik verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
```


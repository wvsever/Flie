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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 }
]
```

## lk-02ce0e79-b046-4161-92a9-0fbdd36813fc

- inputSha256: `e26646d7819df93dfc63b59c91bf49554c5eed37ddc90761634f8e276959667a`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-30d06b2470ce2a867278862b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-22678cf9c041b49c760bdd54 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-021edcfc3de4b0053de8b77e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-8e30988cd35e99dc0de78b63 (context), brussels-road-works-implementing-decree-2019-04-04/p-164e0e36f17cf03645e38fc8 (cited), brussels-road-works-implementing-decree-2019-04-04/p-2c9be9591df91abc1fd930a2 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c79dbb1d0ed4d455bfba8596 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-1b432c3a4ea21e667f5db502 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d5c034c47412483c9ad0af1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cef10f737ad79ff95ee7ab64 (context), brussels-road-works-implementing-decree-2019-04-04/p-cefe9d6c4cc1271f2fb9b163 (context), brussels-road-works-implementing-decree-2019-04-04/p-baf1bb067ede9ae91a286b66 (cited), brussels-road-works-implementing-decree-2019-04-04/p-85751883cfbf07f6cb100a2b (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-502b4d1bfe0bcab228caae5f (context), brussels-road-works-implementing-decree-2019-04-04/p-693bace06edd06251c7763d4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-0ade4ca35bbc08626fb060eb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7ceadf071ccfbc2f51c2c874 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-092a223325fb2a6a01e322b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02ce0e79-b046-4161-92a9-0fbdd36813fc","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 57 (with arts. 2, 4 and 53 to 55): the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out) or its delegate must inform the residents concerned and road users of at least the worksite's characteristics and impact, its own contact details and those of the executing company, the ways to complain and, where applicable, the additional information required by the execution permit or the particular execution conditions, at the latest ten days before the start for worksites requiring programming (institutional verzoekers' permit worksites not exempt under decree art. 14; counting unit unsettled; with a forty-working-day advance notice of the intended start; whether any worksite requires programming while the coordination title is not in force is unknown), three working days before for permit worksites, the day before for permit-exempt worksites still subject to particular execution conditions, and the first working day after the start in urgency; not for worksites exempt from both the permit and particular execution conditions (art. 53)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;\n- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;\n- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;\n- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- desgevallend, de aanvullende informatie zoals bedoeld in de uitvoeringsvergunning of in de bijzondere uitvoeringsvoorwaarden."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"Die bepaling heeft geen betrekking op de mogelijkheden voorzien in het derde streepje van het eerste lid."},{"id":"e9","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"De Regering bepaalt de vorm en de nadere voorschriften voor deze informatieplicht."},{"id":"e10","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e13","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e14","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-22678cf9c041b49c760bdd54","quote":"Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e16","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure."},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e18","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e19","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-164e0e36f17cf03645e38fc8","quote":"L'impétrant met en place, dans le délai prévu à l'article 57, alinéa 2, de l'ordonnance, les panneaux d'affichage imposés dans le cadre du chantier conformément à l'annexe 5 du présent arrêté."},{"id":"e20","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-2c9be9591df91abc1fd930a2","quote":"Pour les chantiers soumis à autorisation d'exécution de chantier, l'administrateur peut, dans l'autorisation, imposer à l'impétrant :"},{"id":"e23","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen."},{"id":"e24","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"§ 1er. Sont dispensés d'autorisation de chantier les chantiers qui répondent à toutes les conditions suivantes :"},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e26","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e27","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"Sont dispensés de programmation les chantiers suivants :"},{"id":"e28","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"1° Les chantiers qui ne sont pas soumis à l'obligation de coordination;"},{"id":"e29","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"a) dont l'emprise se situe entre deux carrefours et n'excède pas :"},{"id":"e30","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 300 m2 pour les voiries de classe A0"},{"id":"e31","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 2.500m2 pour les autres classes de voiries ;"},{"id":"e32","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"b) qui sont exécutés en 30 jours ouvrables maximum;"},{"id":"e33","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"3° Les chantiers mobiles."},{"id":"e34","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e35","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-7ceadf071ccfbc2f51c2c874","quote":"Art. 24. Onder voorbehoud van de in artikel 45 bedoelde hypothese, coördineren de institutionele verzoekers hun bouwplaatsen vooraleer de aanvraag voor de uitvoeringsvergunning in te dienen."},{"id":"e36","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"Le présent arrêté entre en vigueur le 1er octobre 2019"}],"actor":{"text":"The verzoeker (French 'impétrant'), defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out, so the contractor that carries out the works as well as the person for whose account they are carried out, or its delegate ('afgevaardigde'), for a worksite on the Brussels public road that falls under Book III of the ordinance, that is, not a worksite exempt from both the execution permit and particular execution conditions (art. 53). All persons who are verzoeker on the same worksite are jointly liable for the Book III duties (art. 55). On a coordinated worksite art. 54 puts the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but Book II, title 4 on coordination has not entered into force (decree of 4 April 2019, art. 49, § 1, 1°).","evidenceIds":["e1","e10","e12","e14","e13","e11","e17","e18"]},"action":{"text":"Inform the residents concerned and road users of at least: the worksite's characteristics and its impact on the usability of the public road, including significant changes of that impact and their provisional timetable and, where applicable, the planned accompanying measures; the contact details of the verzoeker and of the company charged with carrying out the worksite; the ways in which residents and users can submit complaints, suggestions and remarks on the management of the temporary arrangements during the works; and, where applicable, the additional information required by the execution permit or the particular execution conditions.","evidenceIds":["e1","e5","e2","e6","e7"]},"conditions":[{"text":"Scope: under art. 53, unless stated otherwise, the provisions of Book III do not apply to worksites exempt from both the execution permit and particular execution conditions (exemptions in arts. 10 and 24 of the decree of 4 April 2019). Art. 57 contains no such statement, whereas art. 59, second paragraph, expressly extends art. 59 to those worksites. Art. 57 is therefore read as not applying to worksites exempt from both, and its third deadline indent (worksites exempt from the execution permit) as reaching permit-exempt worksites that remain subject to particular execution conditions. This reading rests on the wording of arts. 53, 57 and 59; no case law or guidance was read.","evidenceIds":["e12","e15","e3","e24","e25"]},{"text":"Worksites for which programming is required: under art. 22, § 1 (subject to art. 15, § 3, second paragraph, and art. 22, § 2), institutional verzoekers draw up the programming of their worksites that are subject to the execution permit before sending the call for coordination or filing the permit application. Art. 22, § 2 lets the Government exempt other worksites of institutional verzoekers, and art. 14 of the decree of 4 April 2019 (Book II, title 3, in force since 1 October 2019; recorded in lk-418079a9-d9db-4ef5-a172-5789419c84a5) exempts from programming: 1° worksites that are not subject to the coordination obligation; 2° worksites whose footprint lies between two crossroads and does not exceed 300 m2 on class A0 roads or 2,500 m2 on other road classes and that are carried out in at most 30 working days; 3° mobile worksites. Only for worksites that require programming does art. 57 set the ten-day deadline and the forty-working-day advance notice; a permit worksite exempt from programming falls under the three-working-day deadline. The coordination obligation (art. 24, in Book II, title 4) has not entered into force (decree art. 49, § 1, 1°); whether, while that title is not in force, art. 14, 1° exempts every worksite from programming, so that the ten-day deadline and the forty-working-day notice do not operate at present, is not settled by the texts read and stays UNKNOWN.","evidenceIds":["e23","e34","e27","e28","e29","e30","e31","e32","e33","e35","e18","e3","e4"]},{"text":"Form: the Government sets the form and further rules of this duty (art. 57, last paragraph). Art. 27 of the decree of 4 April 2019 requires the impétrant to put up, within the period of art. 57, second paragraph, of the ordinance, the display panels required for the worksite in accordance with annex 5 of the decree. Under art. 28 of the decree, for worksites subject to an execution permit, the 'administrateur' may in the permit also require the impétrant to inform residents by door-to-door leaflets in a zone it defines and to take part in an information meeting it organises for a worksite on a regional road.","evidenceIds":["e9","e19","e20"]}],"timing":[{"text":"At the latest: ten days before the start of the works for worksites requiring programming; three working days before the start for worksites requiring an execution permit; the day before the day on which the works start for worksites exempt from the execution permit (within the art. 53 scope), except in urgency; the first working day after the start of the worksite, in urgency.","evidenceIds":["e3"]},{"text":"Counting unit of the ten days: art. 57 says 'tien dagen' for worksites requiring programming but 'drie werkdagen' for permit worksites. Art. 4 provides that, unless otherwise provided, the periods of the ordinance are counted in working days (art. 2, 10°: every day except Saturdays, Sundays and public holidays), from the validation of the relevant procedural step in the IT system. Whether the contrast with 'werkdagen' in the next indent is such a contrary provision, so that the ten days are calendar days, is not settled by the text and stays unknown. Ten working days before the start never falls later than ten calendar days before it.","evidenceIds":["e3","e16","e26"]},{"text":"For worksites requiring programming, announce the intended start to residents and road users at the latest forty working days before the start of the works; this advance notice does not concern the ways to complain of the third indent of the first paragraph.","evidenceIds":["e4","e8"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road, Dutch, fresh copy brussels-public-road-works-ordinance-2018-recopy-2026-12 (SHA-256 657295a9…). Under 'Wijziging(en)' the page lists the Brussels decree of 4 April 2019 (published 29 April 2019) as 'MODIFIE PAR' and a Brussels decree of 14 February 2019 (published 26 February 2019) as 'INWERKINGTREDING DOOR', with 'BETROKKEN ART. : 84; 85; 86; 91,2°; 95'; no change of the quoted wording of art. 57 was seen. The French text of the ordinance is not archived. Implementing rules were read in the archived French Justel text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 puts the ordinance in force on 1 October 2019, except Book II, title 4 (coordination), the subsection on delegation to the Commission, arts. 45 and 62, Book VI (appeals), art. 80, § 4, second paragraph, and part of art. 91, which enter into force on a date still to be set; art. 57 is not among them. A later commencement or amending act that is not archived cannot be ruled out.","Annex 5 of the decree of 4 April 2019 (characteristics of the information panels) is archived only in the Gazette PDF (brussels-roadworks-decree-2019-gazette-annexes) and an unproofread OCR transcription (brussels-roadworks-decree-2019-annexes-ocr) and is not summarised here. Art. 60 of the ordinance requires dynamic information boards, where used, to be remotely controllable in emergencies by the regional authority competent for mobility (passage p-021edcfc3de4b0053de8b77e).","Sanction: starting a worksite without informing road users and residents in accordance with art. 57 is liable to an administrative fine of 100 to 12,500 euro under art. 81, § 3, 1° (lk-96cad648-d312-42fc-9c10-cb34fcfe4935); this administrative fine is set by the ordinance itself. The fine provision is quoted in that record. The amounts are base amounts: art. 44 of the decree of 4 April 2019 (passage p-5a2a07d7d8478d7442d84e68) indexes the amounts of the fines of art. 81 by multiplying them by the consumer price index of the month in which the fine is imposed and dividing by the index of the month in which that decree was published in the Belgian Official Gazette (art. 81, § 8 lets the Government adapt the amounts to the index); the indexed amounts applying today were not computed. Under art. 81, § 6 (passage p-e0c237156d1c4842af08d0c8) the fines for a combination of several infringements of §§ 1 to 4 are added up, to at most 50,000 euro. Under art. 81, § 7 (passage p-824536317db737657474fcad) the minimum and maximum amounts are doubled for a second identical infringement committed within the year after a final administrative conviction, and tripled for each new infringement committed within the year after the final conviction for that second infringement; combined with several infringements the added amounts may not exceed 100,000 euro (doubling) or 150,000 euro (tripling).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","LR5 improvement 2026-12-24: after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-0d8e838e5ef33719da7b32ed) and the Opus final review claude-20261223-rr1341a (package lp-1bd2c66ca8d908638bef8a11), art. 57 and arts. 2, 4, 22, 53 to 55, 59, 60 and 81 of the ordinance and arts. 10, 24, 27, 28 and 49 of the decree of 4 April 2019 were re-read in the archived texts. The actor now states the verzoeker under art. 2, 6°, art. 54 (coordination title not in force) and art. 55; the art. 53 scope is stated (art. 57 has no contrary statement, unlike art. 59); the fourth item of information, the art. 4 counting rule for the ten days (unit unsettled), the exclusion of the complaint channels from the forty-working-day notice, decree arts. 27 and 28 and the art. 81, § 3, 1° fine are added; the stale limitations on the source copy, the entry into force, the implementing decree and the open art. 53 question are replaced.","LR5 improvement 2026-12-24: after the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-223124e6db20dd24702922c7), art. 14 of the decree of 4 April 2019, arts. 22, 24 and 81, §§ 6 to 8 of the ordinance and arts. 44 and 49 of the decree were re-read in the archived texts. Conditions[1] and the title now state the art. 14 exemptions from programming (quoted as evidence), that exempt permit worksites fall under the three-working-day deadline and, as UNKNOWN, whether art. 14, 1° currently exempts every worksite because the coordination title is not in force; the sanction limitation now states the indexation (decree art. 44), the cumulation caps (art. 81, § 6) and the repeat-offence multipliers (art. 81, § 7). The forty-working-day notice is kept in this record (rev-b MINOR ATOMICITY finding left open)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e17","e36"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 57 is not among them. The decree parts used in the record start the same day (Art. 49 § 2). The archived consolidation shows no amendment of the text. Whether any worksite needs programming while the title on coordination has not started is unknown, as the record says."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03695294-0af8-44da-a206-8aded5456f58

- inputSha256: `552173ac598e5af68faebae6c5b9eb9bbfa393c0be1aff7997347f29d4620ce6`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61304d5982032b95b02c3d93 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03695294-0af8-44da-a206-8aded5456f58","kind":"obligation","title":"Brussels road works ordinance art. 80 §§ 1-2: the Brussels Government and the municipal college designate officials and staff to supervise the ordinance; they have judicial police status, take an oath and, in the exercise of their mission, may enter the site at any hour of day or night (not a dwelling), call the police, bring experts, question any person and search, consult, copy or take documents against receipt","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"de politiediensten oproepen om hen bij te staan ;\n3° zich laten vergezellen door experten ;\n4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :\na) iedere persoon ondervragen ;\nb) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;\nc) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement"}],"actor":{"text":"Regional officials and staff designated by the Brussels Government and municipal officials and staff designated by the college of mayor and aldermen to supervise the ordinance, without prejudice to the powers of the police; persons on the site are subject to these powers.","evidenceIds":["e1","e2"]},"action":{"text":"In the exercise of their supervisory mission: enter the site at any hour of day or night, call the police for assistance, be accompanied by experts, carry out any investigation, check or questioning, question any person, search, consult or demand documents without moving them, and take photographs or copies of requested documents or take them away against receipt.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Entry is allowed only where the place is not a dwelling within the meaning of article 15 of the Constitution.","evidenceIds":["e4"]},{"text":"The officials and staff have the capacity of agents or officers of the judicial police and take an oath in accordance with the laws and regulations in force.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 80, §§ 1 and 2 is not among them.","What supervising officials may do once they find an infringement (warning or official report, art. 80 § 3) and the entry of warnings and reports in the IT system (art. 80 § 4) are separate successor records.","The ordinance sets no penalty in art. 81 for obstructing these powers; whether other law (for example the Criminal Code) applies to obstruction was not examined.","LR5 improvement 2026-12-16: split from lk-378bea2c-8636-49cf-9c7a-1d557e743d79, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 80, §§ 1 and 2 (designation, status and investigative powers of supervising officials) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 80 §§ 1 and 2 are not among them. The archived consolidation shows no amendment of the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-378bea2c-8636-49cf-9c7a-1d557e743d79","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 80, §§ 1-2 (designated supervising officials, judicial police status and investigative powers)."}]}
```

## lk-08a129cf-0cff-45e5-93d0-c71f101547c9

- inputSha256: `78e3e0cbb6b8943069e087bfefe77981bcd98e5eb0109def7e916c781ec7ccbc`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-30d06b2470ce2a867278862b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-22678cf9c041b49c760bdd54 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-021edcfc3de4b0053de8b77e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-e5d96417915507301664f0db (context), brussels-road-works-implementing-decree-2019-04-04/p-faaab1d497bc4b98d2de8b43 (cited), brussels-road-works-implementing-decree-2019-04-04/p-459a9889b046fbed8348ba5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08a129cf-0cff-45e5-93d0-c71f101547c9","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 59, with art. 31 of the implementing decree of 4 April 2019: the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out) or its delegate must report in real time, through the electronic means provided by the Government, the start and end of each phase of the worksite that involves serious disruption of the usability of the public road or a change in that disruption; under decree art. 31 any worksite intervention that diverts the route of, or prevents passage by, a category of road users (lorries, public transport vehicles, cyclists, pedestrians ...) is such a disruption, and any intervention that changes it in any way is a change; this also applies to worksites exempt from the execution permit and special conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-22678cf9c041b49c760bdd54","quote":"De verzoeker of zijn afgevaardigde meldt in reële tijd, met behulp van het door de Regering ter beschikking ge-stelde elektronisch communicatiemiddel, het begin en het einde van elke fase van de bouwplaats, i.e. van elke werkperiode die gepaard gaat met ernstige verstoringen van de leefbaarheid van de openbare weg of een wijziging van deze verstoringen. De Regering bepaalt wat er dient te worden verstaan onder \" ernstige verstoring van de leefbaarheid van de openbare weg \" en onder \" wijziging van deze verstoringen \"."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-22678cf9c041b49c760bdd54","quote":"Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-faaab1d497bc4b98d2de8b43","quote":"Constitue une perturbation significative de la viabilité de la voirie au sens de l'ordonnance toute intervention liée à un chantier qui a pour effet de dévier le cheminement ou d'empêcher le passage d'une catégorie d'usagers de la voirie (camions, véhicules de transports en commun, cyclistes, piétons ...)."},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-faaab1d497bc4b98d2de8b43","quote":"Constitue une modification de cette perturbation toute intervention qui a pour effet d'apporter un changement quelconque à la perturbation."},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019"}],"actor":{"text":"The verzoeker (French 'impétrant') of a worksite on the Brussels public road, or its delegate; the verzoeker is defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'), so the duty binds the contractor that carries out the works as well as the person for whose account they are carried out. All persons who are verzoeker on the same worksite are jointly liable for the Book III duties (art. 55). On a coordinated worksite art. 54 would put the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but Book II, title 4 on coordination has not entered into force (decree of 4 April 2019, art. 49, § 1, 1°).","evidenceIds":["e1","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Report in real time the start and end of each worksite phase with serious disruption of the road's usability (as defined in decree art. 31), or a change in that disruption, through the Government's electronic means.","evidenceIds":["e1","e9","e10"]},"conditions":[{"text":"Trigger, as defined by the Government under the second sentence of art. 59 in art. 31 of the decree of 4 April 2019: a significant disruption of the usability of the road 'au sens de l'ordonnance' is any intervention linked to a worksite that diverts the route of, or prevents passage by, a category of road users (lorries, public transport vehicles, cyclists, pedestrians ...); a change in that disruption is any intervention that changes the disruption in any way. A diversion or blocking of pedestrians or cyclists alone is therefore enough.","evidenceIds":["e1","e9","e10"]},{"text":"Also applies to worksites exempt from the execution permit and from special conditions.","evidenceIds":["e2"]}],"timing":[{"text":"In real time, at the start and end of each phase.","evidenceIds":["e1"]},{"text":"In force since 1 October 2019: the ordinance under art. 49, § 1 of the decree of 4 April 2019 (art. 59 is not among the deferred provisions) and decree art. 31 under art. 49, § 2 (not among the deferred provisions of the decree).","evidenceIds":["e7","e11"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…). Later amendments were not found in the archive.","Also applies to worksites exempt from the execution permit and from special conditions.","The Dutch ordinance speaks of 'ernstige verstoringen'; decree art. 31 (French) defines the 'perturbation significative de la viabilité' 'au sens de l'ordonnance' under the heading 'Information des autorités en temps réel', in the decree's Book III, title 2, chapter 2, section 1 that mirrors art. 59; the French ordinance text is not archived, so the matching French term of art. 59 was not read. Which electronic means the Government provides was not identified in the archived texts. The administrative fine for breach of art. 59 is in ordinance art. 81, § 3, 4° (lk-96cad648-d312-42fc-9c10-cb34fcfe4935).","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition, with art. 2, 7°, art. 54 (lead verzoeker, coordination title deferred by decree art. 49, § 1, 1°) and art. 55 (joint liability), quoted from the archived texts; no other change. The formal review no longer binds the new digest and is reset.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fz-fix): after final reviews run-lr5-opus-w21-r3-fa (f1 MAJOR, f2 MINOR) and run-lr5-opus-w21-r3-fb (f1 MINOR) found the Government's definition of the trigger archived but unread, decree art. 31 (p-faaab1d497bc4b98d2de8b43) was read and quoted (e9, e10) and now defines the trigger in the title, action and first condition; the entry-into-force note now cites decree art. 49, §§ 1 and 2 (e7, e11) instead of 'not verified'; the 'definitions not read' limitation is replaced. The formal review no longer binds the new digest.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e7","e11"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 59 is not among them. The decree parts used in the record start the same day (Art. 49 § 2). The archived consolidation shows no amendment of the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94

- inputSha256: `e26a7d381e6cfcab88b756370da9fa168b04cc4e69ccbb3321d141696f604e52`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-84502703e220f1c11792389c (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-45fcebaf6f33a19e6c2f32e6 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4775cd43928b02bd6784b2f4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94","kind":"obligation","title":"Brussels road works ordinance art. 90: before filing the site start notice or the site execution declaration, the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the site, or for whose account it is carried out) that files it uploads to the IT system photos that make it possible to establish and locate any damage that could affect the site area and its immediate surroundings; without them the site area and surroundings are presumed to be in good condition when the site starts","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-45fcebaf6f33a19e6c2f32e6","quote":"Art. 90. Alvorens het bericht van opstarting van de bouwplaats of de verklaring van uitvoering van de bouwplaats in te dienen, voert de verzoeker in het computersysteem foto's in die het mogelijk maken om alle schade vast te stellen en te situeren die eventueel gevolgen zou kunnen hebben voor het terrein van de bouwplaats en onmiddellijke omgeving ervan."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-45fcebaf6f33a19e6c2f32e6","quote":"Indien deze gegevens ontbreken, worden het terrein en de onmiddellijke omgeving verondersteld in goede staat te verkeren wanneer de bouwplaats wordt opgestart."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement"}],"actor":{"text":"The verzoeker (French 'impétrant') of a road works site in the Brussels-Capital Region, defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'). Because the photos must be entered before the start notice or the execution declaration is filed, the duty by its nature falls on the verzoeker that files that notice or declaration (for the start notice, art. 56, § 1 names the verzoeker or its delegate that obtained the execution permit); that may be the contractor carrying out the works or the person for whose account they are carried out. Art. 90 stands in Book IX, so the Book III rules on the lead verzoeker (art. 54) and joint liability (art. 55) do not by their terms apply to it.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Enter in the IT system photographs that make it possible to establish and locate any existing damage to the site area and its immediate surroundings (initial condition survey).","evidenceIds":["e1"]},"conditions":[{"text":"Applies to the start notice and to the site execution declaration.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the photographs are missing, the site area and immediate surroundings are presumed to be in good condition at the start of the site, which can count against the applicant when restoration is assessed.","evidenceIds":["e2"]}],"timing":[{"text":"Before filing the start notice or the site execution declaration.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","The IT system is the regional platform for road works (Osiris at the time of the ordinance); its current name and the technical upload requirements were not verified. The presumption's effect on later liability disputes is an inference from the wording.","Check wording against the authentic Moniteur belge publication or the French text.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition, limited to the verzoeker that files the start notice or execution declaration (art. 56, § 1 quoted for the start notice); no other change. The formal review no longer binds the new digest and is reset.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e5"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 90 is not among them. The archived consolidation shows no amendment of the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-387791d4-0916-4e66-b7c5-c75667dfe765

- inputSha256: `91d4535a9162dc67d8ddd122b59430a0ebeb6ffa5227e42a37027ee2acaf153e`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018/p-96d3175ceddcc2a727518b63 (context), brussels-public-road-works-ordinance-2018/p-a0a770dad99dbe6ea0b1fd62 (cited), brussels-public-road-works-ordinance-2018/p-7ae44d83f23de9e416a052e8 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-387791d4-0916-4e66-b7c5-c75667dfe765","kind":"deadline","title":"Brussels road works ordinance art. 83: an administrative fine under the ordinance must be paid within two months from notification of the sanctioning official's decision or of the final civil court judgment","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-a0a770dad99dbe6ea0b1fd62","quote":"Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement"}],"actor":{"text":"The offender on whom an administrative fine under art. 81 was imposed.","evidenceIds":["e1"]},"action":{"text":"Pay the administrative fine.","evidenceIds":["e1"]},"timing":[{"text":"Within two months from notification of the sanctioning official's decision, or of the civil court decision that has become final (in kracht van gewijsde).","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","Non-payment can lead to a writ of execution (bevelschrift) under art. 88 (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e2"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 83 is not among them. The archived consolidation shows no amendment of the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-96cad648-d312-42fc-9c10-cb34fcfe4935

- inputSha256: `9a8267b6019ac949d30444acbc83307193a4c896ecf4c7dbbbcab5e1b66080c6`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018/p-8be26a7d9c7834dd4f82524e (context), brussels-public-road-works-ordinance-2018/p-3aca0917a507635db2869203 (cited), brussels-public-road-works-ordinance-2018/p-a1eff7e515c121605ce7e85b (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96cad648-d312-42fc-9c10-cb34fcfe4935","kind":"financial","title":"Brussels road works ordinance art. 81 § 3: an administrative fine of 100 to 12,500 euro applies to anyone who starts a site without informing road users and local residents under art. 57, starts a permitted site without filing the start notice of art. 56, abandons a permitted site without filing the notice of abandonment, breaches the real-time information duties of art. 59, or neglects information duties so that public transport, the Regional Agency for Cleanliness or the fire and emergency service must reorganise their journeys near the site","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-3aca0917a507635db2869203","quote":"Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-3aca0917a507635db2869203","quote":"een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-3aca0917a507635db2869203","quote":"een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-3aca0917a507635db2869203","quote":"afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-3aca0917a507635db2869203","quote":"de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-3aca0917a507635db2869203","quote":"zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement"}],"actor":{"text":"Anyone starting or carrying out a road works site in the Brussels-Capital Region, in particular the holder of an execution permit.","evidenceIds":["e1"]},"action":{"text":"Risks an administrative fine of 100 to 12,500 euro.","evidenceIds":["e1"]},"conditions":[{"text":"Starting a site without informing road users and local residents in accordance with art. 57.","evidenceIds":["e2"]},{"text":"Starting a site covered by an execution permit without filing the start notice (bericht van opstarting) under art. 56.","evidenceIds":["e3"]},{"text":"Abandoning a permitted site without filing the notice of abandonment under art. 56.","evidenceIds":["e4"]},{"text":"Not complying with the real-time information duties of art. 59.","evidenceIds":["e5"]},{"text":"Neglecting information duties under the ordinance so that public transport companies, the Regional Agency for Cleanliness and/or the Fire and Emergency Medical Service must reorganise their movements at or near the site.","evidenceIds":["e6"]}],"quantities":[{"text":"Fine range 100 euro to 12,500 euro.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","Arts. 56, 57 and 59 (start notice or notice of abandonment at the latest five working days before the start, information of users and residents, real-time information) are outside this batch; they are recorded in lk-f456eb77, lk-02ce0e79 and lk-08a129cf.","Cumulation cap and repeat-offence rules are in §§ 6-7 (separate propositions). Art. 81 § 8 lets the Government index the amounts, and art. 44 of the archived implementing decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, French text) does so: the amount of the fine is multiplied by the consumer price index of the month in which the fine is imposed and divided by the index of the month in which that decree was published (April 2019). The amounts quoted here are therefore base amounts; the index figures and the amounts applying on 10 December 2026 were not verified.","The extracted Justel text replaces some characters (§, °, diacritics) with U+FFFD; quotations keep the extracted characters. Check wording against the authentic Moniteur belge publication or the French text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e7"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 81 is not among them. The archived consolidation shows no amendment of the text. The indexed amounts were not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb

- inputSha256: `70ec14f97f855f6fdbe9311ce75c89550aae441ea769537a97dd9e33bf785504`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-45d0567dfd7e6e1b8bf8fed3 (context), brussels-public-road-code-2024/p-fcdb5c755f3298d55eb53cbc (cited), brussels-public-road-code-2024/p-498e0d7e8a7350900093648d (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb","kind":"obligation","title":"Brussels Code of the public road art. 5 (from 1 June 2027): road users must immediately follow the instructions of signallers; site supervisors may act as signallers to protect personnel of works on the public road, may stop or divert traffic, must wear a retro-reflective vest marked 'signaalgever' or 'signaleur' front and back with a C3 disc or red light, must be at least 18, and may not give instructions where traffic lights regulate traffic or on motorways and expressways","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"1° van het personeel van de werken op de openbare weg door de werfopzichters;"},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"1° het verkeer stilleggen;\n2° het verkeer omleiden via een andere reisweg."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"1° een retro-reflecterende veiligheidsvest dragen met de vermelding \"signaalgever\" of \"signaleur\" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is of met het in artikel 4, § 2, 3° van de Federale Code van de openbare weg bedoelde rood licht;\n2° voor de werfopzichter, minstens 18 jaar oud zijn."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven."},{"id":"e6","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Site supervisor (werfopzichter) acting as signaller to protect the personnel of works on the public road in Brussels; road users addressed by the signaller.","evidenceIds":["e1","e2"]},"action":{"text":"The site supervisor may stop or divert traffic to ensure the safety of the works personnel; road users must immediately follow the signaller's instructions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The signaller wears a retro-reflective vest marked 'signaalgever' or 'signaleur' on front and back and carries a disc showing sign C3 or the red light of art. 4 § 2, 3° of the federal Code; a site supervisor acting as signaller is at least 18 years old.","evidenceIds":["e4"]}],"exceptions":[{"text":"No instructions at places where traffic lights regulate traffic, on motorways and expressways, or on their slip roads.","evidenceIds":["e5"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e6"]}],"quantities":[{"text":"Minimum age 18 for the site supervisor.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Whether a signaller also needs a prior authorisation or appointment by the road manager or the works permit, and how 'werfopzichter' is defined, is not settled by this article; check the federal Code and the works permit.","A site record could list the persons designated as signallers with their age check and equipment as the company's own record, without claiming it proves compliance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e6"],"note":"Future rule: Art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets Art. 5 start on 1 June 2027, as changed by the decree of 18 June 2026. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e

- inputSha256: `72f1e9840134a1202c7b29f9645b00628cd13d058594e85161fa6dc2de48ebca`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018/p-3aca0917a507635db2869203 (context), brussels-public-road-works-ordinance-2018/p-a1eff7e515c121605ce7e85b (cited), brussels-public-road-works-ordinance-2018/p-96d3175ceddcc2a727518b63 (context), brussels-road-works-implementing-decree-2019-04-04/p-858044432f0a2192f1583ca4 (context), brussels-road-works-implementing-decree-2019-04-04/p-5a2a07d7d8478d7442d84e68 (cited), brussels-road-works-implementing-decree-2019-04-04/p-20593c0c10ea16f25e8dde37 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e","kind":"financial","title":"Brussels road works ordinance art. 81, § 8 and implementing decree of 4 April 2019, art. 44: the amounts of the administrative fines of art. 81 are indexed as fine amount x consumer price index of the month in which the fine is imposed / consumer price index of the month in which the decree was published in the Moniteur belge (29 April 2019)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-a1eff7e515c121605ce7e85b","quote":"De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-5a2a07d7d8478d7442d84e68","quote":"Le montant des amendes prévues à l'article 81 de l'ordonnance est indexé suivant la formule suivante :\n\" [montant de l'amende x IPC indice du mois de l'imposition de l'amende] / IPC indice du mois de publication du présent arrêté au Moniteur belge] \"."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"Le présent arrêté entre en vigueur le 1er octobre 2019"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement"}],"actor":{"text":"The sanctioning official who imposes an administrative fine under art. 81 of the ordinance, and the person fined.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the indexed amount: the art. 81 fine amount multiplied by the consumer price index of the month in which the fine is imposed and divided by the consumer price index of the month in which the decree of 4 April 2019 was published in the Moniteur belge.","evidenceIds":["e2"]},"conditions":[{"text":"Art. 81, § 8 empowers the Government to adapt the amounts of art. 81 to the consumer price index; decree art. 44 uses that power.","evidenceIds":["e1","e2"]},{"text":"The decree, including art. 44, is in force from 1 October 2019.","evidenceIds":["e3"]}],"timing":[{"text":"The index of the month in which the fine is imposed is used; the base is the month of publication of the decree (published 29 April 2019, so April 2019).","evidenceIds":["e2"]}],"limitations":["Archived Justel texts of the ordinance of 3 May 2018 (Dutch) and of the decree of 4 April 2019 (French, SHA-256 a66d566b…; the Moniteur belge bilingual copy of art. 44 is also archived). Decree art. 49, § 2 (quoted) puts the decree in force on 1 October 2019; art. 44 is not among the provisions deferred. Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","The formula does not say whether it applies to the 50,000, 100,000 and 150,000 euro cumulation caps of art. 81, §§ 6 and 7 as well as to the ranges, nor which consumer price index series is meant; the index figures and the resulting amounts on any date were not archived and stay unknown.","The formula as printed in the Justel text has an unbalanced closing bracket; the quotation keeps it.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b); indexation was listed as an exception to the repeat-offence rule but is a separate rule covering all art. 81 amounts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e4","e3"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 81 is not among them. The decree parts used in the record start the same day (Art. 49 § 2). The archived consolidation shows no amendment of the text. The index formula is in Art. 44 of the decree."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6","evidenceIds":["e1","e2"],"note":"Atomic successor holding the art. 81, § 8 indexation power and its use in decree art. 44."}]}
```

## lk-c4570b5f-d52e-41d8-abd6-324f2f349df8

- inputSha256: `581563d09ed70552dbd9e36d7463a72b29deb211ba54f6211eaa522739a7757b`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-f368821688ec54215b77d170 (cited), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), brussels-public-road-code-2024/p-e2dc7a2077e5e43de5862971 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4570b5f-d52e-41d8-abd6-324f2f349df8","kind":"deadline","title":"Brussels Code of the public road (government decree of 29 August 2024), art. 26: the decree enters into force on 1 June 2027, except article 24, which entered into force on the tenth day after publication in the Belgian Official Gazette; the date was set to 1 June 2027 by the decree of 18 June 2026","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>"},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-f368821688ec54215b77d170","quote":"Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven."}],"actor":{"text":"Everyone using the public road in the Brussels-Capital Region, including contractors' vehicles, signallers and transports.","evidenceIds":["e1"]},"action":{"text":"The Brussels Code of the public road applies from 1 June 2027 (article 24 earlier).","evidenceIds":["e1"]},"exceptions":[{"text":"Article 24 entered into force on the tenth day after publication in the Belgian Official Gazette.","evidenceIds":["e1"]}],"timing":[{"text":"1 June 2027, inserted by the decree of 18 June 2026 (art. 11), itself in force from 9 July 2026.","evidenceIds":["e1","e2"]},{"text":"Art. 25 repeals the royal decree of 1 December 1975; art. 26 does not except it, so the repeal takes effect with the decree on 1 June 2027.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Art. 24 (it adds port officials to art. 3 of the royal decree of 1 December 1975, passage p-e2dc7a2077e5e43de5862971) was read and is not used here. The Gazette publication date of 3 October 2024 is from the archived header (passage p-81a945413652e9cd7317f575); the tenth day after it, 13 October 2024, is a calculation, not stated in the text.","Any later postponement after 29 June 2026 was not verified; propositions on individual articles of this decree depend on this date.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e1"],"note":"Future rule: start of the Brussels Code of the public road under Art. 26 of the Government decree of 29 August 2024, as changed by the decree of 18 June 2026. Art. 24 started earlier, on the tenth day after publication, and the present wording of Art. 26 dates from 9 July 2026. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7

- inputSha256: `816e568ac484eac9dc06aad358d42aeee9c2a50cade264f7985e73c1fe1c1e20`
- dependencyDigests: `{"lk-1613e42d-8905-475c-8a15-abc902afe187": "e723d2b6fee17b15be4b4ceca444df0ffcc895a3f2a1decfc8e487741882a55a", "lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d": "c17108c06368d84daa16cc40182bd7bcf68c50e60be166006c4321b9a0d70b52"}`
- passages: brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-6872354fed11a95f092e08ef (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7","kind":"obligation","title":"Brussels government decree of 6 June 2024, art. 4 (in force from the first day of the thirteenth month after publication on 17 July 2024, i.e. 1 August 2025 by count): every use in a publicly accessible space of plant protection products other than low-risk ones, permitted under art. 2, § 2 or art. 3, §§ 1 and 3 of the decree, is subject to the conditions of art. 10 of the pesticides ordinance of 20 June 2013 (closing the treated parts visited by the public and announcing the treatment at least twenty-four hours before)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico"},{"id":"e2","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing."},{"id":"e3","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"9° \"publiekelijk toegankelijke ruimte\": eender welke ruimte die toegankelijk is voor personen, volledig of gedeeltelijk, met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek"},{"id":"e4","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e5","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"},{"id":"e6","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"\"gewasbeschermingsmiddelen met een laag risico\": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009"}],"actor":{"text":"Not named: art. 4 and art. 10 of the ordinance are worded impersonally. In practice the person applying the products and the owner or manager of the treated space; that attribution is an inference (see lk-1613e42d-8905-475c-8a15-abc902afe187).","evidenceIds":["e1","e2"]},"action":{"text":"Apply the conditions of art. 10 of the ordinance to the use: the parts visited by the public are closed to everyone but those applying the products until the re-entry period ends, the areas are marked off and a notice giving the date, the product and the planned duration of the access ban is posted at least twenty-four hours before (lk-1613e42d-8905-475c-8a15-abc902afe187).","evidenceIds":["e2"]},"conditions":[{"text":"Trigger: a use of plant protection products other than low-risk ones (art. 47 of Regulation (EC) No 1107/2009), permitted under decree art. 2, § 2 or art. 3, §§ 1 and 3, in a publicly accessible space. Basic substances used under art. 3, § 2 are not named.","evidenceIds":["e1","e6"]},{"text":"A publicly accessible space is any space accessible to persons, wholly or partly, including private-law parts insofar as they are made accessible to the public on a recurring basis.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 4 (with arts. 2 and 3) enter into force on the first day of the thirteenth month after publication in the Belgian Gazette; published 17 July 2024, that is 1 August 2025 by our count (the text gives no calendar date).","evidenceIds":["e4","e5"]}],"limitations":["Read from the Justel copy of the Brussels government decree of 6 June 2024 (brussels-plant-protection-low-risk-decree-2024-06-06, numac 2024006081, all nine articles and the preamble read). Justel pages carry no version dates and Justel shows no amendment. The quotes stop before words the extraction garbles ('§', 'drieënzeventigste'); the passages were read in full.","The content of art. 10 of the ordinance is described in lk-1613e42d-8905-475c-8a15-abc902afe187, which notes this extension; it was not re-read for this record.","Related rules of the same decree: art. 2 with its art. 3 exceptions is in lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d; the art. 5 report to Leefmilieu Brussel is in lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11.","For Flie: a company that treats weeds or green areas in Brussels could show this as context on a work order; Flie never decides that a product is low-risk or that a space is publicly accessible.","LR5 improvement 2026-12-16: split from lk-cb2e1073-29db-4f17-a645-f226e914ad10 after two blind Opus reviews (run-lr5-opus-w21-03e4-a and -b) found it compound; this record holds art. 4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-plant-protection-low-risk-decree-2024-06-06 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4","e5"],"note":"Date by our count: Art. 8 of the Brussels Government decree of 6 June 2024 lets Art. 4 start on the first day of the thirteenth month after publication, and it was published on 17 July 2024 (August 2024 is month one). The text gives no calendar date; the date of 27 July 2024 in the Justel header is for the other articles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cb2e1073-29db-4f17-a645-f226e914ad10","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 4 (art. 10 conditions for non-low-risk use in publicly accessible spaces)."},{"type":"DEPENDS_ON","target":"lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d","evidenceIds":["e1"],"note":"Applies to uses permitted under decree art. 2, § 2 or art. 3, §§ 1 and 3."},{"type":"DEPENDS_ON","target":"lk-1613e42d-8905-475c-8a15-abc902afe187","evidenceIds":["e2"],"note":"The conditions applied are those of art. 10 of the ordinance."}]}
```

## lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82

- inputSha256: `32e0340ad7d00e798daced0ece7eee254663689af7100521a6043cec00d9e620`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-8d0ba2fd86af8d37ad8771e0 (context), brussels-planning-code-cobat-2004/p-4eb6a2c67b298a1830db9b7a (cited), brussels-planning-code-cobat-2004/p-9a127ffc2c3f8cccb4f37750 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82","kind":"exception","title":"Brussels Planning Code art. 98 §§ 2-3: the Government may list works that need no permit because of their minor importance, but that list does not apply to protected or listed heritage (a separate heritage list needs the opinion of the Royal Commission for Monuments and Sites); an urban planning regulation may require a permit for works not listed in § 1, except for works on those lists","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De Regering kan de lijst vaststellen van de werken en handelingen waarvoor, wegens hun geringe omvang [6 of ontbrekende relevantie van dit vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning vereist is. De lijst is evenwel niet van toepassing op de handelingen en werken aan een goed dat is beschermd of ingeschreven op de bewaarlijst of waarvoor de inschrijvings- of beschermingsprocedure geopend is."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De Regering kan, voor goederen die op de bewaarlijst ingeschreven of beschermd zijn of waarvoor de inschrijving of de bescherming in onderzoek is, na het inwinnen van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, een afzonderlijke lijst vaststellen van de handelingen en werken waarvoor, gelet op het gering stedenbouwkundig en/of patrimoniaal belang [6 of ontbrekende relevantie van deze vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning is vereist."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De bepalingen van dit Wetboek zijn van toepassing op de niet in � 1 opgesomde handelingen en werken, wanneer een stedenbouwkundige verordening voor de uitvoering ervan een vergunning voorschrijft."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"Dergelijke verordening kan evenwel geen betrekking hebben op handelingen en werken die voorkomen [1 op de lijsten bedoeld in � 2 en � 2/1."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Brussels Government; building owners and contractors relying on a permit exemption.","evidenceIds":["e1"]},"action":{"text":"The Government may list acts and works exempt from the permit requirement because of their minor importance or the irrelevance of the requirement.","evidenceIds":["e1"]},"conditions":[{"text":"For protected or listed property (or property under procedure) only a separate list adopted after the opinion of the Royal Commission for Monuments and Sites can exempt works.","evidenceIds":["e2"]}],"exceptions":[{"text":"The general exemption list does not apply to acts and works on protected or listed property or property for which the listing or protection procedure is open.","evidenceIds":["e1"]},{"text":"Works not listed in § 1 still need a permit when an urban planning regulation requires one for them.","evidenceIds":["e3"]},{"text":"Such a regulation cannot cover acts and works on the lists of §§ 2 and 2/1 (the same sentence also names a heritage management plan).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The lists themselves are not in this source. The government decree of 13 November 2008 on exempt works is archived as source brussels-permit-architect-exemption-decree-2008-11-13 (propositions lk-0e443b7a and lk-74bd296f read its architect rules); it was not re-read for this proposition. The end of the last sentence of § 3 (heritage management plan under chapter VIbis of title V) is garbled in the consolidation and is not quoted.","Flie should not present a job as exempt without the user's own check of the decree, the heritage status and any municipal regulation.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e5"],"note":"Start that Justel shows for Art. 98 §§ 2 and 2/1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d

- inputSha256: `c17108c06368d84daa16cc40182bd7bcf68c50e60be166006c4321b9a0d70b52`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "d0ee7a344301711098144875e6fed99b89b5b33c44d11ce665093a1727c36605"}`
- passages: brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-fd581e8555f3c269ff52a6dc (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-6872354fed11a95f092e08ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d","kind":"prohibition","title":"Brussels government decree of 6 June 2024, art. 2 with the exceptions of art. 3 (in force from the first day of the thirteenth month after publication on 17 July 2024, i.e. 1 August 2025 by count; for surfaces for plant production art. 2 applies from the seventy-third month after publication, August 2030 by count): only low-risk plant protection products may be used in the Brussels-Capital Region; other plant protection products only under the conditions of art. 9, §§ 1 and 4 of the pesticides ordinance of 20 June 2013, except that producers may use products allowed in organic farming on surfaces for plant production, basic substances may be used, and the Minister may allow temporary exemptions of at most one year in an exceptional plant-protection emergency","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest."},{"id":"e2","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9,"},{"id":"e3","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie."},{"id":"e4","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan"},{"id":"e5","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan"},{"id":"e6","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt."},{"id":"e7","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e8","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-628544ef645a1ebcce64f842","quote":"Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de dri"},{"id":"e9","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"},{"id":"e10","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"\"gewasbeschermingsmiddelen met een laag risico\": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009"},{"id":"e11","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"\"basisstof\": om het even welke basisstof zoals bedoeld in artikel 23 van verordening (EG) nr. 1107/2009"},{"id":"e12","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"6° \"oppervlak voor plantaardige productie\": een doorlopend stuk grond, in volle grond of bovengronds, bestemd voor plantaardige productie"}],"actor":{"text":"Anyone using plant protection products in the Brussels-Capital Region, including a contractor that maintains green areas or treats weeds on paving; the art. 3, § 1 exception is for producers, and the art. 3, § 3 exemptions are granted by the Minister.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Use only low-risk plant protection products; use other plant protection products only under the conditions of art. 9, §§ 1 and 4 of the ordinance or within one of the art. 3 exceptions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Low-risk plant protection products are those referred to in art. 47 of Regulation (EC) No 1107/2009; basic substances are those of art. 23 of that Regulation.","evidenceIds":["e10","e11"]},{"text":"Other products may be used under the conditions of art. 9, §§ 1 and 4 of the ordinance (restricted exceptional use for listed purposes, by a P2 phytolicence holder, as a last resort, with the owner or manager ensuring compliance; lk-85eaf370-389b-474a-8ec2-2b7c8c49e016).","evidenceIds":["e2"]}],"exceptions":[{"text":"Producers may use all plant protection products allowed in organic farming on surfaces for plant production, without prejudice to arts. 6 to 8, 12 and 19 of the ordinance.","evidenceIds":["e3","e12"]},{"text":"Basic substances may be used, without prejudice to arts. 6 to 8 and 12 of the ordinance, with no other conditions than those set, where applicable, in the federal communication that follows the approval of the substance.","evidenceIds":["e4","e11"]},{"text":"The Minister may, on a proposal of Leefmilieu Brussel, allow temporary exemptions of at most one year to use certain other products as a last resort against harmful organisms the Minister determines, in an exceptional plant-protection emergency that cannot be countered by other reasonable means; the exemption can be extended under the same conditions as long as the situation lasts.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Arts. 2, 3 and 4 enter into force on the first day of the thirteenth month after publication in the Belgian Gazette; published 17 July 2024, that is 1 August 2025 by our count (the text gives no calendar date).","evidenceIds":["e7","e9"]},{"text":"For surfaces for plant production art. 2 first applies from the seventy-third month after publication (August 2030 by the same count).","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Ministerial exemptions of at most 1 year, extendable while the emergency lasts.","evidenceIds":["e5","e6"]}],"limitations":["Read from the Justel copy of the Brussels government decree of 6 June 2024 (brussels-plant-protection-low-risk-decree-2024-06-06, numac 2024006081, all nine articles and the preamble read). Justel pages carry no version dates and Justel shows no amendment. The quotes stop before words the extraction garbles ('§', 'drieënzeventigste'); the passages were read in full.","Art. 9, §§ 1 and 4 of the ordinance are described in lk-85eaf370-389b-474a-8ec2-2b7c8c49e016. Which products are low-risk, basic substances or allowed in organic farming is decided under Regulation (EC) No 1107/2009, Implementing Regulation (EU) 2021/1165 and the federal authorisations, which were not read. Arts. 6 and 7 of the decree amend the Brussels decree of 16 July 2015 on storage and handling, which is not archived.","Art. 2, § 1 does not say how it relates to the ordinance's own bans (arts. 6 to 8: public spaces, the annex IV places and buffer zones; see lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e and lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7). The decree rests on art. 1, third paragraph, art. 9, § 4 and arts. 12, 19 and 20 of the ordinance (preamble), and its art. 3, §§ 1 and 2 are expressly without prejudice to arts. 6 to 8. This proposition does not read art. 2, § 1 as allowing low-risk products where the ordinance bans pesticides.","The preamble names a detailed opinion of the European Commission against the draft (C(2024) 1284 of 26 February 2024, notification 2023/0656/B), the Belgian reply of 16 April 2024 and the end of the standstill period on 27 May 2024 without a reaction of the Commission. Whether the decree is contested and how it relates to Regulation (EC) No 1107/2009 were not researched.","Related rules of the same decree: art. 4 (conditions of ordinance art. 10 for non-low-risk use in publicly accessible spaces) is in lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7; art. 5 (the owner and/or manager makes sure the user reports a derogated use to Leefmilieu Brussel at least 2 working days ahead, in force 27 July 2024) is in lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11.","For Flie: a company that treats weeds or green areas in Brussels could see this as context on a work order; Flie never decides that a product is low-risk or that an exception applies, and sends nothing to Leefmilieu Brussel.","LR5 improvement 2026-12-16: split from lk-cb2e1073-29db-4f17-a645-f226e914ad10 after two blind Opus reviews (run-lr5-opus-w21-03e4-a and -b) found it compound; this record holds art. 2 with the art. 3 exceptions that qualify it and the art. 8 dates. The art. 3 exceptions stay here as exceptions to art. 2 rather than a separate record (review -b's proposal; review -a proposed a separate art. 3 record).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-plant-protection-low-risk-decree-2024-06-06 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e7","e9"],"note":"Date by our count: Art. 8 of the Brussels Government decree of 6 June 2024 lets Arts. 2 and 3 start on the first day of the thirteenth month after publication, and it was published on 17 July 2024 (August 2024 is month one). For surfaces for plant production Art. 2 only applies from the seventy-third month after publication, August 2030 by the same count; the record says so."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cb2e1073-29db-4f17-a645-f226e914ad10","evidenceIds":["e1","e2","e3","e7"],"note":"Atomic successor holding art. 2 with its art. 3 exceptions and the art. 8 commencement."},{"type":"DEPENDS_ON","target":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","evidenceIds":["e2"],"note":"Products other than low-risk ones may be used only under the conditions of art. 9, §§ 1 and 4 of the ordinance."}]}
```

## lk-e89f4232-c7f8-4d2d-b328-593159a9bf43

- inputSha256: `c6aa8a914a26c4618dad4e3d7b435c54cae98b46734b074fb37c379fde91e470`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-76f59b1277de55795b53cbb9 (context), brussels-planning-code-cobat-2004/p-eea72aef133e190c47573fc7 (cited), brussels-planning-code-cobat-2004/p-5ff89f29eaa1adf0fb208f5f (cited), brussels-planning-code-cobat-2004/p-980a70c2e693e4187e9c76d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e89f4232-c7f8-4d2d-b328-593159a9bf43","kind":"exception","title":"Brussels CoBAT art. 246 § 3: for accidental discoveries of archaeological goods while a planning or subdivision permit is being carried out, a permit whose execution threatens to destroy the goods in whole or in part is suspended during the periods of § 1 and § 2 or for the duration of the procedure to list or protect the site, and lapses when the site is listed or protected; damage from the suspension or lapse must be compensated (art. 247)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-eea72aef133e190c47573fc7","quote":"In het geval van toevallige ontdekkingen van archeologische goederen, tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of verkavelingsvergunning, wordt de vergunning waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, opgeschort tijdens de onder de �� 1 en 2 bedoelde termijnen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervalt de vergunning."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5ff89f29eaa1adf0fb208f5f","quote":"bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5ff89f29eaa1adf0fb208f5f","quote":"De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-eea72aef133e190c47573fc7","quote":"(1)<ORD 2017-11-30/19, art. 203, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The holder of a planning or subdivision permit and those carrying out the permitted works, whose permit is suspended or lapses.","evidenceIds":["e1"]},"action":{"text":"The permit whose execution threatens to destroy the archaeological goods in whole or in part may not be carried out during the suspension, and lapses if the site is listed or protected. Damage resulting from the suspension or lapse must be compensated; the Government sets the compensation and grants it once the claimant proves the damage (art. 247).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"An accidental discovery of archaeological goods during the execution of a planning or subdivision permit, and execution of the permit threatens their total or partial destruction.","evidenceIds":["e1"]}],"timing":[{"text":"Suspended during the periods of § 1 (at most twenty-one working days, record lk-c20d0686-24cb-421b-9c76-8a520382fdf7) and § 2 (Government extension, record lk-f917b531-6442-4c6f-a007-c8a25908ba22), or for the duration of the listing or protection procedure; lapses when the site is listed or protected.","evidenceIds":["e1"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","Art. 247: damage resulting from the suspension or lapse of the permit under art. 246 § 3 must be compensated; the Government sets the compensation and grants it once the claimant proves the damage. The Government's compensation rules are not archived and stay unknown. The parallel suspension after an art. 245 § 3 extension is record lk-14f48186-3d96-4960-8e1f-f030e843d6c8.","The text does not say who decides or notifies that the execution threatens the goods; whether a formal notice is needed before the suspension takes effect stays unknown.","Whether the Brussels heritage provisions of title V have been moved into a separate heritage code after 27 October 2026 was not verified.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-665cc7d6-cf86-4002-9656-25239d64fd12, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the finder's report with this permit suspension and lapse; this successor states § 3 with the art. 247 compensation, quoted. Quotations re-read in p-eea72aef133e190c47573fc7 and p-5ff89f29eaa1adf0fb208f5f.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e4"],"note":"Start that Justel shows for Art. 246 § 1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. That change set the period of twenty-one working days, which the record states as the length of the suspension. Arts. 246 § 3 and 247 carry no marker and are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-665cc7d6-cf86-4002-9656-25239d64fd12","evidenceIds":["e1"],"note":"Atomic successor: art. 246 § 3 (suspension and lapse of the permit for accidental finds), with art. 247."}]}
```

## lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf

- inputSha256: `1b445bfa16bfc63275e23f05b2cde44c0987baaf44f729c8e37a592527e0e300`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-7847750ecea0de5632fed44c (context), brussels-planning-code-cobat-2004/p-c2065c1bcfce6a88fde53529 (cited), brussels-planning-code-cobat-2004/p-285c6a3bf0e9520ae1c7fbe7 (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (context), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf","kind":"reference","title":"Brussels CoBAT art. 301: besides judicial police officers, the officials responsible for road management and police and the technical officials of the municipalities and the Region designated by the Government may detect and record planning offences (art. 300); they have access to the building site and buildings for the necessary investigations, may request related information and question any person; operations amounting to a house search require indications of an offence and either the consent of the person present or authorisation by the police judge","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"De genoemde ambtenaren en beambten hebben toegang tot de bouwplaats en de gebouwen om alle nodige opsporingen en vaststellingen te verrichten."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Ze mogen alle inlichtingen opvragen die betrekking hebben op die opsporingen en vaststellingen [2 en iedere persoon ondervragen over alles wat nuttig is om te weten bij de uitvoering van hun opdracht en in verband met deze onderzoeken en vaststellingen.]2"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Wanneer deze verrichtingen de kenmerken van een huiszoeking dragen, mogen ze door de ambtenaren en beambten enkel worden uitgevoerd indien er aanwijzingen voor het bestaan van een misdrijf zijn en [1 de persoon die aanwezig is ter plaatse daarvoor toestemming heeft gegeven of]1 op voorwaarde dat de politierechter hen daartoe heeft gemachtigd."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"(2)<ORD 2014-04-03/22, art. 12, 016; Inwerkingtreding : 01-08-2014>"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>"}],"actor":{"text":"Judicial police officers, officials responsible for road management and police, and the technical officials of the municipalities and the Region designated by the Government.","evidenceIds":["e1"]},"action":{"text":"May detect offences under art. 300 and record them in an official report; have access to the building site and the buildings for all necessary investigations and findings; may request all related information and question any person about everything useful for their task. Obstructing the house-search right of art. 301 is an offence (art. 300, 17°).","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The powers serve the detection and recording of the offences defined in art. 300.","evidenceIds":["e1"]}],"exceptions":[{"text":"Operations with the character of a house search may be carried out only if there are indications of an offence and either the person present has consented or the police judge has authorised them.","evidenceIds":["e4"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","The access and information powers were amended by the ordinances of 14 May 2009 (in force 1 January 2010) and 3 April 2014 (in force 1 August 2014); the Government's power to set conditions for designating officials was added by ORD 2017-11-30/19, art. 220 (in force 1 September 2019). The Government decree designating the officials and setting those conditions is not archived; who is designated stays unknown.","Obstructing the house-search right of art. 301, resisting the measures or breaking the seals of art. 303 is an offence (art. 300, 17°). During the works the permit and file must be kept available at the site for the officials designated in art. 301 (art. 194/2, records lk-797f65bf-0ee7-4105-be1b-d325590496e8 and lk-f550e5ce-2796-4d99-9713-ff0d51bb645e). The on-site stop order of art. 302 is record lk-6690c8fa-1994-48f7-abd7-74be22a8134f.","This is an authority power, not a duty of the contractor; a construction company on a Brussels site should expect officials' access and questions, and may refuse a search with the character of a house search unless the police judge authorised it (no consent given).","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-56d56cdb-47cf-4da4-917f-e2dbd417569e, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the art. 301 investigation powers (filed there as a condition of the stop order) with the art. 302 stop-order regime; this successor states the art. 301 powers with the house-search limit and the art. 300, 17° offence. Quotations re-read in p-c2065c1bcfce6a88fde53529 and p-f48f3c2f1b6257a58dd0d3fe.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-08-01","evidenceIds":["e6","e7"],"note":"Start that Justel shows for Arts. 301 and 300, 17° of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 3 April 2014. The later change of 1 September 2019 in Art. 301 only adds a power of the Government that the record does not state. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-56d56cdb-47cf-4da4-917f-e2dbd417569e","evidenceIds":["e1"],"note":"Atomic successor: art. 301 (officials' detection, access, information and questioning powers, house-search limit)."}]}
```

## lk-eb9f0748-a16a-4770-a5da-7abc9463302d

- inputSha256: `abf9708681a98850e2a7a000756f5baeb3179de7a951f2994e0bdf7af2fca3c2`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-1f715a15cb8b4b740e296356 (context), brussels-planning-code-cobat-2004/p-60a3177a619d39426be90fbc (cited), brussels-planning-code-cobat-2004/p-f05172a0731e05a25c453ee5 (context), brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9df10246e83da3055dafc389 (context), brussels-planning-code-cobat-2004/p-8db9b7e39a8df7f54213b013 (cited), brussels-planning-code-cobat-2004/p-1e92b45d5211460577d7ace8 (context), brussels-planning-code-cobat-2004/p-adbb267dd7b62d90f8718212 (context), brussels-planning-code-cobat-2004/p-22e2b95e5932f462fb6a4163 (cited), brussels-planning-code-cobat-2004/p-cacbf01334557589ae6e0885 (context), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb9f0748-a16a-4770-a5da-7abc9463302d","kind":"obligation","title":"Brussels CoBAT art. 214 (with arts. 219 and 231): the owner of a property on the heritage safeguard list (bewaarlijst), of a protected property, or of a property under a listing procedure must keep it in good condition and comply with any special conservation conditions prescribed; failure to do so is an offence under art. 300, 5°","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-60a3177a619d39426be90fbc","quote":"De eigenaar van een goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed is verplicht om dit in goede staat te houden en om de bijzondere behoudsvoorwaarden, die eventueel werden voorgeschreven, na te leven."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"a) verzuimen om het goed in goede staat te houden, zoals is bepaald in de artikelen 214 en 231, of werken uitvoeren die in strijd zijn met artikel 232;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"b) de bijzondere behoudsvoorwaarden die zijn voorgeschreven krachtens artikel 214 niet naleven;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8db9b7e39a8df7f54213b013","quote":"De artikelen 214, 217 en 218 zijn van toepassing op de gevolgen van de bescherming."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-22e2b95e5932f462fb6a4163","quote":"Alle gevolgen van de inschrijving op de bewaarlijst zijn van toepassing op de tot het onroerende erfgoed behorende goederen die het voorwerp uitmaken van een procedure voor de inschrijving op de bewaarlijst, en dit voor de duur van deze procedure en vanaf de bekendmaking in het Belgisch Staatsblad van de beslissing van de Regering om deze procedure aan te vatten of vanaf de datum van kennisgeving van deze beslissing als dit vroeger gebeurde, tot het einde van deze procedure."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Owner of a property entered on the Brussels heritage safeguard list, of a protected property (art. 231), or of a property subject to a pending listing procedure (art. 219).","evidenceIds":["e1","e4","e5"]},"action":{"text":"Keep the property in good condition and comply with any special conservation conditions prescribed for it.","evidenceIds":["e1"]},"conditions":[{"text":"Failing to keep the property in good condition or to comply with special conservation conditions is an offence for a listed or protected property, and from the date set under art. 219 or 236 for a property subject to a listing or protection procedure (art. 300, 5°, a) and b)).","evidenceIds":["e2","e3"]},{"text":"Art. 231 applies art. 214 to protected property; art. 219 applies all effects of listing to a property under a listing procedure from the Gazette publication or earlier notification of the decision to start it until the procedure ends.","evidenceIds":["e4","e5"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","Art. 236 applies the effects of protection in the same way to a property under a pending protection procedure (passage p-3d6e5beb24a98195d5620428, read, not quoted).","Relevant to a contractor only through the client's instructions and special conservation conditions that become part of the works; the quoted duty rests on the owner.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e6"],"note":"Start that Justel shows for Art. 300, 5° of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. It is the latest start among the parts the record states (the offence). The duty of Art. 214 with Arts. 219 and 231 carries no marker and is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6

- inputSha256: `b67839803622d0d8b53a39a32ed1ccfc9180192a4fcfde3f0bbab9a7c77015e6`
- dependencyDigests: `{"lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb": "e29ea87f0cb898c6ac735bf405064e104a307e309e7af49120aba70be2b49d1d"}`
- passages: brussels-planning-code-cobat-2004/p-3fbb203e3288de2a105cc253 (context), brussels-planning-code-cobat-2004/p-76f59b1277de55795b53cbb9 (cited), brussels-planning-code-cobat-2004/p-eea72aef133e190c47573fc7 (context), brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6","kind":"obligation","title":"Brussels CoBAT art. 245 § 3, first to third paragraphs: where the surveys or excavations reveal archaeological goods of exceptional value and the Government declares an extension of the operations of public utility, notified to the permit holder by registered letter, the permit holder must within five days of receiving that notice inform the owner, the tenant or the user of the property and everyone who would have been charged with carrying out the permitted acts and works, by registered letter; failing to give this notice is an offence (art. 300, 12°)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder � 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"Van het besluit wordt kennisgegeven aan de houder van de vergunning bij een ter post aangetekende brief."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"Binnen vijf dagen na ontvangst van de kennisgeving brengt de houder van de vergunning de eigenaar, de huurder of de gebruiker van het onroerend goed evenals elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen en werken ervan op de hoogte bij een ter post aangetekende brief."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 � 1, vierde lid en � 2, tweede lid, 245 � 3, derde lid en 246, � 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"Holder of the urban planning or subdivision permit; recipients include the owner, tenant or user of the property and every contractor who would have carried out the permitted works.","evidenceIds":["e3"]},"action":{"text":"Inform the owner, tenant or user of the property and everyone who would have been charged with executing the permitted acts and works of the Government's extension decision, by registered letter. Failing to give this notice is an offence (art. 300, 12°).","evidenceIds":["e3","e5"]},"conditions":[{"text":"Triggered by a Government decision declaring of public utility the extension of the § 2 surveys or excavations, for a period it sets and may renew, after goods of exceptional value were found; the decision is notified to the permit holder by registered letter, and that notice mentions the holder's duty.","evidenceIds":["e1","e2","e4"]}],"timing":[{"text":"Within five days of receipt of the Government's notice.","evidenceIds":["e3"]}],"quantities":[{"text":"Five days.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Art. 245 carries no amendment note in the consolidation. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Omitting the art. 245 § 3, third paragraph, notice is an offence under art. 300, 12° (owner or permit holder); the penalties are set elsewhere in the Code and were not read for this record. Periods are counted under art. 12/1.","The suspension or lapse of the permit that follows the extension decision is in record lk-14f48186-3d96-4960-8e1f-f030e843d6c8; the § 2 permit condition is in record lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb.","LR5 improvement 2026-12-16: split from the compound record lk-2ad7c532-8559-4778-bba3-cda998627889, which two blind Opus initial reviews (run-lr5-opus-w20-d51c-a and -b) (package lp-d51c468f27996c4bd92aa56e) found bundled separate rules; this record states the art. 245 § 3 duty of the permit holder to notify the persons concerned within five days. Quotations re-checked against the archived text. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e6"],"note":"Art. 245 § 3 itself carries no amendment marker on the quoted text and is older; the date is the latest start among the parts the record states: the offence of Art. 300, 12° of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 14 May 2009 from 1 January 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ad7c532-8559-4778-bba3-cda998627889","evidenceIds":["e3"],"note":"Atomic successor: art. 245 § 3, third paragraph (permit holder's five-day notice duty)."},{"type":"DEPENDS_ON","target":"lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb","evidenceIds":["e1"],"note":"The Government's extension decision concerns the operations under art. 245 § 2 stated in that record."}]}
```

## lk-f5c7c273-5ec1-4b56-958a-cdbc909c0640

- inputSha256: `a836c3e4b480fff6efae36078a837e39497b21f5d9949a9084440c0ae259272e`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-71ff337cbfae32691607698a (context), brussels-planning-code-cobat-2004/p-1981bd5950ac40bdf5fd05dd (cited), brussels-planning-code-cobat-2004/p-055b33bd8ce6ffc0df4cf4c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5c7c273-5ec1-4b56-958a-cdbc909c0640","kind":"deadline","title":"Brussels Planning Code art. 176: an application to the delegated official is sent by registered letter or delivered against receipt; within 45 days the official sends an acknowledgement of a complete file or lists the missing documents, and if none of them is supplied within six months the application lapses; before acknowledging, the official checks whether a Natura 2000 appropriate assessment is needed","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1981bd5950ac40bdf5fd05dd","quote":"De vergunningsaanvraag alsmede een volledig dossier overeenkomstig artikel 124, worden bij aangetekende brief aan de gemachtigde ambtenaar toegezonden of ter attentie van de gemachtigde ambtenaar afgegeven bij zijn administratie. In het laatste geval wordt hiervoor onmiddellijk een afgiftebewijs afgeleverd."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1981bd5950ac40bdf5fd05dd","quote":"Binnen vijfenveertig dagen na ontvangst van de aanvraag zendt de gemachtigde ambtenaar aan de aanvrager bij ter post aangetekende brief een ontvangstbewijs, indien zijn dossier volledig is. Is dat niet het geval, dan stelt hij hem op dezelfde wijze in kennis dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1981bd5950ac40bdf5fd05dd","quote":"Indien de aanvrager binnen zes maanden na ontvangst van de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen indient, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn het derde lid en dit lid opnieuw van toepassing."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1981bd5950ac40bdf5fd05dd","quote":"Wanneer de aanvraag niet van rechtswege is onderworpen aan een milieueffectstudie zoals bedoeld in het Wetboek, gaat de gemachtigde ambtenaar vooraleer hij het ontvangstbewijs voor de vergunningsaanvraag aflevert, volgens de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, na of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt hij de aanvrager een passende beoordeling uit te voeren."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1981bd5950ac40bdf5fd05dd","quote":"(1)<ORD 2017-11-30/19, art. 152, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Applicant for an urban planning permit within the delegated official's competence.","evidenceIds":["e1"]},"action":{"text":"Files the application and complete dossier by registered letter or by delivery against an immediate receipt, and supplies any missing documents the official lists.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the application is not automatically subject to an impact study, the official checks, before sending the acknowledgement, whether the project may significantly affect a nature reserve, forest reserve or Natura 2000 site; if so, he asks the applicant to carry out an appropriate assessment.","evidenceIds":["e4"]}],"timing":[{"text":"Acknowledgement or incompleteness notice within 45 days of receipt, and again within 45 days of receiving the missing documents.","evidenceIds":["e2"]},{"text":"The application lapses if none of the missing documents is supplied within six months of the incompleteness notice; a partial supply restarts the rule.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Which applications fall to the delegated official rather than the municipality (art. 175 and following) was not read. The content of a complete file is set by government decree (art. 124, p-d310e94594877d41eccee18f).","A permit-tracking feature could record the filing date, the acknowledgement and the six-month limit after an incompleteness notice.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e5"],"note":"Start that Justel shows for Art. 176 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f817d258-3f2e-4c61-96de-3c9f27a84dec

- inputSha256: `5cc6ff244bbb0ce3a376aaa06e31398d1603f979615cbd1b3b94ca1d5e9e9233`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (cited), brussels-planning-code-cobat-2004/p-7847750ecea0de5632fed44c (context), brussels-planning-code-cobat-2004/p-3a66151a2f7f3267cbbe2e69 (context), brussels-planning-code-cobat-2004/p-72c24b5e69edc78e875a04c2 (cited), brussels-planning-code-cobat-2004/p-51e791495e4e128c2cc00d7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f817d258-3f2e-4c61-96de-3c9f27a84dec","kind":"prohibition","title":"Brussels CoBAT art. 300: carrying out acts and works that need a planning permit without that permit or after it has expired, continuing or keeping such works, infringing the binding provisions of plans, building regulations or permits, and failing to comply with art. 194/2 are offences","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"1� [5 de akten en werkzaamheden uitvoeren als bedoeld in de artikelen 98 en 103 zonder voorafgaandelijke vergunning [6 ...]6, of na het verstrijken van de vergunning [6 ...]6;]5"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"2� [6 uit hoofde van de overtreder]6 handelingen voortzetten [6 of]6 werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"3� [6 op welke wijze dan ook inbreuk te plegen op de verordenende voorschriften van de in titel II beoogde plannen, de stedenbouwkundige verordeningen of de geldende vergunningen, met uitzondering van het feit geen stedenbouwkundige lasten gerealiseerd te hebben die zijn opgelegd krachtens artikel 100 of 112;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"4� de bepalingen [2 van het artikel 194/2]2 niet in acht nemen."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-9be592589690f944d17368e4","quote":"Onverminderd de vordering bedoeld in artikel 310 leiden de misdrijven vermeld in artikel 300 hetzij tot strafrechtelijke vervolging overeenkomstig hoofdstuk II, hetzij tot een administratieve geldboete overeenkomstig hoofdstuk V van deze titel."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"uit hoofde van elke andere persoon dan de overtreder bedoeld in het 1�, willens en wetens handelingen voortzetten en werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-72c24b5e69edc78e875a04c2","quote":"Kan worden bestraft met een administratieve geldboete van 250 tot 100.000 euro in functie van het aantal en de ernst van de vastgestelde inbreuken, elke persoon die ��n van de in artikel 300 bedoelde misdrijven heeft gepleegd en die niet aan strafrechtelijke vervolging is onderworpen."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Anyone who carries out, continues or maintains the acts and works concerned, which can include the contractor executing them.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Must not carry out acts and works subject to a planning permit (arts. 98 and 103) without a prior permit or after its expiry, nor infringe plans, building regulations or permit conditions, nor disregard art. 194/2.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The acts and works are of the kind that require a planning permit under arts. 98 and 103.","evidenceIds":["e1"]},{"text":"The offences lead either to criminal prosecution or to an administrative fine, without prejudice to the restoration claim of art. 310.","evidenceIds":["e5"]},{"text":"A person other than the offender commits an offence only by knowingly continuing acts or maintaining works carried out without a permit or after its expiry or annulment (2°/1).","evidenceIds":["e6"]}],"exceptions":[{"text":"Failure to carry out urban charges imposed under art. 100 or 112 is excluded from offence 3°.","evidenceIds":["e3"]}],"quantities":[{"text":"Administrative fine of 250 to 100,000 euro, by the number and gravity of the offences, for a person who committed an art. 300 offence and is not prosecuted (art. 313/2).","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The offences lead either to criminal prosecution or to an administrative fine (art. 300/1); the criminal penalties in the following articles were not read. Art. 313/1 concerns estate agents and notaries, not these offences.","Art. 194/2 (posting the permit notice, keeping the permit on site, notifying the start of works at least eight days before) is in the archived text and is covered by proposition lk-797f65bf. The heritage and archaeology offences of art. 300, 5° and 9° to 12°, and 3°/1 (sale and lease advertising) and 13° (tax on derelict business sites), are not restated here; several are referred to in the propositions on arts. 214, 232, 245 and 246.","Whether a contractor, as opposed to the client, is the 'overtreder' in a given case is a question of criminal law the quoted text does not settle.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e8"],"note":"Start that Justel shows for Art. 300 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. The administrative fine of Arts. 300/1 and 313/2 dates from 1 August 2014. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f917b531-6442-4c6f-a007-c8a25908ba22

- inputSha256: `13a27450cb1414d6163f8896022393ab067382a0b8f26f1bf9dd801c33a3013e`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-76f59b1277de55795b53cbb9 (context), brussels-planning-code-cobat-2004/p-eea72aef133e190c47573fc7 (cited), brussels-planning-code-cobat-2004/p-5ff89f29eaa1adf0fb208f5f (context), brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f917b531-6442-4c6f-a007-c8a25908ba22","kind":"obligation","title":"Brussels CoBAT art. 246 § 2: where surveys or excavations reveal archaeological goods of exceptional value and the Government declares of public utility an extension of the preservation period, the decision is notified by registered letter to the owner of the site and, for a find during the execution of a planning or subdivision permit, to the permit holder; within five days of receiving it the owner informs the tenant or user of the property by registered letter and the permit holder informs everyone who would have been charged with carrying out the permitted acts; failing to give these notices is an offence (art. 300, 12°)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-eea72aef133e190c47573fc7","quote":"Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief en, in het geval van een ontdekking tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of een verkavelingsvergunning doet de houder van de vergunning dit bij elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-eea72aef133e190c47573fc7","quote":"Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-eea72aef133e190c47573fc7","quote":"Van het besluit wordt kennisgegeven, bij een ter post aangetekende brief, aan de eigenaar van de vindplaats en, in het geval van een ontdekking tijdens de tenuitvoerlegging van de stedenbouwkundige vergunning of de verkavelingsvergunning, aan de houder van die vergunning."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-eea72aef133e190c47573fc7","quote":"De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 � 1, vierde lid en � 2, tweede lid, 245 � 3, derde lid en 246, � 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The owner of the archaeological site and, for a find during the execution of a planning or subdivision permit, the permit holder.","evidenceIds":["e1","e3"]},"action":{"text":"Within five days of receiving the Government's extension decision, the owner informs the tenant or user of the property by registered letter, and the permit holder informs everyone who would have been charged with carrying out the acts covered by the permit. Failing to give these notices is an offence for the owner or the permit holder (art. 300, 12°).","evidenceIds":["e1","e5"]},"conditions":[{"text":"The Government has declared of public utility an extension of the § 1 period, for additional surveys or excavations or to start a listing or protection procedure, because goods of exceptional value were revealed.","evidenceIds":["e2"]},{"text":"The decision has been notified by registered letter to the owner and, where applicable, to the permit holder; the notice to the permit holder mentions the obligation.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Within five days of receiving the notification of the extension decision.","evidenceIds":["e1"]}],"quantities":[{"text":"Five days.","evidenceIds":["e1"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","Failing to give these notices is an offence for the owner or the permit holder (art. 300, 12°, which also covers the parallel notices of arts. 244 and 245 § 3); the penalties are not restated here. The parallel duty after an extension under art. 245 § 3 is record lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6. A contractor named in the permit-holder's notice receives information only; the text puts no duty on the contractor.","Damage from excavations and surveys declared of public utility under art. 246 § 2 must be compensated (art. 247); the Government's compensation rules are not archived.","Whether the Brussels heritage provisions of title V have been moved into a separate heritage code after 27 October 2026 was not verified.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-665cc7d6-cf86-4002-9656-25239d64fd12, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the finder's report with the § 2 extension notices (filed there as a condition, with only the permit holder's half); this successor states both five-day notices, the owner's to the tenant or user and the permit holder's to those charged with the works, and the art. 300, 12° offence. Quotations re-read in p-eea72aef133e190c47573fc7 and p-3d1af81072f7a12b6fe5693c.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e6"],"note":"Art. 246 § 2 itself carries no amendment marker on the quoted text and is older; the date is the latest start among the parts the record states: the offence of Art. 300, 12° of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 14 May 2009 from 1 January 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-665cc7d6-cf86-4002-9656-25239d64fd12","evidenceIds":["e1"],"note":"Atomic successor: art. 246 § 2 (extension decision and the owner's and permit holder's five-day notices), with art. 300, 12°."}]}
```

## lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef

- inputSha256: `fcf3017b06aba63a666c131af7cc66b2aa3298b03495e1f1ee519a2953b6ddf1`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-5a66bcf47dd4333ca4a8ed9a (context), brussels-planning-code-cobat-2004/p-0ed1a49e3decca9d56fbcbde (cited), brussels-planning-code-cobat-2004/p-ec5b73f56a8c63e5f248beaa (context), brussels-planning-code-cobat-2004/p-d4763ce615c6465e17ca8d00 (context), brussels-planning-code-cobat-2004/p-3cb84e9f8b71a217e1d0c1ce (cited), brussels-planning-code-cobat-2004/p-bdea5eb878234b0df0848f05 (context), brussels-planning-code-cobat-2004/p-9aa956908c445c16920b561c (context), brussels-planning-code-cobat-2004/p-d688681cfc99332380acb0b8 (cited), brussels-planning-code-cobat-2004/p-a0d10f6271ea8b277d6d65cc (context), brussels-planning-code-cobat-2004/p-924759a41fc0c37660bf7eab (context), brussels-planning-code-cobat-2004/p-2d53381212edcff5113b3b4d (cited), brussels-planning-code-cobat-2004/p-db949777b8ed824b76538354 (context), brussels-planning-code-cobat-2004/p-1eb7a260d242e6b55bb152d8 (context), brussels-planning-code-cobat-2004/p-854df7ed0e3b3575aea4aa98 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef","kind":"deadline","title":"Brussels Planning Code arts. 126/1, 177/1 and 188/4: before the decision the applicant may amend its permit application (not during the special publicity measures), by first announcing it by registered letter, which suspends the decision period until the authority acknowledges the complete amended file (or fails to act within thirty days); the amendments must be filed within six months or the application lapses; from 20 August 2026 art. 177/1 does not apply to renewable-energy applications under chapter IIIter (art. 197/21, third paragraph)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"Voorafgaand aan de beslissing van het college van burgemeester en schepenen kan de aanvrager zijn vergunningsaanvraag wijzigen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 125, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"De aanvrager verwittigt het college van burgemeester en schepenen bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 156 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"Binnen een termijn van zes maanden vanaf de kennisgeving aan het college van burgemeester en schepenen, worden de wijzigingen ingediend door de aanvrager.\nNa deze termijn, vervalt de vergunningsaanvraag."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3cb84e9f8b71a217e1d0c1ce","quote":"Voorafgaand aan de beslissing van de gemachtigde ambtenaar, kan de aanvrager zijn vergunningsaanvraag wijzigen."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3cb84e9f8b71a217e1d0c1ce","quote":"Binnen een termijn van zes maanden te rekenen vanaf de kennisgeving aan de gemachtigde ambtenaar, worden de wijzigingen ingediend door de aanvrager.\nNa deze termijn vervalt de vergunningsaanvraag."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d688681cfc99332380acb0b8","quote":"Voorafgaand aan de beslissing van de Regering, kan de aanvrager zijn vergunningsaanvraag wijzigen."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan bezwaren die het oorspronkelijke project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project, bedoeld in artikel 126, � 11, uit de aanvraag willen schrappen, dan beslist het college van burgemeester en schepenen over de gewijzigde aanvraag, zonder deze opnieuw te onderwerpen aan de reeds uitgevoerde onderzoekshandelingen."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de voorwaarden bedoeld in � 5, wordt de gewijzigde aanvraag opnieuw onderworpen aan de onderzoekshandelingen die het college van burgemeester en schepenen bepaalt."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3cb84e9f8b71a217e1d0c1ce","quote":"De aanvrager verwittigt de gemachtigde ambtenaar bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief."},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d688681cfc99332380acb0b8","quote":"De aanvrager verwittigt de Regering per aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 188/3 bedoelde termijn wordt geschorst vanaf de datum van verzending van de aangetekende brief."},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d688681cfc99332380acb0b8","quote":"Binnen een termijn van zes maanden na de kennisgeving aan de Regering, worden de wijzigingen aangebracht door de aanvrager.\nNa deze termijn vervalt de vergunningsaanvraag."},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d688681cfc99332380acb0b8","quote":"Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking in toepassing van artikel 188/2, mag de aanvraag niet worden gewijzigd tussen de datum van instelling van het beroep en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9."},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d688681cfc99332380acb0b8","quote":"controleert de Regering of het dossier volledig is en of de gewijzigde aanvraag met het oog op de in � 5 bedoelde voorwaarden opnieuw moet worden onderworpen aan onderzoekshandelingen"},{"id":"e15","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2d53381212edcff5113b3b4d","quote":"De artikelen 177/1, 178, � 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag."},{"id":"e16","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:"},{"id":"e17","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2d53381212edcff5113b3b4d","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e18","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"Bij ontstentenis van afgifte van het ontvangstbewijs, of van de kennisgeving dat het dossier niet volledig is binnen de termijn bedoeld in het eerste lid, wordt de in � 2 bedoelde opschorting opgeheven en begint de termijn waarin het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 van dit Wetboek, opnieuw te lopen vanaf de dag volgend op de vervaldag van de in dit lid genoemde termijn."},{"id":"e19","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"De in � 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het in � 4 bedoelde ontvangstbewijs van het volledige dossier, en de termijn waarbinnen het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 begint opnieuw te lopen."},{"id":"e20","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-0ed1a49e3decca9d56fbcbde","quote":"In dat geval vervalt de in � 2 bedoelde opschorting en begint, in afwijking op artikel 156 van dit Wetboek, de termijn waarin het college van burgemeester en schepenen zijn beslissing moet bekendmaken pas te lopen vanaf de verzending van het ontvangstbewijs bedoeld in � 4, eerste lid.]1"},{"id":"e21","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3cb84e9f8b71a217e1d0c1ce","quote":"Indien er geen ontvangstbewijs of geen kennisgeving van het onvolledige karakter van het dossier wordt afgeleverd binnen de in het eerste lid bedoelde termijnen, wordt de in � 2 bedoelde schorsing opgeheven en begint de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing ter kennis moet brengen overeenkomstig artikel 178, opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde termijn."},{"id":"e22","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3cb84e9f8b71a217e1d0c1ce","quote":"De in � 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier bedoeld in � 4, en de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing moet betekenen overeenkomstig artikel 178, gaat opnieuw in."},{"id":"e23","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3cb84e9f8b71a217e1d0c1ce","quote":"In dat geval vervalt de in � 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in � 4, eerste lid.]1"},{"id":"e24","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d688681cfc99332380acb0b8","quote":"Bij ontstentenis van afgifte van het ontvangstbewijs of van kennisgeving van de onvolledigheid van het dossier binnen de in het eerste lid bedoelde termijnen, wordt de in � 2 bedoelde opschorting opgeheven en begint de termijn waarbinnen de Regering haar beslissing ter kennis moet brengen overeenkomstig artikel 188/3 opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde vervaltermijn."},{"id":"e25","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d688681cfc99332380acb0b8","quote":"De in � 2 bedoelde schorsing wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in � 4, en de termijn waarbinnen de Regering haar beslissing moet meedelen overeenkomstig artikel 188/3, begint opnieuw te lopen.]1"}],"actor":{"text":"Applicant for an urban planning permit (before the municipality, the delegated official or the Government on appeal).","evidenceIds":["e1","e5","e7"]},"action":{"text":"May amend the application before the decision, after notifying the authority by registered letter of its intention; the decision period is suspended from the sending of that letter.","evidenceIds":["e1","e3","e5","e10","e7","e11"]},"conditions":[{"text":"When the application is subject to special publicity measures: no amendment between receipt of the acknowledgement of a complete file (before the Government: the date the appeal was lodged) and the end of those measures.","evidenceIds":["e2","e13"]},{"text":"Minor amendments that do not affect the object of the project and answer objections, or that remove derogations, are decided without repeating the inquiry steps. Before the college (art. 126/1 § 6) and the delegated official (art. 177/1 § 6, read, not quoted) other amendments go through new inquiry steps; art. 188/4 has no such paragraph for the Government, but its § 4 has the Government check, within thirty days of receiving the amendment, whether the amended application must again go through inquiry steps in view of the § 5 conditions.","evidenceIds":["e8","e9","e14"]}],"exceptions":[{"text":"From 20 August 2026, art. 177/1 (amendment before the delegated official) does not apply while an application under chapter IIIter is being handled, i.e. applications concerning exclusively solar installations of 100 kW or less, exclusively non-geothermal heat pumps under 50 MW, a combination of both, or exclusively geothermal heat pumps (art. 197/19 § 1, 1° to 4°) (record lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858). Art. 197/21 does not mention art. 188/4; whether an amendment on appeal before the Government is possible for such applications was not established.","evidenceIds":["e15","e16","e17"]}],"timing":[{"text":"The amendments must be filed within six months of the notification to the authority; after that the application lapses.","evidenceIds":["e4","e6","e12"]},{"text":"End of the suspension: if the amendments are minor (§ 5), the suspension is lifted on the date the acknowledgement of the complete file is sent and the decision period resumes; otherwise (§ 6, municipality and delegated official) the suspension lapses and the decision period only starts from that acknowledgement. If neither an acknowledgement nor a notice of incompleteness is sent within thirty days of receiving the amended application (or the missing documents), the suspension is lifted and the decision period runs again from the day after that period expires. Art. 188/4 § 5 states the same lifting for the Government; it has no § 6.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The authority then checks completeness within 30 days; if documents are missing and none are supplied within six months, the application lapses (art. 126/1 § 4, art. 177/1 § 4, art. 188/4 § 4, read). Art. 191 (separate proposition) covers amendments asked by the authority.","Art. 197/10bis § 1 (inserted with effect from 13 May 2021) reduces the two thirty-day periods of art. 177/1 § 4, first paragraph, to twenty days for chapter IIIbis applications; under art. 197/1 that chapter covers school-capacity and social-housing applications filed between 13 May 2021 and 30 June 2025, so it matters only for applications still pending from that period.","The three articles (college, delegated official, Government on appeal) are kept in one record because they lay down the same amendment mechanism with stated per-article differences (publicity window, suspended period, § 6 only for the college and delegated official, the 2026 exclusion of art. 177/1 alone); each is independently amendable and must be re-checked separately.","LR5 improvement 2026-12-16: both blind Opus initial reviews (run-lr5-opus-w21-97ea-a and -b, package lp-97ea8894074056870669813f) found the record missed the art. 197/21, third paragraph, exclusion of art. 177/1 for chapter IIIter applications since 20 August 2026; added it as an exception with the art. 197/19 § 1 scope, added the end of the suspension (§§ 4-6 of each article) to the timing and the art. 197/10bis § 1 chapter IIIbis variant to the limitations. Quotations re-checked against the archived text.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e17"],"note":"Latest start among the parts the record states: the exception of Art. 197/21, third paragraph, of the Brussels Planning Code (CoBAT/BWRO), inserted by the Government decree of 9 July 2026. The main rules of Arts. 126/1, 177/1 and 188/4 applied without that exception from 1 September 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d6a8ce5cd4f5cb02199ae9e (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 57. De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :
- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;
- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;
- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;
- desgevallend, de aanvullende informatie zoals bedoeld in de uitvoeringsvergunning of in de bijzondere uitvoeringsvoorwaarden.
De informatie wordt ten laatste meegedeeld :
- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;
- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;
- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;
- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen.
Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan. Die bepaling heeft geen betrekking op de mogelijkheden voorzien in het derde streepje van het eerste lid.
De Regering bepaalt de vorm en de nadere voorschriften voor deze informatieplicht.
Afdeling 2. - Bankwaarborg
Bankwaarborg
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-30d06b2470ce2a867278862b (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 58. § 1. De institutionele verzoekers zoals bedoeld in artikel 2, 8°, d) en j) stellen een meerjarenwaarborg ten gunste van alle wegbestuurders en geldend voor alle bouwplaatsen die ze uitvoeren op het hele grondgebied van het Brussels Hoofdstedelijk Gewest, tijdens een welbepaalde periode.
De bankwaarborg wordt uitgegeven door een kredietinstelling die erkend is ofwel bij de Autoriteit voor Financiële Diensten en Markten (FSMA) ofwel bij een overheid van een lidstaat van de Europese Unie die gemachtigd is om de kredietinstellingen te controleren.
De Regering stelt, met inachtneming van het evenredigheidsbeginsel, het bedrag van de bankwaarborg vast per vierkante meter terrein van de bouwplaats. Ze stelt ook de vorm en de regels vast voor het stellen, de vrijgave en de opname van de bankwaarborg alsook de wijze van bewijs van het stellen ervan en de aanpassing ervan.
§ 2. De bankwaarborg heeft tot doel de invordering te waarborgen van de bedragen die verschuldigd zijn met toepassing van de artikelen 10, 68, 82 en 86. De bedragen die op hun vervaldag niet zijn betaald, worden door de bestuurder van rechtswege verrekend met de bankwaarborg, zonder enige andere formaliteit dan de betrokken verzoeker daarvan op de hoogte te brengen volgens de door de Regering vastgestelde nadere bepalingen.
§ 3. De Regering mag de lijst opmaken van de bouwplaatsen die vrijgesteld zijn van de verplichting om een bankwaarborg te stellen als gevolg van hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
HOOFDSTUK 2. - Tijdens de werken
Afdeling 1. - Actieve informatie
Informatie aan de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-22678cf9c041b49c760bdd54 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 59. De verzoeker of zijn afgevaardigde meldt in reële tijd, met behulp van het door de Regering ter beschikking ge-stelde elektronisch communicatiemiddel, het begin en het einde van elke fase van de bouwplaats, i.e. van elke werkperiode die gepaard gaat met ernstige verstoringen van de leefbaarheid van de openbare weg of een wijziging van deze verstoringen. De Regering bepaalt wat er dient te worden verstaan onder " ernstige verstoring van de leefbaarheid van de openbare weg " en onder " wijziging van deze verstoringen ".
Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-021edcfc3de4b0053de8b77e (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 60. Wanneer de ter beschikking gestelde informatiemiddelen dynamische informatieborden omvatten, moeten die borden in spoedgevallen van op afstand kunnen worden gecontroleerd door de gewestelijke overheid die bevoegd is voor Mobiliteit.
Afdeling 2. - Passieve informatie
Voorlegging van documenten op de bouwplaats
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48c52cb02a0ad50d49ef815a (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 3. De bestuurders delen aan de Commissie de identiteit en de coördinaten mee van de personen belast met hun vertegenwoordiging in het kader van de huidige ordonnantie.
De bestuurders mogen hiervoor geen medewerkers of ambtenaren aanwijzen die voor een gewestelijke of gemeentelijke verzoeker werken.
Berekening van de termijnen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-bf1e836742e6b8e9d9425bc1 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure.
TITEL 3. - De Coördinatiecommissie van de bouwplaatsen
Opdrachten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c2d00bf3583fe2d48b68c72c (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 5. § 1. Er wordt een Coördinatiecommissie van de bouwplaatsen in het leven geroepen, hierna genoemd de Commissie, die als opdracht heeft :
1° om het register van de institutionele verzoekers bij te houden en ter beschikking te stellen van deze personen en van de bestuurders ;
2° om een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen beoogd in artikel 32 ;
3° om toe te zien op de invoering, de werking, de update van het informaticasysteem en op de communicatie over het gebruik van deze tool ;
4° om de in Boek V bedoelde verzoening te organiseren via het Verzoeningscomité ;
5° om, op eigen initiatief of op verzoek hetzij van de Regering, hetzij van een gemeente van het Brussels Hoofdstedelijk Gewest :
- een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen die niet voorzien zijn in artikel 32 ;
- opmerkingen te formuleren en suggesties of algemene voorstellen te doen met betrekking tot iedere vraag over de bouwplaatsen ;
6° om hypercoördinatiezones voor te stellen en de supervisie over de hypercoördinatieprocedure te verzekeren overeenkomstig Boek II, Titel 2 ;
7° om de aanvragen voor het opheffen van het verbod bedoeld in artikel 67, § 1, te behandelen ;
8° om een jaarverslag over de activiteiten op te stellen ;
9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;
10° de strategische kruispunten te bepalen waar de aanwezigheid van politie gewenst is om de verkeersvlotheid te waarborgen in geval van een bouwplaats die hinder veroorzaakt, en die informatie door te spelen aan de politiezones in kwestie.
§ 2. De vergaderingen van de Commissie zijn openbaar, behalve als deze bij wijze van uitzondering en op gemotiveerde wijze beslist om met gesloten deuren te werken. Het tijdschema en de agenda van de Commissie worden bekendgemaakt op de website van de Commissie.
De Regering kan de vertrouwelijkheidsregels die de Commissie in de uitoefening van haar opdrachten moet naleven, bepalen.
Samenstelling
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-03695294-0af8-44da-a206-8aded5456f58, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-387791d4-0916-4e66-b7c5-c75667dfe765, lk-96cad648-d312-42fc-9c10-cb34fcfe4935, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-03695294-0af8-44da-a206-8aded5456f58, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-387791d4-0916-4e66-b7c5-c75667dfe765, lk-96cad648-d312-42fc-9c10-cb34fcfe4935, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-03695294-0af8-44da-a206-8aded5456f58, lk-08a129cf-0cff-45e5-93d0-c71f101547c9, lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94, lk-387791d4-0916-4e66-b7c5-c75667dfe765, lk-96cad648-d312-42fc-9c10-cb34fcfe4935, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-road-works-implementing-decree-2019-04-04 p-8e30988cd35e99dc0de78b63 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 26. Information des autorités - responsable du chantier
§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier.
Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier.
§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté.
```

### brussels-road-works-implementing-decree-2019-04-04 p-164e0e36f17cf03645e38fc8 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 27. Information des usagers et des riverains - Panneaux d'affichage
L'impétrant met en place, dans le délai prévu à l'article 57, alinéa 2, de l'ordonnance, les panneaux d'affichage imposés dans le cadre du chantier conformément à l'annexe 5 du présent arrêté.
```

### brussels-road-works-implementing-decree-2019-04-04 p-2c9be9591df91abc1fd930a2 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 28. Information des usagers et des riverains - Toutes-boîtes et réunion d'information
Pour les chantiers soumis à autorisation d'exécution de chantier, l'administrateur peut, dans l'autorisation, imposer à l'impétrant :
1. d'informer les riverains par le biais de toutes-boîtes à distribuer dans une zone que l'administrateur définit.
Outre les informations listées à l'annexe 5, le toutes-boîtes informe les riverains sur les mesures prises en application des articles 22, 1° à 4°, 32, 34, 35, 36 et 39, § 3.
2° de participer à une réunion d'information des usagers et des riverains, organisée par l'administrateur, en vue de présenter son chantier sur une voirie régionale et les implications de celui-ci en termes de viabilité de la voirie.
Section 2. - Garantie bancaire
```

### brussels-road-works-implementing-decree-2019-04-04 p-c79dbb1d0ed4d455bfba8596 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 29. Montant de la garantie bancaire
Le montant de la garantie s'élève à la somme forfaitaire de 50.000 euros.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-1b432c3a4ea21e667f5db502 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 21. Op eigen initiatief of op voorstel van een van de betrokken verzoekers of van een van de betrokken bestuurders, stelt de Commissie aan de Regering voor om de hypercoördinatiezone op te heffen wanneer ze meent dat de hypergecoördineerde bouwplaatsen een vorderingsstaat bereikt hebben waarbij er niet langer gevreesd moet worden voor grote verstoringen van de leefbaarheid van de openbare weg.
De Regering beslist binnen vijftien werkdagen na het voorstel van de Commissie om de hypercoördinatiezone op te heffen. Zodra deze termijn is afgelopen, wordt de hypercoördinatiezone beschouwd als overeenkomstig dit voorstel te zijn opgeheven.
Het in het tweede lid bedoelde besluit of, indien de in dezelfde paragraaf beoogde termijn werd overschreden, wordt een bericht dat vaststelt dat de hypercoördinatiezone overeenkomstig het voorstel van de Commissie geacht wordt te zijn opgeheven gepubliceerd in het Belgisch Staatsblad.
TITEL 3. - De programmatie van de bouwplaatsen
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d5c034c47412483c9ad0af1 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 22. § 1. Onder voorbehoud van de in artikel 15, § 3, tweede lid, en in § 2 van het huidig artikel vermelde hypotheses, stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen.
§ 2. De programmatieverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers betreffende activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen.
De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
Programmatieperiodes
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cef10f737ad79ff95ee7ab64 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 23. Minstens eenmaal per semester en ten laatste op 30 april en 31 oktober van elk jaar, voeren de institutionele verzoekers in het informaticasysteem de bijgewerkte programmatie van hun bouwplaatsen voor het komende jaar in.
De Regering bepaalt de inhoud van dit programmatiedocument.
TITEL 4. - De coördinatie van de bouwplaatsen
HOOFDSTUK 1. - Algemeen
Principe van de coördinatie
```

### brussels-road-works-implementing-decree-2019-04-04 p-cefe9d6c4cc1271f2fb9b163 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 9. Redevance
§ 1er. Le montant de la redevance visée à l'article 10 de l'ordonnance est fixé par le Ministre en charge de la Mobilité et couvre les coûts annuels suivants :
1° Les frais liés à l'hébergement et à l'infrastructure d'Osiris ainsi qu'au service de management qui en découle;
2° Les frais liés à la maintenance, aux modifications mineures ou demandées par le Conseil des Gestionnaires de Réseaux de Bruxelles et aux développements liés à ces modifications;
3° Les frais liés à l'accompagnement fonctionnel dans le cadre de la gestion d'Osiris.
§ 2. La redevance est établie et calculée de la manière suivante :
1° Un montant correspondant à 30 % du décompte réel est payé chaque année par les impétrants institutionnels et est destiné à couvrir la mise à leur disposition du système informatique et le droit d'usage de celle-ci, indépendamment du nombre de chantiers qu'ils effectuent;
2° Un montant correspondant à 70 % du décompte réel est payé chaque année par les impétrants institutionnels au prorata de leur utilisation active du système informatique. Ce montant est réparti entre eux en fonction du nombre de participations à une coordination.
§ 3. Dans la mesure où le décompte réel ne peut être établi par la Région qu'à la fin d'une année d'utilisation, la redevance est payée, pour chaque année d'utilisation, en deux tranches selon les modalités suivantes :
1° Lors de la première année d'utilisation, il est fait application d'un montant de redevance correspondant aux coûts estimés;
La première tranche correspond à 30 % de ce montant et est divisée par le nombre d'impétrants institutionnels, de sorte que chacun en paie une part égale; cette tranche est payée en début d'année d'utilisation;
La deuxième tranche correspond à 70 % de ce montant et est payée par les impétrants institutionnels au prorata de leur utilisation effective d'Osiris;
2° Lors de la deuxième année d'utilisation, le montant estimé de la redevance est établi sur la base du décompte réel de la première année d'utilisation ;
La première tranche versée en début d'année d'utilisation correspond à 30 % de ce montant et est divisée par le nombre d'impétrants institutionnels; un mécanisme correcteur lui est appliqué, de sorte que le montant effectivement payé lors de la première année d'utilisation corresponde au coût du service rendu pour chaque impétrant institutionnel;
La part de la première tranche due par chaque impétrant institutionnel est réduite ou augmentée de manière à faire correspondre les tranches payées lors de la première année d'utilisation, d'une part, au décompte réel établi en fin de première année pour la première tranche et, d'autre part, au décompte réel établi en fin de première année ainsi qu'au prorata de l'utilisation active d'Osiris pour l'autre tranche; si le montant perçu par la Région pour l'un des impétrants institutionnels excède le montant réellement dû par celui-ci pour la première année d'utilisation et si ce montant excède celui de la première tranche, le montant perçu en trop est défalqué des tranches suivantes jusqu'à extinction;
La tranche suivante correspond à 70 % de ce montant estimé et sont payées par les impétrants institutionnels au prorata de leur utilisation effective d'Osiris; cette tranche est payée à la fin de l'année;
3° Pour chaque année d'utilisation ultérieure, le montant estimé de la redevance est établi sur la base du décompte réel de l'année précédente; les deux tranches sont calculées conformément au 2°, alinéas 2 à 4, le même mécanisme correcteur étant appliqué chaque année à la première tranche.
§ 4. Les impétrants institutionnels payent la redevance, sur le compte bancaire qui leur est indiqué, dans les 30 jours de la réception de la lettre recommandée par laquelle la Région les y invite.
LIVRE II. - OBLIGATIONS PREALABLES A L'EXECUTION D'UN CHANTIER
TITRE 1er. - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-baf1bb067ede9ae91a286b66 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 10. Dispense d'autorisation de chantier
§ 1er. Sont dispensés d'autorisation de chantier les chantiers qui répondent à toutes les conditions suivantes :
1° Présenter une emprise de 300 m2 maximum et entièrement située en dehors de la chaussée et de la piste cyclable;
2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;
3° Si la circulation des usagers actifs doit être ponctuellement interrompue, prévoir au moins deux signaleurs en charge de signaler et de faire respecter ces interruptions;
4° Ne pas affecter les arrêts des lignes de transports en commun;
5° Durer au maximum :
a. pour les travaux hors sol : 60 jours ouvrables;
b. pour les travaux en sous-sol : 30 jours ouvrables;
6° Maintenir :
a. les accès existants aux propriétés riveraines;
b. le fonctionnement des dispositifs de régulation de la circulation;
7° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier à la condition que, dans l'intervalle, la viabilité de la zone concernée soit provisoirement rétablie;
8° Présenter une emprise dans laquelle, au plus tard dix jours ouvrables avant le démarrage prévu pour le chantier visé au présent paragraphe, il n'y a pas déjà un autre chantier qui, pour la même période d'exécution, fait l'objet d'une coordination en cours, d'une demande d'autorisation ou d'une déclaration introduite, ou d'une autorisation délivrée;
9° Ne pas avoir déjà bénéficié de la dispense d'autorisation.
§ 2. Sont dispensées d'autorisation de chantier les interventions ponctuelles suivantes, à condition d'être effectuées en dehors des heures de pointe, de maintenir le nombre de bandes de circulation et de ne pas interrompre la circulation :
Les chantiers suivants effectués par la Direction Régie des Routes de Bruxelles Mobilité et par les services équivalents des communes et de la STIB :
a) Sécurisation de l'espace public durant maximum 1 jour ouvrable;
b) Réparation durant maximum 1 jour ouvrable et couvrant une zone de travail de maximum 1 m2;
c) Viabilisation hivernale de la voirie;
```

### brussels-road-works-implementing-decree-2019-04-04 p-85751883cfbf07f6cb100a2b (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Le placement d'éléments de comptage lorsqu'ils nécessitent au maximum 10 minutes d'intervention.
TITRE 2. - L'HYPER-COORDINATION
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-road-works-implementing-decree-2019-04-04 p-502b4d1bfe0bcab228caae5f (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 13. Contenu du programme d'hyper-coordination
Outre celles listées dans l'ordonnance, le programme d'hyper-coordination contient les informations suivantes :
1° Pour l'ensemble des chantiers à prendre en compte dans le cadre de la réalisation du programme d'hyper-coordination :
a) La nature des interventions, les limites de l'emprise et de la zone de travail envisagées;
b) Les périodes de démarrage et de clôture envisagées;
2° La représentation spatiale des voiries ou parties de voiries, même situées hors de la zone d'hyper-coordination, dont la viabilité et la sécurité routière seront affectées par tout ou partie des chantiers pris en compte dans le programme d'hyper-coordination;
3° Les mesures d'accompagnement et de communication envisagées pour chaque type d'usager de la voirie ( usagers actifs, véhicules de moins et de plus de 3,5 tonnes, véhicules de transport en commun, services d'urgence, véhicules de ramassage des déchets, convois exceptionnels, ...);
4° Les mesures d'accompagnement et de communication envisagées pour les commerçants installés dans ou en bordure de la zone d'hyper-coordination.
TITRE 3. - LA PROGRAMMATION DES CHANTIERS
```

### brussels-road-works-implementing-decree-2019-04-04 p-693bace06edd06251c7763d4 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 14. Dispense de programmation
Sont dispensés de programmation les chantiers suivants :
1° Les chantiers qui ne sont pas soumis à l'obligation de coordination;
2° Les chantiers :
a) dont l'emprise se situe entre deux carrefours et n'excède pas :
- 300 m2 pour les voiries de classe A0
- 2.500m2 pour les autres classes de voiries ;
b) qui sont exécutés en 30 jours ouvrables maximum;
3° Les chantiers mobiles.
```

### brussels-road-works-implementing-decree-2019-04-04 p-0ade4ca35bbc08626fb060eb (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 15. Contenu du document de programmation
Le contenu du document de programmation est identique à celui du document de planification.
TITRE 4. - LA COORDINATION DES CHANTIERS
CHAPITRE 1er. . - Généralités
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7ceadf071ccfbc2f51c2c874 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 24. Onder voorbehoud van de in artikel 45 bedoelde hypothese, coördineren de institutionele verzoekers hun bouwplaatsen vooraleer de aanvraag voor de uitvoeringsvergunning in te dienen.
De Regering stelt de lijst op van de bouwplaatsen die, wegens van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats, geen coördinatie behoeven.
HOOFDSTUK 2. - De coördinatieprocedure
Afdeling 1. - De oproep tot coördinatie
Indiening van de oproep tot coördinatie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-092a223325fb2a6a01e322b2 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 25. § 1. Wanneer hij een bouwplaats wenst uit te voeren, dient de institutionele verzoeker, hierna genoemd de appellerende verzoeker, in het informaticasysteem een oproep tot coördinatie in voor de andere institutionele verzoekers, hierna geappelleerde verzoekers genoemd.
De oproep tot coördinatie betreft het deel van de openbare weg dat zich in en rond de bouwplaats bevindt, de coördinatiezone genaamd, en dat wordt afgebakend :
- door uitlijningen aan weerszijden van de openbare weg ;
- door de eerste kruispunten voor en na de bouwplaats, inclusief de eerste vijftien meter van elke verkeersweg van deze kruispunten.
De geappelleerde verzoekers die onder, op of boven de coördinatiezone een bouwplaats wensen uit te voeren, brengen de appellerende verzoeker daar binnen vijftien dagen volgend op de indiening van de oproep tot coördinatie van op de hoogte. Zo niet, worden ze geacht ontkennend op deze oproep te hebben geantwoord.
§ 2. Wanneer de bouwplaats geprogrammeerd werd en de appellerende verzoeker de oproep tot coördinatie bin-nen een termijn korter dan zestig werkdagen sinds de overdracht van de programmatie verzendt, kan iedere verzoeker-geappelleerde zich binnen de termijn van vijftien werkdagen bedoeld in § 1 tegen deze oproep verzetten.
Bij verzet, kan de appellerende verzoeker geen nieuwe oproep tot coördinatie verzenden vooraleer een termijn van zestig werkdagen, die begint te lopen bij de overdracht van de programmatie, is verstreken.
§ 3. De Regering bepaalt de inhoud van de oproep tot coördinatie.
Afdeling 2. - De opmaak van het coördinatierapport
Vereenvoudigd dossier
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-61304d5982032b95b02c3d93 (context by lk-03695294-0af8-44da-a206-8aded5456f58)

```text
Art. 79. De beslissing van de Regering of van de door haar afgevaardigde persoon wordt meegedeeld aan de partijen binnen zestig werkdagen volgend op de indiening van het beroep. Worden de partijen gehoord, dan wordt de termijn verlengd met vijftien werkdagen.
Bij gebrek aan mededeling van de beslissing binnen deze termijn, wordt de oorspronkelijke beslissing, ook stilzwijgend, beschouwd als bevestigd.
Indien de Regering of de door haar afgevaardigde persoon de uitvoeringsvergunning afgeeft, bevat deze beslissing, in voorkomend geval, de in artikel 42 bedoelde vermeldingen.
BOEK VII. - DE SANCTIES
Opsporing en vaststelling van overtredingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (cited by lk-03695294-0af8-44da-a206-8aded5456f58)

```text
Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
§ 2. De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :
1° op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2° de politiediensten oproepen om hen bij te staan ;
3° zich laten vergezellen door experten ;
4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
§ 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :
1° een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2° een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn.
§ 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in § 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in § 3, 2°.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (context by lk-03695294-0af8-44da-a206-8aded5456f58)

```text
Art. 81. § 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1° eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;
2° de institutionele verzoeker die een gecoördineerde bouwplaats start op een plaats waar een verbod op gecoördineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, § 1.
§ 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3° op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;
5° zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1.
§ 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1° een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2° een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3° afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4° de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5° zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
§ 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
§ 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
§ 6. In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5d96417915507301664f0db (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 30. Formalités liées à la garantie bancaire
§ 1er. L'impétrant institutionnel qui est soumis par l'ordonnance à l'obligation de constituer une garantie bancaire se conforme à cette obligation dans les 30 jours ouvrables de sa première inscription dans le système informatique ou, en cas de renouvellement ou de remplacement de la garantie précédemment constituée, au plus tard 10 jours ouvrables avant l'échéance de la garantie en cours.
L'impétrant transmet à la Commission une copie de l'acte de constitution de la garantie, qui contient, au moins les mentions suivantes :
1° Le montant de la garantie;
2° La durée de la garantie, qui ne peut être inférieure à cinq ans à compter de la date de signature de l'acte de constitution de la garantie;
3° L'engagement de l'établissement de crédit de payer à l'administrateur, à sa première demande, le montant figurant dans la lettre recommandée par laquelle ce dernier fait appel à la garantie;
4° L'engagement de l'établissement de crédit de provisionner la garantie au montant initial visé au point 1° en cas de payement effectué en application du point 3° ;
5° La soumission de la garantie au droit belge et l'exclusivité de la compétence, en cas de litige, des tribunaux de Bruxelles;
6° L'incessibilité de la garantie et du bénéfice de celle-ci.
§ 2. Lorsqu'il fait appel à la garantie bancaire, l'administrateur en informe concomitamment l'impétrant par le biais du système informatique.
CHAPITRE 2. - Pendant le chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-faaab1d497bc4b98d2de8b43 (cited by lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 31. Information des autorités en temps réel - Notion de perturbation significative de la viabilité
Constitue une perturbation significative de la viabilité de la voirie au sens de l'ordonnance toute intervention liée à un chantier qui a pour effet de dévier le cheminement ou d'empêcher le passage d'une catégorie d'usagers de la voirie (camions, véhicules de transports en commun, cyclistes, piétons ...).
Constitue une modification de cette perturbation toute intervention qui a pour effet d'apporter un changement quelconque à la perturbation.
```

### brussels-road-works-implementing-decree-2019-04-04 p-459a9889b046fbed8348ba5f (context by lk-08a129cf-0cff-45e5-93d0-c71f101547c9)

```text
Art. 32. Information des usagers et des riverains - Emplacement déplacé - Panneaux
Si l'autorisation d'exécution de chantier ou les conditions particulières d'exécution impose(nt) le déplacement provisoire d'un emplacement de stationnement réservé aux taxis, aux livraisons, à la police, aux véhicules diplomatiques ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR, l'impétrant renseigne l'existence du nouvel emplacement au moyen d'un panneau d'information placé à hauteur de l'emplacement provisoirement inutilisable.
Section 2. - Information passive
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-84502703e220f1c11792389c (context by lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 89. Zonder afbreuk te doen aan de toepassing van de bepalingen van deze ordonnantie, mogen gebruik maken van de openbare weg :
1° de Belgische Staat, voor de uitvoering, door middel van een samenwerkingsakkoord, van bepaalde initiatieven om de internationale rol en de hoofdstedelijke functie van Brussel te bevorderen, met betrekking tot de openbare weg ;
2° het Vlaams Gewest, voor het beheer, door middel van een samenwerkingsakkoord, van de wegen die de grenzen van een Gewest overschrijden ;
3° het Brussels Hoofdstedelijk Gewest, voor de aanleg van fietspaden en -routes op gemeentelijke wegen ;
4° de operatoren bedoeld in de artikelen 17, § 1 en 18, §§ 1 en 2, met de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid, voor de behoeften bedoeld in deze bepalingen ;
5° de BMWB voor de zuivering van het afvalwater van de stad ;
6° de naamloze vennootschap naar openbaar recht Infrabel, voor het beheer van de spoorweginfrastructuur, met betrekking tot de openbare weg ;
7° de Haven van Brussel, voor de exploitatie van haventerreinen, met betrekking tot de openbare weg ;
8° Leefmilieu Brussel-BIM, voor het beheer van groene ruimtes, natuurgebieden en semi-natuurgebieden, met betrekking tot de openbare weg ;
9° de politiezones, voor het beheer van hun zonale infrastructuur ;
10° het Gewestelijk Agentschap voor Netheid, voor de inzameling van het afval via ondergrondse containers.
De Regering kan de lijst van rechtspersonen bedoeld in het eerste lid vervolledigen, voor zover het gaat over rechtspersonen die een openbare dienst verlenen die te vergelijken is met die welke vermeld zijn in het eerste lid.
Oorspronkelijke plaatsbeschrijving
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-45fcebaf6f33a19e6c2f32e6 (cited by lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 90. Alvorens het bericht van opstarting van de bouwplaats of de verklaring van uitvoering van de bouwplaats in te dienen, voert de verzoeker in het computersysteem foto's in die het mogelijk maken om alle schade vast te stellen en te situeren die eventueel gevolgen zou kunnen hebben voor het terrein van de bouwplaats en onmiddellijke omgeving ervan. Indien deze gegevens ontbreken, worden het terrein en de onmiddellijke omgeving verondersteld in goede staat te verkeren wanneer de bouwplaats wordt opgestart.
Opheffingsbepalingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4775cd43928b02bd6784b2f4 (context by lk-0f15d332-a4b9-4cac-93f6-5e8a15938f94)

```text
Art. 91. Zijn opgeheven :
1° de ordonnantie van 3 juli 2008 betreffende de bouwplaatsen op de openbare weg ;
2° de wet van 3 december 2005 betreffende de uitkering van een inkomenscompensatievergoeding aan zelfstandigen die het slachtoffer zijn van hinder ten gevolge van werken op het openbaar domein.
Wijzigingsbepalingen
```

### brussels-public-road-works-ordinance-2018 p-96d3175ceddcc2a727518b63 (context by lk-387791d4-0916-4e66-b7c5-c75667dfe765, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 82. � 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, � 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt " sanctionerend ambtenaar " genoemd.
� 2. De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding.
De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem.
De betaling van de boete be�indigt het optreden van de administratie.
� 3. De administratieve beslissing die de administratieve boete oplegt, kan niet meer worden genomen vijf jaar na het feit van de overtreding.
De uitnodiging aan de overtreder om de in � 2, eerste lid bedoelde verdedigingsmiddelen voor te stellen binnen de in dat eerste lid bedoelde termijn, onderbreekt het verloop van de verjaring. Deze daad doet een nieuwe termijn ingaan van gelijke duur.
� 4. De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen v��r de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op.
Inning
```

### brussels-public-road-works-ordinance-2018 p-a0a770dad99dbe6ea0b1fd62 (cited by lk-387791d4-0916-4e66-b7c5-c75667dfe765)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018 p-7ae44d83f23de9e416a052e8 (context by lk-387791d4-0916-4e66-b7c5-c75667dfe765)

```text
Art. 84. � 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financi�le balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
� 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
� 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
� 4. Artikel 9 is niet van toepassing op huidig boek.
� 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018 p-8be26a7d9c7834dd4f82524e (context by lk-96cad648-d312-42fc-9c10-cb34fcfe4935)

```text
Art. 80. � 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
� 2. De ambtenaren en personeelsleden bedoeld in � 1 kunnen, in de uitoefening van hun opdracht :
1� op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2� de politiediensten oproepen om hen bij te staan ;
3� zich laten vergezellen door experten ;
4� overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopie�n nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
� 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in � 1 :
1� een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te be�indigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2� een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1� bedoelde termijn.
� 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in � 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in � 3, 1�, alsook de processen-verbaal bedoeld in � 3, 2�.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018 p-3aca0917a507635db2869203 (cited by lk-96cad648-d312-42fc-9c10-cb34fcfe4935, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 81. � 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1� eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, � 2, en 68, negeert ;
2� de institutionele verzoeker die een geco�rdineerde bouwplaats start op een plaats waar een verbod op geco�rdineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, � 1.
� 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1� een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2� een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3� op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, � 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4� op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, � 1 ;
5� zich niet houdt aan de voorschriften als bedoeld in artikel 65, � 1.
� 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1� een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2� een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3� afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4� de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5� zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
� 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
� 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
� 6. In geval van een combinatie van meerdere in �� 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-public-road-works-ordinance-2018 p-a1eff7e515c121605ce7e85b (cited by lk-96cad648-d312-42fc-9c10-cb34fcfe4935, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
� 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de �� 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de �� 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in �� 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in �� 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
� 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
� 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-public-road-code-2024 p-45d0567dfd7e6e1b8bf8fed3 (context by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb)

```text
Art. 4. § 1. De weggebruikers moeten onmiddellijk gevolg geven aan de bevelen van de bevoegde personen.
§ 2. Als bevelen worden onder andere beschouwd:
1° de arm recht opgestoken. Dit betekent dat alle weggebruikers moeten stoppen. Wie zich reeds op het kruispunt bevindt, moet het zo snel mogelijk vrijmaken;
2° de arm of de armen horizontaal uitgestrekt. Dit betekent dat de weggebruikers die naderen uit een richting die de arm of armen dwarsen, moeten stoppen;
3° het heen en weer zwaaien met een rood licht. Dit betekent dat de weggebruikers naar wie het licht gericht is, moeten stoppen.
§ 3. De bevelen gericht tot de in beweging zijnde weggebruikers mogen enkel gegeven worden door personen die de kentekens van hun functie dragen.
Die kentekens moeten zowel `s nachts als overdag te herkennen zijn.
§ 4. Elke bestuurder van een stilstaand of geparkeerd voertuig moet dit verplaatsen zodra hij daartoe door een bevoegd persoon aangemaand wordt.
Weigert de bestuurder of is hij afwezig, dan mag de bevoegde persoon ambtshalve voor de verplaatsing van het voertuig zorgen. De verplaatsing gebeurt op kosten van de bestuurder en de burgerlijk aansprakelijke personen, behalve wanneer de bestuurder afwezig is en het voertuig reglementair is geparkeerd.
Zonder het optreden van een bevoegd persoon kan dit recht in dezelfde omstandigheden, niet door een weggebruiker uitgeoefend worden.
§ 5. Elke weggebruiker die meer dan 15 jaar oud is moet zijn identiteitskaart of het als zodanig geldend bewijs overhandigen op elk door een bevoegd persoon geformuleerd verzoek naar aanleiding van een overtreding op dit besluit.
De in dit besluit bepaalde vrijstellingen, toelatingen en doorgangskaarten moeten worden overhandigd op elk door een bevoegd persoon geformuleerd verzoek.
Afdeling 5. - Aanwijzingen van signaalgevers
```

### brussels-public-road-code-2024 p-fcdb5c755f3298d55eb53cbc (cited by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb)

```text
Art. 5. § 1. De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers.
§ 2. De signaalgevers mogen aanwijzingen geven aan de weggebruikers om de veiligheid te verzekeren:
1° van het personeel van de werken op de openbare weg door de werfopzichters;
2° van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.
§ 3. Met het oog op het verzekeren van een vlotte doorstroming en veilig verkeer mogen de signaalgevers de volgende aanwijzingen geven:
1° het verkeer stilleggen;
2° het verkeer omleiden via een andere reisweg.
§ 4. De signaalgevers moeten:
1° een retro-reflecterende veiligheidsvest dragen met de vermelding "signaalgever" of "signaleur" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is of met het in artikel 4, § 2, 3° van de Federale Code van de openbare weg bedoelde rood licht;
2° voor de werfopzichter, minstens 18 jaar oud zijn.
§ 5. Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven.
HOOFDSTUK 2. - Algemene regels voor het gebruik van de openbare weg
Afdeling 1. - Algemene gedragsregels voor de weggebruikers
```

### brussels-public-road-code-2024 p-498e0d7e8a7350900093648d (context by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb)

```text
Art. 6. De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen.
Afdeling 2. - Snelheidsbeperkingen
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (cited by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb, lk-c4570b5f-d52e-41d8-abd6-324f2f349df8)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb, lk-c4570b5f-d52e-41d8-abd6-324f2f349df8)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb, lk-c4570b5f-d52e-41d8-abd6-324f2f349df8)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### brussels-road-works-implementing-decree-2019-04-04 p-858044432f0a2192f1583ca4 (context by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 43. Fonctionnement et organisation du comité de conciliation
§ 1er. Dans les 7 jours ouvrables de l'introduction de la demande en conciliation dans le système informatique, le Président de la Commission désigne les trois assesseurs visés à l'article 73, § 1er, de l'ordonnance.
En cas d'absence du Président, celui-ci peut être remplacé par tout membre de la Commission nommé sur présentation du Ministre ayant les Travaux Publics dans ses attributions.
§ 2. Le comité de conciliation par le biais du système informatique, donne accès au constat d'accord à toutes les personnes concernées, dans les 20 jours ouvrables suivant la date de la réunion de conciliation, lorsque le constat emporte :
1° Reconnaissance de la fin de la défaillance de l'impétrant;
2° Délivrance ou modification de l'autorisation d'exécution de chantier ou des conditions particulières d'exécution.
§ 3. Le Secrétariat permanent charge le procès-verbal de la réunion dans le système informatique au plus tard 5 jours ouvrables après la date de la réunion.
LIVRE V. - LES SANCTIONS
```

### brussels-road-works-implementing-decree-2019-04-04 p-5a2a07d7d8478d7442d84e68 (cited by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 44. Amendes administratives
Le montant des amendes prévues à l'article 81 de l'ordonnance est indexé suivant la formule suivante :
" [montant de l'amende x IPC indice du mois de l'imposition de l'amende] / IPC indice du mois de publication du présent arrêté au Moniteur belge] ".
LIVRE VI. - DISPOSITIONS FINALES, MODIFICATIVES ET TRANSITOIRES
```

### brussels-road-works-implementing-decree-2019-04-04 p-20593c0c10ea16f25e8dde37 (context by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 45. Droits de dossier
Le secrétariat établit à la fin de chaque trimestre les totaux des droits de dossier dus par chaque impétrant et les transmet aux administrateurs qui sont chargés de les percevoir sans délai.
```

### brussels-public-road-code-2024 p-e2dc7a2077e5e43de5862971 (context by lk-c4570b5f-d52e-41d8-abd6-324f2f349df8)

```text
Art. 24. Artikel 3 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt aangevuld met een punt 15°, luidend als volgt :
"de havenkapiteins en adjunct-havenkapiteins en de haveninspecteurs, als bedoeld in de wet van 5 mei 1936 tot vaststelling van het statuut der havenkapiteins, evenals de leidend ambtenaar, de adjunct-leidend ambtenaar of de ambtenaar van niveau A die daartoe is aangesteld door de raad van bestuur van de publiekrechtelijke Gewestelijke Vennootschap van de Haven van Brussel als bedoeld in de ordonnantie van de Brusselse Hoofdstedelijke Regering van 3 december 1992 betreffende de exploitatie en de ontwikkeling van het kanaal, de haven, de voorhaven, en de aanhorigheden ervan in het Brusselse Hoofdstedelijk Gewest, en dit in het exclusieve kader van de controles die worden verricht op de openbare weg van het havendomein, als afgebakend door de bijlagen 2 en 3 bedoeld in artikel 1, tweede lid, van het besluit van de Brusselse Hoofdstedelijke Executieve van 27 mei 1993 houdende bepaling van het bestek waaraan de Haven van Brussel is onderworpen."
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-9f0486a9efbb3b6f222c0044 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 3. § 1. In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie.
§ 2. In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan zonder andere voorwaarden dan die welke desgevallend worden vastgesteld in de federale mededeling die volgt op de goedkeuring van de stof overeenkomstig artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad.
§ 3. In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan om bepaalde andere gewasbeschermingsmiddelen dan deze bedoeld in de artikelen 2 en 3, § 1, te gebruiken, om als laatste redmiddel te strijden tegen de schadelijke organismen die hij bepaalt, wanneer een dergelijke maatregel nodig is wegens een uitzonderlijke noodsituatie op het vlak van gewasbescherming die niet met andere redelijke middelen kan worden bestreden. De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-54c6428dcc29edf62d96a294 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 4. Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico, toegestaan overeenkomstig artikel 2, § 2, of artikel 3, §§ 1 en 3, zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing.
HOOFDSTUK II. - Toevoeging van gebruiksvoorwaarden in artikel 9, § 4, van de ordonnantie
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-f8472ad5ad8e3b9464339b53 (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7)

```text
Art. 5. De gebruiksvoorwaarden zoals vastgesteld in artikel 9, § 4, van de ordonnantie worden aangevuld met onderstaande voorwaarden:
- de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9, § 1, van de ordonnantie en de naam van het product, ten minste 2 werkdagen vóór de geplande datum van gebruik.
De Minister kan het formaat en de communicatiekanalen voor deze kennisgeving bepalen.
HOOFDSTUK III. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-6872354fed11a95f092e08ef (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-3b9b9a2d18feb320c241ce6e (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° "ordonnantie": de ordonnantie van 20 juni 2013 betreffende een pesticidegebruik dat verenigbaar is met de duurzame ontwikkeling van het Brussels Hoofdstedelijk Gewest;
2° "gewasbeschermingsmiddelen met een laag risico": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
3° "basisstof": om het even welke basisstof zoals bedoeld in artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
4° " gewasbeschermingsmiddel dat in de biologische landbouw mag worden gebruikt": om het even welk gewasbeschermingsmiddel dat uitsluitend werkzame stoffen bevat die mogen worden gebruikt in de biologische landbouw, overeenkomstig bijlage I van uitvoeringsverordening (EU) 2021/1165 van de Commissie van 15 juli 2021 betreffende de toelating van bepaalde producten en stoffen voor gebruik in de biologische productie en de opstelling van de lijsten van die producten en stoffen;
5° "plantaardige productie": de beroepsactiviteit betreffende het inzaaien, het aanplanten, het onderhoud of de oogst van planten of plantaardige producten voor ofwel commerciële doeleinden, ofwel zelfproductie wanneer het gaat om openbare diensten, met inbegrip van landbouw, tuinbouw, de productie van voeder-, sier- of energiegewassen, of elk ander type van marktgewassen, met inbegrip van de gewassen die verwant zijn met de teelt van landbouwhuisdieren;
6° "oppervlak voor plantaardige productie": een doorlopend stuk grond, in volle grond of bovengronds, bestemd voor plantaardige productie, met uitsluiting van agro-ecologische infrastructuren die eraan grenzen zoals hagen, poelen, bloemenstroken of met gras bezaaide perceelsranden;
7° "exploitatie": het geheel, al dan niet doorlopend, van de oppervlakken voor plantaardige productie en de eraan grenzende agro-ecologische infrastructuren, die onder de verantwoordelijkheid staan van een producent en waarvan de zetel geografisch gezien identificeerbaar is door een adres;
8° "producent": de natuurlijke persoon, de groep van natuurlijke personen of de rechtspersoon die de juridische en economische verantwoordelijkheid draagt voor de exploitatie, ongeacht of die persoon zelf al dan niet de werkzaamheden van plantaardige productie verricht, en die een professionele gebruiker is of kan zijn;
9° "publiekelijk toegankelijke ruimte": eender welke ruimte die toegankelijk is voor personen, volledig of gedeeltelijk, met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek, ofwel omdat de personen worden geacht gewoonlijk toegang te hebben tot de bewuste plaats, met name in het kader van vrijetijdsbesteding of werk, ofwel omdat ze er worden toegelaten of er toegang toe hebben zonder daartoe individueel te zijn uitgenodigd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a5c55e3ec9739a6bf12c034b (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 2. § 1. Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest.
§ 2. In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9, §§ 1 en 4, van de ordonnantie.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-15d13d934b36a9bb3671938e (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 7. In artikel 8, tweede lid, van hetzelfde besluit worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden ", dan is de hantering" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
HOOFDSTUK 4. - Slotbepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-180df51dda5bcc5f252becfe (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 8. De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-628544ef645a1ebcce64f842 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de drieënzeventigste maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-ffefc435d93281376bda9034 (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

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
Dossiernummer : 2024060607
Naar boven
Naar boven
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a92553b65c94b748fa7e75e3 (cited by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Titel
2024006081
6 JUNI 2024. - Besluit van de Brusselse Hoofdstedelijke Regering tot reglementering van het gebruik van gewasbeschermingsmiddelen, behalve die met een laag risico, tot toevoeging van gebruiksvoorwaarden aan de afwijkingen bedoeld in artikel 9 van de ordonnantie van 20 juni 2013 en tot wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 17 juli 2024
Nummer: 2024006081
bladzijde: 85717
Dossiernummer: 2024-06-06/07
Inwerkingtreding : 27 juli 2024
Deze tekst wijzigt de volgende tekst:
2015031494
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-7c5cb27cd05c03ebf250cdbd (context by lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7, lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-planning-code-cobat-2004 p-8d0ba2fd86af8d37ad8771e0 (context by lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82)

```text
Art. 98.� 1. Niemand mag zonder voorafgaande schriftelijke en uitdrukkelijke [6 stedenbouwkundige]6 vergunning [6 die is afgeleverd overeenkomstig de bepalingen van onderhavig Wetboek]6 :
1� bouwen, een grond gebruiken voor het plaatsen van ��n of meer vaste inrichtingen, reclame-inrichtingen en uithangborden inbegrepen;
onder bouwen en plaatsen van vaste inrichtingen wordt verstaan het oprichten van een gebouw of een kunstwerk of het plaatsen van een inrichting, zelfs uit niet duurzame materialen, die in de grond is ingebouwd, op de grond of op een bestaand bouwwerk is bevestigd of op de grond steun vindt ten behoeve van de stabiliteit en bestemd is om ter plaatse te blijven staan, al kan zij ook uit elkaar genomen of verplaatst worden;
2� verbouwen van een bestaand bouwwerk met uitzondering van instandhoudings- en onderhoudswerken; onder verbouwen wordt verstaan de wijziging - binnen of buiten - van een gebouw, kunstwerk of een inrichting, door onder meer toevoeging of afschaffing van een plaats, een dak, [1 wijziging van het uitzicht van het bouwwerk]1 of het gebruik van andere materialen, zelfs als deze werken de omvang van het bestaande gebouw niet wijzigen;
[6 2� /1 " aanleg of het profiel van een weg wijzigen;]6
3� een bouwwerk afbreken;
4� herbouwen;
5� [6 wijzigen, zelfs als deze wijziging geen werken vereist, voor het geheel of een deel van een bebouwd of onbebouwd goed, van :
a) de bestemming ervan, d.w.z. de functie waarvoor het goed moet worden gebruikt volgens de bouwvergunning of de stedenbouwkundige vergunning die erop betrekking heeft. Bij ontstentenis van een vergunning of inlichtingen dienaangaande in de vergunning, is de bestemming die welke aan het goed werd gegeven door de plannen waaraan titel II van het Wetboek verordenende waarde toekent;
b) het gebruik ervan, in de gevallen waarvan de Regering de lijst heeft opgesteld teneinde de verenigbaarheid van het geplande gebruik met de omgeving te controleren. Het gebruik betreft, binnen de bestemming bedoeld in het vorige punt, de welbepaalde activiteit die wordt uitgevoerd in of op het goed. Bij ontstentenis van inlichtingen dienaangaande in de vergunning, wordt het eerste gebruik beschouwd als een wijziging van het gebruik.]6
6� het reli�f van de bodem aanzienlijk wijzigen;
7� ontbossen;
8� [6 hoogstammige bomen vellen, verplaatsen of ze onderwerpen aan elke ingreep die de overleving van de bomen in het gedrang kan brengen. De Regering bepaalt wat in de zin van deze bepaling moet worden verstaan onder " hoogstammige boom ";]6
[6 8� /1 het silhouet wijzigen van een boom die is ingeschreven op de bewaarlijst bedoeld in artikel 207;]6
9� ontginnen of de vegetatie wijzigen van elk gebied waarvan de bescherming noodzakelijk wordt geacht door de Regering;
10� een grond gewoonlijk gebruiken voor :
a) het opslaan van ��n of meer gebruikte voertuigen, van schroot, van materialen of afval;
b) het parkeren van voertuigen, wagens of aanhangwagens voor reclamedoeleinden inbegrepen;
c) het plaatsen van ��n of meer verplaatsbare inrichtingen die voor bewoning kunnen worden gebruikt, zoals woonwagens, kampeerwagens, afgedankte voertuigen, tenten. Er is evenwel geen vergunning vereist voor het kamperen met verplaatsbare inrichtingen op een kampeerterrein in de zin van de wetgeving op het kamperen;
11� handelingen en werken ondernemen of laten ondernemen voor de restauratie, de uitvoering van opgravingen of wijziging van het uitzicht van delen of van het geheel van een goed dat is beschermd of ingeschreven op de bewaarlijst, of waarvoor de inschrijvings- of beschermingsprocedure geopend is of over te gaan tot het verplaatsen van een dergelijk goed.
```

### brussels-planning-code-cobat-2004 p-4eb6a2c67b298a1830db9b7a (cited by lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82)

```text
[1 12� het aantal woningen in een bestaand bouwwerk wijzigen.]1
[5 13� [6 ...]6]5
De Regering stelt de nadere regels voor de toepassing van deze paragraaf vast.
� 2. De Regering kan de lijst vaststellen van de werken en handelingen waarvoor, wegens hun geringe omvang [6 of ontbrekende relevantie van dit vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning vereist is. De lijst is evenwel niet van toepassing op de handelingen en werken aan een goed dat is beschermd of ingeschreven op de bewaarlijst of waarvoor de inschrijvings- of beschermingsprocedure geopend is.
[6 ...]6
[1 � 2/1. De Regering kan, voor goederen die op de bewaarlijst ingeschreven of beschermd zijn of waarvoor de inschrijving of de bescherming in onderzoek is, na het inwinnen van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, een afzonderlijke lijst vaststellen van de handelingen en werken waarvoor, gelet op het gering stedenbouwkundig en/of patrimoniaal belang [6 of ontbrekende relevantie van deze vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning is vereist.
� 2/2. [2 ...]2]1
� 3. De bepalingen van dit Wetboek zijn van toepassing op de niet in � 1 opgesomde handelingen en werken, wanneer een stedenbouwkundige verordening voor de uitvoering ervan een vergunning voorschrijft.
Dergelijke verordening kan evenwel geen betrekking hebben op handelingen en werken die voorkomen [1 op de lijsten bedoeld in � 2 en � 2/1. of in het [3 in een beheersplan voor erfgoed bedoeld in hoofdstuk VIbis van titel V]3]1. (214)
----------
(1)<ORD 2009-05-14/09, art. 30, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2013-03-15/02, art. 4, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2013-03-15/02, art. 5, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2013-07-26/05, art. 37, 015; Inwerkingtreding : 13-09-2013>
(5)<ORD 2014-05-08/48, art. 5, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-9a127ffc2c3f8cccb4f37750 (context by lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82)

```text
Art. 99.[3 ...]3
----------
(3)<ORD 2017-11-30/19, art. 79, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling II.]1 - Stedenbouwkundige lasten.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-fd581e8555f3c269ff52a6dc (context by lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d)

```text
Art. 9. De minister die bevoegd is voor Leefmilieu is belast met de uitvoering van dit besluit.
```

### brussels-planning-code-cobat-2004 p-76f59b1277de55795b53cbb9 (cited by lk-e89f4232-c7f8-4d2d-b328-593159a9bf43, lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 245. � 1. De afgifte van een stedenbouwkundige vergunning of van een verkavelingsvergunning kan worden onderworpen aan bijzondere voorwaarden die verbonden zijn aan de bescherming van het archeologisch erfgoed.
� 2. Zij kan eveneens afhankelijk worden gemaakt van de voorwaarde om, voorafgaand aan of gelijktijdig met de tenuitvoerlegging van de vergunning, het Gewest of de gemeente de mogelijkheid te geven opgravingen of peilingen uit te voeren.
De vergunning bepaalt de voorwaarden waarin deze handelingen mogen worden uitgevoerd, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen, zonder 21 dagen te overschrijden en, in voorkomend geval, de planning van de volgorde waarin de toegelaten opgravingen of peilingen en de handelingen en werken uitgevoerd moeten worden.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de houder van de vergunning. Het Gewest of de gemeente geven kennis, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
De aan de toegelaten handelingen en werken voorgeschreven voorafgaande peilingen en opgravingen kunnen ondernomen worden van zodra de vergunning afgegeven is.
� 3. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder � 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven aan de houder van de vergunning bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de houder van de vergunning de eigenaar, de huurder of de gebruiker van het onroerend goed evenals elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen en werken ervan op de hoogte bij een ter post aangetekende brief. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
De stedenbouwkundige vergunningen of verkavelingsvergunningen waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, worden opgeschort tijdens de aanvullende peilingen of opgravingen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervallen zij.
� 4. Het Gewest en de gemeente hebben, van bij de indiening van de vergunningsaanvraag, toegang tot de vindplaats waar de handelingen en werken ondernomen moeten worden. Zij kunnen op eigen initiatief prospecties uitvoeren, tijdens het onderzoek van de aanvraag om vergunning, om de onder de �� 1 en 2 bedoelde voorwaarden te bepalen. (540)
Afdeling IV. - De archeologische vondsten.
```

### brussels-planning-code-cobat-2004 p-eea72aef133e190c47573fc7 (cited by lk-e89f4232-c7f8-4d2d-b328-593159a9bf43, lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 246.� 1. Elke ontdekking van archeologische goederen moet binnen de drie dagen door de vinder aan de eigenaar van de archeologische vindplaats en aan het Gewest worden medegedeeld en, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning of van een verkavelingsvergunning, aan de houder van deze vergunning.
De archeologische goederen en hun vindplaats worden in hun toestand behouden, gevrijwaard van schade en vernielingen en toegankelijk gemaakt om het Gewest in staat te stellen de ontdekkingen te onderzoeken en over te gaan tot peilingen of opgravingen op de vindplaats gedurende een termijn die niet meer mag bedragen dan [1 ��nentwintig werkdagen]1 vanaf de verklaring.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de eigenaar of van de houder van de vergunning. Het Gewest geeft kennis, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
� 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder � 1 bedoelde termijn verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven, bij een ter post aangetekende brief, aan de eigenaar van de vindplaats en, in het geval van een ontdekking tijdens de tenuitvoerlegging van de stedenbouwkundige vergunning of de verkavelingsvergunning, aan de houder van die vergunning.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief en, in het geval van een ontdekking tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of een verkavelingsvergunning doet de houder van de vergunning dit bij elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
� 3. In het geval van toevallige ontdekkingen van archeologische goederen, tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of verkavelingsvergunning, wordt de vergunning waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, opgeschort tijdens de onder de �� 1 en 2 bedoelde termijnen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervalt de vergunning.
� 4. De archeologische vindplaats moet hersteld worden in de staat waarin zij zich bevond v��r het uitvoeren van de peilingen of opgravingen, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (542)
----------
(1)<ORD 2017-11-30/19, art. 203, 025; Inwerkingtreding : 01-09-2019>
Afdeling V. - De vergoedingen.
```

### brussels-planning-code-cobat-2004 p-5ff89f29eaa1adf0fb208f5f (cited by lk-e89f4232-c7f8-4d2d-b328-593159a9bf43, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 247. Schade voortvloeiend uit bij toepassing van de artikelen 244, 245, � 3, en 246, � 2, van openbaar nut verklaarde archeologische opgravingen en peilingen of uit het opschorten en het vervallen van de in de artikelen 245, � 3, en 246, � 3, bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed.
De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft. (544)
Afdeling VI. - Het toezicht op de roerende archeologische goederen.
```

### brussels-planning-code-cobat-2004 p-980a70c2e693e4187e9c76d3 (context by lk-e89f4232-c7f8-4d2d-b328-593159a9bf43)

```text
Art. 248. De ontdekte of naar aanleiding van peilingen of opgravingen blootgelegde archeologische goederen worden aan het toezicht van het Gewest toevertrouwd tot aan hun definitieve devolutie. (546)
Afdeling VII. - De toelagen.
```

### brussels-planning-code-cobat-2004 p-7847750ecea0de5632fed44c (context by lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 300/2. [1 De ambtenaren bedoeld in artikel 301, eerste lid, zijn ook gemachtigd om bij proces-verbaal het einde van de overenkomstig artikelen 300/1 en 301 vastgestelde inbreuken vast te stellen.
Elk proces-verbaal tot vaststelling van het einde van een inbreuk wordt binnen tien dagen na de vaststelling aangetekend verzonden naar de overtreder, naar de Procureur des Konings en naar de sanctionerende ambtenaar als bedoeld in artikel 313/3.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 219, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-c2065c1bcfce6a88fde53529 (cited by lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

```text
Art. 301.Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen.
De genoemde ambtenaren en beambten hebben toegang tot de bouwplaats en de gebouwen om alle nodige opsporingen en vaststellingen te verrichten. [1 Ze mogen alle inlichtingen opvragen die betrekking hebben op die opsporingen en vaststellingen [2 en iedere persoon ondervragen over alles wat nuttig is om te weten bij de uitvoering van hun opdracht en in verband met deze onderzoeken en vaststellingen.]2 ]1
Wanneer deze verrichtingen de kenmerken van een huiszoeking dragen, mogen ze door de ambtenaren en beambten enkel worden uitgevoerd indien er aanwijzingen voor het bestaan van een misdrijf zijn en [1 de persoon die aanwezig is ter plaatse daarvoor toestemming heeft gegeven of]1 op voorwaarde dat de politierechter hen daartoe heeft gemachtigd.
[3 Voor de ambtenaren en beambten die ze krachtens het eerste lid dient aan te stellen, kan de Regering de voorwaarden vaststellen waaraan ze moeten voldoen om te kunnen worden aangesteld.]3
[2 ...]2
----------
(1)<ORD 2009-05-14/09, art. 114, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2014-04-03/22, art. 12, 016; Inwerkingtreding : 01-08-2014>
(3)<ORD 2017-11-30/19, art. 220, 025; Inwerkingtreding : 01-09-2019>
Afdeling III. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004 p-285c6a3bf0e9520ae1c7fbe7 (context by lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf)

```text
Art. 302.De in artikel 301, eerste lid, bedoelde ambtenaren en beambten kunnen mondeling ter plaatse de onmiddellijke staking van de werken of van het invoeren van handelingen gelasten wanneer zij vaststellen dat deze een misdrijf vormen in toepassing van artikel 300.
Het bevel tot staking van de handelingen of van de werken moet op straffe van verval bekrachtigd worden door de burgemeester of de gemachtigde ambtenaar.
Het in artikel 301, eerste lid, bedoelde proces-verbaal van vaststelling en de bekrachtigingsbeslissing worden binnen tien dagen bij een ter post aangetekende brief met ontvangstbewijs of bij gerechtsdeurwaardersexploot ter kennis gebracht van de opdrachtgever en van de persoon of de aannemer die het werk of de handelingen uitvoert.
[1 Tegelijkertijd wordt een afschrift van deze documenten naar de gemachtigde ambtenaar gezonden [2 , alsook naar de sanctionerende ambtenaar en de gemeente op het grondgebied waarvan het goed is gelegen indien de documenten niet van haar diensten of instellingen afkomstig zijn]2 .]1
De betrokkene kan in kortgeding de opheffing van de maatregel vorderen tegen het Gewest of de gemeente, naargelang de bekrachtigingsbeslissing uitgaat van de gemachtigde ambtenaar of van de burgemeester. De vordering wordt gebracht voor de voorzitter van de rechtbank van eerste aanleg in het ambtsgebied waarvan het werk en de handeling werden uitgevoerd. Boek II, Titel VI, van het Gerechtelijk Wetboek is van toepassing op de inleiding en de behandeling van de vordering. (658)
----------
(1)<ORD 2009-05-14/09, art. 115, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2014-04-03/22, art. 13, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-3d1af81072f7a12b6fe5693c (cited by lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf, lk-eb9f0748-a16a-4770-a5da-7abc9463302d, lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 300.Volgende handelingen gelden als misdrijf :
1� [5 de akten en werkzaamheden uitvoeren als bedoeld in de artikelen 98 en 103 zonder voorafgaandelijke vergunning [6 ...]6, of na het verstrijken van de vergunning [6 ...]6;]5
2� [6 uit hoofde van de overtreder]6 handelingen voortzetten [6 of]6 werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd;
[6 2� /1 uit hoofde van elke andere persoon dan de overtreder bedoeld in het 1�, willens en wetens handelingen voortzetten en werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd.
Deze inbreuk verjaart tien jaar na de datum van ontvangst door de betrokkene van het proces-verbaal dat jegens hem is opgesteld met toepassing van artikel 300/1;]6
3� [6 op welke wijze dan ook inbreuk te plegen op de verordenende voorschriften van de in titel II beoogde plannen, de stedenbouwkundige verordeningen of de geldende vergunningen, met uitzondering van het feit geen stedenbouwkundige lasten gerealiseerd te hebben die zijn opgelegd krachtens artikel 100 of 112;
3� /1 een bekendmaking te doen die niet overeenstemt met de bepalingen van de artikelen 280, 281 en 281/1;]6
4� de bepalingen [2 van het artikel 194/2]2 niet in acht nemen.
5� [6 wanneer een goed is ingeschreven op de bewaarlijst of beschermd is of, vanaf de dag die is bepaald overeenkomstig artikel 219 of 236, wanneer een goed het voorwerp is van een procedure tot inschrijving op de bewaarlijst of van een beschermingsprocedure :
a) verzuimen om het goed in goede staat te houden, zoals is bepaald in de artikelen 214 en 231, of werken uitvoeren die in strijd zijn met artikel 232;
b) de bijzondere behoudsvoorwaarden die zijn voorgeschreven krachtens artikel 214 niet naleven;
c) de vrijwaringszone die is vastgelegd krachtens artikel 228, waarop de in artikel 237 voorziene formaliteiten van toepassing zijn, niet respecteren;
d) de verordenende voorschriften van een beheersplan voor erfgoed zoals bedoeld in hoofdstuk VIbis van titel V niet naleven;
e) zich niet houden aan de vereisten van artikel 217;
f) zich niet houden aan de kennisgevingsplicht die is voorgeschreven door de artikelen 210, � 4, 212, � 2, 223, � 2 en 229, � 2;]6
9� [2 wanneer iemand]2, zonder de erkenning bedoeld in artikel 243, � 1, of zonder de in artikel 243, � 2, bedoelde voorafgaande machtiging of met overtreding van de in deze machtiging gestelde voorwaarden, peilingen of opgravingen uitvoert;
10� [2 wanneer iemand]2 de in toepassing van de artikelen 244 tot 246 uit te voeren peilingen of opgravingen verhindert;
11� [2 wanneer de ontdekker de in artikel 246 bedoelde aangifte vergeet te doen;]2
12� [2 wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 � 1, vierde lid en � 2, tweede lid, 245 � 3, derde lid en 246, � 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;
13� [2 het niet in acht nemen van de bepalingen van Hoofdstuk II van Titel IX betreffende de belasting op de sites die ingeschreven zijn in de inventaris van de niet-uitgebate bedrijfsruimten]2 met frauduleuze bedoelingen of met de bedoeling schade te berokkenen.
```

### brussels-planning-code-cobat-2004 p-f48f3c2f1b6257a58dd0d3fe (cited by lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf, lk-eb9f0748-a16a-4770-a5da-7abc9463302d, lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
[1 14� het feit dat op enigerlei wijze afbreuk wordt gedaan aan de artikelen 263, 264, eerste lid, [4 ...]4 en 269, � 1, eerste en derde lid, en � 2.]1 (654)
[4 15� wanneer een overtreder handelingen of werken in stand houdt na afloop van de termijn die door de rechtbank of de sanctionerende ambtenaar is toegekend om de plaats in haar vroegere staat te herstellen of een einde te maken aan het misdrijf, of wanneer hij de inrichtingswerken niet uitvoert binnen de termijn opgelegd door de rechtbank waartoe hij werd veroordeeld in toepassing van artikelen 307 of 310 of met toepassing van artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu;
16� werken of handelingen voortzetten met overtreding van het bevel tot staking of van de bekrachtigingsbeslissing zoals bedoeld in artikel 302;
17� de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4
[6 18� voor de vergunningaanvrager of de opsteller van de voorafgaande milieueffectbeoordeling betreffende een vergunningsaanvraag, het niet naleven van de verplichtingen inzake de voorafgaande milieueffectbeoordeling die worden opgelegd door titel IV, hoofstuk III, afdeling II, Onderafdeling I van dit Wetboek.]6
----------
(1)<ORD 2009-03-19/43, art. 18, 004; Inwerkingtreding : 17-04-2009>
(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>
(3)<ORD 2013-03-15/02, art. 15, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>
(5)<ORD 2014-05-08/48, art. 12, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004 p-9be592589690f944d17368e4 (cited by lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf, lk-eb9f0748-a16a-4770-a5da-7abc9463302d, lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 300/1. [1 Onverminderd de vordering bedoeld in artikel 310 leiden de misdrijven vermeld in artikel 300 hetzij tot strafrechtelijke vervolging overeenkomstig hoofdstuk II, hetzij tot een administratieve geldboete overeenkomstig hoofdstuk V van deze titel.
Elk proces-verbaal waarin een misdrijf bedoeld in artikel 300 wordt vastgesteld, wordt binnen tien dagen na de vaststelling van het misdrijf per aangetekende zending verstuurd naar de procureur des Konings en naar de sanctionerende ambtenaar bedoeld in artikel 313/3.
De procureur des Konings geeft de sanctionerende ambtenaar binnen vijfenveertig dagen nadat het proces-verbaal is verzonden kennis van zijn beslissing om de vermoedelijke dader van het misdrijf al dan niet te vervolgen.
De beslissing van de procureur des Konings om de overtreder te vervolgen, sluit de toepassing van een administratieve geldboete uit.
De beslissing van de procureur des Konings om de overtreder niet te vervolgen, of het ontbreken van een beslissing binnen de krachtens het derde lid toegekende termijn maakt de toepassing van een administratieve geldboete mogelijk.
De termijn bedoeld in het derde lid wordt geschorst indien de procureur des Konings zijn beslissing om een aanvullend onderzoek te bevelen binnen deze termijn aan de sanctionerende ambtenaar bekendmaakt, teneinde hem toe te staan met alle kennis van zaken te kunnen beoordelen of de overtreder moet worden vervolgd of om hem voor te stellen een einde te maken aan de strafvordering met toepassing van artikelen 216bis en 216ter van het Wetboek van Strafvordering.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 11, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-1f715a15cb8b4b740e296356 (context by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 213.Het besluit tot inschrijving op de bewaarlijst wordt gelijktijdig naar het Belgisch Staatsblad [1 en het bevoegde kantoor van de Algemene administratie van de Patrimoniumdocumentatie]1 gestuurd. Het is bindend te rekenen van de dag waarop het bij wege van vermelding in het Belgisch Staatsblad wordt bekendgemaakt.
Ten aanzien van de overheden en personen bedoeld in artikel 212, � 1, is het besluit bindend te rekenen van de kennisgeving ervan, indien deze aan de bekendmaking in het Belgisch Staatsblad voorafgaat. (458)
----------
(1)<ORD 2018-03-01/09, art. 10, 024; Inwerkingtreding : 01-01-2018>
Afdeling II. - Gevolgen.
```

### brussels-planning-code-cobat-2004 p-60a3177a619d39426be90fbc (cited by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 214. De eigenaar van een goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed is verplicht om dit in goede staat te houden en om de bijzondere behoudsvoorwaarden, die eventueel werden voorgeschreven, na te leven. (460)
```

### brussels-planning-code-cobat-2004 p-f05172a0731e05a25c453ee5 (context by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 215.In afwijking van de artikelen 133 en 135 van de nieuwe gemeentewet [1 ...]1, kan de burgemeester het gedeeltelijk of volledig afbreken van een goed dat ingeschreven is op de bewaarlijst, niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook, tegelijkertijd, aan de gemachtigde ambtenaar Erfgoed]1.
De beslissing van de burgemeester behoeft de goedkeuring van de Regering.
Deze beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd. (462)
----------
(1)<ORD 2017-11-30/19, art. 187, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-f155e2b972acac8cbb4fc2ae (context by lk-eb9f0748-a16a-4770-a5da-7abc9463302d, lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 299.De goederen die behoren tot het beschermde onroerende erfgoed en die worden geschonken aan het Gewest of aan de stichtingen die het statuut hebben van instelling van openbaar nut, zoals bedoeld in de wet van 27 [1 juni]1 1921, worden vrijgesteld van rechten van successie, en van overgang bij overlijden, op voorwaarde dat ze in het Gewest zijn gelegen en volgens de criteria van artikel 5 van de bijzondere wet van 16 januari 1989 op de financiering van de Gemeenschappen en de Gewesten.
In geval van ontbinding van de instelling van openbaar nut, worden de tot het onroerende erfgoed behorende goederen die aan die instelling zijn vermaakt eigendom van het Gewest, niettegenstaande de eventuele statutaire bepalingen.
De krachtens de vorige leden vermaakte goederen zijn onvervreemdbaar en onoverdraagbaar. (652)
----------
(1)<ORD 2017-11-30/19, art. 217, 025; Inwerkingtreding : 01-09-2019>
TITEL X. - MISDRIJVEN EN STRAFBEPALINGEN.
HOOFDSTUK I. - Misdrijven.
Afdeling I. - Handelingen die als misdrijf gelden.
```

### brussels-planning-code-cobat-2004 p-9df10246e83da3055dafc389 (context by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 230.Het beschermingsbesluit wordt tegelijk gezonden aan het Belgisch Staatsblad en [1 aan het bevoegde kantoor van de Algemene administratie van de Patrimoniumdocumentatie]1. Het wordt bindend de dag waarop het bij wege van vermelding wordt bekendgemaakt in het Belgisch Staatsblad.
Ten aanzien van de overheden en personen bedoeld in artikel 229, � 1, is het besluit bindend te rekenen van de kennisgeving ervan, indien deze aan de bekendmaking in het Belgisch Staatsblad voorafgaat.
Het plan tot afbakening van de vrijwaringszone wordt in het Belgisch Staatsblad bekendgemaakt. Dit geldt eveneens voor het plan tot afbakening van het geheel, van het landschap of van de archeologische vindplaats. (508)
----------
(1)<ORD 2018-03-01/09, art. 11, 024; Inwerkingtreding : 01-01-2018>
Afdeling II. - Gevolgen van de bescherming.
```

### brussels-planning-code-cobat-2004 p-8db9b7e39a8df7f54213b013 (cited by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 231. De artikelen 214, 217 en 218 zijn van toepassing op de gevolgen van de bescherming. (510)
```

### brussels-planning-code-cobat-2004 p-1e92b45d5211460577d7ace8 (context by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 232. Het is verboden :
1� een goed dat behoort tot het beschermde onroerende erfgoed gedeeltelijk of volledig af te breken;
2� een dergelijk goed te gebruiken of het gebruik ervan zodanig te wijzigen dat het zijn waarde verliest volgens de maatstaven bepaald in artikel 206, 1�;
3� in een dergelijk goed werkzaamheden uit te voeren zonder rekening te houden met bijzondere behoudsvoorwaarden;
4� een goed dat behoort tot het beschermd onroerend erfgoed gedeeltelijk of volledig te verplaatsen, tenzij de materi�le vrijwaring van het goed dit absoluut vereist en op voorwaarde dat de nodige garanties voor de afbraak, het overbrengen en de wederopbouw ervan op een geschikte plaats genomen zijn.
[1 De Regering kan evenwel de gedeeltelijke afbraak van een beschermde archeologische vindplaats toestaan binnen de perken die noodzakelijk zijn voor de opgravingen die op deze plaats uitgevoerd dienen te worden.]1 (512)
----------
(1)<ORD 2009-05-14/09, art. 109, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-adbb267dd7b62d90f8718212 (context by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 218. De Koninklijke Commissie voor Monumenten en Landschappen (468) moet om advies worden gevraagd alvorens de vergunningen worden afgegeven die krachtens bepalingen van wetgevende aard, vastgesteld in de aangelegenheden bedoeld in artikel 38 van de Grondwet, vereist zijn voor een goed dat behoort tot het op de bewaarlijst ingeschreven onroerende erfgoed.
Uitgezonderd de gevallen waarin dit advies reeds vereist en georganiseerd is krachtens bovengenoemde bepalingen van wetgevende aard, organiseert de regering de adviesprocedure met de duidelijke vermelding dat bij ontstentenis van een uitspraak, binnen een bepaalde termijn, de Koninklijke Commissie voor Monumenten en Landschappen geacht wordt een gunstig advies te hebben uitgebracht. (470)
```

### brussels-planning-code-cobat-2004 p-22e2b95e5932f462fb6a4163 (cited by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 219. Alle gevolgen van de inschrijving op de bewaarlijst zijn van toepassing op de tot het onroerende erfgoed behorende goederen die het voorwerp uitmaken van een procedure voor de inschrijving op de bewaarlijst, en dit voor de duur van deze procedure en vanaf de bekendmaking in het Belgisch Staatsblad van de beslissing van de Regering om deze procedure aan te vatten of vanaf de datum van kennisgeving van deze beslissing als dit vroeger gebeurde, tot het einde van deze procedure. (472)
Afdeling III. - Royering van de bewaarlijst en wijziging van de behoudsvoorwaarden.
```

### brussels-planning-code-cobat-2004 p-cacbf01334557589ae6e0885 (context by lk-eb9f0748-a16a-4770-a5da-7abc9463302d)

```text
Art. 220. � 1. Indien vaststaat dat nieuwe omstandigheden sedert de datum van het besluit dat het goed inschrijft op de bewaarlijst de waarde van het goed dat tot het onroerende erfgoed behoort, verminderen volgens de maatstaven vastgesteld in artikel 206, 1�, kan de Regering, na gunstig advies van de Koninklijke Commissie voor Monumenten en Landschappen (474), een goed behorend tot het onroerende erfgoed van de bewaarlijst royeren of de bijzondere behoudsvoorwaarden waaraan het goed gebonden is, wijzigen.
De Regering stelt de procedure in hetzij op eigen initiatief, hetzij op voorstel van de Koninklijke Commissie voor Monumenten en Landschappen (476), hetzij op aanvraag van :
1� het college van burgemeester en schepenen van de gemeente waar het goed gelegen is;
2� een vereniging zonder winstoogmerk die de handtekening verzameld heeft van honderd vijftig personen die ten minste achttien jaar oud zijn en hun woonplaats hebben in het Gewest. Deze vereniging moet het behoud van het erfgoed tot doel hebben en haar statuten moeten ten minste drie jaar voordien in het Belgisch Staatsblad bekendgemaakt zijn;
3� de eigenaar, wanneer hem een stedenbouwkundige of stedebouwkundig attest geweigerd is louter omdat zijn goed is ingeschreven op de bewaarlijst en aan bijzondere behoudsvoorwaarden gebonden is.
� 2. De aanvraag tot royering van de bewaarlijst of tot wijziging van de bijzondere behoudsvoorwaarden wordt onderzocht volgens de vormen en procedures voorzien voor de inschrijving op de bewaarlijst.
� 3. De in � 1, tweede lid, bedoelde overheden en personen aan wie de royering of de wijziging van de voorwaarden inzake behoud werd geweigerd, mogen geen nieuwe aanvraag indienen betreffende hetzelfde goed dat tot het onroerende erfgoed behoort, tenzij andere nieuwe omstandigheden zich voorgedaan hebben.
� 4. Het tot het onroerende erfgoed behorende goed dat van de lijst geroyeerd werd blijft ingeschreven in de inventaris. (478)
```

### brussels-planning-code-cobat-2004 p-3fbb203e3288de2a105cc253 (context by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6)

```text
Art. 244. � 1. De Regering kan verklaren dat het van openbaar nut is een vindplaats te bezetten om tot peilingen of opgravingen over te gaan.
Zij bepaalt de omstandigheden waarin tot deze handelingen kan worden overgegaan, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen.
Van het besluit wordt kennisgegeven aan de eigenaar bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
De door het besluit bedoelde peilingen en opgravingen kunnen door het Gewest ondernomen worden binnen vijftien dagen na de kennisgeving van het besluit aan de betrokken eigenaar.
� 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de duur van de onder � 1 bedoelde termijn te verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennis gegeven aan de eigenaar bij een ter post aangetekende brief. Binnen vijf dagen na ontvangst van de kennisgeving geeft de eigenaar hiervan kennis, per aangetekend schrijven, aan de huurder of gebruiker van het onroerend goed. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
� 3. Bij het verstrijken van de termijn om de opgravingen en peilingen uit te voeren moet de archeologische vindplaats hersteld worden in de staat waarin zij zich bevond v��r ertoe werd overgegaan, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (538)
Afdeling III. - De opgravingen en peilingen naar aanleiding van een vergunningsaanvraag.
```

### brussels-planning-code-cobat-2004 p-71ff337cbfae32691607698a (context by lk-f5c7c273-5ec1-4b56-958a-cdbc909c0640)

```text
Art. 175/21. (oud artikel 148) [1 � 1. In uitzonderlijke omstandigheden kan de overlegcommissie in een bijzonder met redenen omkleed advies, de Regering aanbevelen een effectenstudie te laten verrichten.
[1 Onder uitzonderlijke omstandigheden moet worden begrepen elk aanzienlijk negatief effect dat een project, opgenomen in bijlage B, kan hebben op een of meer van de factoren, opgenomen in artikel 175/1, � 2, en waarvan de vermoedelijke omvang van dien aard is dat het gerechtvaardigd is om een effectenbeoordeling van het project te laten opmaken door een erkende opdrachthouder voor effectenstudies, onder toezicht van een begeleidingscomit�]1
� 2. Wanneer de Regering van mening is dat een effectenstudie dient te worden verricht, brengt ze haar beslissing ter kennis van de aanvrager [1 en van de gemachtigde ambtenaar]1 binnen dertig dagen vanaf de ontvangst van het dossier.
[1 In dit geval wordt de procedure voortgezet overeenkomstig artikelen 175/5 en volgende.]1
� 2/1. Wanneer de Regering een dergelijke studie niet geschikt acht, omkleedt zij haar beslissing met redenen en zendt zij het dossier binnen de in het eerste lid van � 2 bedoelde termijn aan de uitreikende overheid.
� 3. Het stilzwijgen van de Regering na het verstrijken van de in � 2 bedoelde termijn geldt als een weigering om de effectenstudie te laten uitvoeren.
� 4. Wanneer de effectenstudie is uitgevoerd, moet het dossier dat overeenkomstig artikel [1 175/13]1, aan het openbaar onderzoek wordt onderworpen, bovendien volgende gegevens bevatten :
1� de bezwaren en de opmerkingen die in het kader van het in artikelen [1 175/19 en 175/20]1, bedoelde openbaar onderzoek aan het college van burgemeester en schepenen werden gericht, alsmede het proces-verbaal van sluiting van dit onderzoek;
2� de notulen van de overlegcommissie;
3� het in � 1 bedoeld advies van de overlegcommissie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 130, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling II. [1 - Indiening en behandeling van de aanvragen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 151, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-1981bd5950ac40bdf5fd05dd (cited by lk-f5c7c273-5ec1-4b56-958a-cdbc909c0640)

```text
Art. 176.[1 De vergunningsaanvraag alsmede een volledig dossier overeenkomstig artikel 124, worden bij aangetekende brief aan de gemachtigde ambtenaar toegezonden of ter attentie van de gemachtigde ambtenaar afgegeven bij zijn administratie. In het laatste geval wordt hiervoor onmiddellijk een afgiftebewijs afgeleverd.
Wanneer de aanvraag niet van rechtswege is onderworpen aan een milieueffectstudie zoals bedoeld in het Wetboek, gaat de gemachtigde ambtenaar vooraleer hij het ontvangstbewijs voor de vergunningsaanvraag aflevert, volgens de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, na of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt hij de aanvrager een passende beoordeling uit te voeren. Hiertoe kan hij het advies van het Brussels Instituut voor Milieubeheer vragen.
Binnen vijfenveertig dagen na ontvangst van de aanvraag zendt de gemachtigde ambtenaar aan de aanvrager bij ter post aangetekende brief een ontvangstbewijs, indien zijn dossier volledig is. Is dat niet het geval, dan stelt hij hem op dezelfde wijze in kennis dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na ontvangst van de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen indient, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn het derde lid en dit lid opnieuw van toepassing.
In de hypothese dat het dossier moet worden onderworpen aan een openbaar onderzoek overeenkomstig artikel 188/8, stuurt de gemachtigde ambtenaar de uitnodiging tot organisatie van het openbaar onderzoek naar het (de) betrokken college(s) van burgemeester en schepenen tegelijk met de verzending van het ontvangstbewijs van het volledige dossier.]1
----------
(1)<ORD 2017-11-30/19, art. 152, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-055b33bd8ce6ffc0df4cf4c8 (context by lk-f5c7c273-5ec1-4b56-958a-cdbc909c0640)

```text
Art. 176/1. [1 In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :
1� moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend, hetzij in de vorm van een milieuattest en stedenbouwkundig attest, hetzij in de vorm van een milieuvergunning en een stedenbouwkundige vergunning; [1 na ontvangst van de aanvragen, stuurt de gemachtigde ambtenaar de aanvraag om een milieuattest of om een milieuvergunning door naar het Brussels Instituut voor Milieubeheer;]1
2� is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
3� [1 elk van de in artikel 177, � 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;]1
4� de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking [1 zodra deze vereiste van toepassing is op minstens een van de beide aanvragen]1;
5� de aanvragen om stedenbouwkundig attest of om milieuvergunning en milieuattest of milieuvergunning maken, [1 in voorkomend geval]1, [1 het voorwerp uit [1 een advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp,]1 van ��n effectenverslag of van ��n voorbereidende nota op de effectenstudie, [1 ...]1 en ��n effectenstudie]1;
6� de bevoegde overheden gaan, krachtens dit Wetboek en de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, [1 tegelijkertijd]1 over tot het onderzoek van de aanvragen om stedenbouwkundig attest of stedenbouwkundige vergunning en milieuattest of -vergunning; de Regering regelt de modaliteiten van deze samenwerking.
7� [1 De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen.]1
8� [1 ...]1
[1 9� wanneer de afleveringstermijn van de milieuvergunning wordt opgeschort in toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, wordt de afleveringstermijn van de stedenbouwkundige vergunning automatisch opgeschort gedurende dezelfde periode;
10� de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar.]1
Een afschrift van alle administratieve stukken of documenten die door [1 ...]1 de gemachtigde ambtenaar naar de aanvrager worden verstuurd, wordt tegelijkertijd door hen verzonden naar het Brusselse Instituut voor Milieubeheer dat bevoegd is om de milieuattesten en milieuvergunningen af te geven.
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2�, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-3a66151a2f7f3267cbbe2e69 (context by lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 313/1.[1 Kunnen worden veroordeeld tot een administratieve geldboete van 2.500 tot 10.000 euro, de vastgoedmakelaars en de notarissen die de formaliteiten opgelegd door artikel 266, � 1, [2 ...]2 268, � 2 [2 , 280 en 281/1]2, miskennen.
De personen bedoeld in artikel 301 zijn gemachtigd om via processen-verbaal vaststellingen van deze overtredingen te doen en om hun processen-verbaal bekend te maken aan de sanctionerende ambtenaar.
Iedere akte tot vaststelling van een in het eerste lid bedoelde inbreuk wordt binnen tien dagen na de vaststelling van het misdrijf per aangetekend schrijven opgestuurd naar de sanctionerende ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
(2)<ORD 2017-11-30/19, art. 224, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-72c24b5e69edc78e875a04c2 (cited by lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 313/2. [1 Kan worden bestraft met een administratieve geldboete van 250 tot 100.000 euro in functie van het aantal en de ernst van de vastgestelde inbreuken, elke persoon die ��n van de in artikel 300 bedoelde misdrijven heeft gepleegd en die niet aan strafrechtelijke vervolging is onderworpen.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-51e791495e4e128c2cc00d7a (context by lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 313/3. [1 De administratieve geldboete wordt opgelegd door de sanctionerende ambtenaar die is aangesteld door de Regering.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-5a66bcf47dd4333ca4a8ed9a (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
- wanneer de aanvraag is onderworpen aan de speciale regelen van openbaarmaking : binnen de tien dagen na het advies van de overlegcommissie of binnen de tien dagen na het verstrijken van de termijn waarbinnen de overlegcommissie haar advies moet uitbrengen of, wanneer dit advies niet vereist is, binnen de tien dagen na de afsluiting van het openbaar onderzoek.
De termijn waarbinnen de gemachtigde ambtenaar zijn advies moet overmaken aan het college van burgemeester en schepenen, bedraagt vijfenveertig dagen vanaf de ontvangst van de in het voorgaande lid bedoelde documenten. Bij ontstentenis wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht in aanmerking moet worden genomen. Indien het advies van de gemachtigde ambtenaar wordt betekend binnen deze termijn, kan het college van burgemeester en schepenen de vergunning enkel afleveren met het eensluidende advies van de gemachtigde ambtenaar, daar de vergunning het beschikkende gedeelte moet omvatten van het advies van de gemachtigde ambtenaar.
In afwijking van het voorgaande lid, wanneer de aanvraag is onderworpen aan het advies van de overlegcommissie en als deze een gunstig advies heeft uitgebracht dat echter niet voldoet aan de vereisten van � 7, wordt de gemachtigde ambtenaar geacht om gunstig te staan tegenover de aanvraag indien hij, binnen acht dagen na de ontvangst van de in het tweede lid bedoelde documenten, het college van burgemeester en schepenen niet zijn beslissing heeft gestuurd om zijn met redenen omklede advies uit te brengen binnen de in het voorgaande lid gestelde termijn.
� 10. Wanneer de overlegcommissie niet instemt met de afwijkingen, bedoeld in � 11, worden ze toegestaan door de gemachtigde ambtenaar.
De gemachtigde ambtenaar spreekt zich uit over de afwijkingen onder dezelfde voorwaarden en binnen dezelfde termijn als deze bedoeld in � 9. Indien geen beslissing wordt genomen binnen de gestelde termijn, worden de afwijkingen als geweigerd beschouwd.
� 11. In toepassing van de �� 7 en 10 kan worden afgeweken mits uitdrukkelijke motivering :
1� van de voorschriften van een bijzonder bestemmingsplan of een verkavelingsvergunning voor zover deze afwijkingen geen afbreuk doen aan de wezenlijke gegevens van het plan of van de vergunning, waaronder de bestemmingen, en de vergunningsaanvraag voorafgaandelijk aan de in artikel 188/7 bedoelde speciale regelen van openbaarmaking werd onderworpen.
Een afwijking met betrekking tot de plaatsing of de omvang van de bouwwerken in een gebied kan een afwijking van de bestemming van een aangrenzend gebied met zich meebrengen, in zoverre zij de wezenlijke kenmerken van het aangrenzend gebied niet in gevaar brengt.
2� van de voorschriften van de stedenbouwkundige verordeningen, de bouwverordeningen of de verordeningen betreffende de achteruitbouwstroken voor zover, wanneer de afwijking betrekking heeft op de omvang, de plaatsing en de esthetische aard van de bouwwerken, de vergunningsaanvraag voorafgaandelijk onderworpen werd aan de speciale regelen van openbaarmaking, bedoeld in artikel 188/7.
3� [3 de reglementaire voorschriften van het Gewestelijk mobiliteitsplan, op voorwaarde dat deze afwijking door Brussel Mobiliteit is goedgekeurd.]3]1
----------
(1)<ORD 2017-11-30/19, art. 106, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 23, 027; Inwerkingtreding : 01-01-2020>
(3)<ORD 2023-10-13/20, art. 36, 030; Inwerkingtreding : 24-12-2023>
```

### brussels-planning-code-cobat-2004 p-0ed1a49e3decca9d56fbcbde (cited by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 126/1.[1 � 1. Voorafgaand aan de beslissing van het college van burgemeester en schepenen kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 125, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
� 2. De aanvrager verwittigt het college van burgemeester en schepenen bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 156 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief.
� 3. Binnen een termijn van zes maanden vanaf de kennisgeving aan het college van burgemeester en schepenen, worden de wijzigingen ingediend door de aanvrager.
Na deze termijn, vervalt de vergunningsaanvraag.
� 4. De gemeente controleert binnen dertig dagen na ontvangst van de gewijzigde aanvraag of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet worden onderworpen aan de onderzoekshandelingen gelet op de voorwaarden bedoeld in � 5 en stuurt de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval deelt zij hem op dezelfde wijze mede dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de gemeente geeft het ontvangstbewijs af binnen dertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen bezorgd heeft, vervalt de vergunnningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Bij ontstentenis van afgifte van het ontvangstbewijs, of van de kennisgeving dat het dossier niet volledig is binnen de termijn bedoeld in het eerste lid, wordt de in � 2 bedoelde opschorting opgeheven en begint de termijn waarin het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 van dit Wetboek, opnieuw te lopen vanaf de dag volgend op de vervaldag van de in dit lid genoemde termijn.
� 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan bezwaren die het oorspronkelijke project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project, bedoeld in artikel 126, � 11, uit de aanvraag willen schrappen, dan beslist het college van burgemeester en schepenen over de gewijzigde aanvraag, zonder deze opnieuw te onderwerpen aan de reeds uitgevoerde onderzoekshandelingen.
De in � 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het in � 4 bedoelde ontvangstbewijs van het volledige dossier, en de termijn waarbinnen het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 begint opnieuw te lopen.
� 6. Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de voorwaarden bedoeld in � 5, wordt de gewijzigde aanvraag opnieuw onderworpen aan de onderzoekshandelingen die het college van burgemeester en schepenen bepaalt.
In dat geval vervalt de in � 2 bedoelde opschorting en begint, in afwijking op artikel 156 van dit Wetboek, de termijn waarin het college van burgemeester en schepenen zijn beslissing moet bekendmaken pas te lopen vanaf de verzending van het ontvangstbewijs bedoeld in � 4, eerste lid.]1
----------
(1)<ORD 2017-11-30/19, art. 107, 025; Inwerkingtreding : 01-09-2019>
Afdeling II.
<Opgeheven bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-ec5b73f56a8c63e5f248beaa (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 127.
<Opgeheven bij ORD 2017-11-30/19, art. 109, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling 1.
<Opgeheven bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d4763ce615c6465e17ca8d00 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004 p-3cb84e9f8b71a217e1d0c1ce (cited by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 177/1.[1 � 1. Voorafgaand aan de beslissing van de gemachtigde ambtenaar, kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 176, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
� 2. De aanvrager verwittigt de gemachtigde ambtenaar bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief.
� 3. Binnen een termijn van zes maanden te rekenen vanaf de kennisgeving aan de gemachtigde ambtenaar, worden de wijzigingen ingediend door de aanvrager.
Na deze termijn vervalt de vergunningsaanvraag.
� 4 Binnen dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de gemachtigde ambtenaar na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet worden onderworpen aan onderzoekshandelingen, gelet op de voorwaarden bedoeld in � 5, en stuurt hij de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval deelt hij hem op dezelfde wijze mee dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen dertig dagen na de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving van het feit dat het dossier onvolledig is, geen enkel van de ontbrekende documenten of inlichtingen aflevert, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien er geen ontvangstbewijs of geen kennisgeving van het onvolledige karakter van het dossier wordt afgeleverd binnen de in het eerste lid bedoelde termijnen, wordt de in � 2 bedoelde schorsing opgeheven en begint de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing ter kennis moet brengen overeenkomstig artikel 178, opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde termijn.
� 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126, � 11 uit de aanvraag willen schrappen, dan neemt de gemachtigde ambtenaar een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in � 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier bedoeld in � 4, en de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing moet betekenen overeenkomstig artikel 178, gaat opnieuw in.
� 6. Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de in � 5 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de gemachtigde ambtenaar zelf bepaalt.
In dat geval vervalt de in � 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in � 4, eerste lid.]1
----------
(1)<ORD 2017-11-30/19, art. 154, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling III [1 - Bijzondere bepalingen van de verkavelingsvergunning.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-bdea5eb878234b0df0848f05 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 177/2. [1 Indien de inhoud van de aanvraag om verkavelingsvergunning strijdig is met door 's mensen toedoen gevestigde erfdienstbaarheden of met bij overeenkomst vastgestelde verplichtingen met betrekking tot het grondgebruik, wordt het bestaan hiervan in de aanvraag vermeld.
In dit geval wordt de aanvraag onderworpen aan de speciale regelen van openbaarmaking bedoeld [1 in artikel 188/7]1. De eigenaars van de goederen waarop de vermelde erfdienstbaarheden of verplichtingen betrekking hebben, worden door de aanvrager per aangetekende brief op de hoogte gesteld van de indiening van de aanvraag. Deze kennisgeving geschiedt voor de indiening van het dossier. De afgiftebewijzen van de aangetekende brieven worden bij het dossier van de aanvraag gevoegd. De bezwaren worden, schriftelijk en binnen dertig dagen na de datum van de ter post aangetekende brieven, bij het college van burgemeester en schepenen, ingediend.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-9aa956908c445c16920b561c (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 188/3. [1 De Regering brengt haar beslissing aan de partijen ter kennis binnen zestig dagen :
- na de kennisgeving van het advies van het Stedenbouwkundig College;
- of, indien het advies niet wordt uitgebracht binnen de toebedeelde termijn, na het verstrijken van deze termijn.
Bij ontstentenis van kennisgeving van de beslissing binnen de in het eerste lid gestelde termijn, kan elk van de partijen per aangetekende brief een herinnering sturen aan de Regering. Wanneer deze herinnering wordt verzonden door het college van burgemeester en schepenen stuurt dit er tegelijkertijd een afschrift van aan de aanvrager per aangetekende brief.
Bij ontstentenis zal de herinneringsbrief geen effect sorteren. Indien na het verstrijken van een nieuwe termijn van dertig dagen vanaf de verzending van de herinnering de Regering haar beslissing niet heeft verzonden aan de partijen, geldt het advies van het stedenbouwkundig college als beslissing. Bij ontstentenis van advies van het stedenbouwkundig college, wordt de omstreden beslissing bevestigd.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 161, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d688681cfc99332380acb0b8 (cited by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 188/4. [1 � 1. Voorafgaand aan de beslissing van de Regering, kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking in toepassing van artikel 188/2, mag de aanvraag niet worden gewijzigd tussen de datum van instelling van het beroep en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
� 2. De aanvrager verwittigt de Regering per aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 188/3 bedoelde termijn wordt geschorst vanaf de datum van verzending van de aangetekende brief.
� 3. Binnen een termijn van zes maanden na de kennisgeving aan de Regering, worden de wijzigingen aangebracht door de aanvrager.
Na deze termijn vervalt de vergunningsaanvraag.
� 4. Binnen dertig dagen na ontvangst van de gevraagde wijziging, controleert de Regering of het dossier volledig is en of de gewijzigde aanvraag met het oog op de in � 5 bedoelde voorwaarden opnieuw moet worden onderworpen aan onderzoekshandelingen. Vervolgens stuurt ze de aanvrager, per aangetekende brief, een ontvangstbewijs indien het dossier volledig is. In het andere geval brengt ze hem onder dezelfde voorwaarden ter kennis dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de Regering verstuurt het ontvangstbewijs binnen dertig dagen na ontvangst van deze documenten of inlichtingen.
Indien binnen zes maanden na de kennisgeving van de onvolledigheid van het dossier de aanvrager geen ontbrekende documenten of inlichtingen meedeelt, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Bij ontstentenis van afgifte van het ontvangstbewijs of van kennisgeving van de onvolledigheid van het dossier binnen de in het eerste lid bedoelde termijnen, wordt de in � 2 bedoelde opschorting opgeheven en begint de termijn waarbinnen de Regering haar beslissing ter kennis moet brengen overeenkomstig artikel 188/3 opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde vervaltermijn.
� 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, bijkomstig zijn en bedoeld zijn als antwoord op de bezwaren die het oorspronkelijke project opriep of om de afwijkingen bedoeld in artikel 126, � 11 en die het oorspronkelijke project zou impliceren, uit de aanvraag te schrappen, spreekt de Regering zich over de gewijzigde aanvraag uit zonder dat die opnieuw moet worden onderworpen aan reeds gestelde onderzoekshandelingen.
De in � 2 bedoelde schorsing wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in � 4, en de termijn waarbinnen de Regering haar beslissing moet meedelen overeenkomstig artikel 188/3, begint opnieuw te lopen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 161, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-a0d10f6271ea8b277d6d65cc (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 188/5. [1 De Regering kan de vergunning verlenen, de vergunning afhankelijk stellen van voorwaarden om een goede plaatselijke aanleg te waarborgen of de vergunning weigeren.
Ze kan ook de in artikel 126, � 11 bedoelde afwijkingen toestaan.
Bovendien kan de Regering de vergunning toekennen in afwijking van de verordenende voorschriften van de in titel II bedoelde plannen, zodra beslist werd dat de beslissing om deze plannen te wijzigen werd genomen met het oog op de verwezenlijking van handelingen en werken van openbaar nut die het voorwerp zijn van de vergunningsaanvraag, voor zover de bevoegde overheid, in de beslissing tot wijziging van het plan, aangetoond heeft dat de wijziging enkel betrekking heeft op de bestemming van kleine gebieden op plaatselijk vlak en niet van dien aard is dat ze een noemenswaardige weerslag op het milieu kan hebben, rekening houdend met de in bijlage D van dit Wetboek opgesomde criteria. In dat geval is de aanvraag om vergunning onderworpen aan de in artikel 188/7 bedoelde speciale regelen van openbaarmaking.
De voorgaande leden zijn van toepassing op het advies van het Stedenbouwkundig College wanneer dat geldt als beslissing overeenkomstig artikel 188/3.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 161, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-924759a41fc0c37660bf7eab (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-2d53381212edcff5113b3b4d (cited by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4� bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, � 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, � 11, 177, � 2, 207 � 3 en 237 � 1, wordt de aanvraag, voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-db949777b8ed824b76538354 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, � 1, 1�, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004 p-1eb7a260d242e6b55bb152d8 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/18. [1 Indien de aanvraag in de loop van de procedure niet langer beantwoordt aan de voorwaarden bedoeld in artikel 197/1, eerste lid, 1� of 2�, wordt zij vervallen verklaard. ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 1, 028; Inwerkingtreding : 13-05-2021>
HOOFDSTUK IIIter. [1 Speciale regelen voor de indiening en behandeling van aanvragen tot stedenbouwkundige vergunning die uitsluitend betrekking hebben op installaties voor hernieuwbare energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling I. [1 Toepassingsgebied van hoofdstuk IIIter.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-854df7ed0e3b3575aea4aa98 (cited by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/19. [1 � 1. De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:
1� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;
2� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;
3� die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1� en 2� ;
4� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen.
In het geval van een goed bedoeld in artikel 123/2, � 1, 3�, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1�.
� 2. De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in � 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk.
� 3. Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovolta�sche zonne-energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling II. [1 Indiening en behandeling van de aanvraag.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```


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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 }
]
```

## lk-35dba91e-200a-4627-ae4d-00bff61477f4

- inputSha256: `e00b5f9866e2ec60f97cccb676bff42ab3aaffaee9f76384849c645751ee7302`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-95ec4dea753830ad44beb6ad (context), welfare-act-1996/p-39fcd8bccb18fe1c8f5a7e0f (cited), welfare-act-1996/p-f78f250008fe7a10c8500c44 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35dba91e-200a-4627-ae4d-00bff61477f4","kind":"threshold","title":"Welfare Act presence-registration section applies to temporary or mobile sites with works of at least EUR 500,000 excluding VAT (amount changeable by the King), and to the listed employers, workers, self-employed contractors, project managements and coordinators (Welfare Act art. 31bis, consolidated text)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-39fcd8bccb18fe1c8f5a7e0f","quote":"31bis tot en met 31septies gewijzigd in de toekomst bij W 2012-12-27/12, art. 2 tot en met 10, 026; Inwerkingtreding : onbepaald"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-39fcd8bccb18fe1c8f5a7e0f","quote":"Artikelen 2 tot en met 10 ingetrokken door W 2013-12-08/07, art. 15; Inwerkingtreding : 20-12-2013"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Employers and assimilated persons acting as contractor or subcontractor, their workers, self-employed contractors and subcontractors, the project managements for design, execution and control of execution, and both safety coordinators; the contractor that must make the art. 30bis declaration of works is assimilated to the project management in charge of execution.","evidenceIds":["e1","e2"]},"action":{"text":"The presence-registration rules of the section (arts. 31bis ff.) apply to temporary or mobile sites where works are executed whose total amount excluding VAT is equal to or higher than EUR 500,000.","evidenceIds":["e3"]},"conditions":[{"text":"For this section a temporary or mobile site is any place where the works of art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 are executed.","evidenceIds":["e4"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e11","e12","e13","e14","e15"]}],"timing":[{"text":"Inserted by the Act of 8 December 2013 from 1 April 2014; the amount 500,000 results from the royal decree of 15 February 2016, in force 1 March 2016; no later amendment of art. 31bis appears in the consolidated text.","evidenceIds":["e5","e6"]},{"text":"Amendments to arts. 31bis to 31septies made by the Act of 27 December 2012, with undetermined commencement, were withdrawn by the Act of 8 December 2013 from 20 December 2013.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, total amount of the works on the site; the King may change it.","evidenceIds":["e3","e9"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Earlier propositions cover the original EUR 800,000 threshold of the Act of 8 December 2013 (lk-6df412f6-e660-42d0-a5d9-636afcb042d9) and the preamble of the 2016 decree (lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079); this one records the consolidated wording. The consolidated text, updated to 1 June 2026, already shows the 2027 changes of arts. 31ter to 31sexies but no 2026 footnote on art. 31bis; this fits the amending texts: the Programme Act of 30 May 2026 (programme-act-2026, arts. 124 to 128) amends arts. 31ter to 31septies and not art. 31bis, and the royal decree of 16 September 2026 (checkinatwork-amendment-royal-decree-2026-09-16) amends only the royal decree of 11 February 2014 and names no threshold. RSZ guidance on IN/OUT registration from 2027 describes works in immovable property without naming the threshold (see lk-967f1df8-7ac8-4563-b2f0-690eba381d53). Keep the threshold a validated, dated value; do not infer it from guidance.","Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd

- inputSha256: `cf02bd37d876d9560f95358b5aed559d31020ba0242a9641ec46d7cfc38c57bf`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (context), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 2: workers may work the whole Sunday in listed shops, such as butchers, bakeries and food shops with fewer than five workers; narrower for young workers (Labour Act, art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :\n- de beenhouwerijen, de bakkerijen en de banketbakkerijen;\n- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;\n- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.\n(- de dagbladondernemingen;\n- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;\n- de winkels van genees- en heelkundige toestellen;\n- de tabakswinkels;\n- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"<KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e7"]},"action":{"text":"May employ workers the whole Sunday in the shops and activities listed in art. 2.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Listed: butchers, bakeries and pastry shops; food shops employing fewer than five workers per shop when the derogation is used; fairs, exhibitions, museums, markets, parades and sports events, if the work is done outside the premises of the undertaking and their annexes; newspaper undertakings; retailers of motor fuel or oil, only for sales staff; shops for medical and surgical devices; tobacco shops; and shops for natural flowers.","evidenceIds":["e2"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), with written notice within three days to the official designated by the King (art. 32, § 1 of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The decree is based on arts. 13 and 14, § 1, not on art. 32; the whole-Sunday work of art. 2 of the decree is therefore not open to them unless the King allows it under art. 32, § 2.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e5"]}],"timing":[{"text":"The decree is in force from 15 December 1987.","evidenceIds":["e3"]},{"text":"The items from newspaper undertakings to flower shops were added by the royal decree of 18 May 1989, in force 11 June 1989.","evidenceIds":["e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","The preamble cites Labour Act arts. 13 and 14, § 1 together without saying which article each provision implements.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","That the decree does not itself allow this work for young workers under art. 32, § 2, of the Labour Act is read from its preamble, which cites only arts. 13 and 14, § 1; the decree does not mention young workers. Whether a royal decree allows Sunday work for young workers under art. 32, § 2, was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2)."}]}
```

## lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef

- inputSha256: `109810921c522a993c722748f93a4951addc177bac3a6ba909e1f3f50112d940`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-1d1f6863374733b672906076 (context), public-procurement-award-royal-decree-2017-04-18/p-e007068f5693bd9acf58c3ab (cited), public-procurement-award-royal-decree-2017-04-18/p-70892b4281a5390678168990 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-award-royal-decree-2017-04-18/p-6477f7f6a96f1bc904b7ec7b (context), public-procurement-award-royal-decree-2017-04-18/p-09d4768f0e7d44a2ce2b7965 (cited), public-procurement-award-royal-decree-2017-04-18/p-67ca64ddbc869416ca1fb16d (context), public-procurement-award-royal-decree-2017-04-18/p-526e5aa7836de52d1d487c02 (cited), public-procurement-award-royal-decree-2017-04-18/p-f0c15bc1e16f582291251d72 (context), public-procurement-act-2016/p-2b9cdc842c16c8eee9f2de68 (context), public-procurement-act-2016/p-fd92ecc085d585d5e7f887f6 (cited), public-procurement-act-2016/p-e2bad6f675c139df59307d7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef","kind":"threshold","title":"Public contracts, social security debts of candidates and tenderers (royal decree of 18 April 2017 on award in the classic sectors, art. 62): a candidate or tenderer that has not paid its social security contributions is excluded under art. 68 of the Act, but not if its contribution debt is not more than EUR 3,000 or it has a payment deferral whose instalments it strictly observes; the contracting authority checks the situation through the Telemarc application within twenty days after the deadline for requests or tenders, otherwise asks for a recent certificate (for employers of workers under the Act of 27 June 1969, issued by the National Social Security Office for the last expired calendar quarter before the deadline); if the certificate does not show the operator is in order, it may use the one-time regularisation of art. 68 of the Act, and with a debt above EUR 3,000 it avoids exclusion by showing certain, payable claims free of third-party commitments on contracting authorities or public enterprises at least equal to the debt less EUR 3,000","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen bijdrageschuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt."},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"De aanbestedende overheid verifieert de toestand op het vlak van de sociale schulden van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"verzoekt de aanbestedende overheid deze laatste een recent attest voor te leggen waaruit blijkt dat hij aan deze verplichtingen voldoet."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"wordt het in het eerste lid bedoelde recent attest uitgereikt door de Rijksdienst voor Sociale Zekerheid en heeft het betrekking op het [1 laatste vervallen kalenderkwartaal]1 v"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"Indien de kandidaat of inschrijver een bijdrageschuld heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"De aanbestedende overheid kan inlichtingen inwinnen over de toestand van de kandidaat of inschrijver die onderworpen is aan de sociale zekerheid van de zelfstandigen"},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e007068f5693bd9acf58c3ab","quote":"<KB 2018-04-15/01, art. 38, 003; Inwerkingtreding : 28-04-2018>"},{"id":"e13","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-09d4768f0e7d44a2ce2b7965","quote":"Inwerkingtreding : 30 juni 2017"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"De bepalingen van deze afdeling zijn individueel toepasselijk op :"},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"alle deelnemers die samen een aanvraag tot deelneming indienen en de intentie hebben om, ingeval van selectie, een combinatie van ondernemers op te richten;"},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"alle deelnemers die samen een offerte indienen als combinatie van ondernemers; en"},{"id":"e17","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"de derden op wiens draagkracht wordt beroep gedaan overeenkomstig artikel 73,"},{"id":"e18","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval, sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit"},{"id":"e19","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan"},{"id":"e20","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"voor zover deze betaling of het sluiten van de bindende regeling heeft plaatsgevonden vóór het indienen van een aanvraag tot deelneming, of, in openbare procedures, de termijn voor het indienen van offertes."}],"actor":{"text":"Candidates and tenderers for public contracts in the classic sectors, and the contracting authority that checks them. The rules apply individually to every participant in a combination of economic operators (formed, or intended in case of selection) and to every third party whose capacity is relied on under art. 73, § 1 (art. 64).","evidenceIds":["e1","e3","e14","e15","e16","e17"]},"action":{"text":"A candidate or tenderer with unpaid social security contributions is excluded from the award procedure, unless the debt is not more than EUR 3,000 or a payment deferral is strictly observed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The authority checks the social debts through the certificates available electronically via Telemarc (which shows the exact debt) or a similar free application in another Member State; where that does not settle it, it asks the operator for a recent certificate.","evidenceIds":["e3","e10","e5"]},{"text":"For employers of workers under the Act of 27 June 1969, the recent certificate is issued by the National Social Security Office and covers the last expired calendar quarter before the deadline for requests or tenders.","evidenceIds":["e6"]},{"text":"For self-employed candidates, the authority may gather information on their social security contribution payments.","evidenceIds":["e9"]}],"exceptions":[{"text":"If the certificate does not show the operator is in order, it may use the one-time regularisation of art. 68 of the Act.","evidenceIds":["e7"]},{"text":"With a debt above EUR 3,000, exclusion is avoided by showing certain, payable claims free of third-party commitments on a contracting authority or public enterprise of at least the debt less EUR 3,000.","evidenceIds":["e8"]},{"text":"The article does not apply to the contracts of limited value of chapter 7 of title 2 of the Act, to which only arts. 6, 7 and 124 of the decree apply (the EUR 30,000 limit is in art. 92 of the Act, see lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c).","evidenceIds":["e11"]},{"text":"The exclusion follows art. 68 of the Act and so does not apply for overriding reasons of public interest (art. 68, § 1), or if the contributions (with interest and fines) were paid or a binding payment arrangement was concluded before the request to participate or, in open procedures, the tender deadline (art. 68, § 3).","evidenceIds":["e1","e18","e19","e20"]}],"timing":[{"text":"The check is made within twenty days after the deadline for requests to participate or tenders.","evidenceIds":["e4"]}],"quantities":[{"text":"Tolerated contribution debt: not more than EUR 3,000; claims shown must be at least the debt less EUR 3,000.","evidenceIds":["e2","e8"]}],"limitations":["Follow-up of P1-075 on 9 December 2026 with a newly archived source (no research package). Cited passages: p-e007068f5693bd9acf58c3ab, p-75eaaf94e46e3ca9e5eb684e. Art. 64 of the decree (p-526e5aa7836de52d1d487c02) was read for the persons checked individually and art. 68 of the Act (public-procurement-act-2016, p-fd92ecc085d585d5e7f887f6) for its exceptions.","Source: Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (published 9 May 2017, in force 30 June 2017; Justel note: text updated to 14 January 2026). Only the operative articles were used, not the Report to the King in the same file. The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Force on 9 December 2026 and amendments after 14 January 2026 were not verified.","The decree applies only to public contracts within title 2 of the Public Procurement Act of 17 June 2016 (classic sectors; art. 4 § 1); private works for private clients are outside it. The notice and contract documents of a specific tender must be read.","Art. 68 of the Act (exclusion ground, five working days for the one-time regularisation, debts paid or payment plan agreed before the deadline) is lk-84cae946-c9b8-42c1-9ded-911c2b0151e8; the tax-debt counterpart is lk-d8754177-9107-4a75-923f-1a5f9580bb7b. Paragraphs on workers from other Member States (§ 3, third and fourth subparagraphs) and the questioning of the National Social Security Office (§ 4) are not stated in detail. Joint-liability withholding on invoices for social debts is a separate regime (REG-d2071c64).","For Flie: Flie does not check a company's social security account and has no Telemarc access; an office could keep the company's own NSSO certificates and their quarter as documents.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 62, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4b84b0ee-711f-4b89-ab06-e85701bca69e

- inputSha256: `3d6d36cec7d739d448de5298d34cbbb79e49646e733a8841548f6211391fd6cb`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (cited), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-753b96d5b3f9cbd9643a5bc0 (context), rsz-checkinatwork-portal/p-19b0e84c73ac8d4022de7e96 (cited), rsz-checkinatwork-portal/p-b76fdde6bb1541011120d141 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), workinginbelgium-check-in-and-out-at-work/p-3259d9da7471d04c34726735 (context), workinginbelgium-check-in-and-out-at-work/p-19ea28f96f39d33b06db5f21 (cited), workinginbelgium-check-in-and-out-at-work/p-b3e24de8eb5b6e2dfc374232 (context), rsz-checkinatwork-citizen-page/p-ad97fcbfa2f55608dff50c1c (context), rsz-checkinatwork-citizen-page/p-22cb915a9a953b7386582051 (cited), rsz-checkinatwork-citizen-page/p-e1f0fa84afac9dfbc80deeb9 (context), rsz-checkinatwork-webservice-page/p-9a8ae36cbd7843f7ebfd437e (context), rsz-checkinatwork-webservice-page/p-1e9cba2ca1270dc53463effc (cited), rsz-checkinatwork-webservice-page/p-476d8af9648181a65eddddf6 (cited), rsz-checkinatwork-webservice-page/p-b98d0f43702bce13aae722c8 (cited), rsz-checkinatwork-webservice-page/p-b9be1eb694a99ac4497683a7 (context), rsz-checkinatwork-webservice-page/p-2ce8f03f46273a548ff430e0 (cited), rsz-checkinatwork-webservice-page/p-e1fd0ac09dc92f6b98f96248 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (context), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-c1ece5c8a28d3fb7504db1c8 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (cited), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4b84b0ee-711f-4b89-ab06-e85701bca69e","kind":"obligation","title":"Royal decree 11 February 2014 art. 9: registration by another method uses an RSZ electronic interface","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten"},{"id":"e4","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit worden de woorden \"hetzij onmiddellijk hetzij anticipatief\" vervangen door het woord \"onmiddellijk\"."},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-19b0e84c73ac8d4022de7e96","quote":"Checkinatwork - registreren via gateway"},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e11","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je kunt je aanwezigheid op twee manieren registreren."},{"id":"e12","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je gaat naar de eigen app van je werkgever, waar je je"},{"id":"e13","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je krijgt van je werkgever een QR-code of een weblink."},{"id":"e14","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je gaat zelf naar de onlinedienst Check in and out"},{"id":"e15","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"Je werkgever kan er ook voor kiezen om de registratie"},{"id":"e16","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"automatisch uit te voeren als je je registreert met je"},{"id":"e17","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-19ea28f96f39d33b06db5f21","quote":"alles over de aanwezigheidsregistratie met een smartphone of via een webservice"},{"id":"e18","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-22cb915a9a953b7386582051","quote":"Als je werkgever je aanwezigheidsregistratie via de webservice uitvoert, hoef je voor je registratie op Checkinatwork niets te doen."},{"id":"e19","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-1e9cba2ca1270dc53463effc","quote":"registreren uw medewerkers zich met een badge, track and trace, of een andere toepassing."},{"id":"e20","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan."},{"id":"e21","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Configureer het REST-kanaal in Chaman."},{"id":"e22","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Vraag een toegangstoken aan."},{"id":"e23","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"Productie https://services.socialsecurity.be/REST/presenceRegistration/v1"},{"id":"e24","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"De aanwezigheden moeten onmiddellijk en ter plaatse"},{"id":"e25","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"De RSZ kent geen certificering toe aan de oplossingen van uw softwareleverancier"},{"id":"e26","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"u niet vrijstelt van de aansprakelijkheid die voortvloeit uit de toepassing van de wet."},{"id":"e27","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand"},{"id":"e28","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"het aanmaken van een webserviceaccount in Channel Management."},{"id":"e29","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-4717a5e587848c87d19fb144","quote":"Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier."},{"id":"e30","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-4717a5e587848c87d19fb144","quote":"opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt."},{"id":"e31","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem."},{"id":"e32","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c1ece5c8a28d3fb7504db1c8","quote":"de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en"},{"id":"e33","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e34","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e35","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e36","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e37","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e38","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e39","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes"},{"id":"e40","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e41","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel"},{"id":"e42","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;"},{"id":"e43","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e44","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e45","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e46","sourceId":"royal-decree-2014-02-11","passageId":"p-0b0c73c734c4188d398d4119","quote":"De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen."},{"id":"e47","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e48","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e49","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven."}],"actor":{"text":"User registering presence by a method other than the on-site device.","evidenceIds":["e2"]},"action":{"text":"Use the electronic interface provided by RSZ, allowing immediate or anticipatory registration (until 31 December 2026) or immediate registration only (from 1 January 2027), under the user's responsibility.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Applies only within section 4 of chapter V of the Welfare Act: the persons of art. 31bis, § 1, on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is EUR 500,000 or more (art. 31bis, § 2; the King may change the amount).","evidenceIds":["e44","e45"]},{"text":"Devices outside the workplace must meet the same functional, technical and security requirements as the on-site device and means of arts. 2 and 3.","evidenceIds":["e3"]},{"text":"Until 31 December 2026 an anticipatory registration by a self-employed person for their own work, or by an employer for its employees, may cover at most 31 calendar days (art. 10, repealed from 1 January 2027). A registration by another method is made at the latest on the day of presence itself and no later than the moment the person enters the workplace, with a positive acknowledgement of receipt (art. 11, 3°, which the royal decree of 16 September 2026 does not amend).","evidenceIds":["e46","e47","e48","e49","e5","e6"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): the portal offers registration in Checkinatwork directly and through a gateway, names Check in and out at work as RSZ's online service for the IN and OUT registrations, and says that from 1 April 2027 works in immovable property can no longer be registered in Check in at work; more information is to follow on the Check in and out at work portal page.","evidenceIds":["e7","e8","e9","e10"]},{"text":"RSZ guidance for Check in and out at work from 1 April 2027 (leaflet, INSTRUCTION, not law): a person registers in one of two ways: with a smartphone, through the employer's own app, through a QR code or web link from the employer that opens Check in and out at work, or by going to Check in and out at work directly; or with a badge or another means of the employer, where the employer may choose to perform the registration automatically. The Working in Belgium page refers to registration with a smartphone or through a webservice; RSZ's Checkinatwork citizen page describes the current webservice route, where the employer's system sends the data automatically to the social security database.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"RSZ guidance (webservice page and REST user guide 1.4; technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): where an employer uses RSZ's webservice as transmission channel, its staff register with a badge, track and trace or another application; the employer registers on the social security portal and appoints a main access manager, configures the REST channel in Chaman, requests an access token and uses it for the calls to REST/presenceRegistration/v1 (simulation and production endpoints); presences must be registered immediately and on site; a software supplier's certificate suffices to send registrations, but reading them back requires the client's own certificate; RSZ does not certify suppliers' software, and using a supplier does not relieve the employer of its liability under the law.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e9"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own rule for another automatic registration method (arts. 1 and 2): an electronic interface provided by RSZ that registers immediately, under the user's responsibility, the start and end of the activities and the rest breaks (persons of art. 23, 1°) or the arrival at and departure from the workplace (persons of art. 23, 2° and 3°); devices outside the workplace must meet the same functional, technical and security requirements as the device and means of its arts. 4 and 5. It provides for immediate registration only, also before 1 January 2027. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41","e42","e43"]}],"timing":[{"text":"From 1 January 2027 the words \"hetzij onmiddellijk hetzij anticipatief\" are replaced by \"onmiddellijk\" (royal decree of 16 September 2026, arts. 5 and 8); the interface requirement and the device condition are not amended.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 (see below).","Which routes registration by another method has is described by guidance only: RSZ's leaflet (rsz-ciao-leaflet-construction) and the Working in Belgium page name the routes for Check in and out at work (employer app or webservice, QR code or web link, the service itself, badge or other means). RSZ's webservice page and REST user guide 1.4 (guidance, not law) document the Check in and out at work REST webservice and the data of an IN and an OUT message (the same fields; only the type differs). Neither text names art. 9, the Checkinatwork gateway or a date, so whether the old Checkinatwork gateway is closed or kept until 31 March 2027 stays open. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Relevant to an integration such as Checkinatwork via RSZ's interface; Flie submits nothing official without the authorised route. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel). It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 127, 3°, adds to art. 31sexies, § 2, that where the registration means used on the site is the online application of social security, each person presenting at the site must have their own registration means; art. 126 requires immediate sending to the database. The Act does not describe the electronic interface or the gateway, so whether the Checkinatwork gateway is kept stays open.","The webservice page (rsz-checkinatwork-webservice-page) and REST user guide 1.4 (rsz-checkinatwork-rest-user-guide-1-4), RSZ guidance, not law, describe the interface of Check in and out at work for an employer's own system: REST presenceRegistration/v1 over a Chaman REST channel with an access token. They concern that service, not the current Checkinatwork service, so they do not describe the interface used for works in immovable property before RSZ's announced start of 1 April 2027. They do not say whether it replaces the existing Checkinatwork gateway, and they do not refer to art. 9. Preparatory note: the bill's explanatory memorandum (doc 56-1378/001, on Welfare Act art. 31quater) says registration can no longer be made from another place, while art. 9, as amended, keeps the condition on devices outside the workplace; recorded, not resolved."]}
```

## lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09

- inputSha256: `6337b636fd4e09749d655bd78b1623e2ea06c84de93e18f20e9063b5112f170b`
- dependencyDigests: `{"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106": "2173b5e43a0bb33a1deec84cf40b82321bace878877b71603e0db834b8e75c3f"}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-904828c5f2299f8b4c74bf22 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-95c9d2c4246e69f302e6fbd9 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09","kind":"obligation","title":"Wage Protection Act art. 5: wages are paid in scriptural money, by circular cheque or transfer; cash where a sector agreement, implicit agreement or custom provides for it, against a signed receipt, or on request for the part that cannot be attached; no bank charges deducted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon wordt in giraal geld betaald."},{"id":"e3","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"2° een circulaire check of"},{"id":"e4","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"een overschrijving op een bank- of postcheckrekening."},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage in scriptural money: by circular cheque or by transfer to a bank or postal cheque account (royal decree of 5 March 1986, art. 1).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The worker may in any case choose a circular cheque rather than a transfer.","evidenceIds":["e5"]},{"text":"Postal or bank charges ('post- of banktaks') may not be deducted from the wage.","evidenceIds":["e6"]}],"exceptions":[{"text":"Cash payment by hand is allowed where a collective agreement concluded in a joint body, an implicit agreement or a custom in the sector provides for it.","evidenceIds":["e7"]},{"text":"On payment by hand the employer must present a receipt to the worker for signature.","evidenceIds":["e1"]},{"text":"Where the wage, or the bank or postal cheque account into which it is paid, is subject to attachment or transfer, the part of the wage that cannot be transferred or attached is paid, at the worker's request, by hand, by circular cheque or in another way set by the King (art. 5, § 6).","evidenceIds":["e10"]},{"text":"Where the worker is an illegally staying third-country national whose postal address and account details the employer does not know, the employer transfers the unpaid wage to the postal cheque account of the Deposit and Consignment Fund (art. 5, § 4/1).","evidenceIds":["e11"]}],"timing":[{"text":"The rule in this wording applies from 1 October 2016 (Act of 23 August 2015, art. 2; the consolidation footnote points to transitional rules in its art. 4). That Act is not archived.","evidenceIds":["e8"]},{"text":"Item 1° of the list in the royal decree of 5 March 1986 was deleted from 26 November 2026; its former content is not in the archived text.","evidenceIds":["e9"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Art. 1 of the royal decree of 5 March 1986 is cited; the royal decree of 26 December 2015 on establishing and publishing a sectoral implicit agreement or custom on cash payment is not cited here but recorded in lk-973f8ede-2f38-43e8-ab1d-c1164f78f106. Other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Whether an implicit agreement or custom on cash payment exists for joint committee 124, and whether a PC 124 collective agreement allows cash payment, was not established; whether a construction company may pay in cash is UNKNOWN. The moment at which a scriptural payment counts as made (art. 5 § 5 of the Act and art. 2 of the royal decree of 5 March 1986) is not covered.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only how wages are paid: scriptural money, the cash exception, the receipt and bank charges.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: how wages are paid: scriptural money, the cash exception, the receipt and bank charges."},{"type":"DEPENDS_ON","target":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","evidenceIds":["e2"],"note":"An implicit agreement or custom counts only if it was established and published under the royal decree of 26 December 2015."}]}
```

## lk-62f2468a-2207-45d5-8e7b-074b3bae9759

- inputSha256: `d69f9412b4b00647e5490fa73d11f77b7354cb2259226b1ef5dd08e98f69c6bf`
- dependencyDigests: `{"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd": "1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde", "lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb": "d55649844df11215a03bbb97ec1ff7d61b053581e7e5e581ebe53314ebef940e"}`
- passages: public-holidays-act-1974/p-03868b11f2d0ad2bc16bce7e (context), public-holidays-act-1974/p-fa4504dd88c364e53a767f6e (cited), public-holidays-act-1974/p-ea43371c55879a264aada94d (cited), public-holidays-act-1974/p-4877576935ea42f3aa2402aa (cited), public-holidays-act-1974/p-665fdd4a1c52ecb27e4b7de8 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), royal-decree-1974-04-18/p-5d8bbdb55762c59632f0a326 (context), royal-decree-1974-04-18/p-67ecaf19a1dc2da45b7c35b7 (cited), royal-decree-1974-04-18/p-6433420fb6d929eae867e550 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62f2468a-2207-45d5-8e7b-074b3bae9759","kind":"obligation","title":"Public Holidays Act 1974 arts. 10-12: work on a public holiday is allowed where Sunday work is allowed (for construction works under the Act of 6 April 1960 only through a working-time derogation, notified to the Minister unless in the work rules, and with work rules available on site; for young workers only in the cases of art. 32 of the Labour Act) and gives a right to catch-up rest (a full day if more than four hours, at least half a day otherwise; for part-time workers the actual duration worked) within six weeks, charged against working time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan."},{"id":"e2","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Wanneer een werknemer tijdens een feestdag werd tewerkgesteld, heeft hij recht op een inhaalrust."},{"id":"e3","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De inhaalrust bedraagt een volle dag, indien de arbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd"},{"id":"e4","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e5","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De inhaalrust dient op de arbeidsduur aangerekend te worden en mag niet met deze, toegekend op grond van hoofdstuk III van de arbeidswet van 16 maart 1971, samenvallen."},{"id":"e6","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Deze rust wordt toegekend binnen de zes weken welke op de feestdag volgen."},{"id":"e7","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"wordt zij toegekend binnen de zes weken welke respectievelijk op de verdwijning van de schorsingsoorzaken of op het einde van de tijdelijke gevolgen van het geval van overmacht volgen."},{"id":"e8","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Indien een opzeggingstermijn tijdens de voormelde periodes loopt, moet de inhaalrust worden toegekend v"},{"id":"e9","sourceId":"public-holidays-act-1974","passageId":"p-4877576935ea42f3aa2402aa","quote":"De Koning kan, door bijzondere bepalingen voor sommige bedrijfstakken of categorie"},{"id":"e10","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De Koning kan een andere regeling voor inhaalrust dan die bepaald in het tweede lid voorschrijven."},{"id":"e11","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De Koning bepaalt de duur of de frequentie van de toegelaten tewerkstelling tijdens de feestdagen wanneer de zondagsarbeid enkel tijdens een bepaalde periode van het jaar of volgens een beperkte frequentie is toegestaan."},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e13","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e16","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e17","sourceId":"royal-decree-1974-04-18","passageId":"p-67ecaf19a1dc2da45b7c35b7","quote":"De deeltijdse werknemer die tijdens een feestdag wordt tewerkgesteld, heeft recht op inhaalrust waarvan de duur gelijk is aan de werkelijke duur van de op de feestdag verrichte arbeid."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen."}],"actor":{"text":"An employer that employs an employee on a public holiday (arts. 10 and 11 say \"feestdag\"; whether a replacement day under arts. 6 to 9 is treated the same is not stated in these articles).","evidenceIds":["e1","e2"]},"action":{"text":"Grants catch-up rest: a full day if the work lasted more than four hours, at least half a day if it lasted four hours or less (then granted before or after 13:00, with no more than five hours of work that day); the rest is charged against working time ('op de arbeidsduur aangerekend', that is, taken in time that would otherwise be worked, not treated as hours worked; the Act does not explain the term) and may not coincide with Sunday-work catch-up rest under the Labour Act.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Work on a public holiday is only allowed where Sunday work is allowed by or under the Labour Act of 16 March 1971 (for young workers, see the exceptions). Where Sunday work is allowed only during a certain period of the year or at a limited frequency, the King sets the allowed duration or frequency of work on public holidays (art. 10, second paragraph).","evidenceIds":["e1","e11"]},{"text":"For works covered by the Act of 6 April 1960 on the execution of construction works (the works listed in its art. 1, minus the exclusions of art. 3), art. 4, 4°, forbids carrying them out on a public holiday or on a replacement day for which the person concerned is paid under the Public Holidays Act. Art. 5 keeps the derogations in the laws and decrees on working time and rest days (such as allowed Sunday work), but when works are carried out outside the art. 4 limits under such a derogation, the Minister must be informed in the manner and within the time set by the King, unless the work schedule is one provided in the work rules; an employer that has no work rules available at the place where the works are carried out cannot invoke those derogations. The notice details are in the linked record on art. 5 and the royal decree of 30 May 1960.","evidenceIds":["e12","e13","e14","e15","e16"]}],"exceptions":[{"text":"The King may set other catch-up rest arrangements, generally or for particular sectors or categories of workers, but may not change the duration except to set it at the actual duration of the work.","evidenceIds":["e9","e10"]},{"text":"The King has used this power for part-time workers: a part-time worker employed on a public holiday is entitled to catch-up rest equal to the actual duration of the work done on the holiday, not to the full or half day of art. 11, second paragraph (royal decree of 18 April 1974, art. 1bis, inserted by the royal decree of 12 August 1981).","evidenceIds":["e10","e17"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on a public holiday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity) of the Labour Act, with written notice within three days to the official designated by the King (art. 32, § 1, of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The other cases in which Sunday work is allowed are therefore not open to them unless the King allows it. Their catch-up rest for work on a public holiday follows arts. 11 and 12 of the Public Holidays Act (art. 33, § 2, second paragraph, of the Labour Act).","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25"]}],"timing":[{"text":"Within six weeks after the holiday; if suspension of the contract or force majeure prevents this, within six weeks after the cause ends; if a notice period runs, before the notice period expires.","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"Full day if more than 4 hours worked; at least half a day if 4 hours or less; at most 5 hours of work on a half catch-up day; 6 weeks to grant. Part-time workers: catch-up rest equal to the actual duration of the work on the holiday.","evidenceIds":["e3","e4","e6","e17"]}],"limitations":["Research package rq-099416cf3914d26b5aee403d7cd9335a. Real articles: art. 11 (package passage), with art. 10 and art. 12 (context passages).","Source: Justel consolidated Dutch text of the Act of 4 January 1974 on public holidays (dossier 1974-01-04/01), in force 1 February 1974, text updated to 31 December 2020 (header of the archived copy); later amendments were not checked. It is legislation; the dates of the ten holidays are in the royal decree of 18 April 1974. That decree (Justel text updated to 14 February 2008) is cited here only for its art. 1bis on part-time workers; later amendments to it were not checked. The Act of 6 April 1960 is cited from the Justel text updated to 1 June 2026.","The extracted text renders accented characters and the section and degree signs as a replacement character (for example in 'vóór'); quotes stop before it, so those words are paraphrased in the claims.","Sector rules for construction under art. 12 of this Act or under the Labour Act (for example joint committee 124 agreements) were not checked here; the Act of 6 April 1960 on construction works is covered in the conditions.","For Flie: when a worker checks in on a public holiday, Flie can show the office that catch-up rest is owed and track a six-week deadline as a warning; it must not refuse the check-in.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","That the catch-up rest does not count as hours worked is read from the words 'op de arbeidsduur aangerekend' (charged against working time) in art. 11, fourth paragraph.","The notice of holiday work to the official designated by the King (art. 13, § 3, of the Public Holidays Act) is recorded in lk-d9e04195-0f4b-406d-a01f-bf8703a478b6, not here.","Whether a royal decree allows work on public holidays for young workers under art. 32, § 2, of the Labour Act was not checked."],"relationships":[{"type":"DEPENDS_ON","target":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","evidenceIds":["e12","e13","e14"],"note":"For construction works under the Act of 6 April 1960, holiday work is allowed only within the art. 4, 4°, ban and the derogations art. 5 preserves, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","evidenceIds":["e15","e16"],"note":"Using a working-time derogation to work on a holiday on a construction site requires the notice or work-rules regime of art. 5 of the Act of 6 April 1960, detailed in the target."}]}
```

## lk-67be3567-b749-4481-b104-157b6a8b0aef

- inputSha256: `d269d1a7ffe280019f61ba131d8712b38f16da9c0160d7c94f9361ac4951af78`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (cited), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67be3567-b749-4481-b104-157b6a8b0aef","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 3: for special and passing circumstances or an event, whole-day work on three Sundays a year and on three more under pay agreements, for volunteers only; narrower for young workers (Labour Act, art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :\n- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :\n- zij vrijwilligers zijn;"},{"id":"e6","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;\n- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert."},{"id":"e7","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte."},{"id":"e8","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e9","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003"},{"id":"e10","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e24","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"May employ workers the whole day on three Sundays per calendar year of their own choice, and on three additional Sundays under the conditions below.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Trigger: special and passing circumstances, or any event or braderie.","evidenceIds":["e2"]},{"text":"Three additional Sundays: the employer is bound by a collective agreement of its competent joint body that regulates pay and conditions for them. Failing that, and where a works council or union delegation exists in the undertaking, it must conclude a company collective agreement; failing that, and again where such a body exists, an individual arrangement that pays these Sundays at least 100% more than the wage for weekday work.","evidenceIds":["e3","e4"]},{"text":"The workers are volunteers, usually work in the shop that may be open under the Act of 22 June 1960 and are on the staff register of the undertaking that operates the shop.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), with written notice within three days to the official designated by the King (art. 32, § 1 of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The decree is based on arts. 13 and 14, § 1, not on art. 32; the Sunday work of art. 3 of the decree is therefore not open to them unless the King allows it under art. 32, § 2.","evidenceIds":["e25","e26","e27","e28","e29","e30","e31","e32","e10"]}],"timing":[{"text":"At least twenty-four hours ahead the employer informs the district head of the social-law inspection competent for the shop and the union delegation.","evidenceIds":["e7"]},{"text":"The decree is in force from 15 December 1987; the first paragraph of art. 3 was replaced by the royal decree of 27 November 2007, in force 21 December 2007.","evidenceIds":["e8","e9","e24"]}],"quantities":[{"text":"Three Sundays, plus three additional Sundays, per calendar year; at least 100% more pay under an individual arrangement.","evidenceIds":["e2","e3","e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","What applies to the three additional Sundays in an undertaking without a joint-body agreement and without a works council or union delegation is not stated in the text and stays unknown.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only three plus three Sundays a year (royal decree of 3 December 1987, art. 3).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","That the decree does not itself allow this work for young workers under art. 32, § 2, of the Labour Act is read from its preamble, which cites only arts. 13 and 14, § 1; the decree does not mention young workers. Whether a royal decree allows Sunday work for young workers under art. 32, § 2, was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: three plus three Sundays a year (royal decree of 3 December 1987, art. 3)."}]}
```

## lk-68f21792-e93a-4de1-aff5-e97061e467a2

- inputSha256: `86cb1f4f592386eb3d4cabf8db3638d325dabbd5fe160feb73739bf670ae6be8`
- dependencyDigests: `{}`
- passages: public-holidays-act-1974/p-949370b6f6e64dd7a3ba7108 (context), public-holidays-act-1974/p-7d64d489c7bef15bd9812e81 (cited), public-holidays-act-1974/p-3ef70dbeed8d4d2faf1d2ab5 (cited), public-holidays-act-1974/p-2530f5f3042375633e6cdd95 (cited), public-holidays-act-1974/p-8d23a246bb64a4a061e36e77 (cited), public-holidays-act-1974/p-2131697b27055a5de7f16b8a (context), public-holidays-act-1974/p-6dddbece621799c176ae471f (cited), public-holidays-act-1974/p-7b69595e3cc79174ae6ba8cf (context), public-holidays-act-1974/p-863d37dbaf40933dd57c0f9b (cited), public-holidays-act-1974/p-3e9c5e11b93f0c8bf81fe957 (context), public-holidays-act-1974/p-03868b11f2d0ad2bc16bce7e (context), public-holidays-act-1974/p-fa4504dd88c364e53a767f6e (cited), public-holidays-act-1974/p-ea43371c55879a264aada94d (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68f21792-e93a-4de1-aff5-e97061e467a2","kind":"prohibition","title":"Public Holidays Act 1974 arts. 1-4: employers may not employ employees (and persons working under another's authority) on ten public holidays a year; exemption for work abroad with equivalent benefits; PWA workers excluded from replacement and pay rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e2","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"public-holidays-act-1974","passageId":"p-8d23a246bb64a4a061e36e77","quote":"De werknemer mag tijdens tien feestdagen per jaar niet tewerkgesteld worden."},{"id":"e4","sourceId":"public-holidays-act-1974","passageId":"p-8d23a246bb64a4a061e36e77","quote":"De Koning kan het aantal feestdagen verhogen."},{"id":"e5","sourceId":"public-holidays-act-1974","passageId":"p-6dddbece621799c176ae471f","quote":"De werkgevers zijn, wat de in het buitenland tewerkgestelde werknemers betreft, van de toepassing van deze wet vrijgesteld, wanneer laatstgenoemden, tijdens de periode van tewerkstelling aldaar, voordelen genieten, welke ten minste gelijkwaardig zijn aan deze waarop zij ingevolge deze wet aanspraak hadden kunnen maken."},{"id":"e6","sourceId":"public-holidays-act-1974","passageId":"p-2530f5f3042375633e6cdd95","quote":"De bepalingen van hoofdstuk II, afdeling 2 en hoofdstuk III zijn niet van toepassing op werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e7","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"Deze wet is niet van toepassing op de personen tewerkgesteld door het Rijk, de provincies, de gemeenten"},{"id":"e8","sourceId":"public-holidays-act-1974","passageId":"p-3ef70dbeed8d4d2faf1d2ab5","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in artikel 1, derde lid, genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepalingen vallen."},{"id":"e9","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"Deze wet blijft van toepassing, in de gevallen en binnen de termijnen die bij koninklijk besluit zullen worden vastgesteld, op de werknemers wier arbeidsovereenkomst of arbeidsprestaties een einde hebben genomen."},{"id":"e10","sourceId":"public-holidays-act-1974","passageId":"p-863d37dbaf40933dd57c0f9b","quote":"Inwerkingtreding : 1 februari 1974"},{"id":"e11","sourceId":"public-holidays-act-1974","passageId":"p-8d23a246bb64a4a061e36e77","quote":"Hij bepaalt de data van die feestdagen hetzij door algemene bepalingen, hetzij door bijzondere bepalingen voor sommige bedrijfstakken of categorie"},{"id":"e12","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan."},{"id":"e13","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"<W 2020-12-24/08, art. 50, 007; Inwerkingtreding : 01-01-2021>"},{"id":"e14","sourceId":"public-holidays-act-1974","passageId":"p-863d37dbaf40933dd57c0f9b","quote":"Inwerkingtreding : 1 februari 1974"},{"id":"e15","sourceId":"public-holidays-act-1974","passageId":"p-2530f5f3042375633e6cdd95","quote":"<Ingevoegd bij W 1999-04-07/32, art. 25; Inwerkingtreding : 01-01-2000>"},{"id":"e16","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":", behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e17","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":", behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet"},{"id":"e18","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"(1)<W 2018-07-18/03, art. 34, 006; Inwerkingtreding : 20-02-2018>"},{"id":"e19","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e20","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e21","sourceId":"public-holidays-act-1974","passageId":"p-7d64d489c7bef15bd9812e81","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen."}],"actor":{"text":"Employers, including persons employing people who work under their authority without an employment contract; staff of public authorities are largely excluded (see exceptions).","evidenceIds":["e1","e2","e7"]},"action":{"text":"May not employ an employee on the ten public holidays a year, whose dates the King sets generally or for particular sectors; the King may increase the number.","evidenceIds":["e3","e4","e11"]},"conditions":[{"text":"The Act keeps applying, in cases and periods set by royal decree, to workers whose contract or work has ended.","evidenceIds":["e9"]}],"exceptions":[{"text":"Employers are exempt for employees working abroad who enjoy at least equivalent benefits during that work.","evidenceIds":["e5"]},{"text":"The replacement-day rules and the holiday pay chapter do not apply to workers under a PWA (local employment agency) contract; staff of the State, provinces, municipalities, their public bodies and institutions of public utility are excluded, except in bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; the King may, on a joint committee's proposal and the National Labour Council's advice, extend or disapply the Act.","evidenceIds":["e6","e7","e21","e8"]},{"text":"An employee may be employed on a public holiday where Sunday work is allowed by or under the Labour Act of 16 March 1971 (art. 10); the catch-up rest then owed is recorded in lk-62f2468a-2207-45d5-8e7b-074b3bae9759.","evidenceIds":["e12"]},{"text":"Exclusions from the assimilation in art. 1 that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons performing services under chapters 1 and 2 of title 2 of the Act of 18 July 2018 (meeting its art. 26 conditions) and for persons providing services for the allowance of art. 90, first paragraph, 1° bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for persons doing association work under the Act of 24 December 2020 (meeting its art. 42 conditions), added from 1 January 2021, lost its object when that Act ceased to have effect on 31 December 2021 (its art. 72), so it only matters for work done in 2021.","evidenceIds":["e16","e17","e18","e13","e19","e20"]}],"timing":[{"text":"The Act entered into force on 1 February 1974.","evidenceIds":["e10"]}],"quantities":[{"text":"Ten public holidays a year (minimum; the King may add more).","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-099416cf3914d26b5aee403d7cd9335a. Real articles: art. 1 (scope), art. 2 (extension or exclusion by royal decree), art. 3 (work abroad), art. 3bis (PWA, inserted from 1 January 2000) and art. 4 (ten holidays).","Source: Justel consolidated Dutch text of the Act of 4 January 1974 on public holidays (dossier 1974-01-04/01), in force 1 February 1974, text updated to 31 December 2020 (header of the archived copy); later amendments were not checked. It is legislation; the dates of the ten holidays are in the royal decree of 18 April 1974, which is not part of this package.","Existing proposition lk-bac26262 lists the ten holidays and PC 124 replacement days from the FPS posting sheet (guidance); this proposition is the statutory basis.","Quotes are exact extracted text of the archived copy; some were cut.","For Flie: the planning and time screens should know the company's public holidays (and replacement days) and warn when work is planned on them, without blocking, because work on a holiday is allowed where Sunday work is allowed (art. 10).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the main statutory derogation from the art. 4 prohibition, art. 10 (work on a public holiday is allowed where Sunday work is allowed under the Labour Act), was only mentioned in the Flie limitation; it is now an exception with its quote and a cross-reference to lk-62f2468a. Art. 5 (hours not worked because of a public holiday may not be made up on other days except in cases set by the King, passage p-2131697b27055a5de7f16b8a) is a separate rule and is not claimed here.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. According to the Court's information note on its website (read on 24 December 2026), it annuls the Act of 18 July 2018, so also its art. 34, which inserted the first exclusion, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of art. 1 does not mark the annulment."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e13","e14","e15"],"note":"1 January 2021 is only the start of the last exclusion added to art. 1 (association work, see exceptions). The ban on employment on public holidays has applied since 1 February 1974 and art. 3bis (PWA workers) since 1 January 2000."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8

- inputSha256: `e53957bf9d7bdb61127632d91ed3eaf2a4dcc38c3a68b7457d99d30fd939b58d`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-47597634d45b168bbc6e784a (context), programme-act-2026/p-b279b0d240c651b857093dd1 (cited), programme-act-2026/p-06a50aa47a73d628a4081a40 (cited), programme-act-2026/p-9d8091907b19bcb1f392e609 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), social-penal-code-2010/p-003709fc1eb89b6a2cc393ee (context), social-penal-code-2010/p-d8fab7e6a3a2eb27b5c68cf8 (cited), social-penal-code-2010/p-7743446fb593545aa5cde4f6 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8","kind":"amendment","title":"Social Penal Code art. 132/1 aligned with registration at each arrival and departure (Programme Act 2026, arts. 130 and 131)","actor":{"text":"The offence of art. 132/1 of the Social Penal Code concerning registration on the construction site.","evidenceIds":["e1"]},"action":{"text":"Art. 130 replaces the words 'en dagelijks registreert op de bouwplaats' with 'op de bouwplaats registreert bij elke aankomst en elk vertrek', aligning the penal provision with registration at each arrival and departure.","evidenceIds":["e1"]},"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that contains art. 31sexies does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Art. 132/1 punishes a breach of art. 31sexies, § 1, so it does not reach them; breaches of the separate cleaning regime have their own sanctions (lk-db569018-5d31-4d40-a247-49a71adc4ff6). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"Art. 130 applies from 1 January 2027: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act, which contains this section, into force on that date, within the Act's limit (art. 131) of a date set by the King and at the latest 1 January 2027. RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e10","e11","e2","e12"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified.","The rest of art. 132/1 is not in this source. Cross-check 2026-12-08: social-penal-code-2010 art. 132/1 (passage p-003709fc1eb89b6a2cc393ee; future version p-d8fab7e6a3a2eb27b5c68cf8 annotated in force 1 January 2027) punishes each person who presents on a site and does not register with a level 1 sanction, an administrative fine of EUR 80 to 800 under art. 101 (passage p-ff956e1f5040ea3564f20762). Art. 132, first paragraph, 9° to 11° (passage p-b1d77c0e52bdc7abce03cc72) still refers to art. 31sexies § 3, which art. 127 repeals. Current force not certified.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD; quotes keep the extracted characters.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 130 and 131; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified.","Neither liantis-checkinatwork-postponement-2026-09-11 nor rsz-dmfa-check-in-at-work mentions sanctions; the sanction level and fine in Social Penal Code art. 132/1 rest only on the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; advisory opinion, not law): nar-advice-2465-attendance-registration (passages p-9f023fc84b0818ad77c1bd57, p-e01b3160d1def5dbaedfc178, p-ee8fc2c1e72eb88af9e1a09f, p-ee04b3b8141936e8c30f75e0 and p-4285dc389eb540e669b39235) quotes the then art. 132/1 (level 1 sanction), reports the minister's representative saying that level 1 corresponds to an administrative fine, that the fines are in practice mostly imposed on undertakings, and that the amendment should shift responsibility from employer to worker. The Council was divided: worker members read it as a purely technical change with no heavier liability for workers and employer duties kept (provide means, check that registrations happen); employer members said a full rewording of arts. 31bis to 31octies would be needed to shift responsibility. The adopted art. 130 only adds 'at each arrival and each departure'; how inspectors will apply art. 132/1 is not settled by any archived text.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131 and shows no sanction date; the numbering follows from the archived Chamber documents (see the lines of 9 and 10 December 2026). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Unsettled: the amount actually payable is not settled by the archive. social-penal-code-2010 art. 102 (passage p-739c3b86722262f5c7dc1e2f) says 'De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit Wetboek'. That Act of 5 March 1952 and the Act of 16 March 2026 that replaced art. 101 (passage p-a82d57cfa4ba78d7371d4f6a, annotated in force 1 September 2026) are archived; see the following lines. Do not display the fine figures stated here as the payable fine.","Cross-check 2026-12-09 (round L): on the 'Unsettled' line above, from the two Acts it names. social-criminal-law-amendment-act-2026-03-16 art. 21 (passage p-5ed616d21d3cf9c0e780426d) is the replacement of Social Penal Code art. 101 that the consolidated social-penal-code-2010 shows (level 1: administrative fine EUR 80 to 800; level 2: criminal fine EUR 400 to 4,000 or administrative fine EUR 200 to 2,000; level 3: criminal fine EUR 1,600 to 16,000 or administrative fine EUR 800 to 8,000; level 4: criminal fine EUR 4,800 to 56,000 or administrative fine EUR 2,400 to 28,000, besides non-financial penalties). Its art. 2 (passage p-c5d5cfd0758a573963a998bf) replaces 'negentig decimes' by '2,5 opdecimes' in art. 1 of the Act of 5 March 1952, and criminal-surcharges-act-1952-03-05 art. 1 (passage p-ffcd467d4bd7204ab2e43494, Justel text updated to 1 April 2026) now reads that criminal fines are 'met [2,5 opdecimes] verhoogd', annotated W 2026-03-16/16, art. 2, in force 1 September 2026. Social Penal Code art. 102 (passage p-739c3b86722262f5c7dc1e2f) applies those opdeciemen to the Code's administrative fines and requires the decision to state the resulting 'vermenigvuldiging'. Neither Act writes the surcharge as a percentage or multiplier: read as 2.5 tenths of the fine it would give the fine times 1.25 (level 1: administrative fine EUR 100 to 1,000), but that conversion is not stated in the archived texts. Commencement: art. 64 (passage p-439bc5a4d1330db3b847801d) brings arts. 2 and 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force; those Acts are not archived (no source found in the source list for the Criminal Code of 29 February 2024), so the date 1 September 2026 rests only on Justel annotations (header of the amending Act, passage p-8e1f8f4f0c2455479839cf89, and the art. 1 annotation of the 1952 Act), not on an archived legal instrument. Do not display a payable amount as settled. Current force not certified.","Cross-check 2026-12-09 (round M): the commencement point left open in the round L line above is now answered by archived law texts. The Acts of 29 February 2024 introducing Books I and II of the Criminal Code are archived as criminal-code-book-1-introduction-act-2024-02-29 and criminal-code-book-2-introduction-act-2024-02-29 (Justel texts updated to 2 April 2026). Book I art. 38 (passage p-f0803676ea34e8a468ce19c1) reads 'Deze wet treedt in werking [op 1 september 2026]', the date inserted by the Act of 30 March 2026, art. 252, with exceptions only for Criminal Code arts. 42 and 46 and certain paragraphs of arts. 47, 48, 49 and 57; Book II art. 119 (passage p-ce2ef0664a868b7435acb04e) reads 'Deze wet treedt in werking [op 1 september 2026]', inserted by the Act of 30 March 2026, art. 253. Read with social-criminal-law-amendment-act-2026-03-16 art. 64 (passage p-439bc5a4d1330db3b847801d), arts. 2 and 21 of the Act of 16 March 2026 (the '2,5 opdecimes' and the replaced Social Penal Code art. 101 amounts) take effect on 1 September 2026 on these archived texts; the date no longer rests on Justel annotations only. The Act of 30 March 2026 that inserted those dates is archived, see the next line. The multiplier is still not stated: no archived text writes '2,5 opdecimes' as a percentage or factor. Book I art. 78 (passage p-2c025f9cf55afa75c207eb8e) multiplies the fines of special criminal laws whose penalty is not described as a level 1 to 8 by 8, and applies the opdeciemen of the Act of 5 March 1952 only to facts before the Code's commencement; whether art. 78 reaches the Social Penal Code's own sanction levels, or its administrative fines, is not stated in the archived texts. Do not compute or display a payable amount. Current force not certified.","Cross-check 2026-12-09 (round N): the Act of 30 March 2026 is archived as criminal-code-harmonisation-act-2026-03-30-ii (Justel text, Act of 30 March 2026 harmonising the statutory provisions of Justice with the Criminal Code of 29 February 2024 II, published 2 April 2026). Art. 252 (passage p-82f93da23d70421128814fe3) replaces, in art. 38, first paragraph, of the Act of 29 February 2024 introducing Book I, the words 'twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad' by 'op 1 september 2026'; art. 253 (passage p-7a567d8a5cccb5ea499242aa) does the same in art. 119 of the Act introducing Book II. This confirms the 1 September 2026 date from the amending act itself. Its art. 260 (passage p-2f450eb4081d519fbb0c02ac) brings the act into force on the commencement date of Books I and II, except chapters 44 to 49 (which contain arts. 252 and 253) and art. 254; the commencement of those excepted provisions is in art. 261, see the next line. The multiplier and the reach of Book I art. 78 remain open as stated above. Do not compute or display a payable amount. Current force not certified.","Cross-check 2026-12-09: art. 261 of criminal-code-harmonisation-act-2026-03-30-ii (passage p-556916083d80ee6504a7be6c) reads 'Hoofdstukken 44 tot 49 en artikel 261 treden in werking op de dag die volgt op de datum van de publicatie van deze wet.' The act was published on 2 April 2026 (Justel header), so arts. 252 and 253 took effect on 3 April 2026, which matches the Justel annotations in the Acts introducing Books I and II. The commencement of the provisions that insert 'op 1 september 2026' is therefore stated in the act itself. Current force not certified.","Cross-check 2026-12-09: three archived provisions bear on the reach of Book I art. 78 and are not mentioned above. social-criminal-law-amendment-act-2026-03-16 art. 2, 3° (passage p-c5d5cfd0758a573963a998bf) inserts in art. 1 of the Act of 5 March 1952 that art. 78, § 1, second paragraph applies 'voor de bijzondere wetten en reglementen die geen strafniveau bepalen'; its art. 24 inserts Social Penal Code art. 101/3, which equates the Code's levels 2 and 3 with level 1 and its level 4 with level 3 of the Criminal Code for the application of Book I; and Social Penal Code art. 102 (passage p-739c3b86722262f5c7dc1e2f) refers for administrative fines to 'artikel 1, eerste lid' of the 1952 Act, the paragraph that holds the 2.5 opdecimes. These point towards the 2.5 opdecimes, not the multiplication by 8, for the Social Penal Code, but no archived text says so in terms, and none states the multiplier. The only archived text on the arithmetic is guidance for the earlier regime (fps-employment-basic-safety-training-faq, passage p-b834f2e416b68acac4200dbb: times 8 in 2023, times 10 from 1 February 2026). Unsettled; do not compute or display a payable amount. Current force not certified.","Cross-check 2026-12-09 (law and parliamentary documents; social-penal-code-aggravation-act-2025-12-19, chamber-doc-56-1373-001 to -004): this narrows the 'Unsettled' multiplier point above. Law: the Act of 19 December 2025 art. 2 (passage p-bb94911432f8080c435524d0) replaced 'zeventig' by 'negentig' in art. 1 of the Act of 5 March 1952, in force under its art. 6 (passage p-f41f154089c7bf345ae6da53) on the first day of the month after ten days from the day after publication; Justel gives publication on 30 December 2025 and commencement on 1 February 2026 (passage p-896b7e4c44bf199b92deda4b). The Act of 16 March 2026 art. 2 then replaced 'negentig decimes' by '2,5 opdecimes' (Gazette copies social-criminal-law-amendment-act-2026-03-16-gazette-nl passage p-76e0edef65b72959877512c9 and -gazette-fr passage p-979bd600fe4d5bc508228099 agree with the Justel copy) and did not amend Social Penal Code art. 102 or 103. Not law but explicit: the memorandum (chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218) says the 2.5 opdecimes mean 'de bedragen met 1,25 worden vermenigvuldigd', and the minister (chamber-doc-56-1373-002-social-penal-code-report passages p-7c1eeb0c5b98255fac3af47f, p-974015060c968671e03cd479) says 90 opdeciemen correspond to factor 10 from 1 February 2026 and that 2.5 opdeciemen add 25 % to amounts already multiplied by 8; the Council of State's proposal to write times ten into arts. 101 and 101/1 and repeal art. 102 (passages p-16406afd660d766fdfd4b11c, p-b989d40f4018b0580352cce5) was not followed. On that reading the level 1 administrative fine of EUR 80 to 800 becomes EUR 100 to 1,000 with surcharge from 1 September 2026. The factor is stated only in parliamentary documents, not in an Act; the rule for facts before 1 February 2026 or before 1 September 2026 is not in the adopted text (the memorandum's '8 april 2026' is superseded). Bill against adopted law: the bill read 'zeventig decimes' (passage p-99fe9de7b0954a934f8ee08b), the adopted text and the Act 'negentig decimes' (chamber-doc-56-1373-003-social-penal-code-text-adopted passage p-9bc887db5fcfb69012ccd3c9). Do not display a payable amount as settled. Current force not certified.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-10 (law; subcontracting-act-2024-05-15 art. 45, passage p-d65a1f4731be8238e6669c1e; Justel header p-1c1034a374b5e7dd7bf7ee48): the Act of 15 May 2024 art. 45 replaced Social Penal Code art. 101, and Justel gives that Act as in force on 1 July 2024 (published 21 June 2024). Its amounts, before surcharges, applied until art. 101 was replaced again from 1 September 2026: level 1 is an administrative fine of EUR 10 to 100. With seventy decimes (times 8, until 31 January 2026) that is EUR 80 to 800, and with ninety decimes (times 10, from 1 February to 31 August 2026) EUR 100 to 1,000 (own arithmetic), the same as the amounts from 1 September 2026 with 2,5 opdecimes if these are read as times 1.25, as the memorandum reads them (chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218); that factor too is stated only in parliamentary documents. The Cross-check 2026-12-09 line on the Acts of 19 December 2025 and 16 March 2026 above gives no range for the period before 1 September 2026; this line adds it from the text of art. 45. Multiplying by 8 and by 10 reads the decimes as tenths (1 + 70/10, 1 + 90/10), which the minister states in chamber-doc-56-1373-002-social-penal-code-report passages p-7c1eeb0c5b98255fac3af47f and p-974015060c968671e03cd479; no Act states the factor. Which version applies to a given infringement (the time of the facts or of the decision) is not settled by these texts. Do not display a payable amount as settled. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are archived. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). Art. 130 of document 037 has the wording of art. 130 of the Act (passage p-f7a1a6dec8af4551c2b74058). These documents show the chain from bill to Act; they change no rule."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-b279b0d240c651b857093dd1","quote":"worden de woorden \"en dagelijks registreert op de bouwplaats\" vervangen door de woorden \"op de bouwplaats registreert bij elke aankomst en elk vertrek\""},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-06a50aa47a73d628a4081a40","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-06a50aa47a73d628a4081a40","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-d8fab7e6a3a2eb27b5c68cf8","quote":"Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van\nvoormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats"},{"id":"e10","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e12","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10","e11","e3","e12"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit (art. 131) of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a

- inputSha256: `be07cc6b474b7c86c7159a8b2b85ed0f3fb97d985b0bdfe947bc317f98c7833e`
- dependencyDigests: `{"lk-35dba91e-200a-4627-ae4d-00bff61477f4": "e00b5f9866e2ec60f97cccb676bff42ab3aaffaee9f76384849c645751ee7302"}`
- passages: royal-decree-2014-02-11/p-7bc664e431a39245ef83bc88 (context), royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (cited), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a","kind":"obligation","title":"Royal decree 11 February 2014 art. 15: on registration-scope sites (works of at least EUR 500,000 excl. VAT), the notifying contractor ensures principal, architects, control management and coordinator can register","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-f912da2f754f71af75f9143b","quote":"De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-f912da2f754f71af75f9143b","quote":"in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-f912da2f754f71af75f9143b","quote":"Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Contractor obliged to give the notification (declaration of works). The royal decree does not define the term; read here as the contractor who must make the declaration under art. 30bis of the Act of 27 June 1969, whom Welfare Act art. 31bis, § 1, last paragraph, assimilates with execution site management for the presence-registration section.","evidenceIds":["e1","e5"]},"action":{"text":"Make sure the principal, the public authority's representative in a public contract, design site management, site management for control of execution and the safety and health coordinator hold a registration means compatible with the on-site device; otherwise provide one or contractually provide that the contractor will register them by another automatic method.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only on temporary or mobile construction sites where works with a total amount excluding VAT of at least EUR 500,000 are executed (Welfare Act art. 31bis, § 2; the King can change the amount). Art. 15 executes art. 31sexies, § 2, which belongs to that section.","evidenceIds":["e4"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the registration section of the Welfare Act, and so this duty that executes its art. 31sexies, § 2, does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"From 1 January 2027, where the registration means used on the site is the online application of social security, Welfare Act art. 31sexies, § 2, last paragraph (inserted by the Programme Act of 30 May 2026, art. 127) requires every person presenting at the site to hold a registration means of their own, by derogation from the preceding paragraphs of § 2; whether this displaces the duty of art. 15 in that case is not settled by the texts read.","evidenceIds":["e6","e7"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","From 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; how far that derogation displaces the duty of art. 15 to make sure the principal, site management and coordinator hold a compatible means is not settled by the texts read. Art. 15 itself is not amended by the royal decree of 16 September 2026.","LR5 improvement 2026-12-10: added the EUR 500,000 scope condition (Welfare Act art. 31bis, § 2, e4) with a DEPENDS_ON edge to lk-35dba91e-200a-4627-ae4d-00bff61477f4, stated in the actor that the notifying contractor is read as the contractor declaring under art. 30bis (art. 31bis, § 1, last paragraph, e5; the decree does not define the term), and added a timing claim for the 2027 derogation of art. 31sexies, § 2, last paragraph (e6, e7).","LR5 improvement 2026-12-10: corrected the action's list of persons: art. 15 names design site management and site management for control of execution ('de bouwdirectie belast met de controle op de uitvoering'), not execution site management, which art. 31bis, § 1, last paragraph assimilates with the notifying contractor itself."],"relationships":[{"type":"DEPENDS_ON","target":"lk-35dba91e-200a-4627-ae4d-00bff61477f4","evidenceIds":["e4"],"note":"Art. 15 executes art. 31sexies, § 2 of the Welfare Act, whose presence-registration section applies only to sites within the EUR 500,000 threshold of art. 31bis, § 2."}]}
```

## lk-cbb0edbb-19cd-4d64-be28-8eca53a05867

- inputSha256: `078cf11026c57bf5cc2697fad2bd464f375d26c1cd5a9243ebcdc4c7216a5cff`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-e6cfced2d1f894c91208feea (context), social-security-act-1969/p-fe024510a0909936d99ca467 (cited), social-security-act-1969/p-a7e18fd24956c6c51363b5c3 (cited), social-security-act-1969/p-feac0d03323e0caa0d8c9ae8 (cited), social-security-act-1969/p-a1cb29c9029b47b6918367b5 (context), social-security-act-1969/p-e83c0dd31932819cba7558be (cited), social-security-act-1969/p-0aebb1c26b50c28193ee1e49 (context), rsz-royal-decree-1969/p-a11574d2149afa86f0c4430f (cited), rsz-royal-decree-1969/p-e7ec5903e267bdeccab0c18c (cited), rsz-royal-decree-1969/p-698cba040adab6341618b842 (context), rsz-royal-decree-1969/p-1bb61bc59121d1554434762b (context), rsz-royal-decree-1969/p-5a267ed9c0bc49212df1983b (cited), rsz-royal-decree-1969/p-ec942b7da81af09616be6777 (context), rsz-royal-decree-1969/p-f6f8a621b9d2a6b068702a36 (context), rsz-royal-decree-1969/p-dee9fd1eab471f384e1abc6b (cited), rsz-royal-decree-1969/p-2a6f55279e40b70f33866d67 (cited), rsz-royal-decree-1969/p-eead89272e228e6c6b0d3644 (cited), rsz-royal-decree-1969/p-27ffd6e583844bf4c8371f00 (cited), social-security-act-1969/p-46dd4b219708563ffe8f0b0e (cited), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context), social-security-act-1969/p-58cc8af3febf3c6524c54455 (context), social-security-act-1969/p-a5d29f41a79dbbed065ad32a (cited), social-security-act-1969/p-4f568d5f42ba6f9e2bd405d3 (context), social-security-act-1969/p-d6bd5e408c81ee62e8c45c35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbb0edbb-19cd-4d64-be28-8eca53a05867","kind":"definition","title":"Act of 27 June 1969 applies to employees and employers bound by an employment contract, within its territorial scope (arts. 1, § 1, and 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"Deze wet vindt toepassing op de werknemers en de werkgevers die door een arbeidsovereenkomst zijn verbonden."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"a) de [1 leerlingen]1;"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a7e18fd24956c6c51363b5c3","quote":"Deze wet is evenmin van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"b) de personen tot wie de Koning deze toepassing in uitvoering van artikel 2,"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de toepassing van deze wet uitbreiden tot de personen die, zonder door een arbeidsovereenkomst te zijn verbonden, tegen loon arbeidsprestaties onder het gezag van een ander persoon verrichten"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de toepassing van deze wet tot een of meer van de bij artikel 5 opgesomde regelingen beperken"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de bijzondere toepassingsmodaliteiten vastleggen, waarbij van zekere bepalingen van deze wet wordt afgeweken"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"onder de voorwaarden die Hij bepaalt, aan de toepassing van deze wet onttrekken de categorie"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-dee9fd1eab471f384e1abc6b","quote":"Aan de toepassing van de wet worden onttrokken, de werknemers die occasionele arbeid verrichten"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-2a6f55279e40b70f33866d67","quote":"Aan de toepassing van de wet worden onttrokken de werknemers die arbeidsprestaties verrichten in het kader van een PWA-arbeidsovereenkomst"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"Aan de toepassing van de wet worden onttrokken voor zover de bedoelde betrekking in de loop van een kalenderjaar 25 arbeidsdagen niet overschrijdt"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-feac0d03323e0caa0d8c9ae8","quote":"<W 2020-12-24/08, art. 45, 078; Inwerkingtreding : 01-01-2021>"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"<W 2013-11-11/01, art. 2, 048; Inwerkingtreding : 01-10-2013>"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-dee9fd1eab471f384e1abc6b","quote":"<KB 1987-08-24/30, art. 1, 018; Inwerkingtreding : 01-10-1987>"},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-2a6f55279e40b70f33866d67","quote":"<Ingevoegd bij KB 1999-06-13/53, art. 1; Inwerkingtreding : 01-01-2000>"},{"id":"e21","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"<KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>"},{"id":"e22","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"2° de [1 Vlaamse Radio- en Televisieomroep (VRT)]1"},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"In afwijking van het eerste lid, worden de werkgevers en de werknemers bedoeld in 1° en 3° tot en met 7° van het eerste lid onttrokken aan de toepassing van de wet, voor zover de bedoelde betrekking in de loop van een kalenderjaar niet meer dan:"},{"id":"e25","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"1° 300 uren overschrijdt, met een kwartaalplafond overeenstemmend met 190 uren tijdens het derde kwartaal en 100 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers"},{"id":"e26","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"2° In afwijking van de bepaling onder 1°, 450 uren overschrijdt, met een kwartaalplafond overeenstemmend met 285 uren tijdens het derde kwartaal en 150 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers voor de activiteiten die verband houden met de sportinitiatie of sportactiviteiten"},{"id":"e27","sourceId":"rsz-royal-decree-1969","passageId":"p-27ffd6e583844bf4c8371f00","quote":"Dit artikel is alleen toepasselijk zo de werkgever vóór elke tewerkstelling ervan aangifte doet bij de [3 Rijksdienst voor Sociale Zekerheid]3."},{"id":"e28","sourceId":"rsz-royal-decree-1969","passageId":"p-a11574d2149afa86f0c4430f","quote":"(5)<KB 2021-12-23/09, art. 1, 224; Inwerkingtreding : 01-01-2022>"},{"id":"e29","sourceId":"social-security-act-1969","passageId":"p-a5d29f41a79dbbed065ad32a","quote":"Europese verordeningen of internationale overeenkomsten die onder meer betrekking hebben op de sociale zekerheid en waar België door gebonden is"},{"id":"e30","sourceId":"social-security-act-1969","passageId":"p-a5d29f41a79dbbed065ad32a","quote":"en artikel 13, tweede lid, van de wet van 17 juli 1963 betreffende de overzeese sociale zekerheid"},{"id":"e31","sourceId":"social-security-act-1969","passageId":"p-a5d29f41a79dbbed065ad32a","quote":"is deze wet van toepassing op de werknemers die in België in dienst zijn van een in België gevestigde werkgever of verbonden zijn aan een in België gevestigde exploitatiezetel."},{"id":"e32","sourceId":"social-security-act-1969","passageId":"p-46dd4b219708563ffe8f0b0e","quote":"Deze wet vindt eveneens toepassing op de personen die over een kunstwerkattest beschikken of reeds beschikt hebben"},{"id":"e33","sourceId":"social-security-act-1969","passageId":"p-46dd4b219708563ffe8f0b0e","quote":"In dat geval wordt de opdrachtgever als de werkgever beschouwd"},{"id":"e34","sourceId":"social-security-act-1969","passageId":"p-46dd4b219708563ffe8f0b0e","quote":"De kunstwerker maakt enkel gebruik van deze bepaling indien hij vrijwillig kiest voor de toepassing ervan in zijn professionele relaties met een opdrachtgever."},{"id":"e35","sourceId":"social-security-act-1969","passageId":"p-a5d29f41a79dbbed065ad32a","quote":"<W 2022-12-05/06, art. 4, 087; Inwerkingtreding : 01-01-2021>"},{"id":"e36","sourceId":"social-security-act-1969","passageId":"p-46dd4b219708563ffe8f0b0e","quote":"<W 2022-12-16/09, art. 18, 091; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"Employees and employers bound by an employment contract.","evidenceIds":["e1"]},"action":{"text":"The Act of 27 June 1969 (social security of employees) applies to them, within the territorial scope of art. 3.","evidenceIds":["e1","e31"]},"conditions":[{"text":"Territorial scope (art. 3): without prejudice to the European regulations and international agreements on social security that bind Belgium, and to art. 13, second paragraph, of the Act of 17 July 1963 on overseas social security, the Act applies to workers employed in Belgium in the service of an employer established in Belgium or attached to an operating seat established in Belgium. Which State's legislation applies to posted or cross-border workers follows first from those regulations and agreements, which were not analysed here.","evidenceIds":["e29","e30","e31"]},{"text":"Apprentices are treated as employees and the persons employing apprentices as employers; the King defines apprentices.","evidenceIds":["e2"]},{"text":"Also treated as employees are the persons to whom the King extends the Act under article 2, § 1, 1° (persons who, without an employment contract, work for pay under another person's authority or in similar conditions), and as employers the persons the King designates under that provision.","evidenceIds":["e4","e5"]},{"text":"Art. 1bis extends the Act to persons who hold or have held an artwork attestation (kunstwerkattest) and who, without an employment contract because the element of authority is missing, carry out artistic activities for pay on the order of a natural or legal person; that client then counts as the employer. It applies only where the art worker voluntarily chooses it (§ 2), and §§ 3 to 5 exclude some cases (for example activities for family events).","evidenceIds":["e32","e33","e34"]}],"exceptions":[{"text":"Art. 1, § 4, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date. Further exclusions in art. 1, §§ 2 and 3 (merchant seamen, certain physicians) were not analysed.","evidenceIds":["e3","e22"]},{"text":"Under article 2, § 1, 2° to 4°, the King may, for categories of workers He determines, limit the Act to one or more of the schemes listed in article 5, set special rules derogating from the Act, or withdraw from the Act workers in ancillary or essentially short-term employment and their employers. The royal decree of 28 November 1969 (rsz-royal-decree-1969) uses these powers, among others: art. 17bis withdraws students under a student employment contract (title VII of the Act of 3 July 1978) for up to 650 declared hours of student work per calendar year during periods of non-compulsory attendance at educational institutions, provided the employer declared them in Dimona (art. 7 of the royal decree of 5 November 2002); art. 4 limits the Act for apprentices to the annual-holiday scheme until 31 December of the year they turn 18; arts. 16 and 16bis withdraw occasional household work and PWA (local employment agency) work; art. 17 withdraws certain listed employment, only if the employer declares it to the RSZ before each employment (§ 2): for the public broadcasters (§ 1, first paragraph, 2°) up to 25 working days per calendar year, and for the other listed categories (1° and 3° to 7°, for example socio-cultural and sports activities) since 1 January 2022 up to 300 hours per calendar year with one or more employers (at most 190 hours in the third quarter and 100 hours in each other quarter), or up to 450 hours (at most 285 and 150 hours) for activities connected with sports initiation or sports activities. This list is not complete: other articles of that decree and other instruments were not analysed (see also lk-e29db205-87ed-497b-b1dc-45c80714fc41 and lk-6d677893-398b-49d7-bfc4-69ba690ffaf4).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e23","e24","e25","e26","e27","e28"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Scope only. Whether a given worker is an employee (authority test, assimilations under art. 2 and royal decrees) was not assessed, nor which State's social security legislation applies to a posted or cross-border worker under European regulations or international agreements.","LR5 improvement 2026-12-12: added the assimilations of article 1, § 1, 1° b) and 2° b), and an exception for the King's powers under article 2, § 1, 2° to 4°, with the uses made of them in the royal decree of 28 November 1969 (students up to 650 declared hours under art. 17bis, apprentices limited to annual holidays under art. 4, arts. 16, 16bis and 17); the decree's conditions for each withdrawal were not analysed in full, the excluded categories listed are not exhaustive, and contributions owed under other instruments for withdrawn workers (for example a solidarity contribution on student work) were not assessed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e28","e35","e36"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 17bis, Art. 1, Art. 1bis, Art. 2, Art. 3, Art. 4, Art. 16, Art. 16bis, Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa

- inputSha256: `6cb89faf0045c1c6d44317eb301ffa526316d7a6f9a7fd1d6ae2d195969f3156`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0e12552061c601bb9ce167ed (context), wellbeing-at-work-code-2017/p-3d60d2d9bd035017904681f4 (cited), wellbeing-at-work-code-2017/p-326a95144945babc1fb4d3fa (cited), wellbeing-at-work-code-2017/p-0c107c1f71e1ccd68ad25317 (context), wellbeing-at-work-code-2017/p-d695d723f611a7a35a610896 (cited), wellbeing-at-work-code-2017/p-f3a0737f90dc168cbe7e7a5f (context), wellbeing-at-work-code-2017/p-6a265891010b9db39986dbd0 (context), wellbeing-at-work-code-2017/p-538795181998a6098038782f (cited), wellbeing-at-work-code-2017/p-5edc8734f9585ff1761b990a (context), wellbeing-at-work-code-2017/p-5489b82b46e1c1f2f1b16c14 (context), wellbeing-at-work-code-2017/p-59171ac552a6ae8a1925a868 (cited), wellbeing-at-work-code-2017/p-e4095f4f9745bb80b9ff78af (context), wellbeing-at-work-code-2017/p-d7d50bbe2c15f55a80937e46 (context), wellbeing-at-work-code-2017/p-5256ed95a5ec06153b572a60 (cited), wellbeing-at-work-code-2017/p-404d345fd16acbe23eedcf45 (context), wellbeing-at-work-code-2017/p-de461527ff030cc0d5f9a92b (context), wellbeing-at-work-code-2017/p-bef61f793356aa137274f7af (cited), wellbeing-at-work-code-2017/p-9ede12bc7b82b80db8e001f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa","kind":"obligation","title":"Workers hired for a safety function, heightened-vigilance function or specific-risk activity, or moved to one in which they were not previously employed, need a prior health assessment, decided before they actually start (possibly as the last recruitment step before the contract), and a periodic assessment after 12 months, unless the risk analysis made with the occupational physician and submitted to the Committee shows health surveillance is not necessary (Code arts. I.4-3, § 2, I.4-25 and I.4-26)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"De werkgever onderwerpt de volgende werknemers aan een voorafgaande gezondheidsbeoordeling :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"de werknemers die in dienst worden genomen om te worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"waarin zij voorheen niet waren tewerkgesteld"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"De bepaling van het eerste lid, 2"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"vooraleer de werknemer effectief tewerkgesteld wordt in de desbetreffende functie of aan de desbetreffende activiteit;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"voor zover deze gezondheidsbeoordeling de laatste stap is in de procedure van werving en selectie"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"worden in elk geval na 12 maanden aan een periodieke gezondheidsbeoordeling onderworpen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"is niet van toepassing indien de wijziging van functie het gevolg is van de toepassing van de bepalingen van hoofdstuk VI van deze titel."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"Vervolgens geldt de vastgelegde frequentie in functie van het risico zoals bedoeld in bijlage I.4-5."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"mag de in artikel I.4-25 bedoelde kandidaten en werknemers vrijstellen van alle of een deel van de handelingen die deel uitmaken van de voorafgaande gezondheidsbeoordeling indien zij deze onlangs hebben ondergaan, mits :"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"hij in kennis wordt gesteld van het resultaat van deze handelingen;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"de tijdspanne die verstreken is sinds de uitvoering van die handelingen niet groter is dan het tijdsverloop tussen de periodieke gezondheidsbeoordelingen die worden voorzien voor de werknemers die een gelijkaardige werkpost bezetten of een gelijkaardige activiteit met welbepaald risico uitoefenen en onderworpen zijn aan het gezondheidstoezicht."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"de werknemers die in dienst zijn en aan wie een andere functie wordt toegewezen in de onderneming of inrichting, waardoor zij worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico, waarin zij voorheen niet waren tewerkgesteld of waardoor zij voor het eerst in dergelijke functie of aan dergelijke activiteit worden tewerkgesteld."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-538795181998a6098038782f","quote":"HOOFDSTUK VI. [1 - Werkhervatting voor arbeidsongeschikte werknemers]1"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-538795181998a6098038782f","quote":"<KB 2022-09-11/03, art. 5, 020; Inwerkingtreding : 01-10-2022>"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"De preventieadviseur-arbeidsarts start een re-integratietraject op om de werkhervatting van een arbeidsongeschikte werknemer te faciliteren"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5256ed95a5ec06153b572a60","quote":"HOOFDSTUK V. - De beslissing van de [1 preventieadviseur-arbeidsarts]1 betreffende de beoordeling van de gezondheid"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bef61f793356aa137274f7af","quote":"Het gezondheidstoezicht van werknemers is niet verplicht wanneer uit de resultaten van de risicoanalyse die uitgevoerd is in samenwerking met de"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bef61f793356aa137274f7af","quote":"blijkt dat dit niet nodig is."},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bef61f793356aa137274f7af","quote":"Over de betwistingen die kunnen voortvloeien uit de toepassing van de bepalingen bedoeld in"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bef61f793356aa137274f7af","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Subject to a prior health assessment the workers hired to work in a safety function, a heightened-vigilance function or an activity with a specific risk, and workers already employed who are assigned another function in the undertaking by which they work in such a function or activity in which they were not previously employed, or by which they work in such a function or activity for the first time. A worker who moves from one such function or activity to another in which that worker was not previously employed is therefore included.","evidenceIds":["e2","e3","e17"]},"exceptions":[{"text":"Health surveillance is not mandatory where the results of the risk analysis, carried out in cooperation with the prevention adviser-occupational physician and submitted to the Committee for prior advice, show that it is not necessary (art. I.4-3, § 2). Disputes about this are decided by the physician social inspector of the General Directorate TWW (§ 3). Flie must not infer this exception; it follows from the employer's documented risk analysis.","evidenceIds":["e22","e23","e24"]},{"text":"The internal-transfer rule (art. I.4-25, § 1, first paragraph, 2°) does not apply where the change of function results from the application of chapter VI of title 4, on the return to work of workers unfit for work (heading 'Werkhervatting voor arbeidsongeschikte werknemers' since 1 October 2022, arts. I.4-71/1 and following, including the reintegration trajectory of art. I.4-73). A change of function that only follows a decision or recommendation of the occupational physician under chapter V (arts. I.4-45 to I.4-71) is not named in this exemption.","evidenceIds":["e4","e9","e18","e19","e20","e21"]},{"text":"The occupational physician may exempt the candidates and workers of art. I.4-25 from all or part of the acts of the prior assessment that they recently underwent, provided he is informed of their results and the time since they were performed does not exceed the interval between periodic assessments for workers in a similar post or similar specific-risk activity (art. I.4-28). The exemption is the physician's decision; Flie should record the outcome, not infer an exemption.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"The physician decides and informs worker and employer before the worker actually starts in the function (or before the change of function takes effect); the assessment may precede the contract when it is the last step of recruitment and the contract is concluded subject to the decision.","evidenceIds":["e5","e6"]},{"text":"Workers who had a prior assessment get a periodic assessment after 12 months in any case, then at the frequency of annex I.4-5; § 2 from the royal decree of 14 May 2019, in force 21 June 2019.","evidenceIds":["e7","e8","e10"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which functions are safety or vigilance functions or specific-risk activities follows the employer's risk analysis and Code definitions not read here. The content of the assessment (art. I.4-27) is medical and was not proposed. Flie could hold the due date and the physician's outcome, not medical data.","LR5 improvement 2026-12-10: the art. I.4-28 exemption by the occupational physician (recent prior-assessment acts, results known, within the periodic interval for similar posts) was added as an exception with evidence e11-e13.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e14","e15","e16","e25"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-3, Art. I.4-25, Art. I.4-26, Art. I.4-28. An earlier wording may have applied before this date. Chapter VI, to which Art. I.4-25 refers, has had its present heading since 1 October 2022; its earlier content is not covered here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b

- inputSha256: `480192986635fb7c4a7796e3b71657ee1ad2d43edb158fa83d76dfdf2ed52b66`
- dependencyDigests: `{"lk-35dba91e-200a-4627-ae4d-00bff61477f4": "e00b5f9866e2ec60f97cccb676bff42ab3aaffaee9f76384849c645751ee7302"}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b","kind":"obligation","title":"Royal decree 11 February 2014 art. 16, first sentence: on registration-scope sites (works of at least EUR 500,000 excl. VAT), each person of Welfare Act art. 31sexies § 2 contractually informs its co-contractor of the registration means that may be used on the site","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Art. 16. Elke in artikel 31sexies"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Each person referred to in art. 31sexies § 2 of the Welfare Act, that is the persons responsible for delivering the registration means: the employer (for its employees); the construction management in charge of execution, the contractor or the subcontractor that engages a self-employed person (for that person); and, for other persons, whoever the King designates.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Informs its co-contractor, by contract, of the types of registration means referred to in art. 3 that may be used on the site.","evidenceIds":["e1"]},"conditions":[{"text":"Only on temporary or mobile construction sites where works with a total amount excluding VAT of at least EUR 500,000 are executed (Welfare Act art. 31bis, § 2; the King can change the amount). Art. 16 executes art. 31sexies, § 2, which belongs to that section; on a site below the threshold the section, and so this duty, does not apply.","evidenceIds":["e6","e2"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the registration section of the Welfare Act, and so this duty that executes its art. 31sexies, § 2, does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e10","e11","e12","e13","e14"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Item numbers in the quote are partly lost to character encoding in the archived extraction; read from the visible text. Research proposition only, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","From 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; art. 16 implements § 2, so how its duty to inform co-contractors applies where the online application is the means is not settled by the texts read. Art. 16 itself is not amended by the royal decree of 16 September 2026.","Split from lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4 after independent review: this record keeps only the duty to inform co-contractors (art. 16, first sentence); the requirement on the registration device is lk-79d6267b-5dee-412a-9b15-7b8944f007d2. The persons of art. 31sexies § 2 are named from the archived consolidated Welfare Act; the Welfare Act text read is from the consolidation updated to 1 June 2026.","LR5 improvement 2026-12-15: added the EUR 500,000 scope condition (Welfare Act art. 31bis, § 2, e6) to the conditions and title, with a DEPENDS_ON edge to lk-35dba91e-200a-4627-ae4d-00bff61477f4, as for the sibling art. 15 record lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a. Whether the Programme Act of 30 May 2026 or its implementing decree changes the threshold from 2027 was not checked (see lk-35dba91e)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4","evidenceIds":["e1","e2"],"note":"Atomic successor holding the first sentence of art. 16 (duty to inform co-contractors of the usable registration means); the device requirement is split off as lk-79d6267b-5dee-412a-9b15-7b8944f007d2."},{"type":"DEPENDS_ON","target":"lk-35dba91e-200a-4627-ae4d-00bff61477f4","evidenceIds":["e6"],"note":"Art. 16 executes art. 31sexies, § 2 of the Welfare Act, whose presence-registration section applies only to sites within the EUR 500,000 threshold of art. 31bis, § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-25","evidenceIds":["e7","e8","e9"],"note":"25 February 2023 is only the start of the last change to art. 31sexies, § 2, of the Welfare Act, on the advice needed before a royal decree; it does not change the duty recorded here. Art. 16 has applied since 1 April 2014 and the threshold of EUR 500,000 since 1 March 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-efcbca33-67b6-4dd6-be8c-bef67414e55c

- inputSha256: `74ef0c1cadf0e13618ae8ca9eeb5362f54847acac6cd2c607cc213a3af6ba47e`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (cited), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efcbca33-67b6-4dd6-be8c-bef67414e55c","kind":"threshold","title":"RSZ royal decree 1969 art. 19 para. 2, 14deg: gifts are not wage if they take a form allowed for the occasion and stay within its cap: in kind, cash or gift cheques at Saint Nicholas, Christmas or New Year (EUR 40 a year per worker plus EUR 40 per dependent child); only cash or gift cheques for an honorary distinction (EUR 120 a year) or on retirement (EUR 40 per full year of service, total at least EUR 120 and at most EUR 1,000); in kind, cash or payment vouchers on marriage or legal cohabitation (in so far as the amount does not exceed EUR 245)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de geschenken in natura, in speci"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt."},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speci"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"worden niet als loon aangemerkt"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-8363fba96cb38cd32bd592c3","quote":"(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"a) de geschenken in natura, in speci"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"b) de geschenken in speci"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"c) de geschenken in speci"},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering"},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"d) de geschenken in natura, in speci"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR"}],"actor":{"text":"Employer that gives a worker a gift on one of the occasions listed in 14deg, a) to d).","evidenceIds":["e11","e13","e15","e17"]},"action":{"text":"Does not count the gifts of an occasion as wage when they take a form allowed for that occasion and they stay within the cap for that occasion.","evidenceIds":["e1","e3","e4","e5","e6","e9"]},"conditions":[{"text":"Allowed forms per occasion: a) Saint Nicholas, Christmas or New Year: in kind, in cash or as payment vouchers called gift cheques; b) honorary distinction and c) retirement: only in cash or as gift cheques (gifts in kind are not listed); d) marriage or legal cohabitation: in kind, in cash or as payment vouchers.","evidenceIds":["e2","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"The exclusion depends on the cap. a), b) and c) apply 'als ze ... niet overschrijden' (if the gifts do not exceed the amount): gifts of these occasions that exceed the cap do not meet 14deg. d) (marriage or legal cohabitation) is worded differently: 'voor zover het toegekend bedrag geen 245 EUR per werknemer overschrijdt' (in so far as the amount granted does not exceed EUR 245 per worker); the decree does not say in so many words whether, above EUR 245, the whole gift or only the excess is wage (see limitations). Gifts that take a form not listed for their occasion do not meet 14deg. Whether gifts that do not meet 14deg are excluded on another ground is not covered here.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Gift vouchers may be exchanged only at businesses that agreed with the issuer, must have a limited validity and may not be paid out in cash.","evidenceIds":["e7"]}],"timing":[{"text":"Point 14deg as replaced with effect from 1 October 2007; amounts as amended by royal decree of 3 July 2018, in force 1 January 2017 (footnote 9).","evidenceIds":["e8","e10"]}],"quantities":[{"text":"Caps: a) EUR 40 per worker per year plus EUR 40 per year per dependent child; b) EUR 120 per worker per year; c) not more than EUR 40 per full year of service with the employer, 'with a total amount of at least EUR 120 and at most EUR 1,000' (the text says no more on how the minimum applies); d) EUR 245 per worker. For a), b) and c) the gifts must not exceed the cap; for d) the exclusion applies in so far as the amount granted does not exceed EUR 245 (see conditions).","evidenceIds":["e1","e3","e4","e5","e6","e19"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-4df1edfe35f129b667a03ebb holds 14deg, including the temporary 2020-2021 extensions of gift-voucher validity (expired, not covered).","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Quotes are cut before U+FFFD characters ('speci[e]n').","For Flie: out of the product's scope; recorded for payroll context only.","LR5 improvement 2026-12-11: footnote 9 of art. 19 (p-8363fba96cb38cd32bd592c3) read: the current amounts apply from 1 January 2017.","LR5 improvement 2026-12-11: gifts for an honorary distinction or on retirement are covered only in cash or gift cheques, not in kind (14deg, b and c; e13-e16).","Gifts above the cap: the archived decree text does not state how contributions are charged. Reported from the RSZ's DmfA instructions (page 'Geschenken en geschenkcheques'; administrative guidance, not law), not verified in the archive: for the occasions a) to c) contributions are due on the total value when the limits are exceeded, whereas for marriage or legal cohabitation they are due only on the part above EUR 245.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e8","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 19, § 2, 14° (the amounts, footnote 9; the rest of 14° was replaced from 1 October 2007). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8

- inputSha256: `5ec41511b04e02df6b996877a82c29e741d4bf4f3871506e58e0336638acb32e`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), vat-code-art-19/p-39f9713f2bfdd74a3d68b41c (context), vat-code-art-19/p-d540ce2de54f8ddd36a33007 (cited), vat-code-art-19/p-9a19d8caee7feac6d57601db (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","kind":"definition","title":"Scope of the presence registration regime for cleaning and/or maintenance activities (Programme Act 26 December 2022, articles 22-23)","actor":{"text":"Employees and assimilated persons (including posted workers, posted self-employed, trainees, apprentices and self-employed persons and their helpers) working for employers who act as contractor or subcontractor for cleaning and/or maintenance activities, those employers, and contractors and subcontractors.","evidenceIds":["e6","e7","e8"]},"action":{"text":"Chapter applies to these persons at every workplace (immovable property) where cleaning and/or maintenance activities are carried out; a cleaning and/or maintenance activity is one within the meaning of the 1971 joint-committee royal decree that is also work on immovable property under article 19 section 2 of the VAT Code and subject to the article 30bis section 7 declaration, regardless of the joint committee of the performing undertaking.","evidenceIds":["e1","e2","e3","e11"]},"conditions":[{"text":"'Contractor' includes anyone undertaking for a price to carry out or have carried out cleaning/maintenance activities for a principal, the contractor in article 30bis section 7 fifth paragraph a) and b) of the Law of 27 June 1969, and each subcontractor towards later subcontractors; 'subcontractor' covers any level of the chain including making workers available.","evidenceIds":["e4","e5"]},{"text":"The three elements of the definition are cumulative. Work in immovable property in the second element is, under art. 19, § 2, third paragraph, of the VAT Code, building, converting, finishing, fitting out, repairing, maintaining, cleaning and demolishing, in whole or in part, immovable property by nature, and supplying movable property and at once attaching it so that it becomes immovable by nature.","evidenceIds":["e1","e3","e11","e12"]}],"exceptions":[{"text":"Persons providing services to obtain the remuneration under article 90, first paragraph, 1 bis of the Income Tax Code 1992 are excluded from the persons assimilated to employees.","evidenceIds":["e9"]}],"timing":[{"text":"The definition of cleaning and/or maintenance activity in article 22, 2 was replaced by the Law of 5 November 2023 (article 17), in force 3 December 2023 according to the archived annotation.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","The definition depends on external instruments (archived, see the cross-checks below; how they apply to a given activity is not resolved here): article 1 section 1 fifth paragraph of the royal decree of 9 February 1971 (joint committees), article 19 section 2 2 third paragraph of the VAT Code and article 30bis section 7 of the Law of 27 June 1969 and its implementing decree listing activities. Whether a given construction company's work falls under this regime or under the Wellbeing Act construction regime must be checked against those texts.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Cross-check 2026-12-08: the royal decree of 9 February 1971 is archived as joint-committees-royal-decree-1971-02-09 (art. 1, cleaning joint committee, e.g. passage p-e8ae0cc866ad5ae87b0a1f9c; for the fifth paragraph cited by art. 22 see the lines on the paragraph number below); art. 30bis § 7 of the Act of 27 June 1969 is archived in social-security-act-1969 (passage p-d256381376ae461ceb970f84); art. 19 § 2 of the VAT Code is archived as vat-code-art-19 (passage p-d540ce2de54f8ddd36a33007) and defines work in immovable property (see conditions).","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) limits the cleaning registration to activities intended to clean immovable property for a third party whose total amount excluding VAT reaches EUR 30,000 without a subcontractor or EUR 5,000 with one subcontractor, with no threshold for two or more, and says registration is therefore mandatory when a chain declaration is required in the declaration of works; this fits art. 22, 2°, which requires the activity to be subject to a declaration under art. 30bis § 7, read with royal-decree-2007-12-27 art. 31 (passage p-2846003fe10ab52a8ea7e457). Its scope table (passages p-fe9d97a5a9be092557970fc6 and p-1121e86ae98c5c6c83ab8281) lists cleaning before or after renovation works, conventional cleaning of professional buildings and common areas, cleaning for private persons (not service vouchers), window cleaning and some sewer and drain work as in scope, and service-voucher cleaning, cleaning own premises with own staff, pipe inspection, snow clearing and emptying fuel tanks as out of scope. RSZ's classification is guidance and does not replace the definitions of art. 22. Current force not certified.","Difference (unresolved, 2026-12-08): two archived law texts point to different paragraphs of art. 1, § 1 of the royal decree of 9 February 1971 for the cleaning notion: programme-act-2022-12-26 art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) says 'artikel 1, § 1, vijfde lid', and social-security-act-1969 art. 30bis § 7, fifth paragraph, b) (passage p-d256381376ae461ceb970f84, as amended by the Act of 15 May 2024) says 'artikel 1, § 1, zesde lid'. Which paragraph is meant, and whether both refer to the same activities, is not settled by the archived texts.","Cross-check 2026-12-09 (round M): joint-committees-royal-decree-1971-02-09 art. 1, § 1 (passages p-10435762d4155c792932ce97, p-e8ae0cc866ad5ae87b0a1f9c and p-22cbb9da7165a6ebeec5af82, Justel consolidated text) has now been read for the 'vijfde lid' and 'zesde lid' references. The text does not number its paragraphs, and the cleaning committee entry itself runs over several paragraphs. § 1 opens with an introductory sentence (bracketed as changed by the royal decree of 22 November 2022, art. 1) and then lists the committees; counting each committee entry as one paragraph, the cleaning committee is the fifth, after the quarrying, iron, non-ferrous metals and ceramics committees, which fits the Justel note that the royal decree of 10 February 2010 repeals 'lid 6' (the committee for 'gewoon pottengoed in potaarde', listed directly after the cleaning entry) and the '[Lid 7 opgeheven]' placeholder after it. Counting the introductory sentence as a paragraph would make the cleaning entry the sixth. Both references therefore appear to point at the same and only cleaning committee entry of § 1, but which counting each legislator used is not stated in the archived texts; the divergence about the paragraph number noted above stays open. Current force not certified.","Cross-check 2026-12-09 (precision): the opening sentence of § 1 is bracketed as changed by the royal decree of 22 November 2022, art. 1, in force 1 January 2023 (Justel annotation 10 of joint-committees-royal-decree-1971-02-09, passage p-10435762d4155c792932ce97), and both referring provisions are later than that date, so it does not explain the difference. The Justel note in passage p-e8ae0cc866ad5ae87b0a1f9c also says § 1 was amended by a royal decree of 20 September 2009 'waarvan Justel geen kennis heeft', so the consolidated order of paragraphs is not certain. The paragraph number stays open until the Gazette texts are read. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e12","sourceId":"vat-code-art-19","passageId":"p-d540ce2de54f8ddd36a33007","quote":"Voor de toepassing van dit Wetboek wordt verstaan onder werk in onroerende staat het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 22, Art. 23. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07

- inputSha256: `727bb3a42bfd2c0638de7bcc3db71ee82c9e526cc3318fad183cf8caee7b3f44`
- dependencyDigests: `{"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8": "5ec41511b04e02df6b996877a82c29e741d4bf4f3871506e58e0336638acb32e"}`
- passages: programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), social-criminal-law-amendment-act-2026-03-16/p-fe518561b9b366156288bdec (context), social-criminal-law-amendment-act-2026-03-16/p-635972b9950236b8a8a65ea2 (cited), social-criminal-law-amendment-act-2026-03-16/p-5e7e1850bf7d548cee05140b (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07","kind":"deadline","title":"Cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°: workers must register start, end and breaks, and employers/contractors their arrival and departure, at the moment they occur","actor":{"text":"Each natural person under article 23, 1 (employees and assimilated persons) presenting at a cleaning/maintenance workplace; and, under the second paragraph (reworded in 2026), each natural person under article 23, 2 and 3 (employers, contractors, subcontractors) presenting there.","evidenceIds":["e1","e2"]},"action":{"text":"Article 23, 1 persons register the start and end of their activities and their rest breaks; article 23, 2 and 3 persons register their arrival at and departure from the workplace.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"At the moment activities begin and end (workers), or at the moment of arrival and departure (employers/contractors).","evidenceIds":["e1","e2"]},{"text":"The second paragraph was replaced (not inserted) by the Law of 16 March 2026, article 60, in force 11 April 2026 according to the archived annotation; its wording before that Act is not archived.","evidenceIds":["e3","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","The 2026 amendment annotation is from the archived consolidated text; the amending Act of 16 March 2026 is archived and was read (see the cross-check of 2026-12-09). No registration 'before' presence is required by this article; it requires registration at the moment of arrival/start.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says that since 1 September 2024 the IN is registered when the person starts the work and the OUT at the end of the activity, and that rest breaks must also be registered, citing programme-act-2022-12-26 title 4, chapter 1 (passage p-bf2d5860fa9e4739d2bb0668). This matches the archived chapter and settles nothing beyond it. Current force not certified.","Cross-check 2026-12-09 (round L): the amending law named in the 2026 annotation is now archived. social-criminal-law-amendment-act-2026-03-16 (Act of 16 March 2026, Belgian Official Gazette of 1 April 2026, passage p-8e1f8f4f0c2455479839cf89) art. 60 (passage p-635972b9950236b8a8a65ea2) replaces art. 38, second paragraph, of the Programme Act of 26 December 2022 with the wording quoted in this proposition (registration of arrival and departure 'op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats'), and art. 36 (passage p-86b955e0403ba989e51f627b) aligns the level 1 offence of Social Penal Code art. 137/4. Art. 60 is not in the list of art. 64 (passage p-439bc5a4d1330db3b847801d) and the Act sets no date for it; the 11 April 2026 date is the Justel annotation only. Current force not certified.","The second paragraph of art. 38 existed before 2026: social-criminal-law-amendment-act-2026-03-16 art. 60 (passage p-635972b9950236b8a8a65ea2) reads 'Artikel 38, tweede lid, van de programmawet van 26 december 2022, wordt vervangen als volgt'. Art. 36 (passage p-86b955e0403ba989e51f627b) likewise replaces words already present in Social Penal Code art. 137/4, 2°, which the consolidated code annotates as inserted by the Programme Act of 26 December 2022, in force 1 January 2024 (social-penal-code-2010 passage p-4bf3b5a5ab08ff3195a6f141). The duty of employers, contractors and subcontractors to register arrival and departure therefore predates 2026; the Act of 16 March 2026 reworded it. The wording of art. 38, second paragraph, before that Act is not archived. Current force not certified.","Scope: the chapter applies only to cleaning and/or maintenance activities within the meaning of Programme Act art. 22, first paragraph, 2° (three cumulative elements, see the scope condition and lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); ordinary building maintenance outside that definition is not covered. Art. 23, 1° assimilates other persons to employees, so the workers' duty also reaches persons assimilated to them."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>"},{"id":"e4","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-635972b9950236b8a8a65ea2","quote":"Artikel 38, tweede lid, van de programmawet van 26 december 2022, wordt vervangen als volgt:"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"relationships":[{"type":"DEPENDS_ON","target":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","evidenceIds":["e1"],"note":"The duty applies only at workplaces and for persons within the scope of the chapter, recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8."}]}
```

## lk-ffc013b2-8064-498f-a437-0b4dacf3c525

- inputSha256: `1faca152210082ad3674c33f9c1ed1ee394ba96c2750edb62252221c1881dd33`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-a6f1cf9efffaf50b8edbdd93 (context), programme-act-2022-12-26/p-d806d6b42985933bebc89ba2 (cited), programme-act-2022-12-26/p-70d7191bfc0011badab1e12c (cited), programme-act-2022-12-26/p-6d311cecdd0f71971e2263d6 (cited), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (cited), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-1989-12-22/p-1386ec570b0bed86431693ee (context), programme-act-1989-12-22/p-fb0d4c05eddcce966b496d2d (cited), programme-act-1989-12-22/p-f16afc7718a07d68bc23f3b5 (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffc013b2-8064-498f-a437-0b4dacf3c525","kind":"exception","title":"Presence registration in the RSZ database for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2° can relieve certain part-time worker record-keeping obligations","actor":{"text":"An undertaking applying the presence registration system of article 24 section 1 first paragraph of the Programme Act of 26 December 2022 for part-time workers.","evidenceIds":["e1"]},"action":{"text":"Article 157 first paragraph (keeping a copy or extract of the part-time employment contract) and article 159 third paragraph of the Programme Act of 22 December 1989 do not apply, and the presence registration system can replace the article 160 document of deviations from part-time schedules; for the application of the section of the 1989 Act to which these articles belong, the article 24 section 2 database is assimilated to the article 160 document.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The article 24 presence registration applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e15","e16","e17","e18","e19"]},{"text":"For article 157 first paragraph of the 1989 Act: the data of that first paragraph are stored in the RSZ database of article 24 section 2, and the copy or extract of the part-time contract can be presented electronically to social inspectors without delay on inspection.","evidenceIds":["e1","e5"]},{"text":"For article 159 third paragraph of the 1989 Act: the data of article 159 second paragraph are stored in the RSZ database of article 24 section 2.","evidenceIds":["e2","e6"]},{"text":"For the replacement of the article 160 document (article 164 second paragraph of the 1989 Act): the data of article 164 first paragraph are stored in the RSZ database of article 24 section 2, and, because the replacement applies 'under the conditions referred to above', the conditions a) to d) of article 164 first paragraph are also met: a) for each worker concerned the system holds the worker's identity, per day the start and end of work and the rest breaks, each recorded at the moment work starts and ends and at the start and end of each break, and the period the data relate to; b) it keeps the recorded data for that period and can be consulted by the part-time worker and by the officials supervising that section, under the conditions of article 166; c) the recorded data are kept under the conditions of articles 167 and 168; d) the union delegation can exercise its powers over the system and the recorded data in accordance with collective labour agreement no. 5 of 24 May 1971.","evidenceIds":["e3","e7","e8","e9","e10","e11","e12"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities within its art. 22, 2° are carried out (see the first condition); it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","These provisions amend articles 157, 159, 164 and 169 of the Programme Act of 22 December 1989; read the consolidated 1989 Act (archived as programme-act-1989-12-22) for the obligations being disapplied. Applicability outside the cleaning/maintenance presence registration regime is not established.","Cross-check 2026-12-08: programme-act-1989-12-22 art. 157 (passage p-a2214e8810700ba60336c21a) shows the inserted exemption for undertakings using the art. 24 presence registration with data in the RSZ database, annotated in force 1 January 2024 (arts. 43 to 46 of this Act are likewise annotated in arts. 159, 164 and 169); the 1989 archive notes a text update to 30 December 2022 despite these later annotations. Current force not certified.","Cross-check 2026-12-08: part-time-deviation-control-royal-decree-1990-03-08 art. 1 (passage p-2f8add3f869fffaa15981b2b) sets the content of the article 160 document of the Programme Act of 22 December 1989, on the model annexed to the decree (the annex image is not reproduced in the archive, passage p-0c087fb2bcbde7a45a78364f): application period, date, the worker's name and register number, the worker's signature at the moment each article 161 entry is noted and the employer's signature at least once a week; Justel gives entry into force on 1 May 1990 (title passage p-98c8a2964647bc2ede0fc26c; art. 3, passage p-a6ff9e61e705c876178de8ba). This archived consolidated text is updated only to 30 June 2017 and contains no provision on presence registration, so the replacement of the article 160 document by the RSZ database rests on the Programme Act of 26 December 2022 alone; neither text archived says how the art. 1 signature requirements apply to registrations in the database. Current force not certified.","Cross-check 2026-12-08: the Gazette copy gazette-1990-03-16-part-time-control-decree is registered for manual review with no extracted passages, so the annexed model still cannot be read from an official archive copy. securex-part-time-control-document-form (passages p-e5a06e8558687963971ded40, p-fce720c7cc47a87cf3ef3084; social-secretariat form, not law) reproduces a version of the model, citing the royal decree of 8 March 1990 (Belgian Official Gazette of 16 March 1990): columns for date, name, register number, the deviation (work from/to, break from/to) and the worker's signature, with the employer's signature once a week; it says the document may be replaced by a time-tracking system under conditions it does not state, and keeps it for 5 years. It says nothing about presence registration in the RSZ database, so it does not settle how the art. 24 database replaces the document.","LR5 improvement 2026-12-10: the single condition (storage in the RSZ database) is split per article. The replacement of the article 160 document under article 164 second paragraph of the 1989 Act (inserted by article 45, passage p-6d311cecdd0f71971e2263d6) applies only 'Onder de hierboven bedoelde voorwaarden', so the cumulative conditions a) to d) of article 164 first paragraph (programme-act-1989-12-22 passage p-fb0d4c05eddcce966b496d2d) apply besides storage in the RSZ database; the assimilation of article 169 section 1 (passage p-63bfc0831ceebbe3c3c790cf) is limited to the application of that section of the 1989 Act. How the RSZ database meets conditions b) to d) in practice is not stated in the archived texts."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-d806d6b42985933bebc89ba2","quote":"Het eerste lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-70d7191bfc0011badab1e12c","quote":"Het derde lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-6d311cecdd0f71971e2263d6","quote":"het bij artikel 160 bedoelde document vervangen"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-63bfc0831ceebbe3c3c790cf","quote":"worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-d806d6b42985933bebc89ba2","quote":"bij controle onverwijld in elektronische vorm aan de sociale inspecteurs kan worden voorgelegd."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-70d7191bfc0011badab1e12c","quote":"op voorwaarde dat de gegevens bedoeld in het tweede lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-6d311cecdd0f71971e2263d6","quote":"Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem"},{"id":"e8","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"Een systeem van tijdsopvolging kan het bij artikel 160 bedoelde document vervangen, op voorwaarde :"},{"id":"e9","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"deze gegevens moeten respectievelijk worden opgetekend op het ogenblik dat de prestaties beginnen, dat ze eindigen en bij het begin en einde van elke rustpauze"},{"id":"e10","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"kan worden geraadpleegd door de deeltijdse werknemer, alsook door de ambtenaren die met het toezicht op de uitvoering van deze afdeling belast zijn, onder de voorwaarden voorgeschreven bij artikel 166"},{"id":"e11","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"dat de opgetekende gegevens worden bewaard onder de voorwaarden voorgeschreven bij de artikelen 167 en 168"},{"id":"e12","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"dat de vakbondsafvaardiging in de mogelijkheid gesteld wordt om"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e14","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"<W 2017-03-05/03, art. 62, 028; Inwerkingtreding : 01-10-2017>"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e13","e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 44, Art. 45, Art. 46, Art. 164. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fff87989-8275-4cd8-a142-e807c5cdade3

- inputSha256: `cb31d74f04216b05c96ed67f4bb8ed6d3e37753f784aaa02058296997841b131`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-85048cb9293701581ed907fe (context), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (cited), royal-decree-2014-02-11/p-776dd9685320bc18838c81e8 (context), programme-act-2022-12-26/p-07c15ba6bd7cd876368ff73a (context), programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (cited), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fff87989-8275-4cd8-a142-e807c5cdade3","kind":"obligation","title":"Royal decree 11 February 2014 art. 12: contractual reminder to subcontractors of the registration duty","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"de artikelen 28 en 32 van de Verordening (EU) 2016/679"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-824bdc24b496b64eb80dec5e","quote":"<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Each contractor or subcontractor that engages a subcontractor on a site within the scope of presence registration.","evidenceIds":["e1","e5"]},"action":{"text":"Contractually point out to its subcontractors their duty to register all presence data actually and correctly and transmit them to the database, referring to arts. 28 and 32 GDPR, and itself undertake to register and transmit its own presence data.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The site falls within the scope of presence registration by its size.","evidenceIds":["e5"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them that Act has its own rule: a contractor or subcontractor that engages a subcontractor takes measures so that its co-contractor actually and correctly registers all data and sends them to the database (art. 36, second paragraph). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e8","e9","e10","e11","e12","e7"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The amending royal decree of 16 September 2026 (royal-decree-2026-09-16, in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11, repeals art. 10 and does not amend art. 12; it removes anticipatory registration and makes RSZ's receipt timestamp the registration time. From the same date the Welfare Act, as amended by the Programme Act of 30 May 2026, requires registration of arrival and departure. Verify the version in force for each date.","GDPR reference inserted by the royal decree of 22 November 2022 (in force 29 December 2022) per the Justel note. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Reading of 'hun aanwezigheid': art. 12 has the contractor undertake 'alle gegevens betreffende hun aanwezigheid' to be registered and forwarded; this record reads it as the contractor's own presence data, but 'hun' echoes the earlier 'hun' that refers to the subcontractors, so the undertaking could also concern the subcontractors' presence data. The French text, which could settle it, is not archived. The text also names the database of the Federal Public Service Employment, Labour and Social Dialogue, while art. 6 has RSZ keep the data; the action says only 'the database'."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-29","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-95ec4dea753830ad44beb6ad (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4)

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
Dossiernummer : 1996080400
Naar boven
Naar boven
```

### welfare-act-1996 p-39fcd8bccb18fe1c8f5a7e0f (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4)

```text
Titel
1996012650
4 AUGUSTUS 1996. - Wet betreffende het welzijn van de werknemers bij de uitvoering van hun werk. (NOTA 1 : art. 3; 31bis tot en met 31septies gewijzigd in de toekomst bij W 2012-12-27/12, art. 2 tot en met 10, 026; Inwerkingtreding : onbepaald . Artikelen 2 tot en met 10 ingetrokken door W 2013-12-08/07, art. 15; Inwerkingtreding : 20-12-2013)(NOTA : Raadpleging van vroegere versies vanaf 18-09-1996 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 18 september 1996
Nummer: 1996012650
bladzijde: 24309
Dossiernummer: 1996-08-04/00
Inwerkingtreding : 1 oktober 1996
Deze tekst heeft de volgende teksten gewijzigd:
1971063001 1952061001 1919091501
50 gearchiveerde versies
276 uitvoeringbesluiten
```

### welfare-act-1996 p-f78f250008fe7a10c8500c44 (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4)

```text
Inhoudstafel
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b, lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-ffc013b2-8064-498f-a437-0b4dacf3c525, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### sunday-work-distribution-royal-decree-1987-12-03 p-9d33aedcb62812ea4d5bc82a (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Tekst
```

### sunday-work-distribution-royal-decree-1987-12-03 p-bd3fc185309b11d252f44ad5 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :
- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;
- het Paritair Comité voor de zelfstandige kleinhandel;
- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;
- het Paritair Comité voor de grote kleinhandelszaken;
- het Paritair Comité voor de warenhuizen.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-dec4166fdf5f1ab63c6d56b9 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :
- de beenhouwerijen, de bakkerijen en de banketbakkerijen;
- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;
- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.
(- de dagbladondernemingen;
- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;
- de winkels van genees- en heelkundige toestellen;
- de tabakswinkels;
- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>
```

### sunday-work-distribution-royal-decree-1987-12-03 p-585fae5eb234cf519fc00fac (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :
- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,
- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week.) <KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>
Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :
- zij vrijwilligers zijn;
- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;
- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert.
Onverminderd de bepalingen van de wet van 22 juni 1960, brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-6248f754dc1d1100fc7dcdc9 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. Het koninklijk besluit van 30 december 1920 waarbij de aan winkeliers en haarkappers verleende toelating, om hun personeel 's zondagsmorgens voor de arbeid te mogen gebruiken, wordt ingetrokken voor de gemeenten Anderlecht, Oudergem, Brussel, Elsene, Etterbeek, Koekelberg, Laeken, Schaarbeek, Sint-Gillis, Sint-Jans-Molenbeek, Sint-Joost-ten-Node, Sint-Lambrechts-Woluwe, Sint-Pieters-Jette, Ukkel, Vorst en Watermaal-Bosvoorde en het koninklijk besluit van 9 oktober 1922 houdende verbod, voor haarkappers en winkeliers der steden Gent, Luik en voorsteden alsmede voor winkeliers der stad Antwerpen en voorsteden, om hun personeel voortaan 's zondagsmorgens voor de arbeid te gebruiken worden opgeheven.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-0fbcf171193685f95218915b (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 5. Dit besluit treedt in werking op 15 december 1987.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-8762642ded1f0d5e368f3131 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 6. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-65e47cfa2a861006a01cfa35 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Aanhef
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;
Gelet op het advies van de Nationale Arbeidsraad;
.....
Gelet op de dringende noodzakelijkheid;
Overwegende dat de werkgevers en de werknemers uit de distributiesector onverwijld moeten ingelicht zijn van de bepalingen die de tewerkstelling van werknemers op zondag regelen en dit vooral met het oog op de eindejaarsfeesten;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
.....
```

### sunday-work-distribution-royal-decree-1987-12-03 p-05d1359daafc6e0b4957deeb (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Wijziging(en)
Koninklijk Besluit van 27-11-2007 gepubliceerd op 11-12-2007
Gewijzigd artikel :3
Koninklijk Besluit van 18-05-1989 gepubliceerd op 01-06-1989
Gewijzigd artikel :2
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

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

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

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

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### public-procurement-award-royal-decree-2017-04-18 p-1d1f6863374733b672906076 (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 61. De misdrijven die in aanmerking worden genomen voor de toepassing van de in artikel 67, § 1, van de wet bedoelde verplichte uitsluitingsgronden zijn :
1° deelneming aan een criminele organisatie als bedoeld in artikel 324bis van het Strafwetboek of in artikel 2 van Kaderbesluit 2008/841/JBZ van de Raad van 24 oktober 2008 ter bestrijding van georganiseerde criminaliteit;
2° omkoping als bedoeld in artikelen 246 en 250 van het Strafwetboek of in artikel 3 van de Overeenkomst ter bestrijding van corruptie waarbij ambtenaren van de Europese Gemeenschappen of van de lidstaten van de Europese Unie betrokken zijn of in artikel 2.1, van Kaderbesluit 2003/568/JBZ van de Raad van 22 juli 2003 inzake de bestrijding van corruptie in de privésector;
3° fraude als bedoeld in artikel 1 van de overeenkomst aangaande de bescherming van de financiële belangen van de Europese Gemeenschappen, goedgekeurd door de wet van 17 februari 2002;
4° terroristische misdrijven of strafbare feiten in verband met terroristische activiteiten als bedoeld in artikel 137 van het Strafwetboek of in de zin van de artikelen 1 of 3 van Kaderbesluit 2002/475/JBZ van de Raad van 13 juni 2002 inzake terrorismebestrijding dan wel uitlokking van, medeplichtigheid aan of poging tot het plegen van een dergelijk misdrijf of strafbaar feit als bedoeld in artikel 4 van genoemd kaderbesluit;
5° witwassen van geld of financiering van terrorisme als bedoeld in artikel 5 van de wet van 11 januari 1993 tot voorkoming van het gebruik van het financiële stelsel voor het witwassen van geld en de financiering van terrorisme of in de zin van artikel 1 van Richtlijn 2005/60/EG van het Europees Parlement en de Raad van 26 oktober 2005 tot voorkoming van het gebruik van het financiële stelsel voor het witwassen van geld en de financiering van terrorisme;
6° kinderarbeid en andere vormen van mensenhandel als bedoeld in artikel 433quinquies van het Strafwetboek of in de zin van artikel 2 van Richtlijn 2011/36/EU van het Europees Parlement en de Raad van 5 april 2011 inzake de voorkoming en bestrijding van mensenhandel en de bescherming van slachtoffers daarvan, en ter vervanging van Kaderbesluit 2002/629/JBZ van de Raad;
7° tewerkstelling van onderdanen van derde landen die illegaal in het land verblijven in de zin van artikel 35/7 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers of in de zin van de wet van 30 april 1999 betreffende de tewerkstelling van vreemde arbeiders.
```

### public-procurement-award-royal-decree-2017-04-18 p-e007068f5693bd9acf58c3ab (cited by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 62.§ 1. De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet. De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen bijdrageschuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt.
§ 2. De aanbestedende overheid verifieert de toestand op het vlak van de sociale schulden van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing of via gelijkaardige gratis toegankelijke elektronische toepassingen in andere lidstaten. Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes.
Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver.
§ 3. Wanneer de in de tweede paragraaf bedoelde verificatie niet toelaat om te weten of de kandidaat of inschrijver zijn sociale zekerheidsbijdragen heeft betaald, verzoekt de aanbestedende overheid deze laatste een recent attest voor te leggen waaruit blijkt dat hij aan deze verplichtingen voldoet. Hetzelfde geldt wanneer er geen dergelijke toepassing beschikbaar is in een andere lidstaat.
Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt het in het eerste lid bedoelde recent attest uitgereikt door de Rijksdienst voor Sociale Zekerheid en heeft het betrekking op het [1 laatste vervallen kalenderkwartaal]1 vóór de uiterste datum voor de ontvangst van de aanvragen tot deelneming of de offertes, al naargelang.
Voor de kandidaat of inschrijver die personeel uit een andere lidstaat van de Europese Unie tewerkstelt dat niet onder het tweede lid valt, wordt het in het eerste lid bedoelde recente attest uitgereikt door de bevoegde buitenlandse overheid. Het bevestigt dat de kandidaat of inschrijver voldoet aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is. Dit attest moet gelijkwaardig zijn met het in het tweede lid bedoelde attest.
Wanneer de kandidaat of de inschrijver personeel tewerkstelt dat zowel onder het tweede lid als onder het derde lid valt, zijn de bepalingen van beide leden toepasselijk.
In het geval waarin het door Telemarc, een gelijkaardig elektronische toepassing geleverde attest of het door de bevoegde overheid afgeleverde attest niet aantoont dat hij in regel is, kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68, § 1, derde lid, van de wet. Indien de kandidaat of inschrijver een bijdrageschuld heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro.
§ 4. Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de sociale verplichtingen werden nageleefd door de Rijksdienst voor Sociale Zekerheid te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt.
§ 5. De aanbestedende overheid kan inlichtingen inwinnen over de toestand van de kandidaat of inschrijver die onderworpen is aan de sociale zekerheid van de zelfstandigen om na te gaan of hij aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen heeft voldaan.
----------
(1)<KB 2018-04-15/01, art. 38, 003; Inwerkingtreding : 28-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-70892b4281a5390678168990 (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 63. § 1. De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn fiscale schulden, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet. De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen schuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt.
§ 2. De aanbestedende overheid verifieert de fiscale toestand van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing of via gelijkaardige gratis toegankelijke elektronische toepassingen in andere lidstaten. Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes.
Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver.
§ 3. Wanneer de in de tweede paragraaf bedoelde verificatie niet toelaat om te weten of de kandidaat of inschrijver aan zijn fiscale verplichtingen voldoet, verzoekt de aanbestedende overheid de kandidaat of inschrijver rechtstreeks een recent attest voor te leggen waaruit blijkt dat hij aan zijn fiscale verplichtingen voldoet. Hetzelfde geldt wanneer er geen dergelijke toepassing beschikbaar is in een andere lidstaat.
Het in het eerste lid bedoelde recente attest wordt uitgereikt door de bevoegde Belgische en/of buitenlandse overheid en bevestigt dat de kandidaat of inschrijver aan zijn fiscale verplichtingen heeft voldaan overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is.
In het geval waarin het door Telemarc, een gelijkaardige elektronische toepassing geleverde attest van een andere lidstaat of het door de bevoegde overheid afgeleverde attest niet aantoont dat hij in regel is, kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68, § 1, derde lid, van de wet. Indien de kandidaat of inschrijver fiscale schulden heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro.
§ 4. Als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de ondernemer zijn fiscale verplichtingen heeft nageleefd door de Federale Overheidsdienst Financiën te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt.
§ 5. De aanbestedende overheid kan overgaan tot de verificatie van de naleving van de betaling van andere dan de in paragraaf 4 bedoelde fiscale schulden. In dat geval preciseert ze in de opdrachtdocumenten welke andere fiscale schulden ze wenst te onderzoeken alsook aan de hand van welke documenten.
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen.
§ 2. De volgende artikelen zijn van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet :
1° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129 wanneer de aanbestedende overheid beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 18, § 2, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de onderhandelingsprocedure zonder voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende overheid beslist artikel 89, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende overheid kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 125, en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-6477f7f6a96f1bc904b7ec7b (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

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
Dossiernummer : 2017041810
Naar boven
Naar boven
```

### public-procurement-award-royal-decree-2017-04-18 p-09d4768f0e7d44a2ce2b7965 (cited by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Titel
2017020322
18 APRIL 2017. - Koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren(NOTA : Raadpleging van vroegere versies vanaf 09-05-2017 en tekstbijwerking tot 14-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 9 mei 2017
Nummer: 2017020322
bladzijde: 55345
Dossiernummer: 2017-04-18/10
Inwerkingtreding : 30 juni 2017
Deze tekst wijzigt de volgende tekst:
2011021058
7 gearchiveerde versies
18 uitvoeringbesluiten
```

### public-procurement-award-royal-decree-2017-04-18 p-67ca64ddbc869416ca1fb16d (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Inhoudstafel
TITEL 1. - Algemene bepalingen
HOOFDSTUK 1. - Definities, belasting over de toegevoegde waarde en toepassingsgebied
Afdeling 1. - Voorafgaande bepaling
```

### public-procurement-award-royal-decree-2017-04-18 p-526e5aa7836de52d1d487c02 (cited by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 64. De bepalingen van deze afdeling zijn individueel toepasselijk op :
1° alle deelnemers die samen een aanvraag tot deelneming indienen en de intentie hebben om, ingeval van selectie, een combinatie van ondernemers op te richten;
2° alle deelnemers die samen een offerte indienen als combinatie van ondernemers; en
3° de derden op wiens draagkracht wordt beroep gedaan overeenkomstig artikel 73, § 1.
Afdeling 3. - Selectiecriteria, beroep op onderaannemers en op andere entiteiten
```

### public-procurement-award-royal-decree-2017-04-18 p-f0c15bc1e16f582291251d72 (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 65. Onverminderd artikel 42, § 3, eerste lid, 2°, van de wet, worden de selectiecriteria alsook de aanvaardbare bewijsmiddelen door de aanbestedende overheid vermeld in de aankondiging van de opdracht of, in afwezigheid van een dergelijke aankondiging, in de opdrachtdocumenten.
De aanbestedende overheid is verplicht om elk kwalitatief selectiecriterium van economische, financiële en/of technische aard, te verbinden aan een gepast niveau, behalve wanneer één van de gebruikte criteria zich daar niet toe leent.
Indien de aanbestedende overheid een economisch, financieel of technisch criterium gebruikt dat zich niet leent tot de vaststelling van een niveau, moet dit criterium gepaard gaan met een tweede criterium van dezelfde aard dat zich wel daartoe leent.
Elk criterium moet geformuleerd worden op een voldoende duidelijke wijze teneinde de selectie van de kandidaten of van de inschrijvers toe te laten.
```

### public-procurement-act-2016 p-2b9cdc842c16c8eee9f2de68 (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 67. § 1. Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer zij heeft vastgesteld of anderszins ervan op de hoogte is dat deze kandidaat of inschrijver door een rechterlijke beslissing met kracht van gewijsde veroordeeld is om een van de volgende misdrijven :
1° deelneming aan een criminele organisatie;
2° omkoping;
3° fraude;
4° terroristische misdrijven of strafbare feiten in verband met terroristische activiteiten, dan wel uitlokking van, medeplichtigheid aan of poging tot het plegen van een dergelijk misdrijf of strafbaar feit;
5° witwassen van geld en financiering van terrorisme;
6° kinderarbeid en andere vormen van mensenhandel;
7° het tewerkstellen van illegaal verblijvende onderdanen van derde landen.
De Koning kan de in het eerste lid bedoelde misdrijven nader omschrijven.
In afwijking van het eerste lid, sluit de aanbestedende overheid zelfs bij afwezigheid van een in kracht van gewijsde gegane veroordeling, de kandidaat of inschrijver die als werkgever illegaal verblijvende onderdanen van derde landen heeft tewerkgesteld uit, van zodra deze inbreuk is vastgesteld door een administratieve of rechterlijke beslissing, met inbegrip van een in uitvoering van artikel 49/2 van het Sociaal Strafwetboek opgestelde schriftelijke kennisgeving. Deze afwijking doet geen afbreuk aan de in artikel 70 bedoelde mogelijkheid voor de kandidaat of inschrijver om desgevallend corrigerende maatregelen in te roepen.
In afwijking van het eerste lid kan de aanbestedende overheid aangeven dat, bij wijze van uitzondering, een afwijking op de verplichte uitsluiting kan toegestaan worden om dwingende redenen van algemeen belang.
De verplichting tot uitsluiting van de kandidaat of inschrijver is ook van toepassing wanneer de bij onherroepelijk vonnis veroordeelde persoon lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van deze kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft. In het geval het een in het derde lid bedoelde inbreuk betreft en bij gebrek aan het voormelde onherroepelijk vonnis, is dezelfde verplichting tot uitsluiting van toepassing, wanneer de betrokken persoon in een administratieve of rechterlijke beslissing staat aangeduid als zijnde een persoon bij wie een inbreuk is vastgesteld op het vlak van het tewerkstellen van illegaal verblijvende onderdanen van derde landen en lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft.
Voor de opdrachten waarvan het geraamde bedrag lager is dan de drempels voor de Europese bekendmaking, zijn de aanbestedende overheden, in afwijking van het vijfde lid, echter niet verplicht het ontbreken van de in dit artikel bedoelde uitsluitingsgronden na te gaan in hoofde van de in het voormelde lid bedoelde personen.
§ 2. De in de paragraaf 1, eerste lid, 1° tot 6°, bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van vijf jaar vanaf de datum van de veroordeling.
De in de paragraaf 1, eerste lid, onder 7°, bedoelde uitsluiting van deelname aan overheidsopdrachten, geldt slechts voor een periode van vijf jaar, vanaf de beëindiging van de inbreuk.
Wanneer zij zich in een geval van verplichte uitsluiting bevinden op de dag die volgt op de uiterste datum voor de indiening van de aanvragen tot deelneming dan wel de indiening van de offertes, mogen de ondernemers niet deelnemen aan de overheidsopdracht, behalve wanneer zij overeenkomstig artikel 70 bewijzen dat zij voldoende corrigerende maatregelen hebben genomen om hun betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond en behoudens het in de paragraaf 1, vierde lid, bedoelde geval.
Uitsluitingsgrond in verband met fiscale en sociale schulden
```

### public-procurement-act-2016 p-fd92ecc085d585d5e7f887f6 (cited by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 68. § 1. Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval, sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer de kandidaat of inschrijver niet blijkt te voldoen aan zijn verplichtingen tot betaling van belastingen enerzijds of socialezekerheidsbijdragen anderzijds, tenzij :
1° wanneer het onbetaald gebleven bedrag het door de Koning te bepalen bedrag niet overschrijdt; of
2° wanneer de kandidaat of inschrijver kan aantonen dat hij op een aanbestedende overheid of op een overheidsbedrijf, één of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn. Deze schuldvorderingen moeten ten minste gelijk zijn aan de achterstallige afbetaling van de fiscale dan wel de sociale schulden verminderd met het door de Koning in uitvoering van de bepaling onder 1° bedoelde drempelbedrag.
Indien de aanbestedende overheid vaststelt dat de fiscale dan wel sociale schulden het in het eerste lid, onder 1°, vermelde bedrag overschrijden, vraagt ze de kandidaat of inschrijver of deze zich in een in het eerste lid, onder 2°, bedoelde situatie bevindt.
De aanbestedende overheid geeft elke ondernemer echter de kans om zich in de loop van de plaatsingsprocedure in regel te stellen ten opzichte van de sociale en fiscale verplichtingen nadat ze een eerste maal heeft vastgesteld dat de kandidaat of inschrijver op dit vlak niet voldeed aan de eisen. Ze stelt de ondernemer hiervan in kennis. Vanaf deze kennisgeving geeft de aanbestedende overheid de ondernemer een termijn van vijf werkdagen om het bewijs te geven van zijn regularisatie. Van deze regularisatie kan slechts éénmalig gebruik gemaakt worden. Deze termijn gaat in de dag die volgt op de kennisgeving. Voor de berekening van deze termijn is verordening nr. 1182/71 van de Raad van 3 juni 1971 houdende vaststelling van de regels die van toepassing zijn op termijnen, data en aanvangs- en vervaltijden, niet van toepassing.
§ 2. De Koning bepaalt de in aanmerking te nemen fiscale dan wel sociale schulden, alsook de ter zake geldende nadere regels.
§ 3. Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan, voor zover deze betaling of het sluiten van de bindende regeling heeft plaatsgevonden vóór het indienen van een aanvraag tot deelneming, of, in openbare procedures, de termijn voor het indienen van offertes.
Facultatieve uitsluitingsgronden
```

### public-procurement-act-2016 p-e2bad6f675c139df59307d7e (context by lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef)

```text
Art. 69.Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen, kan de aanbestedende overheid, in elk stadium van de plaatsingsprocedure, een kandidaat of inschrijver van deelname aan deze procedure uitsluiten, in de volgende gevallen :
1° indien de aanbestedende overheid met elk passend middel aantoont dat de kandidaat of inschrijver de in artikel 7 genoemde toepasselijke verplichtingen op het vlak van het milieu-, sociaal en arbeidsrecht, heeft geschonden;
2° wanneer de kandidaat of inschrijver in staat van faillissement of van vereffening verkeert, zijn werkzaamheden heeft gestaakt, een gerechtelijke reorganisatie ondergaat, of aangifte heeft gedaan van zijn faillissement, voor hem een procedure van vereffening of gerechtelijke reorganisatie aanhangig is, of hij in een vergelijkbare toestand verkeert ingevolge een soortgelijke procedure die bestaat in andere nationale reglementeringen;
3° wanneer de aanbestedende overheid kan aantonen, met elk passend middel, dat de kandidaat of inschrijver in de uitoefening van zijn beroep een ernstige fout heeft begaan, waardoor zijn integriteit in twijfel kan worden getrokken;
4° wanneer de aanbestedende overheid over voldoende plausibele aanwijzingen beschikt om te besluiten dat de kandidaat of inschrijver handelingen zou hebben gesteld, overeenkomsten zou hebben gesloten of afspraken zou hebben gemaakt, die gericht zijn op vervalsing van de mededinging in de zin van artikel 5, lid 2;
5° wanneer een belangenconflict in de zin van artikel 6 niet effectief kan worden verholpen met andere minder ingrijpende maatregelen;
6° wanneer zich wegens de eerdere betrokkenheid van de kandidaat of inschrijver bij de voorbereiding van de plaatsingsprocedure een vervalsing van de mededinging als bedoeld in artikel 52 heeft voorgedaan die niet met minder ingrijpende maatregelen kan worden verholpen;
7° wanneer de kandidaat of inschrijver blijk heeft gegeven van aanzienlijke of voortdurende tekortkomingen bij de uitvoering van een wezenlijk voorschrift tijdens een eerdere overheidsopdracht, een eerdere opdracht met een aanbesteder of een eerdere concessieovereenkomst en dit geleid heeft tot het nemen van ambtshalve maatregelen, schadevergoedingen of andere vergelijkbare sancties;
8° wanneer de kandidaat of inschrijver zich in ernstige mate schuldig heeft gemaakt aan valse verklaringen bij het verstrekken van de informatie die nodig is voor de controle op het ontbreken van uitsluitingsgronden of de naleving van de selectiecriteria, of hij informatie heeft achtergehouden, of niet in staat was de ondersteunende documenten die vereist zijn krachtens artikel 73 of artikel 74 over te leggen; of
9° wanneer de kandidaat of inschrijver heeft getracht om het besluitvormingsproces van de aanbestedende overheid onrechtmatig te beïnvloeden, om vertrouwelijke informatie te verkrijgen die hem onrechtmatige voordelen in de plaatsingsprocedure kan bezorgen, of om verwijtbaar misleidende informatie te verstrekken die een belangrijke invloed kan hebben op beslissingen inzake uitsluiting, selectie en gunning.
De in het eerste lid bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van drie jaar vanaf de datum van de betrokken gebeurtenis of, wanneer het een voortdurende inbreuk betreft, vanaf de beëindiging van de inbreuk.
[1 Indien de gedraging die valt onder de in het eerste lid, 1°, 3°, 4°, 8° of 9°, bedoelde uitsluitingsgrond echter bestraft werd door middel van een besluit van een bevoegde administratieve of gerechtelijke autoriteit houdende vaststelling van een inbreuk op een rechtsregel, in het kader van een door het Unierecht of het nationale recht geregelde procedure wordt, de termijn van drie jaar bedoeld in het tweede lid berekend vanaf de datum van dit besluit. De aanbestedende overheid kan echter een beslissing tot uitsluiting nemen voorafgaand aan de beslissing van de bevoegde autoriteit, voor zover alle voorwaarden daartoe vervuld zijn, met inbegrip van de voorwaarde omtrent de berekening van de in het tweede lid bedoelde termijn van drie jaar.]1
Behoudens andersluidende bepaling in de opdrachtdocumenten, is de aanbestedende overheid niet gehouden tot nazicht van de facultatieve uitsluitingsgronden in hoofde van de personen die lid zijn van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid hebben.
----------
(1)<W 2022-05-18/03, art. 6, 003; Inwerkingtreding : 31-05-2022>
Corrigerende maatregelen
```

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:
1° voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats : naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of de mobiele bouwplaats.
Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever, bouwdirectie belast met de controle op de uitvoering indien het een natuurlijke persoon betreft of diens vertegenwoordiger, bouwdirectie belast met het ontwerp indien het een natuurlijke persoon betreft of diens vertegenwoordiger, projectcoördinator, coördinator van de uitvoering;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip van de registratie :
Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens. Hetzelfde geldt wanneer de betrokken gegevens worden gewijzigd of geannuleerd overeenkomstig artikel 10.
HOOFDSTUK 2. - Uitvoering van artikel 31ter, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk : gelijkwaardige minimumwaarborgen waaraan de in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### royal-decree-2014-02-11 p-0b0c73c734c4188d398d4119 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 10. Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd met behulp van een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996. De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen.
De gegevens die in het kader van een anticipatieve registratie worden meegedeeld dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs. Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-753b96d5b3f9cbd9643a5bc0 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Algemene info
Voor wie is Checkinatwork?
Hoe registreert u?
Werken in onroerende staat
Activiteiten die behoren tot de vleessector
```

### rsz-checkinatwork-portal p-19b0e84c73ac8d4022de7e96 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Aanwezigheidsregistratie
Gebruiksaanwijzing
Noodprocedure .pdf - Nieuw venster
Checkinatwork - registreren
Checkinatwork - registreren via gateway
```

### rsz-checkinatwork-portal p-b76fdde6bb1541011120d141 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Aanmelding voor de nieuwsbrief
Inschrijven
Bekijk alle nieuwsbrieven Nieuw venster
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Checkinatwork
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### workinginbelgium-check-in-and-out-at-work p-3259d9da7471d04c34726735 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### workinginbelgium-check-in-and-out-at-work p-19ea28f96f39d33b06db5f21 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Meer informatie
Lees ook:
het volledige overzicht van het toepassingsgebied op de pagina Check in and out at work op het portaal Onderneming van de sociale zekerheid
alles over de aanwezigheidsregistratie met een smartphone of via een webservice, op de pagina ‘Hoe registreren uw medewerkers aanwezigheden in Check in and out at work?’ op het portaal Onderneming
```

### workinginbelgium-check-in-and-out-at-work p-b3e24de8eb5b6e2dfc374232 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Onlinedienst
Raadpleeg de aanwezigheidsregistraties
```

### rsz-checkinatwork-citizen-page p-ad97fcbfa2f55608dff50c1c (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
De gateway
Hier gebeurt de registratie op de werkplaats. De aangevende aannemer stelt een computer ('gateway') beschikbaar waarmee je je aanwezigheid kunt registreren.
Je kunt dat doen met:
je eID,
je rijksregisternummer,of
je Limosa-aangiftenummer.
Ontdek hoe de gateway precies werkt
```

### rsz-checkinatwork-citizen-page p-22cb915a9a953b7386582051 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
De webservice
Als je werkgever je aanwezigheidsregistratie via de webservice uitvoert, hoef je voor je registratie op Checkinatwork niets te doen. In dat geval registreer je je op je werkplaats zoals je dat gewend bent en ben je in orde met je aanwezigheidsregistratie. De relevante gegevens worden dan automatisch doorgestuurd naar de databank van de sociale zekerheid. Je kunt de registratie van je aanwezigheden altijd op je desktop of smartphone nakijken.
Tonen/Verbergen
Zie de informatie over Checkinatwork
```

### rsz-checkinatwork-citizen-page p-e1f0fa84afac9dfbc80deeb9 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Onlinedienst
Registreer je aanwezigheid
Noodprocedure .pdf - Nieuw venster
```

### rsz-checkinatwork-webservice-page p-9a8ae36cbd7843f7ebfd437e (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-webservice-page p-1e9cba2ca1270dc53463effc (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Aanwezigheidsregistratie via webservice
Als u de webservice van de RSZ als transmissiekanaal gebruikt, registreren uw medewerkers zich met een badge, track and trace, of een andere toepassing. U kunt met de webservice de aanwezigheidsregistraties van uw personeel en van uw onderaannemers raadplegen.
Uw bestaande systeem communiceert met de webservice om aanwezigheden op werkplaatsen te registreren. U kunt de webservice integreren in uw plannings-, track-and-trace- of registratiesysteem. Neem contact op met uw softwareleverancier om de REST-webservice te installeren.
```

### rsz-checkinatwork-webservice-page p-476d8af9648181a65eddddf6 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Stappen voorafgaand aan de integratie van de REST-webservice
Zoals bij elke REST-API (Representational State Transfer API), moet u vóór de integratie van de REST-webservice in uw IT-systeem een aantal stappen doorlopen:
Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan.
Configureer het REST-kanaal in Chaman.
Vraag een toegangstoken aan.
Gebruik het toegangstoken voor de oproepen.
Raadpleeg de REST Documentation-website (in het Engels) Nieuw venster voor technische informatie over deze stappen.
```

### rsz-checkinatwork-webservice-page p-b98d0f43702bce13aae722c8 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
REST-webservice van Check in and out at work
Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem. Met de REST-webservice kunt u:
de aanwezigheid van werknemers registreren
de aanwezigheden van werknemers en eventuele opmerkingen raadplegen
De aanwezigheden moeten onmiddellijk en ter plaatse (in ‘real time’) geregistreerd worden. Daarna voert het systeem een asynchrone verwerking uit om eventuele opmerkingen bij deze registraties op te zoeken. Na enkele ogenblikken zijn de resultaten van de verwerking beschikbaar voor raadpleging.
```

### rsz-checkinatwork-webservice-page p-b9be1eb694a99ac4497683a7 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Versies van de REST-webservice voor Check in and out at work
Versie 1.4.1
Documentatie OpenAPI 1.4.1 .zip - Nieuw venster
Handleiding
Gebruikershandleiding REST-webservice .pdf - Nieuw venster
```

### rsz-checkinatwork-webservice-page p-2ce8f03f46273a548ff430e0 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Omgevingen
De RSZ biedt 2 omgevingen met de volgende endpoints:
Omgeving Adres
Simulatie https://services-sim.socialsecurity.be/REST/presenceRegistration/v1
Productie https://services.socialsecurity.be/REST/presenceRegistration/v1
Uw tests moet u uitvoeren in de simulatieomgeving.
De productieomgeving mag alleen echte gegevens bevatten, van personen die daadwerkelijk hun aanwezigheid registreren.
Opgelet
De RSZ kent geen certificering toe aan de oplossingen van uw softwareleverancier, ook al functioneren ze met de webservices die de RSZ ter beschikking stelt. Dit is namelijk niet de taak van de RSZ.
Onthoud ook dat het feit dat u een beroep doet op een oplossing/software die door een leverancier beheerd wordt, u niet vrijstelt van de aansprakelijkheid die voortvloeit uit de toepassing van de wet.
REST-webservice
Release note versie 1.7 (11/12/2025) Release note versie 1.4 (22/08/2024)
Go!
```

### rsz-checkinatwork-webservice-page p-e1fd0ac09dc92f6b98f96248 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Check in and out at work
Voor wie is Check in and out at work?
Hoe registreert u aanwezigheden?
Veelgestelde vragen voor schoonmaakactiviteiten .pdf - Nieuw venster
Pragmatische oplossingen voor schoonmaakactiviteiten .pdf - Nieuw venster
Procedures bij technisch defect, nalatigheid of vergissing .pdf - Nieuw venster
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e443d6b05121348681387164 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Antwoord ........................................................................................................................................................ 27
Voorbeeld ........................................................................................................................................................ 28
Versie 1.4 2
Versie 1.4 3
Aanwezigheidsregistratie in de toepassing Check in and out
at work
Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker
op een arbeidsplaats.
Er zijn twee soorten registraties mogelijk afhankelijk van het werk dat wordt uitgevoerd:
• IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats;
• OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats.
Elke aanwezigheidsregistratie bevat de volgende gegevens:
• De werker, geïdentificeerd aan de hand van zijn INSZ;
• De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;
• De datum en het tijdstip van registratie;
• De referte naar de aangifte in Catena waaraan de registratie gekoppeld is.
Check in and out at work (CIaO) is de toepassing waarmee aanwezigheidsregistraties van werkers in de
betrokken sectoren kunnen worden geregistreerd en geraadpleegd.
Er zijn twee manieren om registraties uit te voeren:
• via de mobiele toepassing CIaO;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-f2d5dd83c742baa894a3013d (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
• via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand
registratiesysteem.
Dit document beschrijft de functionele aspecten van de REST-webservice PresenceRegistration.
Versie 1.4 4
Voorbereiding
Voor het gebruik van de REST-webservice PresenceRegistration moeten enkele voorbereidende stappen
worden uitgevoerd. Deze stappen worden beschreven in de REST-documentatie van de Sociale Zekerheid.
(https:/www.rest-documentation.socialsecurity.be)
Ondernemingen die al gebruikmaken van andere diensten van de Sociale Zekerheid, hebben mogelijk
bepaalde hieronder beschreven stappen al doorlopen.
De belangrijkste vereisten zijn:
• identificatie van de werkgever;
• het aanmaken of verkrijgen van een certificaat;
• het aanmaken van een webserviceaccount in Channel Management. (Activating and managing
your REST channel in Chaman | REST Documentation.)
Voor Check in and out at work moet het webserviceaccount:
• van het type REST zijn;
• beschikken over de beveiligde autorisatie "Check In And Out @ Work".
Versie 1.4 5
Swagger
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c1ece5c8a28d3fb7504db1c8 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Swagger is een bestand in YAML-formaat, een standaard voor gegevensrepresentatie. De Swagger van
PresenceRegistration beschrijft de methoden en velden. U kunt dit terugvinden op het portaal van de Sociale
Zekerheid, onderaan de volgende pagina:
https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-
register.htm
Versie 1.4 6
Functioneringssysteem
De RSZ stelt aan de werkgevers een webservice ter beschikking waarmee ze:
• de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en
• de aanwezigheden van hun werkers en eventuele opmerkingen kunnen raadplegen.
Omgevingen
De RSZ stelt twee omgevingen ter beschikking met de volgende eindpunten:
Omgevingen Adres
Simulatie https://services-sim.socialsecurity.be/REST/presenceRegistration/v1
Productie https://services.socialsecurity.be/REST/presenceRegistration/v1
De testen moeten worden uitgevoerd in de Simulatieomgeving. Wat betreft Chaman en OAuth wordt de
Productie-omgeving gebruikt voor zowel Simulatie als Productie van de webservice REST
PresenceRegistration.
De Productieomgeving mag alleen gegevens bevatten van daadwerkelijk uitgevoerde prestaties.
Softwareleveranciers
```

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Dit onderdeel richt zich tot softwareleveranciers die hun diensten wensen aan te bieden aan ondernemingen die
onder Check in and out at work vallen.
Gebruiksscenario: registraties verzenden
Wanneer een softwareoplossing uitsluitend wordt gebruikt om aanwezigheidsregistraties naar de Sociale
Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier.
Gebruiksscenario: registraties raadplegen
Wanneer een softwareoplossing eveneens de raadpleging van aanwezigheidsregistraties of bijhorende
opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt.
In dat geval moet de klant:
• een self-signed certificaat genereren;
Versie 1.4 7
• dit certificaat registreren in Channel Management;
• de omgeving waarop de toepassing wordt gehost ter beschikking stellen.
Versie 1.4 8
Asynchroniteit
De berekening van de opmerkingen die gekoppeld zijn aan een aanwezigheidsregistratie gebeurt niet synchroon.
Voor deze berekening zijn controles nodig waarbij verschillende systemen en diensten van de Sociale Zekerheid
betrokken zijn.
Daarom maakt de REST-webservice PresenceRegistration een onderscheid tussen:
• het registreren van aanwezigheden;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
• het raadplegen van aanwezigheden en hun opmerkingen.
Standaardverloop
Creatie
• De gebruiker moet het creatie-endpoint gebruiken om de aanwezigheden in te dienen.
(/presenceRegistrations/registerInBulk)
• Vervolgens ontvangt u één van de volgende codes:
o 200: in dit geval bevat het antwoord evenveel objecten als aanwezigheidsregistraties die
door de gebruiker zijn aangemaakt. Voor elke registratie bevat het bijbehorende object twee
elkaar uitsluitende eigenschappen :
▪ createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde
aanwezigheidsregistratie. Er moet worden opgemerkt dat de eigenschap 'remarks'
leeg is. Zoals eerder vermeld, is de verwerking van opmerkingen asynchroon.
Daarom worden opmerkingen nog niet berekend bij het aanmaken van de
aanwezigheidsregistratie in Check in and out at work. Als deze eigenschap leeg is,
geeft dit aan dat er een fout is opgetreden bij het creëren van de aanwezigheid.
Deze fout wordt beschreven in de eigenschap ‘notCreatedPresenceRegistration’.
▪ notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat
er een fout is opgetreden bij het creëren van de aanwezigheid. Het probleem wordt
beschreven in de eigenschappen van dit object:
▪ ‘presenceRegistrationSubmitted’: zoals de naam al aangeeft, bevat deze
```

### cleaning-attendance-royal-decree-2024 p-5208533ad9be31af313c2377 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Tekst
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-c33a7a892909be8feb206fc3 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Artikel 1. De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022 evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### cleaning-attendance-royal-decree-2024 p-5970ab0a19f991b3d6ce4724 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 2. De registraties uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats:
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 9 en 10;
3° ze worden uitgevoerd op het ogenblik dat:
- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;
- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.
Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 9, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender, dit wil zeggen een verzender die de procedure van authenticatie gevolgd heeft, bepaald in het kader van het gebruik van applicaties die ter beschikking worden gesteld op de portaalsite van de sociale zekerheid, opdat hij zich daarna kan authentifieren wanneer hij meldingen doet via de ter beschikking gestelde beveiligde kanalen.
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### royal-decree-2014-02-11 p-85048cb9293701581ed907fe (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 11. De aanwezigheidsregistraties die worden uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats :
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de FOD Informatie- en Communicatietechnologie;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;
3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 7, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender.
HOOFDSTUK 3. - Uitvoering van artikel 31quinquies, vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-824bdc24b496b64eb80dec5e (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 12.De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt, dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren alsook op hun verplichting om deze gegevens naar de gegevensbank door te sturen, en dit door hen te wijzen op [1 de bepalingen van de artikelen 28 en 32 van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG]1 en door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren en deze door te sturen naar de gegevensbank van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
----------
(1)<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-904828c5f2299f8b4c74bf22 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Tekst
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-95c9d2c4246e69f302e6fbd9 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Artikel 1.§ 1. De betaling van het loon in giraal geld geschiedt uitsluitend door middel van :
1° [1 ...]1;
2° een circulaire check of
3° een overschrijving op een bank- of postcheckrekening.
§ 2. Bij betaling van het loon in giraal geld heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening.
----------
(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 2.Bij betaling van het loon op één van de in artikel 1 vermelde uitbetalingswijzen, wordt het loon geacht aan de werknemer uitbetaald te zijn :
1° [2 ...]2;
2° de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;
3° de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;
4° de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;
[15° de dag waarop de postchequerekening van de Deposito- en Consignatiekas gecrediteerd is, wanneer het een betaling betreft ten aanzien van een werknemer zoals bedoeld in artikel 5, § 4/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2013-04-23/06, art. 1, 002; Inwerkingtreding : 04-03-2013>
(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>
```

### public-holidays-act-1974 p-03868b11f2d0ad2bc16bce7e (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 9. Wanneer de vervangingsdag niet overeenkomstig het bepaalde in deze afdeling werd vastgesteld, wordt de feestdag vervangen door de eerste gewone activiteitsdag die in de onderneming op die feestdag volgt.
Afdeling 3. _ Tewerkstelling tijdens een feestdag.
```

### public-holidays-act-1974 p-fa4504dd88c364e53a767f6e (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 10. De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan.
De Koning bepaalt de duur of de frequentie van de toegelaten tewerkstelling tijdens de feestdagen wanneer de zondagsarbeid enkel tijdens een bepaalde periode van het jaar of volgens een beperkte frequentie is toegestaan.
Afdeling 4. _ Inhaalrust.
```

### public-holidays-act-1974 p-ea43371c55879a264aada94d (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 11. Wanneer een werknemer tijdens een feestdag werd tewerkgesteld, heeft hij recht op een inhaalrust.
De inhaalrust bedraagt een volle dag, indien de arbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust dan die bepaald in het tweede lid voorschrijven. Hij mag evenwel de daarin voorziene duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte arbeid.
De inhaalrust dient op de arbeidsduur aangerekend te worden en mag niet met deze, toegekend op grond van hoofdstuk III van de arbeidswet van 16 maart 1971, samenvallen.
Deze rust wordt toegekend binnen de zes weken welke op de feestdag volgen.
In het geval waarin de inhaalrust niet tijdens bovenvermelde periode kan verleend worden, hetzij ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst, zo het de bij artikel 1, eerste lid, bedoelde werknemers betreft, hetzij ingevolge de tijdelijke gevolgen van een geval van overmacht, zo het de bij artikel 1, tweede lid, 1°, bedoelde werknemers betreft, wordt zij toegekend binnen de zes weken welke respectievelijk op de verdwijning van de schorsingsoorzaken of op het einde van de tijdelijke gevolgen van het geval van overmacht volgen.
Indien een opzeggingstermijn tijdens de voormelde periodes loopt, moet de inhaalrust worden toegekend vóór het verstrijken van die termijn.
```

### public-holidays-act-1974 p-4877576935ea42f3aa2402aa (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 12. De Koning kan, door bijzondere bepalingen voor sommige bedrijfstakken of categorieën van werknemers, andere dan de bij artikel 11 bedoelde toekenningsregelen van de inhaalrust vaststellen.
Afdeling 5. _ Bekendmaking.
```

### public-holidays-act-1974 p-665fdd4a1c52ecb27e4b7de8 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 13. § 1. De data van de feestdagen die bij koninklijk besluit worden bepaald moeten in het arbeidsreglement worden vermeld.
De werkgevers zijn verplicht vóór 15 december van elk jaar in de lokalen van hun onderneming een ondertekend en gedagtekend bericht aan te plakken waarin worden vermeld:
1° de bij de artikelen 7 en 8 bepaalde vervangingsdagen van de feestdagen;
2° de toepassingsregelen van de in afdeling 4 bedoelde inhaalrust.
Een kopie van dit bericht wordt aan het arbeidsreglement gehecht.
§ 2. De werkgevers die niet verplicht zijn tot het opstellen van een arbeidsreglement, zijn verplicht vóór 15 december van elk jaar in de lokalen van hun onderneming, een ondertekend en gedagtekend bericht aan te plakken waarin worden vermeld :
1° de data van de bij koninklijk besluit bepaalde feestdagen;
2° de bij de artikelen 7 en 8 bepaalde vervangingsdagen van de feestdagen;
3° de toepassingsregelen van de in afdeling 4 bedoelde inhaalrust.
§ 3. De door de Koning aangewezen ambtenaar moet door de werkgever uiterlijk acht dagen na de feestdag tijdens welke een werknemer tewerkgesteld werd, en in ieder geval vóór de dag waarop de inhaalrust verleend wordt, verwittigd worden. Dezelfde ambtenaar moet eveneens een afschrift ontvangen van het bericht bedoeld in § 2.
HOOFDSTUK III. _ Loon voor feestdagen.
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### royal-decree-1974-04-18 p-5d8bbdb55762c59632f0a326 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Artikel 1. De tien feestdagen tijdens welke de werknemers krachtens de wet van 4 januari 1974 niet mogen worden tewerkgesteld, zijn :
1 januari;
Paasmaandag;
1 mei;
Hemelvaartsdag; (NOTA : vervangen door "2 mei" voor wat het jaar 2008 betreft <KB 2008-02-10/31, art. 1; Inwerkingtreding : 14-02-2008>)
Pinkstermaandag;
21 juli;
Tenhemelopneming;
Allerheiligen;
11 november;
Kerstmis.
Wanneer een of meer van die feestdagen voor bepaalde bedrijfstakken worden vervangen, mogen die vervangingen jaarlijks geen verplichting meebrengen om voor een kleiner aantal feestdagen loon uit te betalen.
Hoofdstuk Ibis. _ <KB 1981-08-12/01, art. 3, 002> Particuliere regels inzake de inhaalrust voor deeltijdse arbeid.
```

### royal-decree-1974-04-18 p-67ecaf19a1dc2da45b7c35b7 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 1bis. <KB 1981-08-12, art. 3, 002> De deeltijdse werknemer die tijdens een feestdag wordt tewerkgesteld, heeft recht op inhaalrust waarvan de duur gelijk is aan de werkelijke duur van de op de feestdag verrichte arbeid.
HOOFDSTUK II. _ Betaling van het loon.
```

### royal-decree-1974-04-18 p-6433420fb6d929eae867e550 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 2. Het loon voor elke feestdag, vervangingsdag of inhaalrustdag wordt bepaald overeenkomstig de regels van dit artikel en de bij artikelen 3 tot 8 van dit hoofdstuk voorgeschreven bijzondere berekeningen.
Het loon omvat de geldpremies en de voordelen in natura die eventueel aan de werknemers worden toegekend. De voordelen in natura worden forfaitair geschat op de bedragen vastgesteld voor de toepassing van de wetten betreffende de jaarlijkse vakantie van werknemers geco�rdineerd op 28 juni 1971.
Premies en andere voordelen die, zelfs wanneer zij op de beschouwde periode betrekking hebben, op het einde van het jaar worden betaald, zijn in het loon niet begrepen.
Wanneer de arbeidsprestaties voor een bij overeenkomst bepaalde duur omvat, wordt het voor een feestdag verschuldigde loon vastgesteld in verhouding tot de arbeidsuren die gedurende die dag normaal zouden zijn gepresteerd indien deze dag een werkdag was geweest.
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### public-holidays-act-1974 p-949370b6f6e64dd7a3ba7108 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Tekst
HOOFDSTUK I. _ Toepassingsgebied.
```

### public-holidays-act-1974 p-7d64d489c7bef15bd9812e81 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die de onder 1° genoemde personen te werk stellen.
Deze wet is niet van toepassing op de personen tewerkgesteld door het Rijk, de provincies, de gemeenten, de openbare instellingen die eronder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen.
Deze wet blijft van toepassing, in de gevallen en binnen de termijnen die bij koninklijk besluit zullen worden vastgesteld, op de werknemers wier arbeidsovereenkomst of arbeidsprestaties een einde hebben genomen.
----------
(1)<W 2018-07-18/03, art. 34, 006; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 50, 007; Inwerkingtreding : 01-01-2021>
```

### public-holidays-act-1974 p-3ef70dbeed8d4d2faf1d2ab5 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 2. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de bepalingen van deze wet, zo nodig onder de door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in artikel 1, derde lid, genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepalingen vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien met eenparigheid van stemmen worden genomen.
```

### public-holidays-act-1974 p-2530f5f3042375633e6cdd95 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 3bis. <Ingevoegd bij W 1999-04-07/32, art. 25; Inwerkingtreding : 01-01-2000> De bepalingen van hoofdstuk II, afdeling 2 en hoofdstuk III zijn niet van toepassing op werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.
HOOFDSTUK II. _ Verbod van tewerkstelling tijdens de feestdagen.
Eerste afdeling_ Algemene beginselen.
```

### public-holidays-act-1974 p-8d23a246bb64a4a061e36e77 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 4. De werknemer mag tijdens tien feestdagen per jaar niet tewerkgesteld worden.
De Koning kan het aantal feestdagen verhogen.
Hij bepaalt de data van die feestdagen hetzij door algemene bepalingen, hetzij door bijzondere bepalingen voor sommige bedrijfstakken of categorieën van werknemers.
```

### public-holidays-act-1974 p-2131697b27055a5de7f16b8a (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 5. De ingevolge de bepalingen van deze wet niet gepresteerde arbeidsuren mogen niet ingehaald worden tijdens andere dagen om ingevolge de toekenning van de feestdagen verloren arbeidsuren te compenseren, tenzij in de door de Koning bepaalde gevallen.
Afdeling 2. _ Vervanging van de feestdagen welke met een zondag of een gewone inactiviteitsdag samenvallen.
```

### public-holidays-act-1974 p-6dddbece621799c176ae471f (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 3. De werkgevers zijn, wat de in het buitenland tewerkgestelde werknemers betreft, van de toepassing van deze wet vrijgesteld, wanneer laatstgenoemden, tijdens de periode van tewerkstelling aldaar, voordelen genieten, welke ten minste gelijkwaardig zijn aan deze waarop zij ingevolge deze wet aanspraak hadden kunnen maken.
De Koning kan nadere regelen voor de toepassing van het eerste lid bepalen.
```

### public-holidays-act-1974 p-7b69595e3cc79174ae6ba8cf (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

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
Dossiernummer : 1974010401
Naar boven
Naar boven
```

### public-holidays-act-1974 p-863d37dbaf40933dd57c0f9b (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Titel
1974010407
4 JANUARI 1974. - Wet betreffende de feestdagen. - (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 31-12-2020)
Publicatie: 31 januari 1974
Nummer: 1974010407
bladzijde: 1378
Dossiernummer: 1974-01-04/01
Inwerkingtreding : 1 februari 1974
6 gearchiveerde versies
117 uitvoeringbesluiten
```

### public-holidays-act-1974 p-3e9c5e11b93f0c8bf81fe957 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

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

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2, lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-68f21792-e93a-4de1-aff5-e97061e467a2, lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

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

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-68f21792-e93a-4de1-aff5-e97061e467a2, lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### programme-act-2026 p-47597634d45b168bbc6e784a (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### programme-act-2026 p-06a50aa47a73d628a4081a40 (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 131. Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027.
HOOFDSTUK 2. - Verlies van het voordeel van RSZ-bijdrageverminderingen
```

### programme-act-2026 p-9d8091907b19bcb1f392e609 (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 132. In boek 1, titel 6, hoofdstuk 2, van het Sociaal Strafwetboek, wordt een artikel 107/1/1 ingevoegd, luidende:
"Art. 107/1/1. Verlies van het voordeel van bijdrageverminderingen
Voor de opzettelijk gepleegde inbreuken bedoeld in artikel 181 en 181/1 alsook voor de inbreuken bedoeld in de artikelen 232, 234 en 235, die opzettelijk werden begaan door de werkgever, zijn aangestelde of zijn lasthebber, kan de rechter beslissen om de werkgever bijkomend het voordeel te ontnemen van de toepassing van artikel 38, § 1, tweede en vierde lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en van de bijdrageverminderingen bedoeld in afdeling 2 en in onderafdeling 4, 6, 9 en 16 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 voor de werknemers waarvoor en de kwartalen waarin voor deze werknemers de inbreuk werd vastgesteld.
In voorkomend geval wordt de Rijksdienst voor Sociale Zekerheid gelast om namens het openbaar ministerie het ontnomen voordeel te innen bij de veroordeelde werkgever overeenkomstig de bepalingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van de uitvoeringsbesluiten ervan.".
```

### social-penal-code-2010 p-003709fc1eb89b6a2cc393ee (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 132/1. [1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk en dagelijks registreert op de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-d8fab7e6a3a2eb27b5c68cf8 (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 132/1 TOEKOMSTIG RECHT.
[1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk [2 op de bouwplaats registreert bij elke aankomst en elk vertrek]2.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2026-05-30/01, art. 130, 075; Inwerkingtreding : 01-01-2027>
```

### social-penal-code-2010 p-7743446fb593545aa5cde4f6 (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 133.[1 Roken op de werkplaats
Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de bepalingen van hoofdstuk 4 van de wet van 22 december 2009 betreffende een algemene regeling voor
rookvrije gesloten plaatsen toegankelijk voor het publiek en ter bescherming van werknemers tegen tabaksrook
en op de uitvoeringsbesluiten van deze bepalingen :
1° geen werkruimten en sociale voorzieningen, vrij van tabaksrook, ter beschikking stelt van zijn werknemers;
2° het roken niet verbiedt in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij
voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;
3° niet de nodige maatregelen neemt teneinde erover te waken dat derden die zich in de onderneming
bevinden, geïnformeerd worden over de maatregelen die hij toepast overeenkomstig voormelde wet van 22
Pagina 74 van 130 Copyright Belgisch S taatsblad 10-09-2026
december 2009;
4° niet de nodige maatregelen neemt om elk element dat tot roken kan aanzetten of dat laat geloven dat roken
toegestaan is, te verbieden in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij
voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;
5° voorziet in een rookkamer binnen de onderneming, zonder voorafgaand advies van het comité voor
preventie en bescherming op het werk;
6° wanneer een rookkamer is toegelaten binnen de onderneming, een rookkamer voorziet die niet afdoende
verlucht wordt of niet voorzien wordt van een rookafzuigsysteem dat de rook afdoende verwijdert, of niet de
bijkomende door de Koning bepaalde voorwaarden naleeft waaraan de rookkamer dient te beantwoorden;
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### royal-decree-2014-02-11 p-7bc664e431a39245ef83bc88 (context by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a)

```text
Art. 14. Elke aannemer of onderaannemer die een beroep doet op een onderaannemer die onderworpen is aan de aanwezigheidsregistratie op de arbeidsplaats moeten te allen tijde de gegevens van de op de betrokken arbeidsplaats geregistreerde personen kunnen raadplegen. Voornoemde Rijksdienst zal hiertoe een raadplegingsapplicatie ter beschikking stellen waarvan het gebruik onderworpen is aan de naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikersreglement voor de toegang en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 4. - Uitvoering van artikel 31sexies, § 2, derde en vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (cited by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (context by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-b4d9917a-ebc2-4a5c-9e04-50adf789311a, lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### social-security-act-1969 p-e6cfced2d1f894c91208feea (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Tekst
HOOFDSTUK I. - [1 Definities en toepassingsgebied]1
----------
(1)<W 2016-07-10/03, art. 2, 062; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-fe024510a0909936d99ca467 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Artikel 1.§ 1. Deze wet vindt toepassing op de werknemers en de werkgevers die door een arbeidsovereenkomst zijn verbonden.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers:
a) de [1 leerlingen]1;
b) de personen tot wie de Koning deze toepassing in uitvoering van artikel 2, § 1, 1°, uitbreidt;
2° met werkgevers:
a) de personen die [1 leerlingen]1 tewerkstellen;
b) de personen die door de Koning zijn aangewezen bij toepassing van artikel 2, § 1, 1°.
[1 De Koning bepaalt wat onder leerlingen moet worden verstaan.]1
[2 Voor de toepassing van deze wet wordt onder "provinciale en plaatselijke besturen" verstaan :
- de provincies;
- de openbare instellingen die van de provincies afhangen;
- de gemeenten;
- de openbare instellingen die afhangen van de gemeenten;
- de verenigingen van gemeenten;
- de OCMW's;
- de verenigingen van OCMW's;
- de openbare instellingen die afhangen van de OCMW's;
- de agglomeraties en federaties van gemeenten;
- de openbare instellingen die afhangen van de agglomeraties en van de federaties van gemeenten;
```

### social-security-act-1969 p-a7e18fd24956c6c51363b5c3 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
- de lokale politiezones, opgericht op basis van de wet van 7 december 1998 tot organisatie van een geïntegreerde politiedienst, gestructureerd op twee niveaus;
- de hulpverleningszones opgericht op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid;
- de Franse Gemeenschapscommissie en de Vlaamse Gemeenschapscommissie [5 , met uitzondering van hun vergaderingen bedoeld in artikel 60 van de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen]5;
- de gewestelijke economische instellingen bedoeld in de hoofdstukken II en III van de kaderwet van 15 juli 1970 houdende organisatie van de planning en economische decentralisatie, gewijzigd bij het decreet van 25 mei 1983 van de Waalse Gewestraad, de ordonnantie van 20 mei 1999 van het Brussels Hoofdstedelijk Gewest en het decreet van de Vlaamse Raad van 27 juni 1985;
- "Net Brussel, Gewestelijk Agentschap voor Netheid";
- de "Brusselse Hoofdstedelijke Dienst voor Brandbestrijding en Dringende Medische Hulp";
- de verenigingen van meerdere hierboven vermelde instellingen;
- de vzw "Vlaamse Operastichting" voor de personeelsleden die vast benoemd waren bij de Intercommunale "Opera voor Vlaanderen" en met behoud van hun statuut zijn overgenomen.
Voor de toepassing van deze wet wordt verstaan onder :
- het "Beheerscomité" : het Beheerscomité bedoeld in artikel 4ter, § 1, van de wet van 25 april 1963 betreffende het beheer van de instellingen van openbaar nut voor sociale zekerheid en sociale voorzorg, zoals gewijzigd bij artikel 38;
- het "Beheerscomité van de Sociale Zekerheid" : het Beheerscomité bedoeld in artikel 4ter, § 2 van voormelde wet van 25 april 1963.]2
§ 2. Deze wet vindt geen toepassing op personen die vallen onder de regelingen betreffende de sociale zekerheid van:
1° (opgeheven) <W 2002-12-24/31, art. 149, 020; Inwerkingtreding : 01-01-2003>
2° zeelieden ter koopvaardij.
§ 3. (Deze wet vindt evenmin toepassing op de door privé personen ingerichte of tot de openbare sector behorende verplegingsinstellingen, diensten voor school- en beroepsoriëntering, psycho-medisch-sociale centra en diensten voor medisch schooltoezicht, alsmede de geneesheren die zij tewerkstellen, indien deze geneesheren eveneens onder de toepassing van het sociaal statuut der zelfstandigen vallen (en indien volledige bijdragen aan dit stelsel verschuldigd zijn krachtens artikel 12, § 1, van het koninklijke besluit nr 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen) wegens de uitoefening van de geneeskunde buiten die instellingen, diensten of centra, tenzij zij in die instellingen, diensten of centra, uitsluitend met een vast loon worden betaald.) <W 05-01-1976, art. 106> <W 1989-12-22/31, art. 4, 005; Inwerkingtreding : 09-01-1990>
[4 § 4. Deze wet is evenmin van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]4
----------
(1)<W 2014-05-15/02, art. 24, 056; Inwerkingtreding : 01-07-2015>
(2)<W 2016-07-10/03, art. 3, 062; Inwerkingtreding : 01-01-2017>
(3)<W 2018-07-18/03, art. 29, 070; Inwerkingtreding : 20-02-2018>
```

### social-security-act-1969 p-feac0d03323e0caa0d8c9ae8 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
(4)<W 2020-12-24/08, art. 45, 078; Inwerkingtreding : 01-01-2021>
(5)<W 2021-12-09/08, art. 1, 079; Inwerkingtreding : 27-12-2021>
```

### social-security-act-1969 p-a1cb29c9029b47b6918367b5 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 1quater. [1 § 1. De houders van een vergunning van "eliterenner met contract", door de Koninklijke Belgische Wielrijdersbond afgeleverd, worden geacht verbonden te zijn door een arbeidsovereenkomst voor bedienden voor de toepassing van deze wet.
§ 2. De Koninklijke Belgische Wielrijdersbond wordt, voor de toepassing van deze wet, geacht de werkgever te zijn van de in dit artikel vermelde personen.
De Koninklijke Belgische Wielrijdersbond maakt het afleveren van een vergunning afhankelijk van het afleveren van een waarborg door derden ten belope van de bijdrage die door de Koninklijke Belgische Wielrijdersbond als werkgever betaald moet worden, verhoogd met de beheerskosten.
De last die uit de toepassing van deze wet volgt voor de werkgever, mag rechtstreeks noch onrechtstreeks afgewenteld worden op de werknemers, inzonderheid door het verhogen van de prijs der vergunning.
§ 3. Voor de berekening van de bijdragen aan de Rijksdienst voor Sociale Zekerheid, worden alle dagen die begrepen zijn in de periode van geldigheid van de vergunning als arbeidsdagen beschouwd, behoudens de dagen die begrepen zijn in de periodes gedekt door vergoedingen uitgekeerd bij toepassing van de verplichte ziekte- en invaliditeitsverzekering of door vergoedingen wegens tijdelijke arbeidsongeschiktheid toegekend ingevolge de wetgeving op de arbeidsongevallen.]1
----------
(1)<Ingevoegd bij W 2021-12-27/01, art. 131, 080; Inwerkingtreding : 01-01-2022>
```

### social-security-act-1969 p-e83c0dd31932819cba7558be (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 2.§ 1. De Koning kan, bij in Ministerraad overlegd besluit, en na het advies van de Nationale Arbeidsraad te hebben ingewonnen:
1° onder de voorwaarden die Hij bepaalt, de toepassing van deze wet uitbreiden tot de personen die, zonder door een arbeidsovereenkomst te zijn verbonden, tegen loon arbeidsprestaties onder het gezag van een ander persoon verrichten of die een arbeid verrichten in gelijkaardige voorwaarden, als die van een arbeidsovereenkomst; alsdan wijst de Koning de persoon aan die als werkgever wordt beschouwd;
2° voor zekere categorieën werknemers die Hij bepaalt, de toepassing van deze wet tot een of meer van de bij artikel 5 opgesomde regelingen beperken;
3° voor zekere categorieën werknemers die Hij bepaalt, de bijzondere toepassingsmodaliteiten vastleggen, waarbij van zekere bepalingen van deze wet wordt afgeweken [1 , in dit geval kan Hij voor de werkgevers en de gebruikers van voormelde werknemers ook in bijzondere toepassingsmodaliteiten voorzien, waarbij van zekere bepalingen van deze wet wordt afgeweken]1 ;
4° onder de voorwaarden die Hij bepaalt, aan de toepassing van deze wet onttrekken de categorieën van werknemers, tewerkgesteld aan een arbeid die voor hen een bijkomstige betrekking is of die wezenlijk van korte duur is, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
§ 2. Wanneer de Koning gebruik maakt van de bevoegdheden welke Hem bij § 1, 1° en 2° worden opgedragen, breidt Hij bij hetzelfde besluit het toepassingsgebied uit van die regelingen bij artikel 5 opgesomd, waarvan Hij het genot tot de nieuwe verzekeringsplichtigen wil uitbreiden.
----------
(1)<W 2013-11-11/01, art. 2, 048; Inwerkingtreding : 01-10-2013>
```

### social-security-act-1969 p-0aebb1c26b50c28193ee1e49 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 2/1.
<Opgeheven bij W 2023-11-08/01, art. 2, 089; Inwerkingtreding : 01-07-2023>
```

### rsz-royal-decree-1969 p-a11574d2149afa86f0c4430f (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
(2)<KB 2010-09-03/08, art. 2, 149; Inwerkingtreding : 08-10-2010>
(3)<KB 2017-03-06/05, art. 1, 188; Inwerkingtreding : 31-03-2017>
(4)<KB 2021-05-20/08, art. 1, 219; Inwerkingtreding : 01-01-2021>
(5)<KB 2021-12-23/09, art. 1, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-02-14/05, art. 1, 228; Inwerkingtreding : 01-01-2022>
(7)<KB 2022-08-31/03, art. 1, 233; Inwerkingtreding : 01-10-2022>
(8)<KB 2023-03-13/03, art. 29, 243; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-e7ec5903e267bdeccab0c18c (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 17bis.[1 § 1. [4 Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten, bedoeld bij titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen en op voorwaarde dat hun werkgevers hen hebben aangegeven overeenkomstig artikel 7 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.]4
§ 2. [5 Worden eveneens aan de toepassing van de wet onttrokken, de studenten die de voorwaarden vervullen bedoeld in § 1 en aan de toepassing van de wet onttrokken werden met toepassing van artikel 17 op voorwaarde dat ze, tijdens hetzelfde kalenderjaar, maximum 190 uren werken in een tewerkstelling bedoeld in artikel 17 en maximum [7 650]7 uren in een tewerkstelling bedoeld in § 1. De driemaandelijkse maxima van artikel 17, § 1, derde lid, zijn van toepassing.]5
§ 3. [4 Bij een overschrijding van het maximum aantal arbeidsuren, zoals gespecifieerd in § 1, zijn de student en de werkgever bij wie hij tewerkgesteld is op het moment van de overschrijding, onderworpen aan de wet vanaf het [7 651e]7 uur van tewerkstelling voor zover de werkgever de student correct heeft aangegeven overeenkomstig artikel 7 van het voornoemde besluit van 5 november 2002.]4]1
[6 § 4. [7 ...]7]6
----------
(1)<KB 2011-09-12/19, art. 1, 151; Inwerkingtreding : 01-01-2012>
(4)<KB 2016-12-13/02, art. 1, 185; Inwerkingtreding : 01-01-2017>
(5)<KB 2021-12-23/09, art. 2, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-12-19/07, art. 1, 237; Inwerkingtreding : 01-01-2023>
(7)<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>
```

### rsz-royal-decree-1969 p-698cba040adab6341618b842 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 17ter. <KB 1994-04-11/44, art. 1, 055; Inwerkingtreding : 01-01-1994> (§ 1. Aan de toepassing van de wet worden onttrokken de werknemers die tewerkgesteld zijn bij :
1° het aanleggen van hopplanten en het plukken van hop,
2° het plukken van tabak,
3° het kuisen en sorteren van teenwilgen,
en die manuele en occasionele arbeid verrichten voor zover deze tewerkstelling in de loop van een kalenderjaar vijfentwintig arbeidsdagen niet overschrijdt en deze werknemers niet aan de wet onderworpen zijn of geweest zijn om reden van een activiteit in dezelfde sectoren in de loop van datzelfde kalenderjaar, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
De periodes waarin de tewerkstelling zonder onderwerping aan de wet zoals bedoeld in vorig lid kan gebeuren, worden voor ieder van de betrokken sectoren als volgt vastgesteld :
- aanleggen en plukken van hop : respectievelijk vanaf 1 april tot 1 juni en vanaf 25 augustus tot 10 oktober, voor zover deze tewerkstelling in de loop van de eerstgenoemde periode acht arbeidsdagen niet overschrijdt;
- plukken van tabak : vanaf 10 juli tot 10 september;
- kuisen en sorteren van teenwilgen : vanaf 1 januari tot 28 februari en vanaf 5 november tot 31 december.) <KB 1999-02-15/37, art. 1, 080; Inwerkingtreding : 01-04-1999>
§ 2. Van 1 januari 1994 tot 30 juni 1994 worden eveneens onttrokken aan de toepassing van de wet, de werknemers die tewerkgesteld worden bij een werkgever die ressorteert onder het Paritair Comité voor het tuinbouwbedrijf en dit in het kader van een seizoen- of gelegenheidsgebonden piekperiode die vijfentwintig dagen per jaar niet mag overschrijden, evenals hun werkgever.
Deze onttrekking aan onderwerping geldt uitsluitend voor het seizoen- of gelegenheidspersoneel dat niet als regelmatig werknemer in de land- of tuinbouwsector tewerkgesteld is en voor zover de tewerkstelling bij één of meerdere werkgevers die ressorteren onder het Paritair Comité voor het tuinbedrijf per kalenderjaar niet meer bedraagt dan vijfentwintig arbeidsdagen.
De werkgever die zich op deze onttrekking beroept, moet de bij hem in dit verband tewerkgestelde werknemers vermelden in het enig sociaal document in het tuinbouwbedrijf, bedoeld in het koninklijk besluit van 30 december 1991 tot instelling van een enig sociaal document in het tuinbouwbedrijf.
Op eenvoudige aanvraag van de Rijksdienst voor sociale zekerheid aan de werkgever moeten, desgevallend schriftelijk, de gegevens vermeld in het enig sociaal document hem medegedeeld worden.
De werkgever die het enig sociaal document niet of niet volledig bijhoudt voor de bij hem in het raam van dit artikel tewerkgestelde werknemers, verliest het voordeel van de onttrekking.
```

### rsz-royal-decree-1969 p-1bb61bc59121d1554434762b (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 3bis.<KB 2003-03-26/61, art. 1, 116; Inwerkingtreding : 01-07-2003> De toepassing van de wet wordt verruimd tot de gerechtigden op een doctoraatsbeurs, die in toepassing van de fiscale wetgeving vrijgesteld is van belasting, en tot de gerechtigden op een postdoctoraatsbeurs, voor zover de doctoraats- of postdoctoraatsbeurs toegekend wordt door een door private personen ingerichte universitaire instelling, bedoeld bij artikel 1 van het decreet van de Franse Gemeenschap van 5 september 1994 tot regeling van de universitaire studies en de academische graden of bij artikel 3 van het decreet van de Vlaamse Gemeenschap van 12 juni 1991 betreffende de universiteiten in de Vlaamse Gemeenschap; deze instelling wordt beschouwd als hun werkgever.
[2 Wat betreft de doctoraatsbeurs of de postdoctoraatsbeurs, die aan bovenvermelde voorwaarden voldoet, maar die toegekend wordt aan personen die niet in aanmerking komen voor de toepassing van de Europese verordeningen betreffende de sociale zekerheid, noch voor de toepassing van de internationale overeenkomsten inzake sociale zekerheid waar België door gebonden is, wordt de toepassing van de wet beperkt tot de regeling inzake verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en uitkeringen, en tot de regeling betreffende de jaarlijkse vakantie van de werknemers.]2
----------
(1)<KB 2014-04-28/13, art. 1, 173; Inwerkingtreding : 01-01-2015>
(2)<KB 2022-10-07/12, art. 5, 234; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-5a267ed9c0bc49212df1983b (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 4.[1 De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken.]1
----------
(1)<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-ec942b7da81af09616be6777 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 5.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-f6f8a621b9d2a6b068702a36 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 15bis.<KB 2007-06-03/32, art. 2, 136; Inwerkingtreding : onbepaald en uiterlijke op : 01-07-2009>> De toepassing van de wet wordt verruimd wat betreft de regeling voor verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en sector uitkeringen [2 ...]2 tot de volgende personen :
1° de geneesheren in opleiding tot geneesheer-specialist, in het raam van de regelen bepaald ter uitvoering van artikel 153, § 4, van de wet van 9 augustus 1963 tot instelling en organisatie van een regeling voor verplichte ziekte- en invaliditeitsverzekering, alsmede tot de verplegingsinstellingen waar de opleiding wordt gevolgd;
2° de geneesheren in opleiding tot huisarts, [1 alsmede tot de coördinatiecentra voor de opleiding in de huisartsgeneeskunde via dewelke deze geneesheren in opleiding tot huisarts hun opleiding volgen]1.
[2 ...]2.
----------
(1)<KB 2009-07-17/06, art. 1, 144; Inwerkingtreding : 01-07-2009>
(2)<KB 2014-04-28/13, art. 10, 173; Inwerkingtreding : 01-01-2015>
Afdeling 3. _ Uitsluitingen.
```

### rsz-royal-decree-1969 p-dee9fd1eab471f384e1abc6b (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 16.<KB 1987-08-24/30, art. 1, 018; Inwerkingtreding : 01-10-1987> Aan de toepassing van de wet worden onttrokken, de werknemers die occasionele arbeid verrichten, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
[1 Wordt beschouwd als occasionele arbeid, de activiteit of activiteiten verricht ten behoeve van het huishouden van de werkgever of zijn gezin, met uitzondering van manuele huishoudelijke activiteiten, voor zover de werknemer deze occasionele activiteiten binnen deze huishouding niet beroepsmatig en geregeld ontplooit en voor zover de activiteiten niet meer dan acht uur per week bij één of meerdere werkgevers bedragen.]1
----------
(1)<KB 2014-07-13/04, art. 1, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-2a6f55279e40b70f33866d67 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 16bis. <Ingevoegd bij KB 1999-06-13/53, art. 1; Inwerkingtreding : 01-01-2000> Aan de toepassing van de wet worden onttrokken de werknemers die arbeidsprestaties verrichten in het kader van een PWA-arbeidsovereenkomst, bedoeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, evenals de werkgevers uit hoofde van hun tewerkstelling van die werknemers.
```

### rsz-royal-decree-1969 p-eead89272e228e6c6b0d3644 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867; excerpt; retrieve the complete passage with source.passages)

```text
Art. 17.<KB 1985-08-02/42, art. 1, 006> (§ 1. Aan de toepassing van de wet worden onttrokken voor zover de bedoelde betrekking in de loop van een kalenderjaar 25 arbeidsdagen niet overschrijdt bij één of meer werkgevers :) <KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>
1° (het Rijk, de Gemeenschappen, de Gewesten, de bij de Rijksdienst voor sociale zekerheid [3 ...]3 aangesloten provinciale en plaatselijke overheidsdiensten, en de personen die zij tewerkstellen in een betrekking die arbeidsprestaties meebrengt, verricht) : <KB 1997-08-08/12, art. 1, 1°, 073; Inwerkingtreding : 01-07-1997>
a) als verantwoordelijk leider, beheerder, huismeester, monitor of adjunct-monitor in de cyclussen voor vakantiesport tijdens de schoolvakanties, de vrije dagen of de gedeelten in het onderwijs, of als animator van socio-culturele en sportactiviteiten tijdens de vrije dagen of daggedeelten in het onderwijs.
b) bij wijze van inleiding, aanschouwelijke voordracht of lezing, die plaats hebben na 16 u 30 of tijdens de vrije dagen of daggedeelten in het onderwijs.
2° de [1 Vlaamse Radio- en Televisieomroep (VRT)]1, de "Radio-Télévision culturelle francaise" (R.T.B.F.) en de "Belgische Rundfunk- und Fernsehnzentrum (B.R.F.)" alsmede de personen die, in hun organiek personeelskader opgenomen, daarenboven in hoedanigheid van artiest tewerkgesteld worden;
3° (het Rijk, de Gemeenschappen, de Gewesten, de provinciale en plaatselijke besturen, evenals de werkgevers georganiseerd als vereniging zonder winstoogmerk of vennootschap met een sociaal oogmerk waarvan de statuten bepalen dat de vennoten geen vermogensvoordeel nastreven, die vakantiekolonies, speelpleinen en sportkampen inrichten en de personen die zij als beheerder, huismeester, monitor of bewaker, alléén tijdens de schoolvakanties tewerkstellen); <KB 1997-08-08/12, art. 1, 2°, 073; Inwerkingtreding : 01-07-1997>
4° [5 de door de bevoegde overheden erkende organisaties of organisaties die aangesloten zijn bij een erkende koepelorganisatie en die tot taak hebben socio-culturele vorming en/of sportinitiatie en/of sportactiviteiten te verstrekken, en de personen die buiten hun werk- of schooluren of tijdens de schoolvakanties door deze organisaties worden tewerkgesteld als animator, leider, monitor, coördinator, sporttrainer, sportlesgever, sportcoach, jeugdsportcoördinator, terreinverzorgers-materiaalmeester, lesgever, coach, procesbegeleider en de organisaties van de door de bevoegde overheden erkende amateurkunsten-sector of organisaties die aangesloten zijn bij een erkende koepelorganisatie, die personen tewerkstellen als artistiek
[... 547 characters]
. <KB 1991-02-15/31, art. 8, 035; Inwerkingtreding : 17-03-1991>
(6° De inrichters van sportmanifestaties en de personen die zij uitsluitend op de dag van deze manifestaties tewerkstellen. Deze bepaling vindt geen toepassing op de [6 personen die de verplichting aangaan zich voor te bereiden op of deel te nemen aan een sportcompetitie of -exhibitie onder het gezag van een ander persoon tegen loon in toepassing van de wet van 24 februari 1978 betreffende de betaalde sportbeoefenaars of van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of op de houders van een vergunning van "eliterenner met contract" afgeleverd door de Koninklijke Belgische Wielrijdersbond]6;)
[5 7° de organisatoren van socioculturele manifestaties en de personen die ze tewerkstellen voor maximaal 32 uren, te spreiden volgens de behoeften op de dag van het evenement en 3 dagen voor of na het evenement, met uitsluiting van artistieke prestaties die al worden gedekt of in aanmerking komen voor de forfaitaire onkostenvergoeding in de zin van artikel 1bis, § 3, tweede lid, van de wet of bedoeld in artikel 17sexies van dit besluit.]5 <KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>
[4 In afwijking van het eerste lid worden voor het jaar 2021 de werkgevers en de werknemers bedoeld in 1°, 3°, 4° en 5° van het eerste lid onttrokken aan de toepassing van de wet, voor zover de betrekking in de loop van het kalenderjaar niet meer dan 50 werkdagen overschrijdt, bij één of meer werkgevers.]4
[5 In afwijking van het eerste lid, worden de werkgevers en de werknemers bedoeld in 1° en 3° tot en met 7° van het eerste lid onttrokken aan de toepassing van de wet, voor zover de bedoelde betrekking in de loop van een kalenderjaar niet meer dan:
1° 300 uren overschrijdt, met een kwartaalplafond overeenstemmend met 190 uren tijdens het derde kwartaal en 100 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers voor activiteiten die onder het toepassingsgebied van dit artikel vallen;
2° In afwijking van de bepaling onder 1°, 450 uren overschrijdt, met een kwartaalplafond overeenstemmend met 285 uren tijdens het derde kwartaal en 150 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers voor de activiteiten die verband houden met de sportinitiatie of sportactiviteiten die onder het toepassingsgebied van dit artikel vallen.
De in het derde lid vastgestelde maxima kunnen gecumuleerd worden zonder evenwel de maxima bedoeld in het derde lid, 2° te overschrijden.
Indien één van de in het derde en vierde lid vastgestelde maxima wordt overschreden, vallen alle gewerkte arbeidsuren bij de werkgever bij wie de overschrijding zich voordoet, onder de toepassing van de wet, voor alle vergoedingen die dezelfde werkgever gedurende het kalenderjaar aan de werknemer heeft betaald. Deze bepaling is eveneens van toepassing op de in artikel 17bis van dit besluit bedoelde werknemers, indien het in artikel 17bis, § 2, bedoelde jaarlijkse maximum van 190 uren en/of de in het derde lid van dit artikel bedoelde driemaandelijkse maxima worden overschreden.]5
[5 § 1/1. Het leveren van prestaties in de context van dit artikel, is niet toegestaan indien de werkgever en de betrokken werknemer door een arbeidsovereenkomst, een statutaire aanstelling of een aannemingsovereenkomst waren verbonden gedurende de periode van een jaar voorafgaand aan het begin van de prestaties.
Het leveren van prestaties in de context van dit artikel is evenmin toegestaan indien de werknemer werd tewerkgesteld door de werkgever in het kader van een overeenkomst gesloten in toepassing van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Het verbod bepaald in het eerste en het tweede lid is nie
[... 676 characters after]
```

### rsz-royal-decree-1969 p-27ffd6e583844bf4c8371f00 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Het verbod bedoeld in het eerste en tweede lid is niet van toepassing op personen bedoeld in § 1, eerste lid, 2°, van dit artikel.]5
[7 Het verbod bedoeld in het eerste en tweede lid is niet van toepassing op personen die een arbeidsovereenkomst of een overeenkomst voor het verrichten van diensten hebben gesloten via een Sociaal Bureau voor Kunstenaars tussen 31 december 2020 en 1 oktober 2022. Deze bepaling is van toepassing op de in het kader van deze overeenkomst geleverde prestaties tot en met 30 september 2023.]7
[8 § 1/2. Het uitoefenen van activiteiten in toepassing van § 1, eerste lid, 4° en 7°, is niet toegestaan wanneer:
1° de uitvoerder gedurende hetzelfde kalenderjaar voor dezelfde werkgever (of opdrachtgever) activiteiten uitoefent die op grond van artikel 17sexies zijn vrijgesteld van de toepassing van de wet, tenzij de uitvoerder en de opdrachtgever het bewijs leveren van het verschil in de aard van de activiteiten tussen de verschillende activiteiten
2° de uitvoerder op dezelfde dag voor dezelfde werkgever (of opdrachtgever) activiteiten uitoefent die op grond van artikel 17sexies zijn vrijgesteld van de toepassing van de wet, tenzij de uitvoerder en de opdrachtgever het bewijs leveren van het verschil in de aard van de prestaties tussen de verschillende activiteiten.]8
§ 2. [1 Dit artikel is alleen toepasselijk zo de werkgever vóór elke tewerkstelling ervan aangifte doet bij de [3 Rijksdienst voor Sociale Zekerheid]3.]1
[1 Tweede lid opgeheven.]1
[2 § 3. [3 De aangifte van tewerkstelling bedoeld in paragraaf 2, moet door de werkgever voorafgaand aan elke dag van tewerkstelling afzonderlijk gebeuren langs elektronische weg, onder de vorm en volgens de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels]3.
[5 In afwijking van het eerste lid, betreffende de werkgevers en de werknemers bedoeld in § 1, eerste lid, 1° en 3° tot en met 7°, moet de aangifte zoals bedoeld in § 2 van het aantal uren dat de werknemer tewerkgesteld zal worden voorafgaandelijk per tewerkstelling door de werkgever gebeuren langs elektronische weg, onder de vorm en volgens de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.]5
§ 4. [3 ...]3;
§ 5. [3 ...]3.
§ 6. [3 ...]3.
§ 7. De werkgever dient de werknemer op de hoogte te stellen van de aangifte en de inhoud ervan. Dit kan gebeuren op welke wijze ook. De bewijslast berust bij de werkgever.
§ 8. [3 ...]3.
§ 9. [3 ...]3.]2
[5 § 10. Voor de werknemer die, in het kader van een in dit artikel bedoelde betrekking, meer dan 190 arbeidsuren gepresteerd heeft en vervolgens is aangeworven in het kader van een studentenarbeidsovereenkomst als bedoeld in titel VII van de voornoemde wet van 3 juli 1978, wordt het aantal uren studentenarbeid, verminderd met de uren die de voornoemde 190 uren overschrijden.
§ 11. Voor de toepassing van dit artikel wordt onder "arbeidsdagen" verstaan een dag van 8 uren.
Op de aangifte zoals bedoeld in § 2 wordt ieder begonnen uur aangegeven als een volledig uur.]5
----------
(1)<KB 2010-09-03/08, art. 1, 149; Inwerkingtreding : 08-10-2010>
```

### social-security-act-1969 p-46dd4b219708563ffe8f0b0e (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 1bis.[1 § 1. Deze wet vindt eveneens toepassing op de personen die over een kunstwerkattest beschikken of reeds beschikt hebben, en die omdat ze niet door een arbeidsovereenkomst kunnen zijn verbonden omdat het element "gezag" ontbreekt voor het bestaan van de overeenkomst in de zin van de artikelen 2, 3 en 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, tegen betaling van een loon en in opdracht van een natuurlijke persoon of rechtspersoon activiteiten verrichten zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers.
In dat geval wordt de opdrachtgever als de werkgever beschouwd en moet hij de verplichtingen bedoeld in de artikelen 21 en volgende naleven, alsook de verplichting om een vergoeding te voorzien die gelijk is of hoger dan het loon waarop een werknemer voor eenzelfde functie bij dezelfde opdrachtgever recht zou hebben gehad, en in elk geval minstens gelijk aan het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43.
§ 2. De kunstwerker maakt enkel gebruik van deze bepaling indien hij vrijwillig kiest voor de toepassing ervan in zijn professionele relaties met een opdrachtgever.
§ 3. Deze bepaling vindt geen toepassing wanneer de persoon de activiteit verricht ter gelegenheid van gebeurtenissen in zijn familiekring.
§ 4. De eerste paragraaf is niet van toepassing op de personen die de activiteiten verrichten in het kader van de rechtspersoon waarvan ze mandataris zijn, zoals bedoeld in artikel 3, § 1, vierde en vijfde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen.
§ 5. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies van de Nationale Arbeidsraad te hebben ingewonnen, de voorwaarden onder welke § 1 niet van toepassing is op personen die activiteiten verrichten, zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, met uitsluiting van artistiek-technische en artistiek-ondersteunende activiteiten, waarvoor zij enkel onkostenvergoedingen bepaald in hetzelfde besluit ontvangen.]1
----------
(1)<W 2022-12-16/09, art. 18, 091; Inwerkingtreding : 01-01-2024>
```

### social-security-act-1969 p-58cc8af3febf3c6524c54455 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 2/4.[1 De toepassing van de wet wordt uitgebreid naar de gelegenheidswerknemers tewerkgesteld bij een werkgever die ressorteert onder het paritair comité voor de begrafenisondernemingen.
Worden in de zin van dit artikel als gelegenheidswerknemers beschouwd : de werknemers die in de sector van de begrafenisondernemingen ter gelegenheid van een overlijden, occasioneel in dienst genomen worden en verbonden zijn door een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk. Het gaat daarbij uitsluitend om de werknemers die :
- taken als bode verrichten, transporten verzorgen, opbaringen verzorgen, een rouwkapel plaatsen, het onthaal in het rouwcentrum verzorgen en/ of bij de koffietafel helpen;
- de kist met het stoffelijk overschot of de urne met de as van de overledene dragen en in de (ceremonie)wagen plaatsen, de nabestaanden begeleiden en/of de (ceremonie)wagen besturen en net houden;
[2 - rouwdrukwerk klaarmaken voor verzending: plooien, in omslagen steken;
- kleine werkzaamheden op de begraafplaats uitvoeren, zoals accessoires plaatsen of wegnemen;
- kleine, niet-regelmatige onderhoudswerkzaamheden in en aan gebouwen in functie van bezoeken en ceremonies uitvoeren.]2
Voor deze werknemers geldt een verplichte tijdregistratie met opgave van het tijdstip van het begin en van het einde van de prestaties in de dimona.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 49, 072; Inwerkingtreding : 01-04-2019>
(2)<W 2022-12-26/01, art. 50, 088; Inwerkingtreding : 01-01-2023>
```

### social-security-act-1969 p-a5d29f41a79dbbed065ad32a (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 3.Onverminderd het bepaalde in [1 Europese verordeningen of internationale overeenkomsten die onder meer betrekking hebben op de sociale zekerheid en waar België door gebonden is]1 en artikel 13, tweede lid, van de wet van 17 juli 1963 betreffende de overzeese sociale zekerheid, is deze wet van toepassing op de werknemers die in België in dienst zijn van een in België gevestigde werkgever of verbonden zijn aan een in België gevestigde exploitatiezetel.
----------
(1)<W 2022-12-05/06, art. 4, 087; Inwerkingtreding : 01-01-2021>
```

### social-security-act-1969 p-4f568d5f42ba6f9e2bd405d3 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 3bis. <Ingevoegd bij KB 2001-06-10/58, art. 1; Inwerkingtreding : 01-01-2003> Voor de toepassing van deze wet en haar uitvoeringsbesluiten gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
```

### social-security-act-1969 p-d6bd5e408c81ee62e8c45c35 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 1ter.[1 Deze wet is eveneens van toepassing op de flexi-jobwerknemers en de werkgevers [3 bedoeld in artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken]3 die door een flexi-jobarbeidsovereenkomst verbonden zijn.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 13, 059; Inwerkingtreding : 01-12-2015>
(2)<W 2017-12-25/01, art. 40, 067; Inwerkingtreding : 01-01-2018>
(3)<W 2026-06-28/03, art. 2, 093; Inwerkingtreding : 01-07-2026>
```

### wellbeing-at-work-code-2017 p-0e12552061c601bb9ce167ed (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-24.Elke klacht over beroepsfouten die de [1 preventieadviseur-arbeidsarts]1 worden verweten, wordt meegedeeld aan de betrokken [1 arts]1 sociaal inspecteur van de algemene directie TWW die, wanneer na onderzoek waaruit blijkt dat de klacht gegrond is, de [1 Orde der artsen]1 ervan in kennis stelt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - De verschillende vormen van gezondheidsbeoordeling
Afdeling 1. - Voorafgaande gezondheidsbeoordeling
```

### wellbeing-at-work-code-2017 p-3d60d2d9bd035017904681f4 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-25.[1 � 1.]1 De werkgever onderwerpt de volgende werknemers aan een voorafgaande gezondheidsbeoordeling :
1� de werknemers die in dienst worden genomen om te worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico;
2� de werknemers die in dienst zijn en aan wie een andere functie wordt toegewezen in de onderneming of inrichting, waardoor zij worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico, waarin zij voorheen niet waren tewerkgesteld of waardoor zij voor het eerst in dergelijke functie of aan dergelijke activiteit worden tewerkgesteld.
De bepaling van het eerste lid, 2� is niet van toepassing indien de wijziging van functie het gevolg is van de toepassing van de bepalingen van hoofdstuk VI van deze titel.
[1 � 2. De werknemers die onderworpen zijn aan een voorafgaande gezondheidsbeoordeling overeenkomstig � 1, worden in elk geval na 12 maanden aan een periodieke gezondheidsbeoordeling onderworpen, om de gevoeligheid van de werknemer voor het specifieke risico waaraan hij is blootgesteld na te gaan. Vervolgens geldt de vastgelegde frequentie in functie van het risico zoals bedoeld in bijlage I.4-5.]1
----------
(1)<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-326a95144945babc1fb4d3fa (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-26.Bij de voorafgaande gezondheidsbeoordeling neemt de [1 preventieadviseur-arbeidsarts]1 zijn beslissing betreffende de geschiktheid van de werknemer, en deelt hij ze mee aan de werknemer en de werkgever, op ��n van de volgende ogenblikken :
1� in het geval bedoeld in artikel I.4-25, 1�, vooraleer de werknemer effectief tewerkgesteld wordt in de desbetreffende functie of aan de desbetreffende activiteit;
2� in het geval bedoeld in artikel I.4-25, 2�, vooraleer de wijziging van de functie of activiteit wordt doorgevoerd en voor zover deze wijziging effectief gebeurt, onder voorbehoud van de beslissing van de [1 preventieadviseur-arbeidsarts]1.
In afwijking van het eerste lid, 1� mogen de voorafgaande gezondheidsbeoordeling en de betekening van de beslissing ook gebeuren vooraleer de arbeidsovereenkomst gesloten wordt, voor zover deze gezondheidsbeoordeling de laatste stap is in de procedure van werving en selectie en de arbeidsovereenkomst, onder voorbehoud van de beslissing van de [1 preventieadviseur-arbeidsarts]1, effectief tot stand komt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-0c107c1f71e1ccd68ad25317 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-27.� 1. De voorafgaande gezondheidsbeoordeling bevat minstens volgende handelingen :
1� het uitvoeren en het optekenen van de beroepsanamnese en de medische voorgeschiedenis van de werknemer;
2� een klinisch onderzoek van de algemene gezondheidstoestand en biometrische onderzoeken indien de [1 preventieadviseur-arbeidsarts]1 dit noodzakelijk acht;
3� de opsporing van afwijkingen en contra-indicaties om de werkpost in te nemen of de activiteit daadwerkelijk uit te oefenen.
� 2. Deze beoordeling wordt aangevuld met de volgende bijkomende handelingen indien specifieke reglementaire bepalingen van de codex zulks vaststellen :
1� een gericht onderzoek of gerichte functionele tests toegespitst op de betrokken fysiologische systemen die moeten onderzocht worden omwille van de aard van de blootstelling of de vereisten van de uit te voeren activiteiten. De gekozen onderzoekstechnieken beantwoorden aan de beroepsnormen inzake veiligheid;
2� een specifiek biologisch toezicht waarbij betrouwbare en gevalideerde indicatoren gebruikt worden die specifiek zijn voor het chemisch agens en zijn metabolieten of voor het biologisch agens;
3� een test naar vroegtijdige en omkeerbare effecten ten gevolge van de blootstelling, bedoeld om het risico op te sporen;
4� een radiografisch onderzoek van de borstorganen indien dit vooraf gerechtvaardigd werd volgens de principes, bepaald in artikel 51 van het algemeen reglement ioniserende stralingen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-d695d723f611a7a35a610896 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-28.De [1 preventieadviseur-arbeidsarts]1 mag de in artikel I.4-25 bedoelde kandidaten en werknemers vrijstellen van alle of een deel van de handelingen die deel uitmaken van de voorafgaande gezondheidsbeoordeling indien zij deze onlangs hebben ondergaan, mits :
1� hij in kennis wordt gesteld van het resultaat van deze handelingen;
2� de tijdspanne die verstreken is sinds de uitvoering van die handelingen niet groter is dan het tijdsverloop tussen de periodieke gezondheidsbeoordelingen die worden voorzien voor de werknemers die een gelijkaardige werkpost bezetten of een gelijkaardige activiteit met welbepaald risico uitoefenen en onderworpen zijn aan het gezondheidstoezicht.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. [1 - Periodiek gezondheidstoezicht]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-f3a0737f90dc168cbe7e7a5f (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-29.[1 De werknemers bedoeld in artikel I.4-3, � 1 worden aan een periodiek gezondheidstoezicht onderworpen zoals bepaald in bijlage I.4-5.]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-6a265891010b9db39986dbd0 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-70.[2 Onder voorbehoud van de toepassing van artikel I.4-69, is de werkgever ertoe gehouden de werknemer die tijdelijk of definitief ongeschikt is verklaard voor het overeengekomen werk door een beslissing van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, aan het werk te houden overeenkomstig de aanbevelingen van de preventieadviseur-arbeidsarts geformuleerd op het formulier voor de gezondheidsbeoordeling.]2 Hij volgt hiertoe de procedure zoals voorzien in de artikelen I.4-74 tot I.4-78 met het oog op het opstellen van een re-integratieplan.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2022-09-11/03, art. 4, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-538795181998a6098038782f (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-71.De werknemer met een ernstige besmettelijke ziekte, die verplicht is om ziekteverlof te nemen dat aanbevolen werd door de [1 preventieadviseur-arbeidsarts]1 op het formulier voor de gezondheidsbeoordeling, is er toe gehouden zonder verwijl zijn behandelende arts te raadplegen met wie de [1 preventieadviseur-arbeidsarts]1 contact zal hebben genomen.
In dit geval zijn de bepalingen met betrekking tot het onderzoek bij werkhervatting bedoeld in de artikelen I.4-34 en I.4-35 op deze werknemer van toepassing.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK VI. [1 - Werkhervatting voor arbeidsongeschikte werknemers]1
----------
(1)<KB 2022-09-11/03, art. 5, 020; Inwerkingtreding : 01-10-2022>
Afdeling 1. [1 - Contact met de arbeidsongeschikte werknemer met het oog op het informeren over de mogelijkheden bij werkhervatting]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 6, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-5edc8734f9585ff1761b990a (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-71/1.[1 Zonder afbreuk te doen aan artikel I.4-22, en in opvolging van artikel I.4-4, � 3 [2 en van de beschikbare informatie over de arbeidsongeschiktheid van de werknemer]2, informeert de preventieadviseur-arbeidsarts, of zijn verpleegkundig personeel, de arbeidsongeschikte werknemer zo snel mogelijk over de mogelijkheden bij werkhervatting, met inbegrip van de mogelijkheid om [2 een gesprek te hebben met de preventieadviseur-arbeidsarts of zijn verpleegkundig personeel,]2 een bezoek voorafgaand aan de werkhervatting te vragen of een re-integratietraject op te starten, met het oog op het faciliteren van werkhervatting via aanpassingen aan de werkpost en/of via aangepast of ander werk.]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 6, 020; Inwerkingtreding : 01-10-2022>
(2)<KB 2025-12-17/05, art. 5, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-5489b82b46e1c1f2f1b16c14 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-72.Het re-integratietraject bedoeld in dit hoofdstuk beoogt de re-integratie te bevorderen van de werknemer die het overeengekomen werk niet kan uitoefenen, door deze werknemer :
- ofwel tijdelijk een aangepast of een ander werk te geven in afwachting van het opnieuw uitoefenen van zijn overeengekomen werk,
- ofwel definitief een aangepast of een ander werk te geven indien de werknemer definitief ongeschikt is voor het uitoefenen van zijn overeengekomen werk.
[1 In geval van een arbeidsongeval of beroepsziekte, kan het re-integratietraject bedoeld in deze afdeling ten vroegste worden opgestart voor de werknemer die het overeengekomen werk niet kan uitoefenen, op het moment waarop de tijdelijke arbeidsongeschiktheid die voortvloeit uit dit arbeidsongeval of deze beroepsziekte een einde heeft genomen in overeenstemming met de arbeidsongevallen- en beroepsziektewetgeving.]1
Het Comit� neemt deel aan het ontwikkelen van een globale omkadering van het re-integratiebeleid dat in de onderneming wordt gevoerd, overeenkomstig artikel I.4-79.
----------
(1)<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-59171ac552a6ae8a1925a868 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-73.[1 � 1. [2 De preventieadviseur-arbeidsarts start een re-integratietraject op om de werkhervatting van een arbeidsongeschikte werknemer te faciliteren, op verzoek van:
1� de werknemer, of zijn behandelend arts als de werknemer hiermee instemt;
2� de werkgever, als de werknemer hiermee instemt of als uit de inschatting bedoeld in � 1/1 blijkt dat de werknemer arbeidspotentieel heeft.]2
Het re-integratietraject vangt aan op de dag volgend op de dag waarop de preventieadviseur-arbeidsarts dit verzoek ontvangt. De preventieadviseur-arbeidsarts verwittigt de werkgever vanaf het ogenblik dat hij een re-integratieverzoek, zoals bedoeld in � 1, 1� heeft ontvangen. De preventieadviseur-arbeidsarts verwittigt de adviserend arts vanaf het ogenblik dat hij een re-integratieverzoek, zoals bedoeld in � 1, 1� of 2� heeft ontvangen.
[2 � 1/1. De werkgever vraagt aan de preventieadviseur-arbeidsarts en zijn verpleegkundig personeel om een inschatting te maken van het arbeidspotentieel van een werknemer die sinds minstens 8 weken arbeidsongeschikt is.
De preventieadviseur-arbeidsarts en zijn verpleegkundig personeel maken de inschatting van het arbeidspotentieel volgens een gestandaardiseerde werkwijze, opgesteld door de beroepsverenigingen van preventieadviseurs-arbeidsartsen in overleg met de FOD Werkgelegenheid, en op basis van de volgende elementen:
1� door gebruik te maken van de beschikbare informatie over de gezondheidstoestand en de mogelijkheden van de werknemer, verstrekt door de behandelend arts, de adviserend arts, de werkgever en de werknemer, evenals andere beschikbare informatie uit het gezondheidsdossier van de werknemer;
2� door indien nodig de verpleegkundige te vragen zo snel mogelijk contact op te nemen met de werknemer met het oog op het invullen van een vragenlijst die moet toelaten het arbeidspotentieel in te schatten, waarvan het model op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
Als uit deze inschatting blijkt dat de arbeidsongeschikte werknemer arbeidspotentieel heeft, worden de werkgever en de werknemer hierover ge&#1103;nformeerd, en:
1� kan de werkgever de preventieadviseur-arbeidsarts verzoeken om de werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting, of om een re-integratietraject op te starten;
2� vraagt de werkgever die twintig of meer werknemers tewerkstelt, aan de preventieadviseur-arbeidsarts om een re-integratietraject op te starten uiterlijk zes maanden na het begin van de arbeidsongeschiktheid van de werknemer.]2
� 2. De preventieadviseur-arbeidsarts nodigt de werknemer voor wie hij een re-integratieverzoek heeft ontvangen, [2 via een aangetekende zending]2 uit voor een re-integratiebeoordeling om:
- na te gaan of de werknemer op termijn het overeengekomen werk, desgevallend mits een aanpassing van de werkpost, opnieuw zal kunnen uitoefenen;
- na te gaan of een werkhervatting kan worden overwogen, op basis van de gezondheidstoestand en de mogelijkheden van de werknemer;
- na te gaan aan welke voorwaarden en modaliteiten het werk en/of de werkpost moet(en) beantwoorden om aangepast te zijn aan de gezondheidstoestand en de mogelijkheden van de werknemer.
[2 De werkgever zorgt ervoor dat de preventieadviseur-arbeidsarts over de nodige informatie beschikt om de arbeidsongeschikte werknemer te kunnen contacteren. De preventieadviseur-arbeidsarts en de werkgever doen de nodige inspanningen om ervoor te zorgen dat de uitnodiging de werknemer bereikt. De uitnodiging vermeldt dat de adviserend arts ge&#1103;nformeerd wordt als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts, en dat de werknemer in dat geval gesanctioneerd kan worden overeenkomstig de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen]2.
[2 Als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts nadat hij 2 keer werd uitgenodigd, informeert de preventieadviseur-arbeidsarts de adviserend arts hierover en deelt de data van de uitnodigingen mee. Als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts, nadat hij 3 keer werd uitgenodigd, waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit, wordt het re-integratietraject be�indigd, en worden de werkgever en de adviserend arts hierover ge�nformeerd.]2
� 3. Mits toestemming van de werknemer, kan de preventieadviseur-arbeidsarts met het oog op de re-integratiebeoordeling overleg plegen met de volgende personen:
1� de behandelend arts van de werknemer en/of de arts die het geneeskundig getuigschrift heeft opgemaakt;
2� de adviserend arts;
```

### wellbeing-at-work-code-2017 p-e4095f4f9745bb80b9ff78af (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
3� andere preventieadviseurs, in het bijzonder als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale aandoeningen;
4� andere personen die kunnen bijdragen tot het slagen van de re-integratie, zoals de Terug Naar Werk Co�rdinator binnen het ziekenfonds bedoeld in artikel 100, � 1/1 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, een (dis)ability-casemanager, een (arbeids)deskundige van de diensten en instellingen van de Gewesten en Gemeenschappen en/of hun partners, inzonderheid betreffende de mogelijkheden voor opleiding, aanpassingen aan de werkpost en/of begeleiding;
5� op vraag van de werknemer: de werkgever, met het oog op het bevorderen van het onderzoek naar de concrete mogelijkheden voor werk dat aangepast is aan de gezondheidstoestand van de werknemer.
De preventieadviseur-arbeidsarts onderzoekt indien nodig de werkpost van de werknemer met het oog op het nagaan van de mogelijkheden tot aanpassing van deze werkpost. Als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale aandoeningen, kan de preventieadviseur-arbeidsarts zich laten bijstaan door een preventieadviseur met deze specifieke deskundigheid.
De preventieadviseur-arbeidsarts maakt een verslag op van zijn bevindingen en van deze van de bij het overleg betrokken personen, dat wordt gevoegd in het gezondheidsdossier van de werknemer [2 en wordt, mits toestemming van de werknemer, gedeeld met de behandelend arts en de adviserend arts.]2
� 4. Op basis van zijn bevindingen na afloop van de onderzoeken en het overleg bedoeld in � 2 en � 3, neemt de preventieadviseur-arbeidsarts zo spoedig mogelijk ��n van de volgende beslissingen die hij vermeldt op het formulier voor de re-integratiebeoordeling:
a) BESLISSING A, die de volgende onderdelen bevat:
1� de vaststelling dat de werknemer op termijn het overeengekomen werk zal kunnen hervatten, desgevallend mits aanpassing van de werkpost, en in afwachting daarvan een aangepast of een ander werk kan uitvoeren;
2� de omschrijving van de voorwaarden en modaliteiten waaraan het aangepast of ander werk, en eventueel de werkpost, in tussentijd moet(en) beantwoorden, op basis van de huidige gezondheidstoestand en de mogelijkheden van de werknemer;
b) BESLISSING B, die de volgende onderdelen bevat:
1� de vaststelling dat de werknemer definitief ongeschikt is om het overeengekomen werk te verrichten, maar wel aangepast of ander werk kan uitvoeren. Hij neemt de medische verantwoording voor deze vaststelling op in het gezondheidsdossier van de werknemer;
2� de omschrijving van de voorwaarden en modaliteiten waaraan het aangepast of ander werk, en eventueel de werkpost, moet(en) beantwoorden, op basis van de huidige gezondheidstoestand en de mogelijkheden van de werknemer.
c) BESLISSING C, die de volgende onderdelen bevat:
1� de vaststelling dat het om medische redenen (voorlopig) niet mogelijk is om een re-integratiebeoordeling te doen, inzonderheid omdat het nog niet duidelijk is of de werknemer tijdelijk dan wel definitief ongeschikt is voor het overeengekomen werk of omdat de werknemer nog behandelingen moet ondergaan alvorens werkhervatting mogelijk is;
2� de kennisgeving dat het re-integratietraject wordt be�indigd, en ten vroegste 3 maanden na deze beslissing opnieuw kan worden opgestart, tenzij de preventieadviseur-arbeidsarts goede redenen heeft om van deze termijn af te wijken.
Bij de re-integratiebeoordeling en het bepalen van de voorwaarden en modaliteiten van het aangepast of ander werk heeft de preventieadviseur-arbeidsarts bijzondere aandacht voor de progressiviteit van de maatregelen die hij voorstelt, en houdt hij rekening met de mogelijkheden en eventuele beperkingen van de werknemer vanuit gezondheidsoverwegingen, evenals met de noodzakelijke en wenselijke aanpassingen van de taken en de relevante arbeidsomstandigheden en arbeidsvoorwaarden om de betrokken werknemer te kunnen re-integreren in medisch verantwoorde omstandigheden.
� 5. Uiterlijk binnen een termijn van 49 kalenderdagen, die aanvangt op de dag volgend op de dag waarop de preventieadviseur-arbeidsarts het re-integratieverzoek ontvangt, zorgt de preventieadviseur-arbeidsarts ervoor dat:
1� het formulier voor de re-integratiebeoordeling wordt overgemaakt aan de werkgever en aan de werknemer;
2� de adviserend arts op de hoogte wordt gebracht als hij beslissing C heeft genomen en het re-integratietraject werd be�indigd, zoals bedoeld in � 4, eerste lid, c);
3� de werknemer een toelichting ontvangt over de motieven voor de beslissing, evenals over de mogelijkheid om in voorkomend geval overeenkomstig artikel I.4-80 een beroep in te stellen tegen de vaststelling dat de werknemer definitief ongeschikt is om het overeengekomen werk te verrichten;
```

### wellbeing-at-work-code-2017 p-d7d50bbe2c15f55a80937e46 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-43. Voornoemd gepast gezondheidstoezicht wordt ingesteld om rekening te houden met de specifieke eigenschappen van de werknemers of de aard van de arbeidsrelatie bedoeld in artikel I.4-41, die tot gevolg hebben dat zij beschouwd worden als werknemers met bijzonder risico wegens hun grotere kwetsbaarheid of gevoeligheid, gebrek aan ervaring, verschillende ontwikkeling, en voor wie bijzondere maatregelen inzake bescherming en toezicht op de gezondheid moeten worden getroffen.
```

### wellbeing-at-work-code-2017 p-5256ed95a5ec06153b572a60 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-44. De werkgever mag de werknemers die behoren tot ��n van de categorie�n bedoeld in artikel I.4-41 noch weigeren in dienst te nemen, noch ontslaan louter en alleen om het feit dat zij behoren tot ��n van die categorie�n.
HOOFDSTUK V. - De beslissing van de [1 preventieadviseur-arbeidsarts]1 betreffende de beoordeling van de gezondheid
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 1. - Toepassingsgebied
```

### wellbeing-at-work-code-2017 p-404d345fd16acbe23eedcf45 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-45.Dit hoofdstuk is van toepassing op de beslissingen van de [1 preventieadviseur-arbeidsarts]1 betreffende de beoordeling van de gezondheid in het kader van de preventieve medische onderzoeken bedoeld in artikel I.4-15, met uitzondering van de beslissingen van de [1 preventieadviseur-arbeidsarts]1 naar aanleiding van een re-integratiebeoordeling van de werknemer voor wie hij een re-integratieverzoek overeenkomstig artikel I.4-73 heeft ontvangen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Formulier voor de gezondheidsbeoordeling
```

### wellbeing-at-work-code-2017 p-de461527ff030cc0d5f9a92b (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-2.Het gezondheidstoezicht op de werknemers heeft tot doel de gezondheid van de werknemers te bevorderen en te behouden door risico's te voorkomen. Dit gebeurt door het stellen van preventieve handelingen, waardoor de [1 preventieadviseur-arbeidsarts]1 in staat is om :
a) de tewerkstellingskansen te bevorderen voor iedereen, inzonderheid door het voorstellen aan de werkgever van aangepaste werkmethodes, van aanpassingen van de werkpost en door het zoeken naar aangepast werk, ook voor werknemers met een beperkte arbeidsgeschiktheid;
b) zo vroeg mogelijk beroepsziekten en arbeidsgebonden aandoeningen op te sporen;
c) de werknemers te informeren en te adviseren over de aandoeningen en gebreken waardoor zij eventueel zijn getroffen;
d) mee te werken aan het opsporen en het onderzoeken van de risicofactoren voor beroepsziekten en arbeidsgebonden aandoeningen;
e) te vermijden dat werknemers worden tewerkgesteld aan taken waarvan zij, wegens hun gezondheidstoestand, normaal de risico's niet kunnen dragen;
f) te vermijden dat personen tot het werk worden toegelaten die getroffen zijn door ernstige besmettelijke aandoeningen of die een gevaar betekenen voor de veiligheid van de andere werknemers;
g) de beslissing inzake de arbeidsgeschiktheid van een werknemer op het ogenblik van het medisch onderzoek te staven, door rekening te houden met :
1� de veiligheidsfunctie of functie met verhoogde waakzaamheid die hij daadwerkelijk uitoefent of zal uitoefenen, en die de gezondheid en veiligheid van andere werknemers in gevaar kan brengen;
2� de activiteit met welbepaald risico die zijn gezondheid aantast of kan aantasten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK II. - Verplichtingen van de werkgever in verband met de toepassing en de uitvoering van het gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-bef61f793356aa137274f7af (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-3.� 1. De werkgever neemt de nodige maatregelen opdat de werknemers die een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico uitoefenen, verplicht onder gezondheidstoezicht staan, en opdat de uitvoering van dit gezondheidstoezicht verloopt overeenkomstig de voorschriften van deze titel.
� 2. Het gezondheidstoezicht van werknemers is niet verplicht wanneer uit de resultaten van de risicoanalyse die uitgevoerd is in samenwerking met de [1 preventieadviseur-arbeidsarts]1 en die aan het voorafgaand advies van het Comit� werd voorgelegd, blijkt dat dit niet nodig is.
� 3. Over de betwistingen die kunnen voortvloeien uit de toepassing van de bepalingen bedoeld in � 1 en � 2 zal beslist worden door de [1 arts]1 sociaal inspecteur van de Algemene Directie TWW.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9ede12bc7b82b80db8e001f2 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-4.� 1. [1 ...]1
� 2. De werkgever verwittigt de [2 preventieadviseur-arbeidsarts]2 :
1� wanneer een werknemer klaagt over ongemakken of tekenen van een aandoening vertoont die kunnen worden toegeschreven aan zijn arbeidsomstandigheden;
2� wanneer hij vaststelt dat de lichamelijke of geestelijke toestand van een werknemer de risico's verbonden aan de werkpost onmiskenbaar verhoogt.
De [2 preventieadviseur-arbeidsarts]2 beoordeelt onafhankelijk of deze werknemer aan een gezondheidsbeoordeling moet worden onderworpen en of maatregelen kunnen worden genomen met het oog op de aanpassing van de arbeidsomstandigheden.
� 3. De werkgever neemt de nodige maatregelen om de [2 preventieadviseur-arbeidsarts]2 in kennis te stellen van elke arbeidsongeschiktheid van vier weken of meer, vastgesteld voor een werknemer die al dan niet onderworpen is aan het verplicht gezondheidstoezicht.
----------
(1)<KB 2019-05-14/07, art. 3, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (cited by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c; excerpt; retrieve the complete passage with source.passages)

```text
[... 1848 characters before]
etaalde bedragen, met uitzondering van de aanvullende bedragen die bepaald zijn bij nationale collectieve arbeidsovereenkomsten die voor 31 december 1974 in paritair comité zijn gesloten, en de bedragen die betaald worden aan de begunstigden bedoeld in de collectieve arbeidsovereenkomst van 7 juni 2006, afgesloten in het nationaal paritair comité voor de sport, betreffende het vakantiegeld van de betaalde voetballer, ten belope van het deel van de daarin vermelde vergoeding dat het wettelijk dubbel vakantiegeld overschrijdt.]21
[4 Met afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt als loon beschouwd, de vergoeding die rechtstreeks of onrechtstreeks door de werkgever in deze arbeidsovereenkomst, wordt betaald, aan de werknemer in deze arbeidsovereenkomst, ingevolge een binnen een termijn van 12 maanden na het einde van de arbeidsovereenkomst gesloten overeenkomst op grond waarvan de vroegere werknemer zich ertoe verbindt om geen personeel of zelfstandige medecontractanten af te werven van zijn vroegere werkgever hetzij in eigen naam en voor eigen rekening hetzij in naam en voor rekening van één of meerdere derden, en/of zich ertoe verbindt om geen soortgelijke activiteiten uit te oefenen als dewelke hij uitoefende bij zijn vroegere werkgever, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden van een concurrerende werkgever.]4
§ 2. Met afwijking van voornoemd artikel 2, eerste lid, worden niet als loon aangemerkt :
1° [de sluitingsvergoeding ten belope van een bedrag toegekend aan de werknemer per jaar anciënniteit in de onderneming en het totaal bedrag vermeld in artikel 23 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen, die wordt uitgekeerd aan werknemers in geval van sluiting van de onderneming die hen tewerkstelt onder de voorwaarden bedoeld in artikel 3, van voormelde wet van 26 juni 2002 en de sluitingsvergoeding die aan werknemers wordt toegekend in geval van de stopzetting van de activiteiten van de natuurlijke persoon of van de vereniging die hen tewerkstelt, voor zover de natuurlijke persoon of de onderneming aan de voorwaarden voldoet bedoeld in artikel 3 van voornoemde wet van 26 juni 2002, ten belope van dezelfde bedragen als bedoeld in artikel 23 van bovenvermelde wet van 26 juni 2002;] <KB 2007-07-13/34, art. 1, 138; Inwerkingtreding : 01-07-2007>
2° [5 de aan de werknemers verschuldigde vergoedingen, wanneer de werkgever zijn wettelijke, contractuele of statutaire verplichtingen niet nakomt, met uitzondering nochtans van de vergoedingen, verschuldigd naar aanleiding van :
a) de onregelmatige beëindiging van de arbeidsovereenkomst door de werkgever;
b) de eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden;
c) de eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden;
d) de beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord;]5
3° [6 ...]6
4° de bedragen die gelden als terugb
[... 2232 characters after]
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (cited by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
[10 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
5° de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;
6° de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;
7° de bedragen die aan de werknemers worden toegekend wegens hun aansluiting bij een vakorganisatie ten belope van het bedrag door de Minister van Sociale Voorzorg bepaald;
8° [de voordelen die door een Fonds voor bestaanszekerheid aan de werknemers worden toegekend in de vorm van zegels en die bepaald zijn bij regelingen welke vóór 1 januari 1970 werden ingevoerd;] <KB 24-10-1973, art. 1>
[9° de vergoedingen voor het toezicht in het kleuter- en lager onderwijs of voor de begeleiding van leerlingen in het leerlingenvervoer, toegekend aan leden van het onderwijzend of ander personeel die het bedoelde toezicht of de begeleiding bij wijze van bijkomende prestatie verrichten;] <KB 1985-08-12/42, art. 1, 008>
[10° de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week, alsook de vergoeding verschuldigd voor de periode van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis en de gelijkaardige voordelen betaald door een bestuur aangesloten bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[11° het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;] <KB 1987-12-11/49, art. 1, 021; volgens art. 3 : " Dit besluit treedt in werking op 1 januari 1988 behoudens voor de werkgevers en werknemers die gebonden zijn door een collectieve arbeidsovereenkomst waarin een maaltijdcheque ten voordele van de werknemers is voorzien. In dit geval zijn de bepalingen van dit besluit van toepassing bij het verstrijken van bedoelde collectieve arbeidsovereenkomst en uiterlijk op 1 januari 1989. ">
[12° het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[13° de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
14° [de volgende geschenken :
a) de geschenken in natura, in speciën of in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;
b) de geschenken in speciën of in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;
c) de geschenken in speciën of in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;
d) de geschenken in natura, in speciën of in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt.
De in voorgaande lid bedoelde geschenkcheques mogen enkel worden ingeruild bij de ondernemingen die vooraf een akkoord hebben gesloten met de emittenten van die betaalbons, moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speciën worden uitbetaald;] <KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007>
[14 De geldigheidsduur van de geschenkcheques, die in maart, april, mei en juni 2020 aflopen, wordt met 6 maanden verlengd. De minister bevoegd voor Sociale Zaken kan bij ministerieel besluit, na advies van de Nationale Arbeidsraad, een periode van meer dan 6 maanden vaststellen;]14
[16 De geldigheidsduur van de geschenkcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 aflopen, wordt met 6 maanden verlengd.]16
[15° het voordeel bedoeld in artikel 38, § 3quater, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;] <KB 1996-12-20/31, art. 1, 067; Inwerkingtreding : 01-01-1997>
```

### rsz-royal-decree-1969 p-7c6c2126877ad1e46e68d0f9 (context by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c; excerpt; retrieve the complete passage with source.passages)

```text
[2 16° de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen [8 met behulp van een vervoermiddel bedoeld in artikel 38, § 1, eerste lid, 14°, a) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992)]8 tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. De aanpassing gebeurt met behulp van de coëfficiënt [3 vermeld in artikel 178, § 3, [27 eerste lid,]27 2° van het Wetboek van de inkomstenbelastingen 1992]3. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot de hogere of lagere cent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.]2 [27 Het gedeelte van de kilometervergoeding dat het bedrag van [28 1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen. Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de coëfficiënt vermeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. De kilometervergoeding wordt eveneens als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]27
[10 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van de voormelde wet van 30 maart 2018;]10
[12 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
[17° de bijzondere forfaitaire vergoeding die is vastgelegd bij collectieve arbeidsovereenkomst en bedoeld is voor de werknemers van de inrichtingen en diensten welke ressorteren onder het Paritair Comité voor de opvoedings- en huisvestingsinrichtingen, voorzover zij erkend en gesubsidieerd worden door de Gemeenschap of het Gewest waarvan zij afhangen, bestaande uit de kampvergoeding voor vakantieverblijven die door de genoemde inrichtingen en diensten georganiseerd worden. Die vergoeding wordt gedurende maximaal dertig dagen per jaar toegekend aan het begeleidende personeel tot dekking van hun bijkomende werkelijke lasten of kosten. Ze bedraagt maximaal [28,48 EUR] per dag. <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
Het bedrag waarin dit nummer voorziet, wordt [aan spilindexcijfer 103,14 (basis 1996 = 100)] gekoppeld en varieert zoals bepaald bij de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de algemene schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld;] <KB 1999-10-05/32, art. 1, 088; Inwerkingtreding : 01-07-1998> <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
[18° het voordeel opgeleverd door opties op aandelen, zoals bepaald bij artikel 42 van de wet van 26 maart 1999 betreffende het Belgisch actieplan voor werkgelegenheid 1998 en houdende diverse bepalingen. Indien de prijs van de uitoefening van de optie lager is dan de op het ogenblik van het aanbod geldende waarde van de aandelen waarop de optie betrekking heeft, wordt dat verschil toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen.
Het zeker voordeel bedoeld in artikel 43, § 8, van de voornoemde wet wordt toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen;] <KB 1999-10-05/33, art. 1, 089; Inwerkingtreding : 01-01-1999>
[19° de vermindering, ten laste van de werkgever, van de normale prijs van de gefabriceerde of verkochte producten, of diensten geleverd door de werkgever, op voorwaarde dat de hoeveelheid van de aan elke werknemer verkochte producten of geleverde diensten het normale verbruik van het gezin van de werknemer niet overschrijdt. De werkgever moet kunnen aantonen dat hij zijn werknemers op deze voorwaarde heeft gewezen.
Onder normale prijs wordt de prijs verstaan die de werknemer als particuliere consument had moeten betalen, indien hij niet zou tewerkgesteld zijn door de werkgever die het product fabriceert of verkoopt of de dienst levert.
Levert de werkgever niet rechtstreeks producten of diensten aan de particuliere klant, dan is de normale prijs die welke een particuliere klant met een vergelijkbaar profiel als de werknemer in de detailhandel moet betalen.
De werkgever moet de nodige elementen kunnen voorleggen om de normale prijs te staven.
Is de prijsvermindering groter dan 30 % van het bedrag van de normale prijs, dan wordt het bedrag van de vermindering dat 30 % van de normale prijs overschrijdt, als loon beschouwd.
Is de prijs die de werknemer na aftrek van de prijsvermindering betaalt, lager dan de kostprijs van het product of de dienst, dan wordt het verschil tussen de prijs betaald door de werknemer en de kos
[... 2905 more characters]
```

### rsz-royal-decree-1969 p-6af628efe49e0bbd53dfb359 (context by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
Art. 18.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
HOOFDSTUK II. - Berekening van de bijdragen.
Afdeling I. - Algemene regeling.
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (context by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
b) zowel het loon als de vergoeding voor de overdracht of het in licentie geven van de rechten zijn op een marktconforme manier vastgesteld. De werkgever houdt de bewijstukken van de verschillende beoordelingselementen ter beschikking van de Rijksdienst voor sociale zekerheid;
c) het bedrag van de vergoeding wordt vermeld in de kwartaalaangifte aan de Rijksdienst voor Sociale Zekerheid van het kwartaal waarin de vergoeding wordt toegekend.
[26 De aldus toegekende vergoeding wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt]26 verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, [26 ...]26 behalve indien aan volgende voorwaarden cumulatief is voldaan:
- de werkgever heeft voor deze werknemer deze vergoeding als roerende inkomsten, bedoeld in artikel 17, § 1, 5°, van het WIB 92, aangegeven in de personenbelasting voor het belastbaar tijdperk 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie;
- het bedrag van de vergoeding is beperkt tot het kleinste van volgende bedragen voor het jaar 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie:
o het bedrag in de personenbelasting als roerende inkomsten bedoeld in artikel 17, § 1, 5°, WIB 92, aangegeven;
o het verschil tussen de vergoeding die bij de fiscus en de vergoeding die bij de RSZ werd aangegeven als tegenprestatie voor de geleverde arbeid verricht in uitvoering van de arbeidsovereenkomst;
- de werkgever geeft voor eind 2023 het om te zetten bedrag bij de RSZ aan en legt op verzoek het bewijs van het omgezette bedrag voor;]24
[25 27° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024;]25
[29 28° de prijzen toegekend door de organisatoren van sportwedstrijden aan betaalde sportbeoefenaars wegens het behalen van een bepaald individueel resultaat, voor zover volgende voorwaarden vervuld zijn:
a) het recht op de prijzen wordt uitsluitend door de organisator van de sportwedstrijd toegekend;
b) de organisator draagt de volledige financiële last van de prijzen;
c) het bedrag en de verdeling van de prijzen in functie van het resultaat van een individuele prestatie van een sportbeoefenaar worden vóór de aanvang van de wedstrijd door de organisator vastgelegd;
d) de prijs wordt rechtstreeks aan de individuele sportbeoefenaar betaald door de organisator van de sportwedstrijd, hetzij door een vereniging zonder winstuitkeringsdoel die de organisatie, de promotie en/of de verspreiding van sport tot doel heeft en enkel als tussenpersoon optreedt tussen de organisator en de sporter voor het uitkeren van de prijs.
Het vorige lid is eveneens van toepassing indien de individuele sportbeoefenaar de prijzen nadien deelt met ploeggenoten of medewerkers van zijn ploeg.
De prijs wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien hij werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]29
[33 29° de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken.
Het aantal overuren bedoeld in artikel 31, eerste lid, van voornoemde wet van 16 november 2015 waarvoor een vrijstelling wordt verleend in toepassing van artikel 14, § 3bis, van voornoemde wet van 27 juni 1969, wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend.
In afwijking van het eerste lid moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid.]33
----------
```

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (cited by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
(1)<KB 2009-02-13/35, art. 1, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-03/11, art. 1, 146; Inwerkingtreding : 01-01-2010>
(3)<KB 2010-06-17/11, art. 1, 148; Inwerkingtreding : 01-01-2010>
(4)<KB 2013-09-24/02, art. 1, 160; Inwerkingtreding : 01-10-2013>
(5)<KB 2013-12-21/30, art. 1, 167; Inwerkingtreding : 01-10-2013>
(6)<KB 2013-12-21/30, art. 2, 167; Inwerkingtreding : 01-10-2013>
(7)<KB 2018-01-09/11, art. 1, 196; Inwerkingtreding : 01-01-2018>
(8)<KB 2018-02-07/06, art. 1, 197; Inwerkingtreding : 01-01-2017>
(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>
(10)<KB 2018-11-16/04, art. 1, 202; Inwerkingtreding : 01-01-2018>
(11)<KB 2018-12-12/05, art. 1, 203; Inwerkingtreding : 01-01-2019>
(12)<KB 2019-05-02/05, art. 1, 205; Inwerkingtreding : 01-03-2019>
(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>
(14)<KB 2020-05-20/10, art. 1, 211; Inwerkingtreding : 01-03-2020>
(15)<KB 2020-06-05/12, art. 1, 212; Inwerkingtreding : 01-04-2020; Opheffing : 30-06-2020>
(16)<KB 2020-12-22/17, art. 1, 216; Inwerkingtreding : 01-11-2020>
(17)<KB 2020-12-28/04, art. 3, 217; Inwerkingtreding : 01-10-2020; Opheffing : 31-03-2021>
(18)<KB 2021-05-18/06, art. 1, 218; Inwerkingtreding : 01-04-2021; Opheffing : 30-06-2021>
(19)<KB 2021-08-14/11, art. 1, 220; Inwerkingtreding : 01-07-2021; Opheffing : 30-09-2021>
(20)<KB 2022-01-23/01, art. 1, 227; Inwerkingtreding : 01-07-2021>
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (context by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (context by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### vat-code-art-19 p-39f9713f2bfdd74a3d68b41c (context by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8)

```text
§ 1. Met een dienst verricht onder bezwarende titel wordt gelijkgesteld het gebruiken van een tot het bedrijf behorend goed ander dan dat bedoeld in artikel 45, § 1quinquies, voor privé-doeleinden van de belastingplichtige of van zijn personeel of, meer algemeen, voor andere doeleinden dan deze van de economische activiteit van de belastingplichtige, wanneer voor dat goed recht op volledige of gedeeltelijke aftrek van de belasting is ontstaan.
```

### vat-code-art-19 p-d540ce2de54f8ddd36a33007 (cited by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8)

```text
§ 2. Met een dienst verricht onder bezwarende titel wordt eveneens gelijkgesteld de uitvoering door een belastingplichtige van een werk in onroerende staat:
1° voor de doeleinden van zijn economische activiteit, wanneer, ingeval dergelijk werk wordt verricht door een andere belastingplichtige, hij geen volledig recht op aftrek van de belasting zou hebben;
2° om niet, voor zijn privédoeleinden of deze van zijn personeel of, meer in het algemeen, voor andere doeleinden dan deze van zijn economische activiteit.
In afwijking van het eerste lid, 1°, worden het werk dat bestaat in de oprichting van een gebouw door een in artikel 12, § 2, bedoelde belastingplichtige, alsook het herstellings-, onderhouds- en reinigingswerk niet gelijkgesteld met een dienst verricht onder bezwarende titel.
Voor de toepassing van dit Wetboek wordt verstaan onder werk in onroerende staat het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt.
```

### vat-code-art-19 p-9a19d8caee7feac6d57601db (context by lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8)

```text
§ 3. Teneinde ernstige ongelijkheden in de concurrentieverhoudingen te voorkomen, kan de Koning, in de gevallen en volgens de regelen die Hij bepaalt, de uitvoering door een belastingplichtige, voor de doeleinden van zijn economische activiteit, van andere handelingen dan deze bedoeld in §§ 1 en 2, aan de belasting onderwerpen, wanneer de belastingplichtige, ingeval een dergelijke handeling door een andere belastingplichtige zou zijn verricht, geen recht zou hebben op volledige aftrek van de belasting.
[Top]
Historiek van de wijzigingen
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07, lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### social-criminal-law-amendment-act-2026-03-16 p-fe518561b9b366156288bdec (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 59. In artikel 237 van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "wetens en willens" vervangen door de woorden "opzettelijk".
HOOFDSTUK 7. - Wijziging van de programmawet van 26 december 2022
```

### social-criminal-law-amendment-act-2026-03-16 p-635972b9950236b8a8a65ea2 (cited by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 60. Artikel 38, tweede lid, van de programmawet van 26 december 2022, wordt vervangen als volgt:
"Elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats.".
HOOFDSTUK 8. - Wijzigingen van de wet van 3 mei 2024 houdende bepalingen betreffende sekswerk onder arbeidsovereenkomst
```

### social-criminal-law-amendment-act-2026-03-16 p-5e7e1850bf7d548cee05140b (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 61. In artikel 12 van de wet van 3 mei 2024 houdende bepalingen betreffende sekswerk onder arbeidsovereenkomst worden de woorden "artikel 433quater/1, eerste lid, eerste streepje," vervangen door de woorden "artikel 265, eerste lid, eerste streepje,".
```

### programme-act-2022-12-26 p-a6f1cf9efffaf50b8edbdd93 (context by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 42. In dezelfde afdeling 5 wordt een artikel 137/4 ingevoegd, luidende:
"Art. 137/4. Aanwezigheidsregistratieplicht van de werknemers en van andere natuurlijke personen op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteiten worden uitgevoerd.
Met een sanctie van niveau 1 wordt bestraft:
1� de werknemer, bedoeld in artikel 23, 1� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, eerste lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes niet registreert op het ogenblik ze beginnen en eindigen;
2� de werkgever, de aannemer, de onderaannemer, bedoeld in artikel 23, 2� en 3� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, tweede lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en zijn aankomst op en vertrek van de arbeidsplaats niet registreert op het ogenblik dat ze aankomt en de arbeidsplaats.".
Afdeling 6. - Wijzigingen van de programmawet van 22 december 1989
```

### programme-act-2022-12-26 p-d806d6b42985933bebc89ba2 (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 43. Artikel 157 van de programmawet van 22 december 1989, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt aangevuld met een tweede lid, luidend als volgt:
"Het eerste lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24, � 1, eerste lid, van de programmawet van 26 december 2022, op voorwaarde dat de gegevens bedoeld in het eerste lid, zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid, bedoeld in artikel 24, � 2, van voormelde wet en dat het afschrift van de arbeidsovereenkomst van de deeltijdse werknemer of het uittreksel van deze arbeidsovereenkomst, bedoeld in het eerste lid, bij controle onverwijld in elektronische vorm aan de sociale inspecteurs kan worden voorgelegd.".
```

### programme-act-2022-12-26 p-70d7191bfc0011badab1e12c (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 44. Artikel 159 van dezelfde wet, vervangen bij de wet van 5 maart 2017 en laatstelijk gewijzigd bij de wet van 7 oktober 2022 wordt aangevuld met een vierde lid, luidend als volgt:
"Het derde lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24, � 1, eerste lid, van de programmawet van 26 december 2022, op voorwaarde dat de gegevens bedoeld in het tweede lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid, bedoeld in 24, � 2, van dezelfde wet.".
```

### programme-act-2022-12-26 p-6d311cecdd0f71971e2263d6 (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 45. Artikel 164 van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt aangevuld met een tweede lid, luidend als volgt:
"Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem in de zin van artikel 24, � 1, eerste lid, van de programmawet van 26 december 2022, het bij artikel 160 bedoelde document vervangen, indien de gegevens bedoeld in het eerste lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid bedoeld in artikel 24, � 2, van voormelde wet.".
```

### programme-act-1989-12-22 p-1386ec570b0bed86431693ee (context by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 163. Wat de werknemers betreft die noch in de lokalen van de onderneming noch op een vaste werf zijn tewerkgesteld, bepaalt de Koning, in afwijking op de artikelen 160 tot 162, de bijzondere controlemaatregelen.
```

### programme-act-1989-12-22 p-fb0d4c05eddcce966b496d2d (cited by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 164.[1 Een systeem van tijdsopvolging kan het bij artikel 160 bedoelde document vervangen, op voorwaarde :
a) dat het systeem van tijdsopvolging voor elke betrokken werknemer de volgende gegevens bevat :
1° de identiteit van de werknemer;
2° per dag het begin en einde van zijn prestaties en zijn rustpauzes; deze gegevens moeten respectievelijk worden opgetekend op het ogenblik dat de prestaties beginnen, dat ze eindigen en bij het begin en einde van elke rustpauze;
3° de periode waarop de opgetekende gegevens betrekking hebben;
b) dat het systeem van tijdsopvolging de opgetekende gegevens bijhoudt gedurende de betrokken periode en kan worden geraadpleegd door de deeltijdse werknemer, alsook door de ambtenaren die met het toezicht op de uitvoering van deze afdeling belast zijn, onder de voorwaarden voorgeschreven bij artikel 166;
c) dat de opgetekende gegevens worden bewaard onder de voorwaarden voorgeschreven bij de artikelen 167 en 168;
d) dat de vakbondsafvaardiging in de mogelijkheid gesteld wordt om, conform de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, haar bevoegdheden uit te oefenen met betrekking tot het systeem van tijdsopvolging en de opgetekende gegevens.]1
[2 Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem in de zin van artikel 24, § 1, eerste lid, van de programmawet van 26 december 2022, het bij artikel 160 bedoelde document vervangen, indien de gegevens bedoeld in het eerste lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid bedoeld in artikel 24, § 2, van voormelde wet.]2
----------
(1)<W 2017-03-05/03, art. 62, 028; Inwerkingtreding : 01-10-2017>
(2)<W 2022-12-26/01, art. 45, 031; Inwerkingtreding : 01-01-2024>
```

### programme-act-1989-12-22 p-f16afc7718a07d68bc23f3b5 (context by lk-ffc013b2-8064-498f-a437-0b4dacf3c525)

```text
Art. 165. In afwijking van artikel 160, moet de werkgever die deeltijdse werknemers tewerkstelt en die over een geschikt register beschikt waarin het juiste uur waarop de werknemer het werk aanvangt en eindigt, alsmede het begin en het einde van de rustpauzen zijn vermeld, het in artikel 160 bedoelde document niet bijhouden.
De in dit register ingeschreven gegevens moeten vermeld zijn op het tijdstip zelf van de aanvang en het einde van de arbeidsdag en van de rustpauzen.
```

### royal-decree-2014-02-11 p-776dd9685320bc18838c81e8 (context by lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 13. Wanneer de registratie gebeurt via beveiligde applicaties die een voorafgaande identificatie volgens de identificatieprocedures van voornoemde Rijksdienst of van de Federale Overheidsdienst Informatie- en Communicatietechnologie vereisen, dient dit te gebeuren met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
```

### programme-act-2022-12-26 p-07c15ba6bd7cd876368ff73a (context by lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 35. De in artikel 34 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen bedoeld in deze paragraaf nader bepalen.
```

### programme-act-2022-12-26 p-7a8ba394d30c01cd4d4566f6 (cited by lk-fff87989-8275-4cd8-a142-e807c5cdade3)

```text
Art. 36. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen, bedoeld in het tweede lid, nader bepalen.
```


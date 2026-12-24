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
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-034ea728-5bcc-4e8b-836b-9f943effe097

- inputSha256: `40d45f62d1707e3845a7a4add38bd78df247bb96ed54921724dcfd45f23dc444`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-034ea728-5bcc-4e8b-836b-9f943effe097","kind":"financial","title":"Labour Act art. 35, § 3: in the distribution and related sectors the premium for work between 23:00 and 06:00 is at least the hourly compensation of art. 2, § 1, of collective agreement no. 49","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het aanvullend paritair comité voor de bedienden;"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce, within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e6"]},"action":{"text":"Pay a premium for work between 23:00 and 06:00 of at least the hourly financial compensation set by art. 2, § 1, of collective labour agreement no. 49 of 21 May 1991.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° (among them the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians; not PC 124) and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e2","e3","e4","e19","e20"]}],"exceptions":[{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum: the hourly compensation of art. 2, § 1, of collective agreement no. 49; the amount is not stated in art. 35.","evidenceIds":["e1"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) and the auxiliary joint committee for white-collar workers are. The latter can be the committee of the white-collar staff of a construction company (lk-864b7114-818c-4e3b-afd6-127fb496bb51). So PC 124 for the manual workers does not by itself exclude the company: if it also carries on retail, wholesale, logistics for third parties or e-commerce as defined in § 5, 2°, for example as a building-materials wholesaler, its white-collar staff may be covered. The text does not say how an undertaking is treated that falls under a listed committee for part of its staff only; that is UNKNOWN here.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","The current amount under collective agreement no. 49 was not read here and is UNKNOWN in this record.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the minimum premium between 23:00 and 06:00 (art. 35, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the minimum premium between 23:00 and 06:00 (art. 35, § 3)."}]}
```

## lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e

- inputSha256: `958f2f930c72485d13adb97ea007ac22700255defdb71abe47ac47fe65f27af6`
- dependencyDigests: `{}`
- passages: joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (cited), joint-committee-royal-decree-1973-05-18/p-4d46ac4c70ccc09d24e8b2dc (cited), joint-committee-royal-decree-1973-05-18/p-8326da865d05c730c1d7cff0 (context), joint-committee-royal-decree-1973-05-18/p-23ee5baef45aabfe2937b550 (cited), joint-committee-royal-decree-1973-05-18/p-f738530bc066ed30459a3480 (context), joint-committee-royal-decree-1973-05-18/p-c51e3a6f54f56908317daf9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e","kind":"definition","title":"Joint Committee for upholstery and woodworking: workers in general in furniture, wood-product and related branches","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :"},{"id":"e2","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;"},{"id":"e3","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;"},{"id":"e4","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;"},{"id":"e5","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling"},{"id":"e6","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex"},{"id":"e7","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-23ee5baef45aabfe2937b550","quote":"Inwerkingtreding : 4 augustus 1973"},{"id":"e8","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comit"},{"id":"e9","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"en voor zover de onderneming niet ressorteert onder het Paritair Comit"},{"id":"e10","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e11","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>"},{"id":"e12","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e13","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e14","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comit"},{"id":"e15","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;"},{"id":"e16","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"}],"actor":{"text":"Joint Committee for upholstery and woodworking (Paritair Comité voor de stoffering en de houtbewerking).","evidenceIds":["e1"]},"action":{"text":"Is competent, since 1 April 2021 for employees in general (manual and white-collar), for the branches listed in art. 1, among them making and finishing non-metal furniture, panels, parquet tiles and plywood, frames and mouldings (including their fitting), wholesale and retail of non-metal furniture, with or without finishing, delivery, fitting, upkeep or repair (unless the undertaking falls under the committee for large retail undertakings or for department stores), and wooden packaging; and making wooden objects intended for the building trade where making those objects is the undertaking's main activity, on the understanding that the working conditions valid for undertakings under the Joint Committee for the building trade apply to the manual workers (werklieden) employed in fitting those wooden objects (art. 1, 3°; the same rule is stated on its own in lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4).","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e14","e15"]},"exceptions":[{"text":"It is not competent for undertakings assimilated to undertakings that carry out exclusively logistics activities for third parties as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a production or trading activity (paragraph inserted by the royal decree of 7 May 2007, art. 2, in force 10 June 2007).","evidenceIds":["e10","e11"]},{"text":"Since 1 April 2021 it is not competent either for the white-collar staff of undertakings under the Joint Committee for independent retail or the Joint Committee for white-collar staff in international trade, transport and logistics (royal decree of 28 March 2021, art. 2).","evidenceIds":["e8","e13"]}],"timing":[{"text":"Entry into force of the decree 4 August 1973; the competence for employees in general was introduced by the royal decree of 28 March 2021, art. 1, in force 1 April 2021 (marked [1], footnote (1)).","evidenceIds":["e7","e1","e12"]}],"limitations":["Research package rq-b48ea48076a510a70a6594ec40e4b48f; reading of the royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking (Gazette 25 July 1973, numac 1973051807), Justel consolidated text updated to 1 April 2021.","Archived metadata: entry into force 4 August 1973; latest amendment shown in force 1 April 2021. Later changes not verified; current applicability is unverified. The committee number does not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. This decree names branches and undertakings and uses the main activity ('hoofdactiviteit') only in particular entries, such as art. 1, 3° (wooden objects for the building trade). According to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) the main activity decides in principle, with exceptions. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity. This text alone cannot establish the committee for a given company.","The reading that '[1 ...]1' marks the 2021 change follows the footnote markers in the archived page; confirm against the 2021 decree.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: the logistics exclusion now has its own quotes and states its proviso (not where the logistics activities are an inseparable part of a production or trading activity), dated 10 June 2007; the white-collar exclusion is a separate exception dated 1 April 2021 by footnote (2); the 2021 dating of the general competence is now quoted from footnote (1); art. 1, 3° (wooden objects for the building trade, main-activity condition, construction working conditions for fitters) is named in the action. The royal decree of 28 March 2021 itself is not archived; the dates rest on the Justel footnotes."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-084cef52-cd06-4d45-a845-96b61f7d4a94

- inputSha256: `d813cda1d26609819f8fdbb0991ab066fd1827dc5d3f9e90f62fd8509cd5672f`
- dependencyDigests: `{"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01": "754134b5c2e690c9f01af0c7578974bca8170a7809dc3f35e39505ffd129c328"}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-084cef52-cd06-4d45-a845-96b61f7d4a94","kind":"financial","title":"Labour Act art. 35, § 4: in the distribution and related sectors, workers who started before 1 June 2026 keep the premiums for work between 20:00 and 06:00 in force on 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het aanvullend paritair comité voor de bedienden;"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce, and their workers who entered service before 1 June 2026, within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e6"]},"action":{"text":"The premiums and benefits for work between 20:00 and 06:00, as set by agreements, regulations or the work rules in force on 1 June 2026, continue to apply in full.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° (among them the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians; not PC 124) and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e2","e3","e4","e19","e20"]}],"exceptions":[{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e5"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) and the auxiliary joint committee for white-collar workers are. The latter can be the committee of the white-collar staff of a construction company (lk-864b7114-818c-4e3b-afd6-127fb496bb51). So PC 124 for the manual workers does not by itself exclude the company: if it also carries on retail, wholesale, logistics for third parties or e-commerce as defined in § 5, 2°, for example as a building-materials wholesaler, its white-collar staff may be covered. The text does not say how an undertaking is treated that falls under a listed committee for part of its staff only; that is UNKNOWN here.","An employer that for economic reasons wants to change these premiums and benefits must refer the plan to the joint committee (art. 35, § 4, second sentence); see lk-b06e7bf8-f75c-4a49-929a-26e0d360a567.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only existing premiums of workers who started before 1 June 2026 (art. 35, § 4, first sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Under § 5, 1°, workers who worked for this employer as an employee or agency worker under another employment relationship during all or part of the period from 1 June 2025 to 31 May 2026 do not count as workers who start from 1 June 2026; the text does not say expressly whether they then come under § 4. An employer that plans, for economic reasons, to change the existing premiums must refer the plan to the joint committee (§ 4, second sentence; see lk-b06e7bf8-f75c-4a49-929a-26e0d360a567)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: existing premiums of workers who started before 1 June 2026 (art. 35, § 4, first sentence)."},{"type":"DEPENDS_ON","target":"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01","evidenceIds":["e1"],"note":"Uses the definition of the sector."}]}
```

## lk-3494d022-062a-4e4d-89a4-df65c02cabec

- inputSha256: `842726837d8f704731d4bb5f0f87b7127d4401517d3e4537be732cfdc12bec91`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3494d022-062a-4e4d-89a4-df65c02cabec","kind":"exception","title":"Labour Act art. 15: the King may allow Sunday work twelve times a year, at most four consecutive weeks, in seasonal undertakings and in open-air undertakings hampered by bad weather; narrower for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"}],"actor":{"text":"The King (by royal decree); the permission then covers employers in the undertakings named, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e5"]},"action":{"text":"May allow employees to be employed on Sunday, as an exception to the art. 11 Sunday-work prohibition.","evidenceIds":["e1"]},"conditions":[{"text":"Only in undertakings that work only part of the year or work more intensely in certain seasons (1°), or undertakings carried on in the open air where work can be hampered by bad weather (2°).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Section 1 of chapter III, which holds art. 15, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e13","e10","e11","e12"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e14","e15","e16"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). A permission under art. 15 therefore covers them only where a royal decree under art. 32, § 2, allows the Sunday work for them. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"timing":[{"text":"The right may not be used for more than four consecutive weeks.","evidenceIds":["e1"]}],"quantities":[{"text":"Twelve times (Sundays) per year.","evidenceIds":["e1"]}],"limitations":["Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the consolidation, which includes the two Acts of 18 May 2026 that amend the Act (2026-05-18/09 on arts. 25bis and 26bis; 2026-05-18/10 on the night-work section), shows no amendment note at art. 15.","Art. 15 does not itself permit Sunday work: it needs a royal decree. No royal decree under art. 15 for construction (PC 124) or open-air work is archived, so whether construction employers may use these twelve Sundays is unverified. Flie may warn but must not treat a Sunday entry as permitted on this basis.","The link to the art. 11 prohibition is drawn from the Act's structure (chapter III, section 1); art. 11 is in proposition lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1. Catch-up rest under art. 16 is a separate proposition, and so is the notice of the Sunday work to the official designated by the King within twenty-four hours (art. 15, second paragraph; see lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6).","No PC 124 agreement allowing Sunday work was found in the archive. For construction two archived texts stand next to art. 15 and are not part of this proposition. The Act of 6 April 1960 on the execution of construction works forbids the listed works on Sunday (construction-works-act-1960, art. 4, 3°); it leaves the working-time and rest-day derogations intact, but work outside those limits must be notified to the Minister unless the schedule is in the work rules, and an employer without work rules available on site cannot rely on the derogations (art. 5). The PC 124 working-time agreement of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time) spreads the week over the first five days with compulsory rest on Saturday and Sunday (art. 8); it was made generally binding by the royal decree of 24 September 2006 (Gazette of 15 December 2006), from 1 January 2006. The archived later agreements that amend it (of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023) do not change art. 8.","Quotes are exact extracted text of the archived HTML; some were cut. Consult the original before relying on them.","Two royal decrees on Sunday work are archived, and neither implements art. 15. The royal decree of 3 December 1987 (sunday-work-distribution-royal-decree-1987-12-03) cites arts. 13 and 14, § 1 and covers five distribution-sector joint committees; the royal decree of 9 November 1979 (sunday-work-education-boarding-royal-decree-1979-11-09) cites arts. 13, 19 and 23 and covers the joint committee for education and boarding homes. Neither covers construction (PC 124).","No executable rule; empty collections do not imply absence of further conditions or exceptions.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record.","Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether that decree covers any undertaking to which a permission under art. 15 applies, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46

- inputSha256: `7025556d7f93498135ab356deb67f0bdb71cc53c4abed61e1427328a0dbf2516`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6d7aa774c8c5d647972f888 (context), labour-act-1971/p-8a5e742519652ba0b24b6d24 (cited), labour-act-1971/p-8dd885806e7bf645e3bb084c (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (context), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (cited), flexi-job-act-2015-11-16/p-4ae4f9f693d3bea39d1ed126 (context), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46","kind":"prohibition","title":"Labour Act art. 38bis: no work outside the working hours in the work rules (or notice, alternating-week agreement, core and flexible time) for workers covered by chapter III, section V, subject to the article's eight exceptions and other statutory exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"voor het uitvoeren van werken van vervoer, laden en lossen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in ondernemingen voor scheepsherstellingen en -onderhoud;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van toepassing van de afwijking bedoeld bij artikel 24"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e22","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"In geval van een variabel werkrooster, zijn"},{"id":"e23","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer (and anyone having work performed) of workers covered by Labour Act chapter III, section V; workers excluded from that section by arts. 3, 3bis, 3ter or 3quater are outside the prohibition (see exceptions).","evidenceIds":["e1","e11","e15"]},"action":{"text":"It is prohibited to perform or have work performed outside the working hours set in the work rules, the art. 14 notice (art. 25 cases), the art. 20quater agreement, or the core and flexible time of an art. 20ter schedule.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not applicable to: work for an actual or imminent accident; urgent work on machines or equipment, in so far as it is indispensable to do it outside the normal working hours; unforeseen necessity under the art. 26, § 1, 3° procedure; inventories and balance sheets (max seven days per worker per year); ship repair; transport, loading and unloading; art. 24, § 2 derogations; voluntary overtime under art. 25bis.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"Scope exclusions: chapter III, sections 1, 2 and 4 to 7 (section 5 holds art. 38bis) do not apply to staff of the State, provinces, municipalities, the public bodies under them and institutions of public utility (art. 3, § 1, 1°, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care), family undertakings where usually only blood relatives, relatives by marriage or foster children work under the sole authority of the father, the mother or the guardian (art. 3, § 1, 3°), fishing-vessel crews (art. 3, § 1, 5°), homeworkers (art. 3bis), physicians, veterinarians, dentists, specialists in training and their student trainees (art. 3ter) and air-transport flying crew (art. 3quater); sections 2 and 4 to 7 also do not apply to workers in a managerial or confidential post designated by the King, domestic workers and commercial representatives (art. 3, § 3). The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater); such decrees were not read. See records lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba and lk-72064e21-63f7-4e94-a74c-ea15809960af. The royal decree designating managerial and confidential posts was not read.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e24","e25","e26","e27"]},{"text":"Flexi-job contracts: art. 38bis does not apply to a flexi-job employment contract with a variable work schedule (Act of 16 November 2015, art. 11, last amended by the Act of 7 October 2022, in force 10 November 2022). Which sectors may use flexi-jobs is set by that Act and was not checked here; no separate record on art. 11 exists yet.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"Inventory work at most seven days per worker per calendar year.","evidenceIds":["e6"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Relevant to comparing recorded attendance with the schedule in the work rules: a check-in outside scheduled hours may signal a breach or an exception; Flie cannot decide which exception applies. Change 2026-12-10: e1 now carries the art. 25 reference of the notice, and e9 (ship repair) and e10 (art. 24, § 2) were added for exceptions the text named without a quote.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-12: narrowed the actor and title to workers covered by chapter III, section V, and added as exceptions the scope exclusions of arts. 3 (§§ 1 and 3), 3bis, 3ter and 3quater (e11 to e21) and the flexi-job exclusion for variable schedules in art. 11 of the Act of 16 November 2015 (e22, e23); the title no longer suggests the article's own list is complete. Negative scenario: a commercial representative, a designated manager or a flexi-job worker on a variable schedule who works outside the work-rules hours is not caught by art. 38bis; a check-in outside scheduled hours stays a warning, never a block.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4c9b464a-55ea-419a-89fe-e1bffa26a585

- inputSha256: `7563a849250f51b587fb5629c1024f626b2260a9c1cf8e9bec0172fce97e3eb0`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-6ba438682406ab48d0d7db07 (context), fps-employment-posting-sheet-pc124-fr/p-a5222e31f4fe5526e7c20cca (cited), fps-employment-posting-sheet-pc124-fr/p-c4cfd73decb2241a1c13e59a (context), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), fps-employment-posting-sheet-pc124-fr/p-dc271dbe78fc3d3e64dac854 (cited), fps-employment-posting-sheet-pc124-fr/p-30ecc4881ddf991c374898d9 (context), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c9b464a-55ea-419a-89fe-e1bffa26a585","kind":"obligation","title":"PC 124 posting sheet (FR): flexible working-time regimes only for full-time workers under open-ended or clearly defined work contracts","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a5222e31f4fe5526e7c20cca","quote":"Art. 36. Les ouvriers concernés par l'application d'un régime de travail visé au chapitre IV, section 2 ou"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a5222e31f4fe5526e7c20cca","quote":"chapitre V doivent être occupés dans le cadre d'un contrat de travail à durée indéterminée ou d'un"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a5222e31f4fe5526e7c20cca","quote":"contrat de travail pour un travail nettement défini."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc271dbe78fc3d3e64dac854","quote":"La présente convention collective de travail entre en vigueur le 1 er janvier 2006."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk. défini."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer applying the sectoral flexible-week regime (chapter IV, section 2) or the 10-hours-a-day regime (chapter V) of the working-time agreement of 22 December 2005 (78810) as reproduced.","evidenceIds":["e1"]},"action":{"text":"Applies the regime only to manual workers who are employed full-time (art. 5 of the agreement) under a contract of indefinite duration or a contract for clearly defined work.","evidenceIds":["e2","e3","e6","e7","e8"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5); it gives no basis to use these regimes for part-time workers.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","Chapter references are to the agreement 78810 as amended (96322 and 181723 per the sheet); arts. 5 and 36 were also read in the deposited agreement (pc124-cao-2005-12-22-working-time). Fixed-term workers are therefore outside these regimes per the sheet's wording.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope; agreement 78810 is generally binding (see timing). Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e4","e5"],"note":"Start set by art. 58 of the working-time agreement of 22 December 2005 (78810), which holds this rule in art. 36. The amending agreements of 8 October 2009 and 26 June 2023 in the archive change arts. 53bis and 54, not art. 36. Under art. 57, accessions approved under the earlier agreement of 5 July 2001 could run under the old rules until 31 December 2007 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d4df839-871a-46bc-9d47-8934e505843d

- inputSha256: `e9492e9b1ad390091241bd8ccf480434fec46a3e6c2dd5d0346d92c696137f4c`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4d4df839-871a-46bc-9d47-8934e505843d","kind":"exception","title":"Labour Act art. 14, § 2: in seaside resorts, health resorts and tourist centres workers may work on Sunday in retail shops and hairdressing salons, at most 39 Sundays per calendar year per worker; narrower for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"}],"actor":{"text":"Employers of retail shops and hairdressing salons in seaside resorts, health resorts and tourist centres, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e4"]},"action":{"text":"May employ workers on Sunday.","evidenceIds":["e1"]},"conditions":[{"text":"Sunday work under this paragraph is limited to 39 Sundays per calendar year for each individual worker.","evidenceIds":["e1"]},{"text":"The King determines what counts as a seaside resort, health resort or tourist centre, including the conditions and procedure for recognition.","evidenceIds":["e2"]}],"exceptions":[{"text":"Section 1 of chapter III, which holds art. 14, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e4","e5","e6","e7","e8","e12","e9","e10","e11"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e13","e14","e15"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The Sunday work of art. 14, § 2, is therefore open to them only where a royal decree under art. 32, § 2, allows it. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24"]}],"timing":[{"text":"In this wording in force from 10 November 2018 (Act of 11 October 2018, art. 2).","evidenceIds":["e3"]}],"quantities":[{"text":"39 Sundays per calendar year per worker.","evidenceIds":["e1"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","The royal decrees on recognition were not read.","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record.","Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether each shop of this record is a retail shop within the meaning of that decree, whether the decree also covers hairdressing salons, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2)."}]}
```

## lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4

- inputSha256: `1c43a4015c703d14de459c693b514bf8a60c96d26f8e0781549f394878c5533c`
- dependencyDigests: `{}`
- passages: joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-87150b8ed5571b7e039a88b9 (context), joint-committee-pc124-royal-decree-1975/p-0a9019546cbeccacc75dc80f (cited), joint-committee-pc124-royal-decree-1975/p-2fe60992d7820e45523daae8 (context), joint-committee-royal-decree-1973-05-18/p-4d46ac4c70ccc09d24e8b2dc (cited), joint-committee-royal-decree-1973-05-18/p-c51e3a6f54f56908317daf9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4","kind":"exception","title":"Wooden building products: woodworking committee for makers, but construction working conditions for the manual workers who fit them","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen"},{"id":"e2","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e4","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987>"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-0a9019546cbeccacc75dc80f","quote":"Inwerkingtreding : 29 april 1975"},{"id":"e6","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :"},{"id":"e7","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>"}],"actor":{"text":"Undertakings whose main activity is making wooden objects for the construction industry.","evidenceIds":["e1"]},"action":{"text":"Fall under the woodworking committee (art. 1, 3°), but the working conditions valid for undertakings under the construction committee apply to their manual workers (werklieden) employed in fitting those wooden objects.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The royal decree of 4 March 1975 places under the construction committee undertakings that both make and fit, or only fit, wooden objects that become immovable by destination.","evidenceIds":["e3"]},{"text":"Since 1 April 2021 the woodworking committee is competent for workers in general, white-collar staff included (art. 1, opening words). The clause on construction working conditions still names only the manual workers (werklieden) who fit the objects, so it does not extend those conditions to the other staff.","evidenceIds":["e6","e7","e2"]}],"limitations":["Research package rq-b48ea48076a510a70a6594ec40e4b48f; reading of the royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking (Gazette 25 July 1973, numac 1973051807), Justel consolidated text updated to 1 April 2021.","Archived metadata: entry into force 4 August 1973; latest amendment shown in force 1 April 2021. Later changes not verified; current applicability is unverified. The committee number does not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For the woodworking committee, art. 1, 3°, uses the undertaking's main activity ('hoofdactiviteit'), which this text alone cannot establish for a given company. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity. Point b) of that decree, cited here, names undertakings that engage in making and fitting, or only fitting, without a main-activity test.","How 'main activity' is measured and how the two texts are reconciled for a joinery firm that also fits is not stated; ask the social secretariat or the FPS Employment scope service.","Also cites joint-committee-pc124-royal-decree-1975 (research package rq-73709c455b6a78baffa20f52bb4e9ea3).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-03-29","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6540f0df-2a16-4299-956e-722ddb0b395c

- inputSha256: `1c80f16fee9463cc1e10061e3b986742c5c60d9604465a8a88ef00fca2549355`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-abe90738442a7e1dcdafcbee (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c5fa099f2a7970b464f2ce6b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-9d861fa29e7bd017e7260eac (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-a036e4cc44a00f6da7e820a4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6540f0df-2a16-4299-956e-722ddb0b395c","kind":"deadline","title":"Labour Act art. 26bis §§ 2-3: catch-up rest for overtime, one full rest day per exceedance reaching the daily limit, within 13 weeks or three months (or a longer period set by the King); no longer granted if it could not be granted during a period of more than six months; not for the 91 hours a year (more by procedure) that the worker asks in time not to recover (§ 2bis); for young workers before the end of the following week (art. 33, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e27","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-fdecc95ae80dc6e03d970048","quote":"het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e28","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983."},{"id":"e29","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar."},{"id":"e30","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren."},{"id":"e31","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-c5fa099f2a7970b464f2ce6b","quote":"In uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971, wordt de inhaalperiode voor de overschrijdingen van de arbeidsduur op één jaar gebracht."},{"id":"e32","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-9d861fa29e7bd017e7260eac","quote":"In afwijking van paragraaf 1, wordt de inhaalperiode van één jaar vastgesteld van 1 juli tot 30 juni voor de ondernemingen waarvan de activiteit bestaat uit het uitvoeren van :"},{"id":"e33","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e34","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e35","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e36","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e37","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e38","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e39","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer whose workers exceeded the limits under art. 22, 3° or, without art. 20bis, under arts. 25 and 26, § 2, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e6"]},"action":{"text":"Grants catch-up rest, except for the hours that the worker has asked in time not to count (§ 2bis, see exceptions): for art. 22, 3° within thirteen weeks; for arts. 25 and 26, § 2 the average may be exceeded by 65 hours (or more set by the King) if catch-up rest is granted within three months, or a longer period set by the King, after the reference period.","evidenceIds":["e1","e2","e24","e25","e26"]},"conditions":[{"text":"Under § 3, in the paragraphs after its first paragraph in the consolidated text: one full rest day per exceedance that reaches the daily working time of art. 19; it must fall on a day the worker would normally have worked and counts as working time for the average.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"At the worker's request, 91 hours per calendar year worked under art. 25 or art. 26, § 1, 3° are not counted in the average of § 1 and not taken into account for the internal limit of § 1bis, so that they need not be recovered by catch-up rest. The worker must have made the request before the end of the pay period in which the hours were worked; without it the hours count. The 91 hours can be raised to 130 or 143 hours under procedures set by the King (art. 26bis, § 2bis; see lk-55db2d4e-9368-4791-8cbd-e0f22d61e444). Hours under art. 22, 3° are not covered. Young workers cannot use this for art. 25, because they may do overtime only in the cases of art. 26 (art. 32, § 1), and their catch-up rest has its own rule in art. 33, § 1.","evidenceIds":["e24","e25","e26","e1","e21","e22"]},{"text":"PC 124 (agreement of 12 June 2014, 123050/CO/124, generally binding from 6 May 2014): a company can raise the 91 hours to at most 143 hours a year only through the accession act or accession agreement of arts. 7 and following (art. 5, § 1; see lk-ee8be655-010c-4ce4-8927-636e8c204e33). Hours under art. 7 of royal decree no. 213 are not included in that maximum; where the company uses that article and the worker also exceeds the limits under art. 25 or art. 26, § 1, 3°, the worker may give up catch-up rest for at most 180 hours a year. The choice stays with the worker (art. 5, § 2). The agreement sets the period for recovering exceedances at one year, from 1 April to 31 March, or from 1 July to 30 June for firms installing heating, ventilation and air-conditioning or sanitary installations (art. 6; see lk-f3badd61-a25b-4f29-967c-11da79a2c61d).","evidenceIds":["e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39"]},{"text":"Where the rest cannot be granted in time (the cross-referenced third paragraph), it is granted within three months after the end of the period in which it could not be granted; if that last period lasted more than six months, the catch-up rest is no longer granted.","evidenceIds":["e5"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may do overtime only in the cases of art. 26 (art. 32, § 1), so not under art. 22, 3°, or art. 25. Their catch-up rest equals the overtime worked, is charged against working time and is taken at once before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83). The periods of thirteen weeks and three months therefore cannot be used for them.","evidenceIds":["e19","e20","e21","e22","e23"]}],"timing":[{"text":"13 weeks after the exceedance (art. 22, 3°); 3 months, or a longer period set by the King, after the reference period (arts. 25, 26, § 2). Where rest could not be granted in time: within 3 months after the end of the period in which it could not be granted, and no longer at all if that period lasted more than six months. Young workers: at once, before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1).","evidenceIds":["e1","e2","e5","e23"]}],"quantities":[{"text":"65 hours above the average, or a higher number set by the King; one full rest day per daily exceedance. Hours that need not be recovered at the worker's request (arts. 25 and 26, § 1, 3°): 91 per calendar year, 130 or 143 by procedure (§ 2bis). Young workers: rest equal to the overtime worked (art. 33, § 1).","evidenceIds":["e2","e3","e22","e24","e26"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The provision's internal cross-references (\"het eerste lid\", \"het derde lid\") are ambiguous in the consolidated text; read the original structure before applying.","For PC 124 construction workers, of the sector texts only arts. 5 and 6 of agreement 123050/CO/124 are cited here; royal decree no. 213 (construction) and other sector agreements set further working-time, overtime and catch-up-rest rules that must be checked separately. No executable rule; empty collections do not imply absence.","The condition stands in the paragraphs of § 3 after its first paragraph; whether these also govern the thirteen-week rest of § 2 is not stated in the consolidated text, and which cases the \"derde lid\" of the exception covers is not settled by it.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","That hours under § 2bis need no catch-up rest is read from § 2bis, which leaves them out of the average and of the internal limit; art. 5 of agreement 123050/CO/124 describes the same choice as giving up catch-up rest."]}
```

## lk-67e95639-28d3-4660-bd83-c3159f4635fd

- inputSha256: `2add747c5715410a45bdde3ad1e1717f5d4ee1dc0982349863ceee301ed9de00`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-67e95639-28d3-4660-bd83-c3159f4635fd","kind":"definition","title":"PC 124, for workers who mainly do manual work, also covers wooden fixtures fitted in buildings and occasional builders who hire construction workers to build for sale","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen."},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"De bevoegdheid van het paritair comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is beperkt tot de duur van die bouwwerken en tot voormelde werklieden."},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Is also competent, for workers who mainly do manual work and their employers, for undertakings that both make and fit, or only fit, wooden objects and products that become immovable by destination; and for undertakings or private persons not normally active in construction that occasionally build under their own management with specially hired construction workers, intending to sell all or part of the building.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"The committee is competent only for workers who mainly do manual work and for their employers (art. 1, opening words); it is not the committee of the white-collar staff of these undertakings.","evidenceIds":["e6"]},{"text":"For occasional builders the competence is limited to the duration of those works and to those workers.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Neither rule stated here uses a main-activity test: point b) names undertakings that engage in ('zich bezighouden met') making and fitting, or only fitting, and the rule on occasional builders covers those that normally have no activity in construction. Point a) of art. 1 attaches the committee to undertakings whose 'usual' (gewone) activities are of the listed kind; that a normal activity need not be the main activity rests on FOD WASO guidance (see lk-32ead0a0-8118-493b-ad1b-e234c970064b). Whether a given company meets one of these tests cannot be established from this text alone.","Point b) interacts with art. 1, 3° of the royal decree of 18 May 1973 (woodworking committee), which does use the main activity (making wooden objects for the construction industry): see lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-10-26","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82b534c6-49a5-4a90-9712-baf863dd9de5

- inputSha256: `79f2b9074f6cde64d6bbf4c07a97e5792d34743531dc6967884880daaa8329e7`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-f5afdba6443e432595376d7d (cited), labour-act-1971/p-d9190caa9eae66e3b8b1bee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82b534c6-49a5-4a90-9712-baf863dd9de5","kind":"obligation","title":"Labour Act art. 39: maternity leave: prenatal leave from six weeks before the expected birth (eight for multiples), compulsory rest from seven days before to nine weeks after birth, extensions and conversion into postnatal rest days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Op verzoek van de werkneemster moet de werkgever haar verlof geven ten vroegste vanaf de zesde week v"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De werkneemster mag geen arbeid verrichten vanaf de zevende dag die de vermoedelijke datum van de bevalling voorafgaat tot het verstrijken van een periode van negen weken die begint te lopen op de dag van de bevalling."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Op haar verzoek wordt de arbeidsonderbreking na de negende week verlengd met een periode waarvan de duur gelijk is aan de duur van de periode waarin zij verder gearbeid heeft vanaf de zesde week"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Wanneer de werkneemster de arbeidsonderbreking na de negende week met ten minste twee weken kan verlengen, kunnen de laatste twee weken van de postnatale rustperiode op haar verzoek worden omgezet in verlofdagen van postnatale rust."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De werkneemster moet deze verlofdagen van postnatale rust opnemen volgens een planning die door haar wordt vastgesteld, binnen acht weken te rekenen vanaf het einde van de ononderbroken periode van postnatale rust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"verlengd met een periode van (maximaal) twee weken."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De duur van deze verlenging mag vierentwintig weken niet overschrijden."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"een geneeskundig voorschrift waaruit deze datum blijkt. Zo de bevalling eerst plaats heeft na de door de geneesheer voorziene datum, wordt het verlof tot de werkelijke datum van de bevalling verlengd."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"<W 2018-12-19/31, art. 2, 042; Inwerkingtreding : 31-03-2019>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De periode van negen weken begint te lopen de dag na de dag van de bevalling wanneer de werkneemster de arbeid nog heeft aangevat op de dag van de bevalling."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Wanneer de werkneemster bevalt van een levenloos kind, wordt de arbeidsonderbreking toegekend op voorwaarde dat de zwangerschap minimaal honderdtachtig dagen heeft geduurd te rekenen van de verwekking."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Deze periode wordt, bij vroeggeboorte, verminderd met de dagen waarop arbeid verricht werd tijdens de periode van zeven dagen die de bevalling voorafgaat."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De Koning kan de periodes bepalen die met periodes van arbeid kunnen worden gelijkgesteld met het oog op de verlenging van de arbeidsonderbreking."}],"actor":{"text":"Employer of a pregnant employee (werkneemster) and the employee.","evidenceIds":["e1"]},"action":{"text":"On the employee's request the employer grants prenatal leave from at the earliest the sixth week before the expected birth (eighth week for a multiple birth); the employee may not work from the seventh day before the expected birth until the end of a period of nine weeks that starts on the day of the birth, or on the day after it if she had still started work on the day of the birth.","evidenceIds":["e1","e2","e10"]},"conditions":[{"text":"The employee provides a medical certificate of the expected date (seven weeks before, nine for multiples); if the birth is late the leave runs to the actual birth.","evidenceIds":["e8"]},{"text":"After the birth of a lifeless child the interruption of work is granted only if the pregnancy lasted at least 180 days from conception.","evidenceIds":["e11"]}],"exceptions":[{"text":"On request: extension after the ninth week by the prenatal weeks worked (periods that the King treats as periods of work also count), reduced for a premature birth by the days worked in the seven days before the birth; up to two more weeks for multiples; extension for a newborn hospitalised after its first seven days, at most 24 weeks; where she can extend the break after the ninth week by at least two weeks, conversion of the last two weeks into postnatal rest days taken within eight weeks.","evidenceIds":["e3","e4","e5","e6","e7","e12","e13"]}],"timing":[{"text":"Postnatal rest days taken within eight weeks after the uninterrupted postnatal period.","evidenceIds":["e5"]}],"quantities":[{"text":"6 (8) weeks prenatal; 7 days before and 9 weeks after compulsory; +2 weeks multiples; max 24 weeks hospitalisation extension; lifeless child: pregnancy of at least 180 days.","evidenceIds":["e1","e2","e6","e7","e11"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Benefits during leave are paid under health-insurance law, not this Act. Absence types in Flie (E2) should record leave without deciding entitlement. Conversion to leave for the father or co-parent is in a separate proposition. REG-f8914123 is used as the employment register entry; no dedicated leave entry exists.","The royal decree that lists the periods treated as periods of work for the extension after the ninth week is not in the archive and was not read. Check it before refusing an extension for days in the prenatal weeks on which the employee did not actually work.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-31","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 39. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01

- inputSha256: `754134b5c2e690c9f01af0c7578974bca8170a7809dc3f35e39505ffd129c328`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (cited), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01","kind":"definition","title":"Labour Act art. 35, §§ 1 and 2: night work is work between 20:00 and 06:00; for undertakings in the distribution and related sectors, including e-commerce, work between 23:00 and 06:00; young workers have their own definition (art. 34bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-9e1182be0002e35ce54b3fa4","quote":"Jeugdige werknemers mogen geen nachtarbeid verrichten."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-9e1182be0002e35ce54b3fa4","quote":"§ 2. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.\nDeze tijdsgrenzen worden vastgesteld op hetzij 22 en 6 uur, hetzij 23 en 7 uur voor de jeugdige werknemers ouder dan 16 jaar die :\n1° arbeid verrichten die wegens de aard niet mag worden onderbroken;\n2° arbeid in opeenvolgende ploegen verrichten."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-9e1182be0002e35ce54b3fa4","quote":"<Ingevoegd bij W 1997-02-17/47, art. 4; Inwerkingtreding : 08-04-1998>"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het aanvullend paritair comité voor de bedienden;"}],"actor":{"text":"Employers and employees within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e8"]},"action":{"text":"Night work means work performed between 20:00 and 06:00.","evidenceIds":["e1"]},"exceptions":[{"text":"For undertakings in the distribution sector and related sectors, including e-commerce, night work means work performed between 23:00 and 06:00 (not for young workers, see below).","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° (among them the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians; not PC 124) and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e6","e26"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e8","e16","e17"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e18","e19","e20"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own definition in chapter III, section 3: night work is work between 20:00 and 06:00, or between 22:00 and 06:00 or 23:00 and 07:00 for those over 16 who do work that by its nature may not be interrupted or work in successive shifts (art. 34bis, § 2, in force since 8 April 1998). The start at 23:00 in the distribution and related sectors derogates only from art. 35, § 1, and does not change that definition. In principle they may not do night work (art. 34bis, § 1; see lk-55411989-0e5f-4cd9-870e-9de7f75af592).","evidenceIds":["e21","e22","e23","e24","e25","e2"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"20:00 to 06:00 in general; 23:00 to 06:00 in the distribution and related sectors. Young workers: 20:00 to 06:00, also in those sectors; over 16, 22:00 to 06:00 or 23:00 to 07:00 for uninterruptible work or successive shifts (art. 34bis, § 2).","evidenceIds":["e1","e2","e24"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) and the auxiliary joint committee for white-collar workers are. The latter can be the committee of the white-collar staff of a construction company (lk-864b7114-818c-4e3b-afd6-127fb496bb51). So PC 124 for the manual workers does not by itself exclude the company: if it also carries on retail, wholesale, logistics for third parties or e-commerce as defined in § 5, 2°, for example as a building-materials wholesaler, its white-collar staff may be covered. The text does not say how an undertaking is treated that falls under a listed committee for part of its staff only; that is UNKNOWN here.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the definition of night work (art. 35, §§ 1 and 2, first sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the definition of night work (art. 35, §§ 1 and 2, first sentence)."}]}
```

## lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba

- inputSha256: `033c86c683705002ef66aa14260d3bb44c80b9e7d09ab362952ba0a9fea8c037`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba","kind":"exception","title":"Labour Act art. 3: working and rest time chapter, sections 1, 2 and 4 to 7, does not apply to certain public-sector staff, family undertakings and seagoing fishing staff; sections 2 and 4 to 7 (not Sunday rest) do not apply to designated managers, domestic workers and sales representatives","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk, de provinci"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industri"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"die de zondagsrust betreffen, zijn bovendien niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"<W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Labour Act, art. 3.","evidenceIds":["e1"]},"action":{"text":"Excludes from chapter III (working and rest time), sections 1, 2 and 4 to 7: staff of the State, provinces, municipalities, the public bodies under them and institutions of public utility (unless employed by bodies with an industrial or commercial activity or providing medical, prophylactic or hygiene care), family undertakings where usually only relatives or foster children work under the sole authority of the father, mother or guardian, and seagoing staff of fishing undertakings.","evidenceIds":["e1","e2","e3","e4","e9","e13"]},"exceptions":[{"text":"Sections 2 and 4 to 7 (not the Sunday-rest section) also do not apply to employees designated by the King as holding a managerial or confidential post, domestic workers and commercial representatives (§ 3).","evidenceIds":["e5","e6","e7"]},{"text":"Sunday rest additionally does not apply to sailing crew employed in transport by water (except workers under an employment contract for inland-waterway boatmen) and to workers employed in educational institutions (§ 2).","evidenceIds":["e8","e10","e11"]},{"text":"Other articles exclude more groups from sections 1, 2 and 4 to 7: homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e14","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","The list of managerial and confidential posts is in a royal decree (royal decree of 10 February 1965) that is not in this source. A site manager is not excluded unless designated in that list; Flie should not infer the exclusion.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Art. 3, § 1, 3° covers family undertakings where 'gewoonlijk' (usually) only relatives work. The § 3 categories (designated managers, domestic workers, commercial representatives) remain under section 1 (Sunday rest), and art. 3 excludes none of the groups from section 3 (young workers). Compared with the archived Act of 18 May 2026 (labour-act-2026-05-18, the amending Act, not a consolidation): its arts. 11 to 16 change only arts. 35 to 38 of the Labour Act, and the cited consolidation already carries those changes (version 050, in force 1 June 2026), so the cited wording is unchanged by it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-07","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b06e7bf8-f75c-4a49-929a-26e0d360a567

- inputSha256: `762bb2c68f3be9e9f804e134f752b9de494d907530830a888a515a44e659e92f`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b06e7bf8-f75c-4a49-929a-26e0d360a567","kind":"obligation","title":"Labour Act art. 35, § 4: an employer in the distribution and related sectors that plans, for economic reasons, to change the existing night premiums refers the plan to the joint committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het aanvullend paritair comité voor de bedienden;"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"}],"actor":{"text":"An employer in the distribution sector or related sectors, including e-commerce, that intends for economic reasons to change the existing premiums and benefits of workers who started before 1 June 2026, within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e7"]},"action":{"text":"Refers the matter to the joint committee, so that the committee can test the planned changes against the sector agreements and make recommendations to support the social dialogue in the undertaking.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° (among them the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians; not PC 124) and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e20","e21"]}],"exceptions":[{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e6"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) and the auxiliary joint committee for white-collar workers are. The latter can be the committee of the white-collar staff of a construction company (lk-864b7114-818c-4e3b-afd6-127fb496bb51). So PC 124 for the manual workers does not by itself exclude the company: if it also carries on retail, wholesale, logistics for third parties or e-commerce as defined in § 5, 2°, for example as a building-materials wholesaler, its white-collar staff may be covered. The text does not say how an undertaking is treated that falls under a listed committee for part of its staff only; that is UNKNOWN here.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Art. 35 sets no time limit, form or sanction for the referral in the passage read.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Under § 5, 1°, workers who worked for this employer as an employee or agency worker under another employment relationship during all or part of the period from 1 June 2025 to 31 May 2026 do not count as workers who start from 1 June 2026; the text does not say expressly whether they then come under § 4."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence)."}]}
```

## lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30

- inputSha256: `b91222d1d47724bba9bdfaa8de908dd7a2498d5f4c75655ba902d96a7160225c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e2e1a4df97b6e1e79fd13dcd (context), fps-employment-posting-sheet-pc124-en/p-37a6eca33d8a2caebf6c1505 (cited), fps-employment-posting-sheet-pc124-en/p-f73262305b26d2200fdbdbfb (cited), fps-employment-posting-sheet-pc124-en/p-eb52ed739533b96a3b4e5b74 (context), fps-employment-posting-sheet-pc124-fr/p-d97cf598863e8beab37bc425 (context), fps-employment-posting-sheet-pc124-fr/p-854acaa8eb7e66ad09e29083 (cited), fps-employment-posting-sheet-pc124-fr/p-7afe4c5e8938c34a84e75191 (cited), fps-employment-posting-sheet-pc124-fr/p-2fe3b97ca0dd7a2b28417be9 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30","kind":"definition","title":"PC 124 categories IIA and III: above-average category II workers, marble and stone cutters, drivers under 18 t (IIA); skilled tradespeople with three years' practice and drivers of 18 t or more (III)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"Art. 8. The category III includes the blue collar workers who know their job thoroughly and whose"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"• for the workers who are in possession of a final diploma awarded by a vocational training"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"The operators of motor vehicles with a loading capacity of 18 tonnes and more are assimilated to blue"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-854acaa8eb7e66ad09e29083","quote":"Dans les entreprises de marbrerie et de taille de pierre bleue et blanche, les ouvriers tels que visés à"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"Cette période de trois ans peut être réduite, selon l'appréciation de l'employeur :"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"ouvriers de la catégorie III s'ils possèdent une expérience de 3 ans au moins"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico."},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"caat hebben behaald na 32 uur basisopleiding en na twee positieve"},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"De nieuwkomers die binnen het jaar na aanwerving niet werden"},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"ingeschreven in een opleiding om het bedoelde persoonscertificaat te"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e19","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"naar het oordeel van de werkgever blijk geven van een meer dan"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"vak sedert ten minste drie jaar met een normale vaardigheid en een"},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"Dit driejarig tijdvak kan naar het oordeel van de werkgever worden"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"- voor de afbrekers en verwijderaars van asbest of van asbest-"},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"van 18 ton en meer worden gelijkgesteld met arbeiders van de"},{"id":"e30","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e31","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e32","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"asbest of van asbesthoudende materialen, zijn eveneens van toepassing"},{"id":"e33","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"op de arbeiders actief in de verwerking en het afvoeren van zwak"},{"id":"e34","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"gebonden asbestafval."},{"id":"e35","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e36","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e37","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e38","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"}],"actor":{"text":"Employer classifying a PC 124 manual worker in category IIA or III.","evidenceIds":["e1","e3"]},"action":{"text":"Category IIA: category II workers with more than average ability in the employer's opinion; category II workers in marble and white/blue stone cutting companies; drivers of company vehicles under 18 t loading capacity. Category III: workers who know their trade thoroughly through serious apprenticeship and have practised it skilfully for at least three years; drivers of motor vehicles of 18 t or more; drivers of other trucks with at least 3 years' experience.","evidenceIds":["e1","e2","e3","e5","e6","e8","e24","e25","e26","e29","e30"]},"exceptions":[{"text":"The three-year period may be reduced (at the employer's discretion) for holders of a vocational school final diploma and for asbestos demolition and removal workers (also those of art. 11bis, see below).","evidenceIds":["e4","e7","e27","e28","e31","e32","e33","e34"]},{"text":"Asbestos demolition and removal workers who use specific protective equipment and are exposed to the asbestos risk also move up under art. 6 (category II), as replaced from 1 December 2021: their wage rises to at least that of category II A once they have the person's certificate after 32 hours of basic training and two positive evaluations with the same employer, and after a positive evaluation they move to category III after 2 years. New entrants not enrolled in the certificate training within the year after recruitment move to category II A automatically after 1 year.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"]},{"text":"Since 1 December 2021 the category provisions for asbestos demolition and removal workers, both above, also apply to workers engaged in processing and removing weakly bound asbestos waste (art. 11bis, inserted by art. 4 of agreement 172483/CO/124; see lk-e9100432-4505-45e0-8f68-dbe1270807b8).","evidenceIds":["e31","e32","e33","e34","e21"]}],"timing":[{"text":"Arts. 7 and 8 of agreement 123570/CO/124 are in force from 1 July 2014. The agreement was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), whose annex reproduces them. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 July 2014 is less than a year before 29 April 2015, so they are generally binding from 1 July 2014.","evidenceIds":["e24","e26","e35","e36","e37","e38","e22","e23"]},{"text":"The asbestos rule of art. 6 of agreement 123570/CO/124 was replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021 and made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule and art. 11bis are generally binding from 22 December 2021.","evidenceIds":["e18","e19","e20","e21","e22","e23","e31"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Sources: the royal decree of 10 April 2015 with agreement 123570/CO/124 as annex (pc124-worker-categories-cao-binding-2015-04-10, arts. 7 and 8), the royal decree of 14 October 2022 with agreement 172483/CO/124 as annex, and the FPS Employment posting information sheets for joint committee 124 (English and French versions, latest modification 13/10/2026; official guidance, not law). Art. 8 also lists example functions of category III, which are not set out here. Amendments after 2022 were not searched for.","Category IV (art. 9) is in passage p-eb52ed739533b96a3b4e5b74, outside these packages, and is not covered here.","The asbestos route is set out in full in lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25. The move to category II A of workers hired after an individual vocational training (art. 5, category I A) is not covered here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-b9de5988-4bc6-458a-abab-43296e568523

- inputSha256: `121330a2155afbe30fba2449bdb71ff6f996e5e62abb10d766084d7d7767804f`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9de5988-4bc6-458a-abab-43296e568523","kind":"financial","title":"Labour Act art. 35, § 2: in the distribution and related sectors, premiums linked to the hours between 20:00 and 06:00 apply to workers who start from 1 June 2026 only for work between 23:00 and 06:00","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het aanvullend paritair comité voor de bedienden;"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce, and their new workers who start from 1 June 2026, within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e9"]},"action":{"text":"Premiums and benefits linked to the hours between 20:00 and 06:00 under agreements, regulations or the work rules apply only to work performed between 23:00 and 06:00.","evidenceIds":["e1"]},"conditions":[{"text":"A new worker is a person employed under an employment relationship whose performance starts from 1 June 2026.","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° (among them the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians; not PC 124) and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e22","e23"]}],"exceptions":[{"text":"An agreement, a regulation or the work rules may depart from this, if the departure takes effect after 1 June 2026.","evidenceIds":["e6"]},{"text":"Workers who worked for this employer as an employee or agency worker under another employment relationship during all or part of the period from 1 June 2025 to 31 May 2026 do not count as new workers.","evidenceIds":["e7"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e9","e17","e18"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e8"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) and the auxiliary joint committee for white-collar workers are. The latter can be the committee of the white-collar staff of a construction company (lk-864b7114-818c-4e3b-afd6-127fb496bb51). So PC 124 for the manual workers does not by itself exclude the company: if it also carries on retail, wholesale, logistics for third parties or e-commerce as defined in § 5, 2°, for example as a building-materials wholesaler, its white-collar staff may be covered. The text does not say how an undertaking is treated that falls under a listed committee for part of its staff only; that is UNKNOWN here.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences)."}]}
```

## lk-cac3c222-329a-44f3-9796-ba332ae18595

- inputSha256: `8b76587918ead6d5dd1183e3ed2852e66792c44b8dbac37a6efbf87e0e14816b`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), fod-waso-working-time-and-reduction/p-88a64ad87b5aa5b35c3e0337 (context), fod-waso-working-time-and-reduction/p-de9e5a1463245a42a8635da7 (cited), fod-waso-working-time-and-reduction/p-03ae110d663997c6f25dc841 (context), fod-waso-working-time-and-reduction/p-7633838c7183bddd99cde9c5 (context), fod-waso-working-time-and-reduction/p-ffc76f633abdf02364d7023e (cited), fod-waso-working-time-and-reduction/p-45faf50505d414e8c0bd5190 (cited), fod-waso-working-time-and-reduction/p-e0d25d476532a1335b17f056 (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cac3c222-329a-44f3-9796-ba332ae18595","kind":"threshold","title":"Labour Act art. 26bis § 1: exceedances under arts. 22, 1°-2°, 23, 24, 25 and 26, § 1, 3° and § 2 allowed only if the average over a quarter (extendable to one year) does not exceed an average of 40 hours a week (art. 28, § 4 also takes the working time of the collective agreement applicable in the company into account); young workers have a fixed limit of 8 hours a day and 40 hours a week (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"of bij ontstentenis, door het arbeidsreglement"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e11","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-de9e5a1463245a42a8635da7","quote":"De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28)."},{"id":"e12","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"Wekelijkse arbeidsduur\nbepaald in de wet of de CAO\n=\nMaximum aantal arbeidsuren"},{"id":"e13","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-45faf50505d414e8c0bd5190","quote":"De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren)."},{"id":"e14","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"de rust geregeld bij een collectieve arbeidsovereenkomst (onder meer deze toegekend in het kader van de vermindering van de arbeidstijd);"},{"id":"e15","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode"}],"actor":{"text":"Employer, within the scope of chapter III, section 2 of the Labour Act (see exceptions), whose employees exceed the working-time limits under arts. 22, 1° and 2°, 23, 24, 25 or 26, § 1, 3° and § 2 (art. 22, 3° falls under § 2 of this article; art. 26, § 1, 1° and 2° are not listed).","evidenceIds":["e1","e23"]},"action":{"text":"Such exceedances are only allowed if, over a reference period of a quarter, the average working time does not exceed 40 hours a week.","evidenceIds":["e1"]},"conditions":[{"text":"Rest days fixed by the Public Holidays Act of 4 January 1974 and rest days fixed by or under a collective agreement, suspension periods of the employment contract under the Act of 3 July 1978 and rest days granted under art. 29, § 4 count as working time for the average.","evidenceIds":["e6","e8"]},{"text":"Internal limit: at no moment in the reference period may the total working time exceed the permitted average, multiplied by the weeks or parts of weeks already elapsed, by more than 143 hours; a generally binding collective agreement may raise this limit (§ 1bis; see lk-55db2d4e-9368-4791-8cbd-e0f22d61e444).","evidenceIds":["e36","e37"]}],"exceptions":[{"text":"For the application of arts. 26bis and 29, account is taken of the working time fixed by the collective agreement applicable in the company, even if not made generally binding by royal decree (art. 28, § 4).","evidenceIds":["e9","e10"]},{"text":"According to the FPS Employment (guidance, not law), a limit set by a sector or company collective agreement takes the place of the statutory limit, and the hours allowed over the reference period are the number of weeks multiplied by the weekly working time fixed by the law or the agreement; the average to respect is then the lower weekly working time of the agreement instead of 40 hours. Where the reduction to an average of 38 hours was made by granting extra rest days, the FPS keeps the weekly working time at 40 hours, and the rest days granted under a collective agreement count as working time.","evidenceIds":["e11","e12","e13","e14"]},{"text":"The reference period may be extended to at most one year by royal decree, collective agreement or, failing that, the work rules; for night workers only by royal decree or a generally binding agreement. Voluntary overtime (art. 25bis) and art. 26, § 1, 1° and 2° are left out of the average.","evidenceIds":["e2","e3","e4","e5"]},{"text":"At the worker's request, 91 hours a calendar year worked under art. 25 or art. 26, § 1, 3° are left out of the average and of the limit of § 1bis. The worker must make the request before the end of the pay period in which the hours were worked. The 91 hours can be raised to 130 or 143 hours under procedures set by the King (§ 2bis).","evidenceIds":["e38","e39","e40"]},{"text":"Under arts. 25 and 26, § 2, and only where the derogation of art. 20bis is not used at the same time, the average may be exceeded by 65 hours, or a higher number set by the King, if the catch-up rest is given within three months, or a longer period set by the King, after the reference period in which the excess occurred (§ 3; see lk-6540f0df-2a16-4299-956e-722ddb0b395c).","evidenceIds":["e41"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). That limit applies in each week and is not an average. Young workers may do overtime only in the cases of art. 26 (art. 32, § 1), so not under arts. 22 to 25, and take the catch-up rest at once before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83).","evidenceIds":["e16","e17","e18","e19","e20","e21","e22"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e30"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e23","e31","e32"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e33","e34","e35"]}],"timing":[{"text":"A quarter is the period covered by pay runs whose closing day falls in the same calendar quarter.","evidenceIds":["e7"]},{"text":"According to the FPS Employment (guidance, not law), the Act of 10 August 2001 reduced the maximum weekly working time to 38 hours from 1 January 2003, either as an average over a reference period with compensatory rest days or as an effective weekly duration.","evidenceIds":["e15"]}],"quantities":[{"text":"Average not exceeding 40 hours per week (subject to art. 28, § 4: the working time of the collective agreement applicable in the company is taken into account; per the FPS Employment a lower limit of that agreement replaces the 40 hours). For young workers 40 hours is a limit for each week, not an average (art. 31).","evidenceIds":["e1","e9","e11","e18"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The second paragraph of § 1 (not quoted) applies the same condition to exceedances committed in breach of the Act or other legal provisions; where art. 20bis is applied, the reference period for arts. 25 and 26 is the one set by the agreement or work rules (not quoted). Arts. 22 to 26 (the grounds for overtime) are not in this package; the internal limit and catch-up rest are separate propositions. The PC 124 recovery year (1 April to 31 March) recorded in REG-f8914123 rests on a sector agreement.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","Whether royal decrees set a higher number of hours or a longer rest period under § 3, and the decrees on the procedures of § 2bis, were not checked.","Art. 28, § 4: the Act says only that account is taken ('wordt rekening gehouden met') of the working time of the collective agreement for arts. 26bis and 29, and does not state in so many words that it replaces the 40-hour figure of art. 26bis, § 1; art. 29, § 2 separately names the lower limits fixed under art. 28 for overtime pay. That the lower limit of the agreement takes the place of the statutory limit is the reading of the FPS Employment (fod-waso-working-time-and-reduction, INSTRUCTION, not law); no case law was read. Do not use 40 hours as the limit for a company whose applicable collective agreement sets a lower working time without checking art. 28, § 4 with the company's advisor. The Act of 10 August 2001 (38-hour week) is not itself archived; its content is known here only from that FPS page, and how it relates to the 40 hours in the text of art. 26bis was not verified from the Act.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked.","That the 40 hours of art. 31 apply to each week is read from its words ('niet meer bedragen dan acht uren per dag en veertig uren per week'), which name no reference period."]}
```

## lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a

- inputSha256: `ebdeee1a9b659b416eea6322b593b288637fc2ecbdf79a42dbe9bc12f242f3d0`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a","kind":"exception","title":"Labour Act art. 14, § 1: in retail shops where Sunday work is not already allowed under art. 13, workers may work on Sunday from 08:00 to noon; narrower for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"Nochtans kan de Koning in bepaalde gemeenten :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag verbieden of de duur ervan beperken;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"}],"actor":{"text":"Employers of retail shops other than those where Sunday work is allowed under art. 13, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e5"]},"action":{"text":"May employ workers on Sunday from 08:00 to noon.","evidenceIds":["e1"]},"exceptions":[{"text":"In certain municipalities the King may prohibit this Sunday work or limit its duration.","evidenceIds":["e2","e3"]},{"text":"In certain municipalities the King may allow it for at most six weeks a year at other hours or for longer when special circumstances require.","evidenceIds":["e2","e4"]},{"text":"Section 1 of chapter III, which holds art. 14, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e13","e10","e11","e12"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e14","e15","e16"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The Sunday work of art. 14, § 1, is therefore open to them only where a royal decree under art. 32, § 2, allows it. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"08:00 to 12:00; at most six weeks a year of other or longer hours by royal decree.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Royal decrees made under this paragraph for certain municipalities were not searched. The royal decree of 3 December 1987 repealed two earlier municipal decrees: that of 30 December 1920 (sixteen Brussels municipalities) and that of 9 October 1922 (Ghent, Liège, Antwerp and suburbs).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that extend or limit these exclusions were not read for this record.","Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether each shop covered by this record is a retail shop within the meaning of that decree, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1)."}]}
```

## lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d

- inputSha256: `3fdb21a574d8eed234276b2450f5cb30b5be039320beeb988e6300bb74064f3e`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (cited), fps-employment-posting-sheet-pc124-en/p-d8d80f6cf587bdce99268966 (context), fps-employment-posting-sheet-pc124-en/p-662cacc9c5b5b38d3436fcdb (cited), fps-employment-posting-sheet-pc124-en/p-826a3ddff4badd39074a973e (cited), fps-employment-posting-sheet-pc124-en/p-b0e705ea26b68bb4922309fc (context), fps-employment-posting-sheet-pc124-fr/p-ad89dc7cf6123530493c5567 (context), fps-employment-posting-sheet-pc124-fr/p-51bf59dda4d2799b79e95c31 (cited), fps-employment-posting-sheet-pc124-fr/p-82bec81c5947adebbe0506d3 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (cited), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5ce04b79083f3ce32b9bb53 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-66010546c6e6480ad1d6cd0b (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-32af23e4046d664e29b8d8b3 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-4d5c8eba83559f29ccd78abc (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-af79276fca6ec5c6abe54c5a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6a5a2f9f8b0ea80540768c2e (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e20d759a4ea58abe5f765a46 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-bfed1ca2fe44426c717d0937 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-78732f57abcfe695be19e42f (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-d5e1d28f638854e61cbfb27a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-28031d8c22c31a45f70a32f1 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a42767c09b4b557c1de0f678 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a1516090cb1ffaaf7fba0390 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-be2b5e70fb41320fd14fb64a (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-828d324ceb43c91736ea514e (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-0a169506cffeeaf48dd9c3c5 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-61c1ead270085e8ff747f2e7 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-58498185e52e5058354349be (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-9900133db53b0fd50d9e2787 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-1146530bd3a73ce732273b7b (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-aa353895127b5b22263e92bc (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-3c7f0fccacf6a5071dfa11bb (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d","kind":"threshold","title":"PC 124 ready-mixed concrete: up to 10 hours a day, average 40 hours a week over 1 April to 31 March, kept as a rule by rest days; above a 24-hour pot, also by shorter days of at least 6 uninterrupted hours with the agreement of art. 7 § 5; no negative balance; schedules introduced after the information procedure of arts. 7 and 8","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"As far as the conditions laid down by art.4bis are respected, the working week is observed by granting"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"hours. The working day cannot be interrupted. A negative balance shall not be tolerated."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"est interdit d'avoir des soldes négatifs."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-67c76f2de85f22a2a95fbd7d","quote":"Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-662cacc9c5b5b38d3436fcdb","quote":"§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"arbeidsduur vastgesteld worden op 10 uren per dag."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5ce04b79083f3ce32b9bb53","quote":"gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"§ 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde"},{"id":"e30","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"§ 2. De compensatie gebeurt naar rato van één rustdag per 8"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-502f72b2177cc902cc147674","quote":"de interne limiet van 65 uren, bedoeld in artikel 26bis van de"},{"id":"e33","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"is de rusttijd tussen twee prestaties ten minste 11 uren."},{"id":"e34","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"§ 2. De werkgever overhandigt aan de syndicale afvaardiging de"},{"id":"e35","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"diging tekenen een ontvangstbewijs en overhandigen dit aan de"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne-"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"king van een bericht in de lokalen van de onderneming met de tekst"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin-"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"komst. Een kopie van het ontvangstbewijs wordt bij deze informatie"},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"worden aangeplakt in de onderneming en maken integrerend deel uit"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"van het arbeidsreglement vanaf de verzending aan de voorzitter van"},{"id":"e42","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e43","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e44","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e47","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-3b9debf016b10b94e07b14fe","quote":"regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de"},{"id":"e48","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-d5e1d28f638854e61cbfb27a","quote":"§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt."},{"id":"e49","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e50","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de"},{"id":"e51","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"toepassing van de beschikbaarheidstrijd zoals vastgesteld door het"},{"id":"e52","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a1516090cb1ffaaf7fba0390","quote":"De regel, zoals vastgesteld in de 1e alinea, doet geen afbreuk aan de"},{"id":"e53","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a1516090cb1ffaaf7fba0390","quote":"toepassing van de beschikbaarheidtijd."},{"id":"e54","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren."},{"id":"e55","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd."},{"id":"e56","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e57","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e58","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-aa353895127b5b22263e92bc","quote":"Inwerkingtreding : 14 augustus 2009"},{"id":"e59","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het"},{"id":"e60","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat"},{"id":"e61","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-97ba58746f2ae32abe6948fd","quote":"een volledige arbeidsdag van acht arbeidsuren."},{"id":"e62","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e63","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"Zij moet aan de arbeiders worden toegekend tijdens de ononderbro-"},{"id":"e64","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"— één of meerdere dagen slecht weer voorkomen die, indien er geen"},{"id":"e65","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"— zich een periode van gebrek aan werk aandient die, indien er geen"}],"actor":{"text":"Employer of manual workers in a ready-mixed concrete company.","evidenceIds":["e1","e27","e28"]},"action":{"text":"May set working time at 10 hours per day, provided the average weekly working time over 1 April to 31 March does not exceed 40 hours, kept by paid full rest days and/or shorter schedules.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Normal start between 6:00 and at most 9:00; it may change individually and from day to day if the notice procedure of the work rules is respected (art. 3 § 1). Whatever the start, the worker is entitled to a full working day of eight hours (§ 2), except under the shorter schedules of art. 4bis § 4. Work is spread over the first five days of the week (§ 3). See lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c.","evidenceIds":["e59","e60","e61","e62","e4"]},{"text":"As a rule the 40-hour average is kept by granting rest days (art. 4bis § 1), at one rest day per 8 additional hours worked, to be granted within the 12-month period as soon as there are one or more bad-weather days, or a period of lack of work, that would otherwise have justified temporary unemployment (§ 2); the compensatory rest must fall on a day the worker would normally have worked. Rest must also be granted in full days when the internal limit of art. 26bis of the Labour Act of 16 March 1971 is reached (65 hours in the text of the 2009 agreement; art. 26bis, § 1bis of the Act itself has set 143 hours since 1 February 2017, and whether the 65 hours of the agreement still trigger the rest is not settled), or when the days of §§ 1 and 2 do not suffice before the end of the 12-month period (§ 3).","evidenceIds":["e29","e30","e31","e32","e45","e46","e63","e64","e65"]},{"text":"Art. 4ter says that art. 4bis leaves untouched the internal limit of 130 hours set by art. 3 of the agreement of 29 September 2005 (77062/CO/124). That agreement was repealed from 1 January 2014 by art. 14 § 3 of agreement 123050/CO/124 of 12 June 2014, so the 130-hour limit no longer rests on it; the Labour Act now sets 143 hours (art. 26bis, § 1bis).","evidenceIds":["e47","e48","e49","e45"]},{"text":"Beyond a pot of 24 hours recovered as full days, shorter schedules are allowed with a minimum of 6 hours a day, without interruption, and no negative balance.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"The shorter-schedule regime of art. 4bis § 4 may be introduced only with the agreement of the union delegation or, where there is none, of the workers; that agreement is submitted through an employers' organisation to the joint committee for approval (art. 7 § 5 of agreement 80435 as completed by agreement 96323).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Where the starting time is changed under art. 3 § 1, the rest between two shifts is at least 11 hours (art. 4 § 1, third paragraph, as replaced).","evidenceIds":["e33"]},{"text":"Introduction of the new schedules (art. 7 of agreement 80435): the employer hands the agreement's text to the union delegation and informs its members beforehand, who sign a receipt (§ 2); without a union delegation, the workers are informed beforehand by posting a notice with the agreement's text in the company premises, and they sign a receipt, which may be a list of names and signatures (§ 3); after that prior information the company informs the chair of the joint committee, attaching a copy of the receipt (§ 4). The schedules are posted and form part of the work rules from the sending of that information to the chair (art. 8).","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41"]}],"exceptions":[{"text":"Availability time: the 10-hour day (art. 4 § 1, second paragraph) and the overtime thresholds of 10 hours a day and 1,752 hours (art. 5, second paragraph) leave the rules on availability time unaffected. Under the royal decree of 12 July 2009 (in force 14 August 2009, implementing art. 19, third paragraph, 2° of the Labour Act), foreseen availability time of drivers and of non-driving loading and unloading staff in ready-mixed concrete undertakings, such as a driver's waiting time when loading or unloading or because of driving bans, is not working time, up to one hour a day and five hours a week.","evidenceIds":["e50","e51","e52","e53","e54","e55","e56","e57","e58"]}],"timing":[{"text":"The rules summarised here are art. 4 of agreement 80435/CO/124 as replaced, and art. 4bis as inserted, by art. 3 of agreement 96323/CO/124 of 8 October 2009, in force from 1 October 2009. Agreement 96323 was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); agreement 80435 by the royal decree of 18 May 2008. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 October 2009 is less than a year before 20 August 2010, so the replaced art. 4 and the new art. 4bis bind generally from 1 October 2009.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"No later amendment of arts. 4 and 4bis is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e42","e43","e44"]}],"quantities":[{"text":"Overtime allowance due above 10 hours a day or 1,752 hours in the reference period; for availability time, see the exceptions.","evidenceIds":["e8","e52","e53"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-662cacc9c5b5b38d3436fcdb, p-67c76f2de85f22a2a95fbd7d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA of 26 June 2006 (80435), amended by CLA of 8 October 2009 (96323), as summarised on the sheet; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-b0e705ea26b68bb4922309fc and p-67c76f2de85f22a2a95fbd7d (art. 4ter, art. 5) are context; the sheet still gives art. 4ter with the inner limit of 130 hours under the CLA of 29 September 2005 (77062/CO/124), which was repealed from 1 January 2014 (see the conditions).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decree of 13 June 2010 binding agreement 96323 is now archived as pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 (Gazette of 20 August 2010, annex in Dutch and French), with the royal decree of 18 May 2008 binding 80435 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18). They settle what the sheet only asserted: art. 4 § 1 (10 hours a day), art. 4 § 2 (weekly average of 40 hours over 1 April to 31 March, kept by paid full rest days and/or shorter schedules, subject to art. 4bis) and art. 4bis § 4 (above a pot of 24 hours recovered in full days, shorter schedules of at least 6 hours a day, without interruption, no negative balance) read as summarised here and are generally binding from 1 October 2009. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. Also in the annex, and stated in the conditions: art. 4 § 1 keeps 11 hours of rest between two shifts when the start time is changed under art. 3 § 1; art. 4bis §§ 1 to 3 make rest days the rule (one rest day per 8 additional hours, to be granted on bad-weather days or in periods of lack of work, and in full days when the internal limit, 65 hours in that text, is reached); under the new art. 7 § 5 the art. 4bis § 4 regime needs the agreement of the union delegation or, without one, of the workers with approval by the joint committee. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. The overtime thresholds are art. 5 of 80435 in the 2008 Gazette annex (supplement due when working time exceeds 10 hours a day or 1,752 hours over the period of art. 4 § 2), which 96323 does not change.","LR5 improvement 2026-12-11: the title now states rest days as the rule (art. 4bis § 1) and shorter days only above the 24-hour pot with the art. 7 § 5 agreement; conditions were added for art. 4bis §§ 1 to 3 (rest days, full days at the internal limit, 65 hours in the 2009 text), the 11-hour rest of art. 4 § 1 and the introduction procedure of arts. 7 §§ 2-4 and 8 (Gazette annex of 2008, which 96323 completes only with § 5); the actor now cites art. 1 of 80435. Amendments after 2009, as far as the archive goes: agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only; it is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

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

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-034ea728-5bcc-4e8b-836b-9f943effe097, lk-084cef52-cd06-4d45-a845-96b61f7d4a94, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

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

### joint-committee-royal-decree-1973-05-18 p-a74c224de0380077f9dbcac7 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Tekst
```

### joint-committee-royal-decree-1973-05-18 p-44b867ececa1090eb17ca268 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Artikel 1.<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987> Er wordt een paritair comité opgericht "Paritair Comité voor de stoffering en de houtbewerking" genaamd, [1 bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :
1° het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;
onder "meubelen" wordt verstaan elk voorwerp dat of elke toerusting die deel uitmaakt van een woning of van om het even welk ander gebouw, ondermeer :
a) zetels,
b) kinder-, tuin-, school-, strand-, kampeer-, laboratorium-, kliniek-, kerk-, keuken-, kantoor-, radio- en T.V.-meubelen,
c) isothermische meubelen,
d) hakborden en meubelen voor slagerijen,
e) toonbanken,
f) piano's, orgels, harmoniums en andere houten muziekinstrumenten,
2° het ineenzetten en het afwerken van matrassen uit rubber of uit soortgelijke vervangingsstoffen wanneer deze activiteiten verricht worden in ondernemingen waar meubelen vervaardigd worden;
3° het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comité voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;
(4° het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
5° het vervaardigen van lijkkisten;
(6° het verhuren en/of het plaatsen van alle materieel, met uitzondering van geluids-, beeld-, signalisatie- en belichtingsinstallaties, voor het inrichten van beurzen, tentoonstellingen, feestelijkheden;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
(7° het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
8° de kistenmakerijen, de klompenmakerijen, de kuiperijen, het vaatwerk en de wagenmakerijen;
9° de mandenmakerijen, met inbegrip van elke vervaardiging uit teenwilg, rotan, riet of uit enig andere vervangingsstof;
10° het vervaardigen van brandhout;
11° het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
12° het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
```

### joint-committee-royal-decree-1973-05-18 p-6053895cd1aba1a1757b0c7a (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
13° het vervaardigen van borstels en van penselen, met inbegrip van het bereiden van de vezels en van het haar;
14° het vervaardigen van sportartikelen, met inbegrip van duivensportartikelen, van turn- en visgereedschap, uit hout, rotan of uit enig andere vervangingsstof;
(15° de groot- en/of kleinhandel, met inbegrip van de in- en uitvoer, in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling en voor zover de onderneming niet ressorteert onder het Paritair Comité voor de grote kleinhandelszaken of het Paritair Comité voor de warenhuizen.) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
16° het vervaardigen van speelgoed en van kinderwagens tenzij het geraamte hiervan uit metaal, plastiek of uit enig andere vervangingsstof is vervaardigd en de bewerking of de montage van voormelde voorwerpen een techniek of een vakkennis vereisen eigen aan de metaal-, machine- en electrische bouw;
17° de houtdraaierijen, ondermeer het vervaardigen van :
a) hakken en schoenleesten uit hout of uit vervangingsstoffen,
b) onderdelen uit hout of uit vervangingsstoffen voor de textielnijverheid,
c) houten pijpen,
d) ladders,
e) kapstokken,
f) houten modellen,
g) riemschijven,
h) andere kleine voorwerpen uit hout, houtmeel of uit enig andere vervangingsstof wanneer de bewerking hiervan een techniek of een vakkennis vereist eigen aan de houtbewerking,
18° het vervaardigen van stoppen, met uitzondering van deze in metaal of in plastiek;
19° het opslaan van meubelen, op voorwaarde dat die activiteit in ondergeschikte orde niet tot een vervoersactiviteit behoort (en deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit); <KB 2007-05-07/45, art. 1, 1°, 005; Inwerkingtreding : 10-06-2007>
20° het vervaardigen van houtvezels en houtwol;
21° het vervaardigen of het laten vervaardigen, ongeacht de aangewende techniek, of het verhandelen, en dit in alle stadia van de afwerking, van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, ondermeer van kisten en kratten, fruit- en groentenkisten, laadborden, kabelhaspels, vaten, schotten en van enig ander voorwerp dat rechtstreeks of onrechtstreeks betrekking heeft op voormelde voorbeelden van verpakking;
voor de toepassing van het eerste lid wordt onder "ondernemingen die verpakkingen laten vervaardigen" verstaan, de ondernemingen waarvan de hoofdactiviteit bestaat in het vervaardigen van verpakkingen maar die daarvoor gedeeltelijk een beroep doen op onderaannemers;
het terugwinnen, het opslaan (op voorwaarde dat deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit), het herstellen [1 , het verhuren]1 of het verhandelen van de in het eerste lid bedoelde verpakkingen of het laten verrichten van voormelde activiteiten door derden; <KB 2007-05-07/45, art. 1, 2°, 005; Inwerkingtreding : 10-06-2007>
de ondernemingen, met uitsluiting van deze die tot het ressort van het Paritair Comité voor het havenbedrijf behoren, waarvan de werklieden in hoofdzaak tewerkgesteld zijn aan het vervaardigen, ongeacht de aangewende techniek en dit in alle stadia van de afwerking, van industriële verpakkingen, in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, met het oog op de opslag, het vervoer of de distributie van goederen.
```

### joint-committee-royal-decree-1973-05-18 p-4d46ac4c70ccc09d24e8b2dc (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
(22° het verhuren van ruimten voor tentoonstellingen, beurzen, feestelijkheden, het al dan niet bestendig uitstallen van koopwaar, manifestaties van welke aard ook;
23° het inrichten van stands, tentoonstellingen, beurzen.) <KB 1991-06-19/31, art. 2, 004; Inwerkingtreding : 1991-07-20>
(Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>
[2 Het paritair comité is evenmin bevoegd voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comité voor de zelfstandige kleinhandel of het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek.]2
----------
(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>
(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>
```

### joint-committee-royal-decree-1973-05-18 p-8326da865d05c730c1d7cff0 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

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
Dossiernummer : 1973051804
Naar boven
Naar boven
```

### joint-committee-royal-decree-1973-05-18 p-23ee5baef45aabfe2937b550 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Titel
1973051807
18 MEI 1973. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking. (NOTA : Raadpleging van vroegere versies vanaf 26-07-1983 en tekstbijwerking tot 01-04-2021)
Publicatie: 25 juli 1973
Nummer: 1973051807
bladzijde: 8656
Dossiernummer: 1973-05-18/04
Inwerkingtreding : 4 augustus 1973
5 gearchiveerde versies
3 uitvoeringbesluiten
```

### joint-committee-royal-decree-1973-05-18 p-f738530bc066ed30459a3480 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Inhoudstafel
```

### joint-committee-royal-decree-1973-05-18 p-c51e3a6f54f56908317daf9c (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Art. 2. <Opheffingsbepaling>
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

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

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec)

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

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec)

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

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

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

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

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

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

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

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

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

### labour-act-1971 p-8dd885806e7bf645e3bb084c (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 38ter. <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> § 1. De werknemers (...) hebben in elk tijdvak van vierentwintig uur tussen de beëindiging en de hervatting van de arbeid recht op ten minste elf opeenvolgende uren rust. <W 1998-12-04/31, art. 8, 1°, 019; Inwerkingtreding : 27-12-1998>
§ 2. Van het in § 1 bepaalde recht kan worden afgeweken :
1° in de gevallen bedoeld bij artikel 26;
2° voor werkzaamheden die gekenmerkt worden door opgesplitste werkperiodes;
3° in geval van continu-arbeid of van arbeid in opeenvolgende ploegen en uitsluitend in het geval van wisseling van ploegen; het is evenwel verboden om een werknemer in twee opeenvolgende ploegen tewerk te stellen;
4° in de gevallen bedoeld bij een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
(§ 3. De duur van de rusttijd toegekend krachtens § 1 komt bovenop de zondagsrust bedoeld in artikel 11 of bovenop de inhaalrust bedoeld in artikel 16 zodanig dat de werknemer geniet van een werkonderbreking van vijfendertig opeenvolgende uren.
Er kan worden afgeweken van hetgeen bepaald is door het eerste lid, in de gevallen bedoeld in § 2.
In afwijking van het eerste lid kunnen de werknemers tewerkgesteld aan werken van vervoer, hetzij een werkonderbreking overeenkomstig het eerste lid, hetzij een werkonderbreking van zeventig opeenvolgende uren gedurende een periode van twee weken genieten. Deze periode van twee weken kan bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst worden verlengd, op voorwaarde dat de werkonderbreking in dezelfde verhouding wordt verlengd.) <W 1998-12-04/31, art. 8, 2°, 019; Inwerkingtreding : 27-12-1998>
Afdeling 7. - (Pauzes). <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>
```

### flexi-job-act-2015-11-16 p-38a6af6c8693b61a41b3aedb (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten.
```

### flexi-job-act-2015-11-16 p-aed1b12aafaf41b8b5c4a8df (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 11.In geval van een variabel werkrooster, zijn [1 ...]1 onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing.
----------
(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>
Onderafdeling 3. - Gemeenschappelijke bepalingen
```

### flexi-job-act-2015-11-16 p-4ae4f9f693d3bea39d1ed126 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 12. De werkgever houdt de raamovereenkomst en de flexi-jobarbeidsovereenkomst bij op de plaats van de tewerkstelling van de flexi-jobwerknemer.
Afdeling 3/1. [1 - Overleg over de toepassing van de flexi-jobs]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 185, 014; Inwerkingtreding : 01-01-2024>
```

### fps-employment-posting-sheet-pc124-fr p-6ba438682406ab48d0d7db07 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 31. Le respect de la durée hebdomadaire fixée à l'article 8 de cette convention s'opère :
• par l'introduction d'horaires de travail d'une durée inférieure à la durée hebdomadaire fixée à
l'article 8;
• et/ou par l'octroi de jours complets de repos rémunérés.
4.4.6 Dispositions communes aux régimes de travail flexibles
4.4.6.1 Section 1ère. Principes
```

### fps-employment-posting-sheet-pc124-fr p-a5222e31f4fe5526e7c20cca (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 36. Les ouvriers concernés par l'application d'un régime de travail visé au chapitre IV, section 2 ou
chapitre V doivent être occupés dans le cadre d'un contrat de travail à durée indéterminée ou d'un
contrat de travail pour un travail nettement défini.
4.4.6.2 Section 3. Respect de la durée moyenne de travail
```

### fps-employment-posting-sheet-pc124-fr p-c4cfd73decb2241a1c13e59a (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 48. La durée hebdomadaire moyenne de travail de 40 heures doit être respectée sur une période
ininterrompue de 12 mois.
L'employeur détermine le début et la fin de cette période dans son acte d’application ; à défaut, la
période est fixée du 1er avril au 31 mars de l'année suivante.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### fps-employment-posting-sheet-pc124-fr p-dc271dbe78fc3d3e64dac854 (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 58. La présente convention collective de travail entre en vigueur le 1 er janvier 2006. Elle est
conclue pour une durée indéterminée. (art.54 est modifié à partir du 1er octobre 2009)
CCT du 12 juin 2014 (123.050) (A.R. 10/04/2015 - M.B. 06/05/2015)
4.4.10 Objet de la CCT
```

### fps-employment-posting-sheet-pc124-fr p-30ecc4881ddf991c374898d9 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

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

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-67e95639-28d3-4660-bd83-c3159f4635fd)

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

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-67e95639-28d3-4660-bd83-c3159f4635fd)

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

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-67e95639-28d3-4660-bd83-c3159f4635fd)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### joint-committee-pc124-royal-decree-1975 p-87150b8ed5571b7e039a88b9 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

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

### joint-committee-pc124-royal-decree-1975 p-0a9019546cbeccacc75dc80f (cited by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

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

### joint-committee-pc124-royal-decree-1975 p-2fe60992d7820e45523daae8 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Inhoudstafel
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595)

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

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-abe90738442a7e1dcdafcbee (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c5fa099f2a7970b464f2ce6b (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
Art. 6. § 1. In uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971, wordt de inhaalperiode voor de overschrijdingen van de arbeidsduur op één jaar gebracht.
De inhaalperiode van één jaar wordt vastgesteld van 1 april tot 31 maart.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-9d861fa29e7bd017e7260eac (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
§ 2. In afwijking van paragraaf 1, wordt de inhaalperiode van één jaar vastgesteld van 1 juli tot 30 juni voor de ondernemingen waarvan de activiteit bestaat uit het uitvoeren van :
- het aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- het aanleggen van sanitaire installaties.
Afdeling 1. - Toetredingsmodaliteiten
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-a036e4cc44a00f6da7e820a4 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
Art. 7. § 1. De werkgever gebruikt, afhankelijk van het geval, het toetredingsformulier met als opschrift "toetredingsakte" of "collectieve toetredingsovereenkomst" waarvan de modellen bij deze overeenkomst zijn gevoegd.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c)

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

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-67e95639-28d3-4660-bd83-c3159f4635fd)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-67e95639-28d3-4660-bd83-c3159f4635fd)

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

### labour-act-1971 p-0f2c99baac6e50da0355314b (context by lk-82b534c6-49a5-4a90-9712-baf863dd9de5)

```text
Art. 38quater. <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998> § 1. De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren.
De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34.
§ 2. Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door de Koning voor de werkgevers die niet onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 3. Bij ontstentenis van een collectieve arbeidsovereenkomst gesloten in toepassing van § 2 of van een koninklijk besluit, wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt.
§ 4. Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval.
HOOFDSTUK IV. - Moederschapsbescherming.
```

### labour-act-1971 p-f5afdba6443e432595376d7d (cited by lk-82b534c6-49a5-4a90-9712-baf863dd9de5; excerpt; retrieve the complete passage with source.passages)

```text
Art. 39.<W 2004-07-09/30, art. 289, 023; Inwerkingtreding : 01-07-2004; zie ook W 2004-07-09/30, art. 290> Op verzoek van de werkneemster moet de werkgever haar verlof geven ten vroegste vanaf de zesde week vóór de vermoedelijke datum van de bevalling of vanaf de achtste week vóór deze datum wanneer de geboorte van een meerling wordt verwacht. De werkneemster bezorgt hem ten laatste zeven weken vóór de vermoedelijke datum van de bevalling of negen weken vóór deze datum wanneer de geboorte van een meerling wordt verwacht, een geneeskundig voorschrift waaruit deze datum blijkt. Zo de bevalling eerst plaats heeft na de door de geneesheer voorziene datum, wordt het verlof tot de werkelijke datum van de bevalling verlengd.
[1 De werkneemster mag geen arbeid verrichten vanaf de zevende dag die de vermoedelijke datum van de bevalling voorafgaat tot het verstrijken van een periode van negen weken die begint te lopen op de dag van de bevalling. De periode van negen weken begint te lopen de dag na de dag van de bevalling wanneer de werkneemster de arbeid nog heeft aangevat op de dag van de bevalling.]1 [5 Wanneer de werkneemster bevalt van een levenloos kind, wordt de arbeidsonderbreking toegekend op voorwaarde dat de zwangerschap minimaal honderdtachtig dagen heeft geduurd te rekenen van de verwekking.]5
Op haar verzoek wordt de arbeidsonderbreking na de negende week verlengd met een periode waarvan de duur gelijk is aan de duur van de periode waarin zij verder gearbeid heeft vanaf de zesde week vóór de werkelijke datum van de bevalling of vanaf de achtste week wanneer de geboorte van een meerling wordt verwacht. Deze periode wordt, bij vroeggeboorte, verminderd met de dagen waarop arbeid verricht werd tijdens de periode van zeven dagen die de bevalling voorafgaat. [4 De Koning kan de periodes bepalen die met periodes van arbeid kunnen worden gelijkgesteld met het oog op de verlenging van de arbeidsonderbreking.]4 (Wanneer de werkneemster de arbeidsonderbreking na de negende week met ten minste twee weken kan verlengen, kunnen de laatste twee weken van de postnatale rustperiode op haar verzoek worden omgezet in verlofdagen van postnatale rust. De werkgever moet deze periode, in functie van het aantal dagen voorzien in het werkrooster van de werkneemster, omzetten in verlofdagen van postnatale rust. De werkneemster moet deze verlofdagen van postnatale rust opnemen volgens een planning die door haar wordt vastgesteld, binnen acht weken te rekenen vanaf het einde van de ononderbroken periode van postnatale rust. De Koning kan de nadere regels van de wijze waarop de werkneemster haar werkgever verwittigt van de omzetting en de planning bepalen en kan andere wijzen van omzetting uitwerken.) <W 2008-12-22/32, art. 129, 027; Inwerkingtreding : 01-04-2009; zie ook art. 132>
[6 ...]6
Ingeval van geboorte van een meerling, wordt op verzoek van de werkneemster de periode van arbeidsonderbreking na de negende week, eventueel verlengd overeenkomstig het bepaalde (in het derde en het vierde lid), verlengd met een periode van (maximaal) twee weken. <W 2006-07-20/39, art. 271, 2°, 026; Inwerkingtreding : 01-09-2006>
Wanneer het pasgeboren kind na de eerste zeven dagen te rekenen vanaf zijn geboorte in de verplegingsinrichting moet opgenomen blijven, kan op verzoek van de werkneemster de postnatale rustperiode verlengd worden met een duur gelijk aan de periode dat haar kind na die eerste zeven dagen in de verplegingsinrichting opgenomen blijft. De duur van deze verlenging mag vierentwintig weken niet overschrijden. Met dat doel bezorgt de werkneemster aan haar werkgever :
a) bij het einde van de postnatale rustperiode, een getuigschrift van de verplegingsinrichting waaruit blijkt dat het pasgeboren kind in de verplegingsinrichting opgenomen blijft na de eerste zeven dagen vanaf zijn geboorte en met vermelding van de duur van de opname;
b) in voorkomend geval een nieuw getuigschrift van de verplegingsinrichting bij het einde van de verlenging die voortvloeit uit het bepaalde in dit lid waaruit blijkt dat tijdens deze verlenging het pasgeboren kind de verplegingsinrichting nog niet heeft mogen verlaten en met vermelding van de duur van de opname.
[2 [4 De Koning bepaalt de duur alsmede de voorwaarden en de nadere regels waaronder, in geval van overlijden of hospitalisatie van de moeder, de schorsing van de uitvoering van de arbeidsovereenkomst of de afwezigheden bedoeld in dit artikel, worden omgezet in een verlof voor de werknemer die [7 de vader of de meemoeder]7 is of die voldoet aan de in artikel 30, § 2, [7 eerste tot zevende lid]7, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bepaalde voorwaarden. De Koning kan in geval van omzetting van het moederschapsverlof een andere werknemer gelijkstellen met de werknemer die [7 de vader of de meemoeder]7 is.]4]2
[3 [4 Vanaf het ogenblik dat de werknemer zijn werkgever in kennis stelt van de omzetting van het moeder-schapsverlof, mag hij niet door de werkgever worden ontslagen totdat een periode van een maand is verstreken 
[... 2 characters]
e ingaat op het einde van het verlof, behalve om redenen die vreemd zijn aan dit verlof.]4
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

### labour-act-1971 p-d9190caa9eae66e3b8b1bee8 (context by lk-82b534c6-49a5-4a90-9712-baf863dd9de5)

```text
(6)<W 2020-06-12/06, art. 3, 043; Inwerkingtreding : 01-03-2020>
(7)<W 2022-10-07/08, art. 3, 046; Inwerkingtreding : 10-11-2022>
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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### labour-act-1971 p-02f08231cffd1fe35e64f302 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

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

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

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

### fod-waso-working-time-and-reduction p-88a64ad87b5aa5b35c3e0337 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Principe
De normale grenzen van de arbeidsduur van 8 uren en 40 uren kunnen worden ingekort via verschillende instrumenten. In het algemeen gebeurt deze inkorting via een collectieve arbeidsovereenkomst, gesloten hetzij op het niveau van de sector, hetzij op het niveau van de onderneming. Ze kan echter ook worden gerealiseerd door andere juridische instrumenten, zoals het arbeidsreglement of de individuele arbeidsovereenkomst.
```

### fod-waso-working-time-and-reduction p-de9e5a1463245a42a8635da7 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Arbeidsduurvermindering via collectieve arbeidsovereenkomst
De arbeidsduur kan worden verminderd door:
een sectorale collectieve arbeidsovereenkomst die bij koninklijk besluit algemeen verbindend is verklaard;
een sectorale collectieve arbeidsovereenkomst die niet bij koninklijk besluit algemeen verbindend is verklaard;
of nog een collectieve arbeidsovereenkomst in de onderneming (ondertekend door ten minste één vakbondssecretaris en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen).
De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28). Bijgevolg moet rekening worden gehouden met deze conventionele arbeidsduurgrenzen:
voor de toepassing van de afwijkingen op de maximumgrenzen van de arbeidsduur;
voor de vaststelling van de inhaalrust en voor de berekening van het overloon.
De verkortingen van de arbeidsduur via bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst mogen geen loonsverlaging tot gevolg hebben (Arbeidswet van 16 maart 1971, art. 28, §3). Bijgevolg moeten de uurlonen van de werknemers die per uur worden betaald, aangepast worden: dit is wat men gewoonlijk aanduidt met de term " perequatie van het loon ".
Wanneer de verkorting van de arbeidsduur gebeurt via een sectorale arbeidsovereenkomst die niet algemeen verbindend wordt verklaard of via een collectieve arbeidsovereenkomst in de onderneming, is het behoud van het loon niet wettelijk voorzien.
```

### fod-waso-working-time-and-reduction p-03ae110d663997c6f25dc841 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Arbeidsduurvermindering via andere juridische instrumenten
De arbeidsduurvermindering die plaatsvindt d.m.v. de individuele arbeidsovereenkomst of het arbeidsreglement, heeft in beginsel geen invloed op de toepassing van de bepalingen van de Arbeidswet van 16 maart 1971.
Wanneer de arbeidsduur in de onderneming van 38 uur (zijnde de wekelijkse arbeidsregeling die is vastgelegd bij algemeen verbindend verklaarde CAO) naar 37 uur wordt gebracht ingevolge een aanpassing van het arbeidsreglement, zal de bovengrens van de arbeidsduur op 38 uur blijven voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
Een uitzondering op dit principe betreft de collectieve arbeidsduurvermindering onder 38 uur per week die wordt doorgevoerd via het arbeidsreglement in het kader van Titel IV, Hoofdstuk 7, Onderafdeling 6 van de Programmawet van 24 december 2002 waarin voorzien is in een RSZ-doelgroepvermindering.
Wanneer de verkorting van de arbeidsduur gebeurt via de individuele arbeidsovereenkomst of via een aanpassing van het arbeidsreglement, is het behoud van het loon niet wettelijk voorzien.
In de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, worden 6 rustdagen per jaar als vermindering van de arbeidsduur vastgesteld via koninklijk besluit genomen in uitvoering van artikel 2, zesde lid van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (naast 6 rustdagen per jaar die via sectorale cao worden vastgelegd).
```

### fod-waso-working-time-and-reduction p-7633838c7183bddd99cde9c5 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Inhalen van de overschrijdingen van de normale grenzen van de arbeidsduur
```

### fod-waso-working-time-and-reduction p-ffc76f633abdf02364d7023e (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Principe van inhalen
Elke werknemer die buiten de normale grenzen van de arbeidsduur werd tewerkgesteld in het kader van één of meerdere van bovenvermelde afwijkingen, mag op het einde van de referteperiode niet meer arbeidsuren (of daarmee gelijkgestelde uren) hebben gepresteerd dan het resultaat van de volgende vergelijking:
Aantal weken
in de referteperiode
X
Wekelijkse arbeidsduur
bepaald in de wet of de CAO
=
Maximum aantal arbeidsuren
(of daarmee gelijkgestelde uren)
zijnde, in de loop van één kwartaal, maximum:
13
X
40 uren
=
520 uren
Voor deze berekening worden met arbeidstijd gelijkgesteld:
de rust als gevolg van de toepassing van de regelgeving op de feestdagen (feestdagen, vervangingsdagen en inhaalrustdagen);
de rust geregeld bij een collectieve arbeidsovereenkomst (onder meer deze toegekend in het kader van de vermindering van de arbeidstijd);
de periodes van schorsing van de uitvoering van de arbeidsovereenkomst voorzien bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### fod-waso-working-time-and-reduction p-45faf50505d414e8c0bd5190 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren).
De referteperiode is in principe een trimester, maar zij kan op ten hoogste één jaar (annualisering van de arbeidsduur) worden gebracht bij koninklijk besluit (art. 26bis) (PDF, 424.6 KB) of bij collectieve arbeidsovereenkomst, evenals bij eenvoudige wijziging van het arbeidsreglement in de ondernemingen die niet genieten van de bepalingen van een koninklijk besluit of een collectieve arbeidsovereenkomst.
Gaat het om een arbeidsregeling met nachtprestaties, dan kan de referteperiode enkel verlengd worden via een koninklijk besluit of een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst (en dus per definitie gesloten in een paritair orgaan).
De overuren gepresteerd ten gevolge van een geval van overmacht, moeten niet worden ingehaald. Hetzelfde geldt voor de vrijwillige overuren.
```

### fod-waso-working-time-and-reduction p-e0d25d476532a1335b17f056 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Het naleven van een interne grens
De mogelijkheid die wordt geboden om de arbeidsduur te spreiden over een referteperiode is niet onbeperkt.
De wetgever heeft willen vermijden dat de werknemers worden verplicht tot het leveren van veel prestaties gedurende lange periodes.
Om het regelmatig toekennen van inhaalrust te waarborgen, werd bepaald dat het aantal gepresteerde uren boven de gemiddelde arbeidsduur, op geen enkel ogenblik van de referteperiode een interne grens mag overschrijden. Deze grens werd vastgelegd op 143 uren.
Met andere woorden de arbeidsduur mag, op welk ogenblik ook, nooit meer bedragen dan:
(Wekelijkse arbeidsduur (40u of CAO) X Aantal weken verstreken in de referteperiode) + 143 uren
In een onderneming waar de arbeidsduur 40 uren bedraagt, mag de arbeidsduur op het einde van de van de 6de week 383 uren niet overschrijden ((40 X 6) + 143).
Deze interne grens mag tijdens eenzelfde referteperiode meermaals worden bereikt. Zij heeft dus niet voor gevolg het aantal uren waarmee de grens van de normale wekelijkse arbeidsduur wordt overschreden te beperken tot 78 uren per referteperiode.
Indien gedurende de referteperiode de grens bereikt is, zullen nieuwe overschrijdingen maar kunnen plaatsvinden nadat inhaalrust zal toegekend zijn.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
De in de betrokken referteperiode gepresteerde overuren die geen recht doen ontstaan op inhaalrust (bv. vrijwillige overuren) worden niet meegerekend in de interne grens.
```

### fod-waso-working-time-and-reduction p-42a58ec7bd8e655b993ef0c0 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Vermindering van de arbeidsduur door toekenning van bijkomende inhaalrustdagen
De arbeidsduur kan worden verminderd op een gelijkwaardige manier, door bijkomende inhaalrustdagen toe te kennen zonder dat de dagelijkse en wekelijkse arbeidsduur effectief wordt verminderd.
Voorbeeld 1: door b.v. 12 inhaalrustdagen per jaar toe te kennen, wordt de wekelijkse arbeidsduur verminderd tot een gemiddelde van 38 uur op jaarbasis, terwijl de dagelijkse en wekelijkse prestaties 8 uur en 40 uur blijven bedragen.
Voorbeeld 2: de sectorale conventionele arbeidsduur, vastgelegd op 38 uur effectief per week, kan in de onderneming worden verminderd tot 37 uur gemiddeld op jaarbasis, door toekenning van 6 extra rustdagen per jaar.
Deze vorm van arbeidsduurvermindering heeft geen invloed op de maximumgrenzen die in aanmerking worden genomen voor de toepassing van de Arbeidswet. Zo blijft de wekelijkse arbeidsduurgrens behouden op 40 uur (in voorbeeld 1) en op 38 uur (in voorbeeld 2). Bijgevolg moeten deze maximumgrenzen van respectievelijk 40 en 38 uur worden in aanmerking genomen voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
In geval van vermindering van de arbeidsduur door toekenning van inhaalrustdagen, is het aangeraden om in de overeenkomst niet alleen de wijze van vastlegging van de inhaalrustdagen te regelen, maar eveneens de toekenningsmodaliteiten daarvan wanneer b.v. de werknemers worden aangeworven of ontslagen in de loop van het jaar… .
Deze vorm van arbeidsduurvermindering kan worden gecombineerd met een effectieve vermindering van de arbeidsprestaties (b.v.: men kan de wekelijkse arbeidsduur verminderen van 38 uur naar 37 uur, door de wekelijkse prestaties op 37u.30 te brengen en 3 inhaalrustdagen toe te kennen).
```

### fod-waso-working-time-and-reduction p-5096c8720dbebb96c8c05841 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
De wettelijke vermindering van de arbeidsduur tot 38 uur
Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven. Het gaat om:
hetzij een gemiddelde wekelijkse arbeidsduur die over een referteperiode moet worden nageleefd door toekenning van compenserende inhaalrustdagen;
hetzij om een effectieve arbeidsduur die iedere week moet worden nageleefd.
Vóór 1 januari 2003 hadden de ondernemingen de mogelijkheid om op deze vermindering tot 38 uur te anticiperen:
hetzij door een sectorale collectieve arbeidsovereenkomst toe te passen;
hetzij door, op het niveau van de onderneming, een collectieve arbeidsovereenkomst te sluiten of, bij gebrek daaraan, het arbeidsreglement aan te passen.
De ondernemingen konden vrij de modaliteiten van deze vermindering bepalen:
hetzij door de arbeidsduur effectief te verminderen tot 38 uur, via een vermindering van de arbeidstijd gedurende één of meerdere dagen van de week (met een perequatie van de uurlonen);
hetzij door extra inhaalrustdagen toe te kennen en de bestaande arbeidsduur te behouden (b.v.: overstappen op een gemiddelde wekelijkse arbeidsduur van 38 uur, met behoud van de effectieve prestaties op 40 uur, via toekenning van 12 inhaalrustdagen).
Voor de ondernemingen die op 1 januari 2003 geen wekelijkse arbeidsduur van 38 uur toepasten, werd de maximale wekelijkse arbeidsduur van rechtswege op 38 uur effectief gebracht.
```

### fod-waso-working-time-and-reduction p-2d59a4bc3b89a2ae4a972a13 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Invloed op het loon
De wettelijke arbeidsduurvermindering tot 38 uur, of deze nu gerealiseerd werd vóór 1 januari 2003 via een collectieve arbeidsovereenkomst of via het arbeidsreglement, dan wel vanaf deze datum opgedrongen werd ingevolge de subsidiaire regeling, mag geen loonsverlaging tot gevolg hebben.
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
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

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-67d96507cd12dc7b40c24541 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a42767c09b4b557c1de0f678 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a1516090cb1ffaaf7fba0390 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. De toeslag voor overuren is verschuldigd wanneer de Art. 5. Le supplément de salaire pour heures supplémentaires est
arbeidstijd ofwel 10 uren per dag ofwel 1 752 uren tijdens de periode dû lorsque le temps de travail dépasse soit 10 heures par jour soit
zoals vastgesteld in artikel 4, § 2, overschrijdt. 1 752 heures sur la période définie à l’article 4, § 2.
De regel, zoals vastgesteld in de 1e alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er du présent paragraphe ne porte pas
toepassing van de beschikbaarheidtijd. préjudice au temps de disponibilité.
HOOFDSTUK III. — Toepassingsmodaliteiten CHAPITRE III. — Modalités d’application
er
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-be2b5e70fb41320fd14fb64a (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. § 1. Bij schorsing van de uitvoering van de arbeidsovereen- Art. 6. § 1 . En cas de suspension de l’exécution du contrat de travail
komst wegens werkonbekwaamheid, is het gewaarborgd loon gelijk pour cause d’incapacité de travail, la rémunération garantie due à
aan één vijfde van de bezoldiging met betrekking tot de gemiddelde charge de l’employeur est égale à un cinquième de la rémunération
arbeidsduur zoals bepaald in artikel 4, § 2. afférente à la durée moyenne de travail visé à l’article 4, § 2.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-828d324ceb43c91736ea514e (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Tekst
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-0a169506cffeeaf48dd9c3c5 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Dit besluit is van toepassing op de werklieden die, in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren :
1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;
2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;
3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.
Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-61c1ead270085e8ff747f2e7 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-58498185e52e5058354349be (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd gedurende dewelke de arbeider ter beschikking staat van de werkgever, alhoewel hij geen prestatie kan leveren noch een andere bijkomende activiteit kan uitoefenen wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.
Voor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-9900133db53b0fd50d9e2787 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. De werkgever die een mobiele werknemer tewerkstelt, verzoekt hem schriftelijk een overzicht te geven van de bij een andere werkgever gepresteerde arbeidstijd als mobiele werknemer. De mobiele werknemer verstrekt deze gegevens eveneens schriftelijk.
Voor de toepassing van dit artikel wordt onder mobiele werknemer verstaan de werknemer die vervoersactiviteiten uitvoert.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-1146530bd3a73ce732273b7b (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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
Dossiernummer : 2009071216
Naar boven
Naar boven
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-aa353895127b5b22263e92bc (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Titel
2009202306
12 JULI 2009. - Koninklijk besluit betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 14 augustus 2009
Nummer: 2009202306
bladzijde: 54282
Dossiernummer: 2009-07-12/16
Inwerkingtreding : 14 augustus 2009
Deze tekst wijzigt de volgende tekst:
2008013103
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-3c7f0fccacf6a5071dfa11bb (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Inhoudstafel
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-1871a46469b2d5845039bf58 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour objet de
collectieve arbeidsovereenkomst van 22 juni 2006 tot uitwerking van modifier la convention collective de travail du 22 juin 2006 relative à la
nieuwe arbeidsregelingen in de ondernemingen bedoeld in artikel 1 te mise en œuvre de nouveaux régimes de travail dans les entreprises
wijzigen. visées à l’article 1er.
Zij is gesloten in uitvoering van de bepalingen van de wet van Elle est conclue en exécution des dispositions de la loi du 17 mars 1987
17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van et de la convention collective de travail no 42 du 2 juin 1987 relatives à
2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in l’instauration de nouveaux régimes de travail dans les entreprises.
de ondernemingen.
BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE 54223
HOOFDSTUK II. — Organisatie en arbeidsduur CHAPITRE II. — Organisation et durée du travail
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-e912e9fa29063c71aaeaa0eb (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover- Art. 3. Les articles 3 et 4 de la convention collective de travail du
eenkomst van 22 juni 2006 worden vervangen door de volgende 22 juin 2006 précitée sont remplacés par les dispositions suivantes :
bepalingen :
″Art. 3. § 1. Het normale aanvangsuur van de arbeidsdag kan worden ″Art. 3. § 1er. L’heure normale de début de la journée de travail peut
vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het être fixée entre 6 et 9 heures du matin au plus tard. L’heure de début
aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat peut être modifiée individuellement et de jour en jour, à la condition
de procedure van verwittiging zoals vastgesteld in het arbeidsregle- que la procédure de notification telle que fixée par le règlement de
ment wordt gerespecteerd. travail soit respectée.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-97ba58746f2ae32abe6948fd (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de arbeider recht op § 2. Quelle que soit l’heure de début des activités, l’ouvrier se voit
een volledige arbeidsdag van acht arbeidsuren. garantir une journée complète de huit heures de travail.
Teneinde een dagtaak van acht uren te kunnen waarborgen, kunnen Afin de garantir la journée complète de huit heures de travail, les
de arbeiders ingezet worden om andere taken of opdrachten inherent ouvriers peuvent être affectés à d’autres tâches ou missions inhérentes
aan de exploitatie van de betoncentrales uit te voeren dan deze die zij à l’exploitation des centrales à béton que celles qu’ils effectuent
normaal uitoefenen. In dergelijk geval is het loon van hun normale habituellement. Dans ce cas, le salaire de leur fonction normale est
functie gewaarborgd. garanti.
```

